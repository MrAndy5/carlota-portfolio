"""Extract and optimize artwork assets from PORTFOLIO.pdf to WebP format.

Uses PyMuPDF (pymupdf) + Pillow to extract embedded high-resolution artworks
and render clipped/rotated editorial frames at 300 DPI, converting all assets
to .webp (quality=85) under public/assets/.
"""

from __future__ import annotations

import io
import shutil
from pathlib import Path
from typing import Iterable

import pymupdf
from PIL import Image

PDF_SOURCE = Path(r"C:\Users\andre\Downloads\PORTFOLIO.pdf")
PDF_DOWNLOAD_COPY = Path(r"C:\Users\andre\Downloads\PORTFOLIO_compressed (1).pdf")
ROOT_DIR = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT_DIR / "public"
ASSETS_DIR = PUBLIC_DIR / "assets"

MAX_DIMENSION = 2000
WEBP_QUALITY = 85
RENDER_DPI = 300


def save_webp(img: Image.Image, dest: Path, trim_alpha: bool = False) -> tuple[int, int]:
    """Normalize color mode, optionally trim transparent padding, resize if >2000px, and save as WebP."""
    dest.parent.mkdir(parents=True, exist_ok=True)

    if img.mode in ("CMYK", "P", "LA"):
        img = img.convert("RGBA" if img.mode in ("P", "LA") else "RGB")

    if trim_alpha and img.mode == "RGBA":
        alpha = img.split()[-1]
        bbox = alpha.getbbox()
        if bbox:
            img = img.crop(bbox)

    # Composite RGBA onto warm paper or dark bg? Keep RGBA only if transparency is needed;
    # for solid artworks flatten onto dark/paper or preserve RGBA if alpha actually has transparency.
    if img.mode == "RGBA":
        extrema = img.getextrema()[3]
        if extrema[0] == 255:
            img = img.convert("RGB")

    w, h = img.size
    max_side = max(w, h)
    if max_side > MAX_DIMENSION:
        scale = MAX_DIMENSION / max_side
        img = img.resize((int(round(w * scale)), int(round(h * scale))), Image.Resampling.LANCZOS)

    img.save(dest, format="WEBP", quality=WEBP_QUALITY, method=6)
    return img.size


def extract_xref_image(doc: pymupdf.Document, xref: int, smask: int = 0) -> Image.Image:
    """Extract raw embedded image (applying soft mask if present) as PIL Image."""
    base = doc.extract_image(xref)
    img = Image.open(io.BytesIO(base["image"]))
    if smask:
        mask_data = doc.extract_image(smask)
        mask = Image.open(io.BytesIO(mask_data["image"])).convert("L")
        if mask.size != img.size:
            mask = mask.resize(img.size, Image.Resampling.LANCZOS)
        img = img.convert("RGBA")
        img.putalpha(mask)
    return img


def render_crop(page: pymupdf.Page, rect: tuple[float, float, float, float], dpi: int = RENDER_DPI) -> Image.Image:
    """Render an exact rectangle from a PDF page at high DPI."""
    clip = pymupdf.Rect(*rect)
    mat = pymupdf.Matrix(dpi / 72.0, dpi / 72.0)
    pix = page.get_pixmap(matrix=mat, clip=clip, alpha=False)
    return Image.frombytes("RGB", [pix.width, pix.height], pix.samples)


def find_smask(page: pymupdf.Page, target_xref: int) -> int:
    for item in page.get_images(full=True):
        if item[0] == target_xref:
            return item[1]
    return 0


