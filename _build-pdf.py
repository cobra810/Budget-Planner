"""Buduje PDF z pliku Markdown (pewne polskie znaki).

Uzycie:
    python _build-pdf.py roboczy/DOKUMENTACJA-PL.md
    python _build-pdf.py gotowy/DOCS-EN.md

Wynik: ten sam folder, ta sama nazwa, rozszerzenie .pdf
"""
import re
import sys
from pathlib import Path

import pymupdf

# Czcionki Windows z polskimi znakami (osadzane w PDF).
REG = "C:/Windows/Fonts/arial.ttf"
BOLD = "C:/Windows/Fonts/arialbd.ttf"
ITAL = "C:/Windows/Fonts/ariali.ttf"

# Obiekty Font do pomiaru szerokosci tekstu.
F_REG = pymupdf.Font(fontfile=REG)
F_BOLD = pymupdf.Font(fontfile=BOLD)
F_ITAL = pymupdf.Font(fontfile=ITAL)
FONT_OBJ = {"Doc": F_REG, "DocBold": F_BOLD, "DocIt": F_ITAL}

# Wymiary strony i marginesy (punkty: 1 cal = 72).
PAGE_W, PAGE_H = 595, 842          # A4
MARGIN = 56
MAX_W = PAGE_W - 2 * MARGIN
BLUE = (0x12 / 255, 0x30 / 255, 0x5C / 255)
DARK = (0x1A / 255, 0x1A / 255, 0x1A / 255)
GREY = (0.45, 0.45, 0.45)


def clean_inline(txt: str) -> str:
    """Usuwa skladnie Markdown: linki, pogrubienia, kursywe, kod."""
    txt = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", txt)   # [tekst](link) -> tekst
    txt = txt.replace("**", "").replace("__", "")
    txt = txt.replace("`", "")
    return txt


def wrap_lines(text, font, size, max_w):
    """Dzieli tekst na linie mieszczace sie w max_w."""
    words = text.split()
    lines, cur = [], ""
    fobj = FONT_OBJ.get(font, F_REG)
    for w in words:
        test = (cur + " " + w).strip()
        if fobj.text_length(test, fontsize=size) <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines or [""]


def build(md_path: Path) -> Path:
    raw = md_path.read_text(encoding="utf-8").splitlines()

    doc = pymupdf.open()
    page = doc.new_page(width=PAGE_W, height=PAGE_H)
    # Rejestrujemy czcionki z plikow i mapujemy nazwy uzywane ponizej.
    page.insert_font(fontname="DocBold", fontfile=BOLD)
    page.insert_font(fontname="Doc", fontfile=REG)
    page.insert_font(fontname="DocIt", fontfile=ITAL)
    y = MARGIN

    def new_page_if_needed(need=20):
        nonlocal page, y
        if y + need > PAGE_H - MARGIN:
            page = doc.new_page(width=PAGE_W, height=PAGE_H)
            page.insert_font(fontname="DocBold", fontfile=BOLD)
            page.insert_font(fontname="Doc", fontfile=REG)
            page.insert_font(fontname="DocIt", fontfile=ITAL)
            y = MARGIN

    for line in raw:
        s = line.rstrip()
        stripped = s.strip()

        if not stripped:
            y += 6
            continue
        if stripped.startswith("<!--"):
            continue

        # --- naglowki ---
        if stripped.startswith("#### "):
            txt, size, font, color, top = stripped[5:], 11, "DocBold", BLUE, 10
        elif stripped.startswith("### "):
            txt, size, font, color, top = stripped[4:], 12.5, "DocBold", BLUE, 12
        elif stripped.startswith("## "):
            txt, size, font, color, top = stripped[3:], 15, "DocBold", BLUE, 16
        elif stripped.startswith("# "):
            txt, size, font, color, top = stripped[2:], 20, "DocBold", BLUE, 6
        elif stripped.startswith(">"):
            quote = stripped.lstrip(">").strip()
            if not quote:
                continue
            txt, size, font, color, top = quote, 10, "DocIt", GREY, 2
        elif stripped.startswith(("- ", "* ")):
            txt, size, font, color, top = "•  " + stripped[2:], 10.5, "Doc", DARK, 2
        elif re.match(r"^\d+\.\s", stripped):
            txt, size, font, color, top = stripped, 10.5, "Doc", DARK, 2
        elif stripped.startswith("✅") or stripped.startswith("⬜"):
            txt, size, font, color, top = stripped, 10.5, "Doc", DARK, 2
        else:
            txt, size, font, color, top = stripped, 10.5, "Doc", DARK, 4

        # czyszczenie markdownu inline
        txt = clean_inline(txt)
        y += top
        for ln in wrap_lines(txt, font, size, MAX_W):
            new_page_if_needed(size + 4)
            page.insert_text((MARGIN, y), ln, fontname=font, fontsize=size, color=color)
            y += size + 4
        if stripped.startswith("# "):
            y += 4
            page.draw_line((MARGIN, y), (PAGE_W - MARGIN, y), color=BLUE, width=1.5)
            y += 6

    # rejestracja czcionek jako zasobow strony i podmiana na osadzone
    doc.save(str(md_path.with_suffix(".pdf")), garbage=4, deflate=True)
    doc.close()
    return md_path.with_suffix(".pdf")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit("Podaj plik .md, np. python _build-pdf.py roboczy/DOKUMENTACJA-PL.md")
    target = Path(sys.argv[1]).resolve()
    if not target.exists():
        raise SystemExit(f"Nie ma pliku: {target}")
    print(f"PDF gotowy: {build(target)}")
