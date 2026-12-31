---
title: "The Gate Now Sits in 57 of 58 Repos. How Do You Know It Actually Stops?"
slug: gate-selftest-21-repos-57-of-58
lang: en
date: 2026-12-31
category: architecture
summary: "On 2026-12-31 at 05:57 KST a gate_selftest.py harness and a per-repo spec went into 21 repositories. The 84 cases (21 clean + 63 injected defects, 41 distinct mutations) passed 4/4 locally and all 21 CI runs returned success. The registry count for gate-selftest went from 36 to 57 of 58, but the commit that would add the self-test step to each CI workflow was refused in all 21 repos because the GitHub App lacks workflows permission."
dek: "A registry counts a gate when the file exists. Here is what 57 of 58 says, and what it does not say."
tags: ["CI", "Gate", "Mutation Test", "GitHub Actions", "Registry"]
og: /blog/og/gate-selftest-21-en.png
pair: /blog/posts/gate-selftest-21-repos-57-of-58.html
brief:
  question: "When the registry says 57 of 58 repos carry a gate, how do you know the gate actually stops a defect?"
  answer: "A gate_selftest harness that injects defects went into 21 repos: 84 cases (21 clean + 63 injected) passed 4/4 locally and 21/21 CI runs were green. The CI step that runs it is pending in all 21 (workflows permission)."
  audience:
    - "Developers who attach CI gates repo by repo"
    - "Anyone who has seen a green gate and doubted it checked anything"
    - "Teams counting gate coverage in a registry"
  layers:
    - "L1 — 57/58 counts file presence"
    - "L2 — 84 injected-defect cases"
    - "L3 — CI step blocked (workflows)"
hook: "The registry said gate-selftest now covers 57 of 58 repositories. I had just added the harness to 21 repos and ran 84 cases: 21 clean, 63 with a defect injected. All passed. Then the CI step that would run it was refused in all 21."
linkedin_problem: "A registry can count a gate because the file exists in the repo's scripts folder. That is how gate-selftest moved from 36 to 57 of 58 repos on 2026-12-31. A file is not enforcement, so the same morning I attached a mutation harness to 21 repositories: it injects a real defect into a rule the unit tests guard, runs the gate, and restores the original bytes by sha256. 84 cases across 21 repos, 41 distinct mutations."
linkedin_points:
  - "84 cases = 21 clean + 63 injected defects (41 distinct mutations). Every repo passed 4/4 locally and all 21 CI runs were success with a matching headSha. The harness is byte-identical in all 21 repos (sha256 ff9b30ac...)."
  - "The mutation has to hit a rule the tests actually guard. Path-traversal mutations passed on 4 agent repos, so those were replaced with domain rules. On one repo the URL guard has two layers and both had to be removed in one case."
  - "All 21 CI runs are green, but none of them ran gate_selftest. The step insert was refused with 'refusing to allow a GitHub App to create or update workflow .github/workflows/ci.yml without workflows permission'. The 21 patched ci.yml files are archived in _ci_gate_workflow/ with a 288-line diff."
linkedin_lesson: "Coverage counted by file presence answers a different question from coverage counted by execution. Keep the two numbers apart in the report."
hashtags: ["#CI", "#MutationTesting", "#GitHubActions", "#Engineering", "#Quality"]
---

On December 31 at 05:55 KST I rebuilt the project registry. The gate-selftest column moved from 36 repositories to 57. That matches the doc-sync gate count, measured by pulling the `scripts/` listing of 249 repositories again.

The number alone looks like a filled gap. The registry decides that a repo has gate-selftest when `scripts/gate_selftest.py` and `scripts/gate_selftest.json` exist in its `scripts/` folder. A file can sit there while the gate catches nothing, and the green mark stays the same.

This post records the morning I attached the same harness to 21 repositories and tried to make each gate stop by putting a real defect in front of it. It also records one thing that is still missing in all 21: the CI step that would run the gate.

## The registry counts a gate when a file exists

