---
title: "Seven Places Where \"Can I Put This in an AI?\" Gets Answered"
slug: seven-tools-field-guide
lang: en
date: 2026-12-18
category: architecture
summary: "Seven tools built for Korean public records and financial supervision, measured again on 18 December 2026. Forty-two archive channels answered in 8.1 seconds, 52 transactions became 23 alerts in 0.31 seconds, and 1,396 regression tests passed. Here is which tool to open at which stop, and what each one leaves for a person to check."
dek: "Choosing a tool comes down to where it stops, not what features it lists. Seven stops: search, damaged text, retention, masking, phone calls, code, and the paste box. For each one, this is what the tool computes, what it leaves as a candidate, and what the numbers from today actually cover."
tags: ["MCP", "Public sector", "Security", "Tool guide", "Measured"]
og: /blog/og/seven-tools-en.png
pair: /blog/posts/seven-tools-field-guide.html
brief:
  question: "Is there a rule for deciding which AI tool to open, and how far to trust what it returns?"
  answer: "The seven tools differ by where they stop. On 18 December the live checks returned 37 of 42 archive channels green, 23 alerts from 52 transactions, and 1,396 passing regression tests."
  audience:
    - "Public-sector staff evaluating AI tools before adoption"
    - "Engineers adding AI to records management or financial supervision"
    - "Anyone who wants a standard before recommending a tool to others"
  layers:
    - "Layer 1 — what leaves the boundary"
    - "Layer 2 — what a machine judges"
    - "Layer 3 — what a person confirms"
hook: "42 archive channels answered in 8.1 seconds. 52 transactions turned into 23 alerts in 0.31 seconds. 1,396 regression tests passed. All of it is easy to quote, and none of it tells you where the tool stops."
linkedin_problem: "Public-sector teams keep asking the same question about every file: can this go into an AI? I built seven tools that each answer it at a different point, and re-measured all seven live on 18 December 2026."
linkedin_points:
  - "Search: 43 registered archive channels, 42 measured, 37 green, 3 errors, 2 blocked, 8,118 ms total"
  - "Judgement: 52 transactions from six institutions became 23 alerts in 0.31 s, with masking precision at 76.3% for account numbers and recall at 100%"
  - "Code: 171 rules, 1,396 regression tests passing, 9 of 14 vulnerable sample files caught, self-scan at 0 findings"
linkedin_lesson: "The useful line is not what a tool can do. It is where it stops and hands the decision back to a person."
hashtags: ["#MCP", "#PublicSectorAI", "#RecordsManagement", "#AISecurity", "#BuildInPublic"]
---

On the morning of 18 December I opened seven live screens one after another, to read the numbers printed on each of them again as today's values. Forty-two archive channels answered in 8.1 seconds. Fifty-two transactions from six financial institutions became 23 alerts in 0.31 seconds. A 171-rule regression suite passed 1,396 tests.

The seven tools are not one product family. They were built at different times for different people. What they share is the sentence I hear most often in this work: "Can I put this into an AI?" The answer depends on which stop you are at, and that is why there are seven tools.

These are the stops, with today's measurements, and what to check before you trust what comes back.

## The seven tools divide by where they stop

Two groups. Three tools sit where material crosses a boundary: a query to other institutions, a phone line, a pasted sentence. Four sit where the original never leaves the machine.

