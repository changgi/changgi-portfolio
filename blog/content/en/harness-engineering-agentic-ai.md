---
title: "Why Agents Fail Quietly When You Hand Them More Decisions — Five Boundaries Pinned in Code"
slug: harness-engineering-agentic-ai
lang: en
date: 2026-12-12
category: agents
summary: "Prompt chains fail quietly. Freehand, from Microsoft and several universities, shows why harnesses that decide less win on frontier models — and why public-sector work cannot hand every decision over. A five-layer harness that pins the boundary in code, keeps strategy with the model, and treats regression suites as a contract."
dek: "The model reasons; the harness works. In regulated domains you cannot ask the model what it is allowed to do. Reducing decisions is not the same as removing boundaries — that difference, written as five layers and 1,322 checks."
tags: ["AI agents", "harness engineering", "MCP", "determinism", "regression testing"]
og: /blog/og/harness-en.png
pair: /blog/posts/harness-engineering-agentic-ai.html
brief:
  question: "Give the model more decisions and the agent gets better — or only quieter when it is wrong?"
  answer: "The benchmark favours the model. A regulated workflow cannot afford a quiet failure. Five layers keep the boundary in code, with 1,322 regression checks behind them."
  audience:
    - "Engineers putting agents into production"
    - "Planners who own the approval path in public or financial systems"
    - "Teams that have watched a prompt chain fail quietly"
hook: "The most expensive agent failure is a quiet one.\nA wrong answer that reads well costs more than an error message."
linkedin_problem: "Most agent stacks are still prompt chains. They fail in three ways: fluent wrong numbers, the wrong tool at the wrong moment, and partial failure reported as success."
linkedin_points:
  - "Calculation, statute matching and adjudication move into code. The model writes around the result instead of producing it."
  - "Five boundaries — input, calculation, evidence, execution, output — plus 1,322 automated checks that block a deploy when one fails."
  - "Freehand, from Microsoft and several universities, shows frontier models do better when the harness decides less. We keep that for strategy and pin only the boundary."
linkedin_lesson: "Reducing decisions is not the same as removing boundaries. Statutes do not get stronger with the model, and network separation does not disappear."
hashtags: ["#AIAgents", "#HarnessEngineering", "#MCP", "#LLMOps", "#PublicSectorAI"]
---

Should you hand the model more decisions? In early December I read *Freehand: The Bitter Lesson Comes to Agent Harnesses* from a team at Microsoft and several universities. The claim is provocative: long prompts that prescribe strategy, finely wrapped tool suites, and fixed timeouts are crutches for weaker models and **a cage for frontier models**. Give the model a shell, its own memory and a meter, and let it decide the rest. The authors report a harness built that way beating first-party harnesses across 11 settings by 5.1 points on average at 45% lower cost.

The same week I was refining a harness that moves in the opposite direction. An AML workflow for Korea's Financial Intelligence Unit pins seven statutes and 43 articles in code, hard-codes detection rules R1–R13 as Python functions, and blocks all outbound transfer at zero bytes. The model decides almost nothing.

Both are. But **reducing decisions is not the same as removing boundaries**. This article explains the difference through a structure that runs in production.

## Three ways prompt chains fail quietly

Most agents start as chained prompts. "Read the file, then summarize, then write the report." Demos work. Production fails in three ways.

**Wrong numbers inside fluent prose.** Ask a model to compute 150 transfers, 722 disposals and 170 holds out of 1,042 records and it will produce plausible ratios. Nothing in the paragraph signals that the sum is not 1,042. Readers do not recompute arithmetic while reading.

**The wrong tool at the wrong moment.** Given 20 search tools, a model picks one. The failure is not picking badly; it is picking when it should not — calling an institution it has no permission for, or retrying a channel that has already blocked us.

**Partial failure reported as success.** If five of 43 channels time out but 38 answer, the result looks like success. It is an answer missing five institutions. That is the most expensive failure mode because it leaves no trace.

