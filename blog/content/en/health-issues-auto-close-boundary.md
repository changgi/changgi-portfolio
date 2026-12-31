---
title: "Three Monitoring Issues Opened Overnight. Why Did Only One Close Itself?"
slug: health-issues-auto-close-boundary
lang: en
date: 2027-01-01
category: architecture
summary: "At 10:59 KST on December 30, the health workflow for korea-archive-mcp failed on four channels outside its known base list (commons, i815, nara, ndl) and kept issue #552 open. The same run read an external block on foia as a zero-result marker regression and opened #557. commons returned cirrussearch-too-busy and nara returned HTTP 429, both transient faults on the agency side. On December 31 the inline judgment was replaced with scripts/health_watchdog.py, too-busy was added to the transient markers (41 to 44 test items), and the degraded nrich index was reverted to 30,647 records. Only #557, whose recovery was measured at 05:50, was closed."
dek: "An automated issue can close itself only when recovery has been measured. Here is the day the three-way judgment was wired into the workflow, and where it closed, left open, or handed the decision back to a person."
tags: ["MCP", "Failure classification", "Observability", "Evals", "GitHub Actions"]
og: /blog/og/health-boundary-en.png
pair: /blog/posts/health-issues-auto-close-boundary.html
brief:
  question: "When an upstream archive answers 429, 503 or a block page, how far should an auto issue close itself?"
  answer: "Only where recovery was measured. foia #557 recovered at 05:50 KST on Dec 31 and closed; #555 waits for one clean harvest; #552 waits for a human decision on HTTP 503."
  audience:
    - "Operators watching health across 40+ external APIs and archive sites"
    - "Developers whose Actions pipeline opens and closes incident issues"
    - "QA and SRE teams counting block, transient and regression as FP/FN"
  layers:
    - "L1 — two misclassified spots"
    - "L2 — watchdog wired to workflow"
    - "L3 — three auto-close boundaries"
hook: "At 10:59 KST on December 30 the health workflow failed on four channels and opened a regression issue for foia. By the next morning two of the four failures were external and transient, the foia issue was a false alarm, and only one of the three open issues could close itself."
linkedin_problem: "korea-archive-mcp monitors 43 archive sources with a daily GitHub Actions health run that opens auto-health issues. On Dec 30 the run failed on commons (cirrussearch-too-busy-error), nara (HTTP 429), i815 and ndl (HTTP 503), and the foia watchdog opened #557 because it read a blocked response as a marker regression. On Dec 31 we wired the three-way watchdog into the workflow, added too-busy to the transient markers, and reverted a degraded nrich index."
linkedin_points:
  - "The inline v5.2 judgment treated every red row except archives as a failure without rechecking. The repo already had scripts/health_watchdog.py (v5.3) with unit tests since Dec 7, but the GitHub App lacked workflows permission, so the step was committed through the browser editor."
  - "Tests moved from 41 to 44 items (watchdog) and the channel classification and retry budget suite passed 49 items. A Dec 31 06:26 manual run produced 42 rows (35 green, 6 red, 1 blocked), 4 warning lines, and 3 failures outside the known base list: i815, oldnews, ndl."
  - "Recovery was measured before closing: foia answered 0 and 2 hits on two test queries at 05:50 and #557 closed; nrich was rolled back to 30,647 records with ksm still returning a 48-byte empty response, so #555 stayed open; #552 stays open for a policy call on external 5xx."
linkedin_lesson: "Auto-close needs a measured recovery, not a timeout. Block and transient rows earn a warning; a structural regression fails at once; a policy change stays with a person."
hashtags: ["#Observability", "#GitHubActions", "#Evals", "#MCP", "#IncidentManagement"]
---

At 10:59 KST on December 30, the `health` workflow that checks 43 archive sources failed. The failure line reported four channels outside its known base list: commons, i815, nara and ndl. The same run read the foia response as a zero-result marker regression and opened issue #557. An issue that was already open, #552, received the failure record.

Between 05:45 and 06:26 the next morning I re-measured the three issues: #552, #555 and #557. Of the four failures the December 30 run counted, commons was Wikimedia CirrusSearch overload (`cirrussearch-too-busy-error`) and had recovered the next day, and foia was a connection timeout to an external site. Neither was our regression.

