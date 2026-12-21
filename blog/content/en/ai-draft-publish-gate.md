---
title: "What Does a Publishing Gate Catch in an AI-Written Official Draft?"
slug: ai-draft-publish-gate
lang: en
date: 2026-12-21
category: publicax
summary: "An 819-character official draft seeded with AI phrasing and spelling errors produced 16 blocking S1 findings, 13 S2 and 5 S3 in the kofiu-harness publish gate. After 15 auto-fixes, three S1 findings remained: an unmatched bracket, a double passive and a missing space after a period. I ran the 89 proofreading rules, 12 AI-style rules, D01-D10 form checks and L01-L10 PDF layout checks on December 21."
dek: "In regulated and on-prem environments an AI draft fails in wording, form and layout. kofiu-harness doc_publish_gate.py v1.0.0 checks the manuscript, the rendered copy and the printed PDF, and records what the machine fixes and what a person still has to decide."
tags: ["Public documents", "AI writing style", "Publishing gate", "kofiu-harness", "Layout"]
og: /blog/og/ai-draft-gate-en.png
pair: /blog/posts/ai-draft-publish-gate.html
brief:
  question: "What does a deterministic publishing gate catch in an AI-written public or financial document draft?"
  answer: "The 101-rule gate failed an 819-character draft at S1 16, S2 13, S3 5 and still had 3 S1 after 15 auto-fixes. Ten AI-style hits stay on the human list. A 5-page STR draft PDF passed L01 to L10."
  audience:
    - "Officials designing AI draft review steps in public agencies"
    - "Developers running internal report and memo generation pipelines"
    - "Technical reviewers weighing deterministic document gates"
  layers:
    - "L1 — Proofreading and AI style"
    - "L2 — Encoding and form checks"
    - "L3 — PDF layout and pipeline"
hook: "I put an 819-character AI-style official draft through the kofiu-harness publish gate and got 16 blocking S1 findings. The gate runs 89 proofreading rules and 12 AI-style rules on the manuscript, D01 to D10 form checks on the rendered copy, and L01 to L10 layout checks on the printed PDF."
linkedin_problem: "Regulated and on-prem teams now receive AI drafts daily. A model asked to 'polish' the text returns a different verdict each time. kofiu-harness separates generation from judgment and lets a deterministic rule gate decide."
linkedin_points:
  - "Manuscript: 101 rules (89 proofreading, 12 AI style), 44 auto-fixes and 13 protected spans for masking tokens, statute citations, dates, acronyms and URLs. Severity is S1 50, S2 37, S3 14; the AI-style rules are S2 7 and S3 5, never S1."
  - "Bad draft: 819 characters produced S1 16, S2 13, S3 5 across 34 findings. After auto-fixes, S1 fell to 3 (unmatched bracket, double passive, missing space after a period) and 10 AI-style hits stayed as a human rewrite list."
  - "Rendered and printed: a broken .doc sample failed D01 (no BOM), D05 (leftover markup) and D07 (no approval line); the 5-page STR draft PDF passed L01-L10 (A4 210.2 x 297.3 mm, narrowest margin 15.1 mm, 1 embedded font, page numbers 5/5, 0 empty pages)."
linkedin_lesson: "A deterministic gate is cheap to run offline and gives the same verdict twice. Use it to cite rule IDs and line numbers, then leave meaning, facts and AI-style rewrites to a person with the list in hand."
hashtags: ["#PublicSectorAI", "#DocumentQA", "#DeterministicGates", "#AIWriting", "#KoFIU"]
---

I fed an 819-character AI-style official draft to the publish gate in kofiu-harness and got 16 blocking S1 findings. The gate checks the manuscript with 89 proofreading rules and 12 AI-style rules, the rendered copy with D01 to D10 form checks, and the printed PDF with L01 to L10 layout checks; I ran all three stages on December 21.

In a regulated agency or an air-gapped network, an AI draft is now routine input. The open question is who checks that draft against a fixed standard. Asking a model to rewrite the text gives a different answer each time, so kofiu-harness splits generation from judgment and gives judgment to deterministic rules.

## An official draft breaks three times: manuscript, rendered copy, printed page

A book publisher proofs the manuscript, checks the typeset proof, and inspects the printed copy. Official documents break at different layers. In the manuscript, spelling, spacing, loanword spelling and AI writing style fail. In the rendered copy, the UTF-8 BOM, leftover markdown, the approval line, the document number, A4 and margin declarations fail. In the printed PDF, page size, embedded fonts, page numbers, blank pages and text outside the page fail.