def run() -> None:
    if not PDF_SOURCE.exists():
        raise FileNotFoundError(f"PDF source not found: {PDF_SOURCE}")

    doc = pymupdf.open(PDF_SOURCE)
    extracted: list[tuple[str, tuple[int, int], int]] = []

    def record(rel_path: str, img: Image.Image, trim_alpha: bool = False) -> None:
        out_path = ASSETS_DIR / rel_path
        size = save_webp(img, out_path, trim_alpha=trim_alpha)
        kb = out_path.stat().st_size // 1024
        extracted.append((rel_path, size, kb))

    # 1. Hero & About
    record("hero/hero-bg.webp", extract_xref_image(doc, 359))
    record("about/carlota-portrait.webp", extract_xref_image(doc, 377))

    # 2. 02 / Illustration — Lady of Shalott (Pages 5 & 6)
    record("projects/illustrations/shalott-cover.webp", extract_xref_image(doc, 405))
    record("projects/illustrations/shalott-endpaper.webp", extract_xref_image(doc, 402))
    record("projects/illustrations/shalott-mockup.webp", extract_xref_image(doc, 61))

    # Page 6 top 4 illustrations (left to right)
    record("projects/illustrations/shalott-illus-01.webp", extract_xref_image(doc, 71))
    record("projects/illustrations/shalott-illus-02.webp", extract_xref_image(doc, 69))
    record("projects/illustrations/shalott-illus-03.webp", extract_xref_image(doc, 423))
    record("projects/illustrations/shalott-illus-04.webp", extract_xref_image(doc, 68))

    # Page 6 right 2 horizontal illustrations (extracted cleanly via alpha mask on warm paper)
    p6 = doc[5]
    for idx, xref in enumerate((76, 77), start=5):
        raw_illus = extract_xref_image(doc, xref, find_smask(p6, xref))
        alpha_bbox = raw_illus.split()[-1].getbbox()
        if alpha_bbox:
            raw_illus = raw_illus.crop(alpha_bbox)
        pad = 36
        canvas = Image.new(
            "RGB",
            (raw_illus.width + pad * 2, raw_illus.height + pad * 2),
            (236, 228, 214),
        )
        canvas.paste(raw_illus, (pad, pad), raw_illus)
        record(f"projects/illustrations/shalott-illus-0{idx}.webp", canvas)

    # Page 6 bottom 4 poem pages (I to IV)
    record("projects/illustrations/shalott-poem-01.webp", extract_xref_image(doc, 72))
    record("projects/illustrations/shalott-poem-02.webp", extract_xref_image(doc, 74))
    record("projects/illustrations/shalott-poem-03.webp", extract_xref_image(doc, 73))
    record("projects/illustrations/shalott-poem-04.webp", extract_xref_image(doc, 75))

    # 3. 03 / Prints — Posters & Fictitious Magazine (Pages 8 & 9)
    record("projects/prints/poster-federico-1936.webp", extract_xref_image(doc, 86))
    record("projects/prints/poster-the-body.webp", extract_xref_image(doc, 88))
    record("projects/prints/poster-these-boots.webp", extract_xref_image(doc, 87))

    record("projects/prints/mag-dinosaur-cover.webp", extract_xref_image(doc, 93))
    record("projects/prints/mag-dinosaur-interior.webp", extract_xref_image(doc, 94))
    record("projects/prints/mag-hands-on.webp", extract_xref_image(doc, 95))
    # Page 9 open magazine spread (black frame + both facing pages)
    p9 = doc[8]
    record("projects/prints/mag-dinosaur-spread.webp", render_crop(p9, (143, 444, 610, 775)))

    # 4. 04 / Cyanotypes — Sacred Vanity (Pages 11, 12, 13)
    # Page 11 bottom 4 visual reference frames (clipped to page bounds y=439..810)
    p11 = doc[10]
    record("projects/cyanotypes/ref-01.webp", render_crop(p11, (0, 439.2, 435.0, 810.0)))
    record("projects/cyanotypes/ref-02.webp", render_crop(p11, (435.0, 439.2, 840.9, 810.0)))
    record("projects/cyanotypes/ref-03.webp", render_crop(p11, (840.9, 439.2, 1225.6, 810.0)))
    record("projects/cyanotypes/ref-04.webp", render_crop(p11, (1225.6, 439.2, 1440.0, 810.0)))

    # Page 12 & 13 curated cyanotype plates (rendered at exact framed crops from PDF)
    p12 = doc[11]
    record("projects/cyanotypes/cyano-burlap-edge.webp", render_crop(p12, (0.0, 81.0, 281.0, 393.0)))
    record("projects/cyanotypes/cyano-negativos.webp", render_crop(p12, (305.0, 81.0, 586.0, 393.0)))
    record("projects/cyanotypes/cyano-veil-blue.webp", render_crop(p12, (611.0, 81.0, 841.0, 393.0)))
    record("projects/cyanotypes/cyano-seal-print.webp", render_crop(p12, (867.0, 81.0, 1148.0, 393.0)))
    record("projects/cyanotypes/cyano-portada.webp", render_crop(p12, (1174.0, 81.0, 1440.0, 393.0)))
    record("projects/cyanotypes/cyano-heart-linen.webp", render_crop(p12, (0.0, 444.0, 405.0, 740.0)))
    record("projects/cyanotypes/cyano-heart-indigo.webp", render_crop(p12, (419.0, 444.0, 849.0, 740.0)))
    record("projects/cyanotypes/cyano-heart-weave.webp", render_crop(p12, (867.0, 444.0, 1300.0, 740.0)))

    p13 = doc[12]
    record("projects/cyanotypes/cyano-cross-beaded.webp", render_crop(p13, (313.0, 81.0, 545.0, 393.0)))
    record("projects/cyanotypes/cyano-cross-raw.webp", render_crop(p13, (577.0, 81.0, 809.0, 393.0)))
    record("projects/cyanotypes/cyano-mitre.webp", render_crop(p13, (841.0, 81.0, 1122.0, 393.0)))

    # 5. 05 / Proyectos Creativos en Desarrollo (TFG) (Pages 15-19)
    p15 = doc[14]
    record("projects/wip/concept-01.webp", render_crop(p15, (1019.8, 50.0, 1294.0, 249.0)))
    record("projects/wip/concept-02.webp", render_crop(p15, (1019.8, 285.0, 1294.1, 513.0)))
    record("projects/wip/concept-03.webp", render_crop(p15, (1019.8, 547.2, 1294.4, 729.0)))

    record("projects/wip/research-01-britney.webp", extract_xref_image(doc, 152))
    record("projects/wip/research-02-scoop.webp", extract_xref_image(doc, 153))
    record("projects/wip/research-03-sanctuary.webp", extract_xref_image(doc, 151))

    p17 = doc[16]
    record(
        "projects/wip/moodboard-composite.webp",
        extract_xref_image(doc, 158, find_smask(p17, 158)),
        trim_alpha=True,
    )

    record("projects/wip/exp-fatum-fortes.webp", extract_xref_image(doc, 163))
    record("projects/wip/exp-helmet.webp", extract_xref_image(doc, 162))
    record("projects/wip/exp-figurin.webp", extract_xref_image(doc, 164))

    record("projects/wip/proto-polaines.webp", extract_xref_image(doc, 170))

    # Copy compressed PDF (20 pages, ~10MB) to public/PORTFOLIO.pdf
    if PDF_DOWNLOAD_COPY.exists():
        shutil.copy2(PDF_DOWNLOAD_COPY, PUBLIC_DIR / "PORTFOLIO.pdf")
    else:
        shutil.copy2(PDF_SOURCE, PUBLIC_DIR / "PORTFOLIO.pdf")

    print(f"Extracted {len(extracted)} WebP assets:")
    for rel, (w, h), kb in extracted:
        print(f"  - {rel:<48} {w}x{h} ({kb} KB)")


if __name__ == "__main__":
    run()