This post records how the two misclassifications were fixed, how the judgment script was wired into the workflow, and how far the auto-close rule was turned on. All times are Korea Standard Time. Every number was read from a run log, a screen or a commit.

## Two of the four failures in the Dec 30 run were external transient faults

Here are the channel rows from the 10:59 run on December 30 (run 52659029687) beside the re-measurement at 05:53 to 05:58 on December 31.

| Channel | Dec 30 row | Nature | Dec 31 re-measurement |
|---|---|---|---|
| commons | `Commons API error: cirrussearch-too-busy-error · 1794ms` | external transient (Wikimedia overload) | green, recovered |
| nara | `US NARA temporarily unavailable — agency maintenance or overload (HTTP 429, 28-byte response) · 4841ms` | external transient (rate limit) | red, 429 persists |
| i815 | `Error: HTTP 503 · 1793ms` | external 5xx | red, 503 persists |
| ndl | `Error: HTTP 503 · 2609ms` | external 5xx | red, 503 persists |
| archives | `National Archives temporarily unavailable — agency maintenance (code 04) · 921ms` | known base (portal confirmed) | red, code 04 persists |
| foia | `blocked: Seoul Open Government site unreachable … (connection failed: timeout)` | blocked, not a fault | green, recovered |

Two causes sat behind that run. First, the inline judgment (v5.2) inside `health.yml` treated every red row except `archives`, which has a portal-based explanation, as a failure outside the base list and failed immediately. The repository already had `scripts/health_watchdog.py` (v5.3) with CI unit tests, added in commit `1a3c02e` on December 7. The GitHub App had no `workflows` permission, so the script was never wired into the workflow, and `MAINTAINING.md` line 94 still said the workflow ran the inline judgment.

Second, `cirrussearch-too-busy-error` on commons was absent from the marker lists. Both the server (`lib/health_classify.js`) and the watchdog (`health_watchdog.py`) classified it as `failed`. It is a transient error Wikimedia CirrusSearch returns under overload, and it recovered to green the next day.

In the language of Evals, two of the four failures in the December 30 run were false positives. An external transient fault was counted as our regression. The classifier that decides who owns a failure got the label wrong, and the cost was an alert pointing at us plus the time spent reading logs with nothing to fix.

## Issue #557 opened a regression alert for foia even though the row carried a block marker

In the December 30 run, the foia row was not red but marked as blocked. It read `blocked foia: Seoul Open Government site unreachable — this server network (datacenter or overseas) does not receive automatic access, or the agency is under maintenance (connection failed: timeout) · not zero results · 6133ms`. The health judge counts a blocked row as `blocked`, outside the failure count.

Yet the "foia zero-result marker watch" step inside `health.yml` opened the issue. The step read the `foia:—` value in the cross-search response and called it unreadable. The end of the same response carried the blocked reason line, and that step never looked at it. That broke the external block marker rule used by `golden.yml`, which recognises a blocked marker, a WAF block, an access denial and a temporary agency maintenance notice. The issue title was "foia zero-result marker regression or block: Seoul Open Government response needs recheck".

At 05:50 on December 31 I measured the same two queries again. `cross_search(query='zqxjvwkpq', sources='foia')` returned `foia:0`, a confirmed zero, and `cross_search(query='Cheonggyecheon', sources='foia')` returned `foia:2`. At 05:53 `source_profile(institution='health')` showed foia green, and the 05:56 to 05:58 re-run of `health_watchdog.py` showed foia green as well. The condition that opened the issue was gone, so I left a comment (`issuecomment-8234725839`) and closed it. The close time was 2026-12-30T21:08:35Z, which is 06:08 KST on December 31.

The fix sits in the foia step of `health.yml` (commit `b1434bc`). When the response carries an external block marker like the one in `golden.yml`, the step prints only `::warning::foia access limited` and opens no regression issue. When there is no marker and the response is still unreadable, it opens the issue as before, so a block marker cannot cover a real regression. When `zqxjvwkpq=0` and the second query returns a count, the step closes any open foia issue by itself. I pulled the step's Python block out and ran it against three fake responses: blocked produced a warning only, recovery invoked `gh issue close 557`, and a regression reached the issue creation path.

## The watchdog was wired into the workflow, and too-busy joined the transient markers

