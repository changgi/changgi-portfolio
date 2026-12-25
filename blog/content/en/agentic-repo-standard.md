---
title: "Handing a Repository to an Agent? Why PRODUCT.md and verify Have to Be Gates"
slug: agentic-repo-standard
lang: en
date: 2026-12-25
category: agents
summary: "Four of Boris Cherny's twelve practices fit a repository: a verify skill, weekly maintenance, three principle documents and numeric budgets. We built them into ai-dev-toolkit 3.76.0 as agentic-repo-standard: gates RS-1 to RS-10 worth 100 points, 46 unit tests, 14 broken copies, and a recipe run that brought a loopback server up in 208 ms."
dek: "Without principle documents an agent fixes the same repository to a different bar each session, and without verify you have to trust the word 'done'. Here is what the ten gates demand, what passed today, and what is still unmeasured."
tags: ["AI Agents", "Agent Skills", "MCP", "Repository Standard", "Verification Gates"]
og: /blog/og/repostd-en.png
pair: /blog/posts/agentic-repo-standard.html
brief:
  question: "What has to be pinned in documents and scripts before an agent owns a repository?"
  answer: "Plant three principle documents plus a verify skill and recipe under gates RS-1 to RS-10. Today 46 unit tests and 14 of 14 self-tests passed, and the recipe run brought a loopback server up in 208 ms with 2 of 2 checks."
  audience:
    - "Engineers handing long-lived repositories to agents"
    - "Leaders making Claude Code and MCP skills a team standard"
    - "Anyone designing gates for a repo that takes automated pull requests"
  layers:
    - "L1 — three principle documents"
    - "L2 — the verify skill and recipe"
    - "L3 — gates that test the gates"
    - "L4 — approvals and weekly upkeep"
hook: "Boris Cherny listed twelve Claude Code practices. Four of them fit a repository as files: a verify skill, weekly maintenance, three principle documents and numeric budgets. We built them into ai-dev-toolkit 3.76.0 as agentic-repo-standard and re-ran every gate this morning."
linkedin_problem: "An agent fixing a repository without principle documents works to a different bar in every session, and without a verify recipe the only evidence that something works is the word 'done'. The question is which missing file should return FAIL."
linkedin_points:
  - "Three principle documents become gates when they are counted: PRODUCT.md needs 8+ lines and all 4 sections, DESIGN.md 5+ lines and 4 of 5 topics, SECURITY.md 8+ lines and all 6 sections including a STRIDE threat model. Gates RS-1 to RS-10 add up to 100 points; any FAIL returns exit code 1."
  - "A verify skill is not a description. RS-5 requires a verify.recipe.v1 with build, launch, checks, budgets and skip_policy fail. Today the run passed in 0.32 s: build 0.018 s, loopback server ready in 209 ms against a 5000 ms budget, checks 2 of 2, and one unmeasured budget left out of the pass count."
  - "Gates get tested too: 46 unit tests passed in 2.088 s, 14 of 14 broken copies were caught, and a deliberately broken copy scored 58.0 with RS-3, RS-5, RS-6 and RS-7 failing. Recipes for shipfast-ai, nextsast and korea-archive-mcp pass schema checks but have not been run yet."
linkedin_lesson: "Turn each practice into a file that can fail. If a rule cannot be checked by a script, write it down as unmeasured rather than counting it as passed."
hashtags: ["#AIAgents", "#ClaudeCode", "#AgentSkills", "#MCP", "#CodeQuality"]
---

I read the twelve Claude Code practices Boris Cherny published and picked the ones that can live in a repository as files. On the morning of December 25 I built those four into `ai-dev-toolkit` 3.76.0 as a new skill called `agentic-repo-standard`, then ran the whole set again today. The answer to the question in the title sits in one line: a practice is enforced when a missing file returns FAIL.

The results first. Ten gates worth 100 points, 46 unit tests passing, all 14 broken copies caught, and a recipe run that passed with a loopback server ready in 208 ms, 2 of 2 checks and one unmeasured budget. Every number here was measured between 08:47 and 08:50 KST today.

## Good practices vanish unless they live in the repository

Four of Boris Cherny's twelve items moved into repository files: 4, a verify skill that checks its own work; 5, weekly automated maintenance through Routines; 8, `docs/PRODUCT.md`, `DESIGN.md` and `SECURITY.md` with a threat model; 10, every performance target written as a number such as p90 5 minutes or a 500 ms load.

The other eight read like operating habits. Put large tasks in Projects at 95% and keep tags at 5%. Run every task unattended in the cloud. Keep Auto Mode on. Give one large goal instead of step-by-step instructions. Automate code review and pull requests. Keep core MCP servers connected. Record explainer videos and interactive artifacts. Hand over work that looks too hard. Those eight are hard to force from a file in the repository.

`shanraisshan/claude-code-best-practice`, read the same day (MIT, 75,669 stars, 7,322 forks, updated December 24), pointed the same way. Its list of 31 official bundled skills includes `verify`, `run` and `run-skill-generator`. It documents 20 skill front matter fields, 16 subagent fields and 5 default agents. It quotes the official `verify` skill as "check with a build and a run what the change actually does; do not substitute tests and type checks".

That repository also records how CLAUDE.md loads. At startup an agent reads the CLAUDE.md in ancestor folders, and documents in child folders load lazily when a file in that folder is opened. Principle documents belong at the root, where the agent looks on its first turn.

So the new skill has four parts. `scaffold` plants the three principle documents, the verify skill and recipe, and the weekly maintenance list, then attaches one section to `AGENTS.md` once. `lint` scores RS-1 to RS-10 and returns exit code 1 on any FAIL. `run` actually executes the recipe. `demo` and `doctor` back both up. The toolkit now holds 68 skills, 49 runnable and 19 guides.

## For three principle documents to be gates, they need sections

A gate that checks whether a file exists would pass an empty file. These gates count sections and lines. `PRODUCT.md` needs at least 8 lines and all four sections: problem, users, non-goals and success metrics. `DESIGN.md` needs at least 5 lines and covers 4 of these 5: color, typography, spacing, components and accessibility. `SECURITY.md` needs at least 8 lines and all six sections: assets, actors, trust boundary, STRIDE threats, secret handling and vulnerability reporting.

<figure>
<svg viewBox="0 0 900 480" role="img" aria-label="Diagram: the ten agentic-repo-standard gates and their weights out of 100. Principle documents 34 points (RS-1 12, RS-2 10, RS-3 12), verify and recipe 30 points (RS-4 10, RS-5 12, RS-6 8), hygiene 36 points (RS-7 10, RS-8 10, RS-9 8, RS-10 8). Any FAIL returns exit code 1.">
  <rect x="0" y="0" width="900" height="480" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">agentic-repo-standard: 10 gates, 100 points</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">any FAIL returns exit code 1 · demo PASS 100.0 on Dec 25 · broken copy FAIL 58.0 (RS-3, RS-5, RS-6, RS-7)</text>
  <rect x="40" y="76" width="98.4" height="54" rx="4" fill="#0f766e"/>
  <text x="89" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-1 · 12</text>
  <rect x="138.4" y="76" width="82" height="54" rx="4" fill="#0f766e"/>
  <text x="179" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-2 · 10</text>
  <rect x="220.4" y="76" width="98.4" height="54" rx="4" fill="#0f766e"/>
  <text x="270" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-3 · 12</text>
  <rect x="318.8" y="76" width="82" height="54" rx="4" fill="#b45309"/>
  <text x="360" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-4 · 10</text>
  <rect x="400.8" y="76" width="98.4" height="54" rx="4" fill="#b45309"/>
  <text x="450" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-5 · 12</text>
  <rect x="499.2" y="76" width="65.6" height="54" rx="4" fill="#b45309"/>
  <text x="532" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">RS-6 · 8</text>
  <rect x="564.8" y="76" width="82" height="54" rx="4" fill="#475569"/>
  <text x="606" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-7 · 10</text>
  <rect x="646.8" y="76" width="82" height="54" rx="4" fill="#475569"/>
  <text x="688" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-8 · 10</text>
  <rect x="728.8" y="76" width="65.6" height="54" rx="4" fill="#475569"/>
  <text x="762" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">RS-9 · 8</text>
  <rect x="794.4" y="76" width="65.6" height="54" rx="4" fill="#475569"/>
  <text x="827" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">RS-10 · 8</text>
  <text x="179" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">Principle docs 34 · RS-1 to 3</text>
  <text x="432" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">verify and recipe 30 · RS-4 to 6</text>
  <text x="712" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">Hygiene 36 · RS-7 to 10</text>
  <text x="40" y="192" font-size="11.5" fill="#0f172a">RS-1  docs/PRODUCT.md · 12 pts: problem, users, non-goals, success metrics, 4 of 4 sections, 8+ lines</text>
  <text x="40" y="216" font-size="11.5" fill="#0f172a">RS-2  DESIGN.md · 10 pts: color, type, spacing, components, accessibility, 4 of 5, 5+ lines</text>
  <text x="40" y="240" font-size="11.5" fill="#0f172a">RS-3  docs/SECURITY.md · 12 pts: assets, actors, trust boundary, STRIDE, secrets, reporting, 6 of 6</text>
  <text x="40" y="264" font-size="11.5" fill="#0f172a">RS-4  verify skill · 10 pts: name verify, recipe reference, "skip is not a pass", real-run wording</text>
  <text x="40" y="288" font-size="11.5" fill="#0f172a">RS-5  verify.recipe.v1 · 12 pts: build 1+, launch (port, health_url), checks 1+, skip_policy fail</text>
  <text x="40" y="312" font-size="11.5" fill="#0f172a">RS-6  numeric budgets · 8 pts: numbers above zero, one time budget, no vague words</text>
  <text x="40" y="336" font-size="11.5" fill="#0f172a">RS-7  placeholders 0 · 10 pts: no TODO, {{...}}, TBD, PLACEHOLDER</text>
  <text x="40" y="360" font-size="11.5" fill="#0f172a">RS-8  docs/WEEKLY_MAINTENANCE.md · 10 pts: 8+ checkboxes, all 6 categories</text>
  <text x="40" y="384" font-size="11.5" fill="#0f172a">RS-9  AGENTS.md or CLAUDE.md · 8 pts: points to PRODUCT, DESIGN, SECURITY, verify</text>
  <text x="40" y="408" font-size="11.5" fill="#0f172a">RS-10 secrets and PII 0 · 8 pts: no AWS, GitHub, Slack key, private key, ID number, phone</text>
  <line x1="40" y1="428" x2="860" y2="428" stroke="#cbd5e1"/>
  <text x="40" y="452" font-size="11.5" fill="#334155">Weights total 100 · templates leave &lt;!-- TODO: ... --&gt; where text is needed; an unfilled project fails RS-7</text>
</svg>
<figcaption>Figure 1. The ten gates and their weights. The three groups add up to 100, and one FAIL makes lint return exit code 1.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 300" role="img" aria-label="Diagram: the verify.recipe.v1 run. Build exit code 0 in 0.018 s, launch python http.server on 127.0.0.1:47291, ready in 209 ms against a 5000 ms limit, checks 2 of 2 (index-200, title-present), budgets ready_ms OK and ci_p90_minutes unmeasured and not counted as a pass. Verdict PASS in 0.32 s.">
  <rect x="0" y="0" width="900" height="300" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">verify.recipe.v1, actually run — build → launch → ready → checks → budgets</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">Dec 25, demo project · verdict PASS · 0.32 s · server on 127.0.0.1 loopback only, no outbound network</text>
  <rect x="14" y="70" width="150" height="120" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="89" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">1 build</text>
  <text x="89" y="116" text-anchor="middle" font-size="11" fill="#334155">python3 -c</text>
  <text x="89" y="132" text-anchor="middle" font-size="11" fill="#334155">print('build ok')</text>
  <text x="89" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">exit 0 · 0.018 s</text>
  <polygon points="165,126 174,126 174,120 180,130 174,140 174,134 165,134" fill="#64748b"/>
  <rect x="180" y="70" width="150" height="120" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="255" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">2 launch</text>
  <text x="255" y="116" text-anchor="middle" font-size="11" fill="#334155">python3 -m http.server</text>
  <text x="255" y="132" text-anchor="middle" font-size="11" fill="#334155">127.0.0.1:47291</text>
  <text x="255" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">waits on health_url</text>
  <polygon points="331,126 340,126 340,120 346,130 340,140 340,134 331,134" fill="#64748b"/>
  <rect x="346" y="70" width="150" height="120" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="421" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">3 ready</text>
  <text x="421" y="118" text-anchor="middle" font-size="16" font-weight="700" fill="#0f766e">209 ms</text>
  <text x="421" y="138" text-anchor="middle" font-size="11" fill="#334155">limit ready_ms 5000</text>
  <text x="421" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">OK</text>
  <polygon points="497,126 506,126 506,120 512,130 506,140 506,134 497,134" fill="#64748b"/>
  <rect x="512" y="70" width="150" height="120" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="587" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">4 checks</text>
  <text x="587" y="116" text-anchor="middle" font-size="11" fill="#334155">index-200 OK</text>
  <text x="587" y="132" text-anchor="middle" font-size="11" fill="#334155">title-present OK</text>
  <text x="587" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">2/2 · exit code + contains</text>
  <polygon points="663,126 672,126 672,120 678,130 672,140 672,134 663,134" fill="#64748b"/>
  <rect x="678" y="70" width="208" height="120" rx="8" fill="#fff7ed" stroke="#b45309"/>
  <text x="782" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">5 budgets</text>
  <text x="782" y="116" text-anchor="middle" font-size="11" fill="#334155">ready_ms 209 ≤ 5000 OK</text>
  <text x="782" y="134" text-anchor="middle" font-size="11" fill="#b45309">ci_p90_minutes unmeasured</text>
  <text x="782" y="152" text-anchor="middle" font-size="11" fill="#b45309">not counted as a pass</text>
  <rect x="14" y="212" width="872" height="60" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="30" y="238" font-size="12.5" font-weight="700" fill="#0f172a">Verdict PASS · 0.32 s</text>
  <text x="30" y="258" font-size="11.5" fill="#334155">The 1 unmeasured budget (ci_p90_minutes) is reported as unmeasured_budgets and left out of the pass count. The server is cleaned up with POSIX killpg.</text>
</svg>
<figcaption>Figure 2. The recipe run on the demo project. The 209 ms is the time from launching the server to the first response on health_url.</figcaption>
</figure>

Filled in, the gate table adds up to 100 points. RS-7 drives placeholders to zero. The templates leave `<!-- TODO: ... -->` where text has to be written, and a project that leaves one there fails that gate. One FAIL makes `lint` return exit code 1.

## A verify skill is a recipe, not a description

A `SKILL.md` alone does not pass the gate. The skill name has to be `verify`, the description at least 20 characters, the body has to reference a recipe file, and it has to contain the lines "skipped (skip) is not a pass" and a statement about a real end-to-end run. Then comes `verify.recipe.json`, which follows the `verify-recipe.v1` schema.

<!--code:verify-recipe.v1 example (trimmed)-->
```json
{
  "schema": "verify-recipe.v1",
  "project": "my-app",
  "stack": "nextjs",
  "build": ["npm ci", "npm run build"],
  "launch": {"command": "npm run start", "port": 3000,
             "health_url": "http://127.0.0.1:3000/api/health", "ready_timeout_s": 60},
  "checks": [
    {"name": "home-200", "command": "curl -s -o /dev/null -w \"%{http_code}\" http://127.0.0.1:3000/",
     "expect": {"exit_code": 0, "contains": "200"}}
  ],
  "budgets": {"ready_ms": 500, "ci_p90_minutes": 5},
  "timeout_s": 900,
  "skip_policy": "fail"
}
```

`run` stops at a failed build and skips launch and checks. It starts the server, measures milliseconds until `health_url` answers and compares that with the `ready_ms` budget. Each check is judged by exit code and `contains`, and the server is cleaned up with POSIX `killpg`. A budget this run cannot measure, such as `ci_p90_minutes`, is reported under `unmeasured_budgets` and stays out of the pass count.

Today the recipe ran on the demo project. The verdict was PASS in 0.32 seconds. The build took 0.018 seconds with exit code 0. The server came up on 127.0.0.1:47291 and index.html answered after 209 ms against a 5000 limit. Checks passed 2 of 2 (index-200, title-present), and one budget, `ci_p90_minutes`, was listed as unmeasured. Inside `verify.sh` the same recipe run reported 208 ms, 2 of 2 checks and one unmeasured budget.

<figure>
<img src="/blog/assets/2026-12-25/repostd-run-en-1225.png" alt="Terminal output: a verify.recipe.v1 run on the agentic-repo-standard demo project. Verdict PASS in 0.32 s, build exit code 0 in 0.018 s, python http.server on 127.0.0.1:47291, ready time 209 ms, checks index-200 OK and title-present OK at 2/2, budget ready_ms limit 5000 and measured 209 OK, unmeasured budget ci_p90_minutes." width="820" height="240" loading="lazy" decoding="async">
<figcaption>Figure 3. The recipe run. The 209 ms is the time from launching the server to the first response on health_url.</figcaption>
</figure>

## Fourteen broken copies test the gates

The gates are tested as well. Fourteen copies with one flaw each are built, and RS-1 to RS-10 must catch every one. Today all 14 were caught. The reference project in the demo scored 100.0 PASS; the broken copy scored 58.0 FAIL with RS-3, RS-5, RS-6 and RS-7 down.

<figure>
<img src="/blog/assets/2026-12-25/repostd-verify-en-1225.png" alt="Terminal output: agentic-repo-standard verify.sh. 46 unit tests OK in 2.088 s, demo reference project 100.0 PASS and broken copy FAIL on RS-3, RS-5, RS-6 and RS-7, recipe run PASS with ready 208 ms, checks 2/2 and unmeasured budgets 1, gate self-test 14/14, gate table 10 gates and 100 points across 7 stacks, doctor problems empty, UTF-8 and JSON pass." width="820" height="450" loading="lazy" decoding="async">
<figcaption>Figure 4. One verify.sh runs the unit tests, the demo, the recipe, the self-test, the gate table, doctor and the static checks in order.</figcaption>
</figure>

The 46 unit tests passed in 2.088 seconds. The gate table lists 10 gates worth 100 points, and the default recipes for 7 stacks (nextjs, react, html, python-api, mcp, static, other) pass schema validation. `doctor` reported an empty problems list. The static checks found 0 network modules and passed UTF-8 and JSON validation.

The demo audit reads like this. The reference project passed 10 of 10 gates at 100.0. RS-1 saw 4 of 4 sections and 10 lines, RS-2 5 of 5 and 12 lines, RS-3 6 of 6 and 14 lines, RS-5 two checks, one build, port 47291 and skip_policy fail, and RS-8 eight checkboxes across 6 of 6 categories. Those evidence lines appear in the report beside each gate.

## Putting the same ruler on three repositories

We prepared recipes for three repositories. `shipfast-ai` (nextjs) runs `npm ci`, lint, typecheck, test and build, then `npm run start`; it checks that `/api/health` contains `"status":"ok"`, that `/`, `/pricing` and `/docs` return 200, and runs `check-doc-links.mjs`, with budgets `ready_ms` 500 and `ci_p90_minutes` 5, timeout 1200 and `skip_policy` fail. `nextsast` (python-api) uses uvicorn on 8080 with `/api/v1/health` and six checks (measure_facts, pytest, gate_selftest, verify_doc_sync --gate, e2e_gate, health-200), budgets 5000 ms and 10 minutes, timeout 3600. `korea-archive-mcp` follows the same shape with a 2000 ms ready budget and 5 minutes.

