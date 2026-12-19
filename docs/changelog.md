# Changelog
A record of substantial changes to the conventions in this guide. Routine edits (typos, formatting tweaks, examples) are tracked in the Git history but not here.

The format follows [Keep a Changelog](https://keepachangelog.com/). Versions are dated.

---

## [1.43] – 2026-12-19

### Added
- **Check a Passage.** A new page on the Learn tab: [Check a Passage](learn/check.md). Paste a passage – from Word, with its italics – and the checker marks the points to look at: spelling, punctuation, numbers and dates, capitals, Indic words, and recurring wording pitfalls. Each point gives a suggested form and a link to the section that decides it. It is a fixed set of patterns, not AI; it runs in the reader's browser, and the text is not sent or saved anywhere. It reads patterns, not meaning, so each point is something to check, not a verdict. Its word lists are read from the guide's own tables (3.6.6, 5.5.2, 3.18.3, 4.6.3) at each build.

---

## [1.42] – 2026-12-18

### Added
- **Learn – three courses for beginners.** A new [Learn](learn/index.md) tab holds [Writing Essentials](learn/writing.md), [Translating Essentials](learn/translating.md), and [Proofchecking Essentials](learn/proofchecking.md). Each has six lessons of 10 to 15 minutes – read the linked sections, see right and wrong examples, try a few sentences, then check the answers, which name the section that decides each one – and a final test with a key. A tick box closes each lesson; the ticks are saved in the reader's browser, and the start page shows how far each course has got. The courses add no rules: the linked sections remain the rule. They are not in the PDF.
- **A check that keeps the courses current.** Every build now warns if a course link points to a section that has moved or gone, and lists the lessons that teach any section changed since the course was last checked.

---

## [1.41] – 2026-12-18

### Changed
- **Rule boxes in Parts 2, 4, 5, and 6–9.** The rule statements in these Parts now sit in shaded boxes, as in Part 3 – 62 boxes in 15 chapters – so *Rules only* works there too. The wording is unchanged. Chapter lists, tables of renderings, 5.6, and the 9.4 checklists have none.

---

## [1.40] – 2026-12-17

### Added
- **Previews of cross-references.** Rest the pointer on a link to another section or chapter, and the start of that section – its rule box, or its first paragraphs – opens in a small pop-up. Click the link to go there.
- **Filter boxes on long tables.** Every table of 15 rows or more, and the Quick Find index, has a box above it: type a word to show only the rows that contain it. Diacritics are ignored, so a word typed without them still finds its row. The header row of a long table stays in view while you scroll through it.
- **Copy a link to a section.** A link button beside each heading (shown on hover, next to the ✎) copies the section's number, title, and live-site link, ready to paste into an email or a query.
- **Keyboard shortcuts.** Press <kbd>?</kbd> for the list, or use the link in the footer: <kbd>j</kbd> / <kbd>k</kbd> next or previous section, <kbd>c</kbd> copy a link to the section you are reading, <kbd>m</kbd> star it, <kbd>r</kbd> rules only, <kbd>o</kbd> open all fold-outs, <kbd>t</kbd> back to the top, alongside search, Go to section, and next or previous chapter.
- **Sections changed recently, on Home.** Under What's New, a list of the sections that carry an 'Updated in 1.xx' mark, newest first.
- **Rules only.** On chapters with rule boxes, a *Rules only* button under the title hides the explanations and leaves the rule boxes, the ✓ / ✗ examples, and their headings – a quick check while editing. It stays on from chapter to chapter until switched off.
- **Open all fold-outs.** A button under the title opens or closes every *Show me* example and flowchart on the page at once.
- **Reading settings.** A button in the header sets the site's colour (indigo, maroon, saffron, or teal), light, dark, or automatic mode (following the computer's setting), the text size, the page width (standard, wide, or full), and the spacing (normal or compact). The choice is saved in your browser. The mode button beside it now steps through all three modes. The PDF keeps the standard colours.
- **Starred sections.** Click the ☆ beside any heading to star it. Your starred sections are listed under ★ in the header and on Home, saved in your browser.
- **A colour for each area.** Each tab's chapters have their own accent colour – Editorial indigo, Concepts & Translation teal, Tithis & Diacritics rust, Production purple, Discussions & Pitfalls rose, Resources slate – in the section numbers, the rule boxes, the sidebar, and the Home cards. The PDF keeps one colour.
- **Current-section strip.** On a chapter, a thin bar under the header names the section you are reading and the sections it sits in; click a name to go to its heading.
- **Icons in the tabs.** Each tab in the header carries its area's icon, the same as on its Home card.
- **Faster page changes.** Moving between pages no longer reloads the whole site: only the page itself changes, with a thin progress bar when it takes a moment. The Go to section box uses the same quick change.
- **Print this chapter.** A button under each chapter's title prints that chapter alone – or saves it as a PDF from the print window – with its *Show me* examples opened and a line at the top giving the guide's version, the date, and the page's link. With *Rules only* on, it prints just the rules: a short summary sheet. Flowcharts are left out; the Quick Decision table above each gives the same steps.

---

## [1.39] – 2026-12-16

### Changed
- **Rule boxes in Part 3.** In every Editorial chapter, the sentence or list that states a section's rule now sits in a shaded box, so the rule stands out from its explanation and examples. The wording is unchanged.
- **Right and wrong examples.** Examples marked ✅ and ❌ now show as a green ✓ or red ✗ on a light tint, site-wide; a right and a wrong form on one line sit side by side.

---

## [1.38] – 2026-12-16

### Added
- **Go to a section by its number.** A box in the header, beside Search: type a number such as *3.5.1.3* and press Enter. It suggests section titles as you type; a number that does not exist goes to its parent section. Press <kbd>.</kbd> anywhere to jump to the box.
- **'Updated in 1.xx' marks.** Sections changed in the last five versions carry a small label beside their heading, linked to the changelog entry.

### Changed
- **Quick Decision as a table.** [3.3](editorial/capitalization.md) and [3.6](editorial/italics.md) open with a short table of questions to ask in order; on these and on [5.1](diacritics/index.md), the flowchart is in a fold-out below the table.
- **Review dates in day-month-year form** (*13 December 2026*), the date style of 3.8.6. The rule itself is unchanged.

### Fixed
- **Search results no longer hidden behind the header tabs** when the search box is open.

---

## [1.37] – 2026-12-16

