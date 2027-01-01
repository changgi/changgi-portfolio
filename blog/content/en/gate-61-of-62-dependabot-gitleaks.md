---
title: "The Gate Is in 61 of 62 Repos. Why Did the Secret Scan Fail Only on Dependabot PRs?"
slug: gate-61-of-62-dependabot-gitleaks
lang: en
date: 2027-01-02
category: architecture
summary: "Between 04:38 and 04:42 KST on 2027-01-02 six draft pull requests were merged and the standard gate pair moved from 57 of 62 repositories to 61 of 62. In all four repositories scripts/gate_selftest.py on main is blob 44ad24f4, 19,316 bytes; the one remaining seat is the frozen repository archive-tools. Only kara-project #2 was refused by GitHub App workflow permissions because a 3-way merge altered ci.yml, so it was merged in the owner's browser session. On the same night secret scan steps failed 15 times on five dependabot pull requests in two private repositories. The cause was that gitleaks-action calls the pull request commits API unconditionally on pull_request events and the token lacked pull_requests: read. A patch adds that read scope to three workflows in each repository."
dek: "A gate attached to a repository still has to land on main, and once there it has to run on the pull requests dependabot opens. Both blocks this morning sat at token permissions."
tags: ["GitHub Actions", "CI", "Permissions", "Dependabot", "Gate"]
og: /blog/og/gate-61-62-en.png
pair: /blog/posts/gate-61-of-62-dependabot-gitleaks.html
brief:
  question: "After the gate reached 61 of 62 repos, why did the secret scan fail only on dependabot pull requests?"
  answer: "Dependabot PR runs get a read-only token, and gitleaks-action calls the PR commits API unconditionally, so it needs pull_requests: read. Six merged draft PRs first took the gate from 57 to 61 of 62."
  audience:
    - "Maintainers whose dependabot pull requests turned red overnight"
    - "Developers using the default GITHUB_TOKEN on private repositories"
    - "Anyone who wants the smallest workflow permission that passes"
  layers:
    - "L1 — six merges: 57 to 61 of 62"
    - "L2 — dependabot token is read-only"
    - "L3 — one read scope, 3 workflows"
hook: "At 04:38 KST on Jan 2 I merged six draft pull requests and the gate pair went from 57 of 62 repositories to 61 of 62. That same night, the secret scan inside dependabot pull requests had been failing in two private repos. Fifteen red runs, one error: Resource not accessible by integration."
linkedin_problem: "Merging six draft PRs took the standard gate pair from 57 to 61 of 62 repositories. The same night, five dependabot pull requests in two private repositories (korus-records #7-#9, kyle-song #7-#8) had failing secret scan steps across ci, deploy and security workflows: 15 failed runs, all with Resource not accessible by integration and x-accepted-github-permissions: pull_requests=read."
linkedin_points:
  - "The default GITHUB_TOKEN on a private repo grants Contents, Metadata and Packages read only, and a dependabot-triggered pull_request run gets that read-only token. gitleaks-action v3 calls GET /repos/{owner}/{repo}/pulls/{n}/commits unconditionally at line 161 before the GITLEAKS_ENABLE_COMMENTS check at line 187, so disabling comments cannot help. Push runs on the same branch pass because the action makes no API call on push."
  - "The fix is read access, not write: job-level permissions {contents: read, pull-requests: read} on ci.yml and security.yml, and one pull-requests: read line under the existing top-level contents: write in deploy.yml. Eleven lines per repository across three workflows. The action only issues two GET calls; a leak still fails the job through the summary, SARIF artifact and exit code 1."
  - "Direct evidence that the permissions key reaches a dependabot token: notification-server PR #8 (dependabot, upload-artifact 4 to 7) declares pull-requests: write on its Auto Label job, the token block in run 53062618446 shows PullRequests: write, and the job succeeded. A public repo, korea-archive-mcp PR #558, ran the same gitleaks-action v3 green."
