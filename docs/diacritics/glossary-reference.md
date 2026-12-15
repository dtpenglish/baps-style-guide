# 5.4 Glossary Reference

*Last reviewed by the SAP DTP team: 2026-12-13.*

The BAPS glossary is **AksharKosh**, an online database of the Sanskrit, Gujarati, and Hindi terms used across BAPS publications. For each term it records:

- the **plain-Roman** spelling (used in prose, headings, captions),
- the **macron-only diacritic** spelling, where appropriate, for use in **bhajan and scripture-verse transliterations** only,
- the word class, meanings, plural, other spellings, synonyms, example sentences, and the BAPS books the word appears in.

Before introducing or correcting a term in any publication, check AksharKosh first. This guide gives the rules; AksharKosh gives the word.

!!! tip "Diacritic spellings are for verses, not prose"
    The diacritic spelling is what to use when transliterating a *bhajan*, *shloka*, *pada*, or other verse content where the macron helps the reader pronounce the term. **In prose text** – body paragraphs, headings, photo captions, footnotes, titles – use the plain-Roman headword. Diacritics are not preferred in prose. The one exception is *Brahmā*, the deity of creation, which keeps its macron in prose to distinguish it from *Brahma* (Aksharbrahma). See [SAP Diacritics Policy](sap-policy.md).

