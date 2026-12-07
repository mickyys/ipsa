// Comprime los PDF de public/userfiles con Ghostscript (/ebook).
// Uso: node scripts/shrink-pdf.mjs [carpeta] [--dry]
//   - Solo procesa PDF de más de 500 KB.
//   - Reemplaza el original solo si el resultado pesa menos del 90%.
import { readdir, stat, rename, unlink } from "node:fs/promises";
import { execFile } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const root = args.find((a) => !a.startsWith("--")) ?? "public/userfiles";

const MIN_BYTES = 500 * 1024;
const PDF_SETTINGS = "/ebook";

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (path.extname(p).toLowerCase() === ".pdf") out.push(p);
  }
  return out;
}

const files = await walk(root);
let before = 0;
let after = 0;
let compressed = 0;
let kept = 0;
let failed = 0;

for (const [i, file] of files.entries()) {
  const srcSize = (await stat(file)).size;
  before += srcSize;
  if (srcSize <= MIN_BYTES) {
    kept++;
    after += srcSize;
    continue;
  }
  const tmp = path.join(os.tmpdir(), `shrink-pdf-${process.pid}-${i}.pdf`);
  try {
    await run("gs", [
      "-sDEVICE=pdfwrite",
      "-dCompatibilityLevel=1.5",
      `-dPDFSETTINGS=${PDF_SETTINGS}`,
      "-dNOPAUSE",
      "-dQUIET",
      "-dBATCH",
      "-dDetectDuplicateImages=true",
      "-dCompressFonts=true",
      `-sOutputFile=${tmp}`,
      file,
    ]);
    const newSize = (await stat(tmp)).size;
    if (newSize >= srcSize * 0.9) {
      await unlink(tmp);
      kept++;
      after += srcSize;
      console.log(`sin mejora  ${path.relative(root, file)}`);
      continue;
    }
    if (dry) await unlink(tmp);
    else await rename(tmp, file);
    compressed++;
    after += newSize;
    console.log(
      `${(((1 - newSize / srcSize) * 100) | 0).toString().padStart(3)}% menos  ${path.relative(root, file)}`
    );
  } catch (err) {
    failed++;
    after += srcSize;
    console.error("ERROR", file, err.message);
  }
}

const mb = (n) => (n / 1048576).toFixed(1) + " MB";
console.log(
  `${dry ? "[PRUEBA] " : ""}comprimidos ${compressed} · sin mejora ${kept} · errores ${failed}`
);
console.log(`peso: ${mb(before)} -> ${mb(after)} (${Math.round((1 - after / before) * 100)}% menos)`);
