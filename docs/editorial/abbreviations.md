# 3.12 Abbreviations and Acronyms

*Last reviewed by the SAP DTP team: 13 December 2026.*

When abbreviations take periods, when they don't, how plurals work, and the conventions for *i.e.* / *e.g.* / *etc.*

## 3.12.1 Periods – Truncations vs. Contractions
!!! rule ""

    The general principle: a period marks something **omitted at the end** of a word; no period when only **interior letters** are dropped.

| Type | Period? | Examples |
|---|---|---|
| **Truncation** (end omitted) | ✅ Yes | *Mon.*, *Tues.*, *Wed.*, *Prof.*, *vol.*, *cont.*, *etc.* |
| **Contraction** (interior dropped) | ❌ No | *Mr*, *Mrs*, *Dr*, *Revd*, *St* (Saint), *Ltd* |
| **All-cap acronym / initialism** (2+ letters) | ❌ No | *BAPS*, *CMS*, *EPUB*, *PDF*, *USA*, *BBC*, *NATO*, *PhD*, *CEO* |
| **Personal name initials** | ✅ Yes (no spaces) | *T.S. Eliot*, *R.K. Narayan* – periods between initials, no space between them. |
| **Classical Latin abbreviations** | ✅ Yes | *V.S.* (Vikram Samvat), *e.g.*, *i.e.*, *etc.*, *a.m.*, *p.m.* |

*V.S.* takes a non-breaking space before the year: *V.S.&nbsp;2080*. (In Markdown source: `V.S.&nbsp;2080`.)

**Times of day** use the 12-hour clock with *a.m.* and *p.m.* (lowercase, with periods) and a full stop between hours and minutes: *6 a.m.*, *9.30 p.m.* Write *noon* and *midnight* in words – not *12 noon*, *12 p.m.*, or *12 a.m.* The 12-hour clock is the default.

??? example "Show me – period vs no-period in one paragraph"

    > Dr Patel and Prof. Sharma both addressed the assembly on Mon., 18 May. Mr Joshi took notes; Mrs Mehta read the minutes. The discussion turned to T.S. Eliot, whom Dr Singh had quoted earlier in the seminar. The Sanstha was founded in V.S.&nbsp;1963.

    - **Dr**, **Mr**, **Mrs** – **contractions** (interior letters dropped): **no period**.
    - **Prof.**, **Mon.** – **truncations** (end omitted): **period**.
    - **T.S. Eliot** – **personal-name initials**: periods between, **no space**.
    - **V.S.** – **classical Latin abbreviation** (Vikram Samvat): periods retained, non-breaking space before the year.
    - **Sanstha** – capitalized as part of a formal name, no abbreviation.

## 3.12.2 Acronyms vs. Initialisms
- **Acronyms** are pronounced as words: *NATO*, *NASA*, *AIDS*, *COVID*. No full stops between letters.
- **Initialisms** are spelled out letter by letter: *BAPS* (B-A-P-S), *BBC*, *MEP*, *USA*, *CMS*, *PDF*. No full stops between letters.

## 3.12.3 Capitalization by Length
!!! rule ""

    - **Five letters or fewer** – uppercased throughout: *BAPS*, *NASA*, *NATO*, *AIDS*, *COVID*, *EPUB*.
    - **Six letters or more** – usually initial capital plus lowercase: *Unesco*, *Unicef*, *Interpol*, *Benelux*.
    - Exceptions follow the entity's own convention – some longer acronyms (e.g. *UNESCO*) are styled all-caps by the organization itself; follow the established form.

## 3.12.4 Articles Before Acronyms and Initialisms
!!! rule ""

    - **Initialisms** generally take *the*: *the BBC*, *the EU*, *the UK*, *the WHO*.
    - **Acronyms** generally do not: *NATO meets in Brussels*, *NASA launched*.
    - Company, university, and institution names follow the entity's own convention: *ICI*, *IBM*, *UCL*, *BAPS publishes* (no *the*, even though BAPS is an initialism).

## 3.12.5 First Mention – Spell Out, Then Abbreviate
!!! rule ""

    On first appearance in a document, write out the full term followed by the abbreviation in parentheses:

> The Emissions Trading Scheme (ETS) should enable us to meet our targets.

Subsequent mentions use the abbreviation alone. In long documents, repeat the spell-out at the first occurrence in each major section.

If an abbreviation appears only once or twice in a piece, dispense with it – use the full form throughout. Well-known abbreviations (*BAPS*, *EU*, *UN*, *USA*) need not be spelled out on first use.

## 3.12.6 Plurals of Abbreviations
!!! rule ""

    Add a lowercase *s* – **no apostrophe**:

- *MEPs*, *NGOs*, *PCs*, *CDs*
- *1920s*, *747s*

Apostrophe-*s* is reserved for the possessive: *MEPs' salaries*, *the BBC's coverage*.

For abbreviations ending in *S*, the plural can take a final *s* (*SOSs*) or be left to stand for both singular and plural where unambiguous (*PES* = "public employment service(s)"). Use the full plural term when ambiguity threatens.

## 3.12.7 Commas with *i.e.*, *e.g.*, and *etc.*
!!! rule ""

    *i.e.* and *e.g.* take a comma **before** them in running text but **no comma after**. This is the BrE convention (Oxford, Hart's, *The Economist*); SAP follows it. The trailing comma is the standard CMS-US form and is not used here.

- ✅ The soul experiences three states, **i.e. waking, dreaming, and deep sleep.**
- ✅ Several rituals are common, **e.g. puja, arti, and havan.**
- ❌ The soul experiences three states, *i.e., waking, dreaming, and deep sleep.* *(no comma after – that's the US form)*
- ❌ The soul experiences three states *i.e. waking, dreaming, and deep sleep.* *(no comma before)*

Spelled-out ***that is*** is different: it takes a comma **before and after** – *three states, that is, waking, dreaming, and deep sleep.* See [3.10.7.5 *That Is*](punctuation.md#31075-that-is).

*etc.* takes a comma **before** it when it follows a list of three or more items, and a comma **after** it only when the sentence continues:

- ✅ He renounced wealth, possessions, status, **etc.** *(end of sentence – no comma after)*
- ✅ The shop sold notebooks, pens, paper, **etc.,** at wholesale prices. *(sentence continues – comma after)*
- ❌ He renounced wealth and **and etc.** *(redundant – drop *and*)*

Use *etc.* only at the end of a list, never with *and* preceding it. In formal writing where the implied additional items might be unclear, *and so on* or *and similar items* often reads better than *etc.*

## 3.12.8 See Also
- [3.14 Apostrophes & Possessives](apostrophes.md) – apostrophes in plurals of single letters and in degrees.
- [3.10 Punctuation](punctuation.md) – the comma rules referred to here.
- [3.15.7.9 Use of Abbreviations](citations.md#31579-use-of-abbreviations) – abbreviated shastra titles in citations.
- [3.16 Departures from CMS](departures-from-cms.md) – *Mr*, *Dr*, *St* without periods.