<figure>
<svg viewBox="0 0 900 396" role="img" aria-label="Diagram: the seven tools split by whether material crosses a boundary. The top lane is what leaves: queries from korea-archive-mcp, the phone line for the voice agent, and the paste box where the browser extension works. The bottom lane is what stays inside the machine: archive-tools, archive-bm-tools, kofiu-harness and NextSAST. A dashed line marks the institutional and carrier boundary.">
  <rect x="0" y="0" width="900" height="396" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="32" font-size="15" font-weight="700" fill="#0f172a">Where material crosses the boundary, and where it does not</text>

  <text x="26" y="58" font-size="11" font-weight="700" fill="#9a3412">Crossing the line — what leaves is a query, a call, or a pasted sentence</text>
  <rect x="26" y="68" width="262" height="86" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="42" y="92" font-size="12" font-weight="700" fill="#7c2d12">korea-archive-mcp</text>
  <text x="42" y="112" font-size="10" fill="#9a3412">a query goes out to 43 archives</text>
  <text x="42" y="130" font-size="10" fill="#9a3412">records come back with a source URL</text>

  <rect x="306" y="68" width="262" height="86" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="322" y="92" font-size="12" font-weight="700" fill="#7c2d12">Voice AML Desk</text>
  <text x="322" y="112" font-size="10" fill="#9a3412">the phone line is the boundary</text>
  <text x="322" y="130" font-size="10" fill="#9a3412">0 bytes of raw text stored</text>

  <rect x="586" y="68" width="288" height="86" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="602" y="92" font-size="12" font-weight="700" fill="#7c2d12">Zero-Leak AI Guard</text>
  <text x="602" y="112" font-size="10" fill="#9a3412">right in front of the AI input box</text>
  <text x="602" y="130" font-size="10" fill="#9a3412">pseudonyms are swapped first</text>

  <line x1="26" y1="176" x2="874" y2="176" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="26" y="196" font-size="10" fill="#475569">institutional and carrier boundary — past it, another network and another set of terms apply</text>

  <text x="26" y="226" font-size="11" font-weight="700" fill="#166534">Staying inside — nothing leaves the browser or the PC</text>
  <rect x="26" y="236" width="196" height="92" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="42" y="258" font-size="11" font-weight="700" fill="#14532d">archive-tools</text>
  <text x="42" y="276" font-size="10" fill="#166534">reading old documents</text>
  <text x="42" y="294" font-size="10" fill="#166534">16 read-only tools</text>
  <text x="42" y="312" font-size="10" fill="#166534">gaps stay as hypotheses</text>

  <rect x="238" y="236" width="196" height="92" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="254" y="258" font-size="11" font-weight="700" fill="#14532d">archive-bm-tools</text>
  <text x="254" y="276" font-size="10" fill="#166534">retention and disposition</text>
  <text x="254" y="294" font-size="10" fill="#166534">0 bytes sent to a server</text>
  <text x="254" y="312" font-size="10" fill="#166534">the officer decides</text>

  <rect x="450" y="236" width="196" height="92" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="466" y="258" font-size="11" font-weight="700" fill="#14532d">kofiu-harness</text>
  <text x="466" y="276" font-size="10" fill="#166534">masking and detection</text>
  <text x="466" y="294" font-size="10" fill="#166534">runs as browser JavaScript</text>
  <text x="466" y="312" font-size="10" fill="#166534">works without a model</text>

  <rect x="662" y="236" width="212" height="92" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="678" y="258" font-size="11" font-weight="700" fill="#14532d">NextSAST</text>
  <text x="678" y="276" font-size="10" fill="#166534">static code analysis</text>
  <text x="678" y="294" font-size="10" fill="#166534">finishes on the PC</text>
  <text x="678" y="312" font-size="10" fill="#166534">0 bytes in a default scan</text>

  <rect x="26" y="344" width="848" height="34" rx="6" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="366" font-size="11" fill="#c9d5e1">either way the last stop is the same — a person reads the candidates and the evidence again</text>
</svg>
<figcaption>A query leaving the building and a document leaving the building carry different risk. So the seven stops get measured on different scales, not one.</figcaption>
</figure>

The order below follows the work: search, damaged text, retention, masking, calls, code, and the paste box. At each stop I note when to open the tool, what today's numbers are, and what to check in the result.

## When you do not know where the record is, start with search

A single report needs 19th-century Korean material. Four domestic institutions and four overseas archives, each with its own search syntax, is half a day of tab switching. `korea-archive-mcp` handles that stop.

Connecting takes one line. No login, no API key.

<!--code:register the connector-->
```
claude mcp add --transport http korea-archive https://korea.archives.ai.kr/api/mcp
```

