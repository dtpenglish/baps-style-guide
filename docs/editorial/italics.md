# 3.6 Italics

*Last reviewed by the SAP DTP team: 13 December 2026.*

How we set italics for non-English terms in SAP English publications.

For when to translate vs transliterate vs anglicize, see [Translation Rules](../translation/translation-rules.md).

## Quick Decision

Ask these in order, and stop at the first yes:

| Question | If yes |
|---|---|
| Is it in the OED? | Roman, no italic. |
| Is it a personal name, place name, or festival? | Roman, capitalized, no italic. |
| Is it a tithi name? | Roman, capitalized, no italic – an exception. |
| None of these | Italic, lowercase. |

??? abstract "Show as a flowchart"

    ```mermaid
    flowchart TD
        A[Term to format] --> B{In the OED?}
        B -->|Yes| C[Roman, no italic]
        B -->|No| D{Personal name,<br/>place name,<br/>or festival?}
        D -->|Yes| E[Roman, capitalized,<br/>no italic]
        D -->|No| F{Tithi name?}
        F -->|Yes| G[Roman, capitalized,<br/>no italic – exception]
        F -->|No| H[Italic, lowercase]
    ```

Follow this for the common case. The rules below cover edge cases (multiword phrases, titles of works, English emphasis, verses).

