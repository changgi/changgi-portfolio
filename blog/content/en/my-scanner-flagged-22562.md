---
title: "My Scanner Flagged 22,562 Findings in My Own Repos. I Fixed the Scanner First."
slug: my-scanner-flagged-22562
lang: en
date: 2026-12-18
category: architecture
summary: "A static analyzer I wrote scanned all 239 of my GitHub repositories and returned 22,562 findings. Triaging them showed 93 percent were false positives or informational, and six rounds of fixing the scanner brought the same corpus to 2,856. The 70 real findings stayed at 71."
dek: "When the person who built the scanner scans their own code, two things arrive in one number: defects in the code and defects in the scanner. This is the record of six rescans used to separate them, the evidence that removing false positives did not cost recall, and the 83 findings that vanished quietly the day I changed what got scanned."
tags: ["SAST", "FalsePositives", "RegressionTesting", "SecurityScan", "GitHub"]
og: /blog/og/scanner-fix-en.png
pair: /blog/posts/my-scanner-flagged-22562.html
brief:
  question: "If I point my own scanner at all 239 of my repositories, how many findings come back, and how many are real?"
  answer: "Of 22,562 findings across 239 repos, 93 percent were false positives or informational. Six rounds of fixing the scanner took the same corpus to 2,856, and the 70 real findings stayed at 71."
  audience:
    - "Developers who run or adopt static analysis tools"
    - "Security engineers who report scan numbers to other people"
    - "Solo builders who want one honest pass over every project"
  layers:
    - "L1 — What 22,562 was"
    - "L2 — Each fix makes new noise"
    - "L3 — Baseline and scope"
hook: "My own static analyzer returned 22,562 findings across 239 of my repositories. The first thing I fixed was the analyzer."
linkedin_problem: "A scanner built in-house is judged by its own output. One rule matched 232 of 239 repositories because the pattern lacked a word boundary, and a rule meant to catch leaked secrets flagged the GitHub Actions syntax that hides them, which teaches developers to switch the tool off."
linkedin_points:
  - "First pass over 239 repositories: 22,562 findings, of which 6,932 were confirmed false positives and 6,483 were informational; the 70 real findings and 527 context-dependent ones barely moved after the first patch."
  - "Raising the rule set from 66 to 171 took five repositories from 523 to 8,060 findings, and 95 percent of the increase was defects in the new rules themselves; after fixing 28 of them the same five repositories landed at 573."
  - "Changing the file policy removed 614 findings, including 83 that a human should look at, so policy and rule changes were measured in separate runs instead of one total."
linkedin_lesson: "A scan report needs two lines, what fell and what stayed, because a total that only goes down can be hiding findings you stopped measuring."
hashtags: ["#SAST", "#AppSec", "#FalsePositives", "#StaticAnalysis", "#Engineering"]
---

On the afternoon of December 17 I pointed the static analyzer I wrote, `nextsast`, at all 239 of my GitHub repositories in one run. It returned 22,562 findings.

A number that size invites you to start editing code. I opened the scanner instead. Two hundred thirty-nine repositories do not share one defect, and a single rule that fires in 232 of them is describing a common string, not a common bug.

Six rescans later the total stood at 2,856. What changed across those runs was my own tool and the places it named.

## What one pass over 239 repositories returns

The first run is worth pinning down. The corpus was 239 repositories under `changgi`, 228 public and 11 private. The engine ran L1 `rules_v5` plus 135 Ultra rules in process, with L2 and L3 off. Cloning and scanning took 853 seconds, and no repository failed.

| Severity | First pass |
|---|---:|
| CRITICAL | 3,564 |
| HIGH | 12,369 |
| MEDIUM | 6,621 |
| LOW | 8 |
| **Total** | **22,562** |

Five rules produced most of it.

| Rule | Findings | Repositories |
|---|---:|---:|
| `KR-GOV-KISA-4-03-ASSERT` | 6,269 | 26 |
| `ULTRA-GOV-004` (approval flows) | 3,260 | **232** |
| `KR-GOV-KISA-1-04-XSS-001` | 3,236 | 216 |
| `ULTRA-TLS-002` (plaintext transport) | 2,435 | **229** |
| `ULTRA-PII-KR-005` (bank accounts) | 2,057 | 216 |

