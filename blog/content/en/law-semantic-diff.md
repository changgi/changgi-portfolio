---
title: "What Falls Over When You Change a Rule: Finding Counterexamples with Z3 and Proving That Nothing Changed"
slug: law-semantic-diff
lang: en
date: 2026-12-14
category: publicax
summary: "Raise a reporting threshold from ten million won to twenty million and some transactions quietly leave the monitored range. We moved that question off sample data and onto formal predicates checked by Z3: 16 detection rules against 5 amendments, and 3 disposition verdicts against 4 amendments, re-run today. Also what an unsat answer actually proves."
dek: "The hard part of amendment impact analysis is not producing an answer. It is not knowing which blind spot the sample never covered. Once the predicate is data and the set of diverging inputs is checked by an SMT solver, counterexamples are computed and equivalence is proved."
tags: ["Z3", "formal verification", "regulation change", "records management", "SMT"]
og: /blog/og/lawdiff-en.png
pair: /blog/posts/law-semantic-diff.html
brief:
  question: "Raise a threshold from ten million won to twenty and which transactions leave the monitored range?"
  answer: "A sample cannot answer that, so the predicates became data and Z3 was asked: 16 rules against 5 amendments, 3 verdicts against 4, with counterexamples and an unsat proof."
  audience:
    - "Planners analysing what an amendment changes"
    - "Engineers who operate detection rules in financial systems"
    - "Reviewers who have to explain the limits of sampling"
  layers:
    - "Layer 1 — predicates"
    - "Layer 2 — counterexamples"
    - "Layer 3 — equivalence proof"
hook: "Raise a reporting threshold and some transactions silently leave the monitored range. Nobody can name them from a sample.\nSo we asked a solver instead — and it answered twice: 'here is one' and 'there are none, and here is the proof'."
linkedin_problem: "Changing one number in a regulation looks like a one-line edit. Underneath it sit dozens of detection rules, and no one can say which of them quietly stop firing at which input values. Sample testing shows what the sample happens to contain."
linkedin_points:
  - "16 detection rules against 5 amendments: raising the threshold from 10M to 20M won changed 3 rules, left 13 provably equivalent, and found 0 dead. The control amendment, which changes nothing, produced 0 changes on all 16."
  - "The verdict is decided by satisfiability of (old and not new) or (new and not old). Sat yields a boundary counterexample — 9,000,000 won twice goes from alert to normal, a detection gap. Unsat is a proof that no diverging input exists, not a failure to find one."
  - "Runs are deterministic: three repetitions produced byte-identical output (same sha256) in 0.62 to 0.93 seconds for the full preset set, because the solver decides the verdict while a boundary grid picks the counterexample."
linkedin_lesson: "The valuable answer is 'there are no such inputs, and here is the proof'. A sample can never reach it. And an amendment that changes nothing must produce zero changes — if it does not, the tool is measuring noise."
hashtags: ["#FormalVerification", "#Z3", "#PublicSectorAI", "#RecordsManagement", "#SMT"]
---

Preparing a training session for the Financial Intelligence Unit in December 2026, one sentence kept coming back. "Transactions at or above the threshold shall be reported." In the rulebook it is a single line. On top of that line stand sixteen detection rules, and when the threshold moves from ten million won to twenty million, **nobody can say in one breath which rule stops firing on which transaction.**

The method until now was sampling. Run a few real records, look at the output, conclude it is probably fine. What the sample happens to contain is visible; what it does not contain is invisible. In amendment analysis the dangerous thing is not a wrong answer — it is **a question nobody asked**.

So we moved the regulation out of code and into **formal predicates**, then compared the predicate before and after an amendment with an SMT solver. The tool is called `law-semantic-diff`. Its origin is the public project `serithemage/law-semantic-diff` (Apache-2.0); we ported the idea to three of our own rule sets.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">The premise</span>

This is **not a legal adviser.** Interpreting the wording of a statute — "reasonable grounds", "substantial cause" — is a human task. The tool answers exactly one question: **"if the threshold changes this way, does an input exist where the verdict differs?"** The answer is either *yes, here is an example* or *no, and that is proved*. Both are mechanically checkable.
</aside>

## Three verdicts, one formula

Call the predicate before the amendment `old` and after it `new`. The set of inputs where the verdict differs is:

<!--code:set of diverging inputs-->
```text
(old ∧ ¬new) ∨ (new ∧ ¬old)
```