`scripts/doc_publish_gate.py` v1.0.0 handles all three layers. It came out of the book production gate `bookk-production-gate` and moved to public and financial security documents, a field-to-product path from publishing production into an agency document pipeline. It calls no external API and needs no model: the same input returns the same verdict on a local Python install. That matters in regulated and on-prem networks, and every finding carries a rule ID and a line number.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="Diagram: the three stages of the kofiu-harness publish gate. The md manuscript stage runs 89 proofreading rules and 12 AI-style rules, 44 auto-fixes, 13 protected spans and P15-P17 table, bracket and spacing checks. The html and doc rendered stage runs D01-D10 encoding and form checks. The pdf stage runs L01-L10 layout checks. The bottom bar lists docs 17 files 66,805 characters S1 0, templates 4 files 2,579 characters S1 0, a 5-page STR draft passing L01-L10, 58 gate checks and 527 total checks.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Manuscript, rendered copy, printed copy: three passes with one standard</text>

  <rect x="26" y="56" width="268" height="238" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <text x="44" y="84" font-size="14" font-weight="700" fill="#0f172a">1. Manuscript (md)</text>
  <text x="44" y="118" font-size="28" font-weight="700" fill="#b45309">101 rules</text>
  <text x="44" y="142" font-size="11" fill="#475569">Proofreading 89 + AI style 12</text>
  <text x="44" y="166" font-size="10.5" fill="#64748b">S1 50 · S2 37 · S3 14</text>
  <text x="44" y="188" font-size="10.5" fill="#64748b">44 auto-fixes · 13 protected spans</text>
  <text x="44" y="212" font-size="10.5" fill="#475569">E 11 · M 27 · S 16 · P 14</text>
  <text x="44" y="230" font-size="10.5" fill="#475569">T 13 · R 6 · Q 2 · A 12</text>
  <text x="44" y="248" font-size="10.5" fill="#64748b">P15-P17 tables, brackets, spaces</text>
  <text x="44" y="274" font-size="10.5" fill="#64748b">fixed replacements and quotes only</text>

  <rect x="316" y="56" width="268" height="238" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="334" y="84" font-size="14" font-weight="700" fill="#0f172a">2. Rendered (html, doc)</text>
  <text x="334" y="118" font-size="28" font-weight="700" fill="#0f172a">D01-D10</text>
  <text x="334" y="142" font-size="11" fill="#475569">Encoding and document form</text>
  <text x="334" y="166" font-size="10.5" fill="#64748b">BOM · UTF-8 · U+FFFD · NFD</text>
  <text x="334" y="186" font-size="10.5" fill="#64748b">Leftover markup · document title</text>
  <text x="334" y="206" font-size="10.5" fill="#64748b">Approval line · doc number · date</text>
  <text x="334" y="226" font-size="10.5" fill="#64748b">A4 declaration · print margins</text>
  <text x="334" y="254" font-size="10.5" fill="#475569">md mode skips D01, D05, D09, D10</text>
  <text x="334" y="272" font-size="10.5" fill="#475569">and rechecks them on the render</text>

  <rect x="606" y="56" width="268" height="238" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="624" y="84" font-size="14" font-weight="700" fill="#0f172a">3. Printed (pdf)</text>
  <text x="624" y="118" font-size="28" font-weight="700" fill="#0f172a">L01-L10</text>
  <text x="624" y="142" font-size="11" fill="#475569">Layout measured page by page</text>
  <text x="624" y="166" font-size="10.5" fill="#64748b">Pages · A4 ±2 mm · body margins</text>
  <text x="624" y="186" font-size="10.5" fill="#64748b">Embedded fonts · minimum 7 pt</text>
  <text x="624" y="206" font-size="10.5" fill="#64748b">Page numbers 80% · blank pages 10%</text>
  <text x="624" y="226" font-size="10.5" fill="#64748b">Images 300 dpi · text off page</text>
  <text x="624" y="246" font-size="10.5" fill="#64748b">Printed markup</text>
  <text x="624" y="274" font-size="10.5" fill="#475569">Measured on the PDF with PyMuPDF</text>

  <rect x="26" y="314" width="848" height="82" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="342" font-size="12.5" fill="#c9d5e1">Today: docs 17 files 66,805 chars S1 0 · templates 4 files 2,579 chars S1 0</text>
  <text x="44" y="364" font-size="11.5" fill="#c9d5e1">5-page STR draft PDF passes L01-L10 · 58 gate checks · 527 checks in the full suite</text>
  <text x="44" y="384" font-size="10.5" fill="#7d8da3">Measured 2026-12-21 KST on kofiu-harness commit 2fd3109</text>