linkedin_lesson: "A green check on push says nothing about the pull_request event, and a missing read scope fails closed in one line. Give the token the exact scope the action asks for in its error message."
hashtags: ["#GitHubActions", "#CICD", "#Dependabot", "#Security", "#Permissions"]
---

At 04:35 KST on January 2 the merge of six draft pull requests opened the day before was approved. Between 04:38 and 04:42 all six went into main one after another, and the standard gate pair moved from 57 of 62 repositories to 61 of 62. The same night, secret scan steps were failing with a permission error on five dependabot pull requests in two private repositories. The two pieces of work are independent, and both stopped at the same boundary: what the token is allowed to do.

This post covers the six merges that took the gate to 61 of 62, the one merge that the GitHub App refused and had to be finished in the browser, and why gitleaks-action demands `pull_requests: read` on dependabot pull requests in private repositories.

## Six merges took the gate from 57 of 62 to 61 of 62; one seat is a frozen repository

The registry snapshot before the merge was taken at 04:12 KST. Of 276 repositories, 62 had `.github` workflows, and 57 of those carried `scripts/gate_selftest.py`. The five without it were `archive-tools`, `holding-rights`, `kara-project`, `notification-server` and `reading-desk`. I recounted those figures from the registry data (`repo-layout.json` and `gate-scripts.json`) to confirm them.

The six merged pull requests are below. Before each merge I re-checked CI as SUCCESS and the state as `MERGEABLE/CLEAN`, then ran `gh pr ready`, a squash merge and branch deletion.

| Repository | PR | Content | Merge commit | main push CI |
| --- | --- | --- | --- | --- |
| notification-server | #13 | NextSAST fixes, 11 files +217/−31, 7 regression tests | `23bc945` | 53189202657 success |
| notification-server | #14 | gate_selftest 6 cases · 102 gate tests | `9906566` | 53189247354 success |
| kara-project | #1 | fixed PostgreSQL password → `kara_ci_${{ github.run_id }}` | `1cfdb5c` | 53189270303 success |
| kara-project | #2 | gate_selftest 4 cases · merged in browser | `8022843` | 53189471994 success |
| holding-rights | #2 | gate_selftest 4 cases | `a331821` | 53189520685 success |
| reading-desk | #2 | gate_selftest 4 cases | `cb34756` | 53189539415 success |

At 04:58 I read `scripts/gate_selftest.py` from the four `main` branches through the GitHub API. All four are blob `44ad24f4` (44ad24f433dec9e666e3fa5200cb33ba88e4aa08), 19,316 bytes, identical to the canonical harness. `archive-tools` returns 404: it has no `scripts/` folder and stays untouched until its review ends. That leaves 61 of 62.

<figure>
<img src="/blog/assets/2027-01-02/gate-61-62-en-0102.png" alt="Terminal capture: six draft PRs merged 2027-01-02 04:38 to 04:42 KST. notification-server #13 23bc945 run 53189202657 ok, notification-server #14 9906566 run 53189247354 ok, kara-project #1 1cfdb5c run 53189270303 ok, kara-project #2 8022843 run 53189471994 ok (browser merge), holding-rights #2 a331821 run 53189520685 ok, reading-desk #2 cb34756 run 53189539415 ok. Gate pair 57/62 to 61/62, scripts/gate_selftest.py blob 44ad24f4 19,316 bytes identical in four. One seat left: archive-tools, frozen." width="820" height="362" loading="lazy" decoding="async">
<figcaption>Figure 1. The six merges between 04:38 and 04:42 and their six main push CI runs. The gate pair went from 57 of 62 to 61 of 62.</figcaption>
</figure>

## The gate self-test injects a defect into a rule each repository's tests already guard

The `scripts/gate_selftest.py` attached to the four repositories is the canonical harness plus a per-repository spec, `gate_selftest.json`. Each case backs up the original bytes, applies one defect, runs the gate command, compares the outcome with the expectation, restores the original bytes and checks the sha256. When the directory is a git repository it also compares `git status --porcelain` before and after.

