---
title: "When an Agent Writes Detection Rules, Who Verifies Them?"
slug: agent-detection-rule-gate
lang: en
date: 2026-12-21
category: agents
summary: "A Google Cloud blog post says its Detection Engineering agent can compress the testing and deployment lifecycle of a detection rule to under 30 minutes. Those are cited customer and IDC figures. NextSAST verifies rule changes with 325 rule definitions, 337 false-positive pair tests, 1,396 passing tests, four mutation self-checks, and a 5/5 doc-to-code gate."
dek: "On November 24, 2026, a Google Cloud blog post linked the 2026 Gartner Magic Quadrant for SIEM to its agentic SOC. I separate the figures Google Cloud cites from the numbers I measured in NextSAST on December 21."
tags: ["Detection engineering", "SIEM", "Static analysis", "False positives", "NextSAST"]
og: /blog/og/det-rule-gate-en.png
pair: /blog/posts/agent-detection-rule-gate.html
brief:
  question: "If an agent drafts detection rules, who checks that the rules do not fire on clean code?"
  answer: "Keep the cited numbers apart from our measurements. NextSAST gates rule changes in CI with 325 rule definitions, 337 FP/TP pairs, 1,396 passing tests, 4/4 mutation self-checks and a 5/5 doc-to-code sync."
  audience:
    - "Engineers designing security automation and detection engineering"
    - "Developers who have fought false positives in static analysis"
    - "Readers who want verification paths for AI agent output"
  layers:
    - "L1 — Numbers Google Cloud cites"
    - "L2 — 325 rules and FP/TP pairs"
    - "L3 — Mutation checks, audit chain"
hook: "A Google Cloud blog post says its Detection Engineering agent can compress the end-to-end testing and deployment lifecycle for a detection rule to under 30 minutes. Behind that claim sits a question every security team will face: when an agent writes the rule, what evidence proves the rule can be trusted?"
linkedin_problem: "Google Cloud attributes the 30-minute lifecycle to its Detection Engineering agent, a 42% cut in false positives to a customer quote, and a 98% faster MTTI to an IDC report. NextSAST answers the verification question with measurements from its own repository."
linkedin_points:
  - "Rule census: 325 distinct definitions. The L1 ruleset returns 171 (66 base, 20 v5, 85 extended); the Ultra engine plus multi-language rules adds 154 (135 + 19). Overlap is zero."
  - "FP/TP regression: tests/test_rule_false_positives.py runs 337 tests in 0.41 s. Every defect is pinned as a pair: zero false positives on clean code and the true detection still firing. The full suite passed 1,396 tests with 2 skipped (1,398 collected)."
  - "Checking the checkers: gate_selftest.py passes 4/4 by mutating severity in 34 places, deleting a rule module, and reviving a Bandit regression; verify_doc_sync.py matches 5/5 figures against the code; a SHA-256 audit chain caught a one-character tamper at entry #2."
linkedin_lesson: "When an agent writes the rule, the eval is a pair of tests (FP zero, TP retained) and an approval-gated gate that fails when broken. A rule change without a paired test and a mutation check is a claim, not a verified detection."
hashtags: ["#DetectionEngineering", "#SIEM", "#StaticAnalysis", "#FalsePositives", "#NextSAST"]
---

On November 24, 2026, the Korean edition of the Google Cloud blog said a Detection Engineering agent can automate rule creation and compress the end-to-end testing and deployment lifecycle to under 30 minutes. I put the same question to NextSAST, our static analyzer, and measured on December 21 which tests and gates its 325 rule definitions must pass before they sit on the baseline.

Rule authoring is now a product feature in Google Security Operations. The harder problem is evidence: who shows that a generated rule catches real vulnerabilities and stays quiet on clean code.

## The 30-minute figure belongs to Google Cloud