The source for the gate column is `deliverables/project-registry/data/gate-scripts.json`. For each repository it stores the list of file names in the `scripts/` tree, and `build_registry.py` fills the gate-selftest column when `gate_selftest.py` appears in that list. The list refreshed at 05:55 KST on 2026-12-31 covered 249 repositories.

| Item | Value |
|---|---:|
| Repositories with a `scripts/` listing | 249 |
| Repositories with `gate_selftest.py` | 57 |
| Repositories with `verify_doc_sync.py` | 57 |
| doc-sync present, gate-selftest missing | 0 |
| gate-selftest before this batch (same report) | 36 |

The 57 is a direct count from today's gate-scripts.json. The previous value of 36 comes from the 05:57 batch report; I could not recount it because no snapshot of the earlier registry was kept.

The 58th seat belongs to `archive-tools`, which stays untouched until its review ends. It has no `scripts/` folder and was not among the 21 repositories. The 21 split into two groups: 11 repos for the ten-taesanji project family and its hub, and 10 job-agent repositories.

## A gate proves itself only when a defect is put in front of it

The `gate_selftest.py` attached to each repository is a negative (mutation) harness. A case in the spec JSON walks this loop: back up the original bytes, apply a mutation to break a file, run the gate command, compare the outcome with the expectation, and finally restore the original bytes. After restoring it checks the sha256. When the directory is a git repository it also compares `git status --porcelain` before and after, so a test cannot leave the tree dirty.

The harness docstring carries this line: a checker that is always green is decoration, not a checker. A deleted rule or a regex that no longer matches still leaves the light green.

A case comes as a pair: one clean case and three defect-injection cases. The clean case confirms that untouched input passes. The other three remove a real rule or change a single value to see whether the unit tests turn red.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="Diagram: one loop of gate_selftest. Step 1 backs up the original bytes and applies a mutation: find/replace, write, append or delete, and a case fails when the target string is missing. Step 2 runs the gate command without a shell, as an argument list. Step 3 compares exit zero or nonzero, output_has, output_not_has, pattern and max_seconds. Step 4 restores the original bytes and checks sha256 and git status. A case is one clean plus three injected defects, 21 repositories times four is 84 cases and 41 distinct mutations.">
  <rect x="0" y="0" width="900" height="430" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">One loop of gate_selftest: break it, run it, restore it by hash</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">harness sha256 ff9b30ac... identical in 21 repos · 2026-12-31 05:57 KST · spec gate_selftest.json</text>

  <rect x="16" y="70" width="208" height="150" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="28" y="94" font-size="12.5" font-weight="700" fill="#0f766e">1. Back up, mutate</text>
  <text x="28" y="116" font-size="10.5" fill="#0f172a">Keep the original bytes</text>
  <text x="28" y="134" font-size="10.5" fill="#0f172a">find/replace · write · append</text>
  <text x="28" y="152" font-size="10.5" fill="#0f172a">delete: one way to break it</text>
  <text x="28" y="172" font-size="10.5" fill="#475569">Missing target string</text>
  <text x="28" y="188" font-size="10.5" fill="#475569">fails the case at once</text>

  <rect x="232" y="70" width="208" height="150" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="244" y="94" font-size="12.5" font-weight="700" fill="#0f766e">2. Run the gate</text>
  <text x="244" y="116" font-size="10.5" fill="#0f172a">No shell, an argument list</text>
  <text x="244" y="134" font-size="10.5" fill="#0f172a">{py} is the current python</text>
  <text x="244" y="152" font-size="10.5" fill="#0f172a">Python: unittest discover</text>
  <text x="244" y="170" font-size="10.5" fill="#0f172a">Node: node --test</text>
  <text x="244" y="188" font-size="10.5" fill="#475569">per-case timeout 120-180 s</text>

  <rect x="448" y="70" width="208" height="150" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="460" y="94" font-size="12.5" font-weight="700" fill="#0f766e">3. Compare</text>
  <text x="460" y="116" font-size="10.5" fill="#0f172a">exit zero: clean case</text>
  <text x="460" y="134" font-size="10.5" fill="#0f172a">exit nonzero: injected case</text>
  <text x="460" y="152" font-size="10.5" fill="#0f172a">output_has · output_not_has</text>
  <text x="460" y="170" font-size="10.5" fill="#0f172a">pattern · max_seconds</text>
  <text x="460" y="188" font-size="10.5" fill="#475569">Any mismatch fails the case</text>

  <rect x="664" y="70" width="220" height="150" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="676" y="94" font-size="12.5" font-weight="700" fill="#0f766e">4. Restore and check</text>
  <text x="676" y="116" font-size="10.5" fill="#0f172a">Put the original bytes back</text>
  <text x="676" y="134" font-size="10.5" fill="#0f172a">and compare the sha256</text>
  <text x="676" y="152" font-size="10.5" fill="#0f172a">git status --porcelain before/after</text>
  <text x="676" y="172" font-size="10.5" fill="#475569">A failed restore is exit 1 too</text>
  <text x="676" y="188" font-size="10.5" fill="#475569">finally removes the mutation</text>

  <rect x="16" y="238" width="868" height="40" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="30" y="263" font-size="11.5" fill="#0f172a">One case = 1 clean (expect green) + 3 injected defects (expect red) · 21 repos x 4 = 84 cases = 21 clean + 63 injected · 41 mutations</text>

  <rect x="16" y="290" width="424" height="56" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="28" y="312" font-size="11" font-weight="700" fill="#0f172a">11 taesanji repos</text>
  <text x="28" y="332" font-size="10.5" fill="#475569">7 Python unittest (3 run a JS engine through QuickJS) · 4 node --test</text>

  <rect x="460" y="290" width="424" height="56" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="472" y="312" font-size="11" font-weight="700" fill="#0f172a">10 job-agent repos</text>
  <text x="472" y="332" font-size="10.5" fill="#475569">all node --test · runbook Q1 · learning gate · 3 domain rules each</text>

  <text x="24" y="376" font-size="10.5" fill="#64748b">A gate that misses the defect fails the case. The clean case exists so a gate that is always red cannot look good.</text>
  <text x="24" y="398" font-size="10.5" fill="#64748b">21 repos PASS 4/4 locally · 21 pushed commits · 21 CI runs success · each commit touches only two scripts files</text>
