---
title: "What Separates Someone Who Uses AI From Someone You Can Hand a Verdict?"
slug: who-checks-the-green-check
lang: en
date: 2026-12-15
category: agents
summary: "A GeekNews thread on the two kinds of people startups now hire sent me back to my own work to see which one I am. The artifact that answers the question turned out to be a gate: code that decides what the model must not say, and keeps that decision as evidence. Here are today's numbers from two of mine."
dek: "An engine that declines to propose 383 of 756 damaged characters. A 101-rule gate with 13 rules that refuse to judge. Thirty-five boundary tests that pass while one wrong sentence survives inside them. This is where domain knowledge turns into code."
tags: ["verification harness", "domain expertise", "MCP", "records management", "AI hiring"]
og: /blog/og/check-en.png
pair: /blog/posts/who-checks-the-green-check.html
brief:
  question: "What separates someone who uses AI well from someone you can hand a verdict to?"
  answer: "The person who decides what the model must not say, and who writes that boundary as code. An engine that declined 383 of 756 damaged characters and a 101-rule gate are the artifacts of that work."
  audience:
    - "Public-sector and enterprise teams weighing an AI rollout"
    - "Developers who review what agents produce"
    - "Mid-career specialists unsure how to prove domain knowledge"
  layers:
    - "Layer 1 — two kinds"
    - "Layer 2 — designing refusal"
    - "Layer 3 — reproducible evidence"
hook: "Everyone can produce a demo by Friday. Almost nobody can tell you which parts of it you may trust."
linkedin_problem: "Startups now hire two kinds of people: the AI-native who start without permission, and the domain expert who builds the architecture the first kind works on. The middle layer is thinning out. Here is what the surviving side actually produces."
linkedin_points:
  - "A blank-character engine here declines 383 of 756 damaged slots instead of guessing. Precision is written as 'not measured' because no human-verified sample exists yet."
  - "A 101-rule document gate keeps 13 rules that refuse to judge, each with a reason. Delete those and the checker starts 'correcting' statute citations."
  - "Thirty-five boundary tests pass today while a wrong basis sentence survives inside them. Tests do not decide whether the proposition they pin is true."
linkedin_lesson: "Domain expertise becomes visible when it is written as a refusal: this blank stays empty, this citation is not checked, this verdict goes back to a person. Demos show what a system does. Refusals show what it will never do."
hashtags: ["#AIAgents", "#Evals", "#PublicSectorAI", "#RecordsManagement", "#HarnessEngineering"]
---

A GeekNews thread summarized a venture investor's note about the two kinds of people early startups now hire: the AI-native who starts without waiting for permission, and the deep-domain person who builds the architecture the first kind works on. The middle layer, curious about AI but never going deep, falls back on old habits and judges new problems by patterns it has already seen.

That last clause stayed with me, because two gates I touched today exist to stop exactly that kind of judgement. One refuses to propose characters for half the damaged slots in a corpus of Joseon-era documents. The other carries 101 rules, 13 of which are written down as things it will not judge. This post is about where those gates come from and what they leave behind as evidence, using numbers I re-measured today.

## The founder hires two people

The summary splits the two types cleanly. The AI-native type cold-emails professors and flies abroad to meet patients. The domain type designs the architecture the AI-native types work inside.

The original essay, "Agency" by Nikunj Kothari (2024-10-03), defines agency as "the ability to shape one's environment and create circumstances by proactively influencing events, rather than simply reacting to them," and says he asks founders to describe a situation where they had to rewrite the rules to reach a goal. That is the hiring side's view. From the candidate's side the question is different: if I am one of those two, what does the other person look at to decide?

A demo does not answer it. Anyone with an agent can ship ten screens and ten generated reports in a day. What a hiring manager is checking is how far into my output they may trust, not the count of outputs.

| Type | What they do | What proves it | What happens without the proof |
|---|---|---|---|
| AI-native | Start, unblock, finish | Working artifact plus time to delivery | Many demos, no handover |
| Domain architect | Design rules, verdicts, boundaries | A gate with boundaries in code, and its tests | Rules stay in one person's head |
| Middle layer | Use tools, build no boundary | One or two polished deliverables | Cannot explain why an output was wrong |

The third row is the one the thread says is disappearing. Once AI produces artifacts on demand, the ability to produce artifacts gets cheaper. What holds value is knowing which artifacts should not be accepted.

