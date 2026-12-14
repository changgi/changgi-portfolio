---
title: "“Can I Paste This Into an AI?” — Closing the Route Out in Two Air-Gapped Projects"
slug: zero-leak-mcp-architecture
lang: en
date: 2026-12-12
category: architecture
summary: "The way out of air-gapped AI is to remove the route the data would take, not to ban the cloud. A zero-byte masking pipeline that never leaves the browser, a 43-institution MCP gateway, and a design that reports blocking honestly — with the measurements behind each claim."
dek: "In a physically separated network, 'do not use cloud LLMs' is not an answer. Removing the route that carries the original is. Two December projects — an AML lecture harness and a 43-channel archive search — provide the working structure."
tags: ["MCP", "zero-byte masking", "public sector", "pseudonymization", "architecture"]
og: /blog/og/zero-leak-en.png
pair: /blog/posts/zero-leak-mcp-architecture.html
brief:
  question: "Someone asks whether a spreadsheet can go into an AI chat. What answer actually holds up?"
  answer: "Remove the route the original would take. Masking 20,000 rows inside the browser produced 231 alerts in 1.3 seconds and zero bytes on the network panel."
  audience:
    - "Officials weighing generative AI inside air-gapped networks"
    - "Engineers who must pass a data-export review"
    - "Teams searching several institutions from one interface"
  layers:
    - "Layer 1 — file, prompt, logs"
    - "Layer 2 — masking and pseudonyms"
    - "Layer 3 — gateway boundary"
hook: "Twice in December a public official asked me whether it was safe to paste an Excel sheet into an AI chat.\nMy answer is always the same: don't paste it. Make pasting unnecessary."
linkedin_problem: "Korea's administrative and financial networks are physically separated. The usual answer — 'so do not use cloud LLMs' — leaves the team with nothing. The real question is which path the original data takes."
linkedin_points:
  - "The browser is the boundary: 20,000 rows masked and analysed in 1.1–1.45 s with 0 bytes sent out, measured by a meter that wraps fetch, XHR and sendBeacon."
  - "Consistent pseudonyms (#A01, #R01) keep the same person linked across bank files, while the restore map never leaves the machine."
  - "A 43-institution MCP gateway adds an allowlist, a 12 s timebox, a 6 h cache and 60 requests/min — and reports a WAF block as 'unverified' instead of zero results."
linkedin_lesson: "The most useful lesson came from a block that arrived as HTTP 200 with a 1,751-byte error page. We stopped reading it as 'zero results'. We did not try to bypass it."
hashtags: ["#MCP", "#AIAgents", "#PublicSectorAI", "#PrivacyEngineering", "#Archives"]
---

"Can I paste this Excel sheet into an AI?" Two public officials asked me that in December, and both times the answer was the same: don't paste it, make pasting unnecessary. The answer then has to survive two live projects.

Load a synthetic transaction file of 20,000 rows in a browser and alerts for 231 cases appear 1.3 seconds later. The network panel stays empty. The same week, an archive search service was fighting a different problem: one of 43 institutions across eight countries had started blocking automated requests, and the block arrived as **HTTP 200**, not 403.

Both incidents answer one question. Before public-sector AI can be deployed, you have to decide **how far the data may travel**. Answering "no cloud, ever" leaves the field with nothing. What it needs is a design in which the original never has a route out.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">Premise</span>

Security is not a question of trusting the model. It is a question of **removing the path**. A well-behaved model still leaks data if an upload button exists. Remove the path and the original stays put no matter what the model does.
</aside>

## The leak has three surfaces

In practice, data escapes through a narrow set of routes: file upload, prompt text, and tool calls with their logs.

| Surface | What actually leaves | Common mistake | Boundary we set |
|---|---|---|---|
| File upload | Resident registration numbers, account numbers, names in `.xlsx` / `.csv` | "The AI will redact it for me" | Only a masked copy is ever handled. The original has no upload path |
| Prompt text | Copy-paste, screenshots | Pasting a whole table and asking for anonymization | Make the paste unnecessary. Only pseudonymized rows leave |
| Tool calls, logs | Query parameters, vector stores, server logs | Typing a name and account number into a search box | The gateway calls allowlisted channels only; query text carries no originals |

The third surface is discovered last. Teams guard the file, then type "find transactions for Hong Gil-dong, account 110-552-778811" into a search field. The query itself is now the leak. Any search feature therefore needs a step that **rewrites the query without personal data** before it leaves.

## Three rules, and breaking one makes the rest decoration

The rules are short. Break any one and every mechanism downstream becomes decoration.