| Repository | Gate command | Local tests | Cases | Injected defects |
| --- | --- | --- | ---: | --- |
| holding-rights | `node --test tests/rights.test.mjs` | 7 passed | 4 | clean-tests · image-consent-bypassed · unpublished-holder-allowed · credit-line-dropped |
| reading-desk | `node --test tests/desk.test.mjs` | 12 passed | 4 | clean-tests · duplicate-quote-allowed · rights-holder-mismatch-allowed · stale-version-seal-allowed |
| kara-project | `python3 -m pytest tests/ -q` | 18 passed · 11 skipped | 4 | clean-tests · old-model-rule-removed · version-claim-rule-off · urgency-always-zero |
| notification-server | `security.test.js` + `ssrf.test.js` + `tenantLeak.test.js`, 102 tests | full jest 29 suites, 682 passed, 3 skipped, 685 total | 6 | clean-tests · auth-missing-key-allowed · scope-check-removed · tenant-header-ignored · ssrf-private-check-disabled · plugin-path-traversal-allowed |

Local runs passed 4/4 in holding-rights, reading-desk and kara-project, and 6/6 in notification-server. kara-project also passed `check_invariants.py` with FAIL 0 and WARN 0 over 90 files including the new ones. In notification-server the full 685-test suite still runs under `npm test` in CI, while the gate step runs the 102 tests aimed at the injection points to keep its time short.

`notification-server` #13 in the same batch fixes real defects rather than adding the gate. It covers HTML injection in the unsubscribe page, form-render XSS and a `javascript:` redirect through the Host header, array bodies and `rawBody` in the SendGrid and SENS webhooks, two `Math.random` calls replaced by `crypto.randomBytes`, removal of a secret value logged in an SDK example, and a `timingSafeEqual` comparison for the master key, with seven regression tests. The change is 11 files, +217/−31, and the pull request CI (`CI/CD Pipeline` on both Node 20 and 22, plus `PR Quality Check`) was green.

The three workflow lines that run the gate had been committed to the PR branches on January 1 through the logged-in browser's web editor, because the GitHub App token lacks workflows write permission. Now that the step is on main it actually ran in the main push CI and succeeded in all four repositories: both the Node 20 and Node 22 legs of Verify in notification-server, and the step named ④ gate self-test in kara-project.

## Only kara-project #2 was refused by gh pr merge, over workflow permissions

Five of the six merges finished with `gh pr merge --squash`. `kara-project` #2 alone was refused, with a GitHub App workflow error: `refusing to allow a GitHub App to create or update workflow .github/workflows/ci.yml without workflows permission (mergePullRequest)`. It was the only refusal among the six.

There was no conflict. Just before the merge GitHub reported `MERGEABLE/CLEAN`, and the PR page said `Ready to merge · All checks have passed · No conflicts`. The cause was the order of two merges touching the same file. #1 merged first that morning and changed other lines of `ci.yml`, the Postgres password environment variable. A 3-way merge of #2 onto that base therefore produced a `ci.yml` different from the one on the PR branch. When a GitHub App merges a change that alters a workflow file, it needs the `workflows` permission, and this app does not have it. #14 also touched a workflow file (`ci-cd.yml`) that day and passed, because the merge result matched the branch content.

So `kara-project` #2 was finished in the repository owner's browser session: Squash and merge, Confirm, Delete branch. The browser merge uses the default squash message (title plus commit summary), the same format as `gh`. On `main` the final `ci.yml` carries both #1's `kara_ci_${{ github.run_id }}` password and #2's ④ gate self-test step, and KARA CI run 53189471994 was green on that state.

When two open pull requests touch the same workflow file, check whether the second one still merges exactly as its branch stands after the first lands. Otherwise a green CI can still meet a permission wall at the moment of merging.

## The same night, five dependabot PRs in private repos failed the secret scan 15 times