Commit `b1434bc` also replaced the production health judgment step in `health.yml`. The v5.2 inline Python was removed, and the step now calls `python3 scripts/health_watchdog.py --url "$PV" --summary "$GITHUB_STEP_SUMMARY"`. Because the repository App lacks `workflows` permission, the commit went in through the browser web editor on the signed-in account, and the committed blob sha `c32dbce1b3b3d4651bd9ed3c4ca409de6a81ea95` matched the local file.

The wired judgment has three rules. A blocked row (unreachable, WAF, 403, access denial) produces a warning only. HTTP 429, timebox, temporary unavailability and too-busy are rechecked after 20 seconds: recovery produces a warning, and a persistent fault counts as a failure. A structural regression without a marker fails at once. The base evidence for archives, portal confirmation or code 04, was kept as is, and the base list and its criteria were not touched.

Commit `d3205a9` added the too-busy marker. `cirrussearch-too-busy` joined `TRANSIENT_MARKERS` in both `lib/health_classify.js` and `scripts/health_watchdog.py` as the same string. The watchdog unit test grew from 41 items to 44, and the channel classification and retry budget suite passed 49 items. The marker table in `MAINTAINING.md` was updated too.

The CI record: verify run 52838837650 (`d3205a9`) succeeded, and verify run 52839056530 (`b1434bc`) succeeded. The latter log shows `health judge tests: 44 items passed`, `channel classification and retry budget tests: 49 items passed`, `verify_doc_sync` and the syntax check. Golden run 52838836906 (`d3205a9`) also succeeded.

At 05:56 to 05:58 on December 31 I ran the new judge against production. The result was `blocked ['loc','dnz'] · known ['archives'] · transient ['nara'] (429 persisted on recheck) · failed ['i815','ndl'] → exit 1 (2 channels outside base list: i815, ndl)`. In the meantime commons, gallica and foia had returned to green. At 05:53 gallica had been transient with a 50-second timebox, and at 05:56 the judge saw it green. A transient fault recovering between two reads happened twice on the same morning.

