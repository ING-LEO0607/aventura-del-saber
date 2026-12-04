const fs = require("fs");
fs.rmSync("www", { recursive: true, force: true });
fs.mkdirSync("www", { recursive: true });
for (const f of ["index.html", "sw.js", "manifest.webmanifest"]) {
  if (fs.existsSync(f)) fs.copyFileSync(f, "www/" + f);
}
if (fs.existsSync("icons")) fs.cpSync("icons", "www/icons", { recursive: true });
console.log("www listo");
