---
title: "Retention Periods Are Not Clean Numbers: Turning 116 Spellings into a Records Disposition Engine"
slug: retention-disposition-engine
lang: en
date: 2026-12-13
category: publicax
summary: "Adjudicating records retention starts with reading the label, not with quoting the statute. In a 10,084-row catalogue of legal minimums there are 116 distinct ways to write a period, and everything downstream — accrual dates, two statutory switches, three dispositions and six reasons to refuse — sits on top of that messy vocabulary. Measured numbers included."
dek: "A medical record labelled '3 years' against a legal minimum of ten will be sent to appraisal and may be destroyed before it is old enough. Here is why a disposition engine has to parse labels before it cites statutes, and why 'cannot decide' is the default we designed for."
tags: ["records management", "retention", "disposition", "determinism", "public sector"]
og: /blog/og/retention-en.png
pair: /blog/posts/retention-disposition-engine.html
brief:
  question: "Apply the '3 years' written on a form when the statutory minimum is ten — what disappears?"
  answer: "The record goes to appraisal at three and can be destroyed. Parsing 116 spellings across 10,084 rows, with 'hold' as the default when evidence stops."
  audience:
    - "Records managers who set retention periods"
    - "Staff running disposition and appraisal"
    - "Engineers turning statutory wording into decisions"
  layers:
    - "Layer 1 — spellings"
    - "Layer 2 — accrual and switches"
    - "Layer 3 — verdict and hold reasons"
hook: "A retention period field that says \"3 years\" where the law says ten does not look like a bug. It looks like a value. Twelve months later the record is gone."
linkedin_problem: "Public records adjudication is usually described as a legal skill. In practice the first thing that breaks is vocabulary: one catalogue of legal retention minimums contains 116 different ways to spell a period."
linkedin_points:
  - "In 10,084 rows of legal minimums, the parser reads 10,083. The one row it cannot read is left unread rather than guessed, and it surfaces as 'period unverified' on screen."
  - "A single ranking table once put '40 years' above 'permanent' because the scale mixed grade numbers with year counts. The fix moved permanent to 10^6 and put years, months, days and hours on one real-number scale."
  - "50 records judged in one batch take 0.37 ms at the median over 200 runs; six repeated runs produce exactly one SHA-256 for the CSV export and one for the document export."
linkedin_lesson: "The expensive lesson is ordering. Run the statutory-minimum comparison after the length test and a record below the legal minimum passes through as an ordinary appraisal case. In an adjudication path, order is priority."
hashtags: ["#RecordsManagement", "#PublicSectorAI", "#Determinism", "#Archives", "#DataQuality"]
---

A records office keeps a table that says a certain medical record is retained for three years. The legal minimum is ten. If that record is sent to appraisal on the three-year mark, the appraisal may clear it for destruction, and it disappears before it is old enough to exist. One cell in one spreadsheet; the outcome is the loss of a record.

So when we built a retention and disposition engine, the first decision was not about arithmetic. It was about **where a wrong answer lands**. A record falls into one of three outcomes: transfer to the permanent archive (permanent, quasi-permanent and 30 years or more), appraisal at expiry (anything under 30 years), or hold — undecided, with a reason. That third branch is half of this article.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">The premise</span>

An engine can know the statute by heart and still be wrong in the field, because the statute says "permanent" while the working table says "permanently", "quasi-permanent", "30 years and over", "1 year and above" and "6 months". **Read the label first, apply the statute second.** Reverse the order and a perfectly accurate citation lands in the wrong cell.
</aside>

## The first failure is vocabulary, not law

The source data is a catalogue of statutory retention periods drawn from the standard task-classification rules used across Korean public bodies. As of 13 December 2026 it holds **10,084 rows** backed by **6,338 separate laws and rules**: 4,684 rows from local ordinances, 3,029 from administrative rules, 1,350 from statutes and presidential decrees, 905 from attached tables and forms, and 116 from search phrases.

The catalogue is not a single kind of statement. **10,050 rows set a minimum** ("keep at least this long"); **34 set a ceiling** ("destroy after this"). Both live in the same column, and the label alone does not tell you which is which.

Confidence is uneven too, and the catalogue says so itself: 9,189 rows are obligatory, **653 are marked "needs verification"**, and 242 are "possibly not obligatory". An engine that treats all three the same inherits a 6.5 percent blind spot.