## The 383 empty slots are a design decision

`archive-tools` handles 748 Joseon-era documents and includes an engine that estimates damaged characters, rendered as boxes in the transcriptions. I re-ran its coverage command today.

<!--code:python3 tools/lacuna_doc_coverage.py --stats-->
```text
docs_body_lacuna 179 · slots 756 · boxes 1,059
slot confidence  high 15 · medium 31 · low 327 · none 383
```

Of 756 slots, the engine proposes nothing for 383 — a little more than half. These are places where cursive forms, personal names or place names leave no evidence to stand on. Whether that number reads as failure or as design depends on who is reading. Producing 373 candidates with ten evidence channels attached is work a model can do. Deciding to stay silent on the other 383 is a decision someone has to make before the model runs.

The repository's README states that precision and recall are not reported at all, because no sample has been verified by a human against the originals. The table says "not measured," and a sentence below it fixes the rule: an unmeasured value is never written as 100%. That sentence is a judgement rule, not a style choice. Filling a missing number with zero makes the table look finished and the decision worse.

## When the test suite protects the defect

Domain knowledge usually turns into code in a sentence like this: under Article 17, Paragraph 1 of the supplementary provisions of the Enforcement Decree on Public Records Management, the transfer year for permanent records is the closing year plus eleven. The judgement code in `archive-bm-tools` computes that. The sentence explaining it was attached somewhere else.

<!--code:mcp/lib/batch.js-->
```js
if (retention.startsWith('permanent')) {
  return { ...row, disposition: 'transfer', actionYear: year, check: overdue ? 'unit deadline passed' : '',
    basis: `permanent — transfer to the permanent archive by ${year} (closing year + 6)` };  // attached to every row
}
if (year != null && year < 2027) {
  return { ...row, disposition: 'transfer', actionYear: year, check: overdue ? 'unit deadline passed' : '',
    basis: `${retention} — transferred under the prior rule in ${year} (supplementary Art. 17(1), closing year + 11)` };
}
```

The source names its retention labels and disposition values in Korean; the literals above are translated so the shape of the branch is readable. Line lengths and the two version strings are unchanged.

The arithmetic is correct. A permanent record closing in 2020 gets 2031. The basis text is wrong: every permanent row carries "(closing year + 6)", so a row that says 2031 explains itself as plus six. It is a leftover from the years when Article 16 of the supplementary provisions applied, still attached after the calculation changed.

Why it survived matters more than the bug. One of the 35 boundary tests pins that sentence in place.

<!--code:mcp/scripts/test-bounds.mjs-->
```js
check('permanent, closed 2021, is closing year + 6 = 2027',
  ... );
check('permanent basis states closing year + 6', /\+6/.test(yonggu.basis), yonggu.basis);
```

For a record closed in 2021, plus six really is 2027, so the test passes honestly. The trouble is what the pass came to mean: that plus six may be written on every permanent row. Thirty-five green checks now sit on top of a wrong sentence, and a reader of the code will not notice until they open the decree and compare. An automated test does not decide whether the proposition it checks is true. The person who read the decree does.

I left the code as it is for now. The defect is reported, and fixing it means splitting the sentence by condition and changing the test that guards it. A fix that turns a green check red without touching the test will be reverted by the next person who runs the suite.

## A gate writes down what it refuses to judge

The same principle is spelled out more bluntly in the financial-document gate. `doc_publish_gate` in `kofiu-harness` checks a document before it counts as publishable.

<!--code:python3 scripts/doc_publish_gate.py rules-->
```text
doc_publish_gate v1.0.0 — 101 rules(proofreading 89 · AI tone 12) · 44 auto-fixes · 13 protected spans
```

Of the 101 rules, 44 are fixed by the machine directly. The rest go back to a person. Between those two groups sits a third family, K, which covers masked tokens such as `[name]`, statute citations, form blanks, code and URLs, and deliberately misspelled examples kept in the text on purpose. This family refuses to judge, and every refusal carries its reason.

<!--code:scripts/doc_publish_gate.py-->
```python
rep.add_check("D07", SKIP, "profile=guide — signature block is only checked for official documents")
rep.add_check("D10", SKIP, "md mode — margins are decided by the renderer")
```