The Google Cloud blog post (Korean edition November 24, English edition November 23) reports that Gartner named Google a Leader in the 2026 Gartner Magic Quadrant for Security Information and Event Management, published November 8, 2026 by Andrew Davies, Mitchell Schneider, Rustam Malik and Eric Ahlm. The post says Google was positioned furthest on Completeness of Vision among the 15 vendors evaluated.

The post describes a team of purpose-built agents for Triage and Investigation, Threat Hunt, Detection Engineering, and Third-party Context, plus agentic automation that orchestrates automated actions inside playbooks. For the Detection Engineering agent, it says the agent automates rule creation and simulates threat coverage on demand, which "can enable organizations to compress the entire end-to-end testing and deployment lifecycle down to under 30 minutes." For the Threat Hunting agent, it says work that previously took a full day now completes in less than an hour.

The post also carries customer quotes. David Nagel, global CISO at Genuine Parts Company, is quoted saying the company cut false positives by 42%. André Pires Ferreira Magalhães, CISO at LATAM Airlines, is quoted on response times falling from hours to minutes. An IDC Business Value report is cited for a 98% faster mean time to identify threats (MTTI), a 50% reduction in impactful security incidents per month, an 84% reduction in manual drafting time for security reports and incident summaries, a 319% three-year ROI, a 7-month payback, $5.4 million in average annual benefits per organization, and a 38.2% team efficiency gain.

| Item | Figure in the blog post | Source label |
|---|---|---|
| Gartner evaluation | Leader among 15 vendors, furthest on Completeness of Vision | Google Cloud, 2026 Gartner MQ for SIEM (2026-11-08) |
| False positives | 42% reduction | Genuine Parts Company global CISO, quoted in the post |
| Rule testing and deployment lifecycle | under 30 minutes | Google Cloud, Detection Engineering agent |
| Threat hunting | full day to less than an hour | Google Cloud, Threat Hunting agent |
| MTTI | 98% faster | IDC Business Value report, cited in the post |
| Monthly impactful incidents | 50% reduction | IDC Business Value report, cited in the post |
| Report drafting time | 84% reduction | IDC Business Value report, cited in the post |
| Three-year ROI | 319%, 7-month payback, $5.4M per year, 38.2% team efficiency | IDC Business Value report, cited in the post |

Every figure in that table comes from customer quotes and an IDC report cited by Google Cloud. None of them is my measurement, and the Gartner placement is not a result of this repository. The NextSAST numbers below come from commands I ran on the morning of December 21.

## Writing a rule and trusting a rule receive different tests

Faster rule authoring moves the bottleneck to verification. One generated regular expression that matches a common word can add thousands of alerts, and the real finding disappears inside the noise. Detection rules fail quietly in three places: more false positives (FP) erode trust in alerts, false negatives (FN) miss vulnerabilities the rule used to catch, and documentation drifts away from the code it describes.