<ol class="steps">
<li><b>The original never crosses the boundary</b><p>Masking, aggregation and adjudication all finish inside. What leaves is a summary that cannot identify a person even when read by a human.</p></li>
<li><b>Code calculates, the model explains</b><p>Addition, ratios, statute matching and retention decisions belong to deterministic code. The model writes the sentence around the result. Give arithmetic to a model and a wrong number will arrive inside a fluent paragraph.</p></li>
<li><b>Report blocks honestly; never route around them</b><p>If an institution blocks the crawler, say so. No spoofed browser user agents, no proxy pools. Circumvented collection cannot be reproduced, cited or audited.</p></li>
</ol>

## Zero-byte masking: the browser is the boundary

The simplest implementation removes the server. Read the file, mask it, write it back — all inside the browser. With no server there is no upload target, no transfer log, and no conflict with network separation policy.

The rules follow day-to-day practice. Names keep their first and last character (Hong Gil-dong becomes Hong ○-dong). Account numbers keep three leading digits. Resident numbers, phone numbers, email local parts and card numbers lose their middle. What stays matters just as much: corporation names, institution names, ATM locations, timestamps and amounts remain intact. Mask those and the analysis becomes impossible.

The practical obstacle is identity across files. The same person appears in Bank A's export and Bank B's export. Mask each file independently and the link disappears. So pseudonym codes are assigned consistently per type.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

Same original, same code: a name becomes `Hong ○-dong #1`, an account `110-***-****** #A01`, a resident number `#R01`, a phone `#P01`, an email `#E01`, a card `#C01`. Merged files from multiple institutions keep the same person and account linked across sources.
</aside>

<!--code:mask_pii.py (excerpt)-->
```python
# One canonical value, one code — a per-type prefix prevents collisions
PREFIX = {"name": "", "acct": "A", "rrn": "R", "phone": "P", "email": "E", "card": "C"}

def code_for(kind, canonical, table):
    key = (kind, canonical)
    if key not in table:
        table[key] = sum(1 for k in table if k[0] == kind) + 1
    prefix = PREFIX[kind]
    return f"#{prefix}{table[key]:02d}" if prefix else f"#{table[key]}"

# Shape plus code: Hong ○-dong #1 keeps the link while hiding the person
def emit(kind, original, shaped, table):
    return f"{shaped} {code_for(kind, normalize(original), table)}"
```

Restoration runs the other way. The model returns a report containing pseudonym codes; a mapping table that never leaves the local machine turns them back. That table is marked local-only from the moment it is written. Restoration also runs in the browser, and long tokens are replaced first with boundary checks, so restoring `#1` never corrupts `#10`.

The last step is self-inspection: rescan the entire output and fail if even one original value survived. Saying "it is masked" and proving it mechanically are different guarantees.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

On 20,000 synthetic rows, the browser engine and the Python CLI agreed **231/231**. After synchronizing regular expressions and date rules, boundary tests passed **588/588**. Generation of 20,000 rows took 1.1–1.45 s. The generated STR review document (`.doc`, 16,195 bytes) contained **zero** original names or account numbers.
</aside>

## A counter instead of a promise

The usual way to claim zero transfer is a sentence: "This tool does not send your data." To an auditor that sentence is not evidence. So the interface carries a meter. It wraps `fetch`, `XMLHttpRequest` and `sendBeacon`, counts calls and bytes, and displays them next to file count, row count and elapsed time.

<!--code:egress-meter.js (excerpt)-->
```js
// Wrap the transport and expose the real byte count on screen
let bytesOut = 0;
const realFetch = window.fetch;
window.fetch = function (...args) {
  const body = args[1] && args[1].body;
  bytesOut += body ? new Blob([body]).size : 0;
  return realFetch.apply(this, args);
};
// sendBeacon and XHR are counted the same way; the badge shows measured values only
document.querySelector('#meter').textContent =
  `${files} files · ${rows} rows · ${ms} ms · ${bytesOut} bytes out`;
```

During a lecture, clicking the badge opens a popover showing "external API transfer: 0 bytes" as a live measurement. After that change, the audience question shifted from "does it really not send?" to "which paths are you counting?" The second question is far better.

## The MCP gateway: 43 institutions behind one door

