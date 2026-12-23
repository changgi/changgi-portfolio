---
title: "When a Scan Excludes Tests and Data Dumps, How Many Real Findings Vanish With Them?"
slug: excluded-findings-relabeled
lang: en
date: 2026-12-23
category: architecture
summary: "A re-tally of the 614 findings removed by the file policy in the December 17 NextSAST org scan. Under the 31-rule label table of that day, 83 looked worth a look; under today's 69-rule table, 130 do. The cost of an FP cleanup drifts with the ruler you use to measure it."
dek: "A finding count that only goes down makes a scanner look safe. Re-labelling the 614 excluded findings moved the worth-looking count from 83 to 130 on the same data. Without a versioned label table, an eval reads like a result."
tags: ["Static Analysis", "False Positives", "Security Scanning", "Evaluations", "NextSAST"]
og: /blog/og/fn-ledger-en.png
pair: /blog/posts/excluded-findings-relabeled.html
brief:
  question: "When a security scan skips tests and data dumps, how many real findings disappear with them?"
  answer: "The file policy removed 614 findings: 83 looked worth a look under the 31-rule table of the day, and 130 do under today's 69-rule table. An FP cleanup's cost drifts unless its label table is versioned."
  audience:
    - "Engineers running their own static analysis or security scans"
    - "Security and QA leads reporting false-positive and miss rates"
    - "AI engineers designing eval label sets and rubrics"
  layers:
    - "L1 — 22,562 to 2,856 findings"
    - "L2 — 614 removed by policy"
    - "L3 — label table 31 to 69 rules"
hook: "A scanner that drops 614 findings from its own report looks cleaner. The number only means something if you keep counting what the filter removed."
linkedin_problem: "Most teams celebrate a falling finding count. When the drop comes from excluding files, the real question is how many worth-looking findings left with them, and whether your label table can still measure that."
linkedin_points:
  - "Re-tallying all 7 full runs (239 repos each, 1,673 result JSON files) reproduced the report: 22,562 to 2,856 findings. After 4 verdicts: FP confirmed 42, FP likely 1,753, review needed 650, true (low) 56, informational 325, unclassified 30 (1.1%)."
  - "The file policy removed 614 findings (3,551 with policy OFF vs 2,937 ON). The December 17 31-rule table called 83 worth a look; today's 69-rule table calls 130 (82 review + 48 true-low, 21.2%)."
  - "Today's checks: test_rule_false_positives 337 + test_suppression 25 = 362 passed; L1 171 rules, Ultra 141, multilingual 19 (331 distinct rule IDs), 1,529 tests collected."
linkedin_lesson: "An FP/FN evaluation is a measuring instrument. Version its label table, keep the counterfactual run, and re-tally the excluded set every time the table grows."
hashtags: ["#StaticAnalysis", "#FalsePositives", "#SecurityScanning", "#Evals", "#NextSAST"]
---

On December 18 I published a post here about scanning all 239 of my GitHub repositories with my own static analyzer, NextSAST. One section of that post was titled "The 83 findings that quietly left when the policy changed." On December 17, turning on a file policy that skips tests and data dumps removed 614 findings, and 83 of them looked worth a look. That was the record.

This morning I re-labelled the same 614 findings. The scan result files stayed untouched; I only fed them through today's label table. The count went from 83 to 130.

The scanner code did not change, the result JSON did not change, and the policy did not change. The only thing that moved was the ruler. The label table had 31 rules that day, 67 after the sixth pass, and 69 today. The cost of removing false positives is not a number you write once. It is a reading that depends on the instrument.

## Re-tallying six rescans from the raw JSON

Today's tally reads the 1,673 per-repository result files directly: 7 full runs times 239 repositories. It matches the table I wrote on December 17 in `BEFORE_AFTER.md` to the last finding.

| Run | Findings | CRITICAL | HIGH | MEDIUM | LOW | INFO |
|---|---:|---:|---:|---:|---:|---:|
| First pass | 22,562 | 3,564 | 12,369 | 6,621 | 8 | 0 |
| After 1 | 13,753 | 773 | 6,304 | 6,668 | 8 | 0 |
| After 2 | 3,620 | 689 | 2,516 | 407 | 8 | 0 |
| After 3 (policy ON) | 2,937 | 355 | 1,949 | 164 | 255 | 214 |
| After 3 (policy OFF) | 3,551 | 689 | 2,186 | 193 | 269 | 214 |
| 171 rules | 3,683 | 405 | 2,039 | 620 | 405 | 214 |
| After 4 | 2,856 | 201 | 1,736 | 312 | 394 | 213 |

