"""Generate 5.6 Indic Loanwords in the OED (docs/diacritics/indic-loanwords.md)
from the DTP team's loanwords workbook.

Usage:
    python build-loanwords.py "path/to/Indic_Loanwords_Confirmed_v1.1.xlsx"

The workbook is only read, never changed. The script reads its 'Confirmed
Loanwords' sheet, finding the columns by their headings: Word, Alternative
Spellings, Source Language, Original Script Spelling, IAST Transliteration,
IPA Spelling, Meaning, First Recorded Use (OED), OED Check.

What the script does:
- keeps every row whose OED Check starts 'Confirmed'; the page lists these
  words and no others, so a word taken out of the workbook leaves the page
  at the next run (an older 'Master List' workbook is still read: rows whose
  Status is 'Existing');
- merges duplicate entries: rows such as 'Pandit', 'Pundit', and
  'Pandit/Pundit' become one entry, headed by the first form of the
  slashed row, with the other forms as other spellings;
- lowercases headwords and spellings, except the proper names in
  PROPER_NAMES below;
- adds SAP's treatment (roman, italic, to be decided) from the 3.6.6 Indic
  Word List in docs/editorial/italics.md;
- writes the page: text, filter box (docs/assets/javascripts/loanwords.js),
  and the table as HTML. The Style Guide PDF prints a note instead of the
  table; build-pdf.py prints the list on its own as sap-indic-loanwords.pdf
  (resources/loanwords-print.css).

Re-run it whenever the workbook or the 3.6.6 list changes, then rebuild the
site. Edit the page text in this script, not in the generated page.
"""

import datetime
import html
import re
import sys
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "docs" / "diacritics" / "indic-loanwords.md"
WORD_LIST = ROOT / "docs" / "editorial" / "italics.md"

# Headwords that are proper names (deities, people, places, peoples,
# languages, texts, movements): they keep their capital.
PROPER_NAMES = {
    "agni", "aryan", "ayurveda", "ayurvedic", "blighty", "brahmin",
    "buddha", "cachar", "carnatic", "karnatic", "dalit", "deccan",
    "ganesh", "gondwana", "gurkha", "ghurka",
    "hanuman", "harijan", "himalaya", "hind", "hindi", "hindu", "hindustani",
    "holi", "java", "kailash", "kama sutra", "kashmir", "khalsa",
    "khilafat", "kshatriya", "mahasabha", "mahayana", "mughal", "mogul",
    "odissi", "oriya", "oudh", "pahari", "panjabi", "parcheesi", "pathan",
    "rajput", "rama", "ramayana", "sanskrit",
    "shankar", "sherpa", "shiva", "sikh", "sudra", "surya", "telugu",
    "terai", "upanishad", "vaisya", "varanasi", "ved", "veda",
    "vedanta", "vishnu", "warli", "yamuna", "zen",
    # Added with the confirmed list v1.1.
    "akali", "arjun", "arjuna", "bhangi", "bhungi", "bhangy", "bhil", "bheel",
    "brahma", "brahmā", "brahmaloka", "brahmaputra", "chamar", "chumar",
    "diwali", "divali", "dewali", "deepavali", "dom", "dome",
    "dussehra", "dasehra", "dashera", "garuda", "garud", "gond",
    "gujarati", "gujerati", "guzerati", "hinayana", "hindutva", "jain", "jaina",
    "kali", "koli", "kolee", "kumbh mela", "kunbi", "kanbi", "koonbee",
    "lakshmi", "laxmi", "mahabharata", "mahabharat", "mahayanism", "maithili",
    "maitreya", "manu", "maratha", "mahratta", "mahratti", "onam", "pongal",
    "purana", "puran", "rigveda", "rig-veda", "rig veda", "saiva", "shaiva",
    "shakta", "sakta", "santal", "santhal", "sonthal", "svetambara",
    "shvetambara", "tathagata", "theravada", "toda", "trimurti", "tripitaka",
    "vaishnava", "vaishnav", "vajrayana",
}

# 3.6.6 words whose OED headword is spelled differently.
WORD_LIST_ALIASES = {"atma": "atman"}

