# 10.8 Glossary Conventions

*Last reviewed by the SAP DTP team: 2026-12-13.*

Open questions on how glossary entries are structured and set: the fields each record holds, cross-references, punctuation, headword styling, and a book's own back-matter glossary.

The BAPS glossary, AksharKosh, is described at [5.4 Glossary Reference](../diacritics/glossary-reference.md). Everything below is a proposal or an open question – none of it is a rule yet.

## 10.8.1 Record Fields
AksharKosh already records, for each term, the main spelling, alternative and incorrect spellings, the diacritic spelling, word class, whether it is an Indic loanword, meanings, plural forms, synonyms and antonyms, usage examples, associated words, the books it is used in, and whether the entry is a draft or published ([5.4.1](../diacritics/glossary-reference.md#541-where-it-lives)).

*Proposal:* a record for each term holding:

- headword and approved spelling
- capitalization, and roman or italic treatment
- variants (recorded as cross-references, not as separate entries)
- plural and possessive forms
- definition, and its theological context
- pronunciation
- related expressions
- citations and translations
- scope (house-wide, or one publication only), status, and source

The record should also show whether a word is used generically or as a proper name (*darshan* / *Darshan*).

Of these, AksharKosh does not yet hold the roman or italic treatment, possessive forms, theological context, pronunciation, scope, or source.

Open questions:

- Which of these fields are worth adding? AksharKosh is a separate site, so a new field needs team agreement and a change by its developer.
- Who maintains the theological-context field? Its wording is doctrinal and needs approval.

## 10.8.2 *See* and *See Also*
*Proposal:*

- ***See*** sends the reader from a variant to the principal entry, with no definition: *gnan.* See *jnan*.
- ***See also*** follows a definition and points to related entries: *karma.* Actions and their consequences. See also *prarabdha karma*.

Variants already point to one entry rather than competing with it ([5.4.2](../diacritics/glossary-reference.md#542-how-to-use-it)). The example above assumes *jnan* as the principal spelling, which is itself open at [10.6.4](transliteration.md#1064-single-letter-choices).

Open questions:

- Typography: is *See* / *See also* italic, roman, or bold? Is the target headword italic?
- Punctuation between the definition and *See also*.

## 10.8.3 Final Full Stops
*Proposal:* a definition written as a full sentence ends with a full stop.

Open questions:

- Phrase-only definitions. The sample definitions at [3.3.2.16](../editorial/capitalization.md#33216-definitions-use-sentence-case-not-title-case) are phrases that end with a full stop. Is that the house style?
- Entries that are only a cross-reference.
- Entries with more than one sense: numbered senses, or separated by semicolons?

Whatever is decided, apply it as a rule for each kind of entry – do not add or remove full stops mechanically.

## 10.8.4 Headword Styling
At present the defined term takes its standard form (title case for a proper name, lowercase otherwise), and the definition is in sentence case ([3.3.2.16](../editorial/capitalization.md#33216-definitions-use-sentence-case-not-title-case)).

*Proposal:*

- The headword's styling in the glossary may differ from its styling in running text. A word italicized in the text need not be italic as a headword.
- Definitions are concise and accessible to the general reader.
- One definition per term – no duplicate definitions under variant spellings.

Open questions:

- Headwords bold, roman, or italic?
- Does the headword carry diacritics where the glossary records them, or the plain-Roman form used in the text?

## 10.8.5 A Book's Own Glossary
Italicized Indic words can be collected into a glossary at the end of a book ([3.6.1.1](../editorial/italics.md#3611-indic-words-and-phrases-not-anglicized)). Nothing on the site yet sets out how that glossary is built.

*Proposal:*

- Each definition matches the sense in which **this book** uses the word – not every sense in AksharKosh.
- Headwords are singular and in alphabetical order.
- Spellings and definitions are taken from AksharKosh, so the book does not invent its own.

Open questions:

- Alphabetical order: letter by letter or word by word? How are diacritics treated in sorting?
- Does every italic Indic word in the book need an entry, or only those not explained in the text?

## 10.8.6 Have an Opinion?
Send your view via [Feedback](../feedback.md) – use a subject like *Glossary: …* (e.g. *Glossary: See also typography*).

## 10.8.7 See Also
- [5.4 Glossary Reference](../diacritics/glossary-reference.md) – AksharKosh, the BAPS glossary, and its fields.
- [5.5 Spelling Variants](../diacritics/spelling-variants.md) – accepted spellings and the variants to avoid.
- [3.3.2.16 Definitions Use Sentence Case (Not Title Case)](../editorial/capitalization.md#33216-definitions-use-sentence-case-not-title-case) – the current rule for definitions.
- [10.6 Transliteration](transliteration.md) – open spelling questions that affect headwords.
