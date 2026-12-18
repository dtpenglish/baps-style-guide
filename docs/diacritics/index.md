# 5.1 Diacritics & Transliteration

*Last reviewed by the SAP DTP team: 13 December 2026.*

How we render Gujarati, Sanskrit, and Hindi terms in Roman script across BAPS publications.

!!! warning "Two policies – read this first"
    Two policies are documented on this site, and they apply in **different scopes**.

    1. **[SAP Diacritics Policy](sap-policy.md)** – the rule for **prose**: no diacritics in headings, body text, captions, footnotes, or names, in any general-reader publication. **Diacritics are not preferred in prose text.** One named exception: *Brahmā*, the deity of creation, keeps its macron to distinguish it from *Brahma* (Aksharbrahma) – see [5.2.3](sap-policy.md#523-the-one-exception-in-prose).
    2. **[Macron-Only Convention](macron-convention.md)** – the BAPS in-house diacritic system, used **mainly for transliterations of bhajans and Sanskrit verses** (*shlokas*, *padas*, scripture-verse content).

    The two are complementary, not in conflict: the SAP rule covers prose; the macron-only convention covers verse transliterations, and appears in prose only in named cases ([5.1.2](#512-macron-only-spelling-in-prose)). Apart from *Brahmā*, names never carry diacritics in either context.

## Quick Decision

| Context | Form | Source |
|---|---|---|
| *Brahmā*, the deity of creation, in prose and headings | Macron kept – distinguishes it from *Brahma* (Aksharbrahma) | SAP Policy §5.2.3 |
| Heading, chapter title | No diacritics (except *Brahmā*) | SAP Policy |
| Body text in a general-reader publication | No diacritics (except *Brahmā*); macron-only forms only in named cases ([5.1.2](#512-macron-only-spelling-in-prose)) | SAP Policy |
| Photo caption, footnote, legend | No diacritics (except *Brahmā*) | SAP Policy |
| Personal name, place name, title of a work | No diacritics, even in verses (only exception: *Brahmā*) | SAP Policy §5.2.2 |
| Bhajan / *shloka* / *pada* / scripture-verse transliteration | Macron-only (BAPS in-house default); other systems by project decision | Macron-Only Convention |
| Editorial reference on this site (when discussing a term) | Long *a* marked **ā** – when illustrating the form | Macron-Only Convention |

??? abstract "Show as a flowchart"

    ```mermaid
    flowchart TD
        A[Where is the term appearing?] --> X{Brahmā – the deity<br/>of creation?}
        X -->|Yes| Y[Keep the macron: Brahmā<br/>SAP Policy §5.2.3]
        X -->|No| B{Personal name,<br/>place name, or<br/>title of a work?}
        B -->|Yes| C[No diacritics<br/>SAP Policy §5.2.2]
        B -->|No| D{Prose context?<br/>heading, body, caption,<br/>footnote, legend}
        D -->|Yes| E[No diacritics<br/>SAP Policy]
        D -->|No| F{Bhajan, shloka, pada,<br/>or scripture verse?}
        F -->|Yes| G[Macron-only<br/>long a → ā]
        F -->|No| H[Editorial reference?<br/>illustrating a term<br/>→ Macron-only]
    ```

The detail lives on the two policy pages.

## 5.1.1 Pages in This Section
- [SAP Diacritics Policy](sap-policy.md) – no diacritics in prose (one exception: *Brahmā*); diacritics permitted in verse transliterations
- [Macron-Only Convention](macron-convention.md) – long *a* marked with a macron (**ā**) in transliterations of bhajans and Sanskrit verses
- [Glossary Reference](glossary-reference.md) – AksharKosh, the BAPS glossary, and how to use it
- [Spelling Variants](spelling-variants.md) – accepted plain-Roman spellings and the variants to avoid
- [Indic Loanwords in the OED](indic-loanwords.md) – Indian-origin words that are in the OED, and SAP's treatment of them

## 5.1.2 Macron-Only Spelling in Prose
The SAP rule for prose is ‘no diacritics’, with the single *Brahmā* exception. The macron-only convention is the in-house rule for transliterations of bhajans and Sanskrit verses.

!!! rule ""

    In prose for the general reader, macron-only spellings are **generally not used**. They are allowed in named cases – a passage that discusses a word's spelling or sound, for example – and in other contexts where the editor judges them necessary. See [5.2.1](sap-policy.md#521-the-rule).
