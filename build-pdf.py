#!/usr/bin/env python
"""Build the BAPS SAP Style Guide as a single PDF.

Workflow:
1. Run `mkdocs build` so mkdocs-print-site-plugin produces the
   consolidated page at site/print_page/index.html.
2. Inject our print stylesheet into that page.
3. Launch Chromium via Playwright, build the Contents page, and
   print the page to PDF. The PDF is rendered twice: the first pass
   finds the page each chapter starts on, the second pass prints
   those page numbers in the Contents.
4. Copy the PDF to docs/downloads/files/ for the Downloads page.
5. Print the checklists page (9.4) on its own, with
   resources/checklists-print.css, to
   docs/downloads/files/sap-checklists.pdf.
6. Print the loanwords list (5.6) on its own, with
   resources/loanwords-print.css, to
   docs/downloads/files/sap-indic-loanwords.pdf. (The Style Guide PDF
   prints a note in place of the list.)

Output: site/pdf/baps-style-guide.pdf

First-time setup on a fresh machine:
    pip install -r requirements.txt
    python -m playwright install chromium

Run from the project root:
    python build-pdf.py
"""

from __future__ import annotations

import asyncio
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "site"
PRINT_PAGE = SITE / "print_page" / "index.html"
PRINT_CSS = ROOT / "resources" / "print.css"
OUTPUT = SITE / "pdf" / "baps-style-guide.pdf"
# Also publish the PDF to docs/downloads/files/ so it's picked up by
# the next site build and served from the Downloads page.
DOWNLOADS_COPY = ROOT / "docs" / "downloads" / "files" / "baps-style-guide.pdf"
# The checklists page (9.4) is also printed on its own, for paper use.
CHECKLISTS_PAGE = SITE / "workflows" / "checklists" / "index.html"
CHECKLISTS_CSS = ROOT / "resources" / "checklists-print.css"
CHECKLISTS_COPY = ROOT / "docs" / "downloads" / "files" / "sap-checklists.pdf"
# The loanwords list (5.6) is printed on its own, not in the Style Guide PDF.
LOANWORDS_PAGE = SITE / "diacritics" / "indic-loanwords" / "index.html"
LOANWORDS_CSS = ROOT / "resources" / "loanwords-print.css"
LOANWORDS_COPY = ROOT / "docs" / "downloads" / "files" / "sap-indic-loanwords.pdf"


def build_site() -> None:
    print("[1/3] Building site (mkdocs build) ...")
    subprocess.run(
        [sys.executable, "-m", "mkdocs", "build", "--clean"],
        cwd=ROOT,
        check=True,
    )


def inject_print_css() -> None:
    """Copy print.css into the site and link it from the print page."""
    print("[2/3] Injecting print stylesheet ...")
    if not PRINT_PAGE.exists():
        raise SystemExit(
            f"Print page not found at {PRINT_PAGE}. "
            "Is mkdocs-print-site-plugin installed and enabled in mkdocs.yml?"
        )

    # Copy print.css into the built site so file:// URLs can resolve it.
    dest_css = SITE / "assets" / "stylesheets" / "print-pdf.css"
    dest_css.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(PRINT_CSS, dest_css)

    # Inject the <link> into the print page's <head>.
    html = PRINT_PAGE.read_text(encoding="utf-8")
    link_tag = '<link rel="stylesheet" href="../assets/stylesheets/print-pdf.css">'
    if link_tag not in html:
        html = html.replace("</head>", f"  {link_tag}\n</head>", 1)
        PRINT_PAGE.write_text(html, encoding="utf-8")


# Builds the Contents list inside #print-page-toc from the chapter
# headings (H1) of the print page. mkdocs-print-site-plugin's own
# generate_toc() copies Material's right-hand sidebar, which does not
# exist when the theme feature 'toc.integrate' is on, so it leaves the
# Contents page empty. An H1 with no id is a Part divider ("Editorial");
# an H1 with an id is a chapter. A chapter outside any Part group
# (Home, Tithis, Changelog ...) is marked 'pdf-toc-top' so the
# stylesheet can set it apart from the group above it. Returns the
# chapter titles in order.
BUILD_TOC_JS = """
() => {
  const nav = document.querySelector('#print-page-toc nav');
  if (!nav) return [];
  nav.querySelectorAll('ul').forEach(u => u.remove());
  const list = document.createElement('ul');
  list.className = 'pdf-toc';
  const titles = [];
  const heads = document.querySelectorAll('#print-site-page section.print-page h1');
  for (const h of heads) {
    if (h.closest('#print-page-toc')) continue;
    const copy = h.cloneNode(true);
    copy.querySelectorAll('.headerlink').forEach(e => e.remove());
    const title = copy.textContent.replace(/\\s+/g, ' ').trim();
    if (!title) continue;
    const li = document.createElement('li');
    if (!h.id) {
      li.className = 'pdf-toc-part';
      li.textContent = title;
    } else {
      const n = titles.length;
      const mark = document.createElement('a');
      mark.id = 'pdf-toc-' + n;
      h.prepend(mark);
      const grouped = (h.closest('section.print-page').getAttribute('heading-number') || '').includes('.');
      li.className = grouped ? 'pdf-toc-chapter' : 'pdf-toc-chapter pdf-toc-top';
      const a = document.createElement('a');
      a.href = '#pdf-toc-' + n;
      for (const [cls, text] of [['pdf-toc-text', title], ['pdf-toc-dots', ''], ['pdf-toc-page', '']]) {
        const s = document.createElement('span');
        s.className = cls;
        s.textContent = text;
        a.appendChild(s);
      }
      li.appendChild(a);
      titles.push(title);
    }
    list.appendChild(li);
  }
  nav.appendChild(list);
  return titles;
}
"""

