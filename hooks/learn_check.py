"""MkDocs hook: keeps the beginner courses (docs/learn/) in step with the guide.

On every build it reads the links in the course pages and warns about:

1. Broken links - a lesson links to a page or section that no longer
   exists (for example after renumbering), or the section number written
   in the link no longer matches the section it points to.

2. Lessons to review - each course page carries a line

       <!-- learn-checked: 1.42 -->

   naming the version of the guide its lessons were last checked against.
   For every changelog entry newer than that, the hook lists the lessons
   that teach a section the entry links to (or a section above or below
   it). Read those lessons against the changed rule, correct them if
   needed, then raise the number in the line - and the review date under
   the title - to the current version. The list then clears.

Warnings appear in the output of `mkdocs serve`, `mkdocs build` and the
PDF build. They do not stop the build. The check relies on changelog
entries linking the exact sections they change.
"""

from __future__ import annotations

import logging
import posixpath
import re

log = logging.getLogger("mkdocs.hooks.learn_check")

FOLDER = "learn/"
_LINK = re.compile(r"\[([^\]]*)\]\(([^)\s#]*\.md)?(?:#([^)\s]+))?\)")
_NUM = re.compile(r"^\s*(\d+(?:\.\d+)*)\b")
_CHECKED = re.compile(r"<!--\s*learn-checked:\s*(\d+(?:\.\d+)*)\s*-->")
_ENTRY = re.compile(r"^## \[(\d+(?:\.\d+)*)\]", re.M)

_anchors: dict[str, dict[str, str]] = {}   # page -> {anchor: section number or ''}
_titles: dict[str, str] = {}               # page -> section number in its title, or ''
_courses: dict[str, str] = {}              # course page -> its Markdown
_changelog = ""


def _ver(text: str) -> tuple[int, ...]:
    return tuple(int(n) for n in text.split("."))


def _number(text: str) -> str:
    m = _NUM.match(re.sub(r"[*_`]", "", text or ""))
    return m.group(1) if m else ""


def _walk(items, out):
    for item in items:
        out[item.id] = _number(item.title)
        _walk(item.children, out)


def on_pre_build(config):
    _anchors.clear()
    _titles.clear()
    _courses.clear()


def on_page_markdown(markdown, page, config, files):
    global _changelog
    src = page.file.src_uri
    if src.startswith(FOLDER):
        _courses[src] = markdown
    elif src == "changelog.md":
        _changelog = markdown
    return markdown


def on_page_content(html, page, config, files):
    src = page.file.src_uri
    if not src.endswith(".md"):
        return html
    found: dict[str, str] = {}
    _walk(page.toc.items, found)
    _anchors[src] = found
    _titles[src] = _number(page.title or "")
    return html


def _links(markdown: str, base: str):
    """Each link in a page: (lesson heading, link text, target page, anchor)."""
    lesson = ""
    for line in markdown.splitlines():
        if line.startswith("## "):
            lesson = line[3:].strip()
        for m in _LINK.finditer(line):
            path, anchor = m.group(2), m.group(3)
            if not path and not anchor:
                continue
            target = posixpath.normpath(posixpath.join(posixpath.dirname(base), path)) if path else base
            yield lesson, m.group(1), target, anchor or ""


def _related(a: str, b: str) -> bool:
    """True if one section number is the other, or sits above or below it."""
    if not a or not b:
        return False
    x, y = a.split("."), b.split(".")
    n = min(len(x), len(y))
    return x[:n] == y[:n]


def on_post_build(config):
    if not _courses:
        return
    broken = 0
    seen = set()

    # 1. Broken links and wrong section numbers
    cites: dict[str, list] = {}
    for src, markdown in sorted(_courses.items()):
        cites[src] = []
        for lesson, text, target, anchor in _links(markdown, src):
            where = f"{src} ({lesson or 'top of page'})"
            if target not in _anchors:
                if target.endswith(".md"):
                    log.warning("Learn check: %s links to a page that does not exist: %s", where, target)
                    broken += 1
                continue
            if anchor and anchor not in _anchors[target]:
                if (lesson, target, anchor) in seen:
                    continue
                seen.add((lesson, target, anchor))
                log.warning("Learn check: %s links to a section that does not exist: %s#%s", where, target, anchor)
                broken += 1
                continue
            actual = _anchors[target][anchor] if anchor else _titles.get(target, "")
            written = _number(text)
            if written and actual and written != actual:
                log.warning("Learn check: %s cites %s, but the link goes to section %s (%s#%s)",
                            where, written, actual, target, anchor)
                broken += 1
            cites[src].append((lesson, target, anchor, actual))

    # 2. Lessons that teach a section changed since the course was last checked
    entries = []
    marks = list(_ENTRY.finditer(_changelog))
    for i, m in enumerate(marks):
        end = marks[i + 1].start() if i + 1 < len(marks) else len(_changelog)
        changed = []
        for _lesson, _text, target, anchor in _links(_changelog[m.end():end], "changelog.md"):
            if target.startswith(FOLDER) or target not in _anchors:
                continue
            number = _anchors[target].get(anchor, "") if anchor else _titles.get(target, "")
            changed.append((target, anchor, number))
        entries.append((m.group(1), changed))

    review = 0
    for src, markdown in sorted(_courses.items()):
        if src == FOLDER + "index.md":
            continue                      # the start page teaches no rules
        m = _CHECKED.search(markdown)
        if not m and "## Lesson " not in markdown:
            continue                      # a tool page, not a course
        if not m:
            log.warning("Learn check: %s has no '<!-- learn-checked: N.NN -->' line", src)
            continue
        checked = _ver(m.group(1))
        for version, changed in entries:
            if _ver(version) <= checked:
                continue
            hits: dict[str, set] = {}
            for lesson, target, anchor, number in cites[src]:
                for c_target, c_anchor, c_number in changed:
                    if target != c_target:
                        continue
                    same = (not c_anchor) or (not anchor) or anchor == c_anchor or _related(number, c_number)
                    if same:
                        hits.setdefault(lesson or "top of page", set()).add(c_number or c_target)
            for lesson, sections in hits.items():
                log.warning("Learn check: review %s, '%s' - version %s changed %s (course last checked at %s)",
                            src, lesson, version, ", ".join(sorted(sections)), m.group(1))
                review += 1

    if not broken and not review:
        log.info("Learn check: course links are sound and no lesson is waiting for review.")
