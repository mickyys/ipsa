// Descarga la versión en vivo de cada página a legacy/live/ (el espejo original capturó 20 con error PHP).
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const LIVE = path.join(ROOT, "legacy/live");
const paths = ["", "contacto", "galeria-imagen", "galeria-video"];
for (const s of ["nosotros", "directivos", "departamentos", "reglamentos", "centros", "seccion"]) {
  for (const f of fs.readdirSync(path.join(ROOT, "legacy", s)).filter((f) => f.endsWith(".html"))) paths.push(`${s}/${f.replace(/\.html$/, "")}`);
}

let bad = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(p) {
  const file0 = path.join(LIVE, (p || "index") + ".html");
  if (fs.existsSync(file0) && !/Fatal error|Parse error/i.test(fs.readFileSync(file0, "utf8").slice(0, 4000))) return console.log("cache", p || "/");
  for (let i = 0; i < 4; i++) {
    await sleep(2000);
    const r = await get1(p);
    if (r) return;
  }
  bad++;
}
async function get1(p) {
  const url = `https://institutodelpuerto.cl/${p}`;
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" } });
  const html = await res.text();
  const err = /Fatal error|Parse error/i.test(html.slice(0, 4000));
  if (!res.ok || err) { console.log("retry", p); return false; }
  const file = path.join(LIVE, (p || "index") + ".html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(res.status, "ok ", html.length, p || "/");
  return true;
}
const queue = [...paths];
await Promise.all(Array.from({ length: 1 }, async () => { while (queue.length) await get(queue.shift()).catch((e) => console.log("fail", e.message)); }));
console.log("con error:", bad);
