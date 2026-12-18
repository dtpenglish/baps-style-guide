# 5.3 The Macron-Only Convention

*Last reviewed by the SAP DTP team: 13 May 2026.*

!!! info "Scope"
    The macron-only convention applies in **two contexts**:

    1. **[AksharKosh](glossary-reference.md), the BAPS glossary** – the *Diacritic spelling* field records the macron-only form of each term as a reference.
    2. **Bhajan and scripture-verse transliterations** within publications – where pronunciation cues matter for recitation and prosody.

    It is **generally not** used in **prose text**. In body paragraphs, headings, photo captions, footnotes, and titles, terms are set in plain Roman with no diacritics. It is allowed in prose only in named cases – a passage that discusses a word's spelling or sound, for example – and where the editor judges it necessary ([5.1.2](index.md#512-macron-only-spelling-in-prose)). For the prose rule, see the [SAP Diacritics Policy](sap-policy.md). For the larger discussion, see [Diacritics & Transliteration](index.md).

## 5.3.1 The Rule
!!! rule ""

    Long *a* vowels in transliterated Gujarati, Sanskrit, and Hindi terms are marked with a macron: **ā**. No other diacritical marks are used.

## 5.3.2 Why Macron-Only?
Full IAST (International Alphabet of Sanskrit Transliteration) marks every vowel length and every retroflex, palatal, and sibilant distinction – *Akṣharabrahman*, *Vacanāmṛta*, *Svāminārāyaṇa*. This is precise but visually demanding for the general reader, and difficult to typeset consistently across our four-language workflow.

The single most common loss in plain-Roman BAPS transliteration is the long *a* – the difference between *sadhu* (which an English reader pronounces with a short *a*) and *sādhu* (the actual Sanskrit pronunciation). Marking only that one distinction:

- Captures the most common pronunciation error, restoring the long *a* that English readers otherwise miss.
- Keeps text readable for general audiences who are not Sanskrit students.
- Is easy to typeset (a single Unicode character: <kbd>U+0101</kbd>) and easy to search.
- Stays consistent with how BAPS publications have rendered names like *Swāminārāyan* and *Aksharbrahma* in recent decades.

## 5.3.3 How to Apply It
!!! rule ""

    Mark a macron on every long *a*. A long *a* is the vowel sound in *father*, not the short *a* in *cat*.

| Term | Plain Roman | Macron-only |
|---|---|---|
| Sadhu | sadhu | **sādhu** |
| Maharaj | maharaj | **mahārāj** |
| Bhagwan | bhagwan | **bhagwān** |
| Aksharbrahma | aksharbrahma | **aksharbrahma** *(no long-a vowels)* |
| Swaminarayan | swaminarayan | **swāminārāyan** |
| Vachanamrut | vachanamrut | **vachanāmrut** |
| Pramukh | pramukh | **pramukh** *(no long-a vowels)* |
| Akshardham | akshardham | **aksharadhām** |
| Gunatitanand | gunatitanand | **gunātitānand** *(long a only – long i not marked)* |

**Long *i* and other long vowels:** when a word contains both a long *a* and a long *i* (or *u*), mark the long *a* only: **Gunātitānand**, not *Gunātītānand*. If the context requires it, more diacritics may be used – the editor decides, and keeps the choice consistent within the publication.

## 5.3.4 What We Do Not Mark
!!! rule ""

    We do **not** use the following IAST diacritics, even when the source term contains them (unless the context requires more diacritics – see [5.3.3](#533-how-to-apply-it)):

| IAST mark | Examples we leave plain |
|---|---|
| ṣ, ś (sibilants) | *Akshar* not *Akṣhara*; *Shikshapatri* not *Śikṣāpatrī* |
| ṭ, ḍ, ṇ (retroflexes) | *Pramukh* not *Pramukha*; *Pratishtha* not *Pratiṣṭhā* |
| ṛ (vocalic r) | *Krishna* not *Kṛṣṇa* |
| ī, ū (long i, long u) | *Bhakti* not *Bhaktī*; *Guru* not *Gurū* |
| ṃ, ḥ (anusvara, visarga) | *Aum* not *Auṃ*; *Namah* not *Namaḥ* |

## 5.3.5 Typing the Macron
| Tool | How |
|---|---|
| Windows | <kbd>Alt</kbd> + <kbd>0257</kbd> on the numeric keypad → ā |
| InDesign | Glyphs panel → search "0101" → double-click |
| HTML/Markdown | Type `ā` directly, or use the entity `&#257;` |
| Excel/Word | Insert → Symbol → Latin Extended-A → ā |

For high-volume entry, set up an autocorrect rule (Word) or text-replacement (macOS) that converts a typed sequence (e.g. `aaa`) to `ā`.

## 5.3.6 Capital Macron-A
!!! rule ""

    The capital form is **Ā** (<kbd>U+0100</kbd>). Use it at the start of sentences and in proper nouns: *Ādi*, *Ārti*, *Ākash*.

## 5.3.7 Source-Language Considerations
This convention is for **transliteration into English-language editorial contexts**. Our Gujarati and Hindi publications use the appropriate native script and follow language-team conventions for any embedded Roman text.

!!! rule ""

    When transliterating from a Gujarati source, use the Gujarati pronunciation (often closer to *Bhagwān*); from a Sanskrit source, use the Sanskrit pronunciation (often closer to *Bhagavān*). Record the chosen form in the [glossary](glossary-reference.md) and use it consistently.

## 5.3.8 Italicization in Macron-Only Contexts
!!! rule ""

    Within a verse transliteration, the entire verse is italicized as a block (see [Italics §3.6.4](../editorial/italics.md#364-shlokas-padas-and-other-quoted-verses)) – individual term italicization doesn't come up.

    Within an editorial / glossary-reference context (this site, AksharKosh's usage examples), an untranslated transliterated term is italicized on first appearance and explained briefly: *seva* (selfless service). Subsequent appearances of the same term are set in roman without italics. Proper nouns (names, titles, place names) are not italicized.

!!! warning "Names – no diacritics, regardless of context"
    Personal names, place names, organization names, and titles of works are spelled **without diacritics** in both prose and verse – *Bhagwan Swaminarayan*, *Sarangpur*, *the Vachanamrut*. The macron-only convention does not apply to names. See [§5.2.2](sap-policy.md#522-names-never-with-diacritics).

!!! tip "When in doubt, check the glossary"
    [AksharKosh](glossary-reference.md), the BAPS glossary, records the agreed spelling of each BAPS term. If a term you need isn't there, propose it via [Feedback](../feedback.md) – that's how the glossary grows.

## 5.3.9 See Also
- [5.2 SAP Diacritics Policy](sap-policy.md) – where diacritics may and may not appear.
- [5.4 Glossary Reference](glossary-reference.md) – the glossary column that applies this convention.
- [3.6.4 Shlokas, Padas, and Other Quoted Verses](../editorial/italics.md#364-shlokas-padas-and-other-quoted-verses) – setting verse transliterations.
- [10.6 Transliteration](../discussions/transliteration.md) – open transliteration choices.