Archive search is the mirror problem. Nothing should leave, but dozens of institutions must be reachable **in one sentence**. Forty-three channels in eight countries (20 domestic, 21 overseas, 2 operated in-house) sit behind 20 tools, and a model calls those tools over the Model Context Protocol — an open JSON-RPC 2.0 specification for hosts, clients and servers exchanging tools, resources and prompts.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="Architecture diagram: inside the browser boundary, masking and deterministic analysis finish with zero bytes sent out. Outside, the MCP gateway wraps 43 institutional channels with an allowlist, per-source timebox, cache and rate limit.">
  <defs>
    <marker id="aren" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#8a5715"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13">
    <rect x="20" y="20" width="420" height="390" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="40" y="48" font-size="12" letter-spacing="2" fill="#8a5715">BROWSER BOUNDARY · 0 BYTES OUT</text>
    <rect x="45" y="70" width="170" height="74" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="60" y="98" font-weight="600">Source files</text>
    <text x="60" y="120" fill="#6d6455" font-size="12">xlsx · csv · multi-sheet</text>
    <rect x="245" y="70" width="170" height="74" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="260" y="98" font-weight="600">Masking engine</text>
    <text x="260" y="120" fill="#6d6455" font-size="12">consistent codes · restore map</text>
    <rect x="45" y="180" width="170" height="74" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="60" y="208" font-weight="600">R1–R13 engine</text>
    <text x="60" y="230" fill="#6d6455" font-size="12">deterministic · code computes</text>
    <rect x="245" y="180" width="170" height="74" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="260" y="208" font-weight="600">Egress meter</text>
    <text x="260" y="230" fill="#6d6455" font-size="12">fetch · XHR · beacon</text>
    <rect x="45" y="300" width="370" height="80" fill="#e2efe7" stroke="#1d6444"/>
    <text x="60" y="326" font-weight="600" fill="#1d6444">What leaves</text>
    <text x="60" y="348" fill="#3c362b" font-size="12">pseudonymized tables · aggregates · prose</text>
    <text x="60" y="367" fill="#6d6455" font-size="12">originals, names, accounts, mapping stay inside</text>

    <rect x="480" y="20" width="400" height="390" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="500" y="48" font-size="12" letter-spacing="2" fill="#8a5715">MCP GATEWAY · ALLOWLIST ONLY</text>
    <rect x="500" y="70" width="360" height="66" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="516" y="96" font-weight="600">Model / client</text>
    <text x="516" y="117" fill="#6d6455" font-size="12">JSON-RPC 2.0 · 20 tools</text>
    <rect x="500" y="160" width="360" height="86" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="516" y="186" font-weight="600">Gateway boundary</text>
    <text x="516" y="207" fill="#6d6455" font-size="12">allowlist · 12 s timebox · 6 h cache</text>
    <text x="516" y="227" fill="#6d6455" font-size="12">60 req/min · 1 MB cap · 4-way classification</text>
    <rect x="500" y="270" width="360" height="110" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="516" y="296" font-weight="600">43 institutional channels</text>
    <text x="516" y="318" fill="#6d6455" font-size="12">20 domestic · 21 overseas · 2 in-house</text>
    <text x="516" y="338" fill="#6d6455" font-size="12">National Archives · NARA · TNA · Gallica · Europeana …</text>
    <text x="516" y="360" fill="#8a5715" font-size="12">Blocks are not bypassed → reported as "unverified"</text>

    <path d="M407 107 H445 V103 H472" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#aren)"/>
    <path d="M407 217 H472" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#aren)"/>
    <path d="M680 136 V158" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#aren)"/>
    <path d="M680 246 V268" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#aren)"/>
  </g>
</svg>
<figcaption>Figure 1. Left: a boundary where data does not leave. Right: a boundary where egress is controlled. The same rule — remove the path, or funnel it through one door.</figcaption>
</figure>

Four controls sit in the gateway. An **allowlist** prevents calls to anything outside the 43 registered channels. A **timebox** gives every source 12 seconds so one slow institution cannot dominate the response. A **cache** reuses identical queries for six hours. A **rate limit** allows 60 requests per minute per client and returns 429 beyond that. A 1 MB cap on CSV input (400 above it) blocks compression bombs.

<!--code:route.js (excerpt)-->
```js
// One slow source must not dominate total latency — per-source timebox
const SOURCE_TIMEBOX_MS = 12000;

async function withTimebox(promise, label) {
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve({ label, kind: 'timeout', items: [] }), SOURCE_TIMEBOX_MS);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}
```

## Three incidents worth more than the diagram

The architecture is tidy. The lessons came from things that broke, and none of them were fixed by changing logic. They were fixed by changing **how we classify what we see**.

### A block that arrives as HTTP 200