The two rows to watch are the after-3 pair. Same day, same rules, same clone; the only difference was whether the file policy was on. The gap between 3,551 and 2,937 is the 614 findings the policy removed. Because both runs were kept side by side, today's re-labelling was possible at all.

The path from 3,683 to 2,856 belongs to the previous post. The question left open there is the one this post answers: of the 614 findings the policy removed, how many were actually worth a look?

<figure>
<img src="/blog/assets/2026-12-23/fpfn-ledger-en-1223.png" alt="Terminal output: the December 23 re-tally from raw JSON. Seven full runs: 22,562, 13,753, 3,620, 2,937 with policy ON, 3,551 with policy OFF, 3,683 under 171 rules, and 2,856 after 4. After-4 verdicts: FP confirmed 42, FP likely 1,753, review needed 650, true (low) 56, informational 325, unclassified 30. Re-labelling the 614 excluded findings gives 130 worth a look today and 83 under the 31-rule table of December 17." width="820" height="535" loading="lazy" decoding="async">
<figcaption>Figure 1. The re-tally run on the morning of December 23 from 1,673 raw result files. The seven full runs and the 614 excluded findings sit on one screen.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 380" role="img" aria-label="Diagram: findings across seven full NextSAST scans. First pass 22,562, after 1 13,753, after 2 3,620, after 3 with the file policy ON 2,937, with the policy OFF 3,551. The 171-rule switch rose to 3,683, then after 4 fell to 2,856. The 614 findings removed by policy looked worth a look 83 times under the label table of the day and 130 times under today's table.">
  <rect x="0" y="0" width="900" height="380" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Seven full scans — 22,562 down to 2,856 findings (239 repos, raw JSON re-tally)</text>

  <rect x="26" y="62" width="132" height="122" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="38" y="86" font-size="11" font-weight="700" fill="#334155">First pass</text>
  <text x="38" y="118" font-size="21" font-weight="700" fill="#7f1d1d">22,562</text>
  <text x="38" y="142" font-size="10" fill="#475569">C 3,564</text>
  <text x="38" y="158" font-size="10" fill="#475569">H 12,369</text>

  <text x="163" y="130" font-size="14" fill="#94a3b8">›</text>
  <rect x="179" y="62" width="132" height="122" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="191" y="86" font-size="11" font-weight="700" fill="#334155">After 1</text>
  <text x="191" y="118" font-size="21" font-weight="700" fill="#334155">13,753</text>
  <text x="191" y="142" font-size="10" fill="#475569">−39.0%</text>

  <text x="316" y="130" font-size="14" fill="#94a3b8">›</text>
  <rect x="332" y="62" width="132" height="122" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="344" y="86" font-size="11" font-weight="700" fill="#334155">After 2</text>
  <text x="344" y="118" font-size="21" font-weight="700" fill="#334155">3,620</text>
  <text x="344" y="142" font-size="10" fill="#475569">context filters</text>

  <text x="469" y="130" font-size="14" fill="#94a3b8">›</text>
  <rect x="485" y="62" width="132" height="122" rx="8" fill="#fff7ed" stroke="#fb923c"/>
  <text x="497" y="86" font-size="11" font-weight="700" fill="#9a3412">After 3 · policy ON</text>
  <text x="497" y="118" font-size="21" font-weight="700" fill="#9a3412">2,937</text>
  <text x="497" y="142" font-size="10" fill="#9a3412">policy OFF 3,551</text>
  <text x="497" y="158" font-size="10" fill="#9a3412">gap 614</text>

  <text x="622" y="130" font-size="14" fill="#94a3b8">›</text>
  <rect x="638" y="62" width="112" height="122" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="650" y="86" font-size="11" font-weight="700" fill="#334155">171 rules</text>
  <text x="650" y="118" font-size="21" font-weight="700" fill="#334155">3,683</text>
  <text x="650" y="142" font-size="10" fill="#475569">+746</text>

  <text x="754" y="130" font-size="14" fill="#94a3b8">›</text>
  <rect x="770" y="62" width="104" height="122" rx="8" fill="#ecfdf5" stroke="#34d399"/>
  <text x="782" y="86" font-size="11" font-weight="700" fill="#065f46">After 4</text>
  <text x="782" y="118" font-size="21" font-weight="700" fill="#065f46">2,856</text>
  <text x="782" y="142" font-size="10" fill="#065f46">C 201</text>
  <text x="782" y="158" font-size="10" fill="#065f46">H 1,736</text>

  <rect x="26" y="210" width="848" height="140" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="44" y="238" font-size="12.5" font-weight="700" fill="#0f172a">The 614 findings removed by policy — same data, two label tables</text>
  <text x="44" y="266" font-size="12" fill="#334155">· December 17, 31-rule table: review 52 · true (low) 31 →  worth a look 83 (13.5%)</text>
  <text x="44" y="292" font-size="12" fill="#9a3412">· Today, 69-rule table: review 82 · true (low) 48 →  worth a look 130 (21.2%)</text>
  <text x="44" y="322" font-size="11" fill="#64748b">unclassified 244 → 182 · 98 rules · 30 repositories</text>
  <text x="44" y="340" font-size="10.5" fill="#64748b">source: deliverables/security-scans/2026-12-17*/repos/*.json · re-tally 2026-12-23 KST</text>
</svg>
<figcaption>Figure 2. Findings fell from 22,562 to 2,856. The orange policy-ON box holds the 614 findings re-labelled today.</figcaption>
</figure>

## Without a label table, neither precision nor recall exists

A total of 2,856 findings is neither good nor bad on its own. To say how many are real, each finding needs a verdict. That is why `run_org_scan.py` carries a six-value table called `TRIAGE`.

| Verdict | Meaning |
|---|---|
| FP (confirmed) | The rule was shown to behave differently from its intent |
| FP (likely) | A sample was opened and most of it was normal code |
| Review needed | Risky depending on context; a person must read the file and line |
| True (low) | A real risky spot with low severity |
| Informational | Not a security risk |
| Unclassified | No verdict yet |

The after-4 run of 2,856 findings splits like this under today's 69-rule table.

| Verdict | After 4 (2,856) | Share |
|---|---:|---:|
| FP (confirmed) | 42 | 1.5% |
| FP (likely) | 1,753 | 61.4% |
| Review needed | 650 | 22.8% |
| True (low) | 56 | 2.0% |
| Informational | 325 | 11.4% |
| Unclassified | 30 | 1.1% |

First, a caveat: recall cannot be computed from this table. The denominator of recall is every real weakness that exists in my 239 repositories, and nobody has that list. The 56 true (low) findings are real findings inside a labelled subset. Missed findings sit outside this table.

False-positive rate is a fraction too. You can put FP (confirmed) 42 and FP (likely) 1,753 in the numerator, but the value shifts depending on where you place the 650 review-needed findings and the 30 unclassified ones. So I do not write a one-line conclusion like "false-positive rate 63%." I keep the verdict distribution and report the 30 unclassified findings (1.1%) as the honest remainder.

Verdicts attach to a rule ID, not to a finding. The 69 entries in `TRIAGE` each carry `verdict`, `why`, `evidence`, and `fix`, and every hit from the same rule receives the same verdict. That is why 2,856 findings split across 69 rules. Labelling gets fast; the cost is that when one rule catches findings of different natures, a verdict from a representative sample is applied to the whole rule.

FP (likely) 1,753 (61.4%) has the same character. It means "most sampled hits were normal code," not a declaration that all 1,753 are false positives. The 30 unclassified findings sit across 23 rules, one or two each. Collapse that detail into "63% false positives" and the table looks tidy, while the next label table loses track of what to open again.

## The same 614 findings: 83 under one table, 130 under another

Here is the 614 findings removed by the policy under the 31-rule table of that day and under today's 69-rule table.

| Verdict | Dec 17 table (31 rules) | Today's table (69 rules) |
|---|---:|---:|
| FP (confirmed) | 51 | 57 |
| FP (likely) | 236 | 245 |
| Review needed | 52 | 82 |
| True (low) | 31 | 48 |
| Unclassified | 244 | 182 |
| **Worth a look** (review + true) | **83 (13.5%)** | **130 (21.2%)** |

The cause is simple. On the sixth pass the table grew from 31 rules to 67. Many of the newly labelled rules also matched findings inside the 614. Unclassified fell by 62, review needed rose by 30, and true (low) rose by 17. Same data, different ruler.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram: the same 614 findings under two label tables. The December 17 31-rule table gave review 52 and true 31, so 83 worth a look. The 69-rule table gives review 82 and true 48, so 130 worth a look. Unclassified fell from 244 to 182.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Same 614 findings, two label tables — worth a look 83 → 130</text>

  <rect x="26" y="58" width="390" height="250" rx="10" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="86" font-size="13" font-weight="700" fill="#334155">Dec 17 table (31 rules)</text>
  <text x="44" y="118" font-size="12" fill="#475569">FP confirmed 51 · FP likely 236</text>
  <text x="44" y="144" font-size="12" fill="#475569">unclassified 244</text>
  <text x="44" y="170" font-size="12" fill="#475569">review 52 · true (low) 31</text>
  <rect x="44" y="196" width="354" height="20" rx="4" fill="#e2e8f0"/>
  <rect x="44" y="196" width="48" height="20" rx="4" fill="#f59e0b"/>
  <text x="44" y="244" font-size="19" font-weight="700" fill="#9a3412">worth a look 83 · 13.5%</text>
  <text x="44" y="270" font-size="11" fill="#64748b">the amber bar is the share of 614</text>
  <text x="44" y="292" font-size="11" fill="#64748b">the other 531 are FP, informational or unclassified</text>

  <text x="428" y="190" font-size="16" fill="#64748b">→</text>
  <text x="434" y="214" font-size="10" fill="#64748b">31 rules</text>
  <text x="434" y="228" font-size="10" fill="#64748b">→ 69 rules</text>

  <rect x="474" y="58" width="400" height="250" rx="10" fill="#fff7ed" stroke="#fb923c"/>
  <text x="492" y="86" font-size="13" font-weight="700" fill="#9a3412">Today's table (69 rules)</text>
  <text x="492" y="118" font-size="12" fill="#475569">FP confirmed 57 · FP likely 245</text>
  <text x="492" y="144" font-size="12" fill="#475569">unclassified 182</text>
  <text x="492" y="170" font-size="12" fill="#475569">review 82 · true (low) 48</text>
  <rect x="492" y="196" width="364" height="20" rx="4" fill="#e2e8f0"/>
  <rect x="492" y="196" width="77" height="20" rx="4" fill="#ea580c"/>
  <text x="492" y="244" font-size="19" font-weight="700" fill="#9a3412">worth a look 130 · 21.2%</text>
  <text x="492" y="270" font-size="11" fill="#64748b">the extra 47 came from 62 newly labelled findings</text>
  <text x="492" y="292" font-size="11" fill="#64748b">96 sit in NextSAST fixtures, 34 in other repositories</text>
</svg>
<figcaption>Figure 3. The same 614 findings under two label tables. Growing the table from 31 rules to 69 raised the worth-looking count from 83 to 130.</figcaption>
</figure>

By path, the 614 split into 356 test paths, 235 NextSAST self-fixtures (`rules/` 131, `samples/` 104), and 23 data dumps (`docs/data/**`). By repository, NextSAST holds 396 and 29 other repositories hold 218. The NextSAST share comes from the scanner keeping its own rule catalog and vulnerable sample strings inside the repo.

The 130 worth-looking findings are also mostly NextSAST: 96 of them. The 34 in other repositories are spread across agentic-web (11), ai-dev-toolkit (7), records-ai-workspace (3), global-archive-research-monitor (3), lecpage-qr-sync (2), and a few more.

| Rule | Hits | Verdict | Evidence |
|---|---:|---|---|
| `KR-GOV-KISA-1-05-CMD-001` | 19 | True (low) | `subprocess(shell=True)` in test and gate scripts |
| `ULTRA-SESS-001` | 14 | Review needed | Cookie write sink with Secure, HttpOnly, SameSite context |
| `ULTRA-FW-002` | 12 | Review needed | `Access-Control-Allow-Origin: *` on a public read API |
| `KR-GOV-KISA-5-05-DESER-001` | 12 | True (low) | `pickle.load` in a local diagnostic script |
| `KR-GOV-KISA-2-09-RAND-001` | 10 | Review needed | `Math.random()` for identifiers and booking codes |
| `KR-GOV-KISA-2-04-CRYPTO-001` | 9 | Review needed | md5 or sha1 as checksum and cache key |
| `KR-GOV-KISA-1-01-SQL-001` | 7 | Review needed | f-string SQL that binds values but interpolates names |

Those seven rules account for 83 findings. The other 47 are scattered across 11 rules. My judgement about all 130 has not changed: they are strings inside test code or local tooling. So the policy stays. What changed is the cost figure the report should carry.

## What changes when the label table grows

First, when the label table changes, re-label the findings the policy removed. A set as small as 614 takes minutes to re-tally from the raw JSON. The script I ran this morning is that exercise.

Second, keep the policy-ON and policy-OFF runs side by side. The after-3 pair of 2,937 and 3,551 exists so the cost of the policy can be measured again at any time. Had the 3,551 run been overwritten, the 130 findings would never have appeared today.

Third, version the label table itself. The 31-rule, 67-rule, and 69-rule tables are three different rulers. Recording even just the rule count lets you explain later why 83 and 130 came from the same data. Storing a file and line as `evidence` for each `TRIAGE` entry serves the same purpose.

Fourth, report the unclassified remainder without rounding it away. Thirty findings (1.1%) look small, yet the label table has never reached zero. Drop them before computing percentages and the table looks tidy while the conclusion gets a little more confident than the data supports.

## What the 171-rule switch and 484 self-findings changed

A short recap of the runs tangled up with these two numbers. The after-3 baseline of 66 rules counted 2,937 findings. Switching the L1 ruleset to 171 rules raised that to 3,683. The 105 new rules added 726 findings, including 50 CRITICAL and 94 HIGH. Lowering two rules from HIGH to MEDIUM removed 399 from HIGH and left a HIGH increase of 90.

On the sixth pass, NextSAST's own 484 findings (108 CRITICAL) went to zero. Three causes split them: 175 pattern and example strings from the scanner's own knowledge base, 265 spots that should genuinely be fixed, and 44 defects in the rules themselves. That pass introduced `rules/suppression.py`, which makes both engines skip comments and docstrings on the same terms and read `# nextsast:ignore` markers.

Two NextSAST findings remained in the full after-4 scan, both in CI workflow files with no secret-scan step. I pushed the workflow fix through the browser on December 18. NextSAST self-findings are zero today.

## Today's checks: 362 regression tests and 141 Ultra rules

The regression tests that guard the false-positive fixes still pass this morning. `tests/test_rule_false_positives.py` ran 337 tests in 0.52s and `tests/test_suppression.py` ran 25 tests in 15.21s, for 362 in total.

<figure>
<img src="/blog/assets/2026-12-23/fpfn-tests-en-1223.png" alt="Terminal output: tests and measurements run on the morning of December 23 in the NextSAST repository. test_rule_false_positives.py 337 passed in 0.52s, test_suppression.py 25 passed in 15.21s. measure_facts reports rules_ultra 141 (engine 61, extended 28, part3 46, crypto_bs 6), rules_multilang 19, rules_total 160, rules_v5 20, api_http 213, api_ws 2, tests_collected 1529, L1 get_all_rules() 171, TRIAGE 69 rules." width="820" height="240" loading="lazy" decoding="async">
<figcaption>Figure 4. Today's test and measurement output. The 362 tests from December 21 are unchanged, and Ultra rules reached 141 with the six Boneh–Shoup crypto-misuse rules added on December 21.</figcaption>
</figure>

`measure_facts.py` reported 141 Ultra rules (engine 61, extended 28, part3 46, crypto_bs 6), 19 multilingual rules, 160 in total, a 171-rule L1 set, and 1,529 collected tests. Counting rule IDs directly gives 0 overlaps across L1 171, Ultra 141, and multilingual 19, for 331 distinct rule definitions. That is six more than the 325 in the December 21 post.

## How to re-run this tally

```bash
# Re-tally the seven full runs from raw JSON and re-label the 614 excluded findings
python3 work/blog-1223/recompute_fpfn.py --lang en

# The regression tests and rule counts run today
cd work/nextsast
python3 -m pytest tests/test_rule_false_positives.py tests/test_suppression.py -q
python3 scripts/measure_facts.py --pretty
```

All sources stay on disk. Full-scan results live in `deliverables/security-scans/2026-12-17*/repos/*.json`, the before-and-after comparison in `deliverables/security-scans/2026-12-17/BEFORE_AFTER.md`, the label table in `TRIAGE` inside `deliverables/security-scans/run_org_scan.py`, and the 2,225-line history in `deliverables/security-scans/history/scan_history.jsonl`. All of them sit under the workspace root.

---

**References**

- Previous post — My scanner flagged 22,562 findings in my own repos. I fixed the scanner first.: https://changgi.archives.ai.kr/blog/en/posts/my-scanner-flagged-22562.html
- Korean edition of this article: https://changgi.archives.ai.kr/blog/posts/excluded-findings-relabeled.html
- NextSAST repository — https://github.com/changgi/nextsast
- Org scan summary — `deliverables/security-scans/2026-12-17/SUMMARY.md`
- Before-and-after comparison — `deliverables/security-scans/2026-12-17/BEFORE_AFTER.md`
