# 10.6 Transliteration

*Last reviewed by the SAP DTP team: 13 December 2026.*

The largest open-questions list. These questions cover the rules of romanizing Gujarati and Devanagari script – what to do about diacritics, ligatures, the "stray *a*", visarga and anusvara, hyphenation, and the many cases where a single Gujarati word has multiple plausible roman spellings.

## 10.6.1 Source Scripts and Target Script
- Gujarati script (*lippi*) and the corresponding roman transliteration.
- Devanagari script (*lippi*) for Sanskrit and Hindi, and the corresponding roman transliteration.

## 10.6.2 Diacritics – Yes, No, Which?
- **With or without** diacritics?
- Transliterations in **prose vs verse** – different rules?
- If with diacritics, **which system**? Macron, underpoint, overpoint, etc.
- If without diacritics, do we use long-vowel doublings such as **aa / oo / ee**?
- **Resolved – one exception in prose:** *Brahmā*, the deity of creation, keeps its macron to distinguish it from *Brahma* (Aksharbrahma). See [5.2.3](../diacritics/sap-policy.md#523-the-one-exception-in-prose).
- **Resolved – *Brahmā* in headings:** the exception applies in headings too. See [5.2.3](../diacritics/sap-policy.md#523-the-one-exception-in-prose).
- **Resolved – macron-only spelling in prose:** generally not used; allowed in named cases, such as a passage that discusses a word's spelling or sound, and in other contexts where the editor judges it necessary. See [5.1.2](../diacritics/index.md#512-macron-only-spelling-in-prose).
- **Resolved – long *i* in names:** the macron-only convention marks long *a* only (*Gunātitānand*); if the context requires it, more diacritics may be used. See [5.3.3](../diacritics/macron-convention.md#533-how-to-apply-it).

For the current rules, see [SAP Diacritics Policy](../diacritics/sap-policy.md) and [Macron-Only Convention](../diacritics/macron-convention.md). The questions above are about **whether and when** those rules should evolve.

## 10.6.3 Ligatures
How to render conjunct consonants:

- *ksha* / *kṣa*
- *pta* / *pṭa*
- *kta*
- …

**Resolved:** in prose, the author's choice (*ksha* or *ksh*; *pta*; *kta*), one form per book. Diacritic forms (*kṣa*) are used only in transliterated verse. See [5.5.2](../diacritics/spelling-variants.md#552-accepted-spellings).

## 10.6.4 Single-Letter Choices
Resolved items are marked; their spellings are listed at [5.5 Spelling Variants](../diacritics/spelling-variants.md).

- Which variation: **jn / gn**? (*jnan* vs *gnan*; *yajna* vs *yagna*.)
    - *Proposal:* *jnan* in English prose; *gn* only in full transliteration of verses (*gnān*).
    - **Resolved:** as proposed – *jn* in prose (*jnan*); *gn* only in transliterated verse.
- **વ**: *v* or *w*? (*Vachanamrut* vs *Wachanamrut*; *Bhagwan* vs *Bhagvan*.)
    - **Resolved:** *v*, except *w* after *g* and *s* in established words – *Bhagwan*, *Swami*, *swarup*, *Brahmaswarup*, *swabhav*. The scripture is *Shrimad Bhagvat*, with *v*. This matches current usage on the site.
- **ઝ**: *jh* or *z*?
    - **Resolved:** *jh* throughout (*Jal Jhilani*), not *z*. This matches current usage on the site.
- **ઋ**: *ru* or *ri*? (*Rushabhdev* / *Rishabhdev*; *rushi* / *rishi*; *Krushna* / *Krishna*.)
    - *Proposal:* *ru* (*Rushabhdev*, *hruday*, *mrutyulok*, as in *Vachanamrut* and *Prakruti*), except established names such as *Krishna*. Words accepted as OED loanwords keep the OED spelling.
    - **Resolved:** as proposed – *ru* (*Rushabhdev*, *hruday*, *mrutyulok*), except established names and OED loanwords (Krishna, *rishi*).
- **ળ**: *l* (not *d*)?
    - **Resolved:** *l*, not *d*.
- **ઈ / ઇ**: *i* or *y*?
    - **Resolved:** either, at the author's choice; one form per book.
- **Dental vs. retroflex *t* / *d* (Sanskrit / Hindi material)**: South-Indian transliteration distinguishes *t* (retroflex ट) from *th* (dental त), and *d* (retroflex ड) from *dh* (dental द) – so *Lata* would be लटा and *Latha* लता. North-Indian / Hunterian transliteration (which SAP currently follows) uses *t* and *d* for both, accepting the dental/retroflex ambiguity in romanization. Mostly relevant in Sanskrit and Hindi sources; less so for Gujarati base material. Names like *Mata*, *Pita*, *Vidya*, *Bhagvat* – no *th* / *dh* in the SAP convention.

## 10.6.5 Initial Long Vowels
- Initial **ā**: *a* or *aa*? Same with *oo* / *ee*.
  - *arti* / *aarti*
  - *agna* / *aagnaa*

**Resolved:** a single letter – *arti*, *agna*, not *aarti*, *aagnaa*. See [5.5.2](../diacritics/spelling-variants.md#552-accepted-spellings).

## 10.6.6 The "Stray *a*" in Mid-Word and Word-Final Position
A long-running question: do we keep the inherent *a* of the Devanagari/Gujarati script, drop it, or split the difference? Examples:

- acharan / aacharan / achran / aacharan
- paranu / parnu
- karata / karta
- karavu / karvu
- spashta / spasht
- Atmatrupta / Atmatrupt
- dandavat / dandvat
- darbha / darbh
- dev / deva
- devta / devata
- lok / loka
- garbhagruh / garbhagruha
- ghantadi / ghantdi
- kam / kama
- pran / prana
- pratyaksh / pratyaksha
- rajogun / rajoguna
- Sampraday / Sampradaya
- brahmavidya / brahmvidya
- Arjun / Arjuna
- Ashtang Yoga / Ashtanga Yoga
- Vedant / Vedanta

*Proposal:* drop the final *a* (*dev*, *devta*, *lok*, *pran*, *Arjun*), but keep it after a final consonant cluster (*dharma*, *bhakta*, *pratyaksha*, *darbha*). Established forms keep their *a*: *Sampradaya*, *Vedanta*, *guna*. In transliterated Sanskrit verses the final *a* is kept (*cha*, *iva*, *deva*).

**Resolved:** generally, drop the final *a*, but some legacy spellings keep it – so the proposal is guidance, not an absolute rule. *Dev* and *deva* are both acceptable (keep one per book). The agreed spellings are at [5.5.2](../diacritics/spelling-variants.md#552-accepted-spellings).

**Resolved – inflected forms:** a word keeps one spelling in all its forms – *jiva*, *jivas*, *jiva*'s. See [5.5.2](../diacritics/spelling-variants.md#552-accepted-spellings).

## 10.6.7 Visarga and Anusvara
- **Visarga**: *‑h* or *‑h + vowel*?
- **Anusvar / anusvara**: *n* or *m*?
  - ankh
  - ansh(a) / amsh(a)
  - ang(a)
  - hans(a)
  - hinsa / himsa
  - uchu / unchu

*Proposal for the anusvara:* *n* or *m* before a consonant, following the established form – *n* in *hinsa*, *ahinsa*, *sinhasan*, *unchu*; *m* in *Samvat*. Dropped at the end of a word.

**Resolved – anusvara:** *n* or *m* are both acceptable, according to the Gujarati pronunciation and the author's preference (*hinsa* / *himsa*); keep one form per book. *Ahimsa*, the OED spelling, is the agreed form of that word ([5.5.2](../diacritics/spelling-variants.md#552-accepted-spellings)).

**Resolved – visarga:** *-h* (*namah*) or *-h* + vowel (*namaha*), at the author's choice; one form per book. See [5.5.2](../diacritics/spelling-variants.md#552-accepted-spellings).

## 10.6.8 Avagraha
> avagrah(a): indicate with an apostrophe – '

(Adopted as a tentative rule.)

## 10.6.9 Hyphenation vs Open Compounds
Hyphenate, leave open as separate words, or close up?

- nagar yatra / nagaryatra / nagar-yatra
- murti pratishtha / murti-pratishtha
- Pramukh Swami / Pramukhswami
- Aksharpurushottam / AksharPurushottam / Akshar-Purushottam – **Resolved:** *Akshar-Purushottam* or *Akshar Purushottam*, never *AksharPurushottam*; see [2.2.5.3](../translation/translation-rules.md#2253-murti-names-and-murti-in-translation).
- akshar mukta / akshar-mukta
- Janma Mahotsav / Janmamahotsav / Janma-mahotsav / Janma-Mahotsav / Janmotsav
- Jal-Jhilani / Jal Jhilani
- Satyug / Satya-Yug / satya-yug

*Proposal:* hyphenate compounds unless the established form is one word (*satya-yug*); split names into separate words (*Shriji Maharaj*, *Dada Khachar*).

**Resolved:** compounds are usually hyphenated, to aid the reader; names are written as separate words, as proposed. The agreed form is Satya-yug, with a capital *S* ([5.5.2](../diacritics/spelling-variants.md#552-accepted-spellings)).

## 10.6.10 When to Split a Gujarati Compound
- mahapuja
- mahamantra
- Bhumapurush / Bhuma-Purush / Bhuma Purush
- Prakrutipurush / Prakruti-Purush / Prakruti Purush
- brahmabhojan / brahma-bhojan / brahma bhojan
- brahmisthiti / brahmi-sthiti / brahmi sthiti
- panchtattva / panch tattva
- sankhyayogi(ni) / sankhya yogi(ni) / sankhya-yogi(ni)

*Proposal:* *sankhya-yogi(ni)*, hyphenated, as in 10.6.9.

**Resolved:** usually hyphenated, but some compounds may remain a single word. *Sankhya-yogi* is agreed ([5.5.2](../diacritics/spelling-variants.md#552-accepted-spellings)).

## 10.6.11 Anglicized Words with Alternative Transliterated Spellings
!!! success "Resolved – 15 December 2026 (10.6.11–10.6.17)"
    The team has chosen a preferred form for each word in 10.6.11–10.6.17. **Other forms are also acceptable, as long as one form is used consistently in a publication.** The chosen forms are listed at [5.5.3 Preferred Forms – Other Spellings Acceptable](../diacritics/spelling-variants.md#553-preferred-forms-other-spellings-acceptable). The lists below are kept as the record.

- *atma* / atman
- *champal* / chappal
- *rushi* / rishi
- samskara / sanskar / samskar
- sloka / shlok / shloka

**Principle (accepted):** words accepted as OED loanwords keep the OED spelling. Each item above is checked against the OED before a preferred form is chosen. Note: the site uses *shloka* in prose; *shlok* is the Gujarati form used only in full transliteration.

**Resolved:** *atma*, *chappal*, *rishi*, *sanskar*, *shloka*. Agreed exceptions to the OED principle: *atma* (OED *atman*), *sanskar* (OED *samskara*), *jnan* (OED *jnana*), *pran* (OED *prana*), and *Advaita*, capitalized (OED *advaita*).

## 10.6.12 Variations in the Gujarati Spelling of the Same Word
- cheshta / cheshtha
- divo / diya
- sat-chit-anand / sat-chid-anand

**Resolved:** *cheshta*, *divo*, *sat-chit-anand*.

## 10.6.13 Alternative Transliterations
Two or more roman spellings circulating for the same Gujarati word:

- chikoo / chiku
- chitt / chitta
- Fagun / Fagan / Falgan
- gataryu / gatariyu
- rupchoki / roopchoki
- sankhya / Samkhya (*proposal:* *sankhya* – see 10.6.10)
- jai naad / jay naad
- lila / leela

**Resolved:** *chiku*, *chitta*, Fagan, *gatariyu*, *roopchoki*, *sankhya*, *jay naad*, *lila*.

## 10.6.14 Alternative Anglicizations
- laddu / laddoo / ladoo

**Resolved:** *laddu*.

## 10.6.15 Caps or Lower Case
- Advaita / advaita
- Dvait / dvaita
- Darshan / darshan
- Uttarayan / dakshinayan

**Resolved:** Advaita and Dvaita, capitalized; *darshan* / Darshan by sense; Uttarayan and Dakshinayan, both capitalized.

## 10.6.16 Suffixes (and Prefixes?)
- dakshini pagh / dakshi ni pagh / dakshi-ni pagh
- rajasik / rajasic / rajsik / rajsic
- mayik / mayic

**Resolved:** *dakshini pagh*, *rajasik*, *mayik*.

## 10.6.17 Festivals
- Jal Jhilani / Jal-Jhilani
- Rathyatra / Rath Yatra / Rath-Yatra

**Resolved:** Jal Jhilani, Rath Yatra.

## 10.6.18 How to Use This List
Each item above will eventually become a row in the [glossary](../diacritics/glossary-reference.md), with one preferred form. Items marked **Resolved** are decided, and their spellings are listed at [5.5 Spelling Variants](../diacritics/spelling-variants.md). For items still open – ligatures (10.6.3), initial long vowels (10.6.5), ળ and ઈ / ઇ (10.6.4), the visarga (10.6.7), and inflected forms (10.6.6) – treat any of the listed forms as acceptable, but **be consistent within a single publication**. Items marked *Proposal* record a candidate answer: they are evidence for the decision, not rules.

When the team decides on a preferred form, update this page, add the spelling to [5.5 Spelling Variants](../diacritics/spelling-variants.md), and add an entry to the [changelog](../changelog.md).

## 10.6.19 Have an Opinion?
Send your view via [Feedback](../feedback.md) – use a subject like *Translit: <word>* (e.g. *Translit: jn vs gn*).

## 10.6.20 See Also
- [1.4 Transliteration](../concepts/index.md#14-transliteration) – what transliteration is, and how it differs from translation.
- [5.2 SAP Diacritics Policy](../diacritics/sap-policy.md) – the agreed rule for diacritics.
- [5.3 The Macron-Only Convention](../diacritics/macron-convention.md) – the in-house convention for the glossary.
- [5.4 Glossary Reference](../diacritics/glossary-reference.md) – the agreed spelling of each term.
- [5.5 Spelling Variants](../diacritics/spelling-variants.md) – accepted spellings and preferred forms, with the variants to avoid.