## 5.4.1 Where It Lives
**AksharKosh:** [glossary.themacrosoft.com](https://glossary.themacrosoft.com)

- **Sign-in is required.** AksharKosh is a separate site with its own access; this guide links to it but does not reproduce its entries. For access, ask the SAP DTP team via [Feedback](../feedback.md).
- **Use published entries only.** An entry marked *draft* is still awaiting a check.
- **The online database is the master.** An Excel export (*glossary-all-[date].xlsx*) is a snapshot for offline work; check AksharKosh when the export is more than a few weeks old.
- **Where an entry and this guide disagree, the guide wins.** The entries are kept in line with the rules here – spelling, capitals, plurals, numbers, punctuation. Report a disagreement via [Feedback](../feedback.md).

Fields of an entry (the name in brackets is the column in the Excel export):

| Field | Contents | Rule |
|---|---|---|
| Main spelling (`mainSpelling`) | The plain-Roman headword (e.g. *sadhu*) | **Prose, headings, captions** – the default in every general-reader publication. Spelling: [5.5](spelling-variants.md); capitals: [3.3](../editorial/capitalization.md) |
| Alternative spellings (`alternativeSpellings`) | Other spellings of the same word, for reference (the search does not look at them) | Not for use in prose – see [5.5](spelling-variants.md) |
| Incorrect spellings (`incorrectSpellings`) | Spellings to avoid | – |
| Diacritic spelling (`diacriticSpelling`) | Macron-only spelling, where applicable (e.g. *sādhu*) | **Bhajan and scripture-verse transliterations only** – [5.3](macron-convention.md) |
| Word class (`wordClass`) | Noun, Proper Noun, Verb, Adjective, and so on | A Proper Noun is capitalized ([3.3](../editorial/capitalization.md)) |
| Indic loanword (`indicLoanword`) | *Y* if the word is in the OED as an English word, in this spelling or another | *Y*: see [5.6](indic-loanwords.md) and [3.6.1.3](../editorial/italics.md#3613-anglicized-terms-not-italicized). Roman or italic for a given word: [3.6.6](../editorial/italics.md#366-indic-word-list) |
| Meanings (`meanings`) | Definitions, in sentence case | [3.3.2.16](../editorial/capitalization.md#33216-definitions-use-sentence-case-not-title-case) |
| Plural forms (`pluralForms`) | The plural used in English | [3.7](../editorial/plurals.md) |
| Synonyms, antonyms (`synonyms`, `antonyms`) | Related words | Reference |
| Usage examples (`usageExamples`) | Example sentences, written to the rules of this guide | Reference |
| Associated words, frequently used with (`associatedWords`, `frequentlyUsedWith`) | Words met alongside the term | Reference |
| Used in (`usedIn`) | BAPS books in which the word appears | Reference |

The fields a record should hold, the form of *See* and *See also* cross-references, punctuation of definitions, and conventions for a book's own back-matter glossary are still under discussion – see [10.8 Glossary Conventions](../discussions/glossary-conventions.md).

## 5.4.2 How to Use It
**For routine prose editorial work (the typical case):**

1. Encounter a term in your text – say, *gunatitanand*.
2. Search AksharKosh for the headword. The search looks at main spellings only – not alternative spellings, synonyms, or diacritic forms – so search in plain Roman, and if a spelling finds nothing, try another spelling or the first few letters (*yagn* finds *yagna*; *yajna* finds nothing).
3. Use the **main spelling** (plain Roman, no diacritics) in body text, headings, captions, footnotes, and titles.
4. For a plural, use the **plural forms** field.

**When transliterating a bhajan or scripture verse:**

1. For each transliterated term within the verse, look up the headword in AksharKosh.
2. Use the **diacritic spelling** – the macron-only form – for the verse text.
3. The English translation alongside the verse stays in prose form (no diacritics).
4. See [Italics §3.6.4 Shlokas, Padas, and Other Quoted Verses](../editorial/italics.md#364-shlokas-padas-and-other-quoted-verses) for the typographic treatment.

**Names – never with diacritics, in either context:**

Personal names, place names, organization names, and titles of works are spelled in plain Roman both in prose and in verse transliterations. See [SAP Diacritics Policy §5.2.2](sap-policy.md#522-names-never-with-diacritics).

**For new terms not in AksharKosh:**

1. Check that it isn't a variant spelling of an existing entry. *Sadguru*, *Sadgurū*, and *Satguru* should not all become separate entries. [5.5 Spelling Variants](spelling-variants.md) lists accepted spellings and the variants to avoid.
2. Propose an addition via [Feedback](../feedback.md).
3. Apply the [macron-only convention](macron-convention.md) when writing the diacritic spelling for the new entry.

**To report an error in an entry** – a wrong spelling, meaning, or example – write via [Feedback](../feedback.md), giving the main spelling and the field.

## 5.4.3 Proposed Defaults for Context-Dependent Terms
Some terms are rendered differently according to context. The glossary should give each a default – the form to use unless the context clearly needs another.

!!! warning "Proposed – for Editorial Team review"
    These are **proposals**, not rules. They concern doctrinal terms, so each needs Editorial Team approval before it is entered in the glossary as a default. Until then, follow the publication's editor and be consistent within the publication.

| Term | Proposed default | Note |
|---|---|---|
| *atma* | Keep *atma*; gloss on first mention | Translate only where the context needs a plain English word. Spelling *atma* / *atman* is open at [10.6.11](../discussions/transliteration.md#10611-anglicized-words-with-alternative-transliterated-spellings). |
| *jnan* | ‘knowledge’ or ‘spiritual knowledge’, according to context; keep *jnan* where the term itself matters | Spelling *jnan* in prose is proposed at [10.6.4](../discussions/transliteration.md#1064-single-letter-choices). |
| *seva* | Keep *seva* for devotional service; ‘service’ for service in the general sense | Write ‘the *seva* of God’, not ‘*seva* to God’. |
| *manushyabhav*, *divyabhav* | Keep the term and explain it in context | *Manushyabhav* is rendered ‘human traits’, not ‘flaws’. |
| *antaryami* | Keep the term and explain it in context | – |
| *padhramani* | ‘devotional visit’, or keep the term and explain it | Pair it with a plain English verb; the agreed verb goes in the glossary. |
| *sahanshakti* | ‘forbearance’ or ‘endurance’ | Where a mental attitude of acceptance is meant rather than endurance, say so. Tolerance and acceptance are not the same. |
| *brahmarup* | Keep the term | Any explanation is a doctrinal statement and needs approval before it is published. |
| *ekantik dharma* | Keep the term | An explanation of its components belongs in the glossary, once approved. |

### 5.4.3.1 Open: *Sukh* and *Anand*
*Sukh* and *anand* need a ruling. Do not translate both automatically as ‘happiness’. One proposal renders both as ‘bliss’ (with *shanti* as ‘peace’); others would keep the two apart. The Editorial Team has not decided. Send your view via [Feedback](../feedback.md).

## 5.4.4 See Also
- [5.2 SAP Diacritics Policy](sap-policy.md) – the rule for prose: no diacritics in body text, headings, captions, or names.
- [5.3 The Macron-Only Convention](macron-convention.md) – the rule the `diacriticSpelling` column applies, for verse transliterations.
- [3.6.4 Shlokas, Padas, and Other Quoted Verses](../editorial/italics.md#364-shlokas-padas-and-other-quoted-verses) – setting verses on the page.
- [5.5 Spelling Variants](spelling-variants.md) – accepted spellings and the variants to avoid.
- [5.6 Indic Loanwords in the OED](indic-loanwords.md) – which Indian-origin words are anglicized.
- [10.8 Glossary Conventions](../discussions/glossary-conventions.md) – open questions on record fields, cross-references, and book glossaries.