A proofreader that "corrects" a statute citation into standard orthography makes the document wrong more quietly. That is why the protected spans matter as much as the rules. Delete the 13 of them and the rule count drops to 88, the auto-fix count rises, and the time people spend undoing the machine's help rises with it.

This blog has the same structure. Before anything publishes, a style gate with 44 rules (29 Korean, 15 English), a briefing gate and a typesetting gate run, and any error stops the build. Writing this post, I rewrote several sentences the Korean rules flagged. Without the gate, those sentences would have shipped.

<figure>
<svg viewBox="0 0 900 500" role="img" aria-label="Diagram: an AI-native builder on the left and a domain architect on the right feed a verification gate in the middle. The gate sends results three ways: pass, decline, and hand back to a person. Decline carries 383 empty slots; hand-back carries pending-human. A red band below shows 35 passing boundary tests protecting one wrong sentence.">
  <defs>
    <marker id="ar10" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#6b7280"/>
    </marker>
  </defs>
  <g font-family="Noto Sans, sans-serif" font-size="13" fill="#1f2937">
    <text x="24" y="30" font-size="12" font-weight="700">What stands between the two types — code that lets a verdict through</text>

    <rect x="24" y="52" width="230" height="120" rx="10" fill="#eef2ff" stroke="#6366f1"/>
    <text x="139" y="78" text-anchor="middle" font-weight="700">AI-native</text>
    <text x="139" y="100" text-anchor="middle" font-size="11" fill="#4b5563">starts without permission</text>
    <text x="139" y="120" text-anchor="middle" font-size="11" fill="#4b5563">finishes the thing</text>
    <text x="139" y="146" text-anchor="middle" font-size="11" fill="#64748b">proof: working artifact</text>

    <rect x="646" y="52" width="230" height="120" rx="10" fill="#eef2ff" stroke="#6366f1"/>
    <text x="761" y="78" text-anchor="middle" font-weight="700">Domain architect</text>
    <text x="761" y="100" text-anchor="middle" font-size="11" fill="#4b5563">designs rules and boundaries</text>
    <text x="761" y="120" text-anchor="middle" font-size="11" fill="#4b5563">reads the decree</text>
    <text x="761" y="146" text-anchor="middle" font-size="11" fill="#64748b">proof: gate in code</text>

    <path d="M254 112 L340 112" stroke="#6b7280" marker-end="url(#ar10)"/>
    <path d="M646 112 L560 112" stroke="#6b7280" marker-end="url(#ar10)"/>

    <rect x="344" y="52" width="212" height="120" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <text x="450" y="80" text-anchor="middle" font-weight="700">Verification gate</text>
    <text x="450" y="102" text-anchor="middle" font-size="11" fill="#334155">101 rules · 44 auto-fixes</text>
    <text x="450" y="122" text-anchor="middle" font-size="11" fill="#334155">13 protected spans</text>
    <text x="450" y="146" text-anchor="middle" font-size="11" fill="#64748b">same input, same verdict</text>

    <path d="M450 172 L450 210" stroke="#6b7280" marker-end="url(#ar10)"/>

    <rect x="24" y="214" width="260" height="150" rx="10" fill="#ecfdf5" stroke="#10b981"/>
    <text x="44" y="240" font-size="12" font-weight="700">1 pass</text>
    <text x="44" y="264" font-size="11" fill="#065f46">373 candidates with evidence</text>
    <text x="44" y="284" font-size="11" fill="#475569">high 15 · medium 31 · low 327</text>
    <text x="44" y="310" font-size="11" fill="#475569">ten evidence channels</text>
    <text x="44" y="340" font-size="12" fill="#065f46">output: candidate and confidence</text>

    <rect x="320" y="214" width="260" height="150" rx="10" fill="#fefce8" stroke="#eab308"/>
    <text x="340" y="240" font-size="12" font-weight="700">2 decline</text>
    <text x="340" y="264" font-size="11" fill="#854d0e">383 slots with no evidence</text>
    <text x="340" y="284" font-size="11" fill="#475569">cursive forms, names, places</text>
    <text x="340" y="310" font-size="11" fill="#475569">never filled with a guess</text>
    <text x="340" y="340" font-size="12" fill="#854d0e">output: left empty</text>

    <rect x="616" y="214" width="260" height="150" rx="10" fill="#f1f5f9" stroke="#64748b"/>
    <text x="636" y="240" font-size="12" font-weight="700">3 hand back</text>
    <text x="636" y="264" font-size="11" fill="#334155">13 protected spans, reason kept</text>
    <text x="636" y="284" font-size="11" fill="#475569">citations and masked tokens</text>
    <text x="636" y="310" font-size="11" fill="#475569">a person publishes</text>
    <text x="636" y="340" font-size="12" fill="#334155">output: pending-human</text>

    <rect x="24" y="392" width="852" height="84" rx="10" fill="#fef2f2" stroke="#ef4444"/>
    <text x="44" y="418" font-size="12" font-weight="700">When a green check is wrong — the suite protects the defect</text>
    <text x="44" y="442" font-size="11" fill="#7f1d1d">35 boundary checks pass · basis says plus six · arithmetic says plus eleven</text>
    <text x="44" y="462" font-size="11" fill="#475569">the proposition comes from the person who read the decree; the test only pins it</text>
  </g>
