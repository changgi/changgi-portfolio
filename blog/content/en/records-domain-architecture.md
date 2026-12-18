---
title: "“How Long Must This Record Be Kept?” How a Records Domain Decided the Architecture"
slug: records-domain-architecture
lang: en
date: 2026-12-19
category: architecture
summary: "The constraints of records management shaped every tool I built. 116 ways to spell a retention period became a verdict engine, a no-egress rule became a zero-byte browser boundary, a block returned as HTTP 200 became a four-way verdict, and 239 repositories ended up behind a 171-rule scanner."
dek: "The Toss Bank Loan article calls its domain “100,000 TPS is less thrilling than 100,000 conditionals.” Records management reads much the same: conditions are harder than throughput. This is a Q&A on how a domain that allows no missing record shaped the tools, from a field question to 239 repositories."
tags: ["Records Management", "Domain Architecture", "Zero Leak", "MCP", "Public AX"]
og: /blog/og/domain-arch-en.png
pair: /blog/posts/records-domain-architecture.html
brief:
  question: "Why does one question — “how long must this record be kept?” — take 239 repositories to answer?"
  answer: "Records constraints set the architecture: 116 retention spellings became a verdict engine, a no-egress rule a zero-byte boundary, an HTTP 200 block a four-way verdict, and 239 repositories a 171-rule scanner."
  audience:
    - "Public-sector staff building AI tools for records work"
    - "Developers who want to see how domain constraints become code"
    - "Planners who search across many institutions at once"
  layers:
    - "L1 — The life of one record"
    - "L2 — Three boundaries"
    - "L3 — Four domain decisions"
hook: "A question I hear at every records-management workshop: “How long must this record be kept?” The legal disposition table holds 116 different spellings of the answer. Answering it took five tools and 239 repositories."
linkedin_problem: "Records management allows no missing record and no misread character. Retention periods arrive in 116 spellings, a portal block can come back as HTTP 200, and an empty lacuna invites a plausible guess. Each of those constraints decided a piece of the architecture."
linkedin_points:
  - "116 retention spellings and 10,084 catalog rows became a parser and a verdict engine: bounds 35/35, batch 183/183, 50-row batch p50 0.369 ms, with “hold” kept as a valid third verdict."
  - "A no-egress rule became a browser-only boundary: 20,000 rows masked in 1.3 s, 231 alerts, 0 bytes out. On December 19 the kofiu-harness suite passed 527 checks, and 50,000 synthetic transactions alerted in 5.41 s."
  - "My own 239 repositories returned 22,562 findings from my own scanner. Fixing the scanner first cut that to 2,821 while real findings moved from 70 to 71."
linkedin_lesson: "Write down what a gate can answer and what it cannot. A hold is a verdict, and a check without a date is only a claim."
hashtags: ["#RecordsManagement", "#Architecture", "#ZeroTrust", "#MCP", "#PublicSector"]
---

At a records-management workshop this month, an attendee asked the question I hear most: “How long must this record be kept?” The legal disposition table says permanent, semi-permanent, 30 years, 10 years, 5 years, 3 years, 1 year. When I opened the 10,084 rows of that table, the retention values split into 116 different spellings.

Records management covers everything from the moment a record is created to the day it is destroyed or kept for good. A loan runs up to 40 years from application to repayment; a record runs 5, 10 or 30 years, or permanent, through transfer and appraisal. Throughput is not the hard part here. One missing record or one misread spelling is an error.

The Toss Bank Loan article describes its domain as “100,000 TPS is less thrilling than 100,000 conditionals.” Records management reads much the same: the hard part is not 100,000 transactions per second but 116 ways to write a retention period. A rate divides by conditions; a retention period divides by spelling, start date and the day a rule takes effect.

This piece is a Q&A about where the tools I built for this domain started and where they landed. My day job is planning and running records-management training at the National Archives of Korea. I did not join as a developer. Every workshop produced questions, and every question sent me back through the statutes. I started writing the answers as code, and the repositories grew to 239. Five of them carry this story.

## Q. What does the records domain actually do?

A record is created or received, filed, assigned a retention period, transferred after 5, 10 or 30 years, and then appraised into one of three endings: destroyed, transferred permanent archive, or held. Records management attaches a rule to every step and makes the rule produce the same answer for anyone who asks.

Three things separate it from other domains.

