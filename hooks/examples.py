"""MkDocs hook: right and wrong examples.

Chapters mark examples with ✅ (do) and ❌ (don't). This turns each mark
into <span class="sg-mark sg-mark--do|dont"> (a round ✓ or ✗), and tags a
list item that starts with a mark:

    <li class="sg-ex sg-ex--do">     starts with ✅, no ❌ in it
    <li class="sg-ex sg-ex--dont">   starts with ❌, no ✅ in it
    <li class="sg-ex sg-ex--pair">   holds both (✅ 100,000  ❌ 1,00,000): the two
                                     halves are wrapped in span.sg-ex__half

Styled in docs/assets/stylesheets/extra.css. The PDF is not affected: the
print page is assembled from the Markdown output before this hook runs, so
it keeps the ✅ / ❌ characters. Writers keep typing ✅ and ❌ in Markdown;
nothing else changes. Code blocks are left alone.
"""

from __future__ import annotations

import re

_MARKS = {
    "✅": '<span class="sg-mark sg-mark--do" role="img" aria-label="Right">✓</span>',
    "❌": '<span class="sg-mark sg-mark--dont" role="img" aria-label="Wrong">✗</span>',
}
_MARK_RE = re.compile("✅|❌")
_LI_RE = re.compile(r"<li>((?:\s|<p>)*)(✅|❌)(.*?)(?=</li>|<ul|<ol)", re.S)
_TRAIL_RE = re.compile(r"(?:\s|&nbsp;|&#160;|\u00a0|\u2003|\u2002)+$")
_PRE_RE = re.compile(r"(<pre\b.*?</pre>|<code\b.*?</code>)", re.S)


def _tag_items(html: str) -> str:
    def li(m):
        first, rest = m.group(2), m.group(3)
        other = "❌" if first == "✅" else "✅"
        if other not in rest:
            kind = "do" if first == "✅" else "dont"
            return f'<li class="sg-ex sg-ex--{kind}">{m.group(1)}{first}{rest}'
        # both marks: two halves side by side, each with its own tint
        k = rest.index(other)
        left = _TRAIL_RE.sub("", first + rest[:k])
        right = rest[k:]
        tail = ""
        if right.endswith("</p>"):
            right, tail = right[:-4], "</p>"
        half = lambda mark, body: f'<span class="sg-ex__half sg-ex__half--{"do" if mark == "✅" else "dont"}">{body}</span>'
        return (f'<li class="sg-ex sg-ex--pair">{m.group(1)}'
                f'{half(first, left)}{half(other, right.strip())}{tail}')
    return _LI_RE.sub(li, html)


def on_page_content(html, page, config, files):
    if "✅" not in html and "❌" not in html:
        return html
    parts = _PRE_RE.split(html)
    for i in range(0, len(parts), 2):          # even parts are outside code
        parts[i] = _MARK_RE.sub(lambda m: _MARKS[m.group(0)], _tag_items(parts[i]))
    return "".join(parts)
