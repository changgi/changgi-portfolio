---
title: "Never Fill the Gap: An Evidence Layer for 756 Damaged Characters in Classical Documents"
slug: lacuna-hypothesis-layer
lang: en
date: 2026-12-13
category: agents
summary: "A corpus of Korean classical documents has 756 damaged characters marked as gaps. Our engine offers a candidate for 373 of them, and calls only 15 of those high confidence. The other 383 come back empty, each with a reason code. Ten evidence channels, 86 rules, six ways of saying 'I do not know' — measured, not estimated."
dek: "Filling a gap plausibly is easy. Knowing which gaps must stay empty is the hard part. This is the structure of an engine that never overwrites the source, grades its own confidence, and returns silence with a reason when the evidence does not clear the bar."
tags: ["MCP", "classical documents", "lacuna", "evidence-based inference", "confidence"]
og: /blog/og/lacuna-en.png
pair: /blog/posts/lacuna-hypothesis-layer.html
brief:
  question: "How many of 756 damaged characters may an engine fill before it stops being evidence?"
  answer: "It offers candidates for 373 (49.3%) and calls only 15 of those high confidence (2.0%). The other 383 stay empty with a reason code."
  audience:
    - "Curators preparing classical documents for exhibition or print"
    - "Archive engineers reviewing a transcription model"
    - "Reviewers who have to reject unsupported guesses"
  layers:
    - "Layer 1 — evidence channels"
    - "Layer 2 — candidate generation"
    - "Layer 3 — confidence and codes"
hook: "There are 756 places in our document corpus where the paper simply is not there anymore.\nWe built a tool that guesses at them — and refuses to guess at half."
linkedin_problem: "Digitised classical documents keep their damage: a square placeholder where a character was lost. The tempting product feature is 'AI fills the blanks'. In an exhibition label, one wrong character renames an artefact."
linkedin_points:
  - "756 gap positions across 179 documents. Candidates for 373 (49%), and only 15 of those reach high confidence. The remaining 383 return empty with one of six reason codes."
  - "Ten evidence channels and 86 rules, of which only 35 fire on this corpus: structural date rules 104, corpus cross-matches 82, in-document cross-checks 19, idioms 12, translation checks 10, citations 0."
  - "A Python engine and a JavaScript engine produce identical output on all 808 gap positions, compared field by field — character, score, confidence, rule, source document."
linkedin_lesson: "The most useful output is the silence: 'front and back contain 9 Hangul syllables and 0 Hanja — this is a Korean letter, so Hanja candidates make no sense'. A reason code tells a curator what to do next; a plausible guess tells them nothing."
hashtags: ["#MCP", "#DigitalHumanities", "#Archives", "#AIAgents", "#DataIntegrity"]
---

The corpus of Korean classical documents we publish keeps its damage. Where ink has bled or paper has fallen away, the transcription holds a square placeholder instead of a character. Of 726 documents, **179 contain such gaps in their body text**, and those gaps number **756 places** — 1,059 characters in total.

The tempting product feature is obvious: let a model fill them in. A demo that completes a damaged sentence looks impressive. But these characters end up on exhibition labels and in printed editions. One wrong character renames an artefact or moves its date by a century. So the design goal was never to fill the gaps. It was to **separate the gaps that can be supported by evidence from the ones that cannot**.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">The premise</span>

The source gap is never erased. A candidate is not a value written over the original; it is a **separate hypothesis layer** placed beside it. In the data and on screen the placeholder stays, and the candidate appears next to it carrying its evidence, its confidence and an explicit "not confirmed" warning. Break that rule and every other number in this article stops meaning anything.
</aside>

## Half of the gaps stay empty

On 13 December 2026 we re-ran the engine (v1.7.0) over the whole corpus. It scanned 748 documents, found 179 with gaps, and located 756 positions. It produced a candidate for **373 of them (49.3%)**. The remaining **383 (50.7%)** came back empty.

| Outcome | Positions | Share |
|---|---:|---:|
| Candidate — high confidence | 15 | 2.0% |
| Candidate — medium | 31 | 4.1% |
| Candidate — low | 327 | 43.2% |
| No candidate (unresolved) | 383 | 50.7% |

At the document level, 138 of 179 documents (77%) received at least one candidate. But positions rated high confidence are **2 percent of the whole corpus**. Saying "we restored half the gaps" while hiding that number would be a lie. Precisely: half received a candidate, and most of that half is rated low.

