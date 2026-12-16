"""MkDocs hook: section numbers in headings.

Wraps the section number at the start of each heading (H1-H6) in
<span class="sg-hnum">, so the stylesheet can set it apart from the
heading text:

    <h2 id="331-core-rules">3.3.1 Core Rules   ->
    <h2 id="331-core-rules"><span class="sg-hnum">3.3.1</span> Core Rules

Only the page HTML changes. The heading text, its anchor, the page
contents in the sidebar, and search are unaffected. Styled in
docs/assets/stylesheets/extra.css; plain in the PDF (resources/print.css
does not style it).
"""

from __future__ import annotations

import re

# a heading opening tag followed directly by a number such as 3, 3.3 or 3.3.1.2
_NUM_RE = re.compile(r"(<h[1-6](?:\s[^>]*)?>)(\d+(?:\.\d+)*)(?=\s)")


def on_page_content(html, page, config, files):
    return _NUM_RE.sub(r'\1<span class="sg-hnum">\2</span>', html)