NextSAST separates those three failure modes. Rule definitions split across the L1 and Ultra engines. Each fixed defect gets a regression pair: zero false positives on clean code and the true detection still firing on vulnerable code. This is the Evals & FP/FN part of detection engineering, measured before a rule ships instead of argued after an alert storm. On top of that sit a mutation self-test that checks the gate really turns red, a doc-to-code sync gate that re-measures every published number, and a hash-chained audit record.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="Diagram: four gates that verify NextSAST rules. Rule definitions 325 (L1 171, Ultra 154). False-positive and true-detection pair regression 337 tests. Mutation gate self-test 4 of 4. Doc-to-code sync 5 of 5 plus CI. The bottom bar lists full pytest 1,396 passed, 2 skipped, 1,398 collected, and self-scan findings dropping from 484 to 0.">
  <rect x="0" y="0" width="900" height="430" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Four gates between a rule and the baseline — NextSAST, 2026-12-21</text>

  <rect x="26" y="56" width="198" height="248" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="42" y="84" font-size="13" font-weight="700" fill="#0f172a">1. Rule definitions</text>
  <text x="42" y="126" font-size="30" font-weight="700" fill="#0f172a">325</text>
  <text x="42" y="148" font-size="11" fill="#475569">L1 ruleset 171</text>
  <text x="42" y="166" font-size="10.5" fill="#64748b">66 + 20 + 85</text>
  <text x="42" y="188" font-size="11" fill="#475569">Ultra 154</text>
  <text x="42" y="206" font-size="10.5" fill="#64748b">135 + 19 multi-language</text>
  <text x="42" y="232" font-size="10.5" fill="#64748b">Overlap between engines: 0</text>
  <text x="42" y="264" font-size="10.5" fill="#475569">L1 CRITICAL 52</text>
  <text x="42" y="282" font-size="10.5" fill="#475569">HIGH 90 · MEDIUM 28 · INFO 1</text>

  <rect x="240" y="56" width="198" height="248" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <text x="256" y="84" font-size="13" font-weight="700" fill="#0f172a">2. FP and TP pairs</text>
  <text x="256" y="126" font-size="30" font-weight="700" fill="#b45309">337</text>
  <text x="256" y="148" font-size="11" fill="#475569">test_rule_false_positives.py</text>
  <text x="256" y="170" font-size="10.5" fill="#64748b">51 classes · 199 test functions</text>
  <text x="256" y="192" font-size="10.5" fill="#64748b">FP zero + TP retained</text>
  <text x="256" y="214" font-size="10.5" fill="#64748b">0.41 s</text>
  <text x="256" y="246" font-size="11" fill="#475569">Suppression tests 25</text>
  <text x="256" y="264" font-size="10.5" fill="#64748b">Skip comments and docstrings</text>
  <text x="256" y="282" font-size="10.5" fill="#64748b">nextsast:ignore markers</text>

  <rect x="454" y="56" width="198" height="248" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="470" y="84" font-size="13" font-weight="700" fill="#0f172a">3. Mutation self-test</text>
  <text x="470" y="126" font-size="30" font-weight="700" fill="#0f172a">4/4</text>
  <text x="470" y="148" font-size="11" fill="#475569">scripts/gate_selftest.py</text>
  <text x="470" y="170" font-size="10.5" fill="#64748b">clean-rules</text>
  <text x="470" y="190" font-size="10.5" fill="#64748b">severity-drift: 34 edits</text>
  <text x="470" y="210" font-size="10.5" fill="#64748b">missing-rule-module: delete</text>
  <text x="470" y="230" font-size="10.5" fill="#64748b">bandit-fallback-regression</text>
  <text x="470" y="262" font-size="10.5" fill="#475569">Inject a defect and the</text>
  <text x="470" y="280" font-size="10.5" fill="#475569">test exits non-zero</text>

  <rect x="668" y="56" width="198" height="248" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="684" y="84" font-size="13" font-weight="700" fill="#0f172a">4. Sync and CI</text>
  <text x="684" y="126" font-size="30" font-weight="700" fill="#0f172a">5/5</text>
  <text x="684" y="148" font-size="11" fill="#475569">Docs to code live check</text>
  <text x="684" y="170" font-size="10.5" fill="#64748b">rules 154 · tests 1,396</text>
  <text x="684" y="190" font-size="10.5" fill="#64748b">collected 1,398 · API 213 · WS 2</text>
  <text x="684" y="222" font-size="11" fill="#475569">e2e gate 2/2</text>
  <text x="684" y="242" font-size="10.5" fill="#64748b">live-showcase 200 · cli-scan 0</text>
  <text x="684" y="274" font-size="10.5" fill="#475569">gitleaks · pyflakes 3.2.0</text>
  <text x="684" y="292" font-size="10.5" fill="#64748b">py_compile on every file</text>

  <rect x="26" y="324" width="848" height="82" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="354" font-size="12.5" fill="#c9d5e1">Full pytest 1,396 passed · 2 skipped (1,398 collected) · 174.37 s</text>
  <text x="44" y="378" font-size="11.5" fill="#c9d5e1">Self-scan findings 484 (CRITICAL 108) to 0 · rule baseline 66 to 171</text>
  <text x="44" y="398" font-size="10.5" fill="#7d8da3">Measured 2026-12-21 KST on commit 82e978c · NextSAST 7.1.0</text>