### Changed
- **Glossary cross-references ([5.4.4.2](diacritics/glossary-reference.md#5442-see-and-see-also)).** The definition ends with a full stop, and a colon follows *See* or *See also*: karma. Actions and their consequences. *See also*: prarabdha karma; gnan. *See*: jnan. This replaces the colon between the definition and *See also*. A phrase-only definition takes a full stop when *See also* follows ([5.4.4.3](diacritics/glossary-reference.md#5443-final-full-stops)).

## [1.36] – 2026-12-16

### Changed
- **Indic Word List ([3.6.6](editorial/italics.md#366-indic-word-list)), aligned with AksharKosh after the plurals review.** *pathshala*, not *patshala* (plural *pathshalas*); *dal*, *karma*, and *seva* take plurals – *dals*, *karmas*, *sevas*.
- **Section numbers stand out in headings.** Headings are bolder, and the section number at the start of each (*3.3.2.1*) is set in the site's accent colour, so a rule can be found by its number at a glance.
- **The sidebar follows the page.** As you scroll a chapter, the left sidebar scrolls to keep the highlighted section in view; it stays still while the pointer is over it, so the list can be browsed.

## [1.35] – 2026-12-16

### Changed
- **Editorial Team decisions, third round.** The last seven open points are decided, and [Undecided Points](undecided-points.md) is empty. Where a form is the author's choice, keep one form in the book and record it in its style sheet ([9.5.1](workflows/style-sheets.md)).
  - **Doctrine ([3.5.1.3](editorial/doctrinal-titles.md#3513-rule-3-adjective-reverential-noun-capitalize-the-adjective-only-in-an-approved-designation)):** with *Brahmaswarup*, both adjectives are capitalized, as a fixed title – *the Brahmaswarup Gunatit Gurus*, not ‘*brahmaswarup* Gunatit gurus’.
  - **Spelling ([5.5.2](diacritics/spelling-variants.md#552-accepted-spellings)):** ળ is written *l*, not *d*; a long vowel at the start of a word is a single letter (*arti*, not *aarti*); a word keeps one spelling in all its forms (*jiva*, *jivas*). Conjunct consonants (*ksha* or *ksh*), ઈ / ઇ (*i* or *y*), and the visarga (*namah* or *namaha*) are the author's choice.
  - **The yugas ([3.3.2.14](editorial/capitalization.md#33214-ages-and-time-periods)):** roman and capitalized, as named ages – Satya-yug, Treta-yug, Dvapar-yug, Kali-yug.

## [1.34] – 2026-12-15

### Changed
- **Editorial Team decisions, second round.** The team decided most of the points left open after 1.33. Each rule is in its chapter, the question is marked resolved where it was set out, and [Undecided Points](undecided-points.md) now lists seven questions. Where more than one form is accepted, the author chooses, keeps one form in the book, and records it in its style sheet ([9.5.1](workflows/style-sheets.md)).
  - **Doctrine ([3.5.1.3](editorial/doctrinal-titles.md#3513-rule-3-adjective-reverential-noun-capitalize-the-adjective-only-in-an-approved-designation)):** the gurus as a group are *the Gunatit Gurus*; *his Bhakta*, with the pronoun lowercase as in [3.3.2.18](editorial/capitalization.md#33218-pronouns-for-god-and-the-satpurush); the model paragraphs for 3.5 will quote the Vachanamrut and other shastras.
  - **Names and honorifics ([2.2.5](translation/translation-rules.md#225-names-of-prominent-figures)):** *Akshar* for Aksharbrahma and *Akshardham* for the abode, as the source has them; *Pragat Brahmaswarup* is the prefix for the present guru; *manifest* or *pragat*, by context; *His Divine Holiness* is not used; senior sadhus are *sadgurus* (italic lowercase), or *senior sadhus* or *senior swamis*; *mahant* follows *kothari* ([3.3.2.9](editorial/capitalization.md#3329-titles-of-office)).
  - **Mandirs ([3.3.2.19](editorial/capitalization.md#33219-names-of-the-sanstha-and-its-mandirs)):** *London Mandir* and *Neasden Mandir* are both used, by context.
  - **Shastra titles ([3.15.7.1](editorial/citations.md#31571-recognized-shastras-established-english-forms)):** revised from 1.33 – long compound titles may be closed, spaced, or hyphenated, at the author's choice (*Shriharililamrut*, *Shri-Hari-Lilamrut*; *Haricharitramrut Sagar*, *Haricharitramrutsagar*).
  - **The yugas ([3.3.2.14](editorial/capitalization.md#33214-ages-and-time-periods), [5.5.2](diacritics/spelling-variants.md#552-accepted-spellings)):** *Satya-yug*, *Treta-yug*, *Dvapar-yug*, *Kali-yug*.
  - **Roman or italic ([3.6.6](editorial/italics.md#366-indic-word-list)):** *sant* may be roman or italic; *mahant* and *sadguru* added (italic). [5.6](diacritics/indic-loanwords.md) is rebuilt to match.
  - **Default reader ([3.2.8](editorial/tone-and-voice.md#328-publication-profiles)):** when a publication names no reader, write for a devotee. The open-questions section of 3.2 is removed.
  - **Glossary ([5.4.4](diacritics/glossary-reference.md#544-glossary-conventions)):** the Editorial Team writes and approves the theological-context field in AksharKosh; full stops on phrase-only and cross-reference-only entries, and numbered or semicolon-separated senses, are the author's choice.
  - **Confirmed as written in 1.33:** *darshan* / *Darshan* by sense; *gavakshas*; *Param Ekantik Sadhu*; the 3.5 examples.

## [1.33] – 2026-12-15

### Changed
- **Editorial Team decisions on 38 open points.** The Editorial Team decided 38 of the 40 points on the Undecided Points page. Each rule is now in its chapter, the question is marked resolved where it was set out, and [Undecided Points](undecided-points.md) lists only the 19 questions still open. Where the team accepted more than one form, either may be used, kept consistent within a book and recorded in its style sheet ([9.5](workflows/style-sheets.md)).
  - **Rule 3 replaced ([3.5.1.3](editorial/doctrinal-titles.md#3513-rule-3-adjective-reverential-noun-capitalize-the-adjective-only-in-an-approved-designation)):** a descriptive adjective no longer takes a capital from the reverential noun; only an adjective in an approved designation is capitalized – *Ekantik Sadhu*, *Gunatit Guru*, *Brahmaswarup Sadhu*, *Ekantik Bhakta*, *Param Ekantik Bhakta* – so *the God-realized Sadhu*, *the true Sadhu*, *the manifest Guru*. *Bhakta* joins the reverential nouns where it refers to the Satpurush.
  - **Translation ([2.2.1.1](translation/translation-rules.md#2211-fidelity-to-the-source), [2.3](translation/renderings.md)):** fidelity to the source becomes a rule for all translated discourse. All proposed renderings and distinctions are agreed; *sukh* and *anand* are both ‘bliss’; use *liberation*, not *salvation*.
  - **Names and honorifics ([2.2.5](translation/translation-rules.md#225-names-of-prominent-figures), [3.3.2.19](editorial/capitalization.md#33219-names-of-the-sanstha-and-its-mandirs)):** new sections on Bhagwan Swaminarayan, Aksharbrahma Gunatitanand Swami (*Maharaj* optional), murti names (*Akshar-Purushottam* or *Akshar Purushottam*; *murti* and *swarup* → ‘form’ except for the consecrated image), the Brahmaswarup gurus (*Brahmaswarup* optional), Mahant Swami Maharaj, *His Holiness* and *Param Pujya*, sadhus' names (*-das* or no suffix), and the names of the Sanstha and its mandirs.
  - **Shastra titles ([3.15.7.1](editorial/citations.md#31571-recognized-shastras-established-english-forms)):** *Shri* is part of the title (*Shriharililamrut*) and may be dropped; long compound titles are to be hyphenated once the team names the breaks.
  - **Diacritics ([5.1.2](diacritics/index.md#512-macron-only-spelling-in-prose), [5.2.3](diacritics/sap-policy.md#523-the-one-exception-in-prose), [5.3.3](diacritics/macron-convention.md#533-how-to-apply-it)):** *Brahmā* keeps its macron in headings too; macron-only spellings are generally not used in prose, with named exceptions; long *i* in names is not marked unless the context requires it.
  - **Spelling ([5.5](diacritics/spelling-variants.md)):** the proposed spellings are agreed (with *ahimsa*, *deva* or *dev*, and *Satya-yug*); preferred forms are set for the variant spellings, other forms remaining acceptable if consistent; agreed exceptions to the OED spelling: *jnan*, *pran*, *atma*, *sanskar*, *Advaita*. The final *a* is generally dropped, the anusvara is *n* or *m* by pronunciation, and compounds are usually hyphenated.
  - **Roman or italic ([3.6.6](editorial/italics.md#366-indic-word-list)):** *bhakti*, *darshan*, and *samadhi* are roman; *atma*, *maya*, *moksha*, and *seva* are italic. Plurals added for *rotlo*, *divo*, *kalash*, *gavaksh*, and *sant* ([3.7.2](editorial/plurals.md#372-decision-summary)). [5.6](diacritics/indic-loanwords.md) is rebuilt to match.
  - **Currency ([3.8.8](editorial/numbers.md#388-currency)):** *Rupees*, *rupees*, or ₹, and historical coins in any form, one form per book.
  - **Tone and voice ([3.2.8](editorial/tone-and-voice.md#328-publication-profiles)):** register rules for every publication, scripture, biography and devotional works, youth magazines, and children's books; the direct discourse of God and the gurus needs no further distinct setting; youth and informal titles may use contractions and singular *they* more freely.
  - **Glossary conventions ([5.4.4](diacritics/glossary-reference.md#544-glossary-conventions)):** the fields AksharKosh is to add, *See* and *See also* (italic, with a colon before *See also*), full stops, roman headwords without diacritics, and a book's own glossary (letter-by-letter order; every italic Indic word gets an entry). The proposed glossary defaults ([5.4.3](diacritics/glossary-reference.md#543-defaults-for-context-dependent-terms)) are agreed.

## [1.32] – 2026-12-15

### Changed
- **5.4 Glossary Reference now points to AksharKosh** ([5.4](diacritics/glossary-reference.md)), the online BAPS glossary. The page gives the link, notes that AksharKosh is a separate site with its own sign-in, and lists its fields with the rule in this guide that governs each – main spelling, alternative spellings, diacritic spelling, word class, Indic loanword, meanings, plural forms, and the rest. Only published entries are to be used, and where an entry and the guide disagree, the guide wins. 3.6.6, 3.7, and 5.5 now name AksharKosh, and Quick Find, Reference Lists, and the Home page link to it.

## [1.31] – 2026-12-14

### Added
- **Plurals of words ending in -s, -sh, -ch, -x, or -z** ([3.7.1.4](editorial/plurals.md#3714-words-ending-in-s-sh-ch-x-or-z)). They take *-es*: *deshes*, *doshes*, *kalashes* – not *deshs*. Doctrinal designations follow the same rule (*Satpurushes*); their capitalization stays open at 10.3.4.

### Changed
- **5.6 Indic Loanwords in the OED updated** ([5.6](diacritics/indic-loanwords.md)). The list is now built from the confirmed loanwords list (v1.1): 781 words, each checked on the OED for an Indic source language. 286 words are added, among them *acharya*, *advaita*, *bhakta*, *Diwali*, *kirtan*, *samsara*, and *shastra*. 189 words that are not on the confirmed list are taken out, including words the OED derives from Persian, Arabic, or other languages (*bazaar*, *monsoon*, *saffron*) and words not confirmed in the OED. *Brahma* (the deity of creation) is now listed; its SAP column points to the macron exception at [5.2.3](diacritics/sap-policy.md#523-the-one-exception-in-prose).
- **3.6.6 Indic Word List: *satpurush*, *sud*, and *vad* are not in the OED** ([3.6.6](editorial/italics.md#366-indic-word-list)). Their 'In the OED' column, marked *To check*, now reads *No*; none is on the confirmed loanwords list. Their treatment is unchanged: italic, and *sud* and *vad* lowercase always. The point is removed from [Undecided Points](undecided-points.md).

## [1.30] – 2026-12-14

### Changed
- **Base style manual decided: CMS 18th edition with British spelling** ([3.1.4](editorial/index.md#314-base-style-manual)). Where the guide is silent, follow CMS; where it differs, the guide wins. The open question at [10.7](discussions/base-style-manual.md) is marked resolved, and the 3.15 reference to the 17th edition now points to 3.1.4, the one place the edition is named.
- **3.1.2 Quick Reference: quotation marks.** The row now matches [3.10.1](editorial/punctuation.md#3101-quotation-marks): single quotes for terms, glosses, mottoes, and short-work titles; double for direct speech only. It previously gave double quotes as the primary mark.
- **Header tabs regrouped by area.** The 16 tabs, one per Part and utility page, are now seven: Home, Concepts & Translation (Parts 1–2), Editorial (3), Tithis & Diacritics (4–5), Production (6–9), Discussions & Pitfalls (10–11), and Resources (Quick Find, Reference Lists, Undecided Points, Downloads, Feedback, Changelog, Site Access). Part and section numbers are unchanged, and the Parts keep their numeric order in the sidebar and the PDF.
- **New Home page** ([Home](index.md)). A search button and links to Quick Find, the PDF, and Feedback; the most-used rules as one-click links; the 'I need to…' task list; a card for each area listing every chapter; and the three latest changelog entries, updated automatically.
- **Audit decisions applied.** The decisions accepted in the style-guide source audit are now on the site. Rule changes:
  - **Dashes ([3.10.2](editorial/punctuation.md#3102-dashes)):** the spaced en dash stays preferred; the em dash is now permitted but not preferred, one style per book.
  - **Title case ([3.4](editorial/title-case.md)):** prepositions of five letters or more are now capitalized in headings and titles (*Before*, *Through*); both parts of a hyphenated compound are capitalized.
  - **Numbers ([3.8.1](editorial/numbers.md#381-the-rule)):** one to ten stays the default; round numbers in speech go in words; a book may choose another threshold if it is consistent.
  - **Citations ([3.15](editorial/citations.md)):** templates rewritten to CMS 18 with British conventions – single quotation marks, day-month-year dates, *edn* – and the place of publication is now omitted. Paragraph-level shastra references added (*Vachanamrut Gadhada I 54.3*).
  - **Footnote numbers ([3.11](editorial/footnotes.md)):** after almost all punctuation; before a dash; mid-sentence only where end placement would be ambiguous.
  - **Plurals ([3.7](editorial/plurals.md)):** an italic *s* may be added to an italic Indic word, or the Gujarati plural used – never both.
  - **Ekantik dharma ([3.5.1.1](editorial/doctrinal-titles.md#3511-rule-1-proper-nouns-and-formal-doctrinal-titles-capitalize-everything), [3.6.1.5](editorial/italics.md#3615-multiword-sanskrit-and-indic-phrases)):** decided by context; the split form is allowed.
  - **Diacritics ([5.2.3](diacritics/sap-policy.md#523-the-one-exception-in-prose)):** one exception in prose – *Brahmā*, the deity of creation.
  - **Capitalization ([3.3](editorial/capitalization.md)):** titles of office, seasons and directions, parts of a book, titles in prose, and lowercase pronouns for God (3.3.2.18); *mandir* preferred to *temple*.
  - **Punctuation ([3.10](editorial/punctuation.md)):** new sections on commas, semicolons, colons, hyphens, parentheses and square brackets, question and exclamation marks, ampersands and slashes; punctuation at a closing quotation mark follows British logical placement (3.10.1.1); new rules for introducing speech, speech over several paragraphs, and quoted thought.
  - **3.2 Tone & Voice** is no longer a draft: editorial principles, clear sentences, contractions, transitions, claims and superlatives, passages to refer to the publisher, and publication profiles.
  - **Dates ([3.8.6](editorial/numbers.md#386-dates)):** day month year, date ranges, Hindu-calendar dates, BCE / CE; Indian and metric units (3.8.7); lakh and crore (3.8.4.6).
  - **Pitfalls ([11](pitfalls/index.md)):** new Indian-English entries and Gujarati-translation calques (11.2.18, 11.3.4–11.3.7, 11.4.3 *imbibe*); *offer bhakti*, *have darshan*, *practise satsang*.
  - **Recorded for Editorial Team review, not rules:** an alternative to 3.5 Rule 3 (10.3.8), *Ekantik Bhakta* (10.3.9), plural designations (10.3.4), proposals on names and honorifics (10.2, 10.3), register and audience (3.2.9), and scripture-translation fidelity (10.1.2.1).
- **5.1: one Quick Decision instead of two.** The decision table now sits under the flowchart at the top of the page, and 5.1.3 Open Question becomes 5.1.2.

### Added
- **New chapters and pages:** [2.3 Preferred Renderings](translation/renderings.md), [3.17 Grammar & Usage](editorial/grammar-usage.md), [3.18 Spelling](editorial/spelling.md), [3.19 American-Ruled Books](editorial/american-english.md), [5.5 Spelling Variants](diacritics/spelling-variants.md), [9.5 Book Style Sheets](workflows/style-sheets.md), and [10.8 Glossary Conventions](discussions/glossary-conventions.md). New word lists: Indic words, roman or italic ([3.6.6](editorial/italics.md#366-indic-word-list)); titles of office (3.3.2.9); British and American counterparts (3.19.3).
- **9.4 Editing & Prepress Checklists** ([9.4](workflows/checklists.md)). Two tick-box checklists, each item linked to its rule: one for the edited manuscript (Indic terms, capitalization, punctuation, numbers, citations, consistency) and one for the laid-out pages (text clean-up, styles, late changes, EPUB, files). A printable version, [sap-checklists.pdf](downloads/files/sap-checklists.pdf), is on the Downloads page and is rebuilt with the Style Guide PDF.
- **3.16 Departures from CMS** ([3.16](editorial/departures-from-cms.md)). Every point where SAP differs from CMS, side by side with the CMS form and a link to the full rule: spelling, the OED test for Indic words, quotation marks, dashes, ellipses, *i.e.* / *e.g.*, numbers, dates, times, contractions, initials, and shastra titles and references. A last table lists the BAPS-specific rules CMS does not cover.
- **Version and sync badge in the header.** Every page shows the version (taken from the latest changelog entry) and whether the copy being read matches GitHub: green when it does, amber when local changes are not yet on GitHub or a new version is being published, and red when GitHub has newer changes that need to be pulled. Click the badge for details.
- **'Suggest a change' on every page and section.** A pencil (✎) beside each section heading, and a link at the foot of each page, open Gmail in a new tab with an email to the maintainer already filled in: the page, the section number, and a link to it ([Feedback](feedback.md)).
- **See Also at the end of every chapter.** Chapters that lacked one now have it (3.2, 3.13, 3.14, 5.3, 6.2, 6.5, and 10.2–10.7, which now point to the agreed rules), and the 'Related' sections in Parts 5, 7, 8, and 9 are renamed to match. Every link now gives the section number and full title. Two links in 3.8 that pointed to rules not on those pages were replaced.
- **Undecided Points** ([Undecided Points](undecided-points.md)). One page under Resources listing every point the guide has not yet settled – doctrinal wording, names and honorifics, spelling and transliteration, Indic words, tone, and glossary conventions – each with its question, a link to where it is set out, and whether it is open or a proposal awaiting review.
- **Reference Lists** ([Reference Lists](reference-lists.md)). One page under Resources that points to every word list and look-up table in the guide – Indic words, renderings, spelling variants, titles, shastras, tithis and months, spelling, units, and the departures from CMS. The lists stay in their chapters.
- **5.6 Indic Loanwords in the OED** ([5.6](diacritics/indic-loanwords.md)). A new chapter listing nearly 700 words of Indian origin that are in the OED, with other spellings, meaning, source language, first use in English, script, IAST and IPA forms, and SAP's treatment from 3.6.6. A filter box finds a word by spelling, meaning, first letter, or source language, and a switch shows every word's script, IAST, and IPA forms at once. The list is not printed in the Style Guide PDF; it has its own PDF, [sap-indic-loanwords.pdf](downloads/files/sap-indic-loanwords.pdf), on the Downloads page.
- **'In the OED' column in the 3.6.6 Indic Word List** ([3.6.6](editorial/italics.md#366-indic-word-list)): *Yes*, *No*, *Variant*, or *To check* for each word. *Sadhu*, *satsang*, *seva*, and *swami* are confirmed as OED words.
- **Access levels: Admin, Editor, User** ([Site Access](access.md)). The Admin decides what Editors and Users see, ticking from the full list of tabs, Parts, and chapters and the page elements (edit and GitHub links, the version badge, the 'Suggest a change' links). At present Users do not see the Production Parts (6–9), the Downloads page and PDFs, the Changelog, the edit and GitHub links, or the version badge. Anyone without a passcode is a User. Levels only hide menus, links, and buttons; every page stays publicly readable.
- **Fold the open chapter's section list.** In the sidebar, click the open chapter again to fold its list of sections and see the whole chapter list; click once more to unfold it. The chapter stays pinned at the top of the sidebar while its sections scroll.
- **PDF cover version is automatic.** The cover now takes its version and date from the latest changelog entry, so it no longer needs editing by hand before a rebuild.

---

## [1.29] – 2026-12-12

### Changed
- **Feedback is now an unnumbered utility page**, like Downloads and Changelog. The page title and its four sections no longer carry the '12' prefix. Numbered Parts now run 1–11.
- **Style Guide PDF rebuilt** ([Downloads](downloads/index.md#style-guide-pdf)):
    - The Contents page now lists every chapter with its page number, grouped by Part. It was previously empty.
    - The cover is on page 1; the blank page before it is gone, and the cover text is centred.
    - Each page carries one page number, centred at the foot.

### Fixed
- **Changelog links.** Thirteen links in older entries pointed at section numbers that have since been renumbered or moved to their own chapters. They now lead to the current sections; the link labels keep the numbers that were current when each entry was written.

---

## [1.28] – 2026-05-26

### Added
- **Style Guide PDF** ([Downloads](downloads/index.md#style-guide-pdf)). A single-file PDF of the entire guide for desktop and offline reference – cover page, a Contents page listing every chapter with its page number, every page in nav order, and page numbers. Download from the Downloads page.
- **One-click PDF build for the maintainer.** Double-clicking `Build-PDF.bat` at the project root rebuilds the PDF and copies it to `docs/downloads/files/baps-style-guide.pdf`; committing and pushing then updates the live download. The PDF is generated, never edited by hand.
- **Scroll arrows on the header tab bar.** Left and right arrows appear over the top tab bar whenever the tabs overflow the window, so every tab can be reached with the mouse.

### Changed
- **Downloads is now an unnumbered utility page**, like Feedback and Changelog. The page and its sections no longer carry the leftover '11' prefix, which belongs to Part 11 Common Editorial Pitfalls.
- **3.15 Citations: publisher city is 'Ahmedabad', not 'Amdavad'.** Six footnote and bibliography examples updated (*Ahmedabad: Swaminarayan Aksharpith*). The Vachanamrut section abbreviation *Amd.* in [3.15.7.3](editorial/citations.md#3157-hindu-shastra-citations) is unchanged.

---

## [1.27] – 2026-05-17

### Changed
- **Site-wide sweep: shastra titles deroled from italics.** Following the rule established in 3.15.7 ([1.26](#126-2026-05-17)), all italicized references to Hindu shastra titles (Vachanamrut, Shikshapatri, Swamini Vato, Bhagavad Gita, Mahabharat, Ramayan, Shrimad Bhagvat, Upanishads) are now set roman in:
  - **3.6 Italics** — "Show me" worked example, Decision Summary table (new row added for shastra titles), §3.6.2 Punctuation Adjacent example. Added an admonition under [3.6.1.4](editorial/italics.md#3614-titles-short-stories-poems-art) pointing to 3.15.7 for the rule.
  - **3.8 Numbers** — "Show me" worked example.
  - **3.14 Apostrophes** — "Show me" worked example.
  - **3.15 Citations** — residual italics in the chapter intro, in 3.15.7 examples, and in 3.15.9 Common Pitfalls.
  - **5.2 SAP Diacritics Policy** — example bullet.
  - **6.3 Character Styles** — *Italic.Title* row reworked: examples replaced with non-shastra titles; explicit note added that this style does not apply to shastra titles.
  - **10.4 Shastras** (open discussion) — restructured: italicization, citation format, and section-separator questions marked Resolved with pointers to 3.15.7; only the 'Shri' honorific question remains open.
- **Word-as-word italics preserved.** Where a shastra title or variant spelling appears in a discussion of *spelling itself* (e.g., comparing IAST *Śikṣāpatrī* against the SAP form, or comparing *Vachanamrut* vs *Wachanamrut* for letter choice), italics is retained as word-as-word usage. Affected files: [5.3 Macron-Only Convention](diacritics/macron-convention.md), [10.6 Transliteration](discussions/transliteration.md).

---

## [1.26] – 2026-05-17

### Changed
- **3.15.7 fully revised** ([editorial/citations.md](editorial/citations.md#3157-hindu-shastra-citations)) per the *Hindu Shastra Citation Summary Guide*. Section retitled from *BAPS-Specific References* to *Hindu Shastra Citations* and expanded from 6 sub-sections to 13.
- **Two convention changes** — both BAPS-specific departures from CMS, now documented explicitly:
  - **Shastra titles are roman, not italicized.** *Bhagavad Gita*, *Vachanamrut*, *Shikshapatri*, etc., are set roman with caps. Existing examples in citations.md updated.
  - **No punctuation between title and reference.** *Vachanamrut Gadhada I 1* (not *Gadhada I.1*); *Bhagavad Gita 2.47* (not *Bhagavad Gita, 2.47*).
- The two departures are flagged in the [3.15.9 Common Pitfalls](editorial/citations.md#3159-common-pitfalls) section so editors don't mistakenly italicize shastra titles when applying the general CMS rule.

### Added
- **3.15.7.1 Recognized Shastras** — established English forms for BAPS shastras (Vachanamrut, Swamini Vato, Shikshapatri, Satsang Diksha, Bhaktachintamani, Harililamrut, Haricharitramrut Sagar) and the broader Hindu corpus (Bhagavad Gita, Mahabharat, Ramayan, Shrimad Bhagvat, Upanishads).
- **3.15.7.3 Full Vachanamrut section-abbreviations table** — long form (*Vach.*, *Gadh. I*, *Sar.*, *Kar.*, *Lo.*, *Pan.*, *Gadh. II*, *Var.*, *Amd.*, *Gadh. III*, *Ash.*, *Jet.*, *Bhu-Kha*) and short form (*V*, *G I*, *S*, *K*, *L*, *P*, *G II*, *V*, *A*, *G III*, *As*, *J*, *BK*).
- **3.15.7.6 Bhagavad Gita** — chapter.verse format (*Bhagavad Gita 2.47*); abbreviation *BG 4.7* permitted in academic / citation-heavy contexts only; verbose form *"Chapter 4 Verse 7"* discouraged.
- **3.15.7.7 Upanishads** — examples for the major Upanishads (Katha, Isha, Mundaka).
- **3.15.7.8 Other Hindu Shastras** — formats for Mahabharat (parva + chapter), Ramayan (kanda.sarga.verse), Shrimad Bhagvat (canto.chapter.verse).
- **3.15.7.9 Use of Abbreviations** — abbreviated forms aid scanning in academic / citation-heavy work; discouraged in devotional or youth-oriented writing.
- **3.15.7.10 Quoting Shastras** — short quotations in prose with quotation marks; long quotations as block quotations (no quotation marks; citation prefixed with spaced en dash).
- **3.15.7.11 Placement of Shastra Citations** — inline, parenthetical, and quotation-attribution forms with examples.
- Quick Find: new entries for Bhagavad Gita, Block quotations, Shastra citations, Shikshapatri, Swamini Vato, Upanishads; existing Vachanamrut entry updated for the new sub-section numbering.

### Notes
- **Site-wide implication flagged.** Other chapters of this guide currently italicize shastra titles (*Vachanamrut*, *Shikshapatri*, etc.) — see examples in [3.6 Italics](editorial/italics.md), [3.3 Capitalization](editorial/capitalization.md), and [3.4 Title Case](editorial/title-case.md). Under the new 3.15.7 convention these should be roman. A site-wide sweep is a separate decision; for now the new rule lives in 3.15.7 only.

---

## [1.25] – 2026-05-13

### Added
- **New chapter 3.15 Citations & References** ([editorial/citations.md](editorial/citations.md)). A full citations chapter following the **Chicago Manual of Style (CMS), Notes–Bibliography (NB) system** — the standard for humanities and religion publishing.
- Covers the **three coordinated components** of a CMS citation (in-text superscript, footnote, bibliography entry), with generic format + worked example for every reference type:
  - **Books** (1 author, 2–3 authors, 4+ authors, edited volume, chapter in an edited book, translated book).
  - **Periodicals** (scholarly journal article with DOI, magazine article, newspaper article).
  - **Online sources** (web page, whole website, blog post, social media post).
  - **Specialized references** (encyclopedia / dictionary entry, government document, film, lecture / unpublished talk, audio / video recording, personal communication, thesis or dissertation).
  - **BAPS-specific references** (Vachanamrut, Shikshapatri, Swamini Vato, translated scriptures, recorded discourses) — with both the **current SAP in-text convention** (*Vach. Gadh. I 1*) and the **academic CMS form**.
- ***Ibid.* and shortened-form** repeat-citation rules ([3.15.8](editorial/citations.md#3158-ibid-and-shortened-form-citations)); *op. cit.* / *loc. cit.* deprecated.
- **Common citation pitfalls** ([3.15.9](editorial/citations.md#3159-common-pitfalls)) — missing publication city, article titles in italics (wrong — quotation marks), personal communications in the bibliography (wrong — footnote only), etc.
- Synthesized from two CMS reference sheets (Yeshiva University Beren Writing Center; Lewis University Writing Center) plus BAPS-specific reference types not covered in standard CMS guides.
- Site home: new entry in the "I Need To…" section — *"cite a book, article, website, or scripture → 3.15"*.
- Editorial chapter index updated with the new chapter.
- Quick Find: 14 new entries (Bibliography format, Book citation, Chapter in edited book, Citations general, CMS, Film, Government document, *Ibid.*, Journal article, Lecture, Magazine, Newspaper, Personal communication, Vachanamrut citation, Webpage, Whole website).

---

## [1.24] – 2026-05-13

### Added
- **New Part 11 Common Editorial Pitfalls** ([pitfalls/index.md](pitfalls/index.md)). A curated, evidence-based list of patterns SAP editors recurrently fix in BAPS manuscripts. Three sections:
  - **11.2 Indian-English Patterns** (17 items): *do the needful* / *kindly revert*, *prepone*, emphatic *only* / *itself*, *cousin-sister* / *cousin-brother*, *out of station*, *pass out* (= graduate), *good name* / *what is your good name?*, *intimate* (v. = inform), pleonastic prepositions (*discuss about*, *return back*, *reach at*, *mention about*, *order for*), *myself X* as self-introduction, *native place*, *years back* / *days back*, *too* for *very*, over-formal business English (*the same*, *the undersigned*, *please find attached herewith*), progressive aspect on stative verbs (*I am understanding*), *same to same* / reduplication for emphasis, articles (*a* / *an* / *the*) — omission and overuse.
  - **11.3 Translation-from-Gujarati Patterns** (3 items): *the doing of X* / excessive nominalization, *going for darshan*, overuse of intensifiers (*very*, *especially*, *particularly*).
  - **11.4 Devotional-Register Pitfalls** (2 items): capitalizing *He* / *His* for divine reference (don't), default-translating *mahima* as *glory*.
- Each pitfall cites a real source — OED, Garner's *Modern English Usage*, Mukherjee (2010), Kachru (1983), Sailaja (2009), CMS, Hart's, Plain English Campaign, GOV.UK, or *SAP editorial review* for BAPS-internal rules.
- **11.1 What Goes On This Page (and What Doesn't)** sets the bar for adding a pitfall: fixed in ≥ 3 manuscripts, not already in mainstream guides, team-agreed, citable.
- **11.5 How to Propose a New Pitfall** documents the workflow.
- **11.6 Reliable Sources** lists the canonical references to consult when checking whether a pattern is Indian English or general English.
- Site home: scope statement updated to reference Part 11; new card added to the Sections at a Glance grid.
- [Quick Find](quick-find.md) gains 22 entries across A, C, D, G, I, M, N, O, P, S, T, Y for the Indian-English / Gujarati-calque / devotional-register patterns.

### Changed
- **Site scope language relaxed.** Home page formerly said "does not cover general English grammar; authors and editors work collaboratively…"; now says "does not cover general English grammar (Garner / Fowler / CMS handle that), but the recurrent patterns SAP editors fix in BAPS manuscripts … are documented in Part 11."
- **Promoted from chapter to Part.** The pitfalls section started life as chapter 3.15 inside Editorial; promoted to its own top-level Part 11 because (a) it's conceptually distinct ('avoid this' vs. the rest of Editorial's 'do this'), and (b) it's expected to grow over time. File moved from `docs/editorial/pitfalls.md` to `docs/pitfalls/index.md`; all 22 cross-references in Quick Find updated.

---

## [1.23] – 2026-05-13

### Added
- **Quick Find — A-Z Topic Index** ([quick-find.md](quick-find.md)). A flat alphabetical index of every rule on the site with deep links. New top-level nav entry between Home and Concepts. For lookups when you know the topic but not the section number.
- **Hover-tooltip abbreviations.** The `abbr` extension is wired up via `pymdownx.snippets` auto-append. Every *SAP*, *BAPS*, *CMS*, *OED*, *V.S.*, *BrE*, *EPUB*, *NATO*, etc. on the site now hovers to the full term. Definitions maintained in [includes/abbreviations.md](https://github.com/dtpenglish/baps-style-guide/blob/main/includes/abbreviations.md).
- **Decision-tree diagrams** (Mermaid) at the top of the three hardest decision pages: [3.6 Italics](editorial/italics.md#quick-decision), [3.3 Capitalization](editorial/capitalization.md#quick-decision), and [5.1 Diacritics](diacritics/index.md#quick-decision). Lets readers find the answer without reading the full chapter.
- **'I Need To…' section** on the home page with 12 task-oriented entry points (italicize a term, capitalize a term, place a footnote, set a book title, look up a topic A-Z, set up an InDesign character style, draft alt text, version a script, run a JSX script, etc.).
- **'Recently Updated' section** on the home page with hand-curated highlights from the last few releases.
- **'Last reviewed by the SAP DTP team: 2026-05-13' line** under the H1 of all 43 chapter / reference pages. Distinct from git's "last edited" timestamp — this records when the team actively confirmed the rule is current.
- **Collapsible 'Show me' worked examples** added to 11 high-value rule pages (italics, capitalization, doctrinal titles, title case, dashes, quotation marks, footnotes, periods, parallel construction, apostrophes, numbers, plurals). Click to expand a substantive sample paragraph showing the rule applied in real SAP-style prose, with annotations cross-referencing each phrase back to its sub-rule.

### Changed
- **Left sidebar exposes every subsection.** Enabled Material's `toc.integrate` feature. Every H2/H3 of the current page now appears as a clickable, indented entry in the left navigation, under the page title. Eliminates the prior gap where the left sidebar stopped at the page level.
- **Breadcrumbs above page titles.** Enabled `navigation.path`. Each page now displays its position in the hierarchy.
- **Long chapters split into focused multi-page chapters.**
  - **3.3 Capitalization** (271 lines) → **3.3 Capitalization** + new **3.4 Title Case in Detail**.
  - **3.9 Punctuation** (362 lines) → **3.10 Punctuation** + new **3.11 Footnotes** + new **3.12 Abbreviations & Acronyms** + new **3.13 Vertical Lists** + new **3.14 Apostrophes & Possessives**.
  - Cascade renumbers under Editorial: 3.4 Doctrinal Titles → 3.5; 3.5 Italics → 3.6; 3.6 Plurals → 3.7; 3.7 Numbers → 3.8; 3.8 Quotation Marks → 3.9.
  - All cross-references in `editorial/`, `diacritics/`, `indesign/`, and `CLAUDE.md` updated. Anchor slugs in this very page are stale for the moved content — historical references to *3.9.6 Footnotes*, *3.9.7 Abbreviations*, etc. remain as written but are no longer clickable (the underlying anchors live at *3.11*, *3.12*, etc.). Documented but not rewritten; the changelog records history.

### Notes
- The post-restructure footprint: Editorial grows from 9 chapters to 14, and chapter pages become shorter and more scannable. Coupled with `toc.integrate`, the navigation is materially better for readers who arrive on a long page.

---

## [1.22] – 2026-05-13

### Changed
- ***i.e.* / *e.g.* — trailing comma dropped.** SAP now follows the BrE convention (Oxford, Hart's, *The Economist*): comma before *i.e.* / *e.g.*; **no** comma after. Reversed the earlier choice (1.18) to retain the trailing comma. Rule at [3.12.7](editorial/abbreviations.md#3127-commas-with-ie-eg-and-etc). CLAUDE.md updated.
- ***Earth* / *earth* expanded** with theological-context examples ([3.3.2.3](editorial/capitalization.md#3323-earth-earth)). Basic rule (planet → cap; soil/world → lowercase) unchanged; added examples for theological writing — lowercase for *earthly pleasures*, *the earth element*, *beings on earth*; capitalize for *all beings living on Earth*.
- **Footnote dash exception clarified** at [3.11.2](editorial/footnotes.md#3112-footnote-numbers-with-colons-semicolons-and-other-punctuation). The exception (cue precedes the dash) does apply to the SAP spaced en dash, since the rule covers any dash. Previously the page said the exception "doesn't arise" because SAP doesn't use the em dash — which conflated em dash with all dashes. Added an example: *The findings were controversial⁷ – and widely disputed.*
- **Interrupted dialogue and trailing speech** documented at [3.10.2.1](editorial/punctuation.md#31021-interrupted-dialogue): spaced en dash for sharply cut-off speech; ellipsis for trailing-off speech.
- ***From* / *between* with range dashes** documented at [3.10.2.2](editorial/punctuation.md#31022-ranges-with-from-and-between): don't combine the word pair with a range dash (*from 1990 to 2000* or *1990–2000*, not *from 1990–2000*).
- **8.2.4 ExtendScript Gotchas expanded** from a five-bullet terse list into five H3 subsections, each with what-goes-wrong / fix / why-it-matters-for-our-scripts structure.

### Removed
- **10.7 Web — BrE or AmE?** open question deleted. BrE is the working default elsewhere in the guide, so the question is no longer open. Base Style Manual renumbered 10.8 → 10.7.

---

## [1.21] – 2026-05-08

### Changed
- **Em dash dropped; spaced en dash takes its role.** SAP convention is now: hyphen for simple compounds, **unspaced en dash** (`–`) for ranges, place pairs, and complex compounds, and **spaced en dash** (` – `) for parenthetical breaks. The em dash (`—`) is **not used**.
- All 471 existing spaced em dashes across 41 files (the entire site, plus `READ_ME.md` and `CLAUDE.md`) replaced with spaced en dashes. Done by bulk substitution (` — ` → ` – `).
- **3.9.2 Dashes** rewritten: table now lists hyphen and en dash only; en dash has four rows (ranges, place pairs, complex compounds, parenthetical breaks) showing the unspaced-vs-spaced distinction.
- **3.9.5 Spacing** reworded: "one space on each side of an en dash used for a parenthetical break" replaces the old em-dash spacing note.
- **3.9.11 Open Questions** – the open question 'Spaced or unspaced em dashes in print?' removed (resolved by the new rule).
- **CLAUDE.md** locked-in punctuation rule updated.

---

## [1.20] – 2026-05-08

### Changed
- **Site-wide quote sweep.** Double-quoted highlights converted to single quotes per the new 3.9.1 rule (single curly = primary mark for highlighting; double curly = speech only). Affected files: `epub/alt-text.md` (table examples + UI labels), `editorial/italics.md` (Decision Summary table), `editorial/tone-and-voice.md` (example sentences), `editorial/capitalization.md` (counter-examples), `editorial/punctuation.md` (vitamin-C example sentences), `tithis/index.md` (CMS quotations), `discussions/shastras.md` ('Shri' heading), `discussions/base-style-manual.md` ('Adopt a Base' heading + interpretation), `workflows/file-naming.md` (bad filename examples), and the changelog itself (where section names were quoted as text).
- **Speech examples kept double** in [3.8.1.3 Quoted Speech](editorial/quotation-marks.md#3913-quoted-speech-double-quotes) per the new rule. MkDocs admonition titles (`!!! tip "..."`) also unchanged – that's MkDocs syntax, not content quotation.
- **BrE spelling sweep.** Two AmE spellings updated to BrE forms:
  - `dialog` → `dialogue` (4 occurrences in `scripts/jsx-reference.md`).
  - `catalog-style` → `catalogue-style` (`editorial/punctuation.md`).
- The Oxford -ize rule (already locked in) is preserved; words covered by it (*emphasize*, *italicize*, *organize*, etc.) are not affected.

### Notes
- A few apostrophe-as-elision cases (e.g. `'60s`, `'80s`) may render with the wrong direction via smarty's heuristic – flag any you spot and they'll get explicit Unicode.

---

## [1.19] – 2026-05-08

### Changed
- **Quotation-mark convention flipped.** SAP now uses **single curly quotes ' '** as the **primary** mark – for highlighting a term in special sense, mottoes presented as phrases, glosses of Indic terms, titles of short works, and quoted excerpts of authoritative text. **Double curly quotes " " are reserved for direct speech / dialogue only.** Previously double was the primary mark (CMS / AmE-style); the new convention is BrE-style.
- **Typographers' (curly) quotes throughout the site.** The `smarty` markdown extension is now enabled in `mkdocs.yml`, so straight `'` and `"` in source files render as the curly forms ' ' " " automatically. Smart-dashes and smart-ellipses are disabled – those continue to use real Unicode characters typed directly.
- **3.9.1 Quotation Marks** rule rewritten with the new single-primary / double-for-speech convention.
- **3.8 Quotation Marks for Indic Terms** updated to apply the new convention:
  - 3.8.1.2 *Translation Clarified* – single quotes around the gloss (was double).
  - 3.8.1.3 *Quoted Speech* – double quotes for actual speech, single for any nested gloss inside.
  - 3.8.1.4 *Mottoes / Slogans* – split into two cases: motto presented as a phrase = single; motto spoken aloud in narrative = double (speech rule).
  - 3.8.4 *Terms Used in a Special Sense* – *'soft launch'* now in single quotes (was double).
- **CLAUDE.md locked-in rules** updated.

### Fixed
- Stale link in changelog 1.8 entry pointing to `contributing.md` (now `feedback.md`) repaired.

### Notes
- Existing site content with double-quoted highlights (e.g. quoting a rule, scare quotes) will still render – the rendered marks become curly. Per the new rule, those should gradually shift to single quotes. Speech examples are unchanged.

---

## [1.18] – 2026-05-08

### Removed
- **GitHub Issues references removed site-wide.** Feedback now routes exclusively through the [Feedback](feedback.md) mailto channel. Affected:
  - `feedback.md` – secondary 'Open a GitHub Issue' button removed; section 12.2 collapsed.
  - All 7 discussion pages with a *Have an opinion?* line – the "or open a GitHub Issue" option dropped; replaced with subject-line guidance for the Feedback email (e.g. *Subject: Translit: jn vs gn*).
  - `discussions/index.md` – "or open a GitHub Issue" removed.
  - `diacritics/index.md` – open-question link to GitHub Issues replaced with Feedback.
  - `macron-convention.md` – issue-tracker link replaced with Feedback.
  - `tone-and-voice.md` – both GitHub Issue references replaced with Feedback.
  - `READ_ME.md` – alternative-GitHub-Issue clause removed; Feedback is now the sole channel.
  - `CLAUDE.md` – open-question routing updated to Feedback.
- **"Made a decision in a meeting?" reframed** in `discussions/index.md` to "Decision reached?" – meetings aren't the documented path; the maintainer simply records the decision when it's made.

### Why
The team's feedback flow is centralized on the email-to-maintainer channel. Multiple channels (mailto + GitHub Issues + meetings) created ambiguity about where suggestions should go. One channel = one inbox to track.

---

## [1.17] – 2026-05-08

### Changed
- **Diacritics scope clarified site-wide.** The macron-only convention is now framed explicitly as applying in **two contexts only**: (a) the [BAPS master glossary](diacritics/glossary-reference.md), where the `diacriticSpelling` column is recorded **for reference**, and (b) **bhajan and scripture-verse transliterations** (*shlokas*, *padas*) within publications. **Diacritics are not preferred in prose text** – body, headings, captions, footnotes, names, titles all stay plain-Roman per the [SAP Diacritics Policy](diacritics/sap-policy.md).
- **5.4 Glossary Reference** rewritten with explicit guidance: use the `term` (plain-Roman) column for prose; use `diacriticSpelling` (macron-only) only when transliterating a verse. Names use the plain form even within verses.
- **5.3 Macron-Only Convention** scope intro tightened. 5.3.8 (Italicization) reframed and now warns explicitly that names never carry diacritics, in either prose or verse contexts.
- **5.2 SAP Diacritics Policy** wording tightened: verses called out specifically as "bhajan and scripture-verse transliterations (*shlokas*, *padas*)". Notes that the BAPS in-house default for verse transliterations is the macron-only convention. Cross-references to the glossary's prose vs verse columns added.
- **5.1 Diacritics & Transliteration** index – Quick Decision table reorganized; bhajan/verse row added separately from glossary row; "names never carry diacritics, even in verses" stated explicitly.
- **3.5.4 Shlokas, Padas, and Other Quoted Verses** in [Italics](editorial/italics.md): now points to the macron-only convention as the BAPS default for verse transliterations and to the glossary as the source of each verse term's spelling.

---

## [1.16] – 2026-05-08

### Changed
- **Site is read-only for visitors.** The edit-pencil icon (`content.action.edit`) has been disabled in `mkdocs.yml`. Visitors no longer see an "edit this page" affordance.
- **Contributing renamed to Feedback** ([docs/contributing.md](feedback.md) → [docs/feedback.md](feedback.md)). The page is now a one-click mailto-the-maintainer flow rather than a how-to-edit-via-pencil walkthrough. Pre-fills subject and a structured body for the email; provides a secondary GitHub Issue option for users with accounts.
- **Pencil-icon mentions removed across the site** – 16 occurrences across the home page, downloads, all 8 discussion pages, tone-and-voice (3.2), paragraph-styles (6.2), and the repo READ_ME. Each replaced with a pointer to the new Feedback page (mailto link), keeping the existing GitHub Issue option as a secondary path.
- READ_ME.md updated to reflect the read-only model and to list the maintainer's edit paths (GitHub web editor, github.dev, local clone, Claude Code).

### Why
Edit access is restricted to the maintainer, so visible "edit" affordances were misleading: clicking the pencil routed visitors through GitHub's fork-and-PR flow, which only collaborators could merge. Replacing the affordance with a mailto-feedback link means every team member – with or without a GitHub account – has a clear way to suggest changes.

---

## [1.15] – 2026-05-08

### Removed
- **Resolved discussion topics removed from the discussions pages.** Each topic below has been settled and is now documented in the relevant editorial section; keeping a parallel 'Resolved' entry under [10.x](discussions/index.md) was duplicative.
  - **10.3.1** – *Supreme* / *Sarvopari* and the resolved tip removed (rule lives at [3.3.2.10](editorial/capitalization.md#33210-the-definite-article-with-unique-theological-designations) and [3.4.1.1](editorial/doctrinal-titles.md#3511-rule-1-proper-nouns-and-formal-doctrinal-titles-capitalize-everything)).
  - **10.3.6** – *Sant* / *Satpurush* (full section) removed (rule lives at [3.4.1.1](editorial/doctrinal-titles.md#3511-rule-1-proper-nouns-and-formal-doctrinal-titles-capitalize-everything) and [3.4.1.2](editorial/doctrinal-titles.md#3512-rule-2-generic-descriptions-of-qualities-or-states-all-lowercase)).
  - **10.6.11** – Italicizing mixed phrases (full section) removed (rule lives at [3.5.1.5](editorial/italics.md#3615-multiword-sanskrit-and-indic-phrases)).
  - **10.6.13** – Capitalization / italicization of tithis (full section) removed (rule lives at [Tithis Part 4](tithis/index.md)).

### Changed
- **10.3.x renumbered** after 10.3.6 was removed: Anglophone Honorifics 10.3.7 → 10.3.6; Sadhus 10.3.8 → 10.3.7; Have an Opinion 10.3.9 → 10.3.8.
- **10.6.x renumbered** after 10.6.11 and 10.6.13 were removed: 10.6.12 → 10.6.11; 10.6.14 → 10.6.12; 10.6.15 → 10.6.13; 10.6.16 → 10.6.14; 10.6.17 → 10.6.15; 10.6.18 → 10.6.16; 10.6.19 → 10.6.17; 10.6.20 → 10.6.18; 10.6.21 → 10.6.19.
- 4.7 in [Tithis](tithis/index.md): removed the line pointing back to discussions §10.6.13 (now obsolete).

---

## [1.14] – 2026-05-07

### Added
- **Part 11 [Downloads](downloads/index.md)** – new top-level section where the team can place JSX scripts, InDesign templates, glossary downloads, and other working files for users to download. Files are placed in `docs/downloads/files/`; a table on the page describes each entry.

### Changed
- **Contributing renumbered from Part 11 to Part 12** to make room for the new Downloads section.
- **InDesign 6.1**, **Scripts 8.1**, **Scripts 8.2**, **Workflows 9.2**, **Workflows 9.3** – removed references to the Sidekick MCP plugin, Cowork, the local `E:\AVDWork\` drive paths, and specific working-file names that were tied to one team member's environment. The pages now describe the InDesign / Scripts environment in portable, environment-neutral terms, and point to Downloads for the latest script versions.

---

## [1.13] – 2026-05-07

### Added
- **3.9.6.1 Footnote Numbers with Colons and Semicolons** – superscript goes *before* a colon or semicolon (BrE convention); commas and full stops still take the superscript after.
- **3.9.6.2 Footnote Numbers with Quoted Material** – handling for the three cases: footnote referring to quoted material (after closing quote), to a specific word inside the quote (immediately after that word), and to the whole sentence ending with a quotation (after final punctuation).
- **10.6.4 dental vs. retroflex *t* / *d*** – added as another open transliteration variant. South-Indian convention distinguishes *t* (retroflex ट) from *th* (dental त) and *d* / *dh* similarly; SAP follows the North-Indian / Hunterian convention (*t* and *d* for both), accepting the dental/retroflex ambiguity. Mostly relevant for Sanskrit/Hindi material.

### Notes
- The basic CMS-aligned footnote rule (3.9.6) is preserved unchanged: after punctuation when the note refers to the whole sentence; before punctuation when it refers to a specific word.

---

## [1.12] – 2026-05-07

### Added
- **[3.9.10 Commas with *such as* and *like*](editorial/punctuation.md#3106-commas-with-such-as-and-like)** – new section with four subsections covering the restrictive/nonrestrictive comma rule (*Citrus fruits, such as oranges, are high in vitamin C* vs *Trees such as oaks and elms don't grow at this altitude*); the *such as* (inclusion) vs *like* (comparison) distinction; the no-colon-after-*such as* rule; and a guideline that 1–3 examples is the comfortable range, longer lists should become vertical lists.

### Changed
- **3.9.9.6** enriched with degree-abbreviation forms – no-periods style (*BA*, *BSc*, *MA*, *MSc*, *PhD*, *MBA*, *MD*, *EdD*) cross-referencing the existing rule in 3.9.7.1, and a SAP BrE-default note (*MSc* not *MS*; *MA* not *M.A.*; *PhD* fine in either variety).
- 3.9.10 Open Questions renumbered to 3.9.11 to make room for "Commas with *such as* and *like*".

---

## [1.11] – 2026-05-07

### Added
- **[3.9.9 Apostrophes](editorial/apostrophes.md)** – new section with seven subsections covering possessives of singular nouns (Chicago/Oxford rule: *'s* even on names ending in *s* – *Dickens's*, *Hopkins's*); plurals (apostrophe-only on *s*-ending plurals; *'s* on plurals not ending in *s* like *children's*); plural-form names and uninflected nouns (*the United States'*, *politics'*); plurals of single letters (*p's and q's*) vs multi-letter abbreviations; possessive vs attributive in names (*Mother's Day* vs *Veterans Day*); apostrophes in degrees (*bachelor's degree* but *Bachelor of Arts*) and omitted-year forms (*the '60s*, *the class of '75*); and what an apostrophe doesn't do (no *apple's for sale*).
- **[3.9.7.7 Commas with *i.e.*, *e.g.*, and *etc.*](editorial/abbreviations.md#3127-commas-with-ie-eg-and-etc)** – new subsection: comma before and after *i.e.* / *e.g.* (Oxford-aligned, retained for formal and devotional clarity); *etc.* takes a comma before it after a list of 3+ items, comma after it only when the sentence continues; never *and etc.*
- **[3.5.2 exception](editorial/italics.md#362-punctuation-adjacent-to-italicized-phrases)** – punctuation that is part of an italicized title (e.g. *Who's Afraid of Virginia Woolf?*, *Help!*) should be italicized along with the title. Default rule (punctuation in surrounding-text font) is unchanged.

### Changed
- 3.9.9 Open Questions renumbered to 3.9.10 to make room for 'Apostrophes'.
- CLAUDE.md locked-in rules: added apostrophe rule, comma-with-Latin-abbreviations rule.

---

## [1.10] – 2026-05-07

### Added
- **[3.9.8 Vertical Lists](editorial/lists.md)** – new section covering bullets vs numbers vs letters, parallel construction, and three punctuation/capitalization styles (continuation lists with lowercase + commas + final period; full-sentence lists with caps + periods + no *and*/*or*; standalone catalog-style lists with caps + no end punctuation, the SAP default). Plus the colon-vs-no-punctuation rule for introducing a list.
- **[3.3.3 Title Case in Detail](editorial/title-case.md)** – new section covering what to capitalize and lowercase in titles; hyphenated words in titles (*High-Quality Web Services*, *Anti-inflammatory Dieting*); the first word after a colon; prepositions in phrasal verbs (*Back Up*, *Turn Down*); open compounds; and the sentence-case vs title-case distinction.
- **3.3.2.13 Terms of Address** – direct address (*Sergeant*, *Your Honor*) and family relationships (*Father*, *Mom*) capitalized when standing in for a name; lowercase when preceded by an article or possessive.
- **3.3.2.14 Ages and Time Periods** – capitalize established names (*the Bronze Age*, *the Renaissance*, *the Vedic Period*); lowercase descriptive periods (*ancient Greece*, *the colonial period*).
- **3.3.2.15 Adjectives before Capitalized Nouns** – general English rule that descriptive adjectives are not capitalized just because the noun is (*the big Apple*, *the tall Eiffel Tower*); the exception for adjectives that are part of an established proper noun, formal title, or epithet.
- **3.3.2.16 Definitions Use Sentence Case** – the term being defined uses title case; the definition itself uses sentence case (*Param-Bhagvat Sant – Ideal sadhu of God, referring to the Satpurush.*).

### Changed
- 3.3.3 Open Questions renumbered to 3.3.4 to make room for new 'Title Case in Detail' section.
- 3.3.4 See Also renumbered to 3.3.5.
- 3.9.8 Open Questions renumbered to 3.9.9 to make room for 'Vertical Lists'.

---

## [1.9] – 2026-05-07

### Added
- **[3.7.5 Compound Modifiers and Unit Spacing](editorial/numbers.md#385-compound-modifiers-and-unit-spacing)** – seven new subsections covering hyphenation of written-out compound numerals (*twenty-nine*), hyphenation in compound adjectives (*two-car family*, *five-kilometre trek*, *18th-century novel*), no-hyphen rule before symbols and metric units (*30% increase*, *5 km trail*, *100 °C thermometer*), singular form in compound modifiers (*10-foot tree*, not *10-feet*), no-hyphen rule with possessive nouns (*one week's pay*), space between number and unit (*5 km*, *32 °C*) with the plane-angle exception (*30° 22′ 8″*), and the rule for when the written-out number is itself a compound (*250 ml flask* over *two hundred and fifty millilitre flask*).
- **[3.9.7 Abbreviations and Acronyms](editorial/abbreviations.md)** – significantly expanded with six subsections: truncations vs contractions (period rule), acronyms vs initialisms, capitalization by length (≤5 letters all-caps; ≥6 initial-cap), articles before acronyms (*the BBC*, no article for *NATO*), first-mention spell-out convention, and plurals (*MEPs* not *MEP's*; *1920s*, *747s*).

### Notes
- Personal name initials follow the BrE convention: *TS Eliot*, *RK Narayan* – no spaces, no periods. The older *T. S. Eliot* form is acceptable.

---

## [1.8] – 2026-05-07

### Added
- **Home page** ([index.md](index.md)) – framing context: SAP work composition (most English work is Gujarati→English; Sanskrit/Hindi material typically embedded in those projects; significant English-original work) and a scope statement clarifying the guide doesn't cover general English grammar.
- **Translation index** ([translation/index.md](translation/index.md)) – same composition note in the section intro.
- **Contributing** (now [feedback.md](feedback.md), renamed in 1.16) – 'About the team' admonition acknowledging that most contributors learn on the job, framing the guide as a support tool rather than a gatekeeper.

---

## [1.7] – 2026-05-07

### Changed
- **Numbers rule shortened from 1–100 to 1–10.** [§3.7](editorial/numbers.md) now spells out whole numbers from *one* through *ten*; numerals from **11** onwards. Always numerals for measurements, ages, dates, percentages, currency, times, and statistics. The previous CMS-aligned rule (spell out 1–100) is superseded; AP-style is closer to current SAP practice.
- 3.7.4.2 (mixing words and numerals in a passage) now references the 11-threshold.

---

## [1.6] – 2026-05-07

### Changed
- **Rule 3 in [Doctrinal Titles](editorial/doctrinal-titles.md) flipped to cap-cap roman.** Previously, an adjective + reverential noun for the Satpurush set the adjective italic lowercase and the noun cap roman (e.g. *brahmaswarup* **Sadhu**, *gunatit* **Guru**). The rule is now: capitalize **both** the adjective and the noun, set roman – *Brahmaswarup Sadhu*, *Gunatit Guru*, *Pragat Guru*, *Divya Sadhu*. The qualifying adjective is treated as part of the doctrinal designation, not a quality descriptor.
- Distinction from Rule 2 (lowercase descriptive) now keys off the **noun**: reverential nouns for the Satpurush (Sadhu, Guru, Satpurush, Sant) take Rule 3; abstract nouns (state, devotion, understanding, lifestyle) take Rule 2.

### Added
- Eleven new editorial subsections covering proper adjectives (Hindu, Vedic, Puranic, Upanishadic, Gandhian, Socratic), *Yogic* vs *Yoga*, *Sampradaya*, historical titles (*the King of Kutch*), the definite article with unique theological designations (*the Supreme God*), *Satsang* as a doctrinal term, multiword Sanskrit phrases italicized as a unit (*ekantik dharma*, *murti puja*), *Swami* as a substitute for a specific name, descriptive sadhu phrases (*the God-realized sadhu*, *the true sadhu*) lowercase, and usage notes (*at* vs *in* with places, *detachment from*).

### Resolved
- **10.3.1** *Supreme* / *Sarvopari* – capitalized when functioning as a formal theological designation; lowercase when descriptive.
- **10.3.6** *Param Ekantik Sadhu / Sant* – capitalized as a formal designation (Rule 1).
- **10.3.6** *the Satpurush* vs *a satpurush* – cap when doctrinal designation, lowercase italic when descriptive common-noun usage.
- **10.6.11** Italicizing mixed phrases – italicize the entire phrase as a single foreign lexical unit.

---

## [1.5] – 2026-05-07

### Changed
- **Switched from flat to hierarchical section numbering** for stability when new pages are added. Top-level 'Parts' are now numbered 1–11; pages inside a Part take *Part.Chapter* (e.g. *3.3 Capitalization* under Editorial). H2s are *Part.Chapter.Section* (*3.3.1 Core Rules*); H3s are *Part.Chapter.Section.Sub* (*3.3.1.1*).
- Single-page Parts (Concepts = 1, Tithis = 4, Contributing = 11) keep two-level references: *1.1*, *1.1.1*.
- **Adding a new page in one Part no longer shifts numbers in other Parts** – references like *3.3.1* stay valid even if *Diacritics* (Part 5) gains new pages later. Previously, every chapter from 6 through 37 was at risk of shifting.

### Migration impact
- Any external citations to the old flat scheme (e.g. *6.4*) are now invalid. The site is days old and these were not yet in circulation, so the trade-off is acceptable.
- Numbering is regenerated by `number_sections.py`, which is now hierarchical and idempotent.

---

## [1.4] – 2026-05-07

### Added
- **CMS-style hierarchical section numbering** across the whole guide. Every page is now a numbered chapter (1–38), every H2 within is a numbered section (e.g. *6.1*, *6.2*), and every H3 is a numbered sub-section (e.g. *6.1.1*). Reference any rule precisely as *"see 6.1"* or *"per 13.4"*.
- Numbered nav labels for sub-pages within multi-page sections (e.g. *5. Tone & Voice*, *6. Capitalization*, *15. SAP Diacritics Policy*). Top-level tabs and single-page tabs (Concepts, Tithis, Contributing, Changelog) keep clean unprefixed labels – the chapter number is shown in the page H1.
- The changelog itself is **not** numbered (release versions like *1.4* are the natural anchor here).

### Notes
- If a page is added, removed, or reordered later, chapter numbers downstream of the change will shift. The numbering is regenerated by a script (`number_sections.py`) and is idempotent – running it strips and re-applies based on current nav order.

---

## [1.3] – 2026-05-07

### Changed
- **All headings** converted from sentence case to **Title Case** (CMS rules: capitalize the first/last word and all major words; lowercase articles, coordinating conjunctions, prepositions, and *to*).
- **All -ise / -isation / -ised / -ising** spellings converted to **-ize / -ization / -ized / -izing** (Oxford -ize style). Protected words (*advise*, *exercise*, *comprise*, *devise*, *supervise*, *surprise*, etc.) keep -ise. *Analyse* keeps -se per Oxford guidance (the only common -ise word that does not derive from Greek -izō).
- The *Capitalisation* nav label and page H1 are now *Capitalization*. The page filename (`capitalisation.md`) is unchanged to preserve URLs.

### Notes
- Spelling change applies to body prose, headings, and table cells across all 39 markdown files in `docs/`.
- A few headings preserve italic-lowercase mid-word – for example *Earth* / *earth*, *sud* and *vad*, *not* – because those italics are themselves the subject of the heading or carry intentional emphasis.

---

## [1.2] – 2026-05-07
### Added
- New **Tithis** section ([tithis/index.md](tithis/index.md)) – capitalization and italicization rule for the 16 tithis of the lunar fortnight, with CMS, Hart's, and OED references. Resolves the previously open question.
- New **Doctrinal Titles & Reverential Capitalization** page ([editorial/doctrinal-titles.md](editorial/doctrinal-titles.md)) – the four-rule system for adjective+noun phrases in BAPS English (e.g. *brahmaswarup Sadhu* vs *Pragat Brahmaswarup Mahant Swami Maharaj*).
- New **Numbers** page ([editorial/numbers.md](editorial/numbers.md)) – CMS rule: spell out one through one hundred and round multiples; numerals for measurements, statistics, ages, dates, percentages.

### Changed
- [Capitalization](editorial/capitalization.md) – added rules for *Earth* / *earth* and the preferred wording *cycles of birth and death*. Cross-link to the new doctrinal-titles page.
- [Punctuation](editorial/punctuation.md) – added footnote superscript placement (after sentence punctuation vs after a specific word), spacing rules (one space after a period; no space before a footnote superscript), abbreviation conventions (no periods in *BAPS*, *CMS*, *EPUB*; periods in *V.S.*, *e.g.*, *i.e.*). Removed the 'Draft page' banner. Refined dash table to mention complex compounds.
- [Italics](editorial/italics.md) – added 'Italics for English emphasis' (use sparingly) and 'Shlokas, padas, and other quoted verses' (italic transliteration + roman translation).
- [Quotation Marks](editorial/quotation-marks.md) – added rule for terms used in a special sense (double quotes on first use only; roman thereafter).
- [Tithis](tithis/index.md) – added documented CMS allowance: CMS itself permits the chosen capitalization as a religious-context style choice.

### Notes
- Items not incorporated because already settled or in conflict with existing rules: title capitalization, Oxford comma, religious-term capitalization, British English spellings, glossary formatting, and IAST diacritics in general text (conflicts with the SAP "no diacritics in general body text" rule).

---

## [1.1] – 2026-05-07
### Added
- New **Concepts** section ([concepts/index.md](concepts/index.md)) – definitions of romanization, anglicization, translation, and transliteration.
- New **Translation & Transliteration** section ([translation/index.md](translation/index.md), [translation-rules.md](translation/translation-rules.md)) – when to translate, when to transliterate, and when to use the OED spelling.
- New editorial pages: [Italics](editorial/italics.md), [Plurals](editorial/plurals.md), and [Quotation Marks](editorial/quotation-marks.md).
- New [SAP Diacritics Policy](diacritics/sap-policy.md) page documenting the official SAP rule: no diacritics in headings, body text, or legends; diacritics permitted in transliterations of verses.
- New **Open Discussions** section – [Sanstha & Mandirs](discussions/sanstha-and-mandirs.md), [Gurus & Honorifics](discussions/gurus-and-honorifics.md), [Shastras](discussions/shastras.md), [Indic Words](discussions/indic-words.md), [Transliteration](discussions/transliteration.md), [Base Style Manual](discussions/base-style-manual.md).

### Changed
- [Editorial – Capitalization](editorial/capitalization.md) rewritten; the previous draft is superseded.
- [Editorial – index](editorial/index.md) updated to include the three new pages and to surface the BrE/AmE question.
- [Diacritics – index](diacritics/index.md) now flags the **two-policy** situation: the official SAP rule (no diacritics in general text) vs the in-house macron-only convention (used in glossary and reference work). The two are scoped differently rather than contradictory.
- [Macron-Only Convention](diacritics/macron-convention.md) prefaced with a scope note clarifying that it applies to glossary and reference work, not to general-reader publications (which follow the SAP rule).
- [Home page](index.md) cards updated to include Concepts, Translation, and Open Discussions.

### Notes
- The two diacritic policies (SAP "no diacritics" vs in-house "macron-only") are presented as scoped-differently rather than reconciled into one rule. Whether the macron-only convention should ever appear in a finished general-reader publication is logged as an open question in [Open Discussions: Transliteration](discussions/transliteration.md).

---

## [1.0] – 2026-05-07
### Added
- Initial scaffold of the style guide site.
- Editorial section with placeholders for tone, capitalization, and punctuation.
- Diacritics section documenting the macron-only convention (carried over from the BAPS Glossary project, April 2026).
- InDesign section with placeholders for paragraph styles and master pages.
- EPUB Accessibility section drawing on the Bliss Jan–Feb 2026 alt-text work.
- Scripts & Tools section indexing `ArticleBuilder`, `AddAltText`, `SplitVachanamrut`, and `ExportToWord_Generic`.
- Workflows section with file versioning rules and naming conventions.
- Contributing guide explaining the pencil-icon edit flow.

### Established
- File versioning rule documented as non-negotiable: every output gets an incremented version (e.g. `v1.0` → `v1.1`), never overwritten. See [versioning rules](workflows/versioning.md).

---

<!--
Template for future entries – copy this above when adding a new release.

## [X.Y] – YYYY-MM-DD
### Added
-

### Changed
-

### Deprecated
-

### Removed
-
-->
