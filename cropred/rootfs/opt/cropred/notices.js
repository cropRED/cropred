// Writes the third-party list of the image it runs in (called while the image is built).
const fs = require("fs");
const path = require("path");
const mods = new Map();
function walk(dir) {
  let list;
  try { list = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of list) {
    if (!e.isDirectory() || e.name.startsWith(".")) continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith("@")) { walk(p); continue; }
    try {
      const j = JSON.parse(fs.readFileSync(path.join(p, "package.json"), "utf8"));
      const l = typeof j.license === "string" ? j.license : (j.license && j.license.type) || (j.licenses || []).map((x) => x.type).join(" OR ") || "NOT DECLARED";
      if (j.name && j.version) mods.set(j.name + "@" + j.version, l);
    } catch {}
    walk(path.join(p, "node_modules"));
  }
}
["/opt/node_modules", "/usr/lib/node_modules"].forEach(walk);
const apk = fs.readFileSync("/lib/apk/db/installed", "utf8").split("\n\n").filter(Boolean).map((b) => {
  const f = {};
  b.split("\n").forEach((l) => { f[l[0]] = l.slice(2); });
  return f.P + " " + f.V + " | " + (f.L || "NOT DECLARED");
}).sort();
// Section on the GPL parts; same wording as GPL_TEXT in tools/release/third_party_notices.py (checked by test_build_addon.py).
const GPL_TEXT = [
  "The packages below are part of Alpine Linux in the base image and are licensed under the GNU GPL or LGPL. cropRED does not change them.",
  "Their source code is attached to the release of this version as SOURCES-{version}.tar.gz: https://github.com/cropRED/cropred/releases/tag/{version}",
  "(build recipes and patches from the Alpine Linux aports repository, branch {branch}, at the commit each package was built from, and the source archives they list, checked by sha512).",
  "On request, for at least three years after we distribute this version, we send you the source code of these packages in the versions listed here: cropred@mailbox.org.",
];
const release = fs.readFileSync("/etc/alpine-release", "utf8").trim();
const rm = /^(\d+)\.(\d+)\./.exec(release + ".");
if (!rm) throw new Error("Alpine release not readable: " + release);
const branch = rm[1] + "." + rm[2] + "-stable";
const version = process.env.CROPRED_VERSION;
if (!version) throw new Error("CROPRED_VERSION not set");
const gpl = apk.filter((x) => x.split(" | ").slice(1).join(" | ").includes("GPL"));
console.log("THIRD-PARTY-NOTICES (generated inside the image)\n");
console.log("Alpine release: " + release + "\n");
console.log("GPL and LGPL components (" + gpl.length + ")\n" + GPL_TEXT.map((t) => t.split("{branch}").join(branch).split("{version}").join(version)).join("\n") + "\n\n" + gpl.join("\n") + "\n");
console.log("Alpine packages, including Node.js (" + apk.length + ")\n" + apk.join("\n") + "\n");
console.log("npm modules, including Node-RED and its nodes (" + mods.size + ")\n" + [...mods].sort().map(([k, v]) => k + " | " + v).join("\n"));
