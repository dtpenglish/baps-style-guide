"""MkDocs hook: data for the 'Check a Passage' page (docs/learn/check.md).

The checker (docs/assets/javascripts/check.js) is plain pattern matching
in the reader's browser - no AI and no server. So that it stays in step
with the guide, this hook writes assets/checker.json on every build:

- refs     each rule's section: number, title and address. The key is
           what check.js uses; the value in REFS below is the page and
           anchor. A section that has moved or been renumbered gives a
           build warning - correct its line in REFS.
- words    the 3.6.6 Indic word list (italic or roman, with plurals)
- spell    5.5.2 'variants to avoid' -> preferred spelling
- british  3.18.3 'Not' -> 'Use'
- tithi    4.6.3 'Sometimes seen' -> preferred
- months   the 12 Gujarati months (4.6.6)

A word added to one of those tables is picked up at the next build.
The patterns themselves (dates, dashes, quotation marks...) are in
check.js; when such a rule changes, change its pattern there.
"""

from __future__ import annotations

import difflib
import json
import logging
import re
from pathlib import Path

log = logging.getLogger("mkdocs.hooks.checker")

REFS = {
    # spelling
    "ize":        "editorial/spelling.md#3181-oxford-ize",
    "ise":        "editorial/spelling.md#3182-words-that-keep-ise",
    "british":    "editorial/spelling.md#3183-british-forms",
    "past":       "editorial/spelling.md#3185-past-forms-learnt-burnt-dreamt-spelt",
    "spellings":  "diacritics/spelling-variants.md#552-accepted-spellings",
    # punctuation
    "quotes":     "editorial/punctuation.md#3101-quotation-marks",
    "closing":    "editorial/punctuation.md#31011-punctuation-at-a-closing-quotation-mark",
    "dashes":     "editorial/punctuation.md#3102-dashes",
    "fromto":     "editorial/punctuation.md#31022-ranges-with-from-and-between",
    "oxford":     "editorial/punctuation.md#3103-series-and-the-oxford-comma",
    "spacing":    "editorial/punctuation.md#3105-spacing",
    "gloss":      "editorial/quotation-marks.md#3912-translation-clarified-single-quotes-around-the-translation",
    "speech":     "editorial/quotation-marks.md#3913-quoted-speech-double-quotes",
    "periods":    "editorial/abbreviations.md#3121-periods-truncations-vs-contractions",
    "latin":      "editorial/abbreviations.md#3127-commas-with-ie-eg-and-etc",
    "poss1":      "editorial/apostrophes.md#3141-possessive-singular-nouns",
    "poss2":      "editorial/apostrophes.md#3142-possessive-plural-nouns",
    "apos":       "editorial/apostrophes.md#3147-what-an-apostrophe-doesnt-do",
    # numbers and dates
    "numrule":    "editorial/numbers.md#381-the-rule",
    "numerals":   "editorial/numbers.md#383-use-numerals",
    "sentstart":  "editorial/numbers.md#3841-dont-start-a-sentence-with-a-numeral",
    "vsyear":     "editorial/numbers.md#3845-vs-vikram-samvat-years",
    "grouping":   "editorial/numbers.md#3846-digit-grouping-lakh-and-crore",
    "dmy":        "editorial/numbers.md#3861-day-month-year",
    "daterange":  "editorial/numbers.md#3862-date-ranges",
    "hindudate":  "editorial/numbers.md#3863-hindu-calendar-dates",
    "tithirule":  "tithis/index.md#41-the-rule",
    "sudvad":     "tithis/index.md#462-fortnight-designators-sud-and-vad",
    "variants":   "tithis/index.md#463-variant-spellings",
    # capitals
    "lower":      "editorial/capitalization.md#3322-lowercase",
    "office":     "editorial/capitalization.md#3329-titles-of-office",
    "bookparts":  "editorial/capitalization.md#33217-parts-of-a-book",
    "pronouns":   "editorial/capitalization.md#33218-pronouns-for-god-and-the-satpurush",
    # Indic words
    "wordlist":   "editorial/italics.md#366-indic-word-list",
    "es":         "editorial/plurals.md#3714-words-ending-in-s-sh-ch-x-or-z",
    "diacritics": "diacritics/sap-policy.md#521-the-rule",
    "shastra":    "editorial/citations.md#3157-hindu-shastra-citations",
    "format":     "editorial/citations.md#31572-citation-format",
    "vach":       "editorial/citations.md#31573-vachanamrut",
    "honorific":  "translation/translation-rules.md#2256-honorifics-his-holiness-and-param-pujya",
    "sadhus":     "translation/translation-rules.md#2257-sadhus",
    "akshar":     "translation/translation-rules.md#2251-bhagwan-swaminarayan",
    # wording
    "clear":      "editorial/tone-and-voice.md#322-writing-clear-sentences",
    "contr":      "editorial/tone-and-voice.md#324-contractions",
    "claims":     "editorial/tone-and-voice.md#326-claims-and-superlatives",
    "renderings": "translation/renderings.md#233-renderings",
    "distinct":   "translation/renderings.md#234-distinctions-to-preserve",
    "needful":    "pitfalls/index.md#1121-do-the-needful-kindly-revert",
    "prepone":    "pitfalls/index.md#1122-prepone",
    "cousin":     "pitfalls/index.md#1124-cousin-sister-cousin-brother",
    "station":    "pitfalls/index.md#1125-out-of-station",
    "passout":    "pitfalls/index.md#1126-pass-out-graduate",
    "goodname":   "pitfalls/index.md#1127-good-name-what-is-your-good-name",
    "pleon":      "pitfalls/index.md#1129-pleonastic-prepositions-discuss-about-return-back-reach-at-mention-about-order-for",
    "native":     "pitfalls/index.md#11211-native-place",
    "back":       "pitfalls/index.md#11212-years-back-days-back-years-ago",
    "business":   "pitfalls/index.md#11214-over-formal-business-english-the-same-the-undersigned-please-find-attached-herewith",
    "sameto":     "pitfalls/index.md#11216-same-to-same-reduplication-for-emphasis",
    "tilldate":   "pitfalls/index.md#11218-other-indian-english-phrasings-till-date-came-to-know-as-per",
    "allnot":     "pitfalls/index.md#1134-all-not-for-no",
    "bysitting":  "pitfalls/index.md#1135-by-sitting-on-besine-karine",
    "wordfor":    "pitfalls/index.md#1137-word-for-word-phrases-keep-association-with-asked-a-question-to",
}