Gap size is uneven too: 476 positions are one character, 261 are two, 15 are three, 4 are four. One- and two-character gaps are 97% of the total. Gaps of three or more mostly stay unresolved, because the number of possible combinations grows faster than the evidence available to narrow them.

## Ten doors of evidence, thirty-five of them actually open

Candidates come from ten kinds of evidence.

| # | Evidence | Who does it | Positions in this corpus |
|---|---|---|---:|
| 1 | Idioms and letter formulas | rules | 12 |
| 2 | Dates, sexagenary cycles, offices, quantities | rules | 104 |
| 3 | Classical citations | rules | 0 |
| 4 | Corpus cross-match (same phrase elsewhere) | 2-gram index | 82 |
| 5 | Remaining strokes in the source image | **a person** | 808 |
| 6 | Radical and stroke-count hints | only when supplied | — |
| 7 | Cross-check inside the same document (four fields) | rules | 19 |
| 8 | Repetition within the same episode | index | 4 |
| 9 | Unresolved reason codes | rules | 383 |
| 10 | Comparison with translation and commentary | rules | 10 |

Channel 5 stands out. An image link is attached to **all 808 positions**, including the 52 legend placeholders and including every position with no candidate. It is the route by which the engine hands a position back to a human: "I do not know this one; look at the image." Separating what code can do from what a person must do is encoded in the data structure, not just in a policy document.

We defined 86 rules. On this corpus, **35 of them fired**. The workhorses are date rules.

<!--code:rule_usage (from the engine output)-->

```json
"rule_usage": {
  "day-bare": 27, "day-digit": 26, "month-bare": 21, "numeral-unit": 20,
  "month-digit": 11, "era-year": 8, "gyeomsa": 4, "rank-number": 3,
  "ganji-stem": 3, "day-haeng": 2, "jo-changwan": 2, "trans-relapse": 2,
  "...": "the remaining 23 rules — one or two positions each"
}
```

Fifty-one of the 86 rules never fired here. Writing many rules and having many rules that matter are different achievements. Unused rules are not deleted, but they are not counted as evidence of quality either.

## Why dates resolve best

The most reliable candidates come from closed sets: a day-of-month is 1–31, a month is 1–12, and the six ministries of the Joseon court are a fixed list. Inside a closed set, surrounding text narrows the field quickly.

Two live responses, quoted as they came back:

- `乾隆四十九年十二月二十□日` → candidate **一** (0.64, high). Two rules overlapped: after 十, 二十 or 三十 a single remaining character can only be 一 to 九 (inserting 十 would produce 二十十, which is not a date), and the same context appears verbatim in 8 other documents in the corpus.
- `兼□□使爲差定事` → candidate **防禦** (0.82, high). The office formula `兼…使` matched, and 4 other documents contain the same phrase. A two-character gap still reached high confidence because the evidence overlapped twice.