Then comes the vocabulary problem. The period column contains **116 distinct strings**.

| Label | Rows | Note |
|---|---:|---|
| 5 years | 2,991 | most common |
| 3 years | 2,062 | |
| 2 years | 1,008 | |
| permanent | 771 | |
| 10 years | 691 | |
| 1 year | 503 | |
| "1 year and above" | 272 | a suffix makes it a different string |
| "30 years and above" | 258 | ceiling and minimum share a spelling |
| "5 years and above" | 137 | |
| quasi-permanent | 117 | below permanent, above 30 years |
| "permanently" | 96 | same rank as permanent |
| the other 104 spellings | 933 | 9.3% of the catalogue |

The top twelve cover **90.7 percent**. The remaining 104 spellings share 933 rows. Inside that tail sits a row whose period column reads "1945" — a year, not a period. The parser cannot read it, and it stays unread (more on that below).

This long tail is where field accidents come from. "1 year and above" and "1 year" are different strings with the same rank. "6 months" is shorter than "1 year". "Permanently" equals "permanent". Sort those strings alphabetically or by length and every one of those relationships inverts. The excerpts below show the shape of the rule with identifiers translated for this page; the shipped module itself keeps its Korean identifiers.

<!--code:rank rule — shape, identifiers renamed for this page-->
```js
// Put every spelling on one scale: permanent > quasi-permanent > years > months > days > hours
export const RANK = { permanent: 1e6, quasi: 1e5, '30y': 30, '20y': 20, '10y': 10, '5y': 5, '3y': 3, '2y': 2, '1y': 1 };

export function rankOf(period) {
  const raw = String(period == null ? '' : period).replace(/\s+/g, '');
  const p = raw.replace(/or more|and above|at most|approximately|until/g, ''); // suffixes do not change rank
  if (/^permanent/.test(p)) return RANK.permanent;        // "permanently" lands here too
  if (/^quasi/.test(p)) return RANK.quasi;
  const under = /less than/.test(raw) ? 0.1 : 0;          // "less than 1 year" is shorter than 1 year
  const m = p.match(/^(\d{1,3})\s*year/);
  if (m) return Math.max(0, (RANK[`${m[1]}y`] ?? Number(m[1])) - under);
  const mo = p.match(/^(\d{1,3})\s*month/);
  if (mo) return Number(mo[1]) / 12;                       // 6 months = 0.5
  const d = p.match(/^(\d{1,4})\s*day/);
  if (d) return Number(d[1]) / 365;
  const h = p.match(/^(\d{1,4})\s*hour/);
  if (h) return Number(h[1]) / 8766;
  return null;                                             // unreadable is null, never 0
}
```

There is a quiet decision in that last line. An unreadable period returns **`null`, not `0`**. Zero would make it "the shortest possible period", the expiry calculation would succeed, and the record would slide quietly into appraisal. `null` stops the pipeline and drops the record into hold with a reason.

Of 10,084 rows, the parser reads **10,083**. The single row it cannot read is the one whose period column contains a year. We left it unread. Showing "period unverified" for one row is better than interpreting a year as a one-year retention period and calling that a result.

## One ranking table can invert every decision

The first ranking table assigned grade numbers — permanent 9, quasi-permanent 8, 30 years 7 — and wrote year counts literally for everything else. With 30 years sitting at 7 and 40 years sitting at 40, **40 years and 25 years ranked above permanent**. The summary table sorted as `[40 years, 25 years, permanent]`, and 40-year records appeared to outlast permanent ones.

The individual dispositions were still correct. The summary table was lying, and the summary table is what a reviewer signs.

<aside class="callout callout--pitfall" markdown="1">
<span class="callout__label">Common mistake</span>

Sorting bugs are silent on screen. Nothing is out of range, no exception fires, no warning appears — only the **order** is wrong. Someone has to notice that 40 years sits above permanent. That is not a review process; that is luck. Sorting has to be pinned by a test, not by eyes.
</aside>

Today permanent sits at 10⁶, quasi-permanent at 10⁵, and years, months, days and hours share one real-number scale. To keep that order honest we wrote a **boundary suite of 35 cases**: does 29 years fall to appraisal while 30 years falls to transfer, does 6 months land in the sub-year bucket, does a classified record stay on hold regardless of length.

