---
title: "The Slide Says 417 Tests Pass. How Many Pass Today?"
slug: claims-that-outlive-their-check
lang: en
date: 2026-12-17
category: agents
summary: "A lecture deck and a live portal both say 417 tests pass in kofiu-harness. This morning the same command printed 526. Thirty integrity checks guard the numbers we promise, and none of them counted this one. A 20-line comparison script failed on its first run."
dek: "Regression suites compare yesterday's code with today's. Claim checks compare a sentence on a page with today's output. Between those two comparisons sit totals, timings and in-line figures that no test reads. Here is what filling that gap looked like."
tags: ["Evals", "Auditability", "Regression", "Docs", "PublicSectorAI"]
og: /blog/og/claims-drift-en.png
pair: /blog/posts/claims-that-outlive-their-check.html
brief:
  question: "Is the figure 「417 tests pass」 on our lecture deck still true today?"
  answer: "The same command printed 526 passing checks this morning. The itemized list on the page sums to 347, so 417 is not reproducible either. A 20-line comparison script reported MISMATCH on its first run."
  audience:
    - "Engineers who publish performance numbers in decks and READMEs"
    - "Reviewers verifying claims inside AI-generated documents"
    - "Teams shipping tools into public-sector environments"
  layers:
    - "L1 — Regression vs claim"
    - "L2 — What 30 checks read"
    - "L3 — Three leaks"
hook: "Our lecture deck promises 417 passing tests. This morning the same command printed 526, and no test failed."
linkedin_problem: "Teams treat a green regression suite as proof that the numbers in their decks are still accurate. The suite compares code with code, while the slide compares a sentence with reality, so drift stays invisible until someone recounts by hand."
linkedin_points:
  - "Thirty claim-integrity checks passed: 13 numbered rules, 16 variants, 32 thresholds, 7 statutes, 63 articles, 13 verbatim quotes, and 3 agency presets linking 23/23, 3/3 and 3/3 alerts to cited provisions."
  - "The live portal still shows 417/417 while run_all_tests prints 526, and the page's own itemization adds up to 347, so three totals describe the same system."
  - "A 20-line script that parses the measured total and the page's N/N figure exits 1 today, turning a stale sentence into a failing check instead of a memory."
linkedin_lesson: "Numbers stay true when the page reads them from the run, and a pre-commit comparison fails when the two disagree."
hashtags: ["#AIEvals", "#Auditability", "#RegulatedAI", "#PublicSectorAI", "#Engineering"]
---

The lecture deck for the December 21 session carries the line "417 tests pass". This morning the same command printed 526 passing checks.

No code decided which number was wrong. Nothing compared the figure on the page with the output of the run, so the drift had no way to fail.

This note records what happened when we ran the thirty claim-integrity checks in `kofiu-harness`, what they actually read, and the three leaks they leave open.

## Numbers age on pages, not in code

Code moves daily. Adding a check raises the total, deleting a rule lowers the variant count. The numbers people read live somewhere else.

- `417 tests` on a lecture slide
- `417/417` on the portal's first screen
- `417 regression checks` in the README and the extension guide
- `417` in the first comment block of the checker script itself