</svg>
<figcaption>Figure 1. The gates a rule passes before it sits on the baseline, from rule definitions to CI and the audit chain.</figcaption>
</figure>

## Today's rule census is 325, and the name changes with the scope

Loading the rule modules directly gave 325 definitions across two engines. The L1 ruleset returns 171 from `get_all_rules()`: 66 base rules, 20 v5 rules and 85 extended rules. Their severity split is CRITICAL 52, HIGH 90, MEDIUM 28 and INFO 1. The Ultra engine has 135 rules (61 engine, 28 extended, 46 part3) plus 19 multi-language rules for a total of 154. No rule ID appears in both engines.

There are two numbers because `scripts/measure_facts.py` counts the Ultra engine only. Its output is `rules_ultra 135`, `rules_multilang 19`, `rules_total 154`, `rules_v5 20`, `api_http 213`, `api_ws 2` and `tests_collected 1398`. The README line "Ultra Rule 154" refers to that figure, while 171 is the count of the L1 ruleset. A commit message on December 15 once wrote "171 rules (Ultra 135)" and mixed the two scopes, so the doc sync gate flags "171 rules" as a stale way of naming the Ultra count. The same number 171 is correct or wrong depending on which engine you say you counted.

<figure>
<img src="../../assets/2026-12-21/sast-rules-en-1221.png" alt="Terminal capture: counting NextSAST rule modules directly. L1 ruleset get_all_rules returns 171 (base 66 + v5 20 + extended 85), Ultra 135 (61 engine + 28 extended + 46 part3), multi-language 19, Ultra plus multi-language 154, distinct total across both engines 325 with overlap 0, and L1 severity CRITICAL 52, HIGH 90, MEDIUM 28, INFO 1. The measure_facts output lists rules_ultra 135, rules_multilang 19, rules_total 154, rules_v5 20, api_http 213, api_ws 2, tests_collected 1398." width="820" height="279" loading="lazy" decoding="async">
<figcaption>Figure 2. The census taken on December 21 alongside the measure_facts output. 171 belongs to the L1 ruleset and 154 to the Ultra engine.</figcaption>
</figure>

## At 171 rules the pilot jumped to 8,060 findings, and 95% were rule defects

The changelog shows why the verification layer exists. On December 17, round 3 fixed a wiring bug where the L1 engine kept running 66 rules even after a caller set the ruleset to 171. With the wiring fixed, a pilot across five repositories went from 523 findings at 66 rules to 8,060 findings at 171 rules. I checked the 7,537 extra findings by file and line, and 95% of them came from regular expression defects in the newly enabled rules.

The defects were mundane. In `console\.error.*req\|res`, the `\|` sat at the top level of an alternation, so any line containing `res` matched and produced 7,152 findings. `innerHTML = (?!.*sanitize)` counted the same line twice alongside XSS-001. Substrings such as `user` or `input` matched the `User-Agent` header and `urllib.request.Request(`. A license rule fired on every lockfile dependency line and read `LGPL-3.0` as a substring of `GPL-3.0`. A rule for missing audit logs fired on every `server.tool(` registration. A CI rule demanded a secret scan step on every `steps:` block even when a scan step already existed in the workflow.