Personal names and place names resolve far less often. In a line like `…之南 故金泉之人…` the gap is very likely a place name, but unless the same place appears in the same context elsewhere in the corpus, no candidate is returned. Place names are not a closed set, and an invented name would survive into an exhibition caption as though it were read from the document.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="Structure of the gap inference engine: the source placeholder stays untouched, ten evidence channels produce a score and confidence grade, and the result is either a candidate with evidence or one of six unresolved reason codes. An image link is attached to every position regardless of outcome.">
  <defs>
    <marker id="a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#8a5715"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13">
    <rect x="20" y="20" width="860" height="390" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="40" y="48" font-size="12" letter-spacing="2" fill="#8a5715">EVIDENCE → SCORE → HYPOTHESIS OR SILENCE</text>

    <rect x="45" y="70" width="200" height="120" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="60" y="96" font-weight="600">Source text (immutable)</text>
    <text x="60" y="118" fill="#6d6455" font-size="12">179 of 726 documents</text>
    <text x="60" y="138" fill="#6d6455" font-size="12">756 positions · 1,059 chars</text>
    <text x="60" y="158" fill="#6d6455" font-size="12">52 legend placeholders excluded</text>
    <text x="60" y="178" fill="#8a5715" font-size="12">the placeholder is never erased</text>

    <rect x="285" y="70" width="200" height="120" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="300" y="96" font-weight="600">10 evidence channels</text>
    <text x="300" y="118" fill="#6d6455" font-size="12">86 rules · 35 fired here</text>
    <text x="300" y="138" fill="#6d6455" font-size="12">structural 104 · corpus 82</text>
    <text x="300" y="158" fill="#6d6455" font-size="12">internal 19 · idiom 12 · translation 10</text>
    <text x="300" y="178" fill="#6d6455" font-size="12">citation 0 · parallel 0</text>

    <rect x="525" y="70" width="160" height="120" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="540" y="96" font-weight="600">Score · grade</text>
    <text x="540" y="118" fill="#6d6455" font-size="12">high / medium / low</text>
    <text x="540" y="138" fill="#6d6455" font-size="12">a grade, not a probability</text>
    <text x="540" y="158" fill="#6d6455" font-size="12">high is not confirmed</text>
    <text x="540" y="178" fill="#8a5715" font-size="12">image check is a human step</text>

    <rect x="725" y="70" width="135" height="120" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="740" y="96" font-weight="600">Output</text>
    <text x="740" y="118" fill="#6d6455" font-size="12">candidate + evidence</text>
    <text x="740" y="138" fill="#6d6455" font-size="12">+ source id</text>
    <text x="740" y="158" fill="#6d6455" font-size="12">+ image address</text>
    <text x="740" y="178" fill="#6d6455" font-size="12">+ not-confirmed warning</text>

    <rect x="45" y="225" width="410" height="160" fill="#e2efe7" stroke="#1d6444"/>
    <text x="60" y="251" font-weight="600" fill="#1d6444">Candidate — 373 positions (49.3%)</text>
    <text x="60" y="277" fill="#3c362b" font-size="12">high 15 · medium 31 · low 327</text>
    <text x="60" y="299" fill="#6d6455" font-size="12">closed sets (day, month, ministries) are strongest</text>
    <text x="60" y="321" fill="#6d6455" font-size="12">two overlapping rules raise the grade</text>
    <text x="60" y="343" fill="#6d6455" font-size="12">138 of 179 documents got at least one candidate</text>
    <text x="60" y="365" fill="#1d6444" font-size="12">exhibition or print requires a human image check</text>

    <rect x="485" y="225" width="375" height="160" fill="#f6e6e2" stroke="#8f4232"/>
    <text x="500" y="251" font-weight="600" fill="#8f4232">No candidate — 383 positions (50.7%)</text>
    <text x="500" y="277" fill="#3c362b" font-size="12">too damaged 116 · evidence short 112</text>
    <text x="500" y="299" fill="#3c362b" font-size="12">name or place 84 · Hangul or cursive 63</text>
    <text x="500" y="321" fill="#3c362b" font-size="12">quantity form 5 · no anchor 3</text>
    <text x="500" y="347" fill="#6d6455" font-size="12">a reason code tells the curator what to do next</text>
    <text x="500" y="369" fill="#6d6455" font-size="12">an empty cell without a reason tells them nothing</text>

    <path d="M245 130 H283" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#a2)"/>
    <path d="M485 130 H523" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#a2)"/>
    <path d="M685 130 H723" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#a2)"/>
    <path d="M790 190 V210 H250 V223" stroke="#1d6444" stroke-width="1.5" fill="none" marker-end="url(#a2)"/>
    <path d="M790 190 V210 H670 V223" stroke="#8f4232" stroke-width="1.5" fill="none" marker-end="url(#a2)"/>
  </g>
</svg>
<figcaption>Figure 1. Evidence clears the threshold and becomes a candidate; otherwise it becomes a reason code. Both branches keep the source placeholder intact and print beside it.</figcaption>
</figure>

## Six ways of saying "I do not know"

Every one of the 383 unresolved positions carries a reason code. Without it, a curator cannot decide whether the position deserves another look.

| Code | Meaning | Count | The line it prints |
|---|---|---:|---|
| `damage` | too damaged to anchor | 116 | 2 gaps and 3 uncertain marks on one line |
| `sparse` | context exists, evidence below threshold | 112 | before `堂墟寺之巨擘`, after `常指之曰此堂` |
| `name` | personal or place name | 84 | a slot where a person or place name belongs |
| `hangul` | Korean letter or cursive script | 63 | 9 Hangul syllables and 0 Hanja within 12 characters |
| `form` | quantity or form field | 5 | `長□□□尺南北廣貳拾` |
| `anchor` | no anchor at all | 3 | 0 characters before, 0 after |

`form` is the interesting one. Land survey registers and appointment certificates repeat the same template: "east–west length □□□ units, north–south width □□ units". Taking a number from the neighbouring item would produce a plausible and wrong value, so this position gets no candidate. **Some answers sitting in the same table must not be borrowed.**

<!--code:one position — shape, identifiers renamed for this page-->