None of those four is code. A code change cannot break them, because the thing that should break sits outside the build.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: on the left, 526 regression checks compare yesterday's code with today's code. On the right, 30 claim checks compare a number written on a page with today's output. Between them, a dashed box holds the totals, timings and in-line figures that neither side reads.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Two suites compare two different pairs</text>

  <rect x="26" y="58" width="250" height="64" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="42" y="84" font-size="12" font-weight="700" fill="#1e293b">Regression · 526 checks</text>
  <text x="42" y="106" font-size="11" fill="#475569">Does yesterday's behaviour hold?</text>

  <rect x="26" y="140" width="118" height="52" rx="8" fill="#eef6ff" stroke="#93c5fd"/>
  <text x="85" y="164" font-size="11" fill="#1e3a8a" text-anchor="middle">Code from</text>
  <text x="85" y="181" font-size="11" fill="#1e3a8a" text-anchor="middle">yesterday</text>

  <rect x="158" y="140" width="118" height="52" rx="8" fill="#eef6ff" stroke="#93c5fd"/>
  <text x="217" y="164" font-size="11" fill="#1e3a8a" text-anchor="middle">Code from</text>
  <text x="217" y="181" font-size="11" fill="#1e3a8a" text-anchor="middle">today</text>

  <line x1="146" y1="166" x2="156" y2="166" stroke="#1d4ed8" stroke-width="2"/>
  <text x="85" y="212" font-size="10" fill="#475569">Same? Pass if yes</text>

  <rect x="624" y="58" width="250" height="64" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="640" y="84" font-size="12" font-weight="700" fill="#1e293b">Claim checks · 30</text>
  <text x="640" y="106" font-size="11" fill="#475569">Is the written figure still true?</text>

  <rect x="624" y="140" width="118" height="52" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="683" y="164" font-size="11" fill="#9a3412" text-anchor="middle">Figure on</text>
  <text x="683" y="181" font-size="11" fill="#9a3412" text-anchor="middle">the page: 417</text>

  <rect x="756" y="140" width="118" height="52" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="815" y="164" font-size="11" fill="#9a3412" text-anchor="middle">Output from</text>
  <text x="815" y="181" font-size="11" fill="#9a3412" text-anchor="middle">today: 526</text>

  <line x1="744" y1="166" x2="754" y2="166" stroke="#c2410c" stroke-width="2"/>
  <text x="683" y="212" font-size="10" fill="#475569">Same? None of the 30 reads 526</text>

  <rect x="300" y="244" width="300" height="120" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-dasharray="6 4"/>
  <text x="450" y="272" font-size="12" font-weight="700" fill="#7f1d1d" text-anchor="middle">Empty in both directions</text>
  <text x="450" y="298" font-size="11" fill="#7f1d1d" text-anchor="middle">Total: 417 to 526</text>
  <text x="450" y="320" font-size="11" fill="#7f1d1d" text-anchor="middle">Speed: 2.6s to 5.1s</text>
  <text x="450" y="342" font-size="11" fill="#7f1d1d" text-anchor="middle">In-line figures (52 to 23 alerts)</text>

  <line x1="276" y1="150" x2="300" y2="290" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="624" y1="150" x2="600" y2="290" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
</svg>
<figcaption>Regression compares code with code; claim checks compare a page with output. The totals, timings and in-line figures sit outside both comparisons.</figcaption>
</figure>

## Regression and claim checks answer different questions

Both suites live in one repository, and their names invite confusion. Laid side by side, the difference is clear.

| | Regression `run_all_tests.py` | Claim check `verify_brief_integrity.py` |
|---|---|---|
| Question | Does yesterday's behaviour hold? | Is the written figure still true? |
| Compares | Yesterday's output with today's | A sentence on a page with today's output |
| Today | 526 checks passed | 30 checks passed |
| A failure points at | Code we just changed | A sentence written last month |
| Adding a check | Raises the total | Requires rewording the promise |

The last row hides the trap. A regression suite grows its total whenever someone adds coverage. A claim check compares meaning, so adding coverage leaves the promised total untouched.

## What thirty checks actually read

`verify_brief_integrity.py` verifies the five blocks the lecture promises. This morning all thirty checks passed.

<figure>
<img src="../../assets/2026-12-17/brief-integrity.png" alt="Terminal capture: output of verify_brief_integrity.py in kofiu-harness, listing 16 rule variants, 7 statutes, 63 articles, an agency preset running 52 records to 23 alerts, 8 masked rows mapped to 5 pseudonyms, and a final line reading 30 passed with 0 failed." width="820" height="1029" loading="lazy" decoding="async">
<figcaption>Actual output from the morning of 17 December 2026. The tool prints in Korean; the closing line reads 30 passed, 0 failed, 30 checks total.</figcaption>
</figure>

The measured values:

- 13 numbered rules (R1 to R13), 16 variants, 32 thresholds, a cash-transaction threshold of 10,000,000 won
- Every rule carries a cited provision and a matching procedure — zero missing
- 7 statutes, 63 articles (45 in the acts, 18 in decrees and regulations), 13 verbatim quotations, 17 quick-lookup keys
- Three agency presets: the financial intelligence unit maps 52 records to 23 alerts at risk 100, customs maps 9 to 3 at 24, the fair trade commission maps 10 to 3 at 28
- Every alert links to a cited provision — 23/23, 3/3 and 3/3
- Masking over 8 records (3 names, 5 accounts) produces 5 pseudonyms, zero residual text and one working reverse lookup
- Browser assets match the portal by MD5, launchers exist for Windows and macOS, and the Windows console is pinned to UTF-8

The weakness is in the pass threshold, printed openly in the output.

```text
✓ Law and decree articles: at least 60 (page states 63 articles) — 45 acts + 18 decrees = 63 articles
```

The check reads "at least 60". If the knowledge base drops from 63 articles to 61, the check stays green. The page promises 63; the check guards 60. Two articles can vanish without a single test noticing.