</svg>
<figcaption>Figure 1. For every case the harness backs up, mutates, runs, judges and restores, then confirms by hash that the file is back to its original bytes.</figcaption>
</figure>

The 21 repositories received 84 cases in total, with 41 distinct mutations between them. The harness is the same bytes in every repo (sha256 `ff9b30ac...`). In the spec, `why` states which rule the case targets and `mutations` carries the exact find and replace strings.

| Item | Value |
|---|---:|
| Repositories updated | 21 (11 taesanji + 10 job agents) |
| Cases | 84 (21 clean + 63 injected) |
| Distinct mutations | 41 |
| Harness sha256 | `ff9b30ac...` same in 21 repos |
| Local self-test | PASS 4/4 in all 21 |
| Pushed commits | 21 (`scripts/gate_selftest.py` and `scripts/gate_selftest.json`) |
| CI runs | 21 success, headSha matched on re-check |

## A mutation has to hit a rule the tests actually guard

A mutation placed at random tells you little. It has to aim at a rule the repository's unit tests defend. The first design used the path-traversal guard in four agent repos. Removing the single 403 guard line in `server/server.mjs` left all four test suites exiting 0. Their tests did not hold that guard at all.

Those four repos switched to domain mutations. `filing-check-agent` removes the missing-document verdict (`if (!doc.submitted)`), `grant-radar-agent` removes the closed-deadline verdict (`ann.daysLeft < 0`), `night-oncall-agent` removes the production-environment check (`ev.env === 'production'`), and `revision-guard-agent` zeroes the count of negated words.

`dongne-yeonyeok` keeps its URL scheme guard in two layers, so removing one line still passed the tests. Turning the tests red needed two mutations in one case: the regex check and the protocol check. On `taesanji-10` the arrow mutation initially hit only one project's data; I widened it to cover all ten project records.