| Difficulty | What it looks like in records work | What the system must do |
|---|---|---|
| Conditions beat throughput | 116 retention spellings · 10,084 table rows · 6,338 statutes | Read spellings as data, turn articles into rules |
| The horizon is long | 5, 10, 30 years, permanent. A rule set today is cited in a disposal review 30 years from now | Split changing rules from unchanging calculation |
| Errors do not arrive as errors | An institutional block returns HTTP 200, and a plausible gap-fill looks like an answer | Make “cannot confirm” a first-class output |

Those three lines also map the sections below.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: the life of one record. Five stages — creation, filing (1,329 unit tasks), retention (116 spellings), transfer (after 5, 10 or 30 years), appraisal — lead to three endings: destroy, transfer, hold.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">The life of one record — from creation to appraisal, three endings</text>

  <rect x="26" y="56" width="158" height="88" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="38" y="78" font-size="10" letter-spacing="1" fill="#b45309">01</text>
  <text x="38" y="104" font-size="14" font-weight="700" fill="#0f172a">Creation</text>
  <text x="38" y="128" font-size="11" fill="#475569">made or received</text>

  <rect x="197" y="56" width="158" height="88" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="209" y="78" font-size="10" letter-spacing="1" fill="#b45309">02</text>
  <text x="209" y="104" font-size="14" font-weight="700" fill="#0f172a">Filing</text>
  <text x="209" y="128" font-size="11" fill="#475569">1,329 unit tasks</text>

  <rect x="368" y="56" width="158" height="88" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="380" y="78" font-size="10" letter-spacing="1" fill="#b45309">03</text>
  <text x="380" y="104" font-size="14" font-weight="700" fill="#0f172a">Retention</text>
  <text x="380" y="128" font-size="11" fill="#475569">116 spellings</text>

  <rect x="539" y="56" width="158" height="88" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="551" y="78" font-size="10" letter-spacing="1" fill="#b45309">04</text>
  <text x="551" y="104" font-size="14" font-weight="700" fill="#0f172a">Transfer</text>
  <text x="551" y="128" font-size="11" fill="#475569">after 5–30 years</text>

  <rect x="710" y="56" width="158" height="88" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="722" y="78" font-size="10" letter-spacing="1" fill="#b45309">05</text>
  <text x="722" y="104" font-size="14" font-weight="700" fill="#0f172a">Appraisal</text>
  <text x="722" y="128" font-size="10.5" fill="#475569">destroy · transfer · hold</text>

  <path d="M186 95 l8 5 -8 5z" fill="#b45309"/>
  <path d="M357 95 l8 5 -8 5z" fill="#b45309"/>
  <path d="M528 95 l8 5 -8 5z" fill="#b45309"/>
  <path d="M699 95 l8 5 -8 5z" fill="#b45309"/>

  <defs>
    <marker id="ar-en-1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#475569"/>
    </marker>
  </defs>
  <path d="M789 144 V178 H515 V206" stroke="#475569" stroke-width="1.5" fill="none" marker-end="url(#ar-en-1)"/>
  <path d="M661 178 V206" stroke="#475569" stroke-width="1.5" fill="none" marker-end="url(#ar-en-1)"/>
  <path d="M807 178 V206" stroke="#475569" stroke-width="1.5" fill="none" marker-end="url(#ar-en-1)"/>

  <rect x="450" y="210" width="130" height="70" rx="8" fill="#fef3c7" stroke="#b45309"/>
  <text x="464" y="240" font-size="13.5" font-weight="700" fill="#0f172a">Destroy</text>
  <text x="464" y="262" font-size="10.5" fill="#475569">retention expired</text>

  <rect x="596" y="210" width="130" height="70" rx="8" fill="#fef3c7" stroke="#b45309"/>
  <text x="610" y="240" font-size="13.5" font-weight="700" fill="#0f172a">Transfer</text>
  <text x="610" y="262" font-size="10.5" fill="#475569">permanent archive</text>

  <rect x="742" y="210" width="130" height="70" rx="8" fill="#fef3c7" stroke="#b45309"/>
  <text x="756" y="240" font-size="13.5" font-weight="700" fill="#0f172a">Hold</text>
  <text x="756" y="262" font-size="10.5" fill="#475569">cannot decide yet</text>

  <rect x="26" y="292" width="842" height="84" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="318" font-size="11.5" fill="#c9d5e1">A verdict has three endings: transfer, destroy, hold. A hold is a formal answer, not a failure.</text>
  <text x="44" y="344" font-size="11" fill="#c9d5e1">Keep the spellings as data and the calculation as code. Same input, same verdict.</text>
  <text x="44" y="364" font-size="10.5" fill="#7d8da3">10,084 catalog rows · 6,338 statutes · 116 retention spellings · 1,329 unit tasks</text>
