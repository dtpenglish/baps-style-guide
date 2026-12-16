# 3.10 Punctuation

*Last reviewed by the SAP DTP team: 13 December 2026.*

General typographic conventions for SAP English publications. Footnotes, abbreviations, lists, and apostrophes have their own chapters – see the See Also section below.

## 3.10.1 Quotation Marks
SAP uses **typographers' (curly) quotes** throughout – single and double – and reserves the two marks for distinct purposes.

!!! rule ""

    - **Single quotes – primary mark.** Use `‘ ’` for highlighting a word or phrase: a term in a special or technical sense, a motto presented as a phrase, the gloss of an Indic term, the title of a short work, a quoted excerpt of authoritative text.
    - **Double quotes – speech only.** Use `“ ”` for direct speech and dialogue: someone quoted as saying or shouting something.
    - **Nested.** Inside double-quoted speech, use single quotes; inside single-quoted highlights, use double – invert the marks at each level.
    - Always use **typographers' (curly) quotes**: `‘ ’` and `“ ”`. Straight quotes (`'` `"`) are typewriter relics; reserve them for code samples and form-field examples.

When typing in source files, plain straight `'` and `"` are auto-converted to the curly forms when the site renders, so authors don't need to enter the Unicode characters by hand. Where you genuinely need to show a *literal* straight quote – e.g. when documenting a code sample – wrap it in backticks so the auto-conversion skips it. The marks shown in code-style above (`‘ ’`, `“ ”`) use the same trick – backticks tell the renderer to leave them exactly as typed.

For quotation marks specifically around translations of Indic terms, see [3.9 Quotation Marks](quotation-marks.md).

??? example "Show me – single vs double quotes in a single passage"

    > The motto 'Samp tya jamp' was painted above the entrance. Pramukh Swami Maharaj had said, "These stones will spread the glory of satsang." Inside, the term *kothari* – 'manager of mandir affairs' – appeared on every notice. "The kothari's office is on the second floor," explained the guide.

    - **'Samp tya jamp'** – a **motto presented as a phrase**: **single** quotes.
    - **"These stones will spread the glory of satsang."** – **direct speech**: **double** quotes.
    - **'manager of mandir affairs'** – **gloss of an Indic term**: **single** quotes.
    - **"The kothari's office…"** – **direct speech** again: **double** quotes.

    The rule of thumb: single quotes are the **primary mark** for highlighting (terms, glosses, mottoes, scare quotes). Double quotes are **reserved for direct speech**.

### 3.10.1.1 Punctuation at a Closing Quotation Mark
!!! rule ""

    SAP follows the British **logical** placement: a full stop, comma, question mark, or exclamation mark goes **inside** the closing quotation mark only if it belongs to the quoted matter. Otherwise it goes outside.

| Case | Placement | Example |
|---|---|---|
| Quoted word or phrase ends the sentence | Full stop **outside** | The guide called it ‘manager of mandir affairs’. |
| Quoted word or phrase in mid-sentence | Comma, semicolon, or colon **outside** | The board called it a ‘soft launch’; the volunteers called it a test. |
| Complete quoted sentence ends the sentence | Full stop **inside** | He said, “The hall is ready.” |
| Speech followed by a speech tag | Comma **inside**, in place of the full stop | “The hall is ready,” he said. |
| Question or exclamation belongs to the quotation | Mark **inside** | She asked, “Is the hall ready?” |
| Question belongs to the whole sentence | Mark **outside** | Who first called it ‘the city of mandirs’? |
| Both the quotation and the sentence are questions | One mark only, **inside** | Did he really ask, “Is the hall ready?” |

