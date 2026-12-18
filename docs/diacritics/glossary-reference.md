# 5.4 Glossary Reference

*Last reviewed by the SAP DTP team: 13 December 2026.*

The BAPS glossary is **AksharKosh**, an online database of the Gujarati, Sanskrit, and Hindi terms used across BAPS publications. For each term it records:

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

AksharKosh will add further fields, and the conventions for cross-references, punctuation, headwords, and a book's own glossary are set out at [5.4.4 Glossary Conventions](#544-glossary-conventions).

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

## 5.4.3 Defaults for Context-Dependent Terms
Some terms are rendered differently according to context. The glossary gives each a default – the form to use unless the context clearly needs another. The defaults below are agreed by the Editorial Team and are entered in AksharKosh.

| Term | Default | Note |
|---|---|---|
| *atma* | Keep *atma*; gloss on first mention | Translate only where the context needs a plain English word. Spelling: *atma* is the preferred form ([5.5.3](spelling-variants.md#553-preferred-forms-other-spellings-acceptable)). |
| *jnan* | ‘knowledge’ or ‘spiritual knowledge’, according to context; keep *jnan* where the term itself matters | Spelling: *jnan* in prose ([5.5.2](spelling-variants.md#552-accepted-spellings)). |
| *seva* | Keep *seva* for devotional service; ‘service’ for service in the general sense | Write ‘the *seva* of God’, not ‘*seva* to God’. |
| *manushyabhav*, *divyabhav* | Keep the term and explain it in context | *Manushyabhav* is rendered ‘human traits’, not ‘flaws’. |
| *antaryami* | Keep the term and explain it in context | – |
| *padhramani* | ‘devotional visit’, or keep the term and explain it | Pair it with a plain English verb; the agreed verb goes in the glossary. |
| *sahanshakti* | ‘forbearance’ or ‘endurance’ | Where a mental attitude of acceptance is meant rather than endurance, say so. Tolerance and acceptance are not the same. |
| *brahmarup* | Keep the term | Any explanation is a doctrinal statement and needs approval before it is published. |
| *ekantik dharma* | Keep the term | An explanation of its components belongs in the glossary, once approved. |

### 5.4.3.1 *Sukh* and *Anand*
!!! rule ""

    *Sukh* and *anand* are both rendered ‘bliss’; *shanti* is ‘peace’. Do not translate either as ‘happiness’. The rendering is listed at [2.3 Preferred Renderings](../translation/renderings.md#233-renderings).

## 5.4.4 Glossary Conventions
How glossary entries are recorded and set – in AksharKosh and in a book's own back-matter glossary.

### 5.4.4.1 Record Fields
AksharKosh will add six fields to each record, alongside those listed at [5.4.1](#541-where-it-lives):

- capitalization, and roman or italic treatment
- plural and possessive forms
- theological context
- pronunciation
- citations and translations
- scope (house-wide, or one book only), status, and source

These fields are not yet in AksharKosh. The theological-context field is written and approved by the Editorial Team.

### 5.4.4.2 *See* and *See Also*
!!! rule ""

    - ***See*** sends the reader from a variant to the principal entry, with no definition.
    - ***See also*** follows a definition and points to related entries.
    - *See* and *See also* are set in **italic**; the target headword is **roman**.
    - The definition ends with a **full stop**, and a **colon** follows *See* or *See also*. The colon is roman.

??? example "Show me – cross-references"

    - karma. Actions and their consequences. *See also*: prarabdha karma
    - gnan. *See*: jnan

Whether an entry that is only a cross-reference ends with a full stop is the author's choice – see [5.4.4.3](#5443-final-full-stops).

### 5.4.4.3 Final Full Stops
!!! rule ""

    A definition written as a full sentence ends with a full stop. Each kind of entry has its own rule – never add or remove full stops mechanically.

For the other kinds of entry, the author chooses; keep the choice consistent within a glossary and record it in the book's style sheet ([9.5](../workflows/style-sheets.md)):

- **Phrase-only definitions** – a full stop or none; always a full stop before *See also* ([5.4.4.2](#5442-see-and-see-also)).
- **Entries that are only a cross-reference** – a full stop or none.
- **Entries with more than one sense** – the senses numbered, or separated by semicolons.

### 5.4.4.4 Headwords
!!! rule ""

    - Headwords are **roman** – not bold or italic – and **without diacritics**, in the plain-Roman form used in the text.
    - A headword's styling may differ from its styling in running text: a word italicized in the text is roman as a headword.
    - Definitions are concise and accessible to the general reader.
    - One definition per term – no duplicate definitions under variant spellings. A variant points to the principal entry with *See* ([5.4.4.2](#5442-see-and-see-also)).

### 5.4.4.5 A Book's Own Glossary
Italicized Indic words can be collected into a glossary at the end of a book ([3.6.1.1](../editorial/italics.md#3611-indic-words-and-phrases-not-anglicized)). Such a glossary is built as follows:

!!! rule ""

    - **Every italic Indic word** in the book has an entry.
    - Each definition matches the sense in which **this book** uses the word – not every sense in AksharKosh.
    - Headwords are singular.
    - Order is **letter by letter**: spaces and hyphens are ignored, so *Aksharbrahma* comes before *Akshar Purushottam*. A letter with a diacritic sorts after the plain letter.
    - Spellings and definitions are taken from AksharKosh, so the book does not invent its own.
    - Headwords, cross-references, and full stops follow [5.4.4.2](#5442-see-and-see-also)–[5.4.4.4](#5444-headwords).

## 5.4.5 See Also
- [5.2 SAP Diacritics Policy](sap-policy.md) – the rule for prose: no diacritics in body text, headings, captions, or names.
- [5.3 The Macron-Only Convention](macron-convention.md) – the rule the `diacriticSpelling` column applies, for verse transliterations.
- [3.6.4 Shlokas, Padas, and Other Quoted Verses](../editorial/italics.md#364-shlokas-padas-and-other-quoted-verses) – setting verses on the page.
- [5.5 Spelling Variants](spelling-variants.md) – accepted spellings and the variants to avoid.
- [5.6 Indic Loanwords in the OED](indic-loanwords.md) – which Indian-origin words are anglicized.
- [2.3 Preferred Renderings](../translation/renderings.md) – agreed English renderings of key terms.
- [10.8 Glossary Conventions](../discussions/glossary-conventions.md) – the discussion behind 5.4.4.