Twenty tools open up: six overseas (TNA, NARA, Internet Archive, Gallica, Europeana), nine domestic (Korean History DB, the National Archives of Korea, the National Library, the Seoul Archives, the information disclosure portal and others), and five utilities for cross-collection search, rights checks and report templates. Every response carries the holding institution and the source URL.

At 10:07 on 18 December, 42 channels were called for real: 37 green, 3 errors, 2 blocked. Total elapsed 8,118 ms, slowest channel 6,122 ms. The three errors were the US Foreign Relations series (unreadable response), NARA (HTTP 429), and the National Archives of Korea (code 04). The two blocked were the Library of Congress (HTTP 403) and the Seoul open-government plaza, which timed out.

One thing to check when you read that board: whether a failed channel shows up as "0 results". Zero results and a failed lookup are opposites, and both can look like the number 0 on a screen. This tool had a classifier that counted HTTP 429 as its own fault; that was fixed on 15 December, and 429 now prints as "temporarily unavailable, not zero results".

What could not be measured is printed too. Search precision and recall have no human-built answer list yet, so they are unmeasured. The fact label on the tool's own front page rates it B overall, 7 of 8 verification items, with 3 items listed as unmeasurable. Unmeasured items are separated out instead of being scored as failures.

## Damaged text stops at making the page readable

You found the document, and it is written in cursive hanja and idu, with ink damage where the character is now a box. That is the reading stop, and `archive-tools` is the tool that handles it.

The one-minute studio takes one document and walks down four steps: original text, modern Korean, evidence for each gap, and a printable card. All 16 tools are read-only. The corpus holds 726 documents from 131 collections, with 756 gap positions. Of those, 373 positions have a candidate character with a confidence value and the rule that produced it, drawn from 86 rules.

The remaining 383 positions are still unresolved. That number is the point. A gap is left in place in the original text, and a candidate arrives as an unconfirmed hypothesis. A person confirms it against the scanned page. The tool does not fill half the gaps and does not present an estimate as a reading.

The 203-piece 3D exhibition and the 200 commentary pieces follow the same rule. Each commentary pairs the original with a modern rendering and 270 cross-checks. For a class or an exhibition you need to be able to say "this character is still unknown" and have the page agree.

## Retention decisions stop at a candidate, not a verdict

Retention and disposition fill a records officer's year: production notices, transfers, access reviews, appraisal, destruction. Each one starts with opening a table of legal periods. The tool at this stop is `archive-bm-tools`, published as the `records-skills` plugin.

<!--code:install the Claude Code plugin-->
```
/plugin marketplace add changgi/archive-bm-tools
/plugin install records-skills@changgi-archive-bm-tools
```

The page carries 10,084 rows of statutory retention periods, 51 statutory minimum rows across 28 statutes, 13 tools, 1,329 unit-task rows, and a disposition timeline of 1,200 files across ten years. Batch judgement runs up to 50 records at once and exports an official document or CSV. The 176 in-page tests all pass, and the judgement runs without sending anything to a server.

The first line of the page states the boundary: "the script checks and fills the forms, the officer decides and submits." Calculation belongs to the tool; approval and submission belong to a person.

There is a second thing to check. The same word "permanent" produces different deadlines depending on the year a record was created. The code computes the old schedule at end year plus 11 under the supplementary provision, and separately handles the transfer scope changed by the amendment effective 14 April 2027. Where neither rule settles the case, it returns "held, pending the amended decree" instead of a verdict. When you read a disposition on that screen, read the cited provision with it.

## A spreadsheet that cannot leave the building is masked and judged in the browser

Transaction files from financial companies cannot go to an external AI, and in an air-gapped network they cannot leave at all. Reconciling six institutions' formats and spotting suspicious flows by hand is half a day. That is the `kofiu-harness` stop.

Open it in a browser and load the files. Three stages run on the spot: personal data is masked with zero bytes leaving, rules R1 to R13 look for suspicious transactions, and the cited provisions are attached to a draft STR. The files never go to a server.