## Where 417 came from

At 09:30 this morning the live portal at `kofiu.archives.ai.kr/harness/` returned HTTP 200 and displayed `417/417` twice. In the repository the figure appears in four places.

- `417/417` in `portal/index.html`, at lines 547 and 572
- `portal/lecture_deck.html`, line 2885 — 417 tests, line 2907 — 417 checks
- `portal/docs-EXTENDING_FOR_YOUR_AGENCY.html`, line 474 — the itemized breakdown
- `scripts/verify_brief_integrity.py`, lines 5 and 7 — the checker's own header

Add the breakdown on line 474 and you get 46 + 41 + 37 + 20 + 121 + 46 + 36 = 347. Today's output totals 526. Three different totals describe the same system.

None of them is a lie. The page recorded a total at some earlier point and the code kept growing. In between, nobody recounted.

The shape of the growth explains the gap. The page lists seven blocks. Today's run reports eleven: 46, 41, 37, 28, 121, 46, 51, 47, 17, 14 and 78 checks, in that order. Six of those totals have no matching item on the page, and two page items (20 and 36) appear nowhere in today's output under the same description. Nothing on either side records the mapping, so a reader comparing 417 with 526 cannot tell which block moved.

That matters more in a public-sector setting than in a personal project. A figure on a slide becomes a promise to a room of practitioners, and some of them will install the tool and run the command themselves. When their total differs from the slide, the slide loses authority for every other number in the deck, including the ones that are still exact.

<figure>
<img src="../../assets/2026-12-17/run-all-tests.png" alt="Terminal capture: the final twelve lines of run_all_tests.py. A benchmark of 50,000 synthetic transactions finished in 5.14 seconds at 9,719 rows per second, and the last line sums eleven sections to 526 passing checks." width="820" height="301" loading="lazy" decoding="async">
<figcaption>The tail of a run from the same morning: a total of 526, alongside 5.14 seconds for 50,000 rows.</figcaption>
</figure>

## Three leaks

The first leak is the total. Nothing compares the number on the page with the number the run prints.

The second leak is timing. The slide states 2.6 seconds for 50,000 synthetic transactions and 0.31 seconds for 52 records across six agencies. On this machine today, 50,000 rows took 5.14 seconds (9,719 rows per second) and, on a second run, 5.17 seconds (9,663 rows per second).

Without matching measurement conditions we cannot call 2.6 seconds wrong. What is certain: no check reads that number.

The third leak is the figure inside a sentence. "52 records to 23 alerts" is measured. "0.31 seconds" is not. One sentence holds a guarded number and an unguarded one.

A fourth leak hides in version strings. The extension guide names kofiu-harness v1.5 in one paragraph and v1.2.0 in its footer, on the same page. Neither refers to the commit that produced today's output, so a reader cannot place either figure on a timeline.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram: a five-step loop where a run produces a total, the total is written to one claims file, the build injects it into pages, a pre-commit comparison fails on mismatch, and the page displays the injected number. Below it, a terminal block shows measured 526 against claimed 417 and a MISMATCH result.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Generate the figure from the run, then compare</text>

  <rect x="26" y="66" width="150" height="76" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="101" y="92" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">1. Run checks</text>
  <text x="101" y="112" font-size="10" fill="#475569" text-anchor="middle">run_all_tests.py</text>
  <text x="101" y="130" font-size="10" fill="#475569" text-anchor="middle">total 526</text>

  <rect x="206" y="66" width="150" height="76" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="281" y="92" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">2. One source</text>
  <text x="281" y="112" font-size="10" fill="#475569" text-anchor="middle">claims.json</text>
  <text x="281" y="130" font-size="10" fill="#475569" text-anchor="middle">tests: 526</text>

  <rect x="386" y="66" width="150" height="76" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="461" y="92" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">3. Inject</text>
  <text x="461" y="112" font-size="10" fill="#475569" text-anchor="middle">the build writes it</text>
  <text x="461" y="130" font-size="10" fill="#475569" text-anchor="middle">nobody types it</text>

  <rect x="566" y="66" width="150" height="76" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="641" y="92" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">4. Compare</text>
  <text x="641" y="112" font-size="10" fill="#475569" text-anchor="middle">claimed vs measured</text>
  <text x="641" y="130" font-size="10" fill="#475569" text-anchor="middle">mismatch exits 1</text>

  <line x1="176" y1="104" x2="204" y2="104" stroke="#475569" stroke-width="2"/>
  <polygon points="197,100 206,104 197,108" fill="#475569"/>
  <line x1="356" y1="104" x2="384" y2="104" stroke="#475569" stroke-width="2"/>
  <polygon points="377,100 386,104 377,108" fill="#475569"/>
  <line x1="536" y1="104" x2="564" y2="104" stroke="#475569" stroke-width="2"/>
  <polygon points="557,100 566,104 557,108" fill="#475569"/>

  <rect x="716" y="66" width="158" height="76" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="795" y="92" font-size="11" font-weight="700" fill="#14532d" text-anchor="middle">5. Pages</text>
  <text x="795" y="112" font-size="10" fill="#14532d" text-anchor="middle">526 checks</text>
  <text x="795" y="130" font-size="10" fill="#14532d" text-anchor="middle">deck, portal, README</text>
  <line x1="716" y1="104" x2="708" y2="104" stroke="#475569" stroke-width="2"/>
  <polygon points="716,100 707,104 716,108" fill="#475569"/>

  <rect x="26" y="176" width="848" height="88" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="202" font-size="11" fill="#c9d5e1">$ python3 claims_check.py run-all-tests.txt portal/index.html</text>
  <text x="44" y="224" font-size="11" fill="#c9d5e1">measured  526   (total from run_all_tests output)</text>
  <text x="44" y="246" font-size="11" fill="#ff7b72">MISMATCH — fix the page, or generate the promise from code</text>

  <rect x="26" y="286" width="848" height="52" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="44" y="308" font-size="11" fill="#9a3412">Editing 417 by hand ages the same way. Keep one place that produces the number and let pages read it.</text>
  <text x="44" y="328" font-size="11" fill="#9a3412">The wiring in this post stops at a proposal; it is not committed to the repository yet.</text>