SET_TOC_PAGES_JS = """
(pages) => {
  document.querySelectorAll('#print-page-toc .pdf-toc-page').forEach((s, i) => {
    s.textContent = pages[i] == null ? '' : String(pages[i]);
  });
}
"""


def _squash(text: str) -> str:
    """Letters and digits only, lower-cased -- PDF text extraction
    adds and drops spaces, so compare without them."""
    return re.sub(r"[^0-9a-z]", "", text.lower())


def find_chapter_pages(pdf_path: Path, titles: list[str]) -> list[int | None]:
    """Return the 1-based page each chapter starts on. Every chapter
    heading begins a new page, so its title is the first text on that
    page; pages are searched in order. Page 1 is the cover, which
    opens with the guide's own title, so the search starts at page 2."""
    from pypdf import PdfReader

    texts = [_squash(p.extract_text() or "") for p in PdfReader(str(pdf_path)).pages]
    pages: list[int | None] = []
    start = 1
    for title in titles:
        key = _squash(title)
        found = None
        for i in range(start, len(texts)):
            if key and key in texts[i][: len(key) + 4]:
                found = i
                break
        if found is None:
            print(f"  [warn] Contents: no page found for '{title}'")
            pages.append(None)
        else:
            pages.append(found + 1)
            start = found + 1
    return pages


async def render_pdf() -> None:
    print(f"[3/3] Rendering PDF -> {OUTPUT.relative_to(ROOT)} ...")
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)

    from playwright.async_api import async_playwright  # imported here so the
    # script gives a friendly error if Playwright isn't installed.

    file_url = "file:///" + PRINT_PAGE.resolve().as_posix()

    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context = await browser.new_context()
        page = await context.new_page()
        await page.goto(file_url, wait_until="networkidle", timeout=120_000)
        # Wait an extra moment for any client-side rendering (Mermaid).
        await page.wait_for_timeout(2_500)
        await page.emulate_media(media="print")
        pdf_options = dict(
            path=str(OUTPUT),
            format="A4",
            margin={
                "top": "25mm",
                "bottom": "22mm",
                "left": "22mm",
                "right": "22mm",
            },
            print_background=True,
            display_header_footer=False,
            prefer_css_page_size=True,
        )
        # Pass 1: Contents without page numbers, to learn where each
        # chapter lands. Pass 2: the same document with the numbers
        # filled in (they sit on existing lines, so nothing reflows).
        titles = await page.evaluate(BUILD_TOC_JS)
        await page.pdf(**pdf_options)
        pages = find_chapter_pages(OUTPUT, titles)
        await page.evaluate(SET_TOC_PAGES_JS, pages)
        await page.pdf(**pdf_options)
        await browser.close()

    size_mb = OUTPUT.stat().st_size / 1024 / 1024
    print(f"\n[OK] Wrote {OUTPUT.relative_to(ROOT)} ({size_mb:.1f} MB)")


def publish_to_downloads() -> None:
    """Copy the freshly built PDF into docs/downloads/files/ so the
    next mkdocs build (and the live site) serves it from the
    Downloads page."""
    DOWNLOADS_COPY.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(OUTPUT, DOWNLOADS_COPY)
    print(f"[OK] Copied to {DOWNLOADS_COPY.relative_to(ROOT)} for the site Downloads page.")


async def render_single(source: Path, css: Path, out: Path, what: str) -> None:
    """Print one page of the site to its own PDF, with its own stylesheet."""
    if not source.exists():
        print(f"[--] {what} page not found; skipping {out.name}.")
        return
    from playwright.async_api import async_playwright

    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto(source.resolve().as_uri(), wait_until="networkidle", timeout=120_000)
        await page.emulate_media(media="print")
        await page.add_style_tag(content=css.read_text(encoding="utf-8"))
        out.parent.mkdir(parents=True, exist_ok=True)
        await page.pdf(path=str(out), format="A4",
                       print_background=True, prefer_css_page_size=True)
        await browser.close()
    print(f"[OK] Wrote {out.relative_to(ROOT)} ({what.lower()} for printing).")


async def render_checklists() -> None:
    """Print the 9.4 checklists page to its own PDF for paper use."""
    await render_single(CHECKLISTS_PAGE, CHECKLISTS_CSS, CHECKLISTS_COPY, "Checklists")


async def render_loanwords() -> None:
    """Print the 5.6 loanwords list to its own PDF."""
    await render_single(LOANWORDS_PAGE, LOANWORDS_CSS, LOANWORDS_COPY, "Loanwords list")


def main() -> None:
    build_site()
    inject_print_css()
    asyncio.run(render_pdf())
    publish_to_downloads()
    asyncio.run(render_checklists())
    asyncio.run(render_loanwords())


if __name__ == "__main__":
    main()