The sample run: 52 transactions from six institutions produced 23 alerts in 0.31 seconds at risk score 100 of 100. Masking hit 49 values, and the knowledge base covers 7 statutes and 63 provisions. Four agency presets (the FIU, the Korea Customs Service, the Fair Trade Commission and KAMCO) change only column names and thresholds.

The check here is masking precision. This tool is built for recall first. Across 300 synthetic documents, account numbers scored 100% recall and 76.3% precision. Resident registration numbers scored 100% recall and 79.5% precision, phone numbers 100% recall and 71.5% precision. The screen says why phone numbers over-redact: institutional switchboard numbers are masked too.

Recall of 100% means nothing gets past. Precision of 76.3% means about one value in four did not need masking. For records that leave your desk, over-masking is the safer error, but you still need to read the list once. The 23 alerts have the same character: a rule produced a candidate, and the compliance process decides whether it is reported.

## A judgement taken over the phone goes to the side that stops

The same judgement over a phone line is the Voice AML Desk. Dial the Twilio number and the same logic answers; without a number, the browser simulator runs the flow.

Five real calls were placed on the morning of 18 December, 649 seconds in total. The desk's legal knowledge base holds 7 statutes and 45 provisions. The first call showed four defects in three minutes and three seconds. After the fixes, a call at 01:21 confirmed that the hold and the handover to a human work. The test suite grew to 229 cases, and sentences from the calls became the tests.

The agent holds only when two things appear together: a transaction event, and hesitation from the caller, such as "should I just go ahead?" Holding on the event alone stops the conversation; holding on hesitation alone lets the agent push ahead. There is no approval code in the system. The agent's job ends at arranging evidence for a person.

The defect list from that one call is written up separately. The number to keep here is the one that matters for any voice project: a build with 191 passing unit tests met a single real phone call and broke in four places.

## Code you inherited is not safe because a scan returned zero

Whether the code came from a vendor or your own team, the first task is a defect list and an order for fixing it. That is the `NextSAST` stop.

<!--code:install and first scan-->
```
bash install.sh
python3 main.py scan --path ./target
```

171 rules (135 of them Ultra rules), 24 languages and 21 agents run on the PC. A default scan does not leave the machine. CVE intelligence collection and file hash lookups run only when you invoke them; without those two, a scan sends zero bytes. On 18 December the 171-rule regression suite passed 1,396 tests with 2 skipped. The repository's own pytest run passes 1,032 of 1,036; the two failures come from bandit not being installed on this machine.

The value to check is recall, not the finding count. A scan of 14 synthetic vulnerable files produced 257 findings in 88.1 seconds. Files with at least one finding: 9 of 14, or 64.3%. The five missed kinds were Go, C#, GraphQL, Dockerfile and CI yml, none of which has a rule yet. A zero-result scan on those file types says nothing about safety.

That same day, a labelled corpus of 190 cases scored 1.000 precision and 1.000 recall. That corpus was extracted from the pairs the regression tests already guard, one clean case against one detected case, so the 100% is guaranteed by construction. Quote it as a regression artifact, not as a measure of how the scanner performs on unknown code.

The self-scan numbers belong next to it. Scanning its own repository under the same file policy returns 0 findings; with the policy off, 734. And the same commit was green on push and red on the scheduled run. Change the trigger and the verdict changes, so a single green badge is not the whole answer.

## The last stop is one keystroke before the paste

The final stop sits under a person's fingertips: a sentence of internal material about to go into ChatGPT, Claude, Gemini or Perplexity. That is where the Chrome extension `Zero-Leak AI Guard` runs.

It detects 13 categories. Resident registration numbers are checked for birth-date validity and a weighted checksum, card numbers against Luhn, business and corporate registration numbers against their own checksums. Overlapping candidates are resolved by priority and start position so no span is replaced twice.