`korus-records` PR #7 (checkout 4→7), #8 (setup-gcloud 2→3) and #9 (gitleaks-action 2→3), and `kyle-song` PR #7 (configure-aws-credentials 4→6) and #8 (gitleaks-action 2→3), were opened by dependabot. Both repositories are private, and in each the same step failed across `ci.yml`, `deploy.yml` and `security.yml`: 15 failed runs.

| Repository | PR | Branch | Failed runs (ci / deploy / security) | Action version |
| --- | --- | --- | --- | --- |
| korus-records | #7 | checkout 4→7 | 53080669511 / 53080669506 / 53080669556 | v2 |
| korus-records | #8 | setup-gcloud 2→3 | 53080674368 / 53080674439 / 53080674375 | v2 |
| korus-records | #9 | gitleaks-action 2→3 | 53080678527 / 53080678531 / 53080678512 | v3 |
| kyle-song | #7 | configure-aws-credentials 4→6 | 53163809636 / 53163809678 / 53163809631 | v2 |
| kyle-song | #8 | gitleaks-action 2→3 | 53163814946 / 53163814881 / 53163814889 | v3 |

Every failure was the same. The error read `RequestError [HttpError]: Resource not accessible by integration`, with the response header `'x-accepted-github-permissions': 'pull_requests=read'` and the stack `at async Object.ScanPullRequest (.../gitleaks-action/v3/dist/index.js:127929:17)`. All 15 runs stopped at that stack line.

Push runs on the same branch at the same moment were green: korus-records 53080673587, kyle-song 53163808467 and 53163802765. The `gitleaks` step entered those repositories on December 29 in commits `53584393` (kyle-song) and `feb112eb` (korus-records). The dependabot pull requests of December 17 passed because the step did not exist then.

<figure>
<img src="/blog/assets/2027-01-02/gitleaks-permission-en-0102.png" alt="Terminal capture: cause of the dependabot PR gitleaks failure. gh pr checks shows deploy, scan and test fail with RequestError HttpError Resource not accessible by integration and x-accepted-github-permissions pull_requests=read at ScanPullRequest. The token permission block lists only Contents read, Metadata read and Packages read, no pull_requests. Push run 53163808467 on the same branch with v3 succeeded. gitleaks-action src/gitleaks.js line 161 calls the PR commits API unconditionally before the GITLEAKS_ENABLE_COMMENTS check at line 187. The fix adds pull-requests: read to three workflows per repository, +11 lines each." width="820" height="509" loading="lazy" decoding="async">
<figcaption>Figure 2. The failing step, the token permission block and the two source lines. The fix adds a read scope to three workflows.</figcaption>
</figure>

## The cause was neither v2 vs v3 nor the comment setting; it was the token's permissions

Both repositories are private. The default `GITHUB_TOKEN` on a private repository is restricted to `Contents: read`, `Metadata: read` and `Packages: read`. A `pull_request` run triggered by dependabot receives only that read-only token, and the run log shows `Secret source: Dependabot` for those runs.

In `gitleaks/gitleaks-action` v3, `src/gitleaks.js` line 161 calls `GET /repos/{owner}/{repo}/pulls/{pull_number}/commits` unconditionally as soon as the function starts. That API requires `pull_requests: read`. The `GITLEAKS_ENABLE_COMMENTS == "false"` branch sits at line 187, after the call, so turning comments off cannot revive a step that already died. On a `push` event the action makes no API call and scans the local git range only. That is why the push run on the same branch was green.

The v2 to v3 upgrade was not the trigger either. kyle-song #7 (configure-aws-credentials) runs on v2 and died in the same `ScanPullRequest`; the v3 push run 53163808467 on the same branch succeeded. The action's own notes say v3 keeps the inputs, outputs and behaviour of v2 and only moves to Node 24.

In a public repository the same v3 action passed unchanged. `korea-archive-mcp` PR #558 (dependabot, gitleaks-action 2→3) run 53110096327 is success. A public repository does not require the `pull_requests` scope to list pull request commits, which matches the failure being confined to private repositories.

