// Reduce y recomprime las imágenes WebP de public/userfiles.
// Uso: node scripts/shrink-webp.mjs [carpeta] [--dry]
//   - Imágenes con algún lado > 1600 px: se reducen a 1600 px en su lado mayor.
//   - Imágenes de más de 150 KB: se recomprimen con calidad más baja.
//   - Logos, afiches y gráficos con texto usan calidad 80 en vez de 72.
//   - Solo reemplaza el original si el resultado pesa menos.
import { readdir, stat, writeFile, rename, unlink } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const root = args.find((a) => !a.startsWith("--")) ?? "public/userfiles";

const MAX_WIDTH = 1600;
const QUALITY = 72;
const QUALITY_TEXT = 80;
const MIN_BYTES = 150 * 1024;
const TEXT_RE =
  /logo|afiche|flyer|poster|cartel|cuadro|horario|calendario|instructivo|circular|comunicado|protocolo|plan\b/i;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (path.extname(p).toLowerCase() === ".webp") out.push(p);
  }
  return out;
}

const files = await walk(root);
let before = 0;
let after = 0;
let resized = 0;
let recompressed = 0;
let kept = 0;
let failed = 0;
const temps = [];

async function run(file) {
  const srcSize = (await stat(file)).size;
  before += srcSize;
  try {
    const img = sharp(file, { failOn: "none", animated: true });
    const meta = await img.metadata();
    if (meta.pages && meta.pages > 1) {
      kept++;
      after += srcSize;
      return;
    }
    const w = meta.width ?? 0;
    const h = meta.height ?? 0;
    const huge = Math.max(w, h) > MAX_WIDTH;
    if (!huge && srcSize <= MIN_BYTES) {
      kept++;
      after += srcSize;
      return;
    }
    const quality = TEXT_RE.test(path.basename(file)) ? QUALITY_TEXT : QUALITY;
    const tmp = path.join(os.tmpdir(), `shrink-${process.pid}-${temps.length}.webp`);
    temps.push(tmp);
    await img
      .rotate()
      .resize({ width: MAX_WIDTH, height: MAX_WIDTH, fit: "inside", withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toFile(tmp);
    const newSize = (await stat(tmp)).size;
    if (newSize >= srcSize) {
      await unlink(tmp);
      kept++;
      after += srcSize;
      return;
    }
    if (dry) {
      await unlink(tmp);
    } else {
      await rename(tmp, file);
    }
    if (huge) resized++;
    else recompressed++;
    after += newSize;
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
console.log(
  `${dry ? "[PRUEBA] " : ""}redimensionadas ${resized} · recomprimidas ${recompressed} · sin mejora ${kept} · errores ${failed}`
);
console.log(`peso: ${mb(before)} -> ${mb(after)} (${Math.round((1 - after / before) * 100)}% menos)`);