The numbers: 4 sites, 0 servers, 0 bytes transferred. A real Chromium build with the extension loaded passed 35 of 35 end-to-end checks, and the manifest and permission unit tests passed all 54. The pseudonym map lives in session memory only, capped at 500 entries.

One limit to know: close the browser and the map is gone. If you need to restore `[RRN_1]` in a later answer, do it in the same session. The extension was submitted to the Chrome Web Store and the review has not reported yet, so the usable route today is a developer-mode load.

## Three rules that survive all seven stops

First, use tools that label failure instead of counting it as zero. When NARA returns 429, the channel board prints "temporarily unavailable, not zero results". The 383 unresolved gaps stay unresolved, and a disposition that cannot be settled is marked as held.

Second, read every number with its scope. The same repository has 1,032 passing tests and 1,396 passing tests because the suites count different things. The 90.5% channel success rate is a 14 December value; today's 42-channel value is 37 green, 3 errors, 2 blocked. Which day, and how many units were counted, come before the number itself.

Third, a tool should leave candidates and evidence, with confirmation left to a person. Three code shapes show that boundary. A gap arrives as a hypothesis, an alert is not a filing decision, and the voice agent hands over instead of approving.

<figure>
<svg viewBox="0 0 900 380" role="img" aria-label="Diagram: four cells from computation to submission. Tool computation, then candidates and evidence, then human confirmation, then a filed decision. Under each cell sit the actual artefacts: 23 alerts, 373 gap candidates and a defect list for computation; the scanned page, cited provisions and clean samples for confirmation; an STR filing, a citation and a destruction record for the last cell.">
  <rect x="0" y="0" width="900" height="380" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="32" font-size="15" font-weight="700" fill="#0f172a">Four cells from computation to submission — two belong to the tool, two to a person</text>

  <rect x="26" y="56" width="196" height="150" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="42" y="82" font-size="11" font-weight="700" fill="#1e293b">1. Computation</text>
  <text x="42" y="106" font-size="10" fill="#475569">· 52 rows to 23 alerts</text>
  <text x="42" y="126" font-size="10" fill="#475569">· 756 gaps to 373 candidates</text>
  <text x="42" y="146" font-size="10" fill="#475569">· 14 files to 257 findings</text>
  <text x="42" y="166" font-size="10" fill="#475569">· 10,084 retention rows</text>
  <text x="42" y="190" font-size="10" fill="#64748b">command and conditions attached</text>

  <line x1="222" y1="131" x2="252" y2="131" stroke="#475569" stroke-width="2"/>
  <polygon points="245,127 254,131 245,135" fill="#475569"/>

  <rect x="254" y="56" width="196" height="150" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="270" y="82" font-size="11" font-weight="700" fill="#1e293b">2. Candidates</text>
  <text x="270" y="106" font-size="10" fill="#475569">· candidate character, score</text>
  <text x="270" y="126" font-size="10" fill="#475569">· 86 rules that fired</text>
  <text x="270" y="146" font-size="10" fill="#475569">· cited provision</text>
  <text x="270" y="166" font-size="10" fill="#475569">· list of masked values</text>
  <text x="270" y="190" font-size="10" fill="#64748b">where confirmation has not happened</text>

  <line x1="450" y1="131" x2="480" y2="131" stroke="#475569" stroke-width="2"/>
  <polygon points="473,127 482,131 473,135" fill="#475569"/>

  <rect x="482" y="56" width="196" height="150" rx="8" fill="#eef6ff" stroke="#93c5fd"/>
  <text x="498" y="82" font-size="11" font-weight="700" fill="#1e3a8a">3. Human check</text>
  <text x="498" y="106" font-size="10" fill="#1e3a8a">· scanned page against text</text>
  <text x="498" y="126" font-size="10" fill="#1e3a8a">· provision text itself</text>
  <text x="498" y="146" font-size="10" fill="#1e3a8a">· clean samples reviewed</text>
  <text x="498" y="166" font-size="10" fill="#1e3a8a">· masked list read once</text>
  <text x="498" y="190" font-size="10" fill="#1e3a8a">a cell a machine cannot take</text>

  <line x1="678" y1="131" x2="708" y2="131" stroke="#475569" stroke-width="2"/>
  <polygon points="701,127 710,131 701,135" fill="#475569"/>

  <rect x="710" y="56" width="164" height="150" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="726" y="82" font-size="11" font-weight="700" fill="#14532d">4. Filed</text>
  <text x="726" y="106" font-size="10" fill="#166534">· STR filed</text>
  <text x="726" y="126" font-size="10" fill="#166534">· cited and published</text>
  <text x="726" y="146" font-size="10" fill="#166534">· destroyed or transferred</text>
  <text x="726" y="166" font-size="10" fill="#166534">· handed to a person</text>
  <text x="726" y="190" font-size="10" fill="#166534">signature line stays here</text>

  <rect x="26" y="228" width="848" height="60" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="42" y="252" font-size="11" font-weight="700" fill="#7f1d1d">Skip cells 2 and 3 and the numbers read like conclusions</text>
  <text x="42" y="274" font-size="10" fill="#991b1b">23 alerts are not a filing, 373 gap candidates are not a reading, and a zero-result scan is not a safety statement</text>

  <rect x="26" y="300" width="848" height="56" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="324" font-size="11" fill="#c9d5e1">The question when choosing a tool is not what it can do, but where it stops</text>
  <text x="44" y="344" font-size="10" fill="#7d8da3">if the stopping point is not on the screen, you cannot read the result either</text>