There was direct evidence the same day that the `permissions:` key reaches a dependabot token. The Auto Label job of `notification-server` PR #8 (dependabot, upload-artifact 4→7) declares `permissions: {contents: read, pull-requests: write}`. The token block of run 53062618446 shows `PullRequests: write`, and the job succeeded. GitHub's documentation also states that workflows triggered by Dependabot get a read-only GITHUB_TOKEN by default and that the `permissions` key can raise the token's access.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: why gitleaks-action failed only on dependabot pull requests. A dependabot pull_request run receives a read-only token with Contents read, Metadata read and Packages read only. The action's ScanPullRequest calls GET /pulls/{n}/commits unconditionally and dies with 403 Resource not accessible by integration because pull_requests read is missing. A push run on the same branch makes no API call and passes. A public repository passes the same v3. Adding pull-requests: read to the workflow lets the API return 200 and the scan runs.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Why only dependabot PRs died: the token has no pull_requests, and the action calls that API first</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">gitleaks-action v3 src/gitleaks.js line 161 · dependabot pull_request run on a private repo · 2027-01-02 04:42 KST</text>

  <rect x="24" y="70" width="196" height="86" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="38" y="92" font-size="12" font-weight="700" fill="#0f172a">1. dependabot PR</text>
  <text x="38" y="110" font-size="10.5" fill="#334155">pull_request event</text>
  <text x="38" y="128" font-size="10.5" fill="#334155">2 private repositories</text>
  <text x="38" y="145" font-size="10.5" fill="#334155">5 PRs · 6 workflows</text>

  <line x1="220" y1="113" x2="262" y2="113" stroke="#475569" stroke-width="1.6"/>
  <polygon points="262,106 272,113 262,120" fill="#475569"/>

  <rect x="274" y="70" width="232" height="86" rx="9" fill="#fff7ed" stroke="#b45309" stroke-width="1.4"/>
  <text x="288" y="92" font-size="12" font-weight="700" fill="#b45309">2. read-only GITHUB_TOKEN</text>
  <text x="288" y="110" font-size="10.5" fill="#334155">Contents: read</text>
  <text x="288" y="128" font-size="10.5" fill="#334155">Metadata: read · Packages: read</text>
  <text x="288" y="145" font-size="10.5" font-weight="700" fill="#b91c1c">no pull_requests</text>

  <line x1="506" y1="113" x2="548" y2="113" stroke="#475569" stroke-width="1.6"/>
  <polygon points="548,106 558,113 548,120" fill="#475569"/>

  <rect x="560" y="70" width="316" height="86" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="574" y="92" font-size="12" font-weight="700" fill="#0f172a">3. ScanPullRequest, unconditional, first</text>
  <text x="574" y="110" font-size="10.5" fill="#334155">GET /repos/{owner}/{repo}/pulls/{n}/commits</text>
  <text x="574" y="128" font-size="10.5" fill="#334155">line 161 · comment check is at line 187</text>
  <text x="574" y="145" font-size="10.5" font-weight="700" fill="#b91c1c">→ Resource not accessible by integration (403)</text>

  <rect x="24" y="176" width="400" height="98" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="38" y="198" font-size="12" font-weight="700" fill="#0f172a">push run on the same branch → green</text>
  <text x="38" y="217" font-size="10.5" fill="#334155">on push the action scans the local git range, no API call</text>
  <text x="38" y="235" font-size="10.5" fill="#334155">korus-records 53080673587 · kyle-song 53163808467</text>
  <text x="38" y="253" font-size="10.5" fill="#334155">same v3, same branch → success</text>

  <rect x="440" y="176" width="436" height="98" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="454" y="198" font-size="12" font-weight="700" fill="#0f172a">a public repository passes the same v3</text>
  <text x="454" y="217" font-size="10.5" fill="#334155">korea-archive-mcp PR #558 (dependabot, gitleaks-action 2→3)</text>
  <text x="454" y="235" font-size="10.5" fill="#334155">run 53110096327 success · kyle-song #7 on v2 hits the same error</text>
  <text x="454" y="253" font-size="10.5" fill="#334155">→ v2 vs v3 and the comment setting are not the cause</text>

  <rect x="24" y="292" width="852" height="74" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
  <text x="38" y="314" font-size="12" font-weight="700" fill="#047857">4. the fix: open one read scope in three files (+11 lines per repository)</text>
  <text x="38" y="333" font-size="10.5" fill="#334155">ci.yml jobs.test · security.yml jobs.scan → permissions: {contents: read, pull-requests: read}</text>
  <text x="38" y="351" font-size="10.5" fill="#334155">deploy.yml → one pull-requests: read line under the existing top-level contents: write</text>
  <text x="560" y="333" font-size="10.5" fill="#047857">d1-backup.yml · uptime.yml: no pull_request trigger, untouched</text>

  <text x="24" y="388" font-size="10" fill="#64748b">Source: deliverables/ci-fixes/gitleaks-dependabot-20270102/README.md · logs of 15 failed runs · gitleaks-action v3 source lines 161 and 187</text>