It passed **35/35** again today. Three cases from it show where the real edges are:

- 29 years, ended 2020 → appraisal in 2049 (under 30 years is not a transfer candidate)
- 30 years, ended 2015 → transfer in 2026 (prior regulation, Addendum Article 17(1))
- 30 years, ended 2021 → **hold**, expected 2027 (amended enforcement decree not yet issued)

Same label, different years, different outcomes. No string comparison can produce that.

## Accrual dates and two statutory switches

Expiry follows one rule. The accrual date is **1 January of the year after the record closes** (Enforcement Decree Article 26(3)), and the period expires at the end of the year reached by adding the retention length to that accrual date. A three-year record closed in 2022 starts on 1 January 2023 and expires on 31 December 2025.

Permanent transfer adds two layers of addenda on top.

| Situation | Calculation | Basis |
|---|---|---|
| Ordinary permanent | close year + 6 | Enforcement Decree |
| 30 years or more whose accrual was already 5 years old when the amended decree took effect (2026-08-25) | close year + 11 | Addendum Article 17(1) |
| Classified records | not decided until the protection period is checked | Addendum Article 19 |
| Processing-office deadline after 2027-01-01 | 1 year from accrual (up to 5 in exceptional cases) | amended decree |

Two dates act as switches. **1 January 2027** is when the amended enforcement decree applies; **14 April 2027** is when Article 19(3) of the Act changes. The second one is the awkward one: the transfer target changes from "records retained 30 years or more" to "records classified as permanent plus those prescribed by presidential decree", and that decree does not exist yet. So any 30-year or quasi-permanent record whose transfer falls after 2027 is not decided — it goes to **hold with "amended decree pending"**.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured — 13 Dec 2026, live endpoint, six records</span>

Personnel appointment (permanent, 2020) → transfer 2031. Contract (5 years, 2021) → appraisal 2026. Medical treatment record (3 years, 2022) → **hold**, legal minimum 10 years under the Enforcement Rule of the Medical Service Act (Article 15(1)2). Audit result (30 years, 2021) → **hold**, expected 2027. Minutes (30 years, 2015) → transfer 2026. Classified document (10 years, 2020) → **hold**. Totals: **transfer 2 · appraisal 1 · hold 3**.
</aside>

Three of six are holds. That looks like failure and is not. Each hold carries a next action: fix the table, check the amended decree, or verify the protection period on classified equipment. Deciding is where the engine stops; the rest is the records officer's work.

## "Hold" always carries a reason

Hold is not a state but a bundle of six reasons. Without the reason, an officer cannot tell what to do next.

| Reason | Trigger | Line the engine prints |
|---|---|---|
| Period unreadable | the period cell cannot be parsed | write it as permanent, quasi-permanent, 30y, 10y, 5y, 3y or 1y |
| Year out of range | close year outside 1900–2100 | check the year that anchors accrual |
| Below legal minimum | the table's period is shorter than the statute | fix the table before judging |
| Amended decree pending | 30y or quasi-permanent landing after 2027 | confirm the amended decree, then decide |
| Classified record | flagged as classified | compare retention end with protection end |
| Deadline passed | the processing-office deadline is in the past | transfer, or negotiate an extension |

<!--code:judgeRow — shape, identifiers renamed for this page-->
```js
export function judgeRow(raw, opts = {}) {
  const today = opts.today || todayKST();
  if (!name) return fail('record name is required');
  if (!endYear) return fail('close year must be between 1900 and 2100 — it anchors accrual');
  if (!parsePeriod(retention)) return fail(`retention period '${retention}' could not be read`);

  const legalMiss = legal && legal.kind === 'below-minimum';
  if (legalMiss) return { ...row, disposition: 'hold', check: 'below legal minimum' };  // stop before judging
  if (classified) return { ...row, disposition: 'hold', check: 'classified record' };   // regardless of length

  if (isLongRetention(retention)) {
    const year = transferSchedule({ ...base, retention, basis_date: today }).permanent.year;
    if (retention.startsWith('permanent')) return { ...row, disposition: 'transfer', actionYear: year };
    if (year != null && year < 2027) return { ...row, disposition: 'transfer', actionYear: year };
    return { ...row, disposition: 'hold', check: 'amended decree pending', actionYear: year };
  }
  return { ...row, disposition: 'appraisal', actionYear: expiryOf(endYear, retention).year };
}
```