</svg>
<figcaption>All seven tools run the same four cells. Computation and evidence belong to the machine; confirmation and submission stay with a person.</figcaption>
</figure>

## The values I re-measured this morning

- Search: 42 of 43 registered channels measured, 37 green, 3 errors, 2 blocked, 8,118 ms total, 6,122 ms slowest (18 December, 10:07 KST)
- Old documents: 726 documents from 131 collections, 373 of 756 gaps with evidence, 86 rules, 203 exhibition pieces
- Retention: 10,084 statutory rows, 51 minimum rows across 28 statutes, 13 tools, 1,329 unit-task rows, 176 of 176 in-page tests
- Air-gapped analysis: 52 transactions from six institutions to 23 alerts in 0.31 seconds, 49 masked values, 7 statutes and 63 provisions, account-masking precision 76.3% with 100% recall
- Voice: five real calls totalling 649 seconds, 229 tests, hold and handover confirmed at 01:21, 0 bytes of raw text stored
- Code: 171 rules, 1,396 regression tests passed with 2 skipped, 14 sample files to 257 findings in 88.1 seconds, 9 of 14 files with a finding, 0 self-scan findings
- Input box: 13 categories, 4 sites, 0 bytes transferred, 35 of 35 end-to-end checks, 54 of 54 unit tests

What I could not verify is worth stating as well. The Chrome Web Store review has not reported. Search precision and recall are unmeasured for lack of an answer key. The 383 unresolved gaps remain without evidence, and the 64.3% file recall comes from 14 synthetic samples, not from a real agency codebase.

More tools do not mean fewer decisions. If the stopping point is written on the screen, the choice of which tool to open resolves at that stop.

---

- KOREA ARCHIVE search (MCP) — https://korea.archives.ai.kr
- Old documents in one minute (archive-tools) — https://archive-tools-web.archives.ai.kr/presentation/studio.html?tour=1
- records-skills (archive-bm-tools) — https://archive-bm-tools-web.archives.ai.kr/promo/
- FIU harness (kofiu-harness) — https://kofiu.archives.ai.kr/harness/
- Voice AML Desk simulator — https://twilio-voice-law-agent.onrender.com/simulator
- NextSAST — https://nextsast.archives.ai.kr/
- Zero-Leak AI Guard — https://changgi.archives.ai.kr/zero-leak/
- Live channel status on 18 December — https://korea.archives.ai.kr/api/channels/status
- The call placed against a build with 191 green tests — https://changgi.archives.ai.kr/blog/en/posts/five-real-calls.html