</svg>
<figcaption>Figure 3. The path that failed only on dependabot pull requests, why push was green, and where the fix goes. Adding `pull_requests: read` to the token lets the API call through.</figcaption>
</figure>

## The fix is a read scope in three workflows

The patch touches three workflows in each repository, 11 lines per repository. `d1-backup.yml` and `uptime.yml` run only on `schedule` and `workflow_dispatch`, so they have no `pull_request` event and were left alone.

| File | Where | Change | Lines |
| --- | --- | --- | ---: |
| `.github/workflows/ci.yml` | job-level `permissions` on `jobs.test` | `contents: read`, `pull-requests: read` plus 2 comment lines | +5 |
| `.github/workflows/security.yml` | job-level `permissions` on `jobs.scan` | `contents: read`, `pull-requests: read` plus 2 comment lines | +5 |
| `.github/workflows/deploy.yml` | under the existing top-level `contents: write` | one `pull-requests: read` line | +1 |

<!--code:deliverables/ci-fixes/gitleaks-dependabot-20270102/korus-records/workflows-permissions.patch · ci.yml hunk; comments in the patch file are Korean and translated for this page-->
```diff
 jobs:
   test:
     runs-on: ubuntu-latest
+    # The dependabot PR GITHUB_TOKEN is read-only (contents, metadata, packages), so gitleaks-action
+    # fails on the PR commits call (GET /pulls/{n}/commits, pull_requests: read). Open only that read scope.
+    permissions:
+      contents: read
+      pull-requests: read
     steps:
       - uses: actions/checkout@v4
```

Write access was unnecessary. The action issues two GET calls: `/pulls/{n}/commits`, and `/pulls/{n}/comments` when a leak is found. The POST that creates a review comment sits in a `try/catch`, so a failure there leaves a warning only. When there is a leak, the job still fails through the job summary, the SARIF artifact and exit code 1. The default token is already read-only, so narrowing the job-level block costs no permission that was in use; two ordinary main push run logs (52844550207 and 52621323389) show the same read-only defaults.

The alternatives I rejected:

| Alternative | Verdict | Reason |
| --- | --- | --- |
| `GITLEAKS_ENABLE_COMMENTS: false` | not viable | the action calls the failing API at line 161, before it reads the comment setting |
| run the gitleaks CLI directly | rejected | it works but replaces the step and downloads a binary (about 20 lines), leaving the standard `gitleaks-action` step used in 62 places |
| skip with `if: github.actor != 'dependabot[bot]'` | rejected | it leaves dependency pull requests unscanned, a gap |
| `pull-requests: write` | rejected | more permission than needed; read is enough |

Verification: `git apply --check` passed on fresh `main` clones of both repositories (`kyle-song` 7a5efe95…, `korus-records` d45b3e43…), and all six patched workflows parse as YAML. `verify_doc_sync.py` and `gate_selftest.py` in both repositories do not read workflow files, so this diff changes no figures or gate results.

## Both pieces of work asked the same question