| Repository | Injected defect | Rule that breaks |
|---|---|---|
| `malro-sincheongseo` | drop the `signature_missing` branch | attachment signature check (7 rejection reasons) |
| `gonggae-panjeong` | drop the personal-information partial-disclosure branch | partial disclosure verdict |
| `binjanjigi-pyeonji` | `[:k]` to `[:1]` | top-k candidate recall |
| `jumal-girokgwan` | token-mismatch exclusion `return 0` to `return 1` | 43 channels, 24 scenarios |
| `gyosil-jilmunpan` | `THRESHOLD` 0.25 to 0.99 | question clustering |
| `minwon-annae-mun` | unknown label instead of the unclassified label | repeated-civil-complaint classification |
| `dongne-yeonyeok` | remove both URL scheme guards | `isValidUrl` |
| `taesanji-10` | add `document.body.innerHTML` to `app/app.js` | innerHTML ban |
| `care-schedule-agent` | learning gate `passed = true` | rejection-reason learning rule |
| `revision-guard-agent` | `const arrow = null` | revision arrow instruction parsing |

Some mutations repeat across repos. Nine of the ten job agents flip the runbook's quietly-pass rule (Q1) to alert. All ten set the learning gate's regression condition (`misses === 0 && fpAfter < fpBefore`) to always true. Six keep the path-traversal 403 guard mutation.

## All 21 CI runs are green, and none of them ran the gate

All 21 CI runs on the pushed commits returned success. I reopened each one with `gh run view` today and confirmed that the conclusion is success and that the headSha matches the commit. The earliest run is 52837806857 (`malro-sincheongseo`) and the latest is 52837962181 (`upgrade-impact-agent`), the two ends of the batch.

That green covers the unit tests, the document-number check (`verify_doc_sync.py --gate`) and the HTTP 200 check. `gate_selftest.py` does not run inside CI yet.

For each repository I prepared a change that adds the self-test step after the document-number step in `.github/workflows/ci.yml` and committed it locally. The push was refused in all 21 with the same line.

```text
refusing to allow a GitHub App to create or update workflow .github/workflows/ci.yml without workflows permission
```

The cause is the GitHub App token used for this work: it has no `workflows` write permission. A commit carrying only the two scripts files went through normally. The patched workflows are archived as `work-gate-batch6/_ci_gate_workflow/<repo>.ci.yml` (21 files) and a combined patch, `all_ci_gate.diff` (288 lines).

<!--code:work-gate-batch6/_ci_gate_workflow/all_ci_gate.diff - step names in the file are Korean; translated for this page-->
```yaml
       - name: Document number check
         run: python3 scripts/verify_doc_sync.py --gate
 
+      - name: Gate self-test (injected defect: does it stop?)
+        run: python3 scripts/gate_selftest.py
+
       - name: Static server 200 check
```