After fixing 28 kinds of regex defects, the same clone produced 573 findings at 171 rules, 9.6% above the 523 at 66 rules. Across 239 repositories, the count rose from 2,937 at 66 rules to 3,684 at 171 rules, an increase of 25.4%. Two rules accounted for 60% of the 747 extra findings: the error-detail rule at 298 and the CI secret-scan rule at 102. Both kept their detection and moved from HIGH to MEDIUM, and 171 became the new baseline.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: the 171-rule pilot and rescan. Across five repositories the count went from 523 at 66 rules to 8,060 at 171 rules, then down to 573 after fixing 28 regex defect types. Across 239 repositories the count rose from 2,937 at 66 rules to 3,684 at 171 rules, 25.4 percent, with two rules causing 60 percent of the increase. Self-scan findings went from 484 to 0.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">The day 171 rules went live: pilot 523 to 8,060 to 573</text>

  <text x="26" y="76" font-size="12" fill="#475569">66 rules · 5 repos</text>
  <rect x="170" y="62" width="34" height="20" rx="4" fill="#94a3b8"/>
  <text x="214" y="77" font-size="12" font-weight="700" fill="#334155">523</text>

  <text x="26" y="118" font-size="12" fill="#475569">Switch to 171 rules</text>
  <rect x="170" y="104" width="600" height="20" rx="4" fill="#dc2626"/>
  <text x="626" y="119" font-size="12" font-weight="700" fill="#ffffff">8,060</text>
  <text x="26" y="142" font-size="10.5" fill="#64748b">95% of the 7,537 extra findings were regex defects in the newly enabled rules</text>

  <text x="26" y="184" font-size="12" fill="#475569">Fix 28 defect types</text>
  <rect x="170" y="170" width="38" height="20" rx="4" fill="#16a34a"/>
  <text x="218" y="185" font-size="12" font-weight="700" fill="#166534">573 (+9.6% over 66 rules)</text>

  <rect x="26" y="212" width="848" height="164" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="238" font-size="13" font-weight="700" fill="#0f172a">239 repositories: 2,937 at 66 rules to 3,684 at 171 rules (+25.4%)</text>
  <text x="44" y="262" font-size="11.5" fill="#475569">Two rules produced 60% of the 747 extra findings</text>
  <text x="44" y="284" font-size="11" fill="#475569">KR-GOV-KISA-4-01-ERROR-INFO 298 · CI-AI-SECRET-SCAN-SKIP 102</text>
  <text x="44" y="306" font-size="11" fill="#475569">Detection kept, severity lowered HIGH to MEDIUM · 171 became baseline</text>
  <text x="44" y="332" font-size="11" fill="#475569">Self-scan findings 484 (CRITICAL 108 · HIGH 104 · MEDIUM 243 · LOW 28 · INFO 1) to 0</text>
  <text x="44" y="354" font-size="10.5" fill="#64748b">Skip comments and docstrings · nextsast:ignore · snippet catalog moved to JSON</text>

  <text x="26" y="396" font-size="10" fill="#64748b">Source: changgi/nextsast CHANGELOG, rounds 4, 5 and 6 on 2026-12-17 (5-repo pilot, 239-repo org scan)</text>
</svg>
<figcaption>Figure 3. Moving the baseline to 171 rules exposed rule defects. The count dropped when the rules were fixed.</figcaption>
</figure>

## Each regression fixes a false positive and keeps the true detection

Fixing a false positive by turning off the detection makes the scanner quiet and useless. NextSAST pins every defect with two assertions: the rule stays silent on clean code, and it still fires on a real vulnerable pattern of the same family.

On the morning of December 21, the shared rule regression file ran 337 tests in 0.41 seconds, all green. The file holds 51 test classes and 199 test functions, organized into sections that follow the December 17 scans. `urlopen(` and `Open(true)` do not trigger the path traversal rule `ULTRA-FILE-002`, while `open(request.args["path"])` still does. `streamToken === streamToken` does not trigger the timing-attack rule, while `password == stored_password` does. A UI state variable such as `const diagnosis = await diagRes.json();` is not a plaintext medical transfer, while `requests.post(..., patient_data)` still triggers the rule.

Suppression is pinned as tests too. `tests/test_suppression.py` passed 25 tests in 13.26 seconds and checks that both engines skip comments and module, class and function docstrings on the same rule, that `# nextsast:ignore` and `# nextsast:ignore-file` only work where documented (the file marker must sit in the first 20 lines), and that self-scan findings stay at the upper bound of zero. The full suite passed 1,396 tests with 2 skipped out of 1,398 collected in 174.37 seconds. The two skipped tests record that semgrep and safety are not installed in this environment.

