"""Collects the source code of the GPL and LGPL packages in the cropRED image into SOURCES-<tag>.tar.gz.

Input: the apk database (/lib/apk/db/installed) of the built image for each architecture and /etc/alpine-release.
For each package with "GPL" in its license the database names the aports origin and the aports commit it was built from.
For each origin and commit the script takes the package directory from aports at exactly that commit (APKBUILD and patches):
from the GitHub mirror alpinelinux/aports (API, files from raw.githubusercontent.com; token from GITHUB_TOKEN if set),
GitLab only as fallback (it answers runners in the cloud with HTTP 418). Then every file listed in sha512sums of the APKBUILD:
from that directory, from the Alpine distfiles mirror of the release, or as fallback from its source URL in the APKBUILD
(only simple variables are expanded). Every file is checked against its sha512 from the APKBUILD. Nothing from the downloads is executed.
Any package that cannot be collected completely is an error: exit code 1, no archive.

Usage: python3 -I gpl_sources.py --tag <tag> --alpine-release <file> --out <SOURCES-tag.tar.gz> <arch>=<installed> [...]
"""
import argparse, hashlib, io, json, os, re, sys, tarfile, time, urllib.parse, urllib.request

GITHUB_API = 'https://api.github.com/repos/alpinelinux/aports'
RAW = 'https://raw.githubusercontent.com/alpinelinux/aports'
APORTS = 'https://gitlab.alpinelinux.org/alpine/aports'   # fallback
DISTFILES = 'https://distfiles.alpinelinux.org/distfiles'
REPOS = ('main', 'community')


def fetch(url, tries=3, headers=None):
    """Bytes of url; None on 404; RuntimeError after <tries> other failures."""
    h = {'User-Agent': 'gpl-sources'}
    h.update(headers or {})
    err = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=h)
            with urllib.request.urlopen(req, timeout=300) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None
            err = e
        except OSError as e:
            err = e
        time.sleep(5 * (i + 1))
    raise RuntimeError('download failed: %s (%s)' % (url, err))


def packages(db):
    """GPL/LGPL entries of an apk database: dicts with P (name), V (version), L (license), o (origin), c (aports commit)."""
    out = []
    for block in db.split('\n\n'):
        f = {l[0]: l[2:] for l in block.split('\n') if len(l) > 1 and l[1] == ':'}
        if 'P' in f and 'GPL' in f.get('L', ''):
            for k in ('V', 'o', 'c'):
                if not f.get(k):
                    raise RuntimeError('%s: field %s missing in apk database' % (f['P'], k))
            if not re.fullmatch(r'[0-9a-f]{40}', f['c']):
                raise RuntimeError('%s: aports commit not readable' % f['P'])
            out.append(f)
    return out


def branch(release):
    m = re.match(r'^(\d+)\.(\d+)\.', release.strip() + '.')
    if not m:
        raise RuntimeError('Alpine release not readable: %r' % release)
    return 'v%s.%s' % m.groups()


def checksums(apkbuild):
    m = re.search(r'''^sha512sums=(["'])(.*?)\1''', apkbuild, re.M | re.S)
    if not m:
        raise RuntimeError('APKBUILD without sha512sums')
    out = []
    for line in m.group(2).strip().splitlines():
        h, name = line.split(None, 1)
        name = name.strip()
        if not re.fullmatch(r'[0-9a-f]{128}', h) or '/' in name or name in ('', '.', '..'):
            raise RuntimeError('sha512sums line not readable: %r' % line)
        out.append((name, h))
    return out


def gh_headers():
    h = {'Accept': 'application/vnd.github+json'}
    token = os.environ.get('GITHUB_TOKEN') or os.environ.get('GH_TOKEN')
    if token:
        h['Authorization'] = 'Bearer ' + token
    return h


def safe_name(name):
    if not name or '/' in name or name in ('.', '..'):
        raise RuntimeError('unsafe file name in aports: %r' % name)
    return name


