---
title: "When an Archive Returns 429, Our Test Suite Calls It Our Bug"
slug: channel-failure-attribution
lang: en
date: 2026-12-15
category: architecture
summary: "A gateway that queries 43 archival collections with one search. We re-ran its 181-case regression suite this morning: 156 passed, 7 were counted as institutional blocks, 13 warnings, 5 hard errors. All five errors came from one institution and one string, Error: HTTP 429. Here is how we separate a refusal from a slowdown from a real regression, and where that separation still fails."
dek: "Three buckets are better than one, until a response belongs to none of them. The fall-through bucket is named failed, and failed means we fix it today. This morning's run found the gap: the same server calls that response a temporary outage on its status board and a bare error in the tool output."
tags: ["MCP", "regression tests", "observability", "public data", "failure classification"]
og: /blog/og/channel-failure-attribution-en.png
pair: /blog/posts/channel-failure-attribution.html
brief:
  question: "When a regression suite turns red, how do you tell our bug from an institution's bad day?"
  answer: "We sort failures into refused, transient and ours, and still check size, forbidden patterns and JSON truncation inside a block. Of 181 cases: 156 pass, 7 blocks, 13 warnings, 5 errors, all 429s."
  audience:
    - "Engineers operating a service that fans out to many external APIs"
    - "Anyone who triages a red test suite every morning"
    - "Teams wiring public-sector data into a product"
  layers:
    - "Layer 1 — three kinds of failure"
    - "Layer 2 — the 12s budget"
    - "Layer 3 — today's 181 cases"
hook: "Five tests failed this morning. The parser was fine. One institution had answered 429, and our suite filed that under our own name."
linkedin_problem: "A red test suite is only useful if the red means you. Fan out to dozens of external APIs and most reds are somebody else's outage — which is exactly how a real regression gets ignored for a week."
linkedin_points:
  - "Sort every failure into three kinds: refused (403/WAF), transient (timeout, budget), and ours. Only the third gets fixed today."
  - "Count blocks in their own column, and only when the service tells the truth and offers an alternate route. Size, forbidden patterns and JSON truncation are still checked inside a block."
  - "12s timebox, 10.5s retry budget, 1.2s minimum attempt. A retry longer than the box turns every failure into 'delayed' and loses the channel's name."
linkedin_lesson: "The three buckets had no slot for HTTP 429, so it fell into 'ours'. 181 cases: 156 pass, 7 blocks, 13 warnings, 5 errors — all 429. Precision, not recall, is where an eval signal rots."
hashtags: ["#MCP", "#Observability", "#Testing", "#AIAgents", "#PublicData"]
---

On the morning of 15 December 2026 I re-ran the 181-case regression suite for a gateway that queries 43 archival collections with a single search. Five cases came back red. The log showed one tool, one institution, and a 15-byte body: `Error: HTTP 429`, and nothing else in it.

There was nothing to fix in the parser. The institution had throttled us for a moment, and the only thing we owned was the sentence we printed about it. Our suite still counted those five cases as our regression.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">Scope of this piece</span>

Numbers were measured at 09:00 KST on 15 December 2026 against the public remote MCP server `korea-archive-mcp` and its golden suite `tests/golden.json` (181 cases). Institutional responses change through the day, so the same run in the afternoon will produce different counts.
</aside>

## One red light carries three meanings

The moment you wire ten institutions together, ten parties own your failures. The national archives may be down for maintenance, our request may be refused, or the institution redesigned a page and the parser is reading yesterday's markup. The responses differ: wait, label it, or fix it before lunch.

So every failure message is sorted into one of three kinds. The classifier lives in a single file, `lib/health_classify.js`, and both the channel status API and the scheduled watchdog import it.

| Kind | What it means | Who fixes it | Shown as |
|---|---|---|---|
| `blocked` | The institution refused us: 401, 403, WAF | Nobody. We do not route around it | ⛔ |
| `transient` | The institution could not answer just now: timeout, budget, delay | Wait, then check once more | 🟡 |
| `failed` | Anything else: parser, structure, our key, our URL | We fix it today | 🔴 |

<!--code:lib/health_classify.js (message strings shown in English)-->
```js
export const BLOCKED_MARKERS = ['access denied', 'WAF block', 'request refused', 'unreachable', 'HTTP 401', 'HTTP 403', 'Forbidden'];
export const TRANSIENT_MARKERS = ['temporarily unavailable', 'timebox', 'response delayed'];

export const classifyChannelError = (msg) => {
  const m = String(msg || '');
  if (m.includes(WAF_MARK) || BLOCKED_RX.test(m)) return 'blocked';
  if (TRANSIENT_RX.test(m)) return 'transient';
  return 'failed';
};
```