Never add a second full stop after a closing quotation mark that already has one inside it. For footnote numbers at a closing quotation mark, see [3.11.3 Footnote Numbers with Quoted Material](footnotes.md#3113-footnote-numbers-with-quoted-material).

### 3.10.1.2 Introducing and Interrupting Speech
- **Comma after a simple speech verb**, with or without a named listener:
    - He said, “The hall is ready.”
    - The guide told the visitors, “Please keep to the left.”
- **Colon after a complete clause** that introduces the speech:
    - The guide added one more instruction: “Please keep to the left.”
- **A speech tag inside one sentence** takes a comma on each side, and the speech continues in lowercase:
    - “We call it *matru bhasha*,” he explained, “the mother tongue.”
- **A speech tag between two whole sentences** takes a full stop, and the next sentence starts with a capital:
    - “*Agal*, *agal*,” he called out. “Go forward, go forward.”

### 3.10.1.3 Speech over Several Paragraphs
!!! rule ""

    When one speaker's words run over several paragraphs, **open** each paragraph with a quotation mark, but **close** only the last one. The missing closing marks tell the reader that the same person is still speaking.

> “The first task is to clean the hall. Every volunteer should be here by six.
>
> “The second task is the kitchen. The cooks will need help from eight o'clock.
>
> “The last task is the evening assembly. We will meet again then.”

### 3.10.1.4 Quoted Thought
Quotation marks for thought are **not always required** – it depends on the wording.

- **Reported thought** needs no quotation marks: *She thought that the hall would never be ready in time.*
- **Direct thought**, in the thinker's own words, **may** be set in single quotation marks after a comma: *She thought, ‘The hall will never be ready in time.’* Not a colon, and not without the comma.
- Where the direct thought reads clearly without marks, they can be left out: *The hall will never be ready in time, she thought.*

Choose one treatment for direct thought and keep it throughout a book.

## 3.10.2 Dashes
!!! rule ""

    SAP uses two dash characters as standard: the **hyphen** and the **en dash**. The **spaced en dash** is the **preferred** mark for parenthetical breaks. The **em dash** is permitted but not preferred: a book may use it for parenthetical breaks instead (closed up, without spaces), but keep **one style consistently** within a book – never mix the two.

Books ruled by American usage follow [3.19 American-Ruled Books](american-english.md).

| Mark | When | Spacing | Examples |
|---|---|---|---|
| Hyphen (`-`) | Simple compounds | None | *non-violence*, *forty-three*, *a well-known scholar*, *self-control* |
| En dash (`–`) | Number and date ranges | None (unspaced) | *pp. 12–18*, *2000–2025* |
| En dash (`–`) | Place pairs | None (unspaced) | *Mumbai–Ahmedabad* |
| En dash (`–`) | Complex compounds | None (unspaced) | *Hindu–Christian dialogue*, *Vedanta–Yoga synthesis* |
| En dash (`–`) | **Parenthetical breaks** (preferred) | **One space each side** (non-breaking space before) | *Bhagwan Swaminarayan – then known as Sahajanand Swami – addressed the assembly.* |
| Em dash (`—`) | Parenthetical breaks (permitted, not preferred) | None (closed up) | *Bhagwan Swaminarayan—then known as Sahajanand Swami—addressed the assembly.* |

In InDesign, use the proper Unicode character for the en dash (<kbd>U+2013</kbd>) and, where a book uses it, the em dash (<kbd>U+2014</kbd>) – never a double-hyphen `--` or a triple-hyphen `---`.

For hyphens in compound words, see [3.10.10 Hyphens](#31010-hyphens). For compound modifiers with numbers (*twenty-nine members*, *a 5-pound bag*) and the rules on hyphenation between numerals and units, see [3.8.5 Compound Modifiers and Unit Spacing](numbers.md#385-compound-modifiers-and-unit-spacing).

??? example "Show me – the hyphen and the en dash in one paragraph"

    > The conference – held in Sarangpur on Magshar *sud* Padvo – drew devotees from across the Mumbai–Ahmedabad–Vadodara corridor. Sessions ran from 9 a.m. to noon and from 2 p.m. to 5 p.m., with three break-out workshops. The Hindu–Christian dialogue panel met separately on pages 12–18 of the souvenir programme.

    - **Spaced en dash** around *held in Sarangpur on Magshar sud Padvo* – parenthetical break.
    - **Unspaced en dash** in *Mumbai–Ahmedabad–Vadodara* – place pairs forming a single corridor (complex compound).
    - **Unspaced en dash** in *Hindu–Christian* – complex compound between two adjectives of equal weight.
    - **Hyphen** in *break-out* – simple compound modifier.
    - **Unspaced en dash** in *pages 12–18* – number range.

    The parenthetical break uses the preferred spaced en dash. A book that has chosen the em dash would close it up here instead – *the conference—held in Sarangpur on Magshar sud Padvo—drew devotees* – and use it the same way throughout.

### 3.10.2.1 Interrupted Dialogue
!!! rule ""

    Use a **spaced en dash** to mark speech sharply cut off – by another speaker, an action, or a sudden break:

- “I was just wondering – ” / “Don't ask,” he snapped.
- “I can't believe it” – he paced the room – “not after all this.”

For speech that **trails off** or falters rather than being cut off, use an **ellipsis**, not a dash:

- “I thought perhaps … but never mind.”

This matches the BrE convention and the spaced-en-dash rule of [3.10.2](#3102-dashes). CMS uses an unspaced em dash here; a book that has chosen the em dash does the same.

### 3.10.2.2 Ranges with *from* and *between*
!!! rule ""

    Don't combine *from* or *between* with a range dash – use the word pair or the dash, not both:

- ✅ *from 1990 to 2000* / ✅ *1990–2000* / ❌ *from 1990–2000*
- ✅ *between 1914 and 1918* / ✅ *1914–1918* / ❌ *between 1914–1918*

### 3.10.2.3 Non-Breaking Space Before a Dash
!!! rule ""

    A sentence-level spaced en dash takes a **non-breaking space before it** and an ordinary space after it, so that a line never begins with the dash. (InDesign: *Type › Insert White Space › Nonbreaking Space*.) Unspaced en dashes in ranges and compounds need no special space.

Leave alone any non-breaking space that was set **deliberately** to control a line break. Don't strip such spaces during clean-up or by script.

### 3.10.2.4 Minus Sign
!!! rule ""

    For a negative number or a subtraction, use the **minus sign** (<kbd>U+2212</kbd>: −), not a hyphen or an en dash: *−5 °C*, *12 − 4 = 8*.

### 3.10.2.5 Use Dashes Sparingly
!!! rule ""

    Too many dashes make prose read like notes. Use at most one pair of parenthetical dashes in a sentence. Where commas, parentheses, or a colon do the job, prefer them.

- ❌ The festival – the largest of the year – drew visitors from abroad – some from as far as Kenya.
- ✅ The festival, the largest of the year, drew visitors from abroad – some from as far as Kenya.

## 3.10.3 Series and the Oxford Comma
!!! rule ""

    Use the Oxford (serial) comma in lists of three or more:

> The Vachanamrut, the Shikshapatri, and the Swamini Vato are foundational texts.

Not:

> The Vachanamrut, the Shikshapatri and the Swamini Vato are foundational texts.

The serial comma is not a comma before every *and*. Two items joined by *and* take no comma: *the Vachanamrut and the Shikshapatri*. See [3.10.7 Commas](#3107-commas).

## 3.10.4 Ellipses
!!! rule ""

    A genuine ellipsis is a single character (<kbd>U+2026</kbd>: …), not three full stops with spaces. When indicating omitted text within a quotation, use a single ellipsis with a space on each side: *the discourse … turned to the nature of bhakti.*

## 3.10.5 Spacing
!!! rule ""

    - **One space** after a period, comma, colon, semicolon – never two.
    - **No space** before a footnote superscript: *…the discourse.¹*
    - **One space on each side** of an en dash used for a parenthetical break: *…the discourse – and the silence that followed.* The space before the dash is non-breaking ([3.10.2.3](#31023-non-breaking-space-before-a-dash)). En dashes used for ranges or complex compounds remain unspaced – see [3.10.2](#3102-dashes).
    - **Keep deliberate non-breaking spaces** set to control a line break, and the non-breaking space after *V.S.* ([3.12.1](abbreviations.md#3121-periods-truncations-vs-contractions)).

## 3.10.6 Commas with *such as* and *like*

### 3.10.6.1 Restrictive vs. Nonrestrictive
Whether to use a comma before *such as* (or *like*) depends on whether the examples that follow are essential to the meaning of the sentence.

**Nonrestrictive – use commas.** The examples illustrate a general statement; removing them leaves the sentence still true.

> Citrus fruits, **such as** oranges and grapefruits, are high in vitamin C.
> *(Without the examples: 'Citrus fruits are high in vitamin C.' Still true.)*

> Some sea creatures, **such as** hermit crabs, shed their shells.

**Restrictive – no commas.** The examples narrow the statement and are essential to its meaning; removing them changes or distorts the truth.

> Trees **such as** oaks and elms don't grow at this altitude.
> *(Without the examples: 'Trees don't grow at this altitude.' Now incorrectly absolute – the original sentence was specific to those species.)*

> Foods **such as** pizza and ice cream aren't very good for you.

The same logic applies to *like* used to introduce examples, and to relative clauses and other asides – see [3.10.7.4 Defining and Non-Defining Clauses](#31074-defining-and-non-defining-clauses).

### 3.10.6.2 *such as* vs. *like*
The two phrases are not interchangeable in formal writing.

- ***such as*** – introduces specific examples that **belong to** the category being described.
- ***like*** – introduces things that are **similar to** the category but not necessarily included in it.

> I want to live in a big city, **like** Boston or Chicago.
> *(meaning: a city resembling Boston or Chicago – not necessarily one of those two.)*

> I want to live in a big city, **such as** Boston or Chicago.
> *(meaning: a city, possibly Boston or Chicago themselves.)*

In formal SAP writing – including translations and devotional prose – prefer ***such as*** when listing actual examples drawn from the category. Use *like* only when comparison rather than inclusion is intended.

**Before a clause, use *as*, *just as*, or *as if* – not *like*.** *Like* stands before a noun or pronoun.

- ✅ He served **as** his guru had taught him. / ❌ He served **like** his guru had taught him.
- ✅ It looked **as if** it would rain. / ❌ It looked **like** it would rain.
- ✅ He served **like** a true volunteer. *(like + noun)*

### 3.10.6.3 No Colon After *such as*
!!! rule ""

    Don't follow *such as* with a colon – the phrase itself signals that examples are coming:

- ❌ Several rituals are common, **such as: puja, arti, and havan.**
- ✅ Several rituals are common, **such as puja, arti, and havan.**

A colon is appropriate after a complete clause that doesn't already include *such as*: *Several rituals are common: puja, arti, and havan.*

### 3.10.6.4 How Many Examples
!!! rule ""

    *such as* is best used to introduce **one to three** examples (occasionally four if all are single words). For longer lists, recast as a vertical list (see [3.13 Vertical Lists](lists.md)) or as an "X include the following: …" sentence.

### 3.10.6.5 Not *such as* … *and others*
!!! rule ""

    Use either *such as X, Y, and Z* or *X, Y, and others* – not both. *Such as* already signals that the list is not complete, so *and others* or *etc.* adds nothing.

- ✅ Several rituals are common, **such as** puja, arti, and havan.
- ✅ Puja, arti, havan, **and others** are common.
- ❌ Several rituals are common, **such as** puja, arti, havan, **and others**. / ❌ … **such as** puja, arti, havan, **etc.**

## 3.10.7 Commas
The serial comma is at [3.10.3](#3103-series-and-the-oxford-comma); commas with *such as* at [3.10.6](#3106-commas-with-such-as-and-like); commas with *i.e.*, *e.g.*, and *etc.* at [3.12.7](abbreviations.md#3127-commas-with-ie-eg-and-etc).

### 3.10.7.1 Core Rules
- **No comma between a subject and its verb**, however long the subject. A pair of commas around an inserted phrase is fine.
    - ❌ The devotees who had travelled overnight from Surat, reached the mandir at dawn.
    - ✅ The devotees who had travelled overnight from Surat reached the mandir at dawn.
    - ✅ The devotees, tired from the journey, reached the mandir at dawn.
- **No comma between two verbs that share one subject**, unless it is needed for clarity. **A comma between two clauses with different subjects** joined by *and*, *but*, *or*, or *so*.
    - ✅ She finished the translation and sent it to the editor.
    - ✅ She finished the translation, and the editor checked it the next day.
- **No comma splice.** Two complete sentences are not joined by a comma alone. Use a full stop, a semicolon, or a conjunction.
    - ❌ The assembly began at seven, the hall was already full.
    - ✅ The assembly began at seven; the hall was already full.
- **Adjectives in a row.** A comma separates adjectives only if *and* could stand between them.
    - ✅ a long, difficult journey *(long and difficult)*
    - ✅ a thick cotton cloth; an old stone mandir *(no comma – not "thick and cotton")*
- **No comma before a dash**, and none in place of one.
- **No comma between *so* and *that*** (or in *it was only when … that*). A phrase inserted after *that* takes a comma on each side.
    - ✅ The hall was so crowded that people stood outside.
    - ✅ It rained so heavily that, by evening, the roads were closed.

### 3.10.7.2 After an Opening Word, Phrase, or Clause
!!! rule ""

    Put a comma after an opening phrase or clause:

- After the assembly ended, the volunteers cleared the hall.
- If the train is late, then the programme will start at noon.

Two exceptions and one fixed rule:

- **Short *Then*** (meaning 'next') takes no comma: *Then the volunteers locked the hall.* Keep a pair of commas if an aside follows it: *Then, after a short prayer, the volunteers locked the hall.*
- **Opening *But*** takes no comma: *But the rain did not stop.* Again, a true aside after it takes a pair: *But, as the elders had predicted, the rain did not stop.*
- **Opening *Thereupon*, *Thereafter*, and *Thus*** always take a comma: *Thereafter, the festival was held every year.* *Thus, the work was finished on time.* The one exception is a short lead-in to a displayed verse or quotation: *Thus the verse:*

### 3.10.7.3 Words of Address and Asides
!!! rule ""

    Set off a word of address with commas, including after *Yes* or *No* and before a closing *please*:

- Yes, Swami, the books are ready.
- Could you sign here, please?

Set off asides such as *of course*, *however*, and *in fact* with a comma on each side (or one comma at the start or end of a sentence):

- The volunteers, of course, stayed late.
- The volunteers stayed late, however.

### 3.10.7.4 Defining and Non-Defining Clauses
- **A defining clause** identifies which one is meant. It takes **no commas**.
    - The volunteers who arrived early set up the stage. *(only those who arrived early)*
- **A non-defining clause** adds information about something already identified. It takes **a pair of commas** (or one comma before the full stop).
    - The volunteers, who arrived early, set up the stage. *(all the volunteers, and they all arrived early)*
- **An inserted phrase needs its comma on both sides.**
    - ❌ The mandir, built in 1970 is the oldest in the city.
    - ✅ The mandir, built in 1970, is the oldest in the city.

**which / that.** A non-defining clause takes *which*, never *that*: *The book, which he edited, sold well.* A defining clause may take *that* or *which* in British-ruled books: *The book that he edited* / *The book which he edited*. The strict split (*that* for defining, *which* for non-defining) applies to American-ruled books – see [3.19 American-Ruled Books](american-english.md).

The same comma logic applies to *such as* – see [3.10.6.1](#31061-restrictive-vs-nonrestrictive).

### 3.10.7.5 *That Is*
!!! rule ""

    Spelled-out *that is* before an explanation takes a comma **before and after**:

- The book has three parts, **that is,** the text, the translation, and the notes.

The abbreviation *i.e.* takes a comma before it but **none after** – see [3.12.7](abbreviations.md#3127-commas-with-ie-eg-and-etc). The two forms differ on purpose; this is not an inconsistency.

## 3.10.8 Semicolons
A semicolon does two jobs in running prose:

!!! rule ""

    - **It joins two complete clauses** that are closely related: *The assembly began at seven; the hall was already full.*
    - **It separates items in a series that already contain commas:** *The delegates came from Surat, Gujarat; Pune, Maharashtra; and Leicester, England.*

It does not separate simple items (use commas), follow a fragment, or introduce an explanation or list (use a colon).

- ❌ Three rituals are common; puja, arti, and havan.
- ✅ Three rituals are common: puja, arti, and havan.

For semicolons in vertical lists, see [3.13 Vertical Lists](lists.md).

## 3.10.9 Colons
!!! rule ""

    A colon follows a **complete clause** and introduces:

- **an explanation or expansion:** *The decision was simple: the festival would go ahead.*
- **a list:** *Three rituals are common: puja, arti, and havan.*
- **a quotation or speech:** *The guide added one more instruction: “Please keep to the left.”* (See [3.10.1.2](#31012-introducing-and-interrupting-speech).)

Don't put a colon between a verb or preposition and what follows it:

- ❌ The festival includes: puja, arti, and havan.
- ✅ The festival includes puja, arti, and havan.

See also [3.10.6.3 No Colon after *such as*](#31063-no-colon-after-such-as).

## 3.10.10 Hyphens
- **A compound modifier before its noun is hyphenated; after the noun, it is open.**
    - ✅ a well-known scholar / ✅ the scholar was well known
    - ✅ a high-altitude valley / ✅ the valley lies at high altitude
- **Never hyphenate after an *-ly* adverb.**
    - ✅ a newly built mandir / ❌ a newly-built mandir
    - ✅ a carefully edited text / ❌ a carefully-edited text
- **Adjectival ages are hyphenated throughout**; the noun form is open.
    - ✅ a 16-year-old student / ✅ the student is 16 years old
    - ✅ a 16-year-old / ❌ a 16 year old

Whether the age is written in numerals or words follows [3.8 Numbers](numbers.md). For other number compounds (*a three-day conference*, *a 5-pound bag*), see [3.8.5 Compound Modifiers and Unit Spacing](numbers.md#385-compound-modifiers-and-unit-spacing). For the spelling of closed, hyphenated, and open compounds, follow the dictionary.

## 3.10.11 Parentheses and Square Brackets
**Parentheses** hold an aside that the sentence can do without: *The mandir (completed in 1970) stands on the riverbank.* If a whole sentence stands in parentheses, its full stop goes inside; otherwise it goes outside.

**Square brackets** mark anything the writer, editor, or translator **inserts into a quotation** – a supplied word, a name, or a short gloss. Never use parentheses for this; they would read as part of the original.

- “He [Shastriji Maharaj] laid the foundation stone himself.”
- “The work was finished that year [1907].”

Use an ellipsis, not brackets, to show words left out ([3.10.4](#3104-ellipses)). Quoted matter itself is left as written; for checking quotations against the source, see [3.15.1 When to Cite](citations.md#3151-when-to-cite).

## 3.10.12 Question Marks and Exclamation Marks
!!! rule ""

    - **A direct question** ends with a question mark: *“Is the hall ready?” she asked.*
    - **A reported (indirect) question** ends with a full stop: *She asked whether the hall was ready.*
    - **A request or statement that contains an indirect question** also ends with a full stop: *Please explain how the date was calculated.*
    - **Exclamation marks:** use sparingly, mostly in speech. Never more than one, and never combined with a question mark (`?!`).

## 3.10.13 Ampersands and Slashes
!!! rule ""

    - **Ampersand (&):** spell out *and* in prose. Keep *&* only where it is part of an official name.
    - **Slash (/):** avoid in running prose. Recast *and/or* and *he/she*: *the volunteer or the coordinator, or both*; *each volunteer brought their own book*. Slashes are fine in tables, URLs, and fractions.

## 3.10.14 See Also
- [3.9 Quotation Marks](quotation-marks.md) – glosses, translations, and mottoes.
- [3.11 Footnotes](footnotes.md) – placing the footnote number next to punctuation.
- [3.12 Abbreviations & Acronyms](abbreviations.md) – periods in *Mr* / *Dr* / *V.S.*; commas with *i.e.* / *e.g.* / *etc.*
- [3.13 Vertical Lists](lists.md) – bullets, numbering, parallel construction.
- [3.14 Apostrophes & Possessives](apostrophes.md) – possessives, plurals of letters, the apostrophe in years.
- [3.16 Departures from CMS](departures-from-cms.md) – where SAP punctuation differs from CMS.
- [3.17 Grammar & Usage](grammar-usage.md) – sentence-level grammar beyond punctuation.
- [3.19 American-Ruled Books](american-english.md) – punctuation in books that follow American usage.