The registry counts a gate when the file exists. A file that never runs in CI is decoration; the harness attached to 21 repositories on December 31 got its CI step onto four more mains this morning and actually ran there. After that, the secret scan has to run inside CI on the pull requests dependabot opens. All three gates stopped at token permissions. The GitHub App token could not write workflow files, so the step went in through the web editor and the one blocked merge went through the browser. The `GITHUB_TOKEN` on dependabot pull requests lacked `pull_requests: read` and the scan died. These are non-human identities, and the job is to open exactly the scope each one needs.

<figure>
<svg viewBox="0 0 900 330" role="img" aria-label="Diagram: three gates that show whether a gate really stops. Gate 1, does the file exist: the registry counts 57 of 62 repositories with CI workflows as carrying gate_selftest.py and 21 repositories received the harness on December 31. Gate 2, does it land on main and run in CI: six draft PRs merged between 04:38 and 04:42 KST on January 2, main push CI was 6 of 6 success, the gate step actually ran, and the gate pair became 61 of 62. kara-project #2 was refused by App workflows permission and merged with a browser squash. Gate 3, does the secret scan run on dependabot pull requests: five PRs in two private repositories failed 15 times because pull_requests: read was missing. A patch adds 11 lines per repository across three workflows; no remote PR yet.">
  <rect x="0" y="0" width="900" height="330" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Three gates for a gate that really stops; both blocks were token permissions</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-31 harness in 21 repos → 2027-01-02 04:38-04:42 six merges → same night 15 dependabot failures</text>

  <rect x="24" y="68" width="272" height="190" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="38" y="90" font-size="12" font-weight="700" fill="#0f172a">1. Does the file exist?</text>
  <text x="38" y="112" font-size="10.5" fill="#334155">57 of 62 repos with CI carry it</text>
  <text x="38" y="130" font-size="10.5" fill="#334155">scripts/gate_selftest.py + json</text>
  <text x="38" y="148" font-size="10.5" fill="#334155">Dec 31: 21 repos attached, 84 cases</text>
  <text x="38" y="174" font-size="10.5" font-weight="700" fill="#047857">✓ counted by file presence</text>
  <text x="38" y="196" font-size="10" fill="#64748b">missing 5 then: archive-tools</text>
  <text x="38" y="212" font-size="10" fill="#64748b">holding-rights · kara-project</text>
  <text x="38" y="228" font-size="10" fill="#64748b">notification-server · reading-desk</text>

  <rect x="314" y="68" width="272" height="190" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="328" y="90" font-size="12" font-weight="700" fill="#0f172a">2. On main and run in CI?</text>
  <text x="328" y="112" font-size="10.5" fill="#334155">6 draft PRs merged → 61 of 62</text>
  <text x="328" y="130" font-size="10.5" fill="#334155">main push CI 6/6 success</text>
  <text x="328" y="148" font-size="10.5" fill="#334155">gate step ran · blob 44ad24f4</text>
  <text x="328" y="174" font-size="10.5" font-weight="700" fill="#047857">✓ execution confirmed</text>
  <text x="328" y="196" font-size="10" fill="#b45309">kara-project #2: App workflows</text>
  <text x="328" y="212" font-size="10" fill="#b45309">refusal → browser squash merge</text>

  <rect x="604" y="68" width="272" height="190" rx="9" fill="#fff7ed" stroke="#b45309" stroke-width="1.5"/>
  <text x="618" y="90" font-size="12" font-weight="700" fill="#0f172a">3. Scan on dependabot PRs?</text>
  <text x="618" y="112" font-size="10.5" fill="#334155">2 private repos · 5 PRs · 15 failed</text>
  <text x="618" y="130" font-size="10.5" fill="#334155">cause: no pull_requests: read</text>
  <text x="618" y="148" font-size="10.5" fill="#334155">fix: 3 workflows · +11 lines per repo</text>
  <text x="618" y="174" font-size="10.5" font-weight="700" fill="#b45309">△ patch ready · remote PR pending</text>
  <text x="618" y="196" font-size="10" fill="#64748b">verified: git apply --check passes</text>
  <text x="618" y="212" font-size="10" fill="#64748b">the PR's own pull_request check</text>
  <text x="618" y="228" font-size="10" fill="#64748b">shows PullRequests: read in the log</text>

  <text x="24" y="282" font-size="10.5" fill="#475569">Non-human token permissions decided all three gates. The App token could not write workflow files, so the step went in through the web editor and one merge went through the browser.</text>
  <text x="24" y="300" font-size="10" fill="#64748b">Source: registry.json 2027-01-02 04:12 KST · merge REPORT.md · deliverables/ci-fixes/gitleaks-dependabot-20270102/README.md · gh api 04:58 KST</text>
  <text x="24" y="318" font-size="10" fill="#64748b">Gate 1 checks file presence, gate 2 checks a main push run, gate 3 checks a pull_request run. Gate 3 is still a patch.</text>