The important part is the order. The statutory-minimum comparison runs **before** the length test. Reverse them and the three-year medical record passes through as "appraisal, 2025". In an adjudication path, order is priority.

## Same input, same bytes

A disposition decision gets reopened in an audit years later. So the engine uses no network, no randomness, and takes the current date as an argument. Fix the basis date and **the same input must produce the same bytes**.

Today we judged a 50-record batch six times and compared SHA-256 of both exports. The CSV produced **one distinct hash across all six runs**; the document export produced one. CSV 11,719 bytes, document 23,485 bytes. If conditions match, the file the auditor holds and the file the officer holds are identical down to the byte.

<figure>
<svg viewBox="0 0 900 440" role="img" aria-label="Disposition pipeline: a 10,084-row catalogue of legal minimums is parsed by a label normalizer that maps 116 spellings onto one rank, then accrual dates and two 2027 statutory switches produce three outcomes: transfer, appraisal, or hold with one of six reasons. Unreadable periods, below-minimum entries, classified records and pending decrees all fall to hold.">
  <defs>
    <marker id="a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#8a5715"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13">
    <rect x="20" y="20" width="860" height="400" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="40" y="48" font-size="12" letter-spacing="2" fill="#8a5715">INPUT → NORMALIZE → JUDGE → OUTPUT</text>

    <rect x="45" y="66" width="180" height="96" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="60" y="92" font-weight="600">Legal catalogue</text>
    <text x="60" y="114" fill="#6d6455" font-size="12">10,084 rows · 6,338 laws</text>
    <text x="60" y="134" fill="#6d6455" font-size="12">minimum 10,050 · ceiling 34</text>
    <text x="60" y="152" fill="#6d6455" font-size="12">needs verification 653</text>

    <rect x="260" y="66" width="180" height="96" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="275" y="92" font-weight="600">Label normalizer</text>
    <text x="275" y="114" fill="#6d6455" font-size="12">116 spellings → one rank</text>
    <text x="275" y="134" fill="#6d6455" font-size="12">reads 10,083 · misses 1</text>
    <text x="275" y="152" fill="#6d6455" font-size="12">unreadable → null, not 0</text>

    <rect x="475" y="66" width="180" height="96" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="490" y="92" font-weight="600">Accrual · expiry</text>
    <text x="490" y="114" fill="#6d6455" font-size="12">1 Jan of the year after</text>
    <text x="490" y="134" fill="#6d6455" font-size="12">permanent +6 / exception +11</text>
    <text x="490" y="152" fill="#6d6455" font-size="12">switches 2027-01-01, 04-14</text>

    <rect x="690" y="66" width="170" height="96" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="705" y="92" font-weight="600">Three outcomes</text>
    <text x="705" y="114" fill="#6d6455" font-size="12">transfer / appraisal</text>
    <text x="705" y="134" fill="#6d6455" font-size="12">/ hold</text>
    <text x="705" y="152" fill="#6d6455" font-size="12">order is priority</text>

    <rect x="45" y="200" width="395" height="196" fill="#e2efe7" stroke="#1d6444"/>
    <text x="60" y="226" font-weight="600" fill="#1d6444">The two decided outcomes</text>
    <rect x="60" y="240" width="360" height="64" fill="#fbf8f1" stroke="#b9d4c5"/>
    <text x="74" y="264" font-weight="600">Transfer</text>
    <text x="74" y="286" fill="#6d6455" font-size="12">permanent · quasi · 30y+ · close year +6 or +11</text>
    <rect x="60" y="314" width="360" height="64" fill="#fbf8f1" stroke="#b9d4c5"/>
    <text x="74" y="338" font-weight="600">Appraisal</text>
    <text x="74" y="360" fill="#6d6455" font-size="12">under 30y · at expiry, destroy or re-appraise</text>

    <rect x="470" y="200" width="390" height="196" fill="#f6e6e2" stroke="#8f4232"/>
    <text x="485" y="226" font-weight="600" fill="#8f4232">Hold — always with a reason</text>
    <text x="485" y="252" fill="#3c362b" font-size="12">period unreadable · year out of range · below minimum</text>
    <text x="485" y="274" fill="#3c362b" font-size="12">amended decree pending · classified · deadline passed</text>
    <text x="485" y="304" fill="#6d6455" font-size="12">A right value with a wrong citation also shows up here</text>
    <text x="485" y="326" fill="#6d6455" font-size="12">(permanent, 2020 → 2031, Addendum 17(1) +11)</text>
    <text x="485" y="356" fill="#6d6455" font-size="12">same input → same bytes (one hash per export)</text>

    <path d="M225 114 H258" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#a1)"/>
    <path d="M440 114 H473" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#a1)"/>
    <path d="M655 114 H688" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#a1)"/>
    <path d="M770 162 V176 H240 V198" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#a1)"/>
    <path d="M770 162 V176 H665 V198" stroke="#8f4232" stroke-width="1.5" fill="none" marker-end="url(#a1)"/>
  </g>