The approval rule fired in 232 of 239 repositories. They do not all contain approval code. Without a word boundary, `sign` matches `design`, `signal`, `assign` and `findIndex`.

## Five small defects produced almost all of it

Opening the actual files and lines turned up five defects. Four sat in one regular expression each, and the fifth was in how the engine indexed rules.

| # | Defect | Example | Effect |
|---|---|---|---|
| 1 | Missing word boundary | `DES\s*\(` inside `includes(` | `ULTRA-KR-002` 1,425 to 19 |
| 2 | Safe code read as a violation | `${{ secrets.X }}`, `DES.Create()`, `os.environ` | `ULTRA-SC-002` 73 to 2 |
| 3 | Any digit string is an account | `z-index:2147483000`, `555 0100 200` | `ULTRA-PII-KR-005` 2,057 to 48 |
| 4 | Language filter ignored | a C rule on `delete obj.prop` in `.mjs` | `ULTRA-MEM-002` 58 to 0 |
| 5 | No matched line stored | Ultra findings had empty `line_content` | review cost |

Defects 1 and 4 are the same illness. Writing `languages` on a rule does nothing when the engine copies every rule into `generic`. Repairing 4 dropped rules I never touched: the mobile-number rule went from 770 findings to 76, and the resident-registration rule from 422 to 52. Both are written for `python/java/js/sql` and were running over JSON and YAML data files.

Defect 2 has a different cost. A security tool that calls safe code a violation teaches its user to switch it off. `${{ secrets.X }}` is the correct way to keep a secret out of a GitHub Actions log. `DES.Create()` is the proper .NET call. `os.environ` is how a key stays out of source.

Defect 3 was never about values. Matching an account number by shape alone pulls in CSS `z-index` values, area codes and Unix timestamps.

## The code did not change, and the risk score went from 3.5 to 9.8

The same 239 repositories were measured again after the first patch. The total fell 39 percent to 13,753. Another number moved in the same run.

The average repository risk score, 0 to 100 with higher being safer, went from 3.5 to 9.8. No code changed between those runs. False positives had been inflating the danger.

The triage table shows what the run actually did.

| Verdict | First pass | After first patch |
|---|---:|---:|
| Confirmed false positive (rule behaves against intent) | 6,932 | **137** |
| Mostly false (most samples are normal code) | 7,673 | 5,823 |
| Informational (no security risk) | 6,483 | 6,541 |
| Needs review (risky depending on context) | 527 | **481** |
| Real, low severity | 70 | **71** |
| Untriaged | 877 | 700 |

Confirmed false positives fell 98 percent. Real findings went from 70 to 71, and needs-review went from 527 to 481. That pair is the argument of this post: false positives can be removed without touching recall, provided someone first decides what counts as real.

