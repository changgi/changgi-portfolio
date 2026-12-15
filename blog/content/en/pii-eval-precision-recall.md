---
title: "Mask 100% of Accounts and You Over-Redact 227 Business Numbers"
slug: pii-eval-precision-recall
lang: en
date: 2026-12-16
category: agents
summary: "What happens when a regulated DLP masker chases 100% recall blindly? On 300 synthetic financial documents (1,961 cells), structured IDs hit 100% recall while over-redacting 227 business and agency numbers, and leaving 65 unseen names and 73 separator-free account strings untouched."
dek: "False positives break analyst workflows; false negatives leak protected data. Putting both numbers on the same evaluation table makes the boundary of rule-based masking explicit."
tags: ["DLP", "Evals", "PrecisionRecall", "RegulatedAI", "OnPrem"]
og: /blog/og/pii-eval-en.png
pair: /blog/posts/pii-eval-precision-recall.html
brief:
  question: "Why does chasing 100% recall in PII redaction break real financial spreadsheets?"
  answer: "In a 300-document benchmark (1,961 cells), hitting 100% recall on formatted IDs triggered 227 false-positive redactions on business numbers, while 65 unseen names and 73 unformatted accounts stayed at 0%."
  audience:
    - "Engineers building pre-LLM DLP for regulated or VPC setups"
    - "Security leads setting eval thresholds for FP/FN trade-offs"
    - "Applied AI teams shipping local masking before inference"
  layers:
    - "L1 — Two failure modes"
    - "L2 — 300-doc eval table"
    - "L3 — Explicit 0% boundaries"
hook: "We chased 100% recall on a financial PII masker—and watched it erase 227 legitimate business registration numbers."
linkedin_problem: "Teams often measure DLP redaction by missed PII alone, then wonder why analysts bypass the tool when over-redaction strips away business IDs and agency phone numbers."
linkedin_points:
  - "Benchmarking 300 synthetic docs (1,961 cells) took 0.05s (6,420 docs/s), and 6 practice .xlsx files (52 rows) completed end-to-end in 1.39s."
  - "Formatted accounts, RRNs, and phone numbers reached 100.0% recall, yet dropped to 71.5%–79.5% precision because 227 non-PII numbers were over-redacted."
  - "Rather than hiding blind spots, our eval table isolates unseen memo-only names (65) and separator-free accounts (73) as explicit 0.0% rows for downstream review."
linkedin_lesson: "An eval suite earns trust by exposing both over-redaction and blind spots in the same table, not by averaging them away."
hashtags: ["#AIEvals", "#DataLossPrevention", "#RegulatedAI", "#PrivacyEngineering", "#LLMOps"]
---

The first question in any regulated AI deployment is always the same: "Does your redactor catch every piece of personal data?" Loosen the regex rules to answer yes, and a different complaint arrives the next morning: "Why did it replace our corporate tax IDs and agency hotline numbers with `[A01]`?"

Push recall all the way to the ceiling and false positives swallow the document. Tighten patterns to protect precision and false negatives slip through to the model. In `kofiu-harness`, `scripts/benchmark_pii.py` measures both failure modes on the same 300-document synthetic corpus so neither number hides behind the other.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">Benchmark scope</span>

All figures below were measured on December 16, 2026 under Python 3.12.16 (Linux x86_64, single process) by running `python3 scripts/benchmark_pii.py --practice practice`. The corpus consists of 300 labeled synthetic financial transaction documents (1,961 cells) plus 6 practice `.xlsx` files (52 rows). Synthetic benchmarks do not guarantee identical accuracy on live agency records.
</aside>

## Redaction fails from two directions at once

Most pre-LLM masking reviews count only leaks. A single resident registration number sent to an external endpoint is a compliance incident. Yet in daily analyst work, the opposite failure causes just as much damage: when business registration numbers, agency switchboards, and document issue IDs get wiped out alongside personal phone numbers, the spreadsheet loses its meaning. Analysts who cannot read the output eventually turn the masker off and paste raw rows into a prompt.

<svg viewBox="0 0 720 230" width="100%" role="img" aria-label="Precision and recall trade-off diagram for rule-based PII masking">
  <rect x="0" y="0" width="720" height="230" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="34" font-size="15" font-weight="700" fill="#0f172a">Two Failure Directions in Rule-Based DLP (PIIMasker)</text>
  <rect x="24" y="56" width="210" height="148" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="82" font-size="13" font-weight="700" fill="#1e293b">1. Input Corpus (300 docs)</text>
  <text x="40" y="108" font-size="12" fill="#334155">- 1,961 cells (synthetic)</text>
  <text x="40" y="130" font-size="12" fill="#334155">- Names, accounts, RRNs, phones</text>
  <text x="40" y="152" font-size="12" fill="#334155">- Non-PII tax and agency IDs</text>
  <text x="40" y="176" font-size="12" fill="#475569">Throughput: 0.05s (6,420 docs/s)</text>

  <line x1="234" y1="130" x2="274" y2="130" stroke="#475569" stroke-width="2"/>
  <polygon points="274,125 284,130 274,135" fill="#475569"/>

  <rect x="284" y="56" width="185" height="66" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="300" y="82" font-size="13" font-weight="700" fill="#991b1b">Over-Redaction (FP: 227)</text>
  <text x="300" y="104" font-size="12" fill="#7f1d1d">Tax IDs &amp; hotlines masked</text>

  <rect x="284" y="138" width="185" height="66" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="300" y="164" font-size="13" font-weight="700" fill="#92400e">Missed PII (FN: 138)</text>
  <text x="300" y="186" font-size="12" fill="#78350f">65 unseen names + 73 raw digits</text>

  <line x1="469" y1="89" x2="504" y2="89" stroke="#991b1b" stroke-width="1.5"/>
  <line x1="469" y1="171" x2="504" y2="171" stroke="#92400e" stroke-width="1.5"/>

  <rect x="504" y="56" width="192" height="148" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="520" y="82" font-size="13" font-weight="700" fill="#166534">Control Boundary</text>
  <text x="520" y="108" font-size="12" fill="#14532d">- Learn NAME_COLS headers first</text>
  <text x="520" y="130" font-size="12" fill="#14532d">- Exclude orgs and honorifics</text>
  <text x="520" y="152" font-size="12" fill="#14532d">- Zero raw bytes leave VPC</text>
  <text x="520" y="176" font-size="12" fill="#166534">- Publish 0.0% gaps openly</text>
</svg>

## Column headers and exclusion lists set the first filter

`PIIMasker` inside `scripts/mask_pii.py` does not start with blind regular expressions. It scans spreadsheet headers against column dictionaries (`NAME_COLS`, `ACCT_COLS`, `RRN_COLS`) to learn which columns hold customer names versus free-text memos. Once a name appears in a name column, the masker records it in a local lookup table so later occurrences inside memo text—even with attached particles—map to the same pseudonym token.

At the same time, corporate markers (`ORG_TOKENS`), job titles (`NONPERSON`), and honorific terms (`HONORIFIC_WORDS`) are filtered out before name learning runs. Without that exclusion layer, company names or polite forms in transaction memos pollute the name dictionary and cause cascading false positives.

<!--code:scripts/mask_pii.py-->
```python
ORG_TOKENS = ("(Inc)", "Corp", "Co.", "Ltd", "LLC", "Foundation", "Association")
NONPERSON = set(ORG_WORDS) | {
    "deposit", "withdrawal", "wire", "transfer", "salary", "bonus",
    "customer", "manager", "director", "officer", "clerk", "supervisor",
}
HONORIFIC_WORDS = {"Lord", "God", "Buddha"}
```

## Precision, recall, and over-redaction across 300 documents

Running `benchmark_pii.py` against the 300-document synthetic corpus (1,961 cells) completed in 0.05 seconds—0.2 milliseconds per document, or 6,420 documents per second. Running the full CLI pipeline (read, mask, and save) across the 6 practice `.xlsx` files (52 rows) finished in 1.39 seconds with exit code 0.

| Entity Category | Unique Values | Precision | Recall | F1 | Occurrence Recall |
|---|---:|---:|---:|---:|---:|
| Name (name column) | 30 | 100.0% | 100.0% | 100.0% | 100.0% (417 hits) |
| Name (memo, pre-learned) | 30 | 100.0% | 100.0% | 100.0% | 100.0% (219 hits) |
| Name (memo-only, unseen) | 65 | 0.0% | 0.0% | — | 0.0% (65 hits) |
| Name overall | 125 | 100.0% | 48.0% | 64.9% | 90.7% (701 hits) |
| Account (with delimiter) | 300 | 76.3% | 100.0% | 86.6% | 100.0% (300 hits) |
| Account (no delimiter) | 73 | 0.0% | 0.0% | — | 0.0% (73 hits) |
| Resident Reg. No. | 171 | 79.5% | 100.0% | 88.6% | 100.0% (171 hits) |
| Phone number | 226 | 71.5% | 100.0% | 83.4% | 100.0% (226 hits) |
| Email address | 223 | 100.0% | 100.0% | 100.0% | 100.0% (225 hits) |
| Card number | 96 | 100.0% | 100.0% | 100.0% | 100.0% (96 hits) |

Two numbers jump out from the table. Email addresses (223 values), card numbers (96 values), and name-column entries (30 values) hit 100.0% on both precision and recall. Meanwhile, delimited account numbers, resident registration numbers, and phone numbers achieved 100.0% recall at the cost of 76.3%, 79.5%, and 71.5% precision. The reason sits on the separate counter below the table: **227 non-PII strings were over-redacted** because corporate tax IDs, agency switchboards, and document issue numbers share the exact digit-and-hyphen geometry of personal identifiers.

## Why two 0.0% rows stay in the report

The evaluation table deliberately preserves two `0.0%` rows instead of collapsing them into an average. First, 65 person names appeared solely inside free-text memos without ever appearing in a name column or pre-loaded dictionary. Second, 73 account numbers were written as contiguous 10-to-14-digit strings without hyphens.

We chose not to force regex patterns over those two cases. Matching any 10-to-14-digit block as an account number would redact transaction amounts, exchange totals, and filing reference IDs across the entire workbook. Treating every three-syllable Korean noun in a memo as a person's name would shred ordinary verbs and nouns. Keeping those two categories visible at 0.0% defines the exact handoff line: deterministic masking handles structured fields and dictionary-backed names at 6,420 docs/s, while unformatted memo entities route to an on-prem local LLM check or human review before anything leaves the boundary.

## Labeling assumptions separately from measurements

The benchmark footer carries one explicit disclaimer: manual baseline times used in training scenarios are assumed values, not measured timings. The 0.05-second corpus run and 1.39-second CLI run on 52 rows are reproducible measurements from today's execution; hypothetical human review times are kept separate.

Eval suites lose credibility when they hide hard rows inside aggregate scores. Putting 227 false positives next to 65 unseen-name and 73 raw-digit false negatives shows exactly what the deterministic layer solves today and where context-aware verification needs to step in next.

In practice, that boundary also dictates deployment architecture inside regulated agencies. Structured fields, dictionary-backed names, and high-precision patterns like email and card numbers run deterministically at zero external cost and zero network egress. Only the remaining free-text memos—where unseen names or unformatted digits live—ever need secondary inspection inside an isolated VPC or local model, keeping audit logs clean and review scope narrow.