</svg>
<figcaption>Figure 1. A record passes five stages and ends at appraisal. The third box, retention, is where the table splits into 116 spellings; hold is the third verdict.</figcaption>
</figure>

## Q. What was the first tool? — retention and disposition

The first question was “Can this unit task be destroyed yet?” It is the most common question in the classroom and the place where answers go wrong most often.

The statutory disposition catalogue holds 10,084 rows drawn from 6,338 statutes, with 51 legal minimum standards across 28 statutes. Copying the table is easy. The verdict is hard because the spelling never comes as one thing. Permanent and semi-permanent are not numbers. Between 30 years and 5 years sit months, days and hours, and “one year or more” and “less than one year” are different cells. A parser had to put 116 spellings on one scale first.

<!--code:archive-bm-tools/mcp/lib/rules.js (excerpt, keys translated)-->
```js
// Put retention periods on one scale — permanent > semi > years > months > days > hours
export const RANK = { permanent: 1e6, semi: 1e5, '30y': 30, '20y': 20, '10y': 10, '5y': 5, '3y': 3, '2y': 2, '1y': 1 };

export function rankOf(period) {
  const raw = String(period ?? '').replace(/\s+/g, '');
  const p = raw.replace(/or more|within|at most|about|up to/g, '');
  if (/^permanent/.test(p)) return RANK.permanent;
  if (/^semi/.test(p)) return RANK.semi;
  const under = /less than/.test(raw) ? 0.1 : 0;       // "less than 1y" is shorter than 1y
  const m = p.match(/^(\d{1,3})y/);
  if (m) return Math.max(0, (RANK[`${m[1]}y`] ?? Number(m[1])) - under);
  // months, days and hours drop onto the same scale … unreadable returns null, not 0
  return null;
}
```

The first ranking gave permanent a 9, semi-permanent an 8 and 30 years a 7. On that scale a 40-year or 25-year period sorted above permanent, and six months ranked longer than one year. The fix was to keep years as their own number and place permanent and semi-permanent above them. An unreadable value returns `null`, not 0. Replacing an unknown with a default makes the verdict quietly wrong.

The verdict has three branches: transfer, destroy, hold. A hold carries a reason: “below the legal minimum”, “could not read the period”, or “no statutory minimum — the institution decides”. For permanent records the clock starts at the end year plus 11 under the supplementary provisions of Article 17①; where the 2027-04-14 amendment must be awaited, the engine does not calculate and leaves a row marked “hold — awaiting amended enforcement decree”.

The engine ships as 12 tools: lookup, disposal verdict, statutory basis check, batch verdict for up to 50 rows, a disposal schedule simulator, search over 1,329 unit tasks, and the three appraisal documents — agenda, resolution and notice. A verdict has to reach a document before a records officer can use it.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

Re-run on December 13. Boundary cases 35/35, batch 183/183, a 50-row batch at p50 0.369 ms and p95 0.828 ms over 200 runs. The same input produced the same hash for CSV and `.doc` across six builds. One row out of 10,084 could not be read: its period cell said “1945”.
</aside>

## Q. How do you use AI on a closed-network PC? — the zero-byte boundary

The second question is “Can I paste this spreadsheet into an AI?” I wrote about it on December 12, and it arrives even more often in records work. Here the spreadsheet carries resident registration numbers and names rather than transaction lines.

The spine of the answer is the same: do not paste; make pasting unnecessary. The original file never leaves the browser. Masking, an alias code for the same person and the same account, analysis and the verdict all finish inside the page. The mapping table stays local, and restoration also runs in the browser. A meter wrapped around `fetch`, `XMLHttpRequest` and `sendBeacon` shows the byte count on screen. Instead of claiming that no request was made, the page shows the number 0 bytes.

Analysis was built as an FIU work harness: 63 articles from seven financial statutes, rules R1–R13 for suspicious-transaction patterns, and four agency presets. Six agencies’ synthetic 52 transactions become 23 alerts in 0.31 seconds; 20,000 synthetic transactions yield 231 alerts in 1.3 seconds. The browser engine and the Python CLI agree on all 231 findings out of 20,000, and the boundary suite of 588 checks passed after the regex and date rules were synchronised.