If that formula is satisfiable, an input exists and it is a counterexample. If it is unsatisfiable, that is a **proof that no diverging input exists**. A third branch follows from checking each predicate alone: a predicate that cannot fire anywhere in its domain is a **dead rule**, usually created by carrying a threshold over incorrectly.

| Verdict | Meaning | Basis |
|---|---|---|
| **Verdict changed** | An input exists where firing flips between versions | Z3 `sat` plus a boundary counterexample |
| **Provably equivalent** | No such input exists | Z3 `unsat` — a proof of absence |
| **Needs review** | One predicate cannot fire inside its domain (dead rule) | Single-predicate `unsat` |

The third branch has saved me most often. Hand-written thresholds create contradictions quietly. A predicate such as "at least 30 years and less than 20 years" fires on nothing. Such a rule does not fail a test. **It simply catches nothing, while looking healthy.**

## The predicate is data, not code

A spec file is JSON. Each rule carries one predicate line, its variable domains, and names for thresholds.

<!--code:spec.example.json (excerpt)-->
```json
{
  "defaults": { "min_age": 18, "report_threshold": 1000000 },
  "vars": {
    "age":    { "type": "int", "min": 15, "max": 30, "unit": "years" },
    "income": { "type": "int", "min": 0, "max": 5000000, "unit": "won" }
  },
  "rules": [{
    "id": "R_ELIGIBLE", "name": "Grant eligibility",
    "vars": ["age", "income", "years_resident"],
    "predicate": "age >= min_age and income <= max_income and years_resident >= min_years_resident",
    "laws": ["Hypothetical Welfare Act, Article 5"]
  }]
}
```

What matters is **how the predicate is evaluated.** It is parsed with Python's `ast`, and only a whitelist of node types is interpreted — boolean operators, comparisons, arithmetic. An unknown name raises immediately. A spec file cannot become code; it cannot import a module, because the interpreter has no branch that would reach one.

<!--code:scripts/z3_diff.py — predicate evaluation-->
```python
if isinstance(node, ast.Name):
    if node.id in consts:            # threshold name -> constant
        return consts[node.id]
    if node.id in env:               # variable -> z3 constant
        return num(env[node.id])
    raise KeyError(f"predicate uses an unknown name: {node.id}")
raise ValueError(f"unsupported syntax: {type(node).__name__}")
```

The decision body itself is short: check for dead rules, ask the solver whether a diverging input exists, and if it does, pick counterexamples from a boundary grid.

<!--code:scripts/z3_diff.py — shape: Korean string literals translated for this article, logic unchanged-->

```python
def satisfiable(f):
    s = Solver(); s.add(*dom); s.add(f)
    return s.check() == sat

res["fireable_old"] = satisfiable(old_f)
res["fireable_new"] = satisfiable(new_f)
if not res["fireable_old"] or not res["fireable_new"]:
    res["verdict"] = "needs review"        # dead rule
    return res

s = Solver(); s.add(*dom)
s.add(Or(And(old_f, Not(new_f)), And(new_f, Not(old_f))))
if s.check() != sat:
    res["verdict"] = "provably equivalent"  # proof of no counterexample
    return res
res["verdict"] = "verdict changed"          # counterexample from the boundary grid
```

<figure>
<svg viewBox="0 0 900 470" role="img" aria-label="Diagram: the pre-amendment and post-amendment predicates are given to Z3. If a diverging input is satisfiable the verdict is a change with a boundary counterexample; if unsatisfiable it is a proof of equivalence; if one predicate cannot fire it is a dead rule. The lower half shows the monitored range moving when a reporting threshold rises from ten million to twenty million won, leaving nine to ten million won unmonitored.">
  <defs>
    <marker id="ar4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#8a5715"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13">
    <rect x="20" y="20" width="860" height="430" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="40" y="48" font-size="12" letter-spacing="2" fill="#8a5715">PREDICATE → SMT → THREE VERDICTS</text>

    <rect x="40" y="70" width="150" height="54" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="54" y="94" font-weight="600">Before</text>
    <text x="54" y="114" font-size="12" fill="#6d6455">old (JSON)</text>

    <rect x="40" y="140" width="150" height="54" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="54" y="164" font-weight="600">After</text>
    <text x="54" y="184" font-size="12" fill="#6d6455">new (values replaced)</text>

    <rect x="230" y="90" width="200" height="84" fill="#e2efe7" stroke="#1d6444"/>
    <text x="244" y="114" font-weight="600" fill="#1d6444">Diverging inputs</text>
    <text x="244" y="136" font-size="12" fill="#3c362b">(old ∧ ¬new) ∨</text>
    <text x="244" y="154" font-size="12" fill="#3c362b">(new ∧ ¬old)</text>
    <text x="244" y="168" font-size="11" fill="#6d6455">deterministic boundary grid</text>

    <rect x="470" y="58" width="390" height="60" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="484" y="80" font-weight="600">Verdict changed — sat</text>
    <text x="484" y="100" font-size="12" fill="#6d6455">9,000,000 won, twice: alert before, normal after</text>

    <rect x="470" y="128" width="390" height="60" fill="#e2efe7" stroke="#1d6444"/>
    <text x="484" y="150" font-weight="600" fill="#1d6444">Provably equivalent — unsat</text>
    <text x="484" y="170" font-size="12" fill="#3c362b">no diverging input exists: a proof, not a sample</text>

    <rect x="470" y="198" width="390" height="60" fill="#f6e6e2" stroke="#8f4232"/>
    <text x="484" y="220" font-weight="600" fill="#8f4232">Needs review — predicate alone unsat</text>
    <text x="484" y="240" font-size="12" fill="#3c362b">dead rule: tests pass, nothing is ever caught</text>

    <path d="M190 97 H228" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar4)"/>
    <path d="M190 167 H210 V132 H228" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar4)"/>
    <path d="M430 110 H468" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar4)"/>
    <path d="M430 130 H450 V158 H468" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar4)"/>
    <path d="M430 150 H450 V228 H468" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar4)"/>

    <text x="40" y="300" font-size="12" letter-spacing="2" fill="#8a5715">REPORTING THRESHOLD 10M → 20M: THE WATCHED RANGE MOVES RIGHT</text>

    <text x="40" y="331" font-size="12" fill="#3c362b">Before</text>
    <rect x="110" y="316" width="750" height="22" fill="#e9e2d3" stroke="#d3c6ae"/>
    <rect x="360" y="316" width="500" height="22" fill="#e2efe7" stroke="#1d6444"/>
    <text x="372" y="331" font-size="11" fill="#1d6444">alert · reportable</text>

    <text x="40" y="361" font-size="12" fill="#3c362b">After</text>
    <rect x="110" y="346" width="750" height="22" fill="#e9e2d3" stroke="#d3c6ae"/>
    <rect x="360" y="346" width="250" height="22" fill="#f6e6e2" stroke="#8f4232"/>
    <text x="372" y="361" font-size="11" fill="#8f4232">unwatched</text>
    <rect x="610" y="346" width="250" height="22" fill="#e2efe7" stroke="#1d6444"/>
    <text x="622" y="361" font-size="11" fill="#1d6444">alert</text>

    <text x="110" y="386" font-size="11" fill="#6d6455" text-anchor="middle">0</text>
    <text x="360" y="386" font-size="11" fill="#6d6455" text-anchor="middle">10M</text>
    <text x="610" y="386" font-size="11" fill="#6d6455" text-anchor="middle">20M</text>
    <text x="845" y="386" font-size="11" fill="#6d6455" text-anchor="middle">30M won</text>

    <text x="40" y="410" font-size="12" fill="#8f4232">The whole 10M to 20M stretch leaves the watched range — two transfers of 9M are normal now (gap)</text>
    <text x="40" y="432" font-size="12" fill="#1d6444">Two transfers of 18M aimed at the new threshold are caught instead (newly caught)</text>
  </g>
</svg>
<figcaption>Figure 1. The three verdicts, and the monitored range that actually moves when a threshold rises. The solver decides satisfiability; the counterexample is then taken deterministically from the boundary grid.</figcaption>
</figure>

## Measurement one: sixteen detection rules, five amendments

The first port was the Financial Intelligence Unit harness. Rules R1 through R13 became sixteen predicates (some rules have variants), and we ran five hypothetical amendments. These are today's results.

| Amendment | Changed | Equivalent | Needs review |
|---|---:|---:|---:|
| `ctr_20m` — CTR threshold 10M to 20M won | **3** | 13 | 0 |
| `split_tighten` — structuring detection 30 min / 3 times to 15 min / 4 times | **3** | 13 | 0 |
| `near_ctr_ratio_95` — near-threshold ratio 90% to 95% | **2** | 14 | 0 |
| `travel_rule_500k` — crypto transfer data threshold 1M to 500K won | **1** | 15 | 0 |
| `no_change` — control, values untouched | **0** | 16 | 0 |

The last row is the safety rail. **An amendment that changes nothing must produce zero changes.** If the control row is not zero, the tool is measuring noise rather than values.

The three counterexamples for `ctr_20m` came out like this.

<!--code:output — ctr_20m-->
```text
[verdict changed] R4_CTR_THRESHOLD_HUGGING — splitting just under the CTR threshold
   example 1: 9,000,000 won, 2 occurrences
     alert before -> normal after   (detection gap)
   example 2: 18,000,000 won, 2 occurrences
     normal before -> alert after   (newly caught)
   example 3: 9,999,999 won, 2 occurrences
     alert before -> normal after   (detection gap)
```

Had these numbers come from a sample, it would have been luck. Here they come from **the boundary.** The generator walks the threshold itself, then ±1, then ±10,000 won, then the edge of the domain. That is why 9,000,000 (ninety percent of the old threshold), 9,999,999 (one won below it) and 18,000,000 (ninety percent of the new one) appear in the same answer. Hitting all three at once with a handful of records is not realistic.

`travel_rule_500k` moves the other way. Halving the threshold newly catches a single transfer of 500,000 won and one of 990,000. Tightening a rule shrinks detection and loosening it grows detection — the intuition becomes a number.

The repository's regression suite passed **74 of 74** with zero failures. It includes the predicate whitelist, the control amendments, determinism, a static zero-network check, graph freshness, and a check that the browser demo's embedded data still matches its source files.

## Measurement two: three disposition verdicts, four amendments

The second port is a records disposition tool. Its verdicts are three — transfer to the national archive, appraisal review, or hold — standing on retention periods, fifty-one statutory minimum criteria, permanent and semi-permanent status, classified status, and decree supplementary provisions.

| Amendment | Changed | Equivalent | Needs review |
|---|---:|---:|---:|
| `legal_min_up` — statutory minimum floor 1 year to 10 years | **3** | 0 | 0 |
| `long_20y` — transfer threshold 30 years to 20 years | **2** | 1 | 0 |
| `classified_release` — remove automatic hold on classified records (danger control) | **1** | 2 | 0 |
| `no_change` — control | **0** | 3 | 0 |

The counterexamples for `long_20y` read as operational sentences.

<!--code:output — long_20y-->
```text
[verdict changed] D1_TRANSFER — transfer to the national archive
   example 1: retention 20 years, statutory minimum 1 year,
              not permanent, not semi-permanent, not classified
     not eligible before -> eligible after
[verdict changed] D3_REVIEW — appraisal review, disposal or retention re-set
   example 1: (the same record)
     eligible before -> not eligible after
```

A record with a twenty-year retention used to go to appraisal review, which in practice means a disposal discussion. Lower the transfer threshold to twenty years and it becomes a transfer candidate. **That means more volume and a longer transfer schedule.** The same computation also shows what is unaffected — thirty-year, semi-permanent and permanent records do not move. Knowing the unaffected side is more useful in practice than knowing only the affected one.

`classified_release` is a deliberate **danger control**. Remove the automatic hold on classified records and exactly one verdict changes. If the tool cannot register a risky amendment as risky, it is not a safety check with a calculator attached; it is just a calculator.

## Determinism: same amendment, same counterexample

To use these results as an audit log, the same input must produce the same output. Taking Z3's model directly as the counterexample does not do that — the chosen values vary between runs. So the solver decides only the verdict, and the **counterexample is picked by walking the boundary grid deterministically.**

Today I repeated the same run three times.

| Tool | Rules and amendments | Runtime (three runs) | Output sha256 |
|---|---|---|---|
| FIU harness | 16 rules × 5 amendments | 0.93 s · 0.71 s · 0.62 s | `2b1a31b8cbf936f2…` (identical) |
| Records disposition | 3 verdicts × 4 amendments | 0.50 s · 0.49 s · 0.47 s | `e8be17c307eb6c6d…` (identical) |
| General skill (example) | 2 rules × 3 amendments | run by the gate | `f9611e0aa7c3058b…` (gate step 3 compares) |

Z3 5.5.0 runs as a local process. Sixteen rules against five amendments finish in under a second. The speed matters not for performance but for **habit**: if checking an amendment takes a second, people check it. A thirty-minute check gets run once, the night before the deadline.

## The citation graph: which rule hangs on which article

A verdict alone is not enough. A machine has to be able to follow "if this article changes, which rules wobble". So citations are extracted with a pattern and turned into a graph. These are values rebuilt today.

| Target | Nodes | Edges | Composition | Unresolved |
|---|---:|---:|---|---:|
| FIU harness (7 statutes, 4 regulations ↔ 16 rules) | **90** | **136** | citations 73, rule links 36, cross-statute 3 | 0 |
| Records disposition (statutes, 51 criteria ↔ 13 tools) | **137** | **130** | citations 15, criteria 63 | — |
| General skill example | 11 | 14 | citations 9 | 0 |

<!--code:output — build_law_graph.py --impact-->
```text
$ python3 scripts/build_law_graph.py --impact "SFIA Article 4-2"
{
  "node": "SFIA:Article 4-2",
  "rules_direct": ["R12_CTR_LATE_REPORT", "R1_STRUCTURING_CASH",
                   "R4_CTR_THRESHOLD_HUGGING", "R5_NEAR_THRESHOLD_SINGLE"],
  "rules_via_articles": [],
  "upstream_articles": ["SFIA:Article 10-2", "SFIA:Article 17", "SFIA:Article 3", ...]
}
```

(Output labels and article names translated for this English edition; structure and values unchanged.)

One rule was kept strictly here. **A citation the pattern cannot resolve is left `unresolved`, and no link is invented.** Stitching unparsed citations together plausibly makes a beautiful graph and a wrong impact analysis. On the records side, the eight tools that only look things up are excluded from the graph's count of deciding tools — five of thirteen actually decide.

## Zero bytes leave the machine

These tools handle public-sector material, so Z3 is never called as an API; it runs as a local process. That the engine and the graph builder contain no networking module and no external URL is verified **statically**, not promised.

<!--code:gate output — verify.sh step 5-->
```text
step 5  zero-byte static check — no network module, no external URL
  ok: network modules 0, external URLs 0
```

The browser demo follows the same rule. The FIU harness ships `semantic-diff.html`, which embeds the same predicates and the same boundary grid and recomputes instantly in the page. A test confirms zero external script and font references, and `--check` confirms the page's embedded data still matches the source files.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured — re-run 14 December 2026</span>

- General skill gate: **12 of 12** unit checks, three example verdicts, determinism comparison, graph of 11 nodes and 14 edges, zero-byte check — **all five gate steps passed**.
- FIU harness: regression **74 of 74**, zero failures; the five amendment verdicts match the table above; graph of 90 nodes and 136 edges.
- Records disposition: static checks **22 of 22**; the four amendment verdicts match the table above; graph of 137 nodes and 130 edges.
- Each run repeated three times, byte-identical sha256 every time, all local, Z3 5.5.0.
</aside>

## What this tool does not do

- **It is not legal advice.** Someone reads the article. The tool answers only what flips.
- **It does not replace the verdict.** Production decisions still come from the original business code. This measures the blast radius *before* the amendment.
- **A wrong spec gives a wrong answer.** If a predicate is transcribed incorrectly, Z3 computes the wrong predicate precisely. That is why the spec and the source article have to be reviewed side by side by a person.
- **It finds dead rules; it does not fix them.** "Needs review" says a threshold is contradictory. Which side to change is a decision for the rule's owner.
- **Every amendment run today is hypothetical.** Re-running against a real decree amendment is the next step.

An amendment analysis has only two honest shapes of answer: "here, at this input, the verdict flips" or "no input flips it, and here is the proof". That the second answer is available at all is the point. A sample can never reach it, and it is the answer the person changing the rule most needs.

<aside class="callout" markdown="1">
<span class="callout__label">Where to check</span>

- General skill (specs, amendments, gate) — https://github.com/changgi/ai-dev-toolkit/tree/main/skills/law-semantic-diff
- Financial Intelligence Unit port — https://github.com/changgi/kofiu-harness
- Records disposition port — https://github.com/changgi/archive-bm-tools
- Original project — https://github.com/serithemage/law-semantic-diff (Apache-2.0)
</aside>

*Verdicts, counterexamples and graph counts in this article were produced by running the three repositories directly on 14 December 2026, with Python 3.12 and z3-solver 5.5.0, entirely locally. All amendments are hypothetical; no statute has been interpreted here.*