<aside class="callout callout--pitfall" markdown="1">
<span class="callout__label">What prompts cannot fix</span>

"Calculate accurately" is an instruction, not a guarantee. To guarantee arithmetic you move it **outside the model**. Prompts change probabilities; code changes outcomes.
</aside>

## What Freehand actually showed

Each turn of an agent loop resolves three questions: what to do next (strategy), how to act and how long to wait (execution), and what to carry forward (memory). Mainstream harnesses answer all three in advance. Freehand returns them to the model and leaves the host with **boundaries only**: permissions, sandboxing and total budgets.

| Decision | Typical harness | Freehand |
|---|---|---|
| Strategy | Rules, workflows and reminders in a long system prompt | A ~200-word descriptive runtime prompt |
| Execution | Dozens of wrapped tools, fixed timeouts | One shell; the model sets each command's timeout |
| Memory | Compaction triggered at a fixed threshold | The model edits `transcript.json` directly |
| Cost awareness | None | A one-line status footer per turn |

Across Terminal-Bench 4, Terminal-Bench Science, Agents' Last Exam, OSWorld 2.1 and AutomationBench — 11 model–benchmark settings — the reported gain was +5.1 points on average and 45% lower cost per task. The interpretation: the stronger the model, the more a preset gets in the way.

Keep the caveat in view. The authors evaluated their own harness, the paper is arXiv v1, and there is no independent replication yet. "Freehand is best" does not follow. The **direction** does: where a model can judge for itself, a human-fixed procedure becomes a cost.

## Why we do not reduce every decision

Our domain mixes two kinds of questions. Writing the report is a language task; models are good at it. Deciding whether a transaction matches R1 (split withdrawals across banks and ATMs) is arithmetic against thresholds. Deciding whether a record may be disposed of is a question about Article 27 of the Public Records Act and Article 43 of its enforcement decree. Hand those to a model and, when it is wrong, nobody owns the error.

So our harness is a hybrid.

- **Code owns the boundary** — what may be called, what is computed, which legal basis is attached.
- **The model owns strategy** — what to ask next, how to explain, what to emphasize.

Freehand's authors also keep boundaries with the host: permissions, sandboxing, budgets. We add **statutes, arithmetic and network separation** to that list. We did not reduce decisions; we moved the decisions that must not be delegated into code.

<figure>
<svg viewBox="0 0 900 470" role="img" aria-label="Five-layer harness diagram: input, calculation, evidence, execution and output boundaries surround the model. Each boundary is owned by code; the model handles strategy and prose inside them.">
  <defs>
    <marker id="ar3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#8a5715"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13">
    <rect x="150" y="210" width="600" height="80" fill="#e2efe7" stroke="#1d6444"/>
    <text x="450" y="240" text-anchor="middle" font-weight="600" fill="#1d6444">Model — strategy, explanation, prose</text>
    <text x="450" y="264" text-anchor="middle" font-size="12" fill="#3c362b">The model decides what to ask next and how to say it</text>

    <rect x="110" y="140" width="680" height="30" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="126" y="160" font-size="12" fill="#8a5715">05 OUTPUT — approval block · zero originals check · export format</text>
    <rect x="90" y="110" width="720" height="30" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="106" y="130" font-size="12" fill="#8a5715">04 EXECUTION — 12 tools · 12 s timebox · 60 req/min · 1 MB cap</text>
    <rect x="70" y="80" width="760" height="30" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="86" y="100" font-size="12" fill="#8a5715">03 EVIDENCE — 16 rules · 43 articles attached automatically</text>
    <rect x="50" y="50" width="800" height="30" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="66" y="70" font-size="12" fill="#8a5715">02 CALCULATION — R1–R13 deterministic engine (no model arithmetic)</text>
    <rect x="30" y="20" width="840" height="30" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="46" y="40" font-size="12" fill="#8a5715">01 INPUT — schema · column mapper · institution profile</text>

    <path d="M450 190 V208" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar3)"/>
    <path d="M450 292 V330" stroke="#8a5715" stroke-width="1.5" fill="none"/>
    <text x="450" y="352" text-anchor="middle" font-size="12" fill="#6d6455">Model output is validated on the way out — what fails the boundary is not shipped</text>
    <rect x="250" y="380" width="400" height="60" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="450" y="406" text-anchor="middle" font-weight="600">1,322 regression checks</text>
    <text x="450" y="426" text-anchor="middle" font-size="12" fill="#6d6455">417 + 588 + 180 + 137 — one failure stops the deploy</text>
  </g>