<figure>
<img src="../../assets/2026-12-19/kofiu-tests-1219.png" alt="Terminal capture: a kofiu-harness integration test run on December 19, 2026 at 07:06. Over 50,000 synthetic transactions, detection takes 4.13 s and produces 6,149 alerts, the total is 5.41 s (9,234 per second), and the run ends with all 527 checks passing." width="820" height="259" loading="lazy" decoding="async">
<figcaption>The 527-check integration suite passed again on the morning of December 19. Over 50,000 synthetic transactions it produced 6,149 alerts in 5.41 seconds.</figcaption>
</figure>

Masking that chases only recall ruins precision. In an evaluation over 300 synthetic documents and 1,961 cells, run in 0.05 seconds, masking 100% of account numbers also erased 227 business registration numbers and agency phone numbers, while 73 account numbers without separators and 65 names that appeared only inside notes stayed visible. So the masking rules state what they do not mask as clearly as what they mask. Corporate names, dates and amounts stay. Mask those and the analysis has nothing left.

## Q. How do you put 43 institutions behind one search? — a gateway that counts blocks

The third question came from the other side: “Can we search all 43 archives and libraries at once?” Eight countries, 43 channels — 20 domestic, 21 overseas, 2 of our own — behind a single door. Formats differ, responses are slow, and above all they block.

The hardest case is a block that comes back as success. The day the National Institute of Korean History’s database began blocking automated requests with a WAF, the response code was 200 and the body stopped at 1,751 bytes. The HTTP client reported a truncated response, and our code almost read it as zero results. So the verdict became four-way: a result page, a confirmed zero from the institution, a WAF block, and cannot determine. “No results” and “we were blocked” now land in different cells.

<figure>
<img src="../../assets/2026-12-19/channels-1219.png" alt="Live screen: the channel status board. Measured at 07:03 on December 19, 2026: 42 channels measured, 37 OK, 0 linked-with-zero-results, 3 lookup failures, 2 blocked by the institution, 1 in-house, 0 unmeasured. The type summary shows 42 measured at an average of 2.2 seconds and says blocks and failures are counted separately from zero results and never bypassed." width="820" height="480" loading="lazy" decoding="async">
<figcaption>The status board at 07:03 on December 19. 42 of 43 channels were measured; 2 institutional blocks and 3 lookup failures are counted apart from zero results.</figcaption>
</figure>

The gateway holds four devices: an allowlist so that only the 43 registered channels can be called, per-source timeboxes of 12 and 9 seconds, a six-hour cache for the same query, and a limit of 60 requests a minute. A CSV that expands when decompressed meets a 1 MB cap and a 400. Blocks are not bypassed. No browser-like user agent and no proxy: the page says “blocked by the institution’s WAF” and points to an alternative route.

Re-running the 180-case golden suite across November and December gave 156 passes, 7 institutional blocks, 13 warnings and 5 errors. All five errors were HTTP 429 from the U.S. NARA. The status board on the same server labels that failure “temporarily unavailable, not zero”, while the tool counted those 15 bytes as our regression. That classifier defect is still on the unfinished list.

## Q. Who guards the 239 repositories? — a 171-rule scanner

“Who scans the 239 repositories I made?” I pointed my static analyzer `nextsast` at all 239 of my GitHub repositories in one run: 12,374 files, 171 rules (135 Ultra). It returned 22,562 findings.

A number that size invites editing code. I opened the scanner first. One rule firing in 232 of 239 repositories is catching a common string. Five defects did most of it: `DES\s*\(` matched inside `includes(`, `z-index:2147483000` looked like an account number, and the correct secret-hiding pattern `${{ secrets.X }}` was reported as a leak.

| Round | Total | What stayed |
|---|---:|---|
| First pass (12-17) | 22,562 | CRITICAL 3,564 |
| Five false-positive fixes | 13,753 | confirmed false positives 6,932 → 137; real findings 70 → 71 |
| Second cleanup | 3,620 | `KR-GOV-KISA-4-03-ASSERT` 6,327 → 94; only 66 of 171 L1 rules were running |
| Third pass | 2,937 | CRITICAL 355 |
| 171-rule switch | 3,683 | more rules, more findings |
| Self-detection and verdict table | 2,856 | self-detections 484 → 0; CRITICAL 201 |
| Rescan of five changed repos (12-18 20:10) | 2,821 | CRITICAL 186 |