def aports_dir_github(repo, origin, commit):
    """Files of <repo>/<origin> at <commit> from the GitHub mirror as {relative path: bytes}; None if the directory does not exist."""
    def listdir(path):
        raw = fetch('%s/contents/%s?ref=%s' % (GITHUB_API, urllib.parse.quote(path), commit), headers=gh_headers())
        if raw is None:
            return None
        items = json.loads(raw)
        if not isinstance(items, list):
            raise RuntimeError('not a directory in aports: %s' % path)
        files = {}
        for it in items:
            name = safe_name(it.get('name'))
            if it.get('type') == 'file':
                data = fetch('%s/%s/%s/%s' % (RAW, commit, urllib.parse.quote(path), urllib.parse.quote(name)))
                if data is None:
                    raise RuntimeError('listed but not downloadable: %s/%s' % (path, name))
                files[name] = data
            elif it.get('type') == 'dir':
                for k, v in (listdir(path + '/' + name) or {}).items():
                    files[name + '/' + k] = v
        return files
    return listdir('%s/%s' % (repo, origin))


def aports_dir_gitlab(repo, origin, commit):
    """Same from GitLab (archive of one directory); None if the directory does not exist."""
    data = fetch('%s/-/archive/%s/aports-%s.tar.gz?path=%s/%s' % (APORTS, commit, commit, repo, origin))
    if data is None:
        return None
    files = {}
    with tarfile.open(fileobj=io.BytesIO(data), mode='r:gz') as t:
        for m in t.getmembers():
            parts = m.name.split('/')
            if len(parts) < 4 or parts[1:3] != [repo, origin] or not m.isfile():
                continue
            if '..' in parts or m.name.startswith('/'):
                raise RuntimeError('unsafe path in aports archive: %s' % m.name)
            files['/'.join(parts[3:])] = t.extractfile(m).read()
    return files


def aports_dir(origin, commit):
    """(repo, files, source) of <origin> at <commit>: GitHub mirror first, GitLab as fallback."""
    errors = []
    for source, get in (('github', aports_dir_github), ('gitlab', aports_dir_gitlab)):
        try:
            for repo in REPOS:
                files = get(repo, origin, commit)
                if files and 'APKBUILD' in files:
                    return repo, files, source
            errors.append('%s: not found' % source)
        except RuntimeError as e:
            errors.append('%s: %s' % (source, e))
    raise RuntimeError('%s: no APKBUILD in aports at %s (%s)' % (origin, commit, '; '.join(errors)))


def source_urls(apkbuild):
    """{file name: URL} from source= of the APKBUILD; only $var/${var} of literal assignments are expanded, everything else is skipped."""
    vals = {}
    for m in re.finditer(r'^([A-Za-z_][A-Za-z0-9_]*)=("[^"\n]*"|\'[^\'\n]*\'|[^\s"\']*)\s*$', apkbuild, re.M):
        vals[m.group(1)] = m.group(2).strip('"\'')
    def expand(text):
        for _ in range(5):
            new = re.sub(r'\$\{([A-Za-z_][A-Za-z0-9_]*)\}|\$([A-Za-z_][A-Za-z0-9_]*)',
                         lambda m: vals.get(m.group(1) or m.group(2), m.group(0)), text)
            if new == text:
                break
            text = new
        return None if '$' in text or '`' in text else text
    m = re.search(r'^source=(["\'])(.*?)\1', apkbuild, re.M | re.S)
    out = {}
    for tok in (m.group(2).split() if m else []):
        tok = expand(tok)
        if not tok:
            continue
        name, url = tok.split('::', 1) if '::' in tok else (tok.rsplit('/', 1)[-1], tok)
        if re.match(r'https?://', url):
            out[name] = url
    return out


def literal(apkbuild, key):
    m = re.search(r'^%s=([^\s$`"\']+)\s*$' % key, apkbuild, re.M)
    return m.group(1) if m else None