Pulling `ci.yml` from main today shows that in `binjanjigi-pyeonji` the step after the document-number check is the static-server check, with no self-test between them. On the same branch, `scripts/gate_selftest.py` hashes to the same sha256 as the harness in the other 20 repos. The gate file is in the repository. The line that calls it is not.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram: the three layers behind the registry's 57 of 58. Layer 1, file presence, is 57 of 58 repos. Layer 2, local self-test, is 21 of 21 repos PASS 4/4. Layer 3, CI workflow step, is 0 of 21 because the GitHub App workflows permission was refused; the 21 patched files and all_ci_gate.diff wait in the _ci_gate_workflow folder.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Which layer does the registry's 57 of 58 speak for?</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-31 05:55 KST gate-scripts.json · 249 repos · 58 seats for the gate pair</text>

  <text x="24" y="100" font-size="11.5" font-weight="700" fill="#0f172a">1. File presence</text>
  <text x="24" y="116" font-size="10" fill="#64748b">HEAD:scripts/gate_selftest.py</text>
  <rect x="210" y="82" width="600" height="28" rx="5" fill="#e2e8f0"/>
  <rect x="210" y="82" width="590" height="28" rx="5" fill="#0f766e"/>
  <text x="822" y="101" font-size="12" font-weight="700" fill="#0f766e">57 / 58</text>

  <text x="24" y="160" font-size="11.5" font-weight="700" fill="#0f172a">2. Local self-test</text>
  <text x="24" y="176" font-size="10" fill="#64748b">the 21 repos updated here</text>
  <rect x="210" y="142" width="600" height="28" rx="5" fill="#0f766e"/>
  <text x="822" y="161" font-size="12" font-weight="700" fill="#0f766e">21 / 21</text>

  <text x="24" y="220" font-size="11.5" font-weight="700" fill="#b91c1c">3. CI workflow step</text>
  <text x="24" y="236" font-size="10" fill="#64748b">inside ci.yml on every push</text>
  <rect x="210" y="202" width="600" height="28" rx="5" fill="#fee2e2" stroke="#b91c1c" stroke-dasharray="5 4"/>
  <text x="822" y="221" font-size="12" font-weight="700" fill="#b91c1c">0 / 21</text>

  <rect x="16" y="258" width="868" height="40" rx="8" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="30" y="283" font-size="11" fill="#991b1b">GitHub App workflows permission refused · refusing to allow a GitHub App to create or update workflow .github/workflows/ci.yml</text>

  <rect x="16" y="306" width="868" height="34" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="30" y="328" font-size="10.5" fill="#0f172a">Archived: _ci_gate_workflow/&lt;repo&gt;.ci.yml x21 + all_ci_gate.diff (288 lines) · main's ci.yml has no step yet (checked today)</text>
</svg>
<figcaption>Figure 2. The registry's 57 of 58 counts layer 1 only. The local self-test passed in all 21 repos; layer 3, the CI step, is empty in every one of the 21.</figcaption>
</figure>

So 57 of 58 means the file exists and the local self-test passes. It does not mean a gate runs on every push in CI. That distinction matters more than the number that changed today.

## Write a same-size mutation in the same second and Python runs stale bytecode

Re-running the harness on a fresh clone today surfaced a failure the batch report did not have. I cloned `binjanjigi-pyeonji` again (HEAD `0e87f00`) and ran `python3 scripts/gate_selftest.py` in the clone.

| Run | Condition | Result |
|---|---|---|
| 1 | no `__pycache__` | 4/4 PASS |
| 2 | immediately again | 3/4, `topk-truncated` exit 0 |
| 3 | `__pycache__` deleted | 4/4 PASS |

On run 2 the `topk-truncated` case saw all 12 unit tests finish OK after the mutation. The mutation replaces `sorted_candidates(blank)[:k]` with `[:1]`, a one-line edit that keeps the character count identical. CPython validates a .pyc by the source's modification time in whole seconds and its size. Writing a file of the same size in the same second as the .pyc created on run 1 leaves the cache valid, and the interpreter executes bytecode from the untouched source.

```bash
git clone --depth 1 https://github.com/changgi/binjanjigi-pyeonji.git
cd binjanjigi-pyeonji
find . -name __pycache__ -type d -exec rm -rf {} +
python3 scripts/gate_selftest.py   # 4/4 PASS
python3 scripts/gate_selftest.py   # 3/4 - topk-truncated exit 0 (same second, same size)
```

The test suite in this repo finishes in under 0.001 s, so runs 1 and 2 land in the same second. A repository with slower tests would rarely hit the same second, which is my guess rather than a measurement. What I confirmed today is narrower: the failure reproduces on this repo when the harness runs twice back to back, and deleting `__pycache__` makes it go away.

The `why` text in this repo's spec asks whether 14 unit tests are green, while `tests/test_engine.py` holds 12 tests today. The mutation targets and the expectations are unchanged.

## So what does 57 of 58 promise?

Counting what changed today: one harness and 21 per-repo specs exist, 21 commits and 21 CI runs finished green, and the registry column reads 57 of 58. In each repo `python3 scripts/gate_selftest.py` exits 4/4 (with the .pyc exception above when run twice in a row), and `verify_doc_sync.py --gate` passes in all 21.