What fell was noise; what mattered stayed. Confirmed false positives fell from 6,932 to 137 while real findings moved from 70 to 71. The average repository risk score rose from 3.5 to 9.8 with the code unchanged: false positives had been inflating the risk. The 63 regression tests lock each defect as a pair — zero false positives and the true vulnerability still detected — and the full suite of 1,398 tests passed.

## Four moments when the domain decided the architecture

Looking back, the architecture was set by the domain’s constraints more than by any technology choice. Four moments.

<ol class="steps">
<li><b>Split changing rules from unchanging calculation</b><p>Statute spellings and the catalog live as data; ranking and verdicts live as code. When the table is amended, the data changes and a regression test pins the new rule. Two implementations in two languages were compared across 808 positions with zero mismatches.</p></li>
<li><b>Print a hold when you do not know</b><p>A plausible gap-fill hides the error instead of removing it. In a 748-document corpus, 179 documents hold 756 lacuna positions. Candidates were offered at 373 (15 high, 31 medium, 327 low); 383 carry a reason code and stay blank.</p></li>
<li><b>Remove the path out</b><p>Masking, aggregation and verdicts run inside the browser, and an egress meter shows the bytes that left. Code does the calculation; the model writes explanations and drafts.</p></li>
<li><b>Same input, same answer; the scanner is also a scan target</b><p>Score the same file twice and compare the JSON hash with the timestamp field removed; chain each evidence step to the previous hash and sign it. The 484 self-detections in my own scanner went to zero after the verdict table was fixed.</p></li>
</ol>

<figure>
<svg viewBox="0 0 900 442" role="img" aria-label="Diagram: domain constraints decide the architecture. 116 retention spellings became a spelling parser and verdict engine, proven by bounds 35/35 and batch 183/183. The no-egress rule became a zero-byte browser boundary, proven by 0 bytes out and 20,000 rows in 1.3 s. Blocks from 43 institutions became one gateway with a four-way verdict, proven by golden 180 and a 42/43 live measurement. My 239 repositories led to testing the scanner first, and findings fell from 22,562 to 2,821.">
  <rect x="0" y="0" width="900" height="442" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Domain constraints decide the architecture — four constraints, four proofs</text>
  <text x="40" y="62" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="#b45309">DOMAIN CONSTRAINT</text>
  <text x="332" y="62" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="#b45309">ARCHITECTURE DECISION</text>
  <text x="652" y="62" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="#b45309">MEASURED PROOF</text>

  <rect x="26" y="72" width="272" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="99" font-size="12.5" font-weight="700" fill="#0f172a">116 retention spellings</text>
  <text x="40" y="121" font-size="10.5" fill="#475569">6,338 statutes · 51 minimum standards</text>
  <rect x="318" y="72" width="300" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="332" y="99" font-size="12.5" font-weight="700" fill="#0f172a">Spelling parser + verdict engine</text>
  <text x="332" y="121" font-size="10.5" fill="#475569">start date · switches · 6 hold reasons</text>
  <rect x="638" y="72" width="236" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="652" y="99" font-size="12.5" font-weight="700" fill="#0f172a">Bounds 35/35 · batch 183/183</text>
  <text x="652" y="121" font-size="10.5" fill="#475569">50 rows p50 0.369 ms</text>
  <path d="M303 103 l10 5 -10 5z" fill="#b45309"/>
  <path d="M623 103 l10 5 -10 5z" fill="#b45309"/>

  <rect x="26" y="156" width="272" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="183" font-size="12.5" font-weight="700" fill="#0f172a">Originals cannot leave the network</text>
  <text x="40" y="205" font-size="10.5" fill="#475569">closed network · PII egress ban</text>
  <rect x="318" y="156" width="300" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="332" y="183" font-size="12.5" font-weight="700" fill="#0f172a">Zero-byte boundary in the browser</text>
  <text x="332" y="205" font-size="10.5" fill="#475569">masking · alias codes · egress meter</text>
  <rect x="638" y="156" width="236" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="652" y="183" font-size="12.5" font-weight="700" fill="#0f172a">0 bytes out</text>
  <text x="652" y="205" font-size="10.5" fill="#475569">20,000 rows in 1.3 s · 231 alerts</text>
  <path d="M303 187 l10 5 -10 5z" fill="#b45309"/>
  <path d="M623 187 l10 5 -10 5z" fill="#b45309"/>

  <rect x="26" y="240" width="272" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="267" font-size="12.5" font-weight="700" fill="#0f172a">43 institutions, a block returns 200</text>
  <text x="40" y="289" font-size="10.5" fill="#475569">8 countries · 20 home · 21 abroad · 2 own</text>
  <rect x="318" y="240" width="300" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="332" y="267" font-size="12.5" font-weight="700" fill="#0f172a">One gateway + four-way verdict</text>
  <text x="332" y="289" font-size="10.5" fill="#475569">allowlist · timebox · cache · 60 per min</text>
  <rect x="638" y="240" width="236" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="652" y="267" font-size="12.5" font-weight="700" fill="#0f172a">Golden 180 · 42/43 today</text>
  <text x="652" y="289" font-size="10.5" fill="#475569">37 ok · 3 lookup failures · 2 blocked</text>
  <path d="M303 271 l10 5 -10 5z" fill="#b45309"/>
  <path d="M623 271 l10 5 -10 5z" fill="#b45309"/>

  <rect x="26" y="324" width="272" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="351" font-size="12.5" font-weight="700" fill="#0f172a">My own 239 repositories</text>
  <text x="40" y="373" font-size="10.5" fill="#475569">12,374 files · 171 rules</text>
  <rect x="318" y="324" width="300" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="332" y="351" font-size="12.5" font-weight="700" fill="#0f172a">Test the scanner before the code</text>
  <text x="332" y="373" font-size="10.5" fill="#475569">false-positive verdict table · 63 regression tests</text>
  <rect x="638" y="324" width="236" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="652" y="351" font-size="12.5" font-weight="700" fill="#0f172a">22,562 → 2,821 findings</text>
  <text x="652" y="373" font-size="10.5" fill="#475569">false positives 6,932 → 137 · CRITICAL 186</text>
  <path d="M303 355 l10 5 -10 5z" fill="#b45309"/>
  <path d="M623 355 l10 5 -10 5z" fill="#b45309"/>

  <text x="26" y="423" font-size="10.5" fill="#64748b">A constraint yields a decision; a number tests it. All four rows were measured in December 2026.</text>