def collect(dbs, release, tag, out):
    br = branch(release)
    groups = {}   # (origin, version, commit) -> {'names': set, 'archs': set}
    for arch, db in dbs:
        for f in packages(db):
            g = groups.setdefault((f['o'], f['V'], f['c']), {'names': set(), 'archs': set(), 'licenses': set()})
            g['names'].add(f['P'])
            g['archs'].add(arch)
            g['licenses'].add(f['L'])
    if not groups:
        raise RuntimeError('no GPL/LGPL packages found: wrong input?')
    root = 'SOURCES-%s' % tag
    seen_dirs, entries, rows = set(), [], []
    for (origin, version, commit), g in sorted(groups.items()):
        repo, files, src = aports_dir(origin, commit)
        apkbuild = files['APKBUILD'].decode('utf-8', 'replace')
        pv, pr = literal(apkbuild, 'pkgver'), literal(apkbuild, 'pkgrel')
        if pv and pr and '%s-r%s' % (pv, pr) != version:
            raise RuntimeError('%s: APKBUILD at %s is %s-r%s, image has %s' % (origin, commit, pv, pr, version))
        d = '%s-%s' % (origin, version)
        if d in seen_dirs:
            d += '-' + commit[:12]
        seen_dirs.add(d)
        listed = []
        upstream = source_urls(apkbuild)
        for name, want in checksums(apkbuild):
            data = files.get(name)
            where = 'aports'
            if data is None:
                data, where = fetch('%s/%s/%s' % (DISTFILES, br, name)), 'distfiles'
            if data is None and name in upstream:
                data, where = fetch(upstream[name]), 'source URL ' + upstream[name]
            if data is None:
                raise RuntimeError('%s: %s neither in aports nor on %s/%s/ nor at its source URL' % (origin, name, DISTFILES, br))
            got = hashlib.sha512(data).hexdigest()
            if got != want:
                raise RuntimeError('%s: sha512 of %s does not match the APKBUILD' % (origin, name))
            entries.append(('%s/%s/%s' % (root, d, name), data))
            listed.append((name, got, len(data), where))
        entries.append(('%s/%s/APKBUILD' % (root, d), files['APKBUILD']))
        extra = sorted(k for k in files if k != 'APKBUILD' and k not in {n for n, *_ in listed})   # e.g. install scripts: the whole recipe
        for k in extra:
            entries.append(('%s/%s/%s' % (root, d, k), files[k]))
        rows.append((origin, version, commit, repo, g, d, listed, extra, src))
        print('%-20s %-14s %s  %d files' % (origin, version, commit[:12], len(listed) + 1 + len(extra)))
    lines = ['%s: source code of the GPL and LGPL packages in the cropRED image %s' % (root, tag), '',
             'Alpine Linux %s. Build recipes and patches: aports (https://github.com/alpinelinux/aports, mirror of %s), package directory at the commit each package was built from.' % (release.strip(), APORTS),
             'Source archives: %s/%s/. Every file below was checked against sha512sums in its APKBUILD.' % (DISTFILES, br), '']
    for origin, version, commit, repo, g, d, listed, extra, src in rows:
        lines += ['%s/  origin %s (%s), version %s, aports commit %s (read from %s)' % (d, origin, repo, version, commit, src),
                  '  binary packages: %s; architectures: %s; license: %s' % (', '.join(sorted(g['names'])), ', '.join(sorted(g['archs'])), ' / '.join(sorted(g['licenses']))),
                  '  APKBUILD  (from aports)']
        lines += ['  %s  sha512 %s  %d bytes  (from %s)' % (n, h, s, w) for n, h, s, w in listed]
        lines += ['  %s  (from aports, not in sha512sums)' % k for k in extra]
        lines.append('')
    entries.insert(0, ('%s/SOURCES.txt' % root, '\n'.join(lines).encode()))
    tmp = out + '.part'
    with tarfile.open(tmp, 'w:gz') as t:
        for name, data in entries:
            i = tarfile.TarInfo(name)
            i.size, i.mode, i.mtime = len(data), 0o644, 0
            t.addfile(i, io.BytesIO(data))
    os.replace(tmp, out)
    print('%s: %d packages, %d files, %d bytes' % (out, len(rows), len(entries), os.path.getsize(out)))


def main(argv=None):
    a = argparse.ArgumentParser()
    a.add_argument('--tag', required=True)
    a.add_argument('--alpine-release', required=True)
    a.add_argument('--out', required=True)
    a.add_argument('db', nargs='+', help='<arch>=<path to lib/apk/db/installed>')
    o = a.parse_args(argv)
    dbs = []
    for x in o.db:
        arch, path = x.split('=', 1)
        dbs.append((arch, open(path, encoding='utf-8').read()))
    try:
        collect(dbs, open(o.alpine_release, encoding='utf-8').read(), o.tag, o.out)
    except RuntimeError as e:
        print('error: %s' % e, file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