ITALICS_URL = "../../editorial/italics/#366-indic-word-list"

# SAP rules for listed words that are not in 3.6.6: headword -> (text, link).
SAP_NOTES = {
    "brahma": ("Roman, with macron: <em>Brahmā</em> (5.2.3)",
               "../sap-policy/#523-the-one-exception-in-prose"),
}


def split_forms(text):
    """'Pandit/Pundit', 'Baboo / Babu', 'Am, Aum' -> list of forms."""
    if not text:
        return []
    return [f.strip() for f in re.split(r"[,/;]", str(text)) if f.strip()]


def norm(form):
    return re.sub(r"\s+", " ", form).strip().lower()


def cased(form):
    f = re.sub(r"\s+", " ", form).strip()
    return f if norm(f) in PROPER_NAMES else f.lower()


HEADERS = {
    "word": ("Word",),
    "alts": ("Alternative Spellings",),
    "origin": ("Source Language",),
    "script": ("Original Script Spelling",),
    "iast": ("IAST Transliteration",),
    "ipa": ("IPA Spelling",),
    "meaning": ("Meaning",),
    "first": ("First Recorded Use (OED)", "First Recorded Use (English)"),
}


def keep(row, col):
    """Confirmed list: every row whose OED Check starts 'Confirmed'.
    Older master list: rows whose Status is 'Existing'."""
    if "OED Check" in col:
        return str(row[col["OED Check"]] or "").strip().startswith("Confirmed")
    if "Status" in col:
        return str(row[col["Status"]] or "").strip() == "Existing"
    return True


def read_rows(path):
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    ws = wb["Confirmed Loanwords"] if "Confirmed Loanwords" in wb.sheetnames else wb["Master List"]
    data = list(ws.iter_rows(values_only=True))
    col = {str(h).strip(): i for i, h in enumerate(data[0]) if h}
    idx = {}
    for key, names in HEADERS.items():
        found = [col[n] for n in names if n in col]
        if not found:
            sys.exit(f"[!!] Column not found in the workbook: {names[0]}")
        idx[key] = found[0]
    rows = []
    for r in data[1:]:
        if not r or not r[idx["word"]] or not keep(r, col):
            continue
        rec = {k: str(r[i] if r[i] is not None else "").strip() for k, i in idx.items()}
        rec["alts"] = split_forms(rec["alts"])
        rows.append(rec)
    wb.close()
    return rows


def merge(rows):
    """Group rows whose headword forms overlap; merge each group."""
    parent = list(range(len(rows)))

    def find(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]
            i = parent[i]
        return i

    owner = {}
    for i, r in enumerate(rows):
        for f in split_forms(r["word"].replace("(", ",").replace(")", "")):
            k = norm(f)
            if k in owner:
                parent[find(i)] = find(owner[k])
            else:
                owner[k] = i

    groups = {}
    for i in range(len(rows)):
        groups.setdefault(find(i), []).append(rows[i])

    entries = []
    for members in groups.values():
        # Headword: a form the workbook also gives as a headword on its own,
        # in the order of the slashed row ('Pandit/Pundit' -> pandit;
        # 'Dhamma/Dharma' with a 'Dharma' row -> dharma); otherwise the
        # first form of the slashed row, or the first row's headword.
        slashed = [m for m in members if "/" in m["word"]]
        singles = [norm(m["word"]) for m in members if "/" not in m["word"]]
        order = split_forms(slashed[0]["word"]) if slashed else []
        picks = [f for f in order if norm(f) in singles]
        if picks:
            head = picks[0]
        elif singles:
            head = next(m["word"] for m in members if "/" not in m["word"])
        else:
            head = order[0]
        head = re.sub(r"\s*\(.*?\)\s*", "", head) or head

        forms, seen = [], {norm(head)}
        for m in members:
            for f in split_forms(m["word"]) + m["alts"]:
                f = re.sub(r"\s*\(.*?\)\s*", "", f).strip()
                if f and norm(f) not in seen:
                    seen.add(norm(f))
                    forms.append(f)

        meanings, mseen = [], set()
        for m in members:
            for part in m["meaning"].split("|"):
                p = part.strip()
                if p and p.lower() not in mseen:
                    mseen.add(p.lower())
                    meanings.append(p[0].upper() + p[1:])

        def first(key):
            for m in members:
                if m[key]:
                    return m[key]
            return ""

        origins = []
        for m in members:
            o = re.sub(r"\s*/\s*", " / ", m["origin"])
            o = re.sub(r"\bPunjabi\b", "Panjabi", o)  # the OED's spelling
            if o and o not in origins:
                origins.append(o)

        entries.append({
            "word": cased(head),
            "alts": [cased(f) for f in forms],
            "meanings": meanings,
            "origin": "; ".join(origins),
            "script": first("script"),
            "iast": first("iast"),
            "ipa": first("ipa"),
            "first": first("first"),
        })
    entries.sort(key=lambda e: norm(e["word"]))
    return entries