The file's own header records what happened before this existed. On 7 December 2026 a domestic history database answered with a WAF page, and the health board counted it as 🔴 every single day. Another channel with the identical refusal was shown as ⛔ and nobody minded, because the two surfaces had grown their own marker rules in separate files. Merging the patterns into one place fixed that class of bug.

Note what the marker list is: Korean phrases our own code writes, plus two HTTP status codes. It is a list of things we expected to see.

## Blocks get their own column

The golden suite checks the shape of each tool's output across 181 cases. While an institution refuses to answer, the shape cannot be checked at all. Counting those as failures turns a green day red, and a suite that is red for reasons nobody owns is a suite people stop reading.

So blocks are counted in a separate column, under one condition: the live service must say so honestly and point to an alternate route. Even inside a block, the response size cap, the forbidden patterns and JSON truncation are still checked, which is what stops a "block" from becoming a hiding place for a real regression.

<!--code:scripts/golden.py-->
```python
BLOCK_RX = re.compile(WAF_RX.pattern + '|' + OUTAGE_RX.pattern + '|' + NET_RX.pattern)
...
is_blocked = bool(txt) and bool(c.get('waf_ok') or c.get('block_ok')) and bool(BLOCK_RX.search(txt))
if is_blocked:  # external block — a missed expectation is explained by the block
    hard = [p for p in probs if p.startswith(('forbidden pattern', 'size ', 'JSON', 'call failed', 'empty response'))]
    miss = [f'block fallback marker missing: /{rx}/' for rx in (c.get('waf_must') or c.get('block_must') or []) if not re.search(rx, txt)]
    probs = hard + miss
```

If the alternate-route sentence is missing, a `block fallback marker missing` problem is appended and the case goes back to being a failure. Seven cases earned the block column this morning. All seven were cross-search, and five of them returned a normal answer after a single retry.

## A retry longer than the timebox erases the channel's name

A single channel has a hard ceiling on how long it may hold the response. Source timebox 12 seconds, a retry-and-attempt budget of 10.5 seconds inside it, minimum attempt 1.2 seconds. A channel that exceeds the ceiling loses its name, and the whole cross-search collapses into one line: `timebox 12s — temporarily unavailable`, which belongs to no channel at all.

The repository records the day we built it backwards. We added three 6-second retries to the U.S. National Archives path. Their sum, around 20 seconds, was longer than the 12-second box, so the result was always the generic timeout. Nobody could tell an institution's outage from a parser regression.

<!--code:lib/retry_budget.js-->
```js
export const SOURCE_TIMEBOX_MS = 12000;
export const SOURCE_RETRY_BUDGET_MS = 10500;   // 12s box minus 1.5s of slack
export const MIN_ATTEMPT_MS = 1200;            // shorter attempts would fake a fast failure

export const canAfford = (deadline, costMs, now = Date.now()) => remainingOf(deadline, now) > costMs;
export const attemptTimeout = (deadline, wantMs, now = Date.now()) =>
  Math.max(MIN_ATTEMPT_MS, Math.min(wantMs, remainingOf(deadline, now)));
```

Computing retries out of the remaining budget makes a channel fail inside the box, under its own name. The slowest-channel measurement that used to dominate a request at 21.7 seconds now lands near 12.

<figure>
<svg viewBox="0 0 900 470" role="img" aria-label="Diagram: one query fans out to 43 channels. Each response is sorted into one of three kinds — refused by the institution, temporarily delayed, or our own regression. The golden suite counts blocks in a separate column while still checking size and forbidden patterns. On the right, the 15 December 2026 tally of 181 cases.">
  <defs>
    <marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#6b7280"/>
    </marker>
  </defs>
  <g font-family="Noto Sans, sans-serif" font-size="13" fill="#1f2937">
    <rect x="24" y="60" width="132" height="64" rx="10" fill="#eef2ff" stroke="#6366f1"/>
    <text x="90" y="86" text-anchor="middle" font-weight="700">One query</text>
    <text x="90" y="106" text-anchor="middle" font-size="11" fill="#4b5563">43 channels</text>

    <path d="M156 92 L214 52" stroke="#6b7280" marker-end="url(#ar2)"/>
    <path d="M156 92 L214 92" stroke="#6b7280" marker-end="url(#ar2)"/>
    <path d="M156 92 L214 132" stroke="#6b7280" marker-end="url(#ar2)"/>

    <rect x="220" y="30" width="150" height="44" rx="8" fill="#f9fafb" stroke="#d1d5db"/>
    <text x="295" y="57" text-anchor="middle" font-size="12">12 s timebox</text>
    <rect x="220" y="70" width="150" height="44" rx="8" fill="#f9fafb" stroke="#d1d5db"/>
    <text x="295" y="97" text-anchor="middle" font-size="12">10.5 s budget</text>
    <rect x="220" y="110" width="150" height="44" rx="8" fill="#f9fafb" stroke="#d1d5db"/>
    <text x="295" y="137" text-anchor="middle" font-size="12">min attempt 1.2 s</text>

    <path d="M370 92 L420 92" stroke="#6b7280" marker-end="url(#ar2)"/>

    <rect x="426" y="18" width="196" height="48" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="524" y="38" text-anchor="middle" font-size="12" font-weight="700">Refused</text>
    <text x="524" y="56" text-anchor="middle" font-size="11" fill="#4b5563">label it, do not route around it</text>

    <rect x="426" y="74" width="196" height="48" rx="8" fill="#fef9c3" stroke="#eab308"/>
    <text x="524" y="94" text-anchor="middle" font-size="12" font-weight="700">Delayed</text>
    <text x="524" y="112" text-anchor="middle" font-size="11" fill="#4b5563">wait, then verify once</text>

    <rect x="426" y="130" width="196" height="48" rx="8" fill="#fee2e2" stroke="#ef4444"/>
    <text x="524" y="150" text-anchor="middle" font-size="12" font-weight="700">Ours</text>
    <text x="524" y="168" text-anchor="middle" font-size="11" fill="#4b5563">parser, key, URL — fix today</text>

    <path d="M622 92 L672 92" stroke="#6b7280" marker-end="url(#ar2)"/>

    <rect x="678" y="18" width="198" height="160" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="777" y="40" text-anchor="middle" font-size="12" font-weight="700">181 cases</text>
    <text x="694" y="66" font-size="12" fill="#15803d">pass 156</text>
    <text x="694" y="90" font-size="12" fill="#a16207">blocked 7</text>
    <text x="694" y="114" font-size="12" fill="#a16207">warnings 13</text>
    <text x="694" y="138" font-size="12" fill="#b91c1c">errors 5</text>
    <text x="694" y="162" font-size="11" fill="#475569">all 5 from nara_search</text>

    <rect x="24" y="238" width="852" height="86" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="44" y="266" font-size="12" font-weight="700">Conditions for the block column</text>
    <text x="44" y="288" font-size="12" fill="#334155">1. the live service states it plainly  2. it offers an alternate route  3. size, forbidden patterns and JSON truncation are still checked</text>
    <text x="44" y="310" font-size="12" fill="#334155">A failure without those markers returns to the regression column — that is the guard against blocks hiding bugs</text>

    <rect x="24" y="344" width="852" height="96" rx="10" fill="#fff" stroke="#cbd5e1"/>
    <text x="44" y="370" font-size="12" font-weight="700">A response with no bucket — HTTP 429</text>
    <text x="44" y="392" font-size="12" fill="#334155">Not a refusal (401/403), not one of the delay phrases the code writes, so it falls through to the empty slot named `failed`</text>
    <text x="44" y="414" font-size="12" fill="#b91c1c">That is where an institution's throttle is filed as our bug. Five cases landed there this morning</text>
    <text x="44" y="434" font-size="11" fill="#64748b">The same server's status board calls it `temporarily unavailable — institution under load (HTTP 429)`</text>
  </g>
</svg>
<figcaption>One query, 43 channels, three kinds of failure. Only the third kind counts against us.</figcaption>
</figure>

## Today's 181 cases: 156 pass, 7 blocks, 13 warnings, 5 errors

A single run takes more than thirteen minutes, past the fifteen-minute cap of the scheduled job, so the suite ran in four slices of 46, 46, 46 and 43 cases. They took 146, 142, 208 and 211 seconds.

| Item | Value | Note |
|---|---|---|
| Cases | **181** | 15 tools |
| Pass | **156** | 86.2% |
| Blocked by institution | **7** | all cross-search, honest fallback verified |
| Warnings | **13** | nara_search 10, cross-search 2, rights 1 |
| Errors | **5** | all nara_search, body `Error: HTTP 429` |
| Response time | p50 1.1 s, p95 12.6 s, max 22.8 s | per case |
| Largest response | 21,591 bytes | cap 24,576 bytes |

The size cap exists because the collaboration platform that hosts this server truncates tool output at 24 KB. Exceed it and the case fails on JSON truncation as well. This morning's largest response sat just inside.

## 429 has no bucket

I fed the classifier the strings that actually came back today.

| Input | Verdict | Correct? |
|---|---|---|
| `Error: HTTP 429` | **failed** | No. The institution throttled us |
| `Error: HTTP 403` | blocked | Yes |
| `WAF block` (translated) | blocked | Yes |
| `temporarily unavailable — institution under maintenance` (translated) | transient | Yes |
| `fetch failed` | failed | Yes. Could be our connection |
| `Jangseogak error (Error: HTTP 403)` (translated) | blocked | Yes |

`failed` carries a promise: we fix it today. While a 429 sits in that bucket, the suite's red light assigns us work we do not own. The cost is not a missed regression but a cry of wolf. Precision decays first, and recall goes with it a month later, once the team learns that red means nothing.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured 15 December 2026, 09:00 KST</span>

- Direct `nara_search` call: body `Error: HTTP 429`, **15 bytes**.
- All five error cases returned that same string, before and after one retry.
- Of the seven blocks, five resolved on the first retry. Two stayed blocked with a proper fallback message.
</aside>

## The status board tells a different story about the same institution

At 09:25 that morning the channel status endpoint reported:

| Item | Value |
|---|---|
| Registered channels | **43** (42 measured, the ledger has no representative query) |
| Whole sweep | **12,854 ms**, slowest channel 11,102 ms |
| Green | **37** |
| Amber | **0** |
| Red | **2** — NARA (HTTP 429), National Archives of Korea (maintenance code 04) |
| Blocked | **3** — Library of Congress (403), DigitalNZ (403, no API key), open government portal (connection timeout) |

The line for NARA is worth reading twice:

```
NARA temporarily unavailable — institution under load (HTTP 429 · 28B response) · not zero results · retry shortly
```

Same institution, same minute. The tool says `Error: HTTP 429`, fifteen bytes, and nothing else. The board says "not zero results" and gives the reader something to do. Without that phrase a user cannot tell an empty result set from a failed query.

This is the same bug the shared classifier file was created to prevent, in a different place: two surfaces composing their own sentences means one of them ends up lying.

## What is blocked from a datacenter is open from a user's desk

The three blocks have three different causes. The Library of Congress refuses this server's network with a 403. DigitalNZ rejects anonymous calls because no API key is configured. The Seoul open-government portal does not even complete a TCP handshake from a datacenter or from overseas, while the same URL opens fine in a browser on a home connection.

None of these is our regression, and none of them justifies saying "the institution is down". The local plugin queries from the user's own network, so the same code receives a different verdict. For teams deploying into a segregated network, that distinction is not a nuance: the same channel is green or ⛔ depending on where the server runs.

## One defect found today, left in place

Moving 429 into the transient list did not happen today. Doing it changes the tally of all 181 cases, and it also requires attaching the honest-fallback sentence to the NARA tool path. That is a two-surface fix, not a one-line fix.

So the post ends by writing the gap down instead. Keeping a green light meaningful turns out to be mostly sentence work, and sentence work is slower than raising a pass count. What this structure buys is not 156 green cases. It is the ability to say, with evidence, that the five red ones were never ours.

<aside class="callout" markdown="1">
<span class="callout__label">Where to check</span>

- Server, 20 tools, 181 golden cases — https://github.com/changgi/korea-archive-mcp
- Live channel board — https://korea.archives.ai.kr/channels
- Plugin and marketplace — https://github.com/changgi/korea-archive-marketplace
- The cases themselves — https://github.com/changgi/korea-archive-mcp/blob/main/tests/golden.json
</aside>

*Every figure here was measured on 15 December 2026 at 09:00 KST: four sliced runs of `scripts/golden.py` and direct calls to `/api/channels/status`. The classification table comes from calling `lib/health_classify.js` as-is. Institutional responses change through the day, so re-measure before quoting these numbers.*
