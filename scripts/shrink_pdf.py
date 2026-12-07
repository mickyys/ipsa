#!/usr/bin/env python3
"""Comprime los PDF de public/userfiles con PyMuPDF.

Uso: python3 scripts/shrink_pdf.py [carpeta] [--dry]
  - Solo procesa PDF de más de 500 KB.
  - Reescala imágenes a 150 dpi y las recomprime en JPEG (calidad 75).
  - Reemplaza el original solo si el resultado pesa menos del 90%.
"""
import os
import shutil
import sys
import tempfile

import pymupdf

MIN_BYTES = 500 * 1024
DPI_THRESHOLD = 200
DPI_TARGET = 150
QUALITY = 75


def find_pdfs(root):
    for dirpath, _, filenames in os.walk(root):
        for name in filenames:
            if name.lower().endswith(".pdf"):
                yield os.path.join(dirpath, name)


def compress(path, dest):
    doc = pymupdf.open(path)
    try:
        doc.rewrite_images(
            dpi_threshold=DPI_THRESHOLD,
            dpi_target=DPI_TARGET,
            quality=QUALITY,
        )
        try:
            doc.subset_fonts()
        except Exception:
            pass
        doc.save(
            dest,
            garbage=4,
            deflate=True,
            deflate_images=True,
            deflate_fonts=True,
            clean=True,
        )
    finally:
        doc.close()


def main():
    args = [a for a in sys.argv[1:]]
    dry = "--dry" in args
    root = next((a for a in args if not a.startswith("--")), "public/userfiles")

    before = after = 0
    compressed = kept = failed = 0

    for i, path in enumerate(find_pdfs(root)):
        src = os.path.getsize(path)
        before += src
        if src <= MIN_BYTES:
            kept += 1
            after += src
            continue
        tmp = os.path.join(tempfile.gettempdir(), f"shrink-pdf-{os.getpid()}-{i}.pdf")
        try:
            compress(path, tmp)
            new = os.path.getsize(tmp)
            if new >= src * 0.9:
                os.unlink(tmp)
                kept += 1
                after += src
                print(f"sin mejora   {os.path.relpath(path, root)}")
                continue
            if dry:
                os.unlink(tmp)
            else:
                shutil.move(tmp, path)
            compressed += 1
            after += new
            print(f"{100 - new * 100 // src:3d}% menos   {os.path.relpath(path, root)}")
        except Exception as err:  # noqa: BLE001
            failed += 1
            after += src
            print(f"ERROR        {path}: {err}", file=sys.stderr)

    mb = lambda n: f"{n / 1048576:.1f} MB"  # noqa: E731
    prefix = "[PRUEBA] " if dry else ""
    print(f"{prefix}comprimidos {compressed} · sin mejora {kept} · errores {failed}")
    print(f"peso: {mb(before)} -> {mb(after)} ({round((1 - after / before) * 100)}% menos)")


if __name__ == "__main__":
    main()
