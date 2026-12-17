"""MkDocs hook: section numbers in headings, the section list, and recent-change marks.

1. Wraps the section number at the start of each heading (H1-H6) in
   <span class="sg-hnum">, so the stylesheet can set it apart:

       <h2 id="331-core-rules">3.3.1 Core Rules   ->
       <h2 id="331-core-rules"><span class="sg-hnum">3.3.1</span> Core Rules

   Only the page HTML changes; the heading text, anchors, the sidebar
   contents and search are unaffected. Plain in the PDF.

2. Writes assets/sections.json at the end of the build:

       {"sections": [{"n": "3.3.1", "t": "Core Rules", "u": "editorial/capitalization/#331-core-rules"}, ...],
        "updated":  {"editorial/capitalization/": [{"id": "33214-...", "v": "1.36", "d": "2026-12-16",
                                                    "c": "137-2026-12-16", "t": "3.3.2.14 Ages ...", "p": "3.3 Capitalization"}], ...}}

   'sections' feeds the 'Go to section' box; 'updated' feeds the
   'Updated in 1.xx' marks (extra.js) and the 'Sections changed
   recently' list on Home (reader-tools.js).
   A section is marked when one of the latest UPDATED_VERSIONS entries in
   docs/changelog.md links to it (a link to the page itself marks the page
   title). The newest such entry wins. Home is never marked.
"""

from __future__ import annotations

import html as _html
import json
import posixpath
import re
from pathlib import Path

UPDATED_VERSIONS = 5

_NUM_RE = re.compile(r"(<h[1-6](?:\s[^>]*)?>)(\d+(?:\.\d+)*)(?=\s)")
_HEAD_RE = re.compile(r'<h([1-6])\s[^>]*?id="([^"]+)"[^>]*>(.*?)</h\1>', re.S)
_ENTRY_RE = re.compile(r"^## \[(\d+(?:\.\d+)*)\]\s*[–-]\s*(\d{4}-\d{2}-\d{2})\s*$", re.M)
_LINK_RE = re.compile(r"\]\(([^)#\s]+\.md)(?:#([^)\s]+))?\)")

_sections: list[dict] = []
_updated_src: dict[tuple[str, str], dict] = {}
_updated: dict[str, list[dict]] = {}


def _slug(text: str) -> str:
    # Python-Markdown's default toc slugify
    text = re.sub(r"[^\w\s-]", "", text).strip().lower()
    return re.sub(r"[-\s]+", "-", text)


def on_pre_build(config):
    """Read the changelog: which pages and sections changed recently."""
    _sections.clear()
    _updated.clear()
    _updated_src.clear()
    path = Path(config["docs_dir"]) / "changelog.md"
    if not path.exists():
        return
    text = path.read_text(encoding="utf-8")
    entries = list(_ENTRY_RE.finditer(text))
    if not entries:
        return
    for i, m in enumerate(entries[:UPDATED_VERSIONS]):
        body = text[m.end(): entries[i + 1].start() if i + 1 < len(entries) else len(text)]
        info = {"v": m.group(1), "d": m.group(2), "c": _slug(m.group(0)[3:])}
        for link in _LINK_RE.finditer(body):
            src = posixpath.normpath(link.group(1))
            key = (src, link.group(2) or "")
            _updated_src.setdefault(key, info)  # entries run newest first


def on_page_content(html, page, config, files):
    url = page.url
    src = page.file.src_uri
    titles = {}
    for level, hid, inner in _HEAD_RE.findall(html):
        inner = re.sub(r'<a class="headerlink".*?</a>', "", inner, flags=re.S)
        text = _html.unescape(re.sub(r"<[^>]+>", "", inner)).strip()
        titles[hid] = text
        if level == "1":
            titles[""] = text
        m = re.match(r"(\d+(?:\.\d+)*)\s+(.*)", text)
        if m:
            _sections.append({"n": m.group(1), "t": m.group(2),
                              "u": url if level == "1" else f"{url}#{hid}"})
    page_title = titles.get("", page.title or "")
    marks = []
    for (s, anchor), info in _updated_src.items():
        if s == src:
            # t: the heading's text (with its number); p: the page's title
            marks.append(dict(info, id=anchor, t=titles.get(anchor, page_title), p=page_title))
    if marks and url:
        _updated[url] = marks
    return _NUM_RE.sub(r'\1<span class="sg-hnum">\2</span>', html)


def on_post_build(config):
    out = Path(config["site_dir"]) / "assets" / "sections.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    seen, sections = set(), []
    for s in _sections:
        if s["n"] not in seen:
            seen.add(s["n"])
            sections.append(s)
    sections.sort(key=lambda s: [int(x) for x in s["n"].split(".")])
    out.write_text(json.dumps({"sections": sections, "updated": _updated},
                              ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