</svg>
<figcaption>Figure 4. The three gates and the figures measured at each. Gates 1 and 2 passed; gate 3 has a patch ready.</figcaption>
</figure>

| Item | Value (2027-01-02) |
| --- | --- |
| Gate pair | 57/62 → 61/62 (one left: archive-tools, frozen) |
| Merges | 6 draft PRs · 04:38-04:42 KST · main push CI 6/6 success |
| `scripts/gate_selftest.py` | blob 44ad24f4 · 19,316 B · same on four mains |
| Workflow refusal | kara-project #2 only → browser Squash and merge |
| Dependabot failures | 2 private repos · 5 PRs · 6 workflows · 15 runs |
| Patch | 6 workflows · +11 lines per repo · not yet opened as a remote PR |
| Current state | 5 dependabot PRs OPEN · patch passes `git apply --check` |

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

Values read from records and the GitHub API between 04:12 and 04:58 KST on 2027-01-02. The registry snapshot shows 62 repositories with CI workflows, 57 carrying `gate_selftest.py`, and five without: `archive-tools`, `holding-rights`, `kara-project`, `notification-server`, `reading-desk`. The six merge commits and runs are in the table above, and `scripts/gate_selftest.py` on the four mains is blob `44ad24f4…`, 19,316 bytes. Dependabot failures cover korus-records PR #7, #8, #9 and kyle-song PR #7, #8 across three workflows each, 15 runs, with `Resource not accessible by integration` and `x-accepted-github-permissions: pull_requests=read`. Push runs 53080673587, 53163808467 and 53163802765 at the same time were success. Public repo korea-archive-mcp PR #558 (v3) run 53110096327 was success. The Auto Label job of notification-server PR #8 (53062618446) shows `PullRequests: write` and succeeded. `git apply --check` passed on fresh main clones of both repositories.

</aside>

What remains is approval. The patch and PR bodies against both latest `main` branches sit in `deliverables/ci-fixes/gitleaks-dependabot-20270102/`, with no remote draft PR opened yet. Once the PR is opened, its own `pull_request` check becomes the live verification: the token permission block in the log should show `PullRequests: read`, and the `gitleaks` step should pass. After that merges, commenting `@dependabot rebase` on the five dependabot PRs re-creates them on the new main, and their three checks should turn green.

---

**References**

- Korean edition — The gate reached 61 of 62; why was the secret scan red only on dependabot PRs?: https://changgi.archives.ai.kr/blog/posts/gate-61-of-62-dependabot-gitleaks.html
- Previous post — The Gate Now Sits in 57 of 58 Repos. How Do You Know It Actually Stops?: https://changgi.archives.ai.kr/blog/en/posts/gate-selftest-21-repos-57-of-58.html
- gitleaks-action: https://github.com/gitleaks/gitleaks-action
- GitHub Docs — Troubleshooting Dependabot on GitHub Actions (permissions): https://docs.github.com/en/code-security/dependabot/troubleshooting-dependabot/troubleshooting-dependabot-on-github-actions
- GitHub Docs — GITHUB_TOKEN permissions: https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication
