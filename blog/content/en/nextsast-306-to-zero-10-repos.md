---
title: "306 Findings Down to Zero. How Many Were Real Vulnerabilities?"
slug: nextsast-306-to-zero-10-repos
lang: en
date: 2026-12-31
category: architecture
summary: "Between 05:41 and 06:41 KST on 2026-12-31, NextSAST v7.1 scanned 10 repositories before and after cleanup: 306 findings (215 in 6 repos plus 91 in 4) went to zero. Code changes covered 3 XSS spots in lecpage-qr-sync, 2 unverified downloads in kyle-song, a CORS wildcard in nara-ai-project, a systemPrompt injection in openclaw-framework and a pip pin in archives-law-chatbot. The other 272 lines carry a nextsast:ignore marker with a stated reason."
dek: "Zero findings does not mean the code is safe. This is a split between what was fixed in code and what was marked with a reason."
tags: ["NextSAST", "Security", "XSS", "Triage", "Static Analysis"]
og: /blog/og/nextsast-306-en.png
pair: /blog/posts/nextsast-306-to-zero-10-repos.html
brief:
  question: "A NextSAST scan of 306 findings went to zero. How many of them were real vulnerabilities?"
  answer: "10 repos went from 306 findings (215 in 6 + 91 in 4) to 0. Code fixes: 3 XSS, 2 unverified downloads, CORS wildcard, systemPrompt injection, pip/uv pins; the other 272 lines carry nextsast:ignore with a reason each."
  audience:
    - "Security reviewers triaging static analysis false positives"
    - "Developers clearing scan findings across several repositories"
    - "Teams asking what a zero-finding scan really guarantees"
  layers:
    - "L1 — 306 findings, two baselines"
    - "L2 — code fixes vs marked reasons"
    - "L3 — what zero does not say"
hook: "NextSAST reported 306 findings across 10 repositories at 05:41 and 06:03 KST on 2026-12-31. By 06:41 the same scan returned 0 in all 10. Five repos got real code fixes. The other 272 lines carry a nextsast:ignore marker with a reason written on each line."
linkedin_problem: "A static scan returned 306 findings across 10 repositories, including 18 CRITICAL and 193 HIGH. The easy way to reach zero is to silence the tool. This run went the other way: fix what is a real defect, and for the rest write down on each line why it is safe, in a marker the scanner reads (nextsast:ignore)."
linkedin_points:
  - "306 findings -> 0 in 10 repos (215 in 6 repos + 91 in 4), rescanned from a fresh clone of main. Real code fixes: 3 XSS in lecpage-qr-sync (escapeHtml/escape on slide title, image and room code), 2 unverified downloads in kyle-song (download_verified with streaming SHA-256), CORS allowlist and AIBOM.md in nara-ai-project, server-side systemPrompt plus a CORS regex in openclaw-framework, pip==26.3.1 in archives-law-chatbot."
  - "143 of the 306 findings (46.7%) came from one rule, KR-GOV-KISA-1-04-XSS-001, which flags any innerHTML assignment regardless of value source. Each line needed its value source checked. The work added 272 nextsast:ignore lines across 8 repos, each with a concrete reason."
  - "Zero is a statement about this rule set (L1 + Ultra, L2/L3 off), not a penetration test. The ignore reasons are the author's claim; if the value source changes, the marker has to be revisited."
linkedin_lesson: "A zero-finding report is only as strong as the reason written on each silenced line."
hashtags: ["#Security", "#StaticAnalysis", "#XSS", "#Triage", "#NextSAST"]
---

At 05:41 and 06:03 KST on December 31, NextSAST v7.1 scanned 10 repositories. Six of them returned 215 findings and the other four returned 91. The total was 306, including 18 CRITICAL and 193 HIGH.

At 06:12 and 06:41 the same repositories were scanned again and returned 0. Every repository scored 100.0 on the risk scale.

If all 306 had been vulnerabilities, ten repositories would not have been fixed in half a day. Zero findings does not mean the code became safe, either. This post is about which findings were fixed in code, which were left in place with a reason written down, and what zero covers.

## 306 findings came from two baselines

The tool is NextSAST v7.1 (`changgi/nextsast`, commit `a816638`), running the L1 ruleset (rules_v5, 171 rules) and the Ultra engine with 141 rules. L2 and L3 were off. The target was 10 of the 276 changgi repositories (263 public, 13 private).

There were two baselines because the work ran on two tracks. One scanned the first 6 repositories at 05:41 (`2026-12-31-targeted-baseline`); the other scanned the remaining 4 at 06:03 (`2026-12-31-mid4-before`).

| Baseline | Time (KST) | Repos | Total | C | H | M | L | I |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `2026-12-31-targeted-baseline` | 05:41 | 6 | 215 | 11 | 156 | 15 | 21 | 12 |
| `2026-12-31-mid4-before` | 06:03 | 4 | 91 | 7 | 37 | 2 | 23 | 22 |
| Total | | 10 | 306 | 18 | 193 | 17 | 44 | 34 |

Per repository, before and after. One of the four, `tna-korea-project`, was at zero from the start and got no change.

| Repository | Before (C/H/M/L/I) | After | Final commit |
|---|---:|---:|---|
| `powerlingo` | 48 (0/41/0/0/7) | 0 | `7c8598d` |
| `openclaw-framework` | 43 (3/15/11/13/1) | 0 | `3b0ec6e` |
| `holding-rights` | 41 (0/33/2/4/2) | 0 | `ea4ef4e` |
| `nara-ai-project` | 41 (8/33/0/0/0) | 0 | `4320cc1` |
| `reading-desk` | 41 (0/33/2/4/2) | 0 | `f2157cd` |
| `lecpage-qr-sync` | 33 (7/26/0/0/0) | 0 | `d702c9b` |
| `kamp-records-collab` | 32 (0/3/2/5/22) | 0 | `5ddaee1` |
| `kyle-song` | 26 (0/8/0/18/0) | 0 | `7a5efe9` |
| `archives-law-chatbot` | 1 (0/1/0/0/0) | 0 | `d18e70b` |
| `tna-korea-project` | 0 | 0 | `bc41325` (no change) |

## Nearly half of the 306 came from one innerHTML rule

Merging the top-rule tables of both baselines gives 15 rules covering 273 findings; the other 33 come from rules that did not make the top lists.

| Rule | Total | 6 repos | 4 repos |
|---|---:|---:|---:|
| `KR-GOV-KISA-1-04-XSS-001` | 143 | 120 | 23 |
| `KR-GOV-KISA-4-03-EXCEPT-001` | 34 | 12 | 22 |
| `KR-GOV-KISA-2-09-RAND-001` | 25 | 12 | 13 |
| `ULTRA-TLS-002` | 14 | 11 | 3 |
| `ULTRA-CRYPTO-006` | 9 | 9 | 0 |
| `KR-GOV-KISA-2-03-RAND-WEAK` | 9 | 0 | 9 |
| `ULTRA-FW-002` | 7 | 7 | 0 |
| `RELIABILITY-DEPLOY-NO-ROLLBACK` | 6 | 4 | 2 |
| `RELIABILITY-NO-GRACEFUL-SHUTDOWN` | 6 | 6 | 0 |
| `KR-GOV-KISA-1-05-CMD-001` | 4 | 0 | 4 |
| `ULTRA-OAUTH-003` | 4 | 4 | 0 |
| `AIBOM-AI-UNREGISTERED` | 4 | 4 | 0 |
| `ULTRA-ATTCK-003` | 3 | 0 | 3 |
| `SBOM-NO-LOCKFILE` | 3 | 0 | 3 |
| `ULTRA-INT-002` | 2 | 0 | 2 |
| Others | 33 | | |

XSS-001 alone accounts for 143 findings, 46.7% of the total. The rule flags any `innerHTML` assignment no matter where the value comes from: an empty-string reset, a constant template, a value behind a sanitizing wrapper all match. Deciding whether a line is a false positive meant opening it and tracing the value's source.

In `holding-rights` and `reading-desk` the wrapper named `trustedHtml()` does not escape anything, despite the name. Both repos checked each line to confirm that only `escapeHtml()`, `esc()` or a static translation dictionary is interpolated, and wrote that down as the reason. In `powerlingo` the values came mostly from the `t()` dictionary and static SVG templates.

## Fixed in code: 3 XSS spots and 2 unverified downloads

Five repositories got code changes. The rest kept their logic.

**`lecpage-qr-sync` (33 to 0, `d702c9b`)** — three lines let a value from the course material reach `innerHTML` without escaping. `app/js/app.js` gained `thumbHtml(slide, i)` and `recentRowHtml(deck, item)`, which wrap `slide.title`, `slide.image` and `deck.title` in `escapeHtml()`. `app/js/presenter.js` gained `stripThumbHtml(slide, i)` using `escape()`, and the `roomCode` that comes from the URL `?room=` is now passed through `escape(roomCode)`. `npm test` passed 29/29, the document check passed, and CI finished success.

**`kyle-song` (26 to 0, `7a5efe9`)** — two `urlretrieve` calls without integrity verification were HIGH. A new function in `src/song/common.py`, `download_verified(url, dest, sha256, what)`, downloads into a `.part` file, hashes 1 MiB chunks as they arrive, and deletes the file and raises `ValueError` on a mismatch.

<!--code:src/song/common.py · download_verified (message text translated)-->
```python
    part = dest.with_name(dest.name + ".part")
    digest = hashlib.sha256()
    try:
        with urllib.request.urlopen(url, timeout=120) as resp, open(part, "wb") as out:
            while chunk := resp.read(1 << 20):
                digest.update(chunk)
                out.write(chunk)
        got = digest.hexdigest()
        if got != sha256.lower():
            raise ValueError(f"{what}: SHA-256 mismatch (expected {sha256}, got {got})")
        part.replace(dest)
    finally:
        if part.exists():
            part.unlink()
```

That function now fetches the Noto Sans KR font (10,414,588 bytes) and the GeneralUser GS soundfont (32,319,396 bytes). Three workflows (`ci.yml`, `deploy.yml`, `security.yml`) pin `pip install uv` to `uv==0.13.12`. `uv run pytest -q` reports 81 passed, 15 skipped.

**`nara-ai-project` (41 to 0, `4320cc1`)** — `api/app.py` had CORS at `allow_origins=["*"]`. It now reads an environment variable `CORS_ORIGINS` whose default lists three public demo origins and the local port 8000. A new `docs/AIBOM.md` records the four models loaded through `from_pretrained(` (EXAONE 3.5, nara-sft-v1, bge-m3-korean, nara-classifier-v1) with their source and code location. The CI install line pins `ruff==0.17.8 mypy==2.5.0 pytest==9.2.0` in the workflow.

**`openclaw-framework` (43 to 0, `3b0ec6e`)** — four changes. `lib/streaming.js` passed the request body's `systemPrompt` straight through; it now uses the server constant `MULTI_AGENT_SYSTEM_PROMPT`. The CORS check in `server.js` matched `origin.includes("localhost")`; it is now the exact regex `LOCAL_ORIGIN`. Five MCP servers changed `Access-Control-Allow-Origin: *` to local origins only. The CI template gained a gitleaks step and a secret-first test token.

**`archives-law-chatbot` (1 to 0, `d18e70b`)** — `Dockerfile` ran `pip install --no-cache-dir --upgrade pip`, an unpinned version. It is now `pip==26.3.1`. This line previously carried a `nextsast:ignore` comment saying requirements.txt already pinned every package. It is the only place where a suppression comment was replaced by an actual fix. `pytest` reports 361 passed, 2 skipped.

<figure>
<svg viewBox="0 0 900 460" role="img" aria-label="Diagram: per-repo findings before and after. powerlingo 48, openclaw-framework 43, holding-rights 41, nara-ai-project 41, reading-desk 41, lecpage-qr-sync 33, kamp-records-collab 32, kyle-song 26, archives-law-chatbot 1, tna-korea-project 0, all ending at 0. Code fixes in openclaw-framework, nara-ai-project, lecpage-qr-sync, kyle-song and archives-law-chatbot; holding-rights and reading-desk got reasons plus new CI; powerlingo and kamp-records-collab reasons only; tna-korea-project unchanged.">
  <rect x="0" y="0" width="900" height="460" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Findings per repo, before and after: 48 down to 0</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">Bar is the baseline count · scale 1 finding = 8px · label on the right says whether code changed</text>

  <text x="24" y="86" font-size="11.5" font-weight="700" fill="#0f172a">powerlingo</text>
  <rect x="200" y="72" width="384" height="20" rx="4" fill="#b45309"/>
  <text x="590" y="87" font-size="11" fill="#0f172a">48 to 0</text>
  <text x="660" y="87" font-size="10.5" fill="#64748b">reasons only, 48 lines</text>

  <text x="24" y="120" font-size="11.5" font-weight="700" fill="#0f172a">openclaw-framework</text>
  <rect x="200" y="106" width="344" height="20" rx="4" fill="#b91c1c"/>
  <text x="550" y="121" font-size="11" fill="#0f172a">43 to 0</text>
  <text x="660" y="121" font-size="10.5" fill="#0f766e">code: systemPrompt, CORS, 5 MCP</text>

  <text x="24" y="154" font-size="11.5" font-weight="700" fill="#0f172a">holding-rights</text>
  <rect x="200" y="140" width="328" height="20" rx="4" fill="#b45309"/>
  <text x="534" y="155" font-size="11" fill="#0f172a">41 to 0</text>
  <text x="660" y="155" font-size="10.5" fill="#64748b">reasons, 41 lines, new CI</text>

  <text x="24" y="188" font-size="11.5" font-weight="700" fill="#0f172a">nara-ai-project</text>
  <rect x="200" y="174" width="328" height="20" rx="4" fill="#b91c1c"/>
  <text x="534" y="189" font-size="11" fill="#0f172a">41 to 0</text>
  <text x="660" y="189" font-size="10.5" fill="#0f766e">code: CORS allowlist, AIBOM</text>

  <text x="24" y="222" font-size="11.5" font-weight="700" fill="#0f172a">reading-desk</text>
  <rect x="200" y="208" width="328" height="20" rx="4" fill="#b45309"/>
  <text x="534" y="223" font-size="11" fill="#0f172a">41 to 0</text>
  <text x="660" y="223" font-size="10.5" fill="#64748b">reasons, 41 lines, new CI</text>

  <text x="24" y="256" font-size="11.5" font-weight="700" fill="#0f172a">lecpage-qr-sync</text>
  <rect x="200" y="242" width="264" height="20" rx="4" fill="#b91c1c"/>
  <text x="470" y="257" font-size="11" fill="#0f172a">33 to 0</text>
  <text x="660" y="257" font-size="10.5" fill="#0f766e">code: 3 XSS spots</text>

  <text x="24" y="290" font-size="11.5" font-weight="700" fill="#0f172a">kamp-records-collab</text>
  <rect x="200" y="276" width="256" height="20" rx="4" fill="#b45309"/>
  <text x="462" y="291" font-size="11" fill="#0f172a">32 to 0</text>
  <text x="660" y="291" font-size="10.5" fill="#64748b">reasons, 31 lines</text>

  <text x="24" y="324" font-size="11.5" font-weight="700" fill="#0f172a">kyle-song</text>
  <rect x="200" y="310" width="208" height="20" rx="4" fill="#b91c1c"/>
  <text x="414" y="325" font-size="11" fill="#0f172a">26 to 0</text>
  <text x="660" y="325" font-size="10.5" fill="#0f766e">code: 2 verified downloads, uv pin</text>

  <text x="24" y="358" font-size="11.5" font-weight="700" fill="#0f172a">archives-law-chatbot</text>
  <rect x="200" y="344" width="8" height="20" rx="2" fill="#b91c1c"/>
  <text x="214" y="359" font-size="11" fill="#0f172a">1 to 0</text>
  <text x="660" y="359" font-size="10.5" fill="#0f766e">code: pip==26.3.1</text>

  <text x="24" y="392" font-size="11.5" font-weight="700" fill="#0f172a">tna-korea-project</text>
  <text x="200" y="392" font-size="11" fill="#0f172a">0 to 0</text>
  <text x="660" y="392" font-size="10.5" fill="#64748b">no change, 7 existing ignore lines</text>

  <rect x="16" y="408" width="868" height="36" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="30" y="431" font-size="10.5" fill="#0f172a">Rescan: targeted-after2 06:12, 6 repos, 0 findings · mid4-after 06:41, 4 repos, 0 findings · all 10 at risk score 100.0</text>
</svg>
<figcaption>Figure 1. Before and after per repository. Five repos got code changes; the rest reached zero through reasons written on each line, or through existing markers.</figcaption>
</figure>

`holding-rights` and `reading-desk` have no logic change. They did get a new `.github/workflows/ci.yml` running `node --test` and gitleaks, and both finished success. `tna-korea-project` already had a reason comment on its `random.Random(seed)` line before the 05:41 baseline, so it scanned at zero and got no new commit.

## What was not fixed got a reason on its line

Lines left as they were carry a `nextsast:ignore` marker. The harness `rules/suppression.py` defines three forms: a bare marker drops every finding on that line, a comma list of rule IDs drops only those rules, and `ignore-file` within the first 20 lines suppresses the whole file. Text after a dash is kept as the reason. The module docstring states the principle: with no marker, nothing is discarded, and no default lowers sensitivity.

<!--code:app/js/presenter.js · lecpage-qr-sync line 124 (reason text translated)-->
```js
    compact.innerHTML = rows  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 - rows are key(A~), numbers and booleans only; option text is never placed in this block
```

<!--code:src/song/mv.py · kyle-song line 104 (reason text translated)-->
```python
    rnd = random.Random(7)  # nextsast:ignore KR-GOV-KISA-2-09-RAND-001, KR-GOV-KISA-2-03-RAND-WEAK - placement seed (7) for 90 MV particles: deterministic visuals, not a security random
```

<!--code:expand/js/reader.js · powerlingo line 183 (reason text translated)-->
```js
    tools.innerHTML =  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 - reading tool buttons: static SVG and the t() dictionary only
```

Comparing the commits before and after through `gh api .../compare`, the new `nextsast:ignore` lines total 272 across 8 repositories: `lecpage-qr-sync` 32, `kyle-song` 16, `openclaw-framework` 26, `nara-ai-project` 37, `powerlingo` 48, `holding-rights` 41, `reading-desk` 41, `kamp-records-collab` 31. The 32 in `lecpage-qr-sync` include the 3 lines that were fixed in code, because the rule regex still matches a fixed line and the reason belongs there with it.

The parser misreads one rule ID. The `_RULE_ID` regex picks up IDs that start with prefixes such as `ULTRA`, `KR-GOV-KISA` or `AI`, so inside `AIBOM-AI-UNREGISTERED` it sees `AI-UNREGISTERED` and does not turn off the right rule. The 4 lines hit by that rule carry a bare `nextsast:ignore` without an ID. Those lines load models through `from_pretrained(`; they were handled instead by a new model list, `docs/AIBOM.md`, which records the four models.

A marker is a delete command, not a verification. The scanner simply drops the line. So the reason has to say what was checked: "rows are key(A~), numbers and booleans only" states what the value is, and "deterministic visuals, not a security random" states where the number is used.

## Where the scanner was wrong, checked again in 10 repos

Because the rules are line-level regexes, several context blind spots surfaced during cleanup: the value source on the line is not read, the window is short, or a keyword of another language matches as a substring.

| Rule | What it matched | Actual code |
|---|---|---|
| `ULTRA-TLS-002` | the string `http://` | HWPX XML namespace, sitemap schema URL, a URL scheme prefix check, a 127.0.0.1 loopback MCP server |
| `KR-GOV-KISA-2-09-RAND-001` | `Math.random()` | request IDs, a document id fallback, demo seeds, an art seed `random.Random(7)` |
| `KR-GOV-KISA-4-03-EXCEPT-001` | empty `catch` | an intentional empty catch around a localStorage save |
| `ULTRA-OAUTH-003` | an OAuth flow | PKCE S256, with `code_challenge` and `code_verifier` on the next lines |
| `ULTRA-SESS-001` | a cookie | a BYOK local-storage cookie with `SameSite=Lax` and `Secure` |
| `RELIABILITY-NO-HEALTH-CHECK` | no `/health` | a `/health` route at line 1389, outside the 1000-char window |
| `RELIABILITY-DEPLOY-NO-ROLLBACK` | no rollback | a Docker Compose `deploy:` key and an Actions job key named `deploy:` |
| `KR-GOV-KISA-3-04-CSRF` | CSRF | a Bearer shared-token webhook, not a cookie session |
| `ULTRA-INFO-002` | information leak | `app.disable("x-powered-by")`, a security line |
| `ULTRA-INT-002` | install without integrity | `pnpm install --frozen-lockfile` matched as the substring npm install |
| `ULTRA-AWS-003` | AWS access | CCTV event location, type and confidence strings only |
| `PREDICT-ISMS-WEAK-LOGGING` | weak logging | the substring auth inside `opts.author` |
| `ULTRA-PII-KR-001` | personal data | demo sample names, a JACAR BID number matching the format |
| `ULTRA-AUTH-001` | authentication | `SecurityLevel` enum labels "secret" and "top_secret" for record classification |

The table is not a list of excuses. These are places where the rule engine cannot see context, and a code change can turn the same line into a risk again. That is why each reason states where the value comes from, and a change to that source means revisiting the marker again.

## Zero is zero, and it carries a date and a commit

The final scans ran on a fresh clone of remote `main`. `2026-12-31-targeted-after2` at 06:12:49 returned 0 for 6 repos; `2026-12-31-mid4-after` at 06:41:26 returned 0 for 4 repos. All ten scored 100.0 on the risk scale.

CI: `deploy-prebuilt` on `openclaw-framework` and `nara-ai-project`, test and deploy-prebuilt on `powerlingo`, and the new CI on `holding-rights` and `reading-desk` all finished success. `archives-law-chatbot` has no workflow. Its template includes gitleaks, but an existing HTML balance check fails on a pre-existing drift in `frontend/index.html` (309 div opens against 306 closes), so it was not enabled.

The six workflow file changes were committed through the browser GitHub web editor, because the GitHub App token refuses pushes to `.github/workflows/*`. Two are new CI files for `holding-rights` and `reading-desk`; four pin versions in the `nara-ai-project` and `powerlingo` workflows.

Zero covers a narrow range. Only L1 and Ultra ran today; L2 and L3 were off. This was not a penetration test or dynamic analysis. A vulnerability that matches no rule never enters the number. And the 272 `nextsast:ignore` lines are sentences I wrote. If a sentence is wrong, the zero is wrong too.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="Diagram: composition of the 306 findings and the zero after rescan. 10 repos, 306 findings: CRITICAL 18, HIGH 193, MEDIUM 17, LOW 44, INFO 34. 6 repos had 215 at 05:41 and 4 repos had 91 at 06:03. The 06:12 and 06:41 rescans returned 0 in all 10 with risk score 100.0. Top rules: XSS-001 143, EXCEPT-001 34, RAND-001 25, TLS-002 14.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">The 306 findings and the zero</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">NextSAST v7.1 (a816638) · L1 rules_v5 + Ultra 141 · L2/L3 off · 2026-12-31 05:41-06:41 KST</text>

  <text x="24" y="90" font-size="11.5" font-weight="700" fill="#0f172a">Before · 10 repos, 306 findings</text>
  <rect x="24" y="100" width="50" height="36" fill="#991b1b"/>
  <rect x="74" y="100" width="537" height="36" fill="#dc2626"/>
  <rect x="611" y="100" width="47" height="36" fill="#f59e0b"/>
  <rect x="658" y="100" width="122" height="36" fill="#64748b"/>
  <rect x="780" y="100" width="95" height="36" fill="#94a3b8"/>
  <text x="37" y="123" font-size="12" font-weight="700" fill="#ffffff">18</text>
  <text x="320" y="123" font-size="12" font-weight="700" fill="#ffffff">HIGH 193</text>
  <text x="664" y="123" font-size="11" fill="#ffffff">44</text>
  <text x="800" y="123" font-size="11" fill="#0f172a">34</text>
  <text x="700" y="152" font-size="10.5" fill="#475569">CRITICAL 18 · HIGH 193 · MEDIUM 17 · LOW 44 · INFO 34</text>

  <text x="24" y="190" font-size="11.5" font-weight="700" fill="#0f766e">After · 10 repos, 0 findings · risk score 100.0</text>
  <rect x="24" y="200" width="851" height="36" rx="6" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="380" y="223" font-size="13" font-weight="700" fill="#0f766e">0 findings</text>

  <rect x="24" y="254" width="414" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="38" y="276" font-size="11" font-weight="700" fill="#0f172a">6 repos · 215 to 0</text>
  <text x="38" y="294" font-size="10.5" fill="#475569">05:41 baseline 215, 06:12 after2 0</text>
  <text x="38" y="310" font-size="10.5" fill="#475569">C11 H156 M15 L21 I12 to 0</text>

  <rect x="462" y="254" width="414" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="476" y="276" font-size="11" font-weight="700" fill="#0f172a">4 repos · 91 to 0</text>
  <text x="476" y="294" font-size="10.5" fill="#475569">06:03 mid4-before 91, 06:41 mid4-after 0</text>
  <text x="476" y="310" font-size="10.5" fill="#475569">C7 H37 M2 L23 I22 to 0</text>

  <text x="24" y="350" font-size="10.5" fill="#475569">Top rules: XSS-001 143 (46.7%) · EXCEPT-001 34 · RAND-001 25 · TLS-002 14 · CRYPTO-006 9 · RAND-WEAK 9 · FW-002 7</text>
  <text x="24" y="370" font-size="10.5" fill="#475569">DEPLOY-NO-ROLLBACK 6 · NO-GRACEFUL-SHUTDOWN 6 · OAUTH-003 4 · CMD-001 4 · AIBOM 4 · ATTCK 3 · SBOM 3 · INT 2 · other 33</text>
  <text x="24" y="398" font-size="10.5" fill="#0f766e">Code fixes in 5 repos: lecpage-qr-sync · kyle-song · nara-ai-project · openclaw-framework · archives-law-chatbot</text>
</svg>
<figcaption>Figure 2. The 306 findings included 18 CRITICAL and 193 HIGH. The 10-repo rescan returned 0 in all ten.</figcaption>
</figure>

## What I measured and what I could not

Measured: the totals 215, 91, 0, 0 and the per-severity counts from the 05:41, 06:03, 06:12 and 06:41 KST snapshots. The per-repo before and after with commits `d18e70b`, `3b0ec6e`, `ea4ef4e`, `4320cc1`, `f2157cd`, `7c8598d`, `d702c9b`, `5ddaee1`, `7a5efe9`. File counts and added or deleted lines pulled again today through `gh api .../compare`, and the 272 newly added `nextsast:ignore` lines counted from those diffs. The marker syntax and prefix regex were read from the `rules/suppression.py` source.

Not checked: how many of the 306 were exploitable vulnerabilities was not decided by this scan. For 272 lines outside the five code-fix repos, the reasons are my own statements. How many more findings L2 and L3 would add was not measured today. The 7 existing `nextsast:ignore` lines in `tna-korea-project` were added in an earlier round and were not reviewed again.

<figure>
<img src="/blog/assets/2026-12-31/nextsast-306-en-1231.png" alt="Terminal capture: NextSAST 10 repos, 306 to 0, on 2026-12-31. Baseline: targeted-baseline 05:41 6 repos 215 findings C11 H156 M15 L21 I12, mid4-before 06:03 4 repos 91 findings C7 H37 M2 L23 I22, total 10 repos 306 findings C18 H193 M17 L44 I34. Final: targeted-after2 06:12 6 repos 0 findings risk score 100.0, mid4-after 06:41 4 repos 0 findings risk score 100.0. Fixed in code: lecpage-qr-sync 3 XSS (thumbHtml, recentRowHtml, stripThumbHtml escape), kyle-song download_verified() SHA-256 download x2 uv==0.13.12, nara-ai-project CORS allowlist docs/AIBOM.md ruff==0.17.8, openclaw-framework systemPrompt server constant CORS regex 5 MCP ACAO, archives-law-chatbot pip==26.3.1. nextsast:ignore added 272 lines in 8 repos (compare diff), 0 findings left." width="820" height="526" loading="lazy" decoding="async">
<figcaption>Figure 3. The scan ledger for 05:41-06:41 KST on 2026-12-31: 306 findings in 10 repos to 0, code fixes in 5 repos and 272 lines of stated reasons.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

I re-read the four scan snapshots from 05:41 to 06:41 KST on 2026-12-31 (`targeted-baseline`, `targeted-after2`, `mid4-before`, `mid4-after`): totals 215, 0, 91, 0 with per-repo values. Today I pulled `gh api repos/changgi/<repo>/compare/<before>...<after>` for 9 repositories and counted 272 newly added `nextsast:ignore` lines across 8 repos. The marker syntax and prefix regex in `rules/suppression.py` were read from source. No repository code was changed while writing this post.

</aside>

---

**References**

- Korean edition (same figures, Korean text): https://changgi.archives.ai.kr/blog/posts/nextsast-306-to-zero-10-repos.html
- Earlier post — I Scanned Every One of My 239 GitHub Repos With the Static Analyzer I Built: https://changgi.archives.ai.kr/blog/en/posts/my-scanner-flagged-22562.html
- Earlier post — Is a Rust and Rattle Rewrite Really 25x Faster? 1,015 Identical Findings Across Three Languages: https://changgi.archives.ai.kr/blog/en/posts/nextsast-three-way-core.html
- OWASP — Cross Site Scripting Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- CWE-79 — Improper Neutralization of Input During Web Page Generation (XSS): https://cwe.mitre.org/data/definitions/79.html
- CWE-494 — Download of Code Without Integrity Check: https://cwe.mitre.org/data/definitions/494.html
- Python Docs — hashlib: https://docs.python.org/3/library/hashlib.html
- NextSAST repository: https://github.com/changgi/nextsast