</svg>
<figcaption>Figure 1. The manuscript stage checks proofreading and AI style, the rendered copy checks encoding and form, and the printed PDF checks layout.</figcaption>
</figure>

## The 101 rules: what they check and what they leave alone

Running `doc_publish_gate.py rules` prints 101 rules (89 proofreading, 12 AI style), 44 auto-fixes and 13 protected spans. Severity splits into S1 50, S2 37 and S3 14. The 89 proofreading rules are S1 50, S2 30 and S3 9; the 12 AI-style rules are S2 7 and S3 5. None of the AI-style rules is S1. A draft earns a FAIL verdict from the proofreading S1 rules and from form or layout failures. AI-style hits collect as S2 and S3 on the review list, and a person rewrites the sentence.

| Group | Rules | What it checks | Example |
|---|---:|---|---|
| E loanword spelling | 11 | Standard spelling and one form per document | A common loanword misspelling corrected to the standard form |
| M spelling | 27 | Frequent endings and words | A wrong spelling corrected to the standard form |
| S spacing | 16 | Dependent nouns and auxiliary verbs | A noun and a particle separated according to the standard |
| P punctuation | 14 | Periods, quotes, middle dots, stray tags | Double period to ellipsis, space before punctuation, unmatched bracket |
| T passive and translationese | 13 | Double passive and literal translations | Double passive reduced to one, literal connectors rewritten |
| R redundancy | 6 | Duplicated words | Redundant hedge removed |
| Q quote style | 2 | Straight quotes | Straight double quotes to typographic quotes |
| A AI style | 12 | Clichés, inflation, address, spoken endings | Cliché openings, inflated adjectives, spoken endings in an official memo |
| Total | 101 | Proofreading 89 + AI style 12 | S1 50 · S2 37 · S3 14 |

The 13 protected spans are masked to the same length before any rule runs and are never edited. They cover masking tokens for names and accounts, masked names and account numbers, pseudonym codes, statute citations, dates and times, acronyms such as STR and KoFIU, intentional spelling examples, URLs and code paths. A 306-character document built only from protected forms passed with S1 0, S2 0 and S3 0.

## An 819-character draft with deliberate AI tone produced 16 S1 findings

The test draft carries phrasings seen in AI-written memos: cliché openings, inflated adjectives, an address to the reader, spoken endings, mixed loanword spellings, spacing errors, a double passive, a straight quote and a double period. It also carries masking tokens, statute citations, dates, acronyms and URLs so the protected spans get tested too.

The gate returned FAIL: S1 16, S2 13 and S3 5 in 819 characters. By group the 34 findings were AI style 10, spelling 5, punctuation 4, loanwords 4, spacing 4, passive and translationese 3, redundancy 3 and quote style 1. None of the protected forms, including the masked name, masked account, statute citation, date, acronym, pseudonym code and intentional spelling example, produced a finding.