| Test group | Result today | What it pins |
|---|---|---|
| `tests/test_rule_false_positives.py` | 337 passed · 0.41 s | FP zero and true detection retained for each defect |
| `tests/test_suppression.py` | 25 passed · 13.26 s | Comment and docstring scope, ignore markers, self-scan 0 |
| Full `pytest tests -q` | 1,396 passed · 2 skipped · 174.37 s | 1,398 collected, no regression |
| `scripts/gate_selftest.py` | 4 passed · 0 failed | Injected defects make the gate exit non-zero |
| `scripts/verify_doc_sync.py --gate --measure` | 5/5 match · 0 mismatch | Documented figures against live code |
| `scripts/e2e_gate.py` | 2 passed · 0 failed | Live showcase HTTP 200, CLI scan exit code 0 |

## A green gate was checked by breaking it first

A passing test suite does not prove the gate is watching anything. `scripts/gate_selftest.py` breaks a copy of the rules or configuration on purpose and reruns the gate to confirm that the gate exits with a non-zero code. Today it passed 4 cases with 0 failures.

<!--code:nextsast/scripts/gate_selftest.json (excerpt)-->
```json
{
  "cases": [
    {"id": "clean-rules", "gate": "pytest tests/test_rules.py -q", "expect": {"exit": "zero"}},
    {"id": "severity-drift", "mutations": [
      {"file": "rules/world_class/ultra_rules_engine.py",
       "find": "severity=Severity.CRITICAL", "replace": "severity=Severity.HIGH"}],
     "gate": "pytest tests/test_world_class.py -q", "expect": {"exit": "nonzero"}},
    {"id": "missing-rule-module", "mutations": [
      {"file": "rules/world_class/ultra_rules_part3.py", "delete": true}],
     "gate": "scripts/measure_facts.py --no-collect", "expect": {"exit": "nonzero"}}
  ]
}
```

The `severity-drift` case replaces `severity=Severity.CRITICAL` with HIGH in 34 places of `ultra_rules_engine.py`, and `tests/test_world_class.py` fails as expected. The `missing-rule-module` case deletes `ultra_rules_part3.py` and checks that `measure_facts.py` does not silently pass with zero rules. The `bandit-fallback-regression` case revives a December 15 regression that ran `python -m bandit` on a machine without the console binary and checks that the integration test catches it again. All four cases passed today.

The doc-to-code gate sits in the same layer. `verify_doc_sync.py --gate --measure` re-measures five documented figures from code and reported 5/5 matches, 0 mismatches, 0 unverifiable items and 38 history-waived lines. The e2e gate checks that the live showcase returns HTTP 200 and that the CLI scans a sample file, writes a JSON report and exits 0. Both passed today; the CLI scan took 105.2 seconds.

<figure>
<img src="../../assets/2026-12-21/sast-gates-en-1221.png" alt="Terminal capture: NextSAST tests and gates. test_rule_false_positives 337 passed in 0.41 s, test_suppression 25 passed in 13.26 s, full pytest 1396 passed 2 skipped in 174.37 s, gate_selftest 4 passed 0 failed, verify_doc_sync docs to code live check 5/5 match with 0 mismatch, e2e_gate 2 passed 0 failed." width="820" height="383" loading="lazy" decoding="async">
<figcaption>Figure 4. The tests and gates rerun on the morning of December 21. All four mutation cases and both e2e checks passed.</figcaption>
</figure>

## Rule changes land in a hash chain, and the scanner scans itself