</svg>
<figcaption>Figure 2. The left column’s constraints produced the decisions in the middle, and the numbers on the right tested them.</figcaption>
</figure>

## On a December morning, the numbers are measured again

Once a number goes on a slide or into a post, it becomes a promise. So a check runs behind it. Running the same command on the “417 checks pass” in a training deck returned 526 on December 15 and 527 on the December 18 code. A new comparison script stopped on its first run because 526 and 417 disagreed. The slide had stayed the same while the code had grown.

Each post on this blog passes the same gates: build, style (29 Korean and 15 English rules), the brief box, overflow at 390 px, typesetting tail lines, and a UI score. The numbers in this piece were measured directly on the dates named in each section.

## Q. So how far can AI be trusted in records work?

Code owns calculation, verdicts and masking. The model writes the explanation of a result or a first draft. Ask a model for arithmetic and a wrong number arrives inside a plausible sentence; ask it for a verdict and the same question gets different answers. A result that cannot be explained in an audit is not a tool.

Plenty is still open. On December 19, 3 of the 43 channels failed to respond and 2 were blocked by their institutions. Many of the 2,821 valid findings need human triage, and the classifier still calls HTTP 429 our regression. That list becomes the first line of the next session.

“How long must this record be kept?” The question now has an answer. Even with 116 spellings, a tool gives the same answer to the same question. The domain decided the architecture, and that architecture became the default for the next tool.

<aside class="callout" markdown="1">
<span class="callout__label">Where to check</span>

- 43-channel records search and status board — https://korea.archives.ai.kr/channels
- 12 tools for retention and disposition — https://archive-bm-tools-web.archives.ai.kr/promo/
- Zero-byte masking and analysis harness — https://kofiu.archives.ai.kr/harness/
- Classical-document lacuna explorer — https://archive-tools-web.archives.ai.kr/presentation/studio.html
- NextSAST static analyzer — https://nextsast.archives.ai.kr/
</aside>

*Numbers in this piece were measured directly as of December 19, 2026; measurements from December 13, 15, 17 and 18 keep their date. Values change with the code, so check the live links before quoting.*