# 5.5.2 variants that are also ordinary English words: never flagged
SKIP_VARIANTS = {"gun"}

_sections: dict[str, dict[str, str]] = {}   # page -> {anchor: heading text}
_source: dict[str, str] = {}                # page -> Markdown
_NEEDED = {
    "editorial/italics.md", "editorial/spelling.md",
    "diacritics/spelling-variants.md", "tithis/index.md",
}


def _walk(items, out):
    for item in items:
        out[item.id] = item.title
        _walk(item.children, out)


def on_pre_build(config):
    _sections.clear()
    _source.clear()


def on_page_markdown(markdown, page, config, files):
    if page.file.src_uri in _NEEDED:
        _source[page.file.src_uri] = markdown
    return markdown


def on_page_content(html, page, config, files):
    src = page.file.src_uri
    if src.endswith(".md"):
        found: dict[str, str] = {}
        _walk(page.toc.items, found)
        _sections[src] = found
    return html


def _plain(cell: str) -> str:
    cell = re.sub(r"\*?\([^)]*\)\*?", "", cell)          # (notes)
    cell = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", cell)  # links
    return re.sub(r"[*_`]", "", cell).strip()


def _rows(markdown: str, start: str, stop: str):
    """Table rows (lists of cells) between two heading prefixes."""
    m = re.search(r"^#{2,4} " + re.escape(start) + r"\b.*$", markdown, flags=re.M)
    if not m:
        return
    rest = markdown[m.end():]
    n = re.search(r"^#{2,4} " + re.escape(stop) + r"\b", rest, flags=re.M)
    for line in (rest[:n.start()] if n else rest).splitlines():
        line = line.strip()
        if not line.startswith("|") or re.match(r"^\|[\s:|-]+\|$", line):
            continue
        yield [c.strip() for c in line.strip("|").split("|")]


def _words():
    out = []
    for cells in _rows(_source.get("editorial/italics.md", ""), "3.6.6", "3.6.7"):
        if len(cells) < 4 or cells[0].lower() == "word":
            continue
        treat = cells[2].strip().lower()
        if treat not in ("italic", "roman"):
            continue                                  # 'To be decided' and the like
        word = _plain(cells[0])
        if not re.fullmatch(r"[A-Za-z-]+", word):
            continue
        forms = [word]
        plural = _plain(cells[3])
        if plural and plural != "–":
            forms += [p.strip() for p in re.split(r"\bor\b|,", plural) if re.fullmatch(r"[A-Za-z-]+", p.strip())]
        out.append({"f": forms, "i": treat == "italic"})
    return out


def _pairs(rows, good_col, bad_col):
    out = []
    for cells in rows:
        if len(cells) <= max(good_col, bad_col):
            continue
        good_raw, bad_raw = cells[good_col], cells[bad_col]
        note = " ".join(re.findall(r"\(([^)]*)\)", good_raw + " " + bad_raw)).strip()
        goods = [g.strip() for g in _plain(good_raw).split(",") if g.strip()]
        bads = [b.strip() for b in _plain(bad_raw).split(",") if b.strip()]
        if not goods or not bads or goods[0].lower() in ("preferred", "preferred spelling", "use"):
            continue
        for i, bad in enumerate(bads):
            good = max(goods, key=lambda g: difflib.SequenceMatcher(None, g.lower(), bad.lower()).ratio())
            if not re.fullmatch(r"[A-Za-z][A-Za-z -]*", bad) or bad in SKIP_VARIANTS:
                continue
            if " or " in good or not re.fullmatch(r"[A-Za-z][A-Za-z -]*", good):
                continue
            if bad.lower() == good.lower() and bad == good:
                continue
            out.append([bad, good, note] if note else [bad, good])
    return out


def on_post_build(config):
    refs = {}
    for key, target in REFS.items():
        page, _, anchor = target.partition("#")
        title = _sections.get(page, {}).get(anchor)
        if title is None:
            log.warning("Checker: the section for rule '%s' was not found: %s", key, target)
            continue
        m = re.match(r"\s*(\d+(?:\.\d+)*)\s+(.*)", title)
        url = (page[:-len("index.md")] if page.endswith("index.md") else page[:-3] + "/") + "#" + anchor
        refs[key] = {"n": m.group(1) if m else "", "t": m.group(2) if m else title, "u": url}

    tithis = _source.get("tithis/index.md", "")
    months = [m for m in (
        _plain(c[1]) for c in _rows(tithis, "4.6.6", "4.7") if len(c) > 1 and c[0].strip().isdigit()
    ) if re.fullmatch(r"[A-Za-z]+", m)]
    tithi = [p for p in _pairs(_rows(tithis, "4.6.3", "4.6.4"), 0, 1)
             if " " not in p[0] and " " not in p[1] and p[1][0].isupper()]

    data = {
        "refs": refs,
        "words": _words(),
        "spell": _pairs(_rows(_source.get("diacritics/spelling-variants.md", ""), "5.5.2", "5.5.3"), 0, 1),
        "british": _pairs(_rows(_source.get("editorial/spelling.md", ""), "3.18.3", "3.18.4"), 0, 1),
        "tithi": tithi,
        "months": months,
    }
    for name in ("words", "spell", "british", "tithi", "months"):
        if not data[name]:
            log.warning("Checker: no entries were read for '%s' - has its table moved or changed shape?", name)

    out = Path(config["site_dir"]) / "assets" / "checker.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