What it does not promise belongs in the same paragraph. The CI step is 0 of 21. The registry column is counted from file presence, so it cannot tell whether CI ever runs the file. `archive-tools` stays in the 58th seat, frozen for its review.

There are two ways forward. Give the GitHub App the `workflows` write permission and re-push the 21 archived `ci.yml` files, or commit those 21 files through the browser editor with separate approval. Until then, 57 of 58 means the gate lives in the repo and catches defects locally.

## What I measured and what I could not

Measured: the 05:55 KST gate-scripts.json of 2026-12-31 lists 249 repositories, 57 with `gate_selftest.py`, 57 with `verify_doc_sync.py`, and 0 with doc-sync only. The 21 commits and 21 CI runs in `work-gate-batch6/GATE21_REPORT.md` were reopened with `gh run view` today: conclusion success, headSha matched. The harness sha256 is identical in 21 repos. On a fresh clone run 1 gave 4/4, run 2 gave 3/4, and run 3 after removing `__pycache__` gave 4/4. Main's `ci.yml` has no self-test step, and main's `scripts/gate_selftest.py` hashes to the shared harness.

Not checked: the previous value of 36 comes from the same batch report because no earlier registry snapshot exists. How many seconds the step adds in CI is something to measure on the day it is wired. Whether the .pyc condition appears in the other Python repos was not reproduced there.

<figure>
<img src="/blog/assets/2026-12-31/gate-selftest-en-1231.png" alt="Terminal capture: the standard gate rollout report at 2026-12-31 05:57 KST. gate_selftest.py 36 to 57 of 58, matching doc-sync 57, last one archive-tools frozen. doc-sync present, gate-selftest missing 0. Harness sha256 ff9b30ac... same in 21 repos, 21 commits, 21 CI runs success. Per-repo PASS 4/4: binjanjigi-pyeonji 0e87f00 CI 52837897774, malro-sincheongseo 33346c9 CI 52837806857, care-schedule-agent 85d042f CI 52837902212. All 21 repos, 84 cases = 21 clean + 63 injected, 41 distinct mutations. CI workflow step: GitHub App refused workflows permission 21/21, refusing to allow a GitHub App to create or update workflow .github/workflows/ci.yml without workflows permission, archived _ci_gate_workflow/repo.ci.yml x21 + all_ci_gate.diff." width="820" height="482" loading="lazy" decoding="async">
<figcaption>Figure 3. The 05:57 KST report on 2026-12-31: 21 repos, 84 cases, 21 green CI runs, and the CI workflow step held back by the workflows permission refusal.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

Between 05:55 and 05:57 KST on 2026-12-31 I read gate-scripts.json and GATE21_REPORT.md again. At 08:40-08:50 KST the same day I reopened all 21 CI runs with `gh run view` (conclusion success, headSha matched) and cloned `binjanjigi-pyeonji` fresh to run gate_selftest three times: 4/4, 3/4, 4/4. Main's `ci.yml` goes from the document-number step straight to the static-server check, and main's `scripts/gate_selftest.py` has the shared sha256 `ff9b30aca325af8c...`. No repository code was changed for this post.

</aside>

---

**References**

- Korean edition (same figures, Korean text): https://changgi.archives.ai.kr/blog/posts/gate-selftest-21-repos-57-of-58.html
- Earlier post — Handing a Repository to an Agent? Why PRODUCT.md and verify Have to Be Gates: https://changgi.archives.ai.kr/blog/en/posts/agentic-repo-standard.html
- Earlier post — What Separates People Who Use AI Well From People You Can Trust With a Verdict?: https://changgi.archives.ai.kr/blog/en/posts/who-checks-the-green-check.html
- GitHub Docs — Choosing permissions for a GitHub App: https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app
- GitHub Docs — Workflow syntax for GitHub Actions: https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions
- Python Docs — Cached bytecode invalidation: https://docs.python.org/3/reference/import.html#cached-bytecode-invalidation
- Wikipedia — Mutation testing: https://en.wikipedia.org/wiki/Mutation_testing
