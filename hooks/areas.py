"""MkDocs hook: a colour and an icon for each area of the guide.

The areas are the header tabs. Each page is tagged with its area,
from its folder:

    <body ... data-sg-area="editorial">   (and <meta name="sg-area" content="editorial">)

and the stylesheet (extra.css, 'Area colours') gives each area its
own accent colour: section numbers in headings, rule boxes, the line
beside the section list in the sidebar, and the current-section strip.

It also puts the area's icon (the same one as on the Home page card)
in front of each tab's name, and tags each Home page card with its
area so the card carries the colour too.

The print page is left untouched, so the PDF keeps one colour.
To add an area: add it to AREAS (folders, tab label, icon from the
theme's Material Design icon set) and give it colours in extra.css.
"""

from __future__ import annotations

import html as _html
import re
from pathlib import Path

import material

# key: (folders, tab label, icon)
AREAS = {
    "home":        ((), "Home", "home-outline"),
    "learn":       (("learn",), "Learn", "school-outline"),
    "translation": (("concepts", "translation"), "Concepts & Translation", "translate"),
    "editorial":   (("editorial",), "Editorial", "pencil-outline"),
    "diacritics":  (("tithis", "diacritics"), "Tithis & Diacritics", "format-letter-matches"),
    "production":  (("indesign", "epub", "scripts", "workflows"), "Production", "file-document-outline"),
    "discussions": (("discussions", "pitfalls"), "Discussions & Pitfalls", "alert-circle-outline"),
    "resources":   ((), "Resources", "lifebuoy"),
}

_ICONS = Path(material.__file__).parent / "templates" / ".icons" / "material"
_svg: dict[str, str] = {}


def _icon(name: str) -> str:
    if name not in _svg:
        path = _ICONS / f"{name}.svg"
        svg = path.read_text(encoding="utf-8").strip() if path.exists() else ""
        _svg[name] = svg.replace("<svg ", '<svg aria-hidden="true" ', 1)
    return _svg[name]


def _area(src: str) -> str:
    if src == "index.md":
        return "home"
    folder = src.split("/", 1)[0] if "/" in src else ""
    for key, (folders, _label, _icon_name) in AREAS.items():
        if folder in folders:
            return key
    return "resources"           # utility pages at the top level


def _is_print(page) -> bool:
    return (page.url or "").startswith("print_page")


def on_page_content(html, page, config, files):
    # Home page cards: tag each with its area
    if page.file.src_uri != "index.md":
        return html
    for key, (_f, label, _i) in AREAS.items():
        title = re.escape(_html.escape(label, quote=False))
        html = re.sub(
            r"<li>(\s*<p>\s*<span class=\"twemoji\">(?:(?!</li>).)*?<strong>" + title + r"</strong>)",
            rf'<li data-sg-area="{key}">\1', html, count=1, flags=re.S)
    return html


_TAB_RE = re.compile(r'(<a href="[^"]*" class="md-tabs__link">)(\s*)([^<]+?)(\s*</a>)')


def on_post_page(output, page, config):
    if _is_print(page):
        return output
    area = _area(page.file.src_uri)
    output = re.sub(r"<body ", f'<body data-sg-area="{area}" ', output, count=1)
    # The theme's instant page changes swap the page but keep <body>;
    # extra.js copies this into <body data-sg-area> after each change.
    output = output.replace("</head>", f'<meta name="sg-area" content="{area}">\n</head>', 1)

    labels = {_html.escape(label, quote=False): name for _k, (_f, label, name) in AREAS.items()}

    def tab(m):
        name = labels.get(m.group(3).strip())
        if not name:
            return m.group(0)
        return f'{m.group(1)}<span class="sg-tab-icon">{_icon(name)}</span>{m.group(3).strip()}{m.group(4)}'

    return _TAB_RE.sub(tab, output)