??? example "Show me – multiple italics decisions in one paragraph"

    > Bhagwan Swaminarayan visited Sarangpur Mandir during Janmashtami and addressed the assembly. The discourse drew from the Vachanamrut and the Shikshapatri, and turned to the practice of *mansi puja*. Devotees performed *dandvats* and received *prasad*. The discourse ended with the blessing *Patthar satsang karavshe* – 'the stones will spread the glory of satsang'.

    - Bhagwan Swaminarayan, Sarangpur Mandir, Janmashtami – names, place names, and festivals: **roman, capitalized, no italic** ([3.6.1.2](#3612-names-and-capitalized-proper-nouns-not-italicized)).
    - Vachanamrut, Shikshapatri – **Hindu shastra titles**: roman, **not italicized** – a BAPS-specific convention. See [3.15.7](citations.md#3157-hindu-shastra-citations).
    - *mansi puja* – multiword Indic phrase, whole phrase italicized as a unit ([3.6.1.5](#3615-multiword-sanskrit-and-indic-phrases)).
    - *dandvats* – Indic term not in the OED: **italic, lowercase** ([3.6.1.1](#3611-indic-words-and-phrases-not-anglicized)). Note the plural takes an italic *s* – see [Plurals §3.7.1.1](plurals.md#3711-plurals-of-transliterated-indic-words).
    - *prasad* – in the OED: **roman, no italic** ([3.6.1.3](#3613-anglicized-terms-not-italicized)).
    - *Patthar satsang karavshe* – quoted Gujarati phrase: italic; the English gloss in single quotes is roman ([3.9.1.4](quotation-marks.md#3914-mottoes-and-slogans-presented-as-phrases-single-quotes)).

## 3.6.1 The Rules
### 3.6.1.1 Indic Words and Phrases (Not Anglicized)
!!! rule ""

    Indic words and phrases that are **not anglicized** – i.e. not found in the OED – are **italicized** in:

- the main text
- photo captions and other legends
- footnotes

These italicized words can be collated to form a glossary at the end of the book.

> The aspirant performed *dandvats* before the *murti* of Bhagwan Swaminarayan.

### 3.6.1.2 Names and Capitalized Proper Nouns – Not Italicized
!!! rule ""

    The following are set in **roman alphabet with initial caps** – **do not italicize** them:

- Personal names
- Place names
- Peoples and tribes
- Institutions and organizations
- Holy days
- Festivals
- Titles of persons (when used with the name)
- **Tithis** (named days of the lunar fortnight) – see [Tithis](../tithis/index.md) for the full rule

> Pramukh Swami Maharaj visited Sarangpur Mandir during Janmashtami.

!!! note "Exception – tithis are roman even though they are not in the OED"
    Tithi names (*Padvo*, *Bij*, *Ekadashi*, *Punam*…) would normally be italicized under the rule in 3.6.1.1, since they are not anglicized. They are an explicit exception: they function as **named days** (like *Tuesday* or *Diwali*), so they are set roman with caps. The fortnight designators ***sud*** and ***vad***, however, remain *italic, lowercase*. See [Tithis](../tithis/index.md) (Part 4).

### 3.6.1.3 Anglicized Terms – Not Italicized
!!! rule ""

    Indic terms that have become **anglicized** are in **roman, lowercase**.

> The discourse drew from the Vedas and turned to the nature of dharma.

!!! note "Exception – italicized anglicized terms"
    Italics may sometimes be used for unfamiliar words **or if the OED definition does not fully correlate to the intended meaning**. The [3.6.6 Indic Word List](#366-indic-word-list) records the treatment for each word, including OED words that SAP prefers to italicize. [5.6 Indic Loanwords in the OED](../diacritics/indic-loanwords.md) lists the Indian-origin words that are in the OED. Such words are included in that publication's glossary.

### 3.6.1.4 Titles, Short Stories, Poems, Art
!!! rule ""

    **Do not italicize** Indic words in:

- Titles of works of art
- Short stories
- Poems

!!! note "Hindu shastra titles – roman, not italicized"
    Hindu shastra titles (Vachanamrut, Shikshapatri, Swamini Vato, Bhagavad Gita, Mahabharat, Ramayan, Upanishads, etc.) are **roman, capitalized, not italicized** – a BAPS-specific departure from CMS, which would italicize them as titles of works. The full rule, with citation formats and the recognized list of shastras, is at [3.15.7 Hindu Shastra Citations](citations.md#3157-hindu-shastra-citations).

### 3.6.1.5 Multiword Sanskrit and Indic Phrases
!!! rule ""

    If any essential part of a multiword phrase is non-naturalized, the usual form is to italicize the **entire** phrase as a single unit. The phrase names one concept, practice, or technical expression, and the typography shows that unity.

- ✅ *murti puja*
- ✅ *ekantik dharma*
- ✅ *mansi puja*
- ✅ *nitya karma*
- ✅ *vanaprasth ashram*
- ✅ *guru parampara*

**A split form is also allowed** where one element is an anglicized word that is roman on its own (see [3.6.1.3](#3613-anglicized-terms-not-italicized)): the non-anglicized element is italic and the anglicized element roman.

- ✅ *ekantik* dharma
- ✅ *murti* puja
- ✅ *nitya* karma

Decide by context, choose one form for each phrase in a publication, and keep to it. Record the choice in the book's style sheet.

Never set the non-anglicized element in roman while italicizing the anglicized one:

- ❌ murti *puja*
- ❌ ekantik *dharma*

Phrases used as **formal names** or doctrinal designations are capitalized and roman (Akshar-Purushottam Darshan, Gunatit Guru Parampara, and Ekantik Dharma where it is used as a formal name). They follow [3.5 Doctrinal Titles & Reverential Capitalization](doctrinal-titles.md#3511-rule-1-proper-nouns-and-formal-doctrinal-titles-capitalize-everything).

## 3.6.2 Punctuation Adjacent to Italicized Phrases
!!! rule ""

    The default rule: punctuation appears in the same font as the **surrounding text**, not the italicized word or phrase. So a comma, period, question mark, or other mark following an italicized word in roman prose stays roman.

- *kem chho*? – the question mark stays roman.
- *Bhagwan bhaji leva*. – the period stays roman.
- He cited the novels *Anna Karenina*, *War and Peace*, and *Crime and Punishment* – the commas stay roman. (Hindu shastra titles – Vachanamrut, Shikshapatri, Swamini Vato – would themselves be roman per [3.15.7](citations.md#3157-hindu-shastra-citations); the punctuation rule shown here applies whenever the surrounding word is italicized.)

### Exception – Punctuation that Belongs to the Italicized Title
When a question mark, exclamation point, or other terminal punctuation is **part of an italicized title or work**, italicize the punctuation along with it:

- Have you seen the play *Who's Afraid of Virginia Woolf?* – the question mark is part of the title and stays italic.
- The novel *Are You There God? It's Me, Margaret* has a question mark mid-title – both that mark and the comma after *God?* are part of the italicized title.
- The biographical study *Bhagwan Swaminarayan: An Introduction to His Life and Work* takes the colon as part of the italicized title – the colon italicizes along with the rest.

If an italicized title's terminal punctuation conflicts with the surrounding sentence's needs (e.g. would produce a doubled question mark), recast the sentence:

- ❌ Have you seen *Who's Afraid of Virginia Woolf?*?
- ✅ Are you familiar with the play *Who's Afraid of Virginia Woolf?*

Quotation marks adjacent to italicized words stay roman – they belong to the surrounding sentence, not the word inside.

## 3.6.3 Italics for English Emphasis
!!! rule ""

    Italics may be used to emphasize a word or short phrase in English prose – but **sparingly**. Overuse drains the device of any effect.

> The point is not *what* he said, but *how* he said it.

Reserve emphasis-italics for genuine contrast or stress that the sentence rhythm cannot otherwise convey. Avoid them as a substitute for forceful diction.

## 3.6.4 Shlokas, Padas, and Other Quoted Verses
When quoting a transliterated Sanskrit, Gujarati, or Hindi verse – a *shloka*, *pada*, *bhajan* line, or scripture quotation – alongside its English translation:

!!! rule ""

    - The **transliterated verse** is set in *italics*.
    - The **English translation** is set in roman.
    - Both follow English-language punctuation.
    - Diacritics in the verse text are **permitted** (and preferred where pronunciation matters). The **BAPS in-house default** is the [Macron-Only Convention](../diacritics/macron-convention.md) – long *a* marked with a macron, no other diacritics. A different system (full IAST, etc.) is a project-level decision; see [SAP Diacritics Policy](../diacritics/sap-policy.md). The **prose text** around the verse stays plain-Roman per [§5.2](../diacritics/sap-policy.md). For each transliterated term, the macron-only spelling is recorded in the [glossary's](../diacritics/glossary-reference.md) `diacriticSpelling` column.

> *māgha-māsi sitā-pakṣe pratipadī…*
> 
> On the first day of the waxing fortnight of the month of Maha…

**Long compounds.** Hyphenate long Sanskrit compounds in the transliteration to show their parts, as in *māgha-māsi* and *sitā-pakṣe* above. Follow the division used in the authoritative edition of the text.

**Translation and source.** Give the translation either directly below the verse or in a footnote. Give the source either on its own line after the block, preceded by a spaced en dash (see [3.15.7.10 Quoting Shastras](citations.md#315710-quoting-shastras)), or at the end of the footnote after the translation. Use one arrangement throughout a publication.

**No quotation marks on a displayed verse.** A verse set on its own lines takes no quotation marks – neither the transliteration nor the translation below it. A verse quoted inside a sentence keeps single quotation marks:

> The verse begins ‘*māgha-māsi sitā-pakṣe*’ – ‘in the month of Maha, in the waxing fortnight’.

**Verify.** Check every transliterated verse against an authoritative edition of the text before the book goes to press.

**Repeated verses.** Some verses appear more than once in a book. When a verse is corrected, search the whole book and correct every occurrence.

If the verse is unfamiliar to the readership, italicize the first appearance of the transliteration; in subsequent appearances within the same publication, the gloss can be dropped. (Same logic as a single Indic term – see *Indic words and phrases* above.)

## 3.6.5 Decision Summary
| Word | Form | Italics? |
|---|---|---|
| Anglicized (in OED) | dharma, dal, puri | No |
| Personal/place name | Bhagwan Swaminarayan, Sarangpur | No |
| Festival, holy day | Janmashtami, Diwali | No |
| Tithi (named lunar day) | Padvo, Ekadashi, Punam | No (exception – see [Tithis](../tithis/index.md)) |
| **Hindu shastra title** | Vachanamrut, Shikshapatri, Bhagavad Gita | **No** (BAPS-specific – see [3.15.7](citations.md#3157-hindu-shastra-citations)) |
| Fortnight designator | *sud*, *vad* | Yes (italic, lowercase) |
| Other Indic term in prose | *dandvat*, *kothari*, *pathshala* | Yes |
| Title of a poem/short story | 'Akshar Anubhuti' | No |

This table answers ‘italicize this term?’ – not ‘how do I form its plural?’. Pluralization (Gujarati plural vs *-s* on the italic word vs OED form) is a separate decision; see [Plurals §3.7](plurals.md). For individual words, see the [3.6.6 Indic Word List](#366-indic-word-list).

## 3.6.6 Indic Word List
The list gives the treatment of common Indic words in English prose: whether the word is in the OED, roman or italic, the plural, and a note. **In the OED** reads *Yes* (an anglicized word, spelled as the OED spells it), *No*, or *Variant* (the OED has another spelling). For any word not listed, check [5.6 Indic Loanwords in the OED](../diacritics/indic-loanwords.md), then apply the OED test at [3.6.1.1](#3611-indic-words-and-phrases-not-anglicized) and [3.6.1.3](#3613-anglicized-terms-not-italicized). For spellings, definitions, plurals, and diacritic forms of a single word, see its entry in AksharKosh, the BAPS glossary ([5.4](../diacritics/glossary-reference.md)), and [5.5 Spelling Variants](../diacritics/spelling-variants.md).

- **Finding a word:** use the site search box, or your browser's find (Ctrl+F) on this page. Each word has its own row.
- **Two plurals** (*rotla* or *rotlos*): either is acceptable, never both together. Keep one throughout a book and record it in the book's style sheet ([9.5](../workflows/style-sheets.md)).
- **To be decided**, where it appears, means the treatment is not yet settled. Until it is, follow the book's style sheet and keep one form throughout the publication.
- **Adding, removing, or respelling a word:** send the change through [Feedback](../feedback.md), with the word in the subject. Editors with access to the site can edit the table in `docs/editorial/italics.md` directly: one row per word, in alphabetical order, and the same five columns.

| Word | In the OED | Treatment | Plural | Note |
|---|---|---|---|---|
| ashram | Yes | Roman | ashrams | – |
| atma | Variant: *atman* | Italic | *atmas* | The OED form is *atman*; SAP spells it *atma* and sets it italic by decision, as *satsang* is. |
| avatar | Yes | Roman | avatars | – |
| bhakti | Yes | Roman | – | Roman by decision; italic in some earlier texts. |
| chapati | Yes | Roman | chapatis | OED spelling; see [3.7](plurals.md). |
| dal | Yes | Roman | dals | – |
| dandvat | No | Italic | *dandvats* | – |
| darshan | Yes | Roman | – | Roman by decision; italic in some earlier texts. |
| divo | No | Italic | *diva* or *divos* | Gujarati plural or English *-s*, never both: see [3.7](plurals.md). |
| dharma | Yes | Roman | – | Ekantik Dharma as a formal name: see [3.5.1.1](doctrinal-titles.md#3511-rule-1-proper-nouns-and-formal-doctrinal-titles-capitalize-everything). |
| gavaksh | No | Italic | *gavakshas* | Singular *gavaksh* or *gavaksha*; keep one form in a book. |
| guru | Yes | Roman | gurus | *Guru* for the Satpurush: see [3.5](doctrinal-titles.md). |
| karma | Yes | Roman | karmas | – |
| kalash | No | Italic | *kalashes* | Never *kalashs*: see [3.7.1.4](plurals.md#3714-words-ending-in-s-sh-ch-x-or-z). |
| kothari | No | Italic | *kotharis* | Before a name, a capitalized title: *Kothari Jnaneshwardas Swami*; see [2.2.5.7](../translation/translation-rules.md#2257-sadhus) and [3.3.2.9](capitalization.md#3329-titles-of-office). |
| mahant | Yes | Italic | *mahants* | Italic by decision, as *satsang* is. As *kothari*: before a name, a capitalized title; as a description, the *mahant* of Sarangpur Mandir. See [3.3.2.9](capitalization.md#3329-titles-of-office). |
| mandir | Yes | Roman | mandirs | Capitalized in a name: Sarangpur Mandir. |
| mantra | Yes | Roman | mantras | – |
| maya | Yes | Italic | – | Italic by decision, as *satsang* is. |
| moksha | Yes | Italic | – | Italic by decision, as *satsang* is. |
| murti | No | Italic | *murtis* | In phrases: see [3.6.1.5](#3615-multiword-sanskrit-and-indic-phrases). |
| pandit | Yes | Roman | pandits | – |
| pathshala | No | Italic | *pathshalas* | Not *patshala*. |
| prasad | Yes | Roman | – | – |
| puja | Yes | Roman | pujas | In phrases: see [3.6.1.5](#3615-multiword-sanskrit-and-indic-phrases). |
| puri | Yes | Roman | puris | – |
| rotlo | No | Italic | *rotla* or *rotlos* | Gujarati plural or English *-s*, never both: see [3.7](plurals.md). |
| sadguru | No | Italic | *sadgurus* | Senior sadhus as a group: *sadgurus*, italic lowercase. *Senior sadhus* and *senior swamis* are also used. See [2.2.5.7](../translation/translation-rules.md#2257-sadhus). |
| sadhu | Yes | Roman | sadhus | Generic sense: roman, lowercase. Capitalized for the Satpurush: see [3.5 Rule 3](doctrinal-titles.md#3513-rule-3-adjective-reverential-noun-capitalize-the-adjective-only-in-an-approved-designation). |
| samadhi | Yes | Roman | samadhis | Roman by decision; italic in some earlier texts. |
| sant | Yes | Roman or italic | sants or *santo* | Either treatment, at the author's choice; keep one in a book and record it in its style sheet ([9.5](../workflows/style-sheets.md)). Plural: English *-s* or the Gujarati plural (italic), never both – see [3.7](plurals.md). |
| satpurush | No | Italic | – | Generic sense. *The Satpurush*: capitalized, roman – see [3.5](doctrinal-titles.md). |
| satsang | Yes | Italic | – | Generic sense. *Satsang* (the BAPS tradition): capitalized, roman – see [3.3.2.11](capitalization.md#33211-satsang-as-a-doctrinal-term). |
| seva | Yes | Italic | *sevas* | Italic by decision, as *satsang* is. |
| shastra | Yes | Roman | shastras | Shastra titles: see [3.15.7](citations.md#3157-hindu-shastra-citations). |
| sud | No | Italic | – | Lowercase, always: see [4 Tithis](../tithis/index.md). |
| swami | Yes | Italic | *swamis* | Generic sense. For a specific person: capitalized, roman – see [3.5.1.5](doctrinal-titles.md#3515-swami-as-a-substitute-for-a-specific-name). |
| vad | No | Italic | – | Lowercase, always: see [4 Tithis](../tithis/index.md). |
| yoga | Yes | Roman | – | Named schools are capitalized: see [3.3](capitalization.md). |

## 3.6.7 See Also
- [3.7 Plurals](plurals.md) – plural endings for italicized and anglicized terms.
- [3.9 Quotation Marks](quotation-marks.md) – presenting a transliteration with its translation.
- [2.2 Translation Rules](../translation/translation-rules.md) – when to translate, transliterate, or use the OED form.
- [5.1 Diacritics & Transliteration](../diacritics/index.md) – which spellings to use for italicized terms.
- [5.4 Glossary Reference](../diacritics/glossary-reference.md) – AksharKosh, the glossary that records each term's spelling.
- [5.5 Spelling Variants](../diacritics/spelling-variants.md) – preferred spellings where several are in use.
- [5.6 Indic Loanwords in the OED](../diacritics/indic-loanwords.md) – every Indian-origin word in the OED.