All three recipes pass the schema check. None has actually been run. That needs a clone plus `npm ci` or a pip install, and the disk had about 3.9 GB free that day. A recipe that passed only a schema check cannot be written up as verified, so the run result stays blank.

Each repository already has pieces of this. `korea-archive-mcp` has 11 skills under `.claude/skills` and a `scripts.test:gates` chain (gate_selftest, verify_doc_sync --gate, e2e_gate). `shipfast-ai` has an `/api/health` route and a CI pipeline (npm ci, lint, typecheck, test, build). The new standard puts the principle documents and the recipe on top. On the NextSAST working copy today, `measure_facts.py` counted 160 rules (141 Ultra, 19 multi-language), 171 L1 rules and 1,581 collected tests, and `gate_selftest.py` passed 4 with 0 failures.

## Where approval-gated side effects are stopped

Handing over a repository raises more fear about writing than about reading. `scaffold` refuses to overwrite an existing file; only `--force` replaces one. That keeps planting documents and a recipe from turning into an accident that deletes files.

`run` starts a loopback server on 127.0.0.1 only. The header of `verify.sh` states 0 outbound network, 0 API keys and that the demo is SYNTHETIC. The weekly maintenance list reads and measures; it commits, pushes and deletes nothing. The Monday 09:00 schedule exists as a draft file and has not been registered. Registration and pushing are the person's call.

The skill enforces approval-gated side effects at the file level. `.claude/skills/verify/SKILL.md` uses the Agent Skills format. Where an MCP server exposes tools, this skill standardizes the procedure and recipe an agent reads inside a repository. Both kinds of file stop an agent from doing the same task a different way each time.

The six categories of the weekly maintenance list are dead code, flaky tests, CI time, bundle size, stale documentation, and dependencies and security. Each category carries checkboxes, and the result is left as a proposal. Only a regression is reported; on a quiet week the run stays silent.

## What we measured today and what we could not

| Check | Result (Dec 25, 2026, 08:47 to 08:50 KST) |
|---|---|
| `bash verify.sh` | PASS: 46 unit tests (2.088 s) · demo 100.0 and broken copy 58.0 · recipe ready 208 ms · checks 2/2 · self-test 14/14 · 10 gates, 100 points, 7 stacks · doctor problems [] · static pass |
| `demo` and `run` | PASS in 0.32 s · build 0.018 s · ready 209 ms (limit 5000) · checks 2/2 · one unmeasured budget (`ci_p90_minutes`) |
| `lint` (demo) | 10 of 10 PASS · 100.0 · no failures |
| Toolkit | 3.76.0 · 68 skills (49 runnable, 19 guides) · `agentic-repo-standard` 1.0.0 |
| Commit | `f7a4056` (local, not pushed) |

The things we could not measure go in the same list. The three repository recipes were not run because they need installs. The PowerShell test did not run because this environment has no `pwsh`. The weekly maintenance action is a draft that was never registered, and toolkit commit `f7a4056` has not been pushed.

Once the principle documents and verify are gates, the evidence behind the word "done" lives in files. `lint` scores 100 points, and `run` returns 208 ms and 2 of 2 instead of a sentence. A budget it could not measure drops out of the pass count.

---

**References**

- Korean edition of this article: https://changgi.archives.ai.kr/blog/posts/agentic-repo-standard.html
- shanraisshan/claude-code-best-practice — https://github.com/shanraisshan/claude-code-best-practice
- Boris Cherny's Claude Code practices (Threads) — https://www.threads.net/@boris_cherny/post/DhTZKwek_om
- Earlier post — When an Agent Says 'Done', What Do You Check?: https://changgi.archives.ai.kr/blog/en/posts/agent-gates-88-tests.html
- Earlier post — After 74 Release Gates, Trusting an Agent Came Down to Writing a Failure List: https://changgi.archives.ai.kr/blog/en/posts/agent-retro-failure-list.html