def read_treatments():
    """Word -> treatment from the 3.6.6 table (Word | In the OED | Treatment | ...)."""
    out = {}
    text = WORD_LIST.read_text(encoding="utf-8-sig")
    m = re.search(r"^## 3\.6\.6 .*?$(.*?)^## ", text, re.M | re.S)
    for line in (m.group(1) if m else "").splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) >= 3 and cells[0] not in ("Word", "") and not cells[0].startswith("-"):
            out[cells[0].lower()] = cells[2]
    return out


def add_treatments(entries, treatments):
    found = set()
    for e in entries:
        forms = {norm(e["word"])} | {norm(a) for a in e["alts"]}
        for word, treatment in treatments.items():
            target = WORD_LIST_ALIASES.get(word, word)
            if target in forms:
                label = treatment if target == word else f"{treatment} (as <em>{html.escape(word)}</em>)"
                e["sap"] = label
                found.add(word)
                break
    for e in entries:
        note = SAP_NOTES.get(norm(e["word"]))
        if note and "sap" not in e:
            e["sap"], e["sap_url"] = note
    return sorted(set(treatments) - found)


def esc(s):
    return html.escape(s, quote=True)


def row_html(e):
    forms = [f for f in (e["script"], e["iast"] and f"<em>{esc(e['iast'])}</em>", e["ipa"]) if f]
    forms_html = " · ".join(f if f.startswith("<em>") else esc(f) for f in forms)
    word = f'<strong>{esc(e["word"])}</strong>'
    if forms_html:
        word += (f'<details class="sg-lw-forms"><summary>Script, IAST, IPA</summary>{forms_html}</details>'
                 f'<span class="sg-lw-forms-print">{forms_html}</span>')
    sap = e.get("sap", "")
    sap_html = f'<a href="{e.get("sap_url", ITALICS_URL)}">{sap}</a>' if sap else "–"
    letter = norm(e["word"])[:1].upper()
    return (
        f'<tr data-letter="{esc(letter)}" data-origin="{esc(e["origin"].lower())}"'
        f'{" data-sap" if sap else ""}>'
        f"<td>{word}</td>"
        f'<td>{esc(", ".join(e["alts"])) or "–"}</td>'
        f'<td>{"<br>".join(esc(m) for m in e["meanings"]) or "–"}</td>'
        f'<td>{esc(e["origin"]) or "–"}</td>'
        f'<td>{esc(e["first"]) or "–"}</td>'
        f"<td>{sap_html}</td>"
        "</tr>"
    )


PAGE = """# 5.6 Indic Loanwords in the OED

*Last reviewed by the SAP DTP team: {date}.*

Words of Indian origin that are entries in the *Oxford English Dictionary* – {count} words, with their other spellings, meaning, source language, first recorded use in English, and SAP's treatment where it has been decided.

## 5.6.1 How to Use This List

- **A word in this list is anglicized.** Set it in roman, lowercase, with no diacritics, and spell it as the OED does – unless the **SAP** column says otherwise ([3.6.1.3](../editorial/italics.md#3613-anglicized-terms-not-italicized)). Proper names (deities, places, peoples, languages, texts) keep their capital.
- **The SAP column** gives SAP's decision from the [3.6.6 Indic Word List](../editorial/italics.md#366-indic-word-list), or the rule that applies to the word. *Brahma*, the deity of creation, keeps its macron in prose – *Brahmā* – to distinguish it from *Brahma* (Aksharbrahma) ([5.2.3](sap-policy.md#523-the-one-exception-in-prose)). Where it says *Italic*, SAP italicizes the word although it is in the OED. Where it says *To be decided*, follow the book's style sheet ([9.5](../workflows/style-sheets.md)) and keep one form throughout.
- **A word not in this list** may still be in the OED: check it there. If it is not, treat it as an Indic word – italic, lowercase ([3.6.1.1](../editorial/italics.md#3611-indic-words-and-phrases-not-anglicized)).
- **Other spellings** are given for recognition. Where several spellings are in use, SAP's choice is in [5.5 Spelling Variants](spelling-variants.md); otherwise use the OED's headword.
- **Script, IAST, and IPA forms** are for reference only. SAP publications do not use diacritics in prose ([5.2](sap-policy.md)).
- **Printing:** the Style Guide PDF does not include the list. A printable copy with every column, *sap-indic-loanwords.pdf*, is on the Downloads page.
- **Finding a word on the website:** type in the filter box, click a letter, or choose a source language. To see every word's script, IAST, and IPA forms at once, tick *Show script, IAST, IPA for all words*. The site search box and your browser's find (Ctrl+F) also work.

## 5.6.2 The List

[:material-file-pdf-box: Download the list as a PDF](../downloads/files/sap-indic-loanwords.pdf){{ .md-button .sg-lw-download }}

<div class="admonition note sg-lw-print-note">
<p class="admonition-title">The list is not printed here</p>
<p>The full list of {count} words is on the website, at {live_url}, where it can be searched and filtered. A separate PDF of the list, <strong>sap-indic-loanwords.pdf</strong>, is on the website's Downloads page.</p>
</div>

<div id="sg-lw-filter"></div>

<div class="md-typeset__table sg-lw-table">
<table>
<thead><tr><th>Word</th><th>Other spellings</th><th>Meaning</th><th>Source language</th><th>First use in English</th><th>SAP</th></tr></thead>
<tbody>
{rows}
</tbody>
</table>
</div>

## 5.6.3 Adding or Changing a Word

Propose a word, a spelling, or a correction through [Feedback](../feedback.md), with the word in the subject. A word is added only once its OED entry has been checked. SAP's treatment of a word is decided in the [3.6.6 Indic Word List](../editorial/italics.md#366-indic-word-list), not here.

## 5.6.4 See Also

- [1.2 Anglicization](../concepts/index.md#12-anglicization) – what makes a word anglicized.
- [3.6 Italics](../editorial/italics.md) – roman for anglicized words, italic for the rest.
- [3.7 Plurals](../editorial/plurals.md) – plurals of anglicized and Indic words.
- [5.4 Glossary Reference](glossary-reference.md) – spellings and definitions of BAPS terms.
- [5.5 Spelling Variants](spelling-variants.md) – SAP's choice where several spellings are in use.
"""


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    entries = merge(read_rows(sys.argv[1]))
    missing = add_treatments(entries, read_treatments())
    site_url = re.search(r"^site_url:\s*(\S+)", (ROOT / "mkdocs.yml").read_text(encoding="utf-8"), re.M)
    live_url = (site_url.group(1).rstrip("/") if site_url else "") + "/diacritics/indic-loanwords/"
    page = PAGE.format(
        live_url=live_url,
        date=f"{datetime.date.today().day} {datetime.date.today():%B %Y}",   # day month year (3.8.6)
        count=len(entries),
        rows="\n".join(row_html(e) for e in entries),
    )
    OUT.write_text(page, encoding="utf-8", newline="\n")
    print(f"[OK] Wrote {OUT.relative_to(ROOT)}: {len(entries)} entries.")
    if missing:
        print("[--] 3.6.6 words not found in the list:", ", ".join(missing))


if __name__ == "__main__":
    main()