<figure>
<img src="../../assets/2026-12-18/scan-series.png" alt="Terminal capture: a table summing the scan history file by run. Columns are run name, 239 repositories, findings and average risk score. The first run shows 22,562 findings, followed by 13,753, 3,620 and 2,937, then a rise to 3,683 at the 171-rule baseline and 2,856 in the last run." width="820" height="280" loading="lazy" decoding="async">
<figcaption>All 2,174 lines of the scan history, summed by run. The only run that went up is the one where the rule set changed.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: the four places false positives hide. Pattern lacks a word boundary, so the approval rule drops from 3,260 findings to 9. Value treats safe code as a violation, dropping 73 to 2. Asset scope runs language rules over data files, dropping 770 to 76. Baseline raises the rule set from 66 to 171 and five repositories go from 523 to 8,060 findings, then to 573 once the new rules are fixed.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">False positives hide in four places, and each needs its own repair</text>

  <rect x="26" y="58" width="410" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="84" font-size="12" font-weight="700" fill="#1e293b">1. Pattern: the word boundary</text>
  <text x="44" y="106" font-size="11" fill="#475569">sign inside design, assign, findIndex</text>
  <text x="44" y="126" font-size="11" fill="#7f1d1d">3,260 to 9 (232 repos to 1)</text>
  <text x="44" y="144" font-size="10" fill="#475569">fix: word boundary plus real call forms</text>

  <rect x="464" y="58" width="410" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="482" y="84" font-size="12" font-weight="700" fill="#1e293b">2. Value: safe code as a violation</text>
  <text x="482" y="106" font-size="11" fill="#475569">${{ secrets.X }} is the answer, not the bug</text>
  <text x="482" y="126" font-size="11" fill="#7f1d1d">73 to 2 (literal values only)</text>
  <text x="482" y="144" font-size="10" fill="#475569">fix: exclude env and secret references</text>

  <rect x="26" y="170" width="410" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="196" font-size="12" font-weight="700" fill="#1e293b">3. Asset: which files get scanned</text>
  <text x="44" y="218" font-size="11" fill="#475569">a JS rule ran over JSON and YAML</text>
  <text x="44" y="238" font-size="11" fill="#7f1d1d">770 to 76 (language filter restored)</text>
  <text x="44" y="256" font-size="10" fill="#475569">fix: index only the rule's languages</text>

  <rect x="464" y="170" width="410" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="482" y="196" font-size="12" font-weight="700" fill="#1e293b">4. Baseline: how many rules run</text>
  <text x="482" y="218" font-size="11" fill="#475569">66 rules to 171, on five repositories</text>
  <text x="482" y="238" font-size="11" fill="#b45309">523 to 8,060 to 573</text>
  <text x="482" y="256" font-size="10" fill="#475569">fix: 28 defect types in the new rules</text>

  <rect x="26" y="292" width="848" height="84" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="318" font-size="11" fill="#c9d5e1">Cases 1 and 2 are the scanner being wrong. Cases 3 and 4 change what gets measured.</text>
  <text x="44" y="342" font-size="11" fill="#c9d5e1">A run that changes scope cannot share a column with the run before it, so the policy was toggled off for a second measurement.</text>
  <text x="44" y="364" font-size="10" fill="#7d8da3">That is why 3,551 findings with the policy off and 2,937 with it on both exist</text>
</svg>
<figcaption>The first two places need the defect removed. The last two need the measuring frame changed, and those totals do not belong on the same axis as the earlier ones.</figcaption>
</figure>

## Every rule you fix writes new false positives

The second rescan left 13,753 findings. Opening them showed the remaining defects lived in context rather than in regular expressions.

`innerHTML = ""` is a field being cleared. `http://iiif.io/...` is an IIIF `@context` namespace and not a host anyone talks to. An `assert` inside a test folder is normal code. No pattern can tell those apart from the line alone, so rules gained context filters.

The first patch had also created new false positives of its own. A JavaScript `reject(` call was read as an approval being refused, in 119 places. The variable name `rc2` and the musical string `"des"` were read as RC2 and DES encryption. An area code and a card-shaped number were read as bank accounts. The third rescan added a `Sign-off` button label and a file named after a bank. The fourth added `const approved = true` and the phrase "approval request" in user-visible text.

A patch is finished only when the same corpus has been measured again. Every rescan gets its own run identifier, because reusing the date overwrites the baseline the next comparison depends on.

