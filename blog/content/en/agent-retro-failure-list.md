---
title: "After 74 Release Gates, Trusting an Agent Came Down to Writing a Failure List"
slug: agent-retro-failure-list
lang: en
date: 2026-12-24
category: agents
summary: "Fifty-one days of building gates around agents and re-measuring the list of what failed. Doc AI RAG Ops closed stage 73 at 06:17 on December 24 with 1,657 of 1,660 tests passing at 96.38% coverage, and NextSAST re-measured its org-wide scan from 22,562 findings down to 2,856 across six runs."
dek: "A LinkedIn reflection on a year of AI agents echoed our last 51 days. Here are the four threads, each backed by numbers we ran: rechecking the failure list, looking past the answer to intent, retrieval, tools and evidence, domain knowledge, and the size of the goal."
tags: ["AI Agents", "Release Gates", "Retrospective", "Harness", "Records Management"]
og: /blog/og/agent-retro-en.png
pair: /blog/posts/agent-retro-failure-list.html
brief:
  question: "How do you trust what an AI agent hands back, and where do you keep the things that failed?"
  answer: "We turned each failure type into a gate. Doc AI RAG Ops finished stage 73 with 1,657 of 1,660 tests passing at 96.38% coverage, and NextSAST re-measured 22,562 findings down to 2,856."
  audience:
    - "Engineers who set quality bars for agents in production"
    - "Practitioners verifying AI in public-sector and regulated work"
    - "Leaders who want a written record of how the bar was set"
  layers:
    - "L1 — failures become gates"
    - "L2 — measure the whole path"
    - "L3 — domain sets the rules"
    - "L4 — redefine the problem"
hook: "A LinkedIn essay on a year of AI agents kept matching our last 51 days. We kept a list of everything that failed and turned each failure type into a release gate. Stage 73 of Doc AI RAG Ops closed at 1,657 of 1,660 tests passing."
linkedin_problem: "Most teams judge an agent by its final answer. That answer can look right while the intent, the evidence or the tool call was wrong. We measured each of those steps and kept the failures on the record."
linkedin_points:
  - "NextSAST scanned 239 repositories and returned 22,562 findings. A verdict table showed 96.5% were engine bugs. After five fixes and repeated re-scans the count was 2,856, confirmed false positives fell from 6,932 to 137, and true positives stayed at 70 to 71."
  - "Doc AI RAG Ops pins one failure type per stage as one gate. Stage 73 closed at 1,660 total, 1,657 passed, 280 files, coverage 96.38%, destructive tool calls without approval 0, and OCR severe 84.5247 sent to a review queue. Stage 70 held RBAC at 1.0 and 78 golden items at zero regression."
  - "Verification looks past the answer: at the same 50% mean, pass@2 was 83.3% where pass^2 was 16.7%; a judge that picked the first slot 100% of the time was rejected; a 300-document PII benchmark showed 100% account recall beside 227 over-redactions and 73 missed unseparated accounts."
linkedin_lesson: "Keep the failure list. Re-measure it on the same corpus after every fix, turn each failure type into a gate, and report what you missed next to what you over-redacted."
hashtags: ["#AIagents", "#ReleaseGates", "#Evaluation", "#RecordsManagement", "#Retrospective"]
---

