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
console.log("THIRD-PARTY-NOTICES (generated inside the image)\n");
console.log("Alpine packages, including Node.js (" + apk.length + ")\n" + apk.join("\n") + "\n");
console.log("npm modules, including Node-RED and its nodes (" + mods.size + ")\n" + [...mods].sort().map(([k, v]) => k + " | " + v).join("\n"));
