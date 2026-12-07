// Convierte las imágenes de public/userfiles a WebP (ancho máximo 1600 px).
// Uso: node scripts/to-webp.mjs [carpeta] [ancho] [calidad]
import { readdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.argv[2] ?? "public/userfiles";
const width = Number(process.argv[3] ?? 1600);
const quality = Number(process.argv[4] ?? 80);
const exts = new Set([".jpg", ".jpeg", ".jfif", ".png", ".JPG", ".JPEG", ".JFIF", ".PNG"]);
const mapping = {};

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(p)));
    else files.push(p);
  }
  return files;
}

const files = (await walk(root)).filter((p) => exts.has(path.extname(p)));

let converted = 0;
let kept = 0;
let before = 0;
let after = 0;
let failed = 0;

async function run(file) {
  const dest = file.slice(0, -path.extname(file).length) + ".webp";
  const srcSize = (await stat(file)).size;
  before += srcSize;
  try {
    await sharp(file, { failOn: "none" })
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toFile(dest);
    const newSize = (await stat(dest)).size;
    if (newSize >= srcSize) {
      await unlink(dest);
      kept++;
      after += srcSize;
      return;
    }
    await unlink(file);
    converted++;
    after += newSize;
    mapping["/" + path.relative("public", file).split(path.sep).join("/")] =
      "/" + path.relative("public", dest).split(path.sep).join("/");
  } catch (err) {
    failed++;
    after += srcSize;
    console.error("ERROR", file, err.message);
  }
}

let i = 0;
async function worker() {
  while (i < files.length) {
    const f = files[i++];
    await run(f);
    if (i % 100 === 0) console.log(`${i}/${files.length}`);
  }
}
await Promise.all(Array.from({ length: 4 }, worker));

const mb = (n) => (n / 1048576).toFixed(1) + " MB";
console.log(`convertidas ${converted} · sin mejora ${kept} · errores ${failed}`);
console.log(`peso: ${mb(before)} -> ${mb(after)} (${Math.round((1 - after / before) * 100)}% menos)`);
await writeFile(process.argv[5] ?? "webp-mapping.json", JSON.stringify(mapping, null, 2));