| Group in the draft | Findings | S1 | S2 | S3 |
|---|---:|---:|---:|---:|
| AI style (A) | 10 | 0 | 5 | 5 |
| Spelling (M) | 5 | 5 | 0 | 0 |
| Punctuation (P) | 4 | 3 | 1 | 0 |
| Loanwords (E) | 4 | 4 | 0 | 0 |
| Spacing (S) | 4 | 3 | 1 | 0 |
| Passive and translationese (T) | 3 | 1 | 2 | 0 |
| Redundancy (R) | 3 | 0 | 3 | 0 |
| Quote style (Q) | 1 | 0 | 1 | 0 |
| Total | 34 | 16 | 13 | 5 |

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: the path of the 819-character draft. The draft is S1 16, S2 13 and S3 5, a FAIL. Auto-fix resolves 15 findings and leaves 815 characters with S1 3, S2 11 and S3 5. A person must fix an unmatched bracket (P17), a double passive (T02) and a missing space after a period (P12), and rewrite 10 AI-style hits. A bottom bar notes that 13 protected spans are never judged and a 306-character protected sample passes with S1 0.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">An 819-character draft: S1 16, 15 auto-fixes, three left for a person</text>

  <rect x="26" y="56" width="250" height="220" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
  <text x="44" y="84" font-size="13" font-weight="700" fill="#0f172a">1. Draft 819 chars (md)</text>
  <text x="44" y="120" font-size="30" font-weight="700" fill="#dc2626">34 findings</text>
  <text x="44" y="144" font-size="11" fill="#475569">S1 16 · S2 13 · S3 5</text>
  <text x="44" y="170" font-size="10.5" fill="#64748b">AI style 10 (S2 5 · S3 5)</text>
  <text x="44" y="190" font-size="10.5" fill="#64748b">Spelling 5 · loanwords 4</text>
  <text x="44" y="210" font-size="10.5" fill="#64748b">Spacing 4 · punctuation 4</text>
  <text x="44" y="230" font-size="10.5" fill="#64748b">Passive 3 · redundancy 3 · quotes 1</text>
  <text x="44" y="256" font-size="10.5" fill="#475569">Verdict FAIL</text>

  <text x="288" y="170" font-size="22" font-weight="700" fill="#94a3b8">→</text>
  <text x="286" y="190" font-size="10" fill="#64748b">fix</text>

  <rect x="316" y="56" width="250" height="220" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
  <text x="334" y="84" font-size="13" font-weight="700" fill="#0f172a">2. Auto-fix 15 findings</text>
  <text x="334" y="120" font-size="30" font-weight="700" fill="#16a34a">815 chars</text>
  <text x="334" y="144" font-size="11" fill="#475569">S1 16 to 3 · S2 13 to 11</text>
  <text x="334" y="170" font-size="10.5" fill="#64748b">Spelling, loanwords, spacing fixed</text>
  <text x="334" y="190" font-size="10.5" fill="#64748b">Double period to ellipsis</text>
  <text x="334" y="210" font-size="10.5" fill="#64748b">Straight quotes to typographic quotes</text>
  <text x="334" y="236" font-size="10.5" fill="#64748b">Fixed replacements and quotes only</text>
  <text x="334" y="256" font-size="10.5" fill="#475569">Verdict FAIL</text>

  <text x="578" y="170" font-size="22" font-weight="700" fill="#94a3b8">→</text>
  <text x="576" y="190" font-size="10" fill="#64748b">human</text>

  <rect x="606" y="56" width="268" height="220" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <text x="624" y="84" font-size="13" font-weight="700" fill="#0f172a">3. Left for a person</text>
  <text x="624" y="120" font-size="30" font-weight="700" fill="#b45309">3 S1</text>
  <text x="624" y="144" font-size="11" fill="#475569">Plus a review list</text>
  <text x="624" y="170" font-size="10.5" fill="#64748b">P17 unmatched bracket</text>
  <text x="624" y="190" font-size="10.5" fill="#64748b">T02 double passive</text>
  <text x="624" y="210" font-size="10.5" fill="#64748b">P12 missing space after period</text>
  <text x="624" y="236" font-size="10.5" fill="#64748b">10 AI-style hits need rewriting</text>
  <text x="624" y="256" font-size="10.5" fill="#64748b">11 S2 items on the review list</text>

  <rect x="26" y="296" width="848" height="84" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="324" font-size="12" fill="#c9d5e1">13 protected spans are never judged: masking tokens, masked names and accounts, pseudonym codes, statute citations, dates, acronyms, URLs</text>
  <text x="44" y="348" font-size="11.5" fill="#c9d5e1">A 306-character protected-only document passes with S1 0, S2 0, S3 0 (2026-12-21)</text>
  <text x="44" y="368" font-size="10.5" fill="#7d8da3">Gate: kofiu-harness doc_publish_gate v1.0.0 · md mode</text>
</svg>
<figcaption>Figure 2. How the draft divides between auto-fix and a person. The three remaining S1 findings need a human to read the sentence.</figcaption>
</figure>

<figure>
<img src="../../assets/2026-12-21/kofiu-gate-bad-en-1221.png" alt="Terminal capture: the 819-character AI-style draft run through the publish gate. Verdict FAIL, md, S1 16 S2 13 S3 5. Warnings D07 for a missing approval line and D08 for a missing doc number. S1 lines show P17 unmatched bracket, E01 to E06 loanword spellings, M01 M02 M05 M16 M20 spelling and ending fixes, P03 space before punctuation, P12 missing space after a period, S04 S10 S14 spacing, and T02 double passive. S2 and S3 lines show A01 A03 A04 A10 AI-style hits and more." width="820" height="612" loading="lazy" decoding="async">
<figcaption>Figure 3. The actual gate output on the draft. Of the 16 S1 findings, 13 are spelling, loanwords, spacing, punctuation and passive voice; the 10 AI-style hits are S2 and S3.</figcaption>
</figure>

## Auto-fix repaired 15 findings and left 3 for a human

The `fix` command applies only safe fixed replacements to a copy of the draft. On the same draft it repaired 15 findings, and the verdict stayed FAIL. S1 fell from 16 to 3 and S2 from 13 to 11. The loanword and spelling fixes, spacing fixes, the double period and the straight quotes were all corrected in one pass.

The three remaining S1 findings resist mechanical replacement. An unmatched `(` needs a reader to decide where the sentence closes. The double passive must be judged against the sentence around it. A period glued to the next word (as in a clause running into the next sentence) marks a boundary a machine should not invent. The 10 AI-style findings are not auto-replaced either: turning an inflated adjective into a measured claim is a rewrite.

<figure>
<img src="../../assets/2026-12-21/kofiu-gate-fix-en-1221.png" alt="Terminal capture: publish gate auto-fix result. Auto-fixed 15 issues in one file. The recheck runs on 815 characters with S1 3, S2 11 and S3 5, still FAIL. The three S1 findings are P17 unmatched bracket, T02 double passive and P12 missing space after a period. Eleven S2 items, including 10 AI-style hits, stay on the list." width="820" height="258" loading="lazy" decoding="async">
<figcaption>Figure 4. The recheck after 15 auto-fixes. S1 dropped from 16 to 3, and the remaining three plus the AI-style list go to a person.</figcaption>
</figure>

## The rendered copy breaks on encoding and form

A manuscript that passes can still fail after rendering. A `.doc` written without a BOM, with markdown bold or heading marks left in, no approval line and no A4 or margin declaration fails form checks. A 255-character sample I built that way returned D01 FAIL for a missing UTF-8 BOM, D05 FAIL for two leftover markdown marks, D07 FAIL for a missing approval line, and warnings on D06 title, D08 document number and date, D09 A4 and D10 margins. One inflated adjective inside it was caught as S2.

In `.md` mode the same gate skips BOM, leftover markup, page size and margin checks as SKIP and looks again at the rendered copy. That is why `md_to_pdf.py` runs the gate three times in one execution: manuscript, rendered copy and printed PDF.

Rerunning the gate on the repository corpus today, `docs/*.md` returned 17 files, 66,805 characters and S1 0, S2 0, S3 0, all PASS. `templates/*.md` returned 4 files, 2,579 characters and S1 0, S2 0, S3 0. Draft-stage warnings remain: in 8 of the 17 docs, D07 approval line 7 times, D08 document number and date 6 times and D06 title twice, plus D07 and D08 warnings in 2 of the 4 templates. An S1 count of zero does not mean the document is finished.

<figure>
<img src="../../assets/2026-12-21/kofiu-gate-layout-en-1221.png" alt="Terminal capture, top half: form check of the broken .doc sample returns FAIL, doc, S1 0 S2 1 S3 0, with D01 no UTF-8 BOM FAIL, D05 leftover markup 2 FAIL, D06 no document title WARN, D07 no approval line FAIL, D08 missing doc number and date WARN, D09 no A4 declaration WARN and D10 no margin declaration WARN. Bottom half: layout check of the 5-page STR draft PDF passes L01 5 pages, L02 210.2 by 297.3 mm, L03 narrowest margin 15.1 mm, L04 1 font embedded, L05 7 pt or larger, L06 page numbers 5 of 5, L07 empty pages 0, L08 images 300 dpi or higher, L09 no text outside page bounds, L10 no printed markup." width="820" height="508" loading="lazy" decoding="async">
<figcaption>Figure 5. Top: a broken .doc sample fails form checks. Bottom: the 5-page STR draft PDF passes every layout check in the same gate.</figcaption>
</figure>

## The printed copy is measured page by page

Layout checks read the real PDF. `md_to_pdf.py` rendered the STR analysis draft into a 5-page, 57,140-byte, 5,626-character PDF, and the gate passed the printed copy with S1 0, S2 0, S3 0. The page measured 210.2 by 297.3 mm, inside A4 plus or minus 2 mm. Body margins were 17.5 mm top, 20.4 mm bottom, 15.1 mm left and 16.7 mm right, with the narrowest at 15.1 mm. One font family was fully embedded, the smallest text was 7 pt or larger, bottom page numbers appeared on 5 of 5 pages, and there were 0 empty pages. Images were 300 dpi or higher, with no text outside the page bounds and no printed markup. L01 through L10 all passed.

The gate itself is guarded by 58 checks in `tests/test_doc_publish_gate.py`, organized into eight sections: rule composition, proofreading detection, auto-fix, form, rendered-copy edits, PDF layout, browser gate wiring and automatic runs after generation. The script form of that test passed all 58 checks. The full kofiu-harness suite passed 46+41+37+32+121+46+26+47+17+14+58+42 = 527 checks. In the same run, analyzing 50,000 synthetic transactions produced 6,149 alerts in 3.12 seconds.

<figure>
<img src="../../assets/2026-12-21/kofiu-gate-docs-en-1221.png" alt="Terminal capture: kofiu-harness publish gate rule summary and repository check. 101 rules (proofreading 89, AI style 12), 44 auto-fixes, 13 protected spans, severity S1 50 S2 37 S3 14, proofreading 50 30 9 and AI style 0 7 5. docs 17 files 66,805 chars S1 0 S2 0 S3 0 PASS with WARN in 8 files (D07 7, D08 6, D06 2). templates 4 files 2,579 chars S1 0 PASS. Publish gate 58 checks passed, full suite 527 checks passed." width="820" height="321" loading="lazy" decoding="async">
<figcaption>Figure 6. Rule composition, the repository-wide check, and the actual output of 58 gate checks and 527 checks in the full suite.</figcaption>
</figure>

## Where the gate sits in the pipeline and in the browser

The gate is wired into the scripts that generate documents. `draft_str_report.py` runs safe fixes and adds the approval line and date right after building an STR draft, then writes a JSON report. `run_full_audit.py` checks the summary report, the STR draft and the HTML report, and writes `out/full_audit/publish_gate.json` plus a gate table on page 9 of the summary. `md_to_pdf.py` checks manuscript, rendered copy and printed copy in one run, and `verify_str_review.py` confirms that the `.doc` produced by the review-letter generator carries a passing gate line. Four `.doc` generators for plans, masked-data confirmations, completion certificates and STR opinions also run the gate and stamp a line and a badge at the end of the document.

On the browser side, `publish-gate.js` carries the same rules into the `.doc` generators that build files in the page. It checks proofreading and form just before saving, edits only text spans and leaves tags, attributes and style blocks untouched. Today the browser-gate test section was skipped because the lecture site source was not present, and the remaining 58 checks passed.

## What the deterministic gate refuses to decide

The gate does not fix meaning or facts. It looks at spelling and sentences, encoding and form, and layout. Whether a number is right and has a source belongs to a separate check (`dual-source-scan`, `fact-label`). It does not make design judgments either; margins, fonts and page numbers are the things a machine can measure. It does not draw diagrams and converts mermaid blocks into tables and link lists for print.

Auto-fix covers 44 fixed replacements and quote style only. S2 and S3 items that need context stay on a list for a person. The 12 AI-style rules are S2 and S3 for the same reason: an automatic rewrite can look similar while changing the meaning. What the gate offers is a rule ID and a line number for every place a reader should look again.

<aside class="callout" markdown="1">
<span class="callout__label">Sources and links</span>

- kofiu-harness public portal — https://kofiu.archives.ai.kr/harness/
- Rule document `docs/PUBLISH_GATE.md` in the private kofiu-harness repository, commit `2fd3109`
- Earlier post, December 18: "Seven Places Where 'Can I Put This in an AI?' Gets Answered" — https://changgi.archives.ai.kr/blog/en/posts/seven-tools-field-guide.html
- Earlier post, December 15: "What Separates Someone Who Uses AI From Someone You Can Hand a Verdict?" — https://changgi.archives.ai.kr/blog/en/posts/who-checks-the-green-check.html

The kofiu-harness repository is private. I also read the public portal and the first corpus pass recorded in the December 17 summary (docs 16 files S1 5, S2 58 to S1 0, S2 0; templates 4 files S1 0, S2 3 to S1 0, S2 0). Today's figures come from commands run on December 21, 2026 at commit `2fd3109`.
</aside>

*Figures in this piece were measured on December 21, 2026 KST by running kofiu-harness `doc_publish_gate.py` v1.0.0, `md_to_pdf.py` and `run_all_tests.py`. The draft sample and the `.doc` sample were created for this run in a scratch folder outside the repository.*