</svg>
<figcaption>Figure 1. Left to right. Two decided outcomes and one hold branch split at the end of the same pipeline. Many holds is not a failure; it is the engine returning judgement to a person.</figcaption>
</figure>

Speed was measured under the same conditions. Fifty records judged in one batch, repeated 200 times: median **0.369 ms**, 95th percentile **0.828 ms**, maximum 8.4 ms. The same code runs in the browser, so a few hundred rows respond immediately during a demo. Document generation is separate: an 11,719-byte CSV and a 23,485-byte document, both assembled inside the browser, in code that contains no `fetch` and no external URL. Four of the 136 static checks enforce exactly that.

Six test suites ran again today: ranking and decision 16/16, boundary 35/35, batch 183/183, trend 47/47, brief 57/57, static verification 136/136. All green. The rule is that nothing ships on a red suite; today we did not have to invoke it.

## What this engine refuses to judge

Limitations first, because they are the honest part.

- **It does not interpret law.** It compares article text and does arithmetic. The final decision belongs to appraisal committees and records officers.
- **Local ordinances are not standardised.** The 4,684 ordinance rows are written in as many ways as there are local bodies, and the 653 rows marked "needs verification" are still exactly that.
- **Some labels stay unread.** One row whose period column holds a year is unreadable to the parser. It is left that way on purpose.
- **One citation string is wrong.** For a permanent record closed in 2020 the transfer year is 2031 (Addendum Article 17(1), close year + 11), but the printed line says "(close year + 6)". The value is right; the label is not. The 35-case boundary suite checked that this sentence *appears*, not that the number and the article agree. Splitting that string by condition is the next fix.
- **Classified records are never decided.** Until the protection end is compared with the retention end on classified equipment, no tool should decide.

That last bullet is also the reason for writing this. An engine that wants to be trusted has to **name the places where it can be wrong**. Hide them and the officer trusts the tool, and the tool fails quietly.

## Five lines for the field

1. **Normalise the labels first.** Collapse everything onto seven ranks and leave the rest as "period unverified".
2. **Never store an unreadable value as zero.** Zero is the shortest period and it passes silently.
3. **Put the statutory-minimum check before the length test.** Reverse them and below-minimum records pass through as ordinary appraisal.
4. **Hard-code the two 2027 dates.** Three and a half months sit between the decree and the Act.
5. **Prove that the same input gives the same bytes.** A document reopened in an audit is not evidence if it cannot be reproduced.

What December taught us here was not a statute but an order of operations. Read the label, rank it, anchor accrual, and return everything uncertain as a hold with a reason. Skip any one of those steps and the output becomes plausible and wrong.

<aside class="callout" markdown="1">
<span class="callout__label">Where to check</span>

- One-click demo (tabs 6–13) — https://archive-bm-tools-web.archives.ai.kr/promo/
- Live MCP endpoint — https://archive-bm-tools.archives.ai.kr/api/mcp
- Source and test scripts — https://github.com/changgi/archive-bm-tools
- Enforcement Decree Articles 26(3), 31, 32; Addenda 16(1), 17(1), 19
- Act Article 19(3) (promulgated 13 Oct 2026, effective 14 Apr 2027)
</aside>

*Every number above was measured on 13 December 2026 by running the code. The catalogue fingerprint is the 10,084-row dataset shipped with the engine; all six test suites and the batch timing were re-run the same day. Figures change when the code changes, so check the live links before quoting them.*