</svg>
<figcaption>The gate splits a verdict three ways: pass, decline, hand back. The fourth band is what no gate catches on its own.</figcaption>
</figure>

## What I re-measured today

Every number below was produced in this working environment on the day of writing. The blog gates refer to the eight posts per language that existed before this one.

| Gate | What it blocks | Value today |
|---|---|---|
| Style gate | Sentences that read as machine-written | **44 rules** (29 Korean, 15 English) · 0 errors |
| Briefing gate | Publishing without a question and an answer | Four fields within limits · 0 errors |
| Typesetting gate | Orphan lines, split numbers | 0 findings |
| UI craft check | Accessibility and layout | **15 checks** (6 core, 9 extended) · **100.0 A+** |
| Blank-character engine | Inventing a character | **383 of 756 slots declined** |
| Document gate | Wording, format, layout | **101 rules** · 44 auto-fixes · 13 protected spans |
| Boundary suite | Rank and boundary errors | **35 checks** pass, one defect riding along |

The last row is the point. Six of those seven rows are green, and one green row is holding up a wrong sentence. Building many gates and trusting them are different acts. Trust needs a list of what each gate does not look at.

## So what do you prepare

The thread's conclusion is a warning that staying in the middle layer can cost you the job. Someone reading that warning needs a next action, and today's work suggests four.

First, move your domain vocabulary into rules a machine can read. Article 17, Paragraph 1 of the supplementary provisions is a condition in a judgement, so write it as code and that knowledge works outside the meeting room.

Second, design the refusal. Deciding that 383 slots stay empty and that 13 spans go unjudged is where that design lives. Without refusals a model fills empty slots with plausible characters, and the fill is wrong in silence.

Third, turn the verdict into evidence: the same score on the same input, each step carrying the previous step's hash, a signature over the chain. An earlier post on this blog walks through that chain.

Fourth, write the blind spots down. `archive-tools` reports precision and recall as "not measured" and makes no claim about reading accuracy until a human-verified sample exists. A document that names its weak point tells the next person where to work.

One boundary on today's numbers. The scorecard for `Doc AI RAG Ops` is a record the project published, and I did not re-run it here: exact match 612 of 1,785 (0.3429), 691 normalized (0.3871), 704 under a conservative arm (0.3944), a suite of 996 passed with 3 skipped, and 20 of 20 abstentions when a question has no grounding. The same record states that the 0.45 target was missed, without lowering the threshold or touching the test set, which is the posture this post argues for. I read no trend into those figures. Keeping confirmed and unconfirmed values in separate rows is part of the gate's job.

The number of people who use AI well grows every month. The number you can hand a verdict to grows more slowly. A gate stands in the gap, and building one means reading the decree.

<aside class="callout" markdown="1">
<span class="callout__label">Where to check</span>

- The GeekNews summary — https://news.hada.io/topic?id=39018
- Nikunj Kothari, "Agency" (2024-10-03) — https://writing.nikunjk.com/p/agency
- The blank-character engine and measured table — https://github.com/changgi/archive-tools
- Retention judgement and the boundary suite — https://github.com/changgi/archive-bm-tools
- The document gate — https://github.com/changgi/kofiu-harness
</aside>

*The blank-character statistics were re-run in this environment on 15 December 2026 with `tools/lacuna_doc_coverage.py --stats`. The gate counts come from the same day. The certificate for `Doc AI RAG Ops` is a published project record, not a re-run for this post.*