CI is where a rule change becomes an approval-gated side effect. In NextSAST's `ci.yml`, the lint job runs a gitleaks secret scan over commit history (`fetch-depth: 0`), compiles every Python file with `py_compile`, and runs pyflakes 3.2.0. The test job runs `pytest tests/` with coverage, then `gate_selftest.py`, then `verify_doc_sync.py --gate`; a merge waits on all of them. The self-scan job runs NextSAST on its own repository, scans IaC, builds an AIBOM and uploads artifacts for 30 days, but a CRITICAL finding only emits a warning. Blocking gates and advisory scans live in separate jobs.

Auditability comes from `compliance/audit_trail.py` and its SHA-256 hash chain. Scan start and complete, finding status changes, false-positive exception requests (`EXCEPTION_REQUEST`), CISO approvals (`EXCEPTION_APPROVED`), policy changes and report exports are appended with the previous entry's hash. I logged three entries in a test run: `verify_integrity()` returned `valid=True`, `chain_length=3` and the last hash `36b58bae3b6c...`. Changing one character in the requester field of entry #2 made the same function return `valid=False` with "entry hash mismatch: #2".

<figure>
<img src="../../assets/2026-12-21/sast-demo-en-1221.png" alt="Terminal capture: NextSAST demo scan and audit chain check. Six sample files produced 42 findings (CRITICAL 29, HIGH 9, MEDIUM 1, LOW 3): auth_vuln.py 12, cloud_vuln.tf 4, crypto_vuln.py 6, k8s_vuln.yaml 5, pii_vuln.py 11, sqli_vuln.py 4. The audit chain shows entries 3, verify_integrity valid=True, chain_length 3; tampering payload entry #2 returns valid=False and entry hash mismatch at #2." width="820" height="238" loading="lazy" decoding="async">
<figcaption>Figure 5. A demo scan over six vulnerable sample files returned 42 findings, and the audit chain caught a one-character edit at entry #2.</figcaption>
</figure>

## What we have not verified

None of my measurements is a precision or recall percentage. I have not measured precision and recall on a labeled corpus of real organizational code. What I confirmed today is that 337 regression tests and 1,396 total tests passed, and that the mutation cases fail when injected. That is why the 42%, 98% and 319% figures Google Cloud cites cannot be copied onto this tool.

The record from December 17 also shows that fixing a rule creates new false positives. The second rescan picked up 119 hits from Promise `reject(`, the variable name `rc2`, and `des` inside music scores; the third and fourth rescans picked up the UI label `Sign-off` and a bank name inside a file name. A patch is finished only after the same corpus is scanned again. Suppressed findings and the two skipped tests each keep their reason in the record.

<aside class="callout" markdown="1">
<span class="callout__label">Sources and links</span>

- Google Cloud blog, Korean edition (2026-11-24) — https://cloud.google.com/blog/ko/products/identity-security/google-2026-gartner-magic-quadrant-siem-leader
- Google Cloud blog, English edition (2026-11-23) — https://cloud.google.com/blog/products/identity-security/google-is-named-a-leader-in-the-2026-gartner-magic-quadrant-for-siem
- Google Cloud agentic SOC overview — https://cloud.google.com/solutions/security/agentic-soc
- IDC Business Value report PDF, cited in the blog post — https://services.google.com/fh/files/misc/idc-bv-google-secops-gemini.pdf
- NextSAST repository — https://github.com/changgi/nextsast
- NextSAST live showcase — https://nextsast.archives.ai.kr/
- Earlier post, December 18: "My Scanner Flagged 22,562 Findings in My Own Repos. I Fixed the Scanner First." — https://changgi.archives.ai.kr/blog/en/posts/my-scanner-flagged-22562.html

The NextSAST figures were measured on the morning of December 21, 2026 KST on NextSAST 7.1.0 (commit `82e978c`). External figures were read from the Google Cloud blog posts. Rules and tests change, so rerun the same commands before quoting the numbers.
</aside>

*External figures in this piece were read directly from the Korean and English editions of the Google Cloud blog on December 21, 2026. The Gartner placement, customer quotes and IDC figures are cited by Google Cloud and are not results of this work. NextSAST figures come from commands run in the repository that day.*