At 06:26 the same day I dispatched the workflow once more by hand (run 52843220141, head `3db832a`). Its first log line read `42-channel health check (golden query probes)`. The 42 rows were 35 green, 6 red and 1 blocked. Four warning lines appeared: the archives base row, the loc block, a temporary delay on nara that persisted on recheck, and a temporary delay on commons that persisted on recheck. The error line named three channels outside the base list, i815, oldnews and ndl, and the exit code was 1. The foia step returned `foia: zqxjvwkpq=0 · Cheonggyecheon=2` and succeeded, and the failure-record step posted a comment on #552.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="Diagram: how one health response row becomes a failure. A blocked row is logged as blocked with a warning only and stays out of the failure count. Red rows are classified by marker text into blocked, transient or failed. Blocked rows warn only. The archives row is a known base row when portal confirmation or code 04 evidence exists, and warns only. Transient rows are rechecked after 20 seconds: recovery warns, persistence fails. Failed rows fail at once, produce exit 1 and open an auto-health issue. The 06:26 run on December 31 had 42 rows: 35 green, 6 red, 1 blocked, with 4 warning lines and three failures outside the base list: i815, oldnews and ndl.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">How one health row becomes a failure: three-way judgment</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">scripts/health_watchdog.py · marker strings equal lib/health_classify.js · exit 1 means a failed row or a transient that persisted</text>

  <rect x="24" y="72" width="190" height="54" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="38" y="94" font-size="12" font-weight="700" fill="#0f172a">1. health response row</text>
  <text x="38" y="112" font-size="10.5" fill="#334155">green, yellow, red, blocked</text>

  <line x1="214" y1="99" x2="262" y2="99" stroke="#475569" stroke-width="1.4"/>
  <polygon points="262,93 272,99 262,105" fill="#475569"/>

  <rect x="274" y="72" width="190" height="54" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="288" y="94" font-size="12" font-weight="700" fill="#0f172a">2. marker judgment kind()</text>
  <text x="288" y="112" font-size="10.5" fill="#334155">BLOCK · TRANSIENT · FAILED</text>

  <line x1="464" y1="99" x2="516" y2="99" stroke="#475569" stroke-width="1.4"/>
  <polygon points="516,93 526,99 516,105" fill="#475569"/>

  <rect x="528" y="72" width="348" height="54" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="542" y="94" font-size="12" font-weight="700" fill="#0f766e">3. recheck after 20 s, transient only</text>
  <text x="542" y="112" font-size="10.5" fill="#334155">Dec 31 06:26 run: nara 429 and commons too-busy → 2 warning lines</text>

  <rect x="24" y="158" width="200" height="118" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="38" y="180" font-size="12" font-weight="700" fill="#0f172a">blocked</text>
  <text x="38" y="199" font-size="10.5" fill="#334155">denial, WAF, 403, unreachable</text>
  <text x="38" y="217" font-size="10.5" fill="#334155">warning only, not a failure</text>
  <text x="38" y="235" font-size="10.5" fill="#334155">06:26 run: loc, 1 channel</text>
  <text x="38" y="253" font-size="10.5" fill="#64748b">never bypassed</text>

  <rect x="248" y="158" width="200" height="118" rx="9" fill="#fffbeb" stroke="#b45309"/>
  <text x="262" y="180" font-size="12" font-weight="700" fill="#b45309">transient</text>
  <text x="262" y="199" font-size="10.5" fill="#334155">429, timebox, response delay</text>
  <text x="262" y="217" font-size="10.5" fill="#334155">temporary unavailable, too-busy</text>
  <text x="262" y="235" font-size="10.5" fill="#334155">recovered → warning, persists → fail</text>
  <text x="262" y="253" font-size="10.5" fill="#b45309">06:26 run: nara, commons</text>

  <rect x="472" y="158" width="200" height="118" rx="9" fill="#fff7ed" stroke="#b45309"/>
  <text x="486" y="180" font-size="12" font-weight="700" fill="#b45309">failed</text>
  <text x="486" y="199" font-size="10.5" fill="#334155">5xx or parse error, no marker</text>
  <text x="486" y="217" font-size="10.5" fill="#334155">fails at once, exit 1</text>
  <text x="486" y="235" font-size="10.5" fill="#334155">recorded on auto-health issue</text>
  <text x="486" y="253" font-size="10.5" fill="#b45309">06:26 run: i815, oldnews, ndl</text>

  <rect x="696" y="158" width="180" height="118" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="710" y="180" font-size="12" font-weight="700" fill="#0f172a">known base</text>
  <text x="710" y="199" font-size="10.5" fill="#334155">archives code 04</text>
  <text x="710" y="217" font-size="10.5" fill="#334155">portal confirmed</text>
  <text x="710" y="235" font-size="10.5" fill="#334155">warning only, not a failure</text>
  <text x="710" y="253" font-size="10.5" fill="#64748b">criteria unchanged</text>

  <line x1="124" y1="126" x2="124" y2="158" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="348" y1="126" x2="348" y2="158" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="572" y1="126" x2="572" y2="158" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>

  <rect x="24" y="300" width="852" height="52" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="40" y="322" font-size="11.5" font-weight="700" fill="#0f172a">Dec 31 06:26 manual run (run 52843220141, head 3db832a): 42 rows = 35 green, 6 red, 1 blocked</text>
  <text x="40" y="340" font-size="10.5" fill="#334155">4 warning lines (archives base, loc block, nara 429, commons too-busy) · 1 error line (3 channels outside base) · exit 1 · foia step 0 and 2 hits · comment on #552</text>

  <text x="24" y="380" font-size="10.5" fill="#475569">At 05:56 the live judge reported failed ['i815','ndl'], transient ['nara'], blocked ['loc','dnz'] and known ['archives'].</text>
  <text x="24" y="398" font-size="10.5" fill="#475569">The Dec 30 inline v5.2 counted all four red rows as failures without a recheck; commons and nara were external transient faults.</text>
  <text x="24" y="412" font-size="10" fill="#64748b">Source: deliverables/korea-archive-mcp-20261231/health_52843220141.log · code.diff · ANALYSIS.md (run of 2026-12-31 06:26 KST)</text>
</svg>
<figcaption>Figure 1. The three-way judgment that decides whether a health row ends as a warning or a failure, with the numbers from the December 31 06:26 run.</figcaption>
</figure>

## For nrich #555, a harvest cut off between runner and agency was not left in the index

Issue #555 had been open since December 23. That day `nrich-harvest` collected zero records from 21 datasets because plain HTTP requests were answered with 503. After the script moved to HTTPS, 20 datasets came back with 30,647 records. Only `ksm` (ancient inscriptions, idx 51) still returned a 48-byte empty XML from the agency API, so its index was kept and the issue stayed open.