</svg>
<figcaption>Generate the figure from the run and compare before committing. The 20-line script reported MISMATCH on its first run.</figcaption>
</figure>

## Twenty lines that compare

A comparison script small enough to print in a post reads the total from the run and the headline `N/N` figure from the page.

<!--code:scripts/claims_check.py-->
```python
import re, sys

run = open(sys.argv[1], encoding="utf-8").read()
page = open(sys.argv[2], encoding="utf-8").read()

measured = int(re.search(r"=\s*([\d,]+)\s*", run).group(1).replace(",", ""))
pairs = {int(n.replace(",", "")) for n in re.findall(r"(\d[\d,]*)\s*/\s*\1", page)}
claimed = max(pairs)          # the page's headline test count

print(f"measured {measured} / claimed {claimed}")
sys.exit(0 if claimed == measured else 1)
```

The repository version narrows candidate pairs by the words around them, so a risk score of `100/100` never enters the comparison. That filter is dropped here to keep the listing free of one language's keywords; the comparison itself is unchanged.

The first run printed `measured 526`, `claimed 417` and exit code 1. A sentence written three weeks ago failed a check for the first time.

The script does not repair the page. It points at what to repair. Replacing 417 with 526 would require editing the deck and syncing a standalone copy, so this post leaves that work where it belongs.

## Thresholds should match promises

A threshold like "at least 60" makes a check loose. If the promise is 63, the threshold belongs at 63, because losing a single article should turn the check red.

Teams loosen the threshold for a practical reason: adding an article would otherwise force an edit. Reading both numbers from a claims file removes that friction.

- The check reads its threshold from `claims.json`
- The page reads its figure from the same file
- A change to one without the other fails the pre-commit comparison

## Verified today, and not

Every value below comes from output produced today.

- Claim checks: 30 passed, 0 failed. Regression checks: 526 passed.
- 50,000 rows in 5.14 seconds and 5.17 seconds across two runs, 9,663 to 9,719 rows per second.
- The live portal still shows `417/417`; the figure appears in four places in the repository.
- The page breakdown sums to 347, the run prints 526, the page states 417.

Three values could not be established.

- Which build the 417 belonged to — no stored output from that period.
- The conditions behind 2.6 seconds and 0.31 seconds — no record of machine, dataset or version.
- Other agency deployments — only the repository copy was checked here.

Guarding a number is a different job from extending a test suite. A suite guards code; a promise guards a sentence. The sentence holds only when something compares it with today's output.

---

- kofiu-harness — https://github.com/changgi/kofiu-harness
- Live portal — https://kofiu.archives.ai.kr/harness/
- Earlier note on masking precision and recall — https://changgi.archives.ai.kr/blog/en/posts/pii-eval-precision-recall.html