</svg>
<figcaption>Figure 1. The boundaries widen outward. The model is free at the centre; code inspects everything on the way out.</figcaption>
</figure>

## Five deterministic boundaries

Each layer is a promise: if the model errs, the failure stops here.

### Input — fix the shape of the table first

Every institution names its columns differently: `timestamp`, `trade date`, `datetime`. Telling the model to "map them" is right 90% of the time and quietly wrong the rest. A conversational column mapper stores the mapping per institution in `agency_profile.json`, so the next file from that institution applies it automatically.

The key property of this boundary is the **ability to refuse**. If required columns are missing, analysis does not start. Empty cells are not filled with zero.

### Calculation — arithmetic outside the model

R1–R13 are Python functions: split withdrawals across banks and ATMs, mule accounts, virtual-account and open-banking circumvention, sudden activity in new or dormant accounts, split overseas remittances, late CTR reporting, missing CDD. Thirteen rules, sixteen policies, twenty-five thresholds. The model receives results and writes around them.

<!--code:kofiu_core.py (excerpt)-->
```python
def r1b_atm_split(rows, threshold=3, window_hours=24):
    """Alert when one account withdraws from several ATMs within 24 hours."""
    buckets = {}
    for r in rows:
        if r["channel"] != "ATM" or r["direction"] != "OUT":
            continue
        key = (r["account"], r["ts"].date())
        buckets.setdefault(key, []).append(r)
    alerts = []
    for (account, day), items in buckets.items():
        machines = {i["atm_id"] for i in items}
        if len(machines) >= threshold:
            alerts.append({"rule": "R1b", "account": account, "day": day,
                           "evidence": sorted(machines), "severity": "CRITICAL"})
    return alerts
```

The same logic exists in browser JavaScript, so the person who uploads a spreadsheet and the person who runs the CLI get the same answer. On 20,000 synthetic rows the two engines agreed **231/231**; after synchronizing regular expressions and date rules, boundary tests passed **588/588**. Without those numbers, "it also runs in the browser" is a claim, not a fact.

### Evidence — never ask the model for an article number

A report that cites Article 27(1) of the Public Records Act incorrectly is a discarded document, however elegant the prose. Statute matching runs against a database of seven laws and 63 articles, with a rule-to-article map. The model does not **choose** the basis; it **explains** the basis code attached.

The side effect was welcome. When the evidence is filled in automatically, hallucination has less room. Hallucination grows in blanks. Fill the blanks with code and it has nowhere to grow.

### Execution — twelve tools, twelve seconds

More tools make models wander. Retention and disposal adjudication exposes 12 tools. `bm_batch_judge` processes 50 records in 0.30 seconds and returns 20,950 bytes. The same input is called six times and the response SHA must match — **idempotency is a test case**.

External calls carry timeboxes: 12 seconds per source, 20 seconds overall. Rate limit 60 per minute; CSV cap 1 MB. These are not performance settings. They are **boundaries** that keep the service alive when a model loops.

### Output — down to whether the document can be signed

Reports leave as `.doc` with an empty approval block. If any original personal data survives, the export fails. A rescan runs immediately before writing the file: 16,195 bytes of STR review, zero original names or account numbers, verified mechanically.

| Task | Model | Code |
|---|---|---|
| Order of retrieval | ● | |
| Article numbers, threshold decisions | | ● |
| Report prose, summaries | ● | |
| Original-data residue, export format | | ● |
| Whether a tool call is permitted | | ● |
| Explaining exceptions, suggesting next questions | ● | |