At 05:49 on December 31 I dispatched `nrich-harvest.yml` by hand (run 52837253471, head `8ca2f12`, 20 minutes). It ended in failure. The harvest step exited with rc=3 and 14 quality warnings, the workflow posted an automatic comment (`issuecomment-8234745670`) on the issue, and the job exited 1. It did not auto-close, which is the design: only a clean harvest closes the issue.

The log showed `Errno 104 Connection reset by peer` on 15 datasets, one of them `_ssl.c:994: The handshake operation timed out`. `diary`, `mokgan`, `pattern` and `oldbook` received only the first page of 500 records before the connection dropped, `jcbib` stopped at 1,000, and ten datasets returned zero.

That run produced commit `09607852`. It marked 14 datasets as `kept_previous` and marked 18 records as `withdrawn`, 6 fewer on `jcbib` (1006 down to 1000) and 12 fewer on `mokgan` (512 down to 500). The partial harvest had not crossed the 0.7 quality threshold, so it stayed. I reverted that commit with `3db832a`. `docs/data/nrich_db_meta.json` returned to harvested `2026-12-30T12:16:13Z`, total `30,647`, `withdrawn_kept 0`, and one warning on `ksm`.

At 05:45 I probed all 21 indexes directly. Twenty datasets answered HTTP 200 with a normal `<data>` body. Only `ksm` (idx 51) returned HTTP 200, 48 bytes and zero `<data>` items, the same empty response seen on December 23, 24, 26 and 30. A run at 20:32 on December 30 (run 52741210812) had also lost 16 datasets to connection resets, while a local sandbox harvest at 21:16 the same day (`8ca2f12`) collected 20 of 21 cleanly. The agency's data had not changed. The connection between the GitHub runner and the agency host was resetting.

After `3db832a`, verify run 52840884241, deploy-prebuilt run 52840884123 and pages run 52840881811 all succeeded. I left comment `issuecomment-8234821148` on the issue. The next scheduled harvest is 2027-01-06 at 02:41 KST (cron `41 17 * * 2`), and if `ksm` comes in with the other 20, the workflow closes the issue by itself.

## The registry merge order was a false negative: a stale 200 covering a 404

The merge-order bug in `deliverables/project-registry` that I checked the same day was a misclassification in the opposite direction. `build_registry.py` had been fixed at 20:33 on December 30 and `check_declared.py` at 22:14. Precedence now runs `live-checks-extra.json` < `live-checks.json` < `live-checks-githubio.json`, so the later measurement wins. A rebuild at 22:38 produced `registry.json` with live_urls 93, live_ok 92 and live_fail 1. The one 404 was `korea-records-paper-v20`, where GitHub Pages answered with its Site not found page.

On December 31 I injected a regression case in a working copy. Two URLs for v20 in `live-checks-extra.json` got a stale `200` (287 items), and I rebuilt. With the fixed order the result was live_ok 92, live_fail 1 and product code 404. With the old order, where `extra` is applied last, the result was live_ok 93, live_fail 0 and product code 200 from the injected stale value, which reproduced the defect. Running `check_declared.py` on the injected data printed `0 declared URLs to probe` and normalised the two extra values to 404. A stale 200 that covers a 404 lets the monitor count a dead URL as alive. That is a false negative. The real folder's `registry.json` was left untouched.

<figure>
<svg viewBox="0 0 900 300" role="img" aria-label="Diagram: timeline of the three issues from the failed health run at 10:59 on December 30 to the manual run at 06:26 on December 31. At 05:45 all 21 nrich indexes were probed: 20 normal, ksm 48 bytes. At 05:49 the nrich manual run failed and the index was reverted to 30,647 records. At 05:50 foia recovery was measured on two queries, 0 and 2 hits. At 05:56 the new judge ran live with exit 1 and i815 and ndl failed. At 06:08 issue 557 closed. At 06:26 a manual run posted a comment on 552. Only 557 closed.">
  <rect x="0" y="0" width="900" height="300" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Dec 30 failure to Dec 31 06:26 re-run: one day for three issues</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">all times KST · #557 foia · #555 nrich · #552 health</text>

  <line x1="56" y1="150" x2="856" y2="150" stroke="#475569" stroke-width="2"/>

  <circle cx="86" cy="150" r="8" fill="#b45309"/>
  <text x="86" y="130" font-size="10.5" fill="#b45309" text-anchor="middle">12-30 10:59</text>
  <text x="86" y="178" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">health fails</text>
  <text x="86" y="196" font-size="10.5" fill="#334155" text-anchor="middle">#552, #557 opened</text>

  <circle cx="232" cy="150" r="8" fill="#0f766e"/>
  <text x="232" y="130" font-size="10.5" fill="#0f766e" text-anchor="middle">12-31 05:45</text>
  <text x="232" y="178" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">nrich 21 probes</text>
  <text x="232" y="196" font-size="10.5" fill="#334155" text-anchor="middle">20 normal · ksm 48 B</text>

  <circle cx="392" cy="150" r="8" fill="#b45309"/>
  <text x="392" y="130" font-size="10.5" fill="#b45309" text-anchor="middle">12-31 05:49</text>
  <text x="392" y="178" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">nrich re-run fails</text>
  <text x="392" y="196" font-size="10.5" fill="#334155" text-anchor="middle">index reverted 30,647</text>

  <circle cx="532" cy="150" r="8" fill="#0f766e"/>
  <text x="532" y="130" font-size="10.5" fill="#0f766e" text-anchor="middle">12-31 05:50</text>
  <text x="532" y="178" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">foia recovery measured</text>
  <text x="532" y="196" font-size="10.5" fill="#334155" text-anchor="middle">0 and 2 hits</text>

  <circle cx="650" cy="150" r="8" fill="#b45309"/>
  <text x="650" y="130" font-size="10.5" fill="#b45309" text-anchor="middle">12-31 05:56</text>
  <text x="650" y="178" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">new judge live</text>
  <text x="650" y="196" font-size="10.5" fill="#334155" text-anchor="middle">exit 1 · i815, ndl</text>

  <circle cx="742" cy="150" r="8" fill="#0f766e"/>
  <text x="742" y="130" font-size="10.5" fill="#0f766e" text-anchor="middle">12-31 06:08</text>
  <text x="742" y="178" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">#557 closed</text>
  <text x="742" y="196" font-size="10.5" fill="#334155" text-anchor="middle">#555, #552 OPEN</text>

  <circle cx="850" cy="150" r="8" fill="#b45309"/>
  <text x="850" y="130" font-size="10.5" fill="#b45309" text-anchor="middle">12-31 06:26</text>
  <text x="850" y="178" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">manual run</text>
  <text x="850" y="196" font-size="10.5" fill="#334155" text-anchor="middle">comment on #552</text>

  <text x="24" y="240" font-size="10.5" fill="#475569">Only #557 closed. #555 stayed open because ksm still returns an empty 48-byte body, and #552 stayed open for a policy call on the HTTP 503 rows from i815 and ndl.</text>
  <text x="24" y="260" font-size="10.5" fill="#475569">#557 close time 2026-12-30T21:08:35Z = 12-31 06:08 KST · commits d3205a9, b1434bc, 3db832a</text>
  <text x="24" y="286" font-size="10" fill="#64748b">Source: deliverables/korea-archive-mcp-20261231/ANALYSIS.md · comment-552.md · comment-555.md · comment-557.md</text>
</svg>
<figcaption>Figure 2. From the failed run on Dec 30 to the manual re-run on Dec 31; only issue #557 closed that day.</figcaption>
</figure>

## Three boundaries for auto-close: what closed and what stayed open

One issue closed that day: #557. The evidence was two measured queries. `zqxjvwkpq` returned `foia:0`, a confirmed zero, and `Cheonggyecheon` returned `foia:2`, which shows the zero-result marker is alive. From now on the foia step closes an open issue by itself when it sees that recovery.

Issue #555 stayed open. The last channel, `ksm`, still returns a 48-byte empty body, and a clean harvest cannot be claimed in that state. If the next scheduled run on 2027-01-06 at 02:41 KST collects all 21 channels including `ksm`, the workflow closes the issue. I did not close it by hand, because the only condition for auto-close is a measured recovery.

Issue #552 stayed open because it needs a human decision. Whether the HTTP 503 responses from `i815` and `ndl`, both external 5xx, should count as an agency fault and move to transient or the known list is still open. The current rule says ordinary 5xx and parse errors stay `failed` so a real bug is not hidden, and moving them would change that rule. `nara` 429 remains a failure if it persists on the recheck, as designed. `dnz` at 05:56 came back as a block, HTTP 403 because the server blocks anonymous calls without `DNZ_API_KEY`, so it counted as blocked and stayed out of the failure list. Registering the key restores it.

In the 06:26 run on December 31 the channels outside the base list were `i815`, `oldnews` and `ndl`. `oldnews` was a failure without a marker: `fetch failed · 10377ms`. How to treat those three is the same policy question.

In short, the auto-close boundary has three lines. Close where recovery was measured. Keep a block or a transient as a warning, and close it when recovery evidence appears. When the cause is a policy call, such as an external agency's 5xx, hand it to a person and leave the issue open. The December 15 post, "When an Agency Returns 429, Our Test Counts It as Our Bug", added HTTP 429 to the transient markers. This round wired that judgment into the workflow and extended the auto-close rule to the foia step.

## Values checked this round, and the decision left open

| Item | Value |
|---|---|
| health judge tests | 44 items passed (41 to 44) |
| Channel classification and retry budget tests | 49 items passed |
| `TRANSIENT_MARKERS` | 5: temporary unavailable, timebox, response delay, HTTP 429, cirrussearch-too-busy |
| Dec 31 06:26 manual run | 42 rows = 35 green, 6 red, 1 blocked; 4 warning lines; 3 failures outside base (i815, oldnews, ndl) |
| foia re-measurement | `zqxjvwkpq=0` · `Cheonggyecheon=2` · green at 05:53 and 05:56 |
| nrich index | total 30,647 · withdrawn_kept 0 · 1 warning on ksm · harvested 2026-12-30T12:16:13Z |
| Open issues | #557 CLOSED (06:08 KST) · #555 OPEN · #552 OPEN |
| Commits | `d3205a9` (too-busy marker) · `b1434bc` (workflow wiring, foia marker) · `3db832a` (nrich index revert) |
| Registry | live_ok 92 · live_fail 1 (injected stale 200 under the old order gave 93/0) |

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

Values read from runs and records between 05:45 and 06:30 KST on December 31, 2026. A probe of all 21 nrich indexes: 20 normal, `ksm` (idx 51) HTTP 200 with 48 bytes and zero `<data>` items. `nrich-harvest` run 52837253471 exited rc=3 (14 warnings), failure, no auto-close; after the revert `3db832a` the metadata showed `total 30,647` and `withdrawn_kept 0`. foia at 05:50 returned `zqxjvwkpq=0` and `Cheonggyecheon=2`. The new judge live at 05:56 to 05:58 reported blocked `['loc','dnz']`, known `['archives']`, transient `['nara']`, failed `['i815','ndl']`, exit 1. Manual run 52843220141 (06:26, `3db832a`) had 42 rows with 35 green, 6 red and 1 blocked, 4 warning lines, an error line naming three channels outside the base list (i815, oldnews, ndl), a foia step result of 0 and 2 hits, and a comment on #552. CI verify 52838837650 and 52839056530 succeeded (44 and 49 items), golden 52838836906 succeeded, and verify, deploy-prebuilt and pages runs 52840884241, 52840884123 and 52840881811 succeeded. The registry injection test gave 92/1 with a 404 under the fixed order and 93/0 with a 200 under the old order.

</aside>

One decision remains. Should the HTTP 503 responses from `i815` and `ndl` stay `failed`, or move to transient or the known base, and which marker should cover the `fetch failed` row from `oldnews`? Until that decision is made, auto-close runs only for foia and nrich. The run logs and comment texts sit in the deliverables folder korea-archive-mcp-20261231.

---

**References**

- Korean edition — Three auto-issues counted agency faults as our regression; why did only one close?: https://changgi.archives.ai.kr/blog/posts/health-issues-auto-close-boundary.html
- Previous post — When an Agency Returns 429, Our Test Counts It as Our Bug: https://changgi.archives.ai.kr/blog/en/posts/channel-failure-attribution.html
- korea-archive-mcp repository: https://github.com/changgi/korea-archive-mcp
- Failed run 52659029687: https://github.com/changgi/korea-archive-mcp/actions/runs/52659029687
- Manual run 52843220141: https://github.com/changgi/korea-archive-mcp/actions/runs/52843220141
- nrich-harvest run 52837253471: https://github.com/changgi/korea-archive-mcp/actions/runs/52837253471