<!--code:rules/world_class/ultra_rules_engine.py-->
```python
patterns=[
    # A word boundary is required: the old `DES\s*\(` matched `des(` inside `includes(`.
    r'\bDES\s*\(',
    # DES.Create(), DES.new(), DESKeySpec: method and class call forms.
    r'\b(?i:des)(?:\.(?:new|Create|CreateEncryptor|CreateDecryptor|createCipheriv?|encrypt|decrypt)|KeySpec|CryptoServiceProvider)\b',
    # An algorithm name inside a string literal: Cipher.getInstance("DES/ECB/PKCS5Padding").
    # Case sensitive on purpose: the musical "des" is not an encryption call.
    r'["\'](?-i:(?:DES|DESede|TripleDES|3DES|Blowfish|RC4|RC2|ARC4|ARCFOUR))(?:/[\w-]+)*["\']',
```

Those three patterns turned 1,425 findings into 19. The 19 that remain are self-detections: the rule file and its regression tests contain the pattern strings themselves.

<figure>
<img src="../../assets/2026-12-18/sast-commits.png" alt="Terminal capture: twelve commits that fixed false positives. Each subject names the defect type and its size, from the five main defects through the second-round rescans, UI labels, state variables, 21 broken regexes in the new 105 rules, and the full-corpus batch." width="820" height="322" loading="lazy" decoding="async">
<figcaption>One day of false-positive commits. Naming the defect type and its size in the subject keeps the next round from reopening the same place.</figcaption>
</figure>

## I saw 8,060 findings and refused to move the baseline

The third rescan exposed a defect outside the rules. The scan runner replaced the rule list with 171 rules, and the engine kept running 66. `scanner/hybrid_runner.py` had bound the list object when the module was imported.

With the wiring repaired, five repositories went from 523 findings to 8,060 on the same clone. Fifteen times as many. Opening the 7,537 new findings showed 95 percent were defects in the rules I had just switched on.

| Type | Example | Volume |
|---|---|---:|
| Top-level alternation | `console\.error.*req\|res` matched any line containing `res` | 7,152 |
| `.*(?!...)` | `.*` consumed the line, so the guard was always true | 45+26+28 |
| Substring | `AC` plus 32 characters hit lockfile base64 | 13+44+6 |
| Duplicate | two rules counted one line twice | 152 |
| File-level fact judged per line | 34 tool registrations became 34 findings | 34+4+6 |

After fixing 28 rules, the same clone was measured with both rule sets. Five repositories gave 523 findings at 66 rules and 573 at 171, a 9.6 percent difference. The full 239 came in at 3,684 against 4,486.

Two rules produced 60 percent of the remaining 747. One reports error detail returned in a response, 298 cases, and the other reports a CI workflow with no secret-scanning step, 102 cases. Both work as written. The first is mostly a single `str(e)`, and the second describes a missing guard rather than a leak. I lowered both from HIGH to MEDIUM and made 171 rules the baseline. The HIGH increase became 90 findings instead of 420.

## The day I changed the policy, 83 findings left without a note

The third patch flipped the default file policy. Record data dumps under `docs/data`, test paths and the scanner's own fixtures stopped being scanned. That removed 614 findings.

Sorted by verdict, those 614 were 236 mostly-false, 244 untriaged, 51 confirmed false, 52 needs-review and 31 real. Eighty-three of them are findings a person should look at. Most were `pickle.load` calls, `subprocess(shell=True)` calls and f-string SQL inside test folders.

Treating test code as not production risk is a reasonable call. The report from that day still does not contain those 83. A run that changes policy gets measured twice, so 3,551 findings with the policy off and 2,937 with it on both stay on file.

## The scanner read its own knowledge base as vulnerable code

The sixth round dealt with 484 findings inside `nextsast` itself. The cause split three ways: 175 detection patterns and fix examples, 265 lines that needed real improvement, and 44 rule defects.

A scanner whose rule catalog contains `DES(` and `pickle.load(` as examples will find them in its own source. That is correct behaviour and useless output. The snippet catalog moved into data files, both engines began skipping comments and docstrings by the same rule, and source lines can carry a suppression marker.

```python
x = os.system(cmd)                    # nextsast:ignore
PATTERN = r"eval\s*\("                # nextsast:ignore KR-GOV-KISA-1-02-CODE-001 - rule definition
# nextsast:ignore-file - vulnerable example catalog (within the first 20 lines)
```

484 findings became 0. The full corpus went from 3,683 to 2,856, a 22.5 percent drop, with CRITICAL from 405 to 201 and HIGH from 2,039 to 1,736. Sixty-one repositories improved, 178 stayed level, and none got worse.

<figure>
<img src="../../assets/2026-12-18/sast-regression.png" alt="Terminal capture: running the false-positive regression test file. A dotted progress line is followed by 276 passed in 0.38s." width="820" height="114" loading="lazy" decoding="async">
<figcaption>276 regression tests, each pairing zero false positives with the real vulnerable sample still being caught. Run again today at the fourth-round commit.</figcaption>
</figure>

Each regression test bundles two claims about one defect. Normal code in, zero findings out. The vulnerable sample for the same rule, still caught. Four severity tests joined in the fifth round for 280, and the full suite stood at 1,396 passing tests in the sixth round.

<figure>
<svg viewBox="0 0 900 340" role="img" aria-label="Diagram: totals across six rescans of the same 239 repositories. First pass 22,562 findings, first patch 13,753, second 3,620, third 2,937, 171-rule baseline 3,683, sixth round 2,856. Bar length follows the count, and only the rule-set change rises.">
  <rect x="0" y="0" width="900" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">239 repositories, one engine, six totals</text>

  <text x="26" y="76" font-size="11" fill="#334155">First pass</text>
  <rect x="150" y="62" width="560" height="20" rx="3" fill="#b91c1c"/>
  <text x="722" y="77" font-size="11" font-weight="700" fill="#7f1d1d">22,562</text>

  <text x="26" y="116" font-size="11" fill="#334155">Patch 1</text>
  <rect x="150" y="102" width="341" height="20" rx="3" fill="#c2410c"/>
  <text x="503" y="117" font-size="11" font-weight="700" fill="#9a3412">13,753</text>

  <text x="26" y="156" font-size="11" fill="#334155">Patch 2</text>
  <rect x="150" y="142" width="90" height="20" rx="3" fill="#b45309"/>
  <text x="252" y="157" font-size="11" font-weight="700" fill="#92400e">3,620</text>

  <text x="26" y="196" font-size="11" fill="#334155">Patch 3</text>
  <rect x="150" y="182" width="73" height="20" rx="3" fill="#a16207"/>
  <text x="235" y="197" font-size="11" font-weight="700" fill="#854d0e">2,937</text>

  <text x="26" y="236" font-size="11" fill="#334155">171 rules</text>
  <rect x="150" y="222" width="91" height="20" rx="3" fill="#1d4ed8"/>
  <text x="253" y="237" font-size="11" font-weight="700" fill="#1e3a8a">3,683</text>
  <text x="300" y="237" font-size="10" fill="#1e3a8a">66 rules to 171, the only run that rose</text>

  <text x="26" y="276" font-size="11" fill="#334155">Round 6</text>
  <rect x="150" y="262" width="71" height="20" rx="3" fill="#166534"/>
  <text x="233" y="277" font-size="11" font-weight="700" fill="#14532d">2,856</text>

  <line x1="150" y1="300" x2="710" y2="300" stroke="#94a3b8"/>
  <text x="150" y="322" font-size="10" fill="#475569">0</text>
  <text x="690" y="322" font-size="10" fill="#475569" text-anchor="end">22,562</text>
</svg>
<figcaption>One bar per run. By the last round 61 repositories had fewer findings, 178 were unchanged, and none had more.</figcaption>
</figure>

## What six rescans still leave open

The 1,291 XSS findings that remain cannot be reduced without value tracking. A variable is assigned in 321 of them, the value arrives on the next line in 322, a template in 264 and an expression in 255. Widening the list of sanitizer names would hide risk rather than measure it.

The second report proposed excluding 187 findings wrapped in `trustedHtml(...)`, and I implemented that at first, dropping XSS from 1,295 to 1,102. Opening the implementation showed a Trusted Types policy that returns the string unchanged. Assigning its output to `innerHTML` is a real XSS. I reverted the change, which put the count back at 1,291, and locked the decision with a test.

Untriaged findings fell from 788 to 30. Each verdict now stores its evidence as repository, file and line, and 30 still have none.

- First pass: 22,562 findings (CRITICAL 3,564, HIGH 12,369, MEDIUM 6,621, LOW 8)
- Sixth round: 2,856 findings (CRITICAL 201, HIGH 1,736, MEDIUM 312, LOW 394, INFO 213)
- Confirmed false positives 6,932 to 137, real 70 to 71, needs-review 527 to 481
- Average risk score 3.5 to 61.6; 61 repositories down, 178 level, 0 up
- Regression tests 276 at the fourth-round commit, rerun today; full suite 1,396 passing at the sixth round
- Clone and scan time 853 seconds on the first pass, 586 on the sixth

Some values stay uncertain. The 66-rule baseline ran at 14:33 and the final 171-rule run later that evening, so commits landed in between and the 66-rule side carries about 20 findings of drift. Only the five-repository pilot, measured on one clone, compares the two rule sets exactly.

A report written on a day the scanner changed needs two lines: what fell, and what stayed. With only the first line, the next reader treats a quiet repository as a safe one.

---

- Full scan summary: `deliverables/security-scans/2026-12-17/SUMMARY.md`
- Before and after by round: `deliverables/security-scans/2026-12-17/BEFORE_AFTER.md`
- Scan history, 2,174 lines: `deliverables/security-scans/history/scan_history.jsonl`
- The tool: https://github.com/changgi/nextsast (public to the fourth-round commit `74a14f6`)
- Previous post: All 39 Pages Returned 200. My Auditor Reported Four Broken Links. — https://changgi.archives.ai.kr/blog/en/posts/audit-found-my-checker.html