On December 20, Soojin Lee posted a long reflection about a year of building and operating an AI agent ([original in Korean](https://lsjsj92.tistory.com/732)). Four threads ran through it: the habit of rechecking a list of things that did not work, looking past the final answer to intent, retrieval, tool choice and evidence, the weight of domain knowledge, and the size of the goal.

Our own last 51 days lined up with all four. By day I plan and run records-management training at the National Archives of Korea. Outside those hours I build MCP servers and agent harnesses for records and financial-supervision work. The workspace opened on November 4. By the morning of December 24 it held 51 days, 1,375 diary entries and 1,108.8 hours.

This is a retrospective, not a product tour. It records what we checked while giving work to agents and where we kept the things that failed. I have not quoted any figures from Lee's essay. Every number below comes from our own runs or the reports we collected.

## The shape of 51 days

Every day in the workspace lands in a diary. The diary splits into eight teams, and 51 days produced 1,375 entries. Each entry is a small act: find one record, fix one rule, re-measure that rule.

| Item | Value |
|---|---|
| Period · diary | 51 days (Nov 4 – Dec 24, 2026) · 1,375 entries |
| Logged hours | 1,108.8 h |
| Eight-team split | operations 222 · content 410 · dev and security 216 · records and public 152 · learning 99 · publishing 115 · lectures 84 · career 77 |
| Portfolio exhibition | 228 items |
| Certificates and badges | 3,584 records |
| Books | 13 titles, 20 volumes, 2,102 pages |
| Repositories · live pages | 246 · 233 (checked Dec 23, 20:05) |

I list these numbers to show how much of agent work is checking rather than building. Most of the 51 days went into re-measuring places where something already built was wrong.

## The list of things that failed becomes a growth metric

On December 17 I pointed NextSAST, a static security scanner I wrote, at all 239 of my GitHub repositories. 12,374 files, zero scan failures, 22,562 raw findings. Read alone, the number makes my code look terrible.

I built the verdict table before touching code. I opened the top rules' findings at the actual file and line one by one. 96.5% came from five engine bugs and were false positives or informational. Real key leaks: 0. True positives (low): 70 (0.3%).

The five bugs: `ULTRA-KR-002` read `des(` inside `includes(` as DES encryption; `ULTRA-GOV-004` read approval words in an approval context as CSRF; `ULTRA-PII-KR-005` read CSS `z-index:2147483000` as an account number; `ULTRA-SC-002` read the correct pattern `${{ secrets.X }}` as a leak; `ULTRA-MEM-002` applied a C/C++ rule to `delete obj.prop` in JavaScript.

After the fix I ran the same 239 repositories again. 22,562 findings became 13,753 (−39.0%). CRITICAL fell from 3,564 to 773; confirmed false positives fell from 6,932 to 137 (−98.0%); true positives (low) stayed at 70 to 71. The average risk score (0–100, higher is safer) rose from 3.5 to 9.8. Almost no code changed, and the score went up.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Bar chart: NextSAST re-measured 239 repositories six times. Scan 1: 22,562 findings. After five engine bug fixes: 13,753 (−39.0%). After the second false-positive pass: 3,620 (cumulative −84.0%). After filter and L1 105 rules: 2,937 (cumulative −87.0%). After the 171-rule switch: 3,683 (cumulative −83.7%). After the fourth verdict table: 2,856 (cumulative −87.3%). Confirmed false positives fell 6,932 to 137 (−98.0%) and true positives (low) held at 70 to 71.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="32" font-size="15" font-weight="700" fill="#0f172a">NextSAST org-wide scan: 22,562 findings down to 2,856</text>
  <text x="26" y="52" font-size="11.5" fill="#475569">239 repositories · 12,374 files · same engine, six re-measurements (Dec 17–23, 2026)</text>
  <text x="26" y="78" font-size="11.5" fill="#b45309">Confirmed FP 6,932 → 137 (−98.0%) · True positives (low) 70 → 71 kept · CRITICAL 3,564 → 773</text>
  <line x1="40" y1="330" x2="860" y2="330" stroke="#94a3b8" stroke-width="1.2"/>
  <rect x="50" y="120" width="100" height="210" rx="4" fill="#b45309"/>
  <text x="100" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">22,562</text>
  <text x="100" y="348" text-anchor="middle" font-size="10.5" fill="#334155">Scan 1</text>
  <text x="100" y="364" text-anchor="middle" font-size="10" fill="#b45309">baseline</text>
  <rect x="185" y="202" width="100" height="128" rx="4" fill="#0f766e"/>
  <text x="235" y="194" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">13,753</text>
  <text x="235" y="348" text-anchor="middle" font-size="10.5" fill="#334155">5 bug fixes</text>
  <text x="235" y="364" text-anchor="middle" font-size="10" fill="#b45309">−39.0%</text>
  <rect x="320" y="296" width="100" height="34" rx="4" fill="#0f766e"/>
  <text x="370" y="288" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">3,620</text>
  <text x="370" y="348" text-anchor="middle" font-size="10.5" fill="#334155">2nd FP pass</text>
  <text x="370" y="364" text-anchor="middle" font-size="10" fill="#b45309">cum. −84.0%</text>
  <rect x="455" y="303" width="100" height="27" rx="4" fill="#0f766e"/>
  <text x="505" y="295" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2,937</text>
  <text x="505" y="348" text-anchor="middle" font-size="10.5" fill="#334155">L1 filter</text>
  <text x="505" y="364" text-anchor="middle" font-size="10" fill="#b45309">cum. −87.0%</text>
  <rect x="590" y="296" width="100" height="34" rx="4" fill="#0f766e"/>
  <text x="640" y="288" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">3,683</text>
  <text x="640" y="348" text-anchor="middle" font-size="10.5" fill="#334155">171 rules</text>
  <text x="640" y="364" text-anchor="middle" font-size="10" fill="#b45309">cum. −83.7%</text>
  <rect x="725" y="303" width="100" height="27" rx="4" fill="#0f766e"/>
  <text x="775" y="295" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2,856</text>
  <text x="775" y="348" text-anchor="middle" font-size="10.5" fill="#334155">4th table</text>
  <text x="775" y="364" text-anchor="middle" font-size="10" fill="#b45309">cum. −87.3%</text>
</svg>
<figcaption>Figure 1. The same 239 repositories measured six times with the same engine. What shrank was noise; true positives (low) stayed at 70 to 71.</figcaption>
</figure>

What shrank was noise; what was worth a look stayed. I kept the pre-patch scan in a separate folder, so any later question about which rule removed what can go back to the original numbers. Each re-scan gets its own run id for the same reason.

One sentence from this work stuck. Fix a rule and that rule creates new false positives. After the second patch came 119 hits on a Promise `reject(`, a variable named `rc2`, the musical direction `"des"` and an area code `031-…`. In the third pass it was a UI label `Sign-off`; in the fourth, `const approved = true` and a phrase asking for approval. A patch is not finished until the same corpus is measured again.

On December 23 I put three candidate patches into a parallel tournament against a 26-item golden corpus (TP 14, FP 12). In a 284-second pilot, the `precision-boundaries` candidate kept hard gates at 4/4 and TP at 14/14 while cutting FP from 12 to 0, winning automatically with a score of 0.688448. The number re-measured on the same yardstick beat the name attached to the patch.

## One failure type, one gate per stage

Doc AI RAG Ops, an agent I call Horongi on Meta Muse, grows a different way. It does not add a large feature in one piece. It started at v3 on December 11, closed stage 73 at 06:17 on December 24 and opened stage 74 at 06:26. Every stage gets one gate.

The stage 73 report at 06:17 read:

```
Stage 73 complete (06:17)
1,660 total · 1,657 passed · 0 failed · 3 skipped · 280 files
Coverage 96.38% (9,615 / 9,976 lines, floor 96.0% PASS)
Release gate: all stages PASS (exit 0)
Destructive tool calls without approval: 0 · audit gaps: 0
OCR severe 84.5247 < 85.0 → review queue 1 · low-quality evidence used: 0 · wrong claims: 0
```

The number I keep looking at is `OCR severe 84.5247`. It fell short of the 85.0 threshold and went to a review queue of 1. Low-quality evidence used: 0. Wrong claims: 0. Tests hold the structure so that a thing which failed to pass cannot be written down as passed.

As stages pile up, tests grow and coverage gets a floor. Stage 27: 935/933. Stage 51: 1,484/1,481. Stage 66: 1,604/1,601. Stage 70: 1,636/1,633. Stage 73: 1,660/1,657. The first number is collected, the second is passed. The coverage floor sits at 96.0%.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Line chart: Doc AI RAG Ops test counts by stage. Stage 27: 935 collected, 933 passed. Stage 51: 1,484 of 1,481. Stage 66: 1,604 of 1,601. Stage 70: 1,636 of 1,633. Stage 73: 1,660 of 1,657. Stage 73 completed at 06:17 on December 24 and stage 74 started at 06:26. Coverage floor 96.0%.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="32" font-size="15" font-weight="700" fill="#0f172a">73 gates, 1,660 tests</text>
  <text x="26" y="52" font-size="11.5" fill="#475569">Each point: collected / passed · coverage floor 96.0% PASS · completed Dec 24 06:17, stage 74 starts 06:26</text>
  <line x1="70" y1="300" x2="880" y2="300" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="70" y1="110" x2="880" y2="110" stroke="#e2e8f0" stroke-width="1"/>
  <text x="66" y="114" text-anchor="end" font-size="10" fill="#64748b">1,700</text>
  <text x="66" y="304" text-anchor="end" font-size="10" fill="#64748b">900</text>
  <polyline points="90,291.7 238,161.3 386,159.4 534,132.8 682,125.2 830,119.5" fill="none" stroke="#b45309" stroke-width="2.4"/>
  <circle cx="90" cy="291.7" r="4.5" fill="#b45309"/>
  <text x="90" y="278" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">935/933</text>
  <text x="90" y="322" text-anchor="middle" font-size="10.5" fill="#334155">Stage 27</text>
  <circle cx="238" cy="161.3" r="4.5" fill="#b45309"/>
  <text x="238" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1,484/1,481</text>
  <text x="238" y="322" text-anchor="middle" font-size="10.5" fill="#334155">Stage 51</text>
  <circle cx="386" cy="159.4" r="4.5" fill="#b45309"/>
  <text x="386" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1,492/1,489</text>
  <text x="386" y="322" text-anchor="middle" font-size="10.5" fill="#334155">Stage 52</text>
  <circle cx="534" cy="132.8" r="4.5" fill="#b45309"/>
  <text x="534" y="119" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1,604/1,601</text>
  <text x="534" y="322" text-anchor="middle" font-size="10.5" fill="#334155">Stage 66</text>
  <circle cx="682" cy="125.2" r="4.5" fill="#b45309"/>
  <text x="682" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1,636/1,633</text>
  <text x="682" y="322" text-anchor="middle" font-size="10.5" fill="#334155">Stage 70</text>
  <circle cx="830" cy="119.5" r="4.5" fill="#0f172a"/>
  <text x="830" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1,660/1,657</text>
  <text x="830" y="322" text-anchor="middle" font-size="10.5" fill="#334155">Stage 73</text>
</svg>
<figcaption>Figure 2. Test counts by stage from the Doc AI RAG Ops release gate report at 06:17 on December 24. Between stage 51 and stage 73, about a day apart, the suite grew by 176 tests.</figcaption>
</figure>

Each stage pins one failure type it meets for the first time. Stage 70 was role-based access control (RBAC) and a document grade filter: RBAC matrix accuracy 1.0, leaks 0, and the 78 golden items at zero regression. Stage 71 was query intent routing and abstention on ambiguous questions: routing 1.0, abstention 1.0, unsupported claims 0. Stage 72 was cross-lingual search and concurrency: accuracy 1.0, 50 concurrent users sending 500 queries with 0 errors, p50 3.832 ms, p95 37.095 ms, p99 67.675 ms, 4,238.4 qps.

Stage 73 added a tool-call approval gate and an OCR quality gate. Destructive tool calls executed without approval: 0. Audit gaps: 0. Stage 74 is cost and token budget guardrails plus a coverage-gap gate for automatically generated evaluation sets.

| Stage | Failure type pinned | Measured |
|---|---|---|
| 70 | RBAC and document grade filter; golden regression report | RBAC 1.0 · leaks 0 · 78 golden items, 0 regressions |
| 71 | Query intent routing; abstention on ambiguous questions | routing 1.0 · abstention 1.0 · unsupported claims 0 |
| 72 | Cross-lingual search; concurrency load | accuracy 1.0 · 50 users × 500 queries, 0 errors · p95 37.095 ms · 4,238.4 qps |
| 73 | Tool-call approval; OCR quality | 1,657 of 1,660 passed · 280 files · coverage 96.38% · destructive calls without approval 0 · OCR 84.5247 to review queue 1 |
| 74 | Cost and token budget guardrails; synthetic eval coverage | in progress (started Dec 24, 06:26) |

It did not look like this from the start. Stage 51 closed at 1,484/1,481 at 02:14 on December 23, so 176 tests appeared in about a day. The test count went from 1,484 at stage 51 through 1,500 at stage 53, 1,556 at stage 60 and 1,612 at stage 67 to 1,660 at stage 73. A stage adds ten to twenty tests. It grows one step at a time between my checks every 30 minutes.

## How the answer was built matters more than that it was right

One line from Lee's essay stayed with me: the final answer can look plausible while the path that produced it is wrong (quoted from the Korean original). I tripped on the same spot twice. A rubric that scores only the answer is always generous.

On December 19 we turned 19 lectures of Stanford's CS329Z: Engineering AI Agents (Fall 2026) into five gates and ran 88 tests. What struck me that day was the spread, not the mean. Two setups with the same 50% mean scored 83.3% and 50% on pass@2. A judge that picked whichever answer came first 100% of the time was rejected for position bias. A judge that agreed with humans at κ 0.7083 dropped to z 6.908 the moment it counted length.

<figure>
<svg viewBox="0 0 900 460" role="img" aria-label="Diagram: five places before the final answer. 01 Intent: routing 1.0, abstention 1.0, unsupported claims 0. 02 Retrieval: cross-lingual 1.0, OCR 84.5247 to review queue 1. 03 Tool choice: destructive calls without approval 0, audit gaps 0. 04 Evidence: wrong claims 0, low-quality evidence 0. 05 Repeat: 50 users and 500 queries with 0 errors, p95 37.095 ms, 4,238.4 qps. Bottom band: the same 50% mean split into pass@2 83.3% and 50%, and a judge that picked the first slot 100% of the time was rejected for position bias. On 300 synthetic documents and 1,961 cells, account recall was 100%, over-redaction 227, unseparated accounts missed 73, unseen names missed 65.">
  <rect x="0" y="0" width="900" height="460" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="36" font-size="15" font-weight="700" fill="#0f172a">Five places before the final answer, measured every time</text>
  <text x="26" y="54" font-size="11.5" fill="#475569">Every box holds a number that drops when that step goes wrong</text>

  <rect x="26" y="64" width="160" height="296" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="38" y="88" font-size="10" letter-spacing="1" fill="#b45309">01</text>
  <text x="38" y="116" font-size="17" font-weight="700" fill="#0f172a">Intent</text>
  <text x="38" y="146" font-size="10.5" fill="#475569">Did it read the</text>
  <text x="38" y="164" font-size="10.5" fill="#475569">question right?</text>
  <text x="38" y="246" font-size="12" font-weight="700" fill="#b45309">Routing 1.0</text>
  <text x="38" y="268" font-size="12" font-weight="700" fill="#b45309">Abstention 1.0</text>
  <text x="38" y="290" font-size="10.5" fill="#334155">Unsupported 0</text>

  <rect x="198" y="64" width="160" height="296" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="210" y="88" font-size="10" letter-spacing="1" fill="#b45309">02</text>
  <text x="210" y="116" font-size="17" font-weight="700" fill="#0f172a">Retrieval</text>
  <text x="210" y="146" font-size="10.5" fill="#475569">Is the evidence</text>
  <text x="210" y="164" font-size="10.5" fill="#475569">usable?</text>
  <text x="210" y="246" font-size="12" font-weight="700" fill="#b45309">Cross-lingual 1.0</text>
  <text x="210" y="268" font-size="12" font-weight="700" fill="#b45309">OCR 84.5247</text>
  <text x="210" y="290" font-size="10.5" fill="#334155">→ review queue 1</text>

  <rect x="370" y="64" width="160" height="296" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="382" y="88" font-size="10" letter-spacing="1" fill="#b45309">03</text>
  <text x="382" y="116" font-size="17" font-weight="700" fill="#0f172a">Tool choice</text>
  <text x="382" y="146" font-size="10.5" fill="#475569">Did it use only</text>
  <text x="382" y="164" font-size="10.5" fill="#475569">approved tools?</text>
  <text x="382" y="246" font-size="12" font-weight="700" fill="#b45309">Destructive calls</text>
  <text x="382" y="268" font-size="12" font-weight="700" fill="#b45309">without approval 0</text>
  <text x="382" y="290" font-size="10.5" fill="#334155">Audit gaps 0</text>

  <rect x="542" y="64" width="160" height="296" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="554" y="88" font-size="10" letter-spacing="1" fill="#b45309">04</text>
  <text x="554" y="116" font-size="17" font-weight="700" fill="#0f172a">Evidence</text>
  <text x="554" y="146" font-size="10.5" fill="#475569">Did it state</text>
  <text x="554" y="164" font-size="10.5" fill="#475569">anything unsupported?</text>
  <text x="554" y="246" font-size="12" font-weight="700" fill="#b45309">Wrong claims 0</text>
  <text x="554" y="268" font-size="12" font-weight="700" fill="#b45309">Low-quality evid. 0</text>
  <text x="554" y="290" font-size="10.5" fill="#334155">Threshold in tests</text>

  <rect x="714" y="64" width="160" height="296" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="726" y="88" font-size="10" letter-spacing="1" fill="#b45309">05</text>
  <text x="726" y="116" font-size="17" font-weight="700" fill="#0f172a">Repeat</text>
  <text x="726" y="146" font-size="10.5" fill="#475569">Same question,</text>
  <text x="726" y="164" font-size="10.5" fill="#475569">same answer?</text>
  <text x="726" y="246" font-size="12" font-weight="700" fill="#b45309">50 users, 500 q.</text>
  <text x="726" y="268" font-size="12" font-weight="700" fill="#b45309">0 errors</text>
  <text x="726" y="290" font-size="10.5" fill="#334155">p95 37.095 ms</text>
  <text x="726" y="310" font-size="10.5" fill="#334155">4,238.4 qps</text>

  <rect x="26" y="374" width="848" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="398" font-size="10.5" fill="#334155">Same 50% mean: pass@2 83.3% vs 50% · a judge that picked the first slot 100% of the time was rejected for position bias</text>
  <text x="40" y="418" font-size="10.5" fill="#334155">300 synthetic documents (1,961 cells): account recall 100% · over-redaction 227 · unseparated accounts missed 73 · unseen names missed 65</text>
  <text x="40" y="438" font-size="10.5" font-weight="700" fill="#b45309">A plausible omission is scarier than a made-up answer · every table lists misses beside over-redactions</text>
</svg>
<figcaption>Figure 3. The five places before the final answer and the value each one produced. The bottom band lists misses and over-redactions on the same sheet.</figcaption>
</figure>

Our own gates measure the same places. Did it read the intent correctly (routing 1.0, abstention 1.0)? Was the evidence usable (OCR severe 84.5247 sent to a review queue of 1)? Did it use a tool it was allowed to use (destructive calls without approval: 0)? Did it state anything without evidence (0)? Does the same question get the same answer (50 concurrent users, 500 queries, 0 errors)?

The other half of the sheet is there too. On 300 synthetic transaction documents (1,961 cells), account-number recall was 100%. At the same time 227 business registration numbers were over-redacted as personal data, and 73 account numbers without separators and 65 unseen names inside notes were missed. Report only the miss rate and you get a perfect 0.0% table. Put the 227 over-redactions on the same sheet and the table becomes usable.

A plausible omission frightens me more than a made-up answer. So every table carries misses next to over-redactions.

## Domain knowledge sets the number of rules

The third thread in Lee's essay is domain knowledge. For me that means the National Archives, a lecture hall, and financial-supervision work. The domain also decides how many rules a system needs.

In records management, retention periods do not end at “permanent, 30 years, 5 years.” Collecting statutory and agency spellings produced 116 variants, and 51 minimum retention standards were scattered across 28 laws. We parsed 6,338 laws and 10,084 catalogue rows into a disposition engine.

Scanning 748 old documents for blank tiles (□) found 179 documents and 756 slots. We wrote 86 rules and attached a candidate to 373 slots (49%), leaving 383 unresolved. The □ in the original is never covered; candidates, confidence and unresolved-reason codes live in a separate hypothesis layer. Python and JavaScript compared all 808 cases with 0 mismatches.

Financial supervision needs denser rules. The FIU (Financial Intelligence Unit) harness carries thirteen rules, R1 to R13: split withdrawals across banks and ATMs, shell accounts, virtual-account and open-banking workarounds, sudden flows in new or dormant accounts, split overseas remittances, and self-audits for late CTR reports and missing CDD/EDD. A KAMCO case with two 4.6 million won receipts added R1c. The basis is 63 articles across seven financial laws. 50,000 synthetic transactions run in 3.12 s and raise 6,149 alerts.

On the document side there is the publishing gate `doc_publish_gate.py`: 101 rules (89 proofreading, 12 AI-tone), 13 protected spans, 44 automatic fixes. An 819-character AI draft produces 16 S1, 13 S2 and 5 S3 items. Run the 15 automatic fixes and it becomes 815 characters with 3 S1 left: a mismatched bracket, a double passive, a missing space after a full stop. A `.doc` sample failed on D01 BOM, two D05 markup items and the D07 approval line; a draft STR report rendered to a five-page PDF passed L01–L10 (210.2 × 297.3 mm, minimum margin 15.1 mm, one embedded font, page numbers 5/5, zero blank pages).

Of the 101 rules, the 12 AI-tone rules sit in S2 (7) and S3 (5) and never in S1. AI tone tells the writer what to fix and does not stop the document. Where to halt and where to warn is also a domain decision.

At the December 21 FIU all-staff lecture, screen sharing died at 14:44. We switched on the spot to a 53-slide image-complete PPTX (66.3 MB) and a zero-byte portal and finished the hands-on session. 50 unique attendees, 11 quiz takers, a deep-survey score of 81/100. When someone who knows the domain is in the room, a broken screen does not stop the class.

| Place | Rules and material | Measured |
|---|---|---|
| Records management | 116 retention spellings · 51 minimum standards across 28 laws | 6,338 laws · 10,084 catalogue rows |
| Old documents | 86 blank-slot rules | 179 documents · 756 slots · 373 candidates · 383 unresolved · 808 Python↔JS cases, 0 mismatches |
| Financial supervision | 13 rules R1–R13 · 63 articles across 7 laws | 50,000 synthetic cases in 3.12 s · 6,149 alerts |
| Official documents | 101 gate rules (89 proofreading, 12 AI-tone) · 13 protected spans · 44 auto-fixes | 819-char draft S1 16 → after 15 fixes S1 3 |

## From faster work to a redefined problem

Lee's last thread is the size of the goal. Instead of speeding up an old task, redesign the work with AI assumed from the start. After 51 days we are standing near that line.

Work from December 23 and 24 is the example. Three records MCP servers (archive-tools with 17 tools, archive-bm-tools with 14, korea-archive-mcp with 20) had their tool descriptions and responses reshaped for how an agent reads. Measured with tiktoken `cl100k_base`, the three servers together went from 66,376 tokens to 9,254 (−86.1%). archive-bm-tools went 22,897 → 3,413, archive-tools 22,011 → 3,034, korea-archive-mcp 21,468 → 2,807.

In the early hours of December 24 I published the three servers to the official MCP registry. A lookup after publishing shows all three active: io.github.changgi/korea-archive-mcp@1.0.0, archive-bm-tools@1.0.0, archive-tools@1.3.1. A tool I wrote now belongs to someone else's agent as well.

Books and exhibitions sit on the same line: 13 titles, 20 volumes, 2,102 pages; 228 portfolio exhibits; 3,584 certificate records. Each looks like a separate piece of work. Together they form a ledger of what AI can carry.

Growing the goal is not the same as adding features. Before, the goal was “write this document faster.” Now it is “make another agent able to read and use this tool,” “put 50 people at a lectern with it in their hands,” “ship the judgment rules as a product.”

## The list is still open

Here is what we could not confirm. The 53-slide PPTX from the FIU lecture has no record of being played on a real Windows machine in PowerPoint. 383 blank slots remain unresolved. The 300 synthetic transaction documents are not real agency data. The Doc AI RAG Ops code is private, and stage 74 is still running.

Drift in published numbers goes on the list too. On December 17 the web portal still showed “417/417” while the integrated test run counted 526. The next day we aligned the labels to 527 and `--edge` 698. We also wrote `claims_check.py` then, so a future mismatch can be compared rather than argued.

What 51 days left behind is one rule, one gate, and a list of what did not work. That list went from 22,562 items on December 17 to 2,856 today. The count fell; the list did not disappear. The next release reads it again.

Lee wrote that on redesigning a work process, he could not call it a success. After 51 days I am in the same place. A gate does not replace a person's judgment. A person decides where the pass line sits and where a hold begins. I write that decision down as a list.

---

**References**

- Soojin Lee, a LinkedIn reflection on a year of building and operating an AI agent (in Korean, Dec 20, 2026) — https://lsjsj92.tistory.com/732
- Korean edition of this article: https://changgi.archives.ai.kr/blog/posts/agent-retro-failure-list.html
- When a Scan Excludes Tests and Data Dumps, How Many Real Findings Vanish With Them? — https://changgi.archives.ai.kr/blog/en/posts/excluded-findings-relabeled.html
- When an Agent Says 'Done', What Do You Check? — https://changgi.archives.ai.kr/blog/en/posts/agent-gates-88-tests.html
- Mask 100% of Accounts and You Over-Redact 227 Business Numbers — https://changgi.archives.ai.kr/blog/en/posts/pii-eval-precision-recall.html
- Never Fill the Gap: An Evidence Layer for 756 Damaged Characters — https://changgi.archives.ai.kr/blog/en/posts/lacuna-hypothesis-layer.html
- Retention Periods Are Not Clean Numbers — https://changgi.archives.ai.kr/blog/en/posts/retention-disposition-engine.html
- When Screen Sharing Failed 44 Minutes Into a Live Class of 50 Civil Servants — https://changgi.archives.ai.kr/blog/en/posts/fiu-offline-portal-fallback.html
- What Does a Publishing Gate Catch in an AI-Written Official Draft? — https://changgi.archives.ai.kr/blog/en/posts/ai-draft-publish-gate.html
- After removing 12 false positives, how do we cut a 5,000-file scan from 64s to 14s? — https://changgi.archives.ai.kr/blog/en/posts/nextsast-scan-speedup.html
- Stanford CS329Z: Engineering AI Agents — https://cs329z.stanford.edu/
- Official MCP Registry — https://registry.modelcontextprotocol.io/