## The regression loop: do not let failure go quiet

Harness quality is maintained by test suites, not prompts. We hold four lines.

- **417/417** — workflow regression: rules, statutes, masking, reports.
- **588/588** — browser engine versus Python CLI boundary parity.
- **180/180** — 43-channel search golden cases.
- **137/137** — portal package QA.

These are not trophies. They are **contracts**. Any failure blocks the deploy. The contract also shortens diagnosis: during the 22.1-second latency incident, the golden output showed which case failed and why, which is how we learned the cause was a source's latency rather than a code regression.

<!--code:test_golden_contract.py (excerpt)-->
```python
def test_golden_never_regresses(golden):
    """Golden is a contract, not a score — no deploy unless errors are zero."""
    failures = [c for c in golden if c["result"]["kind"] == "error"]
    assert not failures, f"{len(failures)} golden cases errored: {failures[:3]}"

def test_no_silent_zero(golden):
    """A block or timeout is never reported as zero results."""
    for c in golden:
        if c["result"]["kind"] == "waf":
            assert c["reported"] == "unverified", c["id"]
```

## Orchestration is the sum of boundaries

As of December, 222 live surfaces run on this structure: archive search MCP, 12 retention and disposal tools, old-document gap inference, the public-sector AX harness, and their demos. The number is not the point. The point is that they **share the same boundaries**. Adding a service does not mean redesigning permissions, timeouts, cache and rate limits.

Deployment follows the same rule. Prebuilt static output means near-zero build CPU: the artifact an agent produces is the deployment unit, and a failed deploy rolls back to the previous one immediately. Operations are decided less by "did the model do well" than by "what remains when it fails".

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

Merging 52 records from six institutions produced 23 alerts in 51 milliseconds. Generating 20,000 synthetic records took 1.1–1.45 seconds; browser and CLI agreement was 231/231. The 12 disposal tools processed a 50-record batch in 0.30 seconds at 20,950 bytes, with identical SHA across six calls. Archive search golden cases passed 180/180, with one blocked channel separated as an explicit warning.
</aside>

## Six anti-patterns, six quiet failures

1. **Giving more tools.** More options do not raise accuracy; they multiply failure modes. Cap the suite and hide the rest behind a gateway.
2. **One timeout for everything.** A single slow source dominates. Split by source.
3. **Returning an empty array on failure.** "Zero results" and "unverified" are different. Hide the difference and the report lies.
4. **Letting the model do arithmetic.** Sums, ratios and threshold comparisons belong in code.
5. **Building security out of prompts.** "Do not output personal data" is an instruction. Output inspection is security.
6. **Unbounded retries.** Retries hide latency and amplify incidents. Cap them, back off, and record the failure.

## The checklist before a harness ships

- Is the boundary written in code or in a prompt?
- Is the model calculating, adjudicating or citing on its own?
- Are tool count and timeouts set as numbers?
- Does failure ever become "zero results"?
- Does the same input produce the same output?
- Can the regression suite block a deploy?
- Can a human trace the evidence in the final document?

Frontier models keep getting stronger, and every procedure a harness fixes in advance becomes a cost. **Boundaries are different.** Statutes do not get stronger with the model, and network separation does not disappear. So our harness reduces decisions where it can, and moves the undecidable ones into code. The model reasons; the harness works. When that division holds, autonomy grows together with accountability.

<aside class="callout" markdown="1">
<span class="callout__label">References</span>

- Freehand: The Bitter Lesson Comes to Agent Harnesses — https://arxiv.org/abs/2612.02442
- MCP specification — https://modelcontextprotocol.io/specification/2025-06-18
- Workflow harness demo — https://kofiu.archives.ai.kr/harness/
- 12 retention and disposal tools — https://archive-bm-tools-web.archives.ai.kr/
</aside>

*Freehand's figures are the paper's reported values and have not been independently replicated. Our figures were produced by running the systems on 12 December 2026.*