One day the Korean History Database stopped returning results. Status was 200. The body stopped at 1,751 bytes; the declared length was 1,818. The HTTP client reported a truncated response, and our code interpreted it as "zero results".

The cause was an institutional web application firewall. It returned a block page with status 200, containing the sentence `this request was blocked by the web application firewall`. Because of the length mismatch, that sentence sometimes never arrived.

The fix was a four-way classification: ① a result page with a count ② an explicit zero from the institution ③ a WAF block ④ unknown. Only after separating these four did "no results" stop meaning "we were blocked".

<!--code:nedb_waf.js-->
```js
// Never read "200 + error page" as zero results
export const WAF_RX = /this request was blocked by the web application firewall/i;

// Result-page patterns live in one locale module; the shape is what matters here
export function classify(text, { totalOf, zeroRx }) {
  if (WAF_RX.test(text)) return { kind: 'waf' };
  const total = totalOf(text);            // reads the "total N" line if present
  if (total !== null) return { kind: 'results', total };
  if (zeroRx.test(text)) return { kind: 'zero', total: 0 };
  return { kind: 'unknown' };             // unverified — never reported as zero
}
```

The important decision was not to bypass it. No browser-style user agent, no proxy. The interface says "blocked by the institution's WAF" and offers an alternative route. Collection that defeats a block cannot be cited in a report, and cannot be explained in an audit.

### When 22.1 seconds eats the whole request

The National Library's response time grew to 22.1 seconds and the golden regression suite collapsed. We assumed a code change and traced it, but the structure was untouched. The problem was that **the slowest source governed total latency**.

We split per-source timeboxes into 12 and 9 seconds and cached XML responses for six hours. Total latency fell from 21.7 seconds to about 12, and all 180 golden cases returned with zero errors. We did not remove the slow institution. We made the rest return on time while it was slow.

### Compression bombs and 60 requests a minute

Accepting external input creates attack surface. A small CSV that expands to gigabytes; a script sending the same query hundreds of times per second. The first gets a 400 via the 1 MB cap, the second a 429 via 60 requests per minute. Both are minimum devices to keep the service alive.

<aside class="callout callout--pitfall" markdown="1">
<span class="callout__label">Common mistake</span>

A generous timeout feels safe: "eventually the answer arrives." In practice **one source's latency becomes every user's wait**. Too short and you discard valid responses. Split by source, and show what was discarded.
</aside>

## What this architecture does not do

Limits belong in the article, because they prevent overselling.

- **It is not streaming at scale.** Everything runs in browser memory; beyond a few hundred thousand rows the browser gives out first. That scale moves to an on-premises CLI.
- **Pseudonymization is not anonymization.** Being able to link the same person across files means re-identification remains possible. Korea's Personal Information Protection Act, Article 28-2 requires separated storage of additional information and prohibits processing for the purpose of identifying an individual.
- **Local models are not frontier models.** What runs inside an air gap is limited. That is why calculation and adjudication sit in code and the model concentrates on explanation.
- **Not every channel is always alive.** Maintenance, WAFs and latency are routine. Showing "unverified" for a few of 43 channels is part of the service.
- **This is not a security certification.** It is an engineering note sharing structure and measurements, not an approval on behalf of any institution.

## A seven-line checklist for air-gapped AI

1. **Draw every path the original can take.** File, prompt, query, log.
2. **Move as much computation inside the boundary as possible.** Masking, aggregation, adjudication.
3. **Keep pseudonym codes consistent and the restore map local.**
4. **Attach an egress meter.** Bytes, not assurances.
5. **Funnel external calls through one gateway.** Allowlist, timebox, cache, rate limit as defaults.
6. **Never bypass a block.** Mark it unverified and offer another route.
7. **Treat the regression suite as a contract.** No deploy when a golden case breaks.

The lesson from both December projects is the same. Bringing AI into the public sector is not a model selection problem; it is a **boundary design** problem. Once the boundary holds, the model can reason freely inside it. That is when it is most useful.

<aside class="callout" markdown="1">
<span class="callout__label">Live URLs</span>

- 43-channel archive search — https://korea.archives.ai.kr/channels
- Zero-byte masking and R1–R13 demo — https://kofiu.archives.ai.kr/harness/
- 12 retention and disposal tools — https://archive-bm-tools-web.archives.ai.kr/
- MCP specification — https://modelcontextprotocol.io/specification/2025-06-18
- Personal Information Protection Act, Article 28-2 (pseudonymized information)
</aside>

*All measurements in this article were produced by running the systems on 12 December 2026. Numbers move as features change; check the live links before quoting.*