```js
// One position: if the evidence does not clear the threshold, return a reason, not a guess
const best = pickBest(scored);                 // weighted sum across evidence channels
if (best && best.score >= THRESHOLD) {
  return { candidates: [best, ...alternatives], unresolved_reason: null };
}
return {
  candidates: [],
  unresolved_reason: {
    code: reasonOf(ctx),                       // damage | sparse | name | hangul | form | anchor
    label: REASON[reasonOf(ctx)].label,
    basis: ctx.basis,                          // countable evidence: '2 gaps, 3 uncertain marks on one line'
  },
};
```

`basis` is the core of the structure. "Insufficient evidence" is not information. "Nine Hangul syllables and zero Hanja within twelve characters" is information: the curator reads it and immediately knows this is a Korean-language letter where a Hanja candidate is meaningless.

## Confidence is a grade, not a probability

Scores like 0.82 and 0.64 appear, but they must not be read as probabilities. The grade boundaries are plain constants: **0.62 and above is high, 0.38 and above is medium, anything above zero is low**. The score is a weighted sum of evidence, and the weights differ per rule. A closed-set rule plus a corpus cross-match pushes a position up; a single idiom pulls it down. A score of 0.82 does not mean "82 percent correct".

So even the high grade carries a warning. Every response ends with the sentence that the candidate is a reference hypothesis, not a reading of the source, and must not be used in citation, exhibition or print without image comparison and human review. Using the characters while dropping that sentence is written into the rules as a violation.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured — 13 Dec 2026, live endpoint</span>

For the gap in `兼□□使爲差定事` in document `EP.145#1` (a 1705 appointment certificate), the live server returned **防禦 (high, 0.82) · rule gyeomsa**, followed by the source image address and the sentence that this is not a reading. The same call repeated three times returned the same answer.
</aside>

## Do two implementations agree?

The engine exists twice: a Python skill for batch work on documents, and a JavaScript module that the MCP server calls for instant responses. If the two drift apart, the same document acquires two different answers — the worst possible accident in an exhibition context.

So we compare them every time. The Python output and the JavaScript output are matched position by position. Today's comparison covered **808 positions with 0 mismatches**, checking document key, field, line, column, gap length, context, candidate character, score, confidence, contributing rules and corpus sources.

Runtime is modest: scanning all 748 documents and judging 756 positions took **1.16 seconds** in Python including interpreter start-up. A single document is a few milliseconds, so MCP calls answer immediately. The 13 self-tests also passed, one of which asserts that the input document's placeholders are unchanged after a run.

## What it means not to overwrite

The no-overwrite rule is not a feature limitation; it is the structure of trust. Overwrite the source and three things fail at once.

- **Verification becomes impossible.** There is no longer a way to ask whether a character was originally there.
- **A hypothesis becomes a fact.** A candidate character looks like source text to the next reader.
- **The edit history disappears.** No record of who added what, on which evidence.

So the engine has no write-back option. There is no argument in the script that modifies the source. When a candidate is carried into a translation or commentary, the rule requires `[inferred]`, the reviewer's name and the date to be recorded alongside it.

## Where this engine should not be used

- **When a definitive reading is required.** This is not a reader. Reading is done by a person looking at the source image.
- **When citing a work outside the corpus.** Channel 4 runs only inside these 726 documents.
- **For Hanja restoration in cursive Korean letters.** No Hanja candidates are produced for Hangul syllables. That is design, not a performance limit.
- **As final exhibition copy.** Candidates require human review, and the reviewer's name and date must remain attached.

The last thing checked while writing this was not a number but a posture. Leaving 383 of 756 positions empty, and writing a reason on each of the 383, does not show up in a demo. But to the person standing in the gallery being asked "what was this character originally", those 383 reason codes are the most useful part of the whole system.

<aside class="callout" markdown="1">
<span class="callout__label">Where to check</span>

- Live MCP endpoint — https://archive-tools.archives.ai.kr/api/mcp
- One-minute studio (evidence and confidence on screen) — https://archive-tools-web.archives.ai.kr/presentation/studio.html
- Source and test scripts — https://github.com/changgi/archive-tools
- Data source — Academy of Korean Studies, Korean Classical Documents Archive https://archive.aks.ac.kr
</aside>

*Every figure above was measured on 13 December 2026 by running engine v1.7.0 over the full corpus. The dataset fingerprint is `sha256 5fe988d21f83fdc0…`, identical to the fingerprint the live server reports. Confidence grades are not probabilities, and candidates are not readings of the source.*
