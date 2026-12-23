---
title: "After removing 12 false positives, how do we cut a 5,000-file scan from 64s to 14s?"
slug: nextsast-scan-speedup
lang: en
date: 2026-12-23
category: architecture
summary: "After the NextSAST tournament patch (ecf5761) cut false positives from 12 to 0, a measured check showed no speed regression. cProfile then found per-line _is_comment calls and repeated regex compilation. Comment and regex caches plus --workers file sharding took a 5,000-file scan from 64.02 s to 49.43 s (single worker) and 14.15 s (4 workers, 3.49x), with the same SHA-256 finding digest and a green CI run."
dek: "Accuracy fixes are said to cost speed. I measured whether that cost existed, then used cProfile to find where the time actually went. Four caches and one worker flag made the 5,000-file scan 4.5 times faster, and the finding digest matched."
tags: ["NextSAST", "Static Analysis", "Performance", "cProfile", "Multiprocessing"]
og: /blog/og/nextsast-speedup-en.png
pair: /blog/posts/nextsast-scan-speedup.html
brief:
  question: "Did cutting false positives from 12 to 0 slow the scanner down, and what has to change to run 5,000 files in 14 seconds?"
  answer: "The golden cost was +0.96 ms (+3.35%), inside noise. Caching _is_comment and regex compilation plus --workers 4 took 5,000 files from 64.02 s to 49.43 s single and 14.15 s with 4 workers (3.49x); digest identical."
  audience:
    - "Engineers timing their own static analysis or security scanner"
    - "Developers profiling a rule-based scanner with cProfile"
    - "Teams proving parallel runs return identical findings"
  layers:
    - "L1 — false-positive patch cost"
    - "L2 — cProfile bottleneck"
    - "L3 — caches and 4-worker sharding"
    - "L4 — digest proves identity"
hook: "A scanner that removes 12 false positives and gets faster sounds too good. We measured the cost first: +0.96 ms, inside noise. Then cProfile found the real bottleneck."
linkedin_problem: "When a false-positive patch lands, teams usually argue about accuracy and skip the speed check. We timed both: the patch cost +3.35% on the golden corpus and −2.31% on a self-scan, a ±3.4% noise band. Then we profiled what was actually slow."
linkedin_points:
  - "cProfile on 500 files showed L1 calling _is_comment for every line of every pattern and re-compiling regexes; Ultra ran finditer over the whole file per rule pattern. 171 active L1 rules, and non_code_lines was computed twice per file."
  - "After caching comment sets and compiled patterns, the golden corpus went 29.94 → 14.53 ms (−51.5%), the 213-file self-scan 15.65 → 13.76 s (−12.1%), and 5,000 files 64.02 → 49.43 s (−22.8%) with peak RSS 44.9 → 25.4 MB."
  - "--workers 4 file sharding brought 5,000 files to 14.15 s (3.49x, 353 files/s). All three corpus sizes kept the same finding digest SHA-256 before and after, single vs 4 workers; pytest 1,579 passed; CI success on run 51252253535."
linkedin_lesson: "Measure the accuracy patch's speed cost before optimizing. Cache repeated calls, shard by file, and pin finding identity with a digest so a speed-up cannot hide a detection change."
hashtags: ["#StaticAnalysis", "#Performance", "#cProfile", "#Multiprocessing", "#NextSAST"]
---

On the morning of December 23 I shipped a patch to NextSAST that cut false positives from 12 to 0 (`ecf5761`). It carried the CRYPTO-BS-005 context filter that won the tournament. With accuracy changed, the next question was speed. I measured whether the same scan had slowed down, using 120 golden samples and 7 self-scan repetitions.

The golden corpus median came out at 29.45 ms and the 213-file self-scan at 16.15 s. Against the pre-patch numbers that is +0.96 ms and −0.38 s. No regression. The profiler pointed somewhere else: code that called `_is_comment` again for every line and re-ran `re.compile` for every rule and pattern.

That afternoon I fixed that path. A 5,000-file scan went from 64.02 s to 49.43 s, and 14.15 s with `--workers 4`. The findings did not change by a single item. The SHA-256 digest is the same as before the patch.

## Removing 12 false positives cost 0.96 ms

First I checked whether the accuracy patch itself added a cost. The golden corpus has 26 items (TP 14, FP 12). I ran 40 rounds times 5 repeats, three independent runs, for 120 samples. The 213-file self-scan ran 7 times each.

| Metric | Before `cfbf8cd` | After `ecf5761` | Change |
|---|---:|---:|---:|
| Golden TP / FP | 14/14 · 12/12 | 14/14 · **0/12** | FP −12 |
| Golden scan ms median (n=120) | 28.492 | 29.447 | +0.955 ms (+3.35%) |
| Golden scan ms p95 | 30.642 | 32.066 | +1.424 ms (+4.65%) |
| Self-scan 213 files s median (n=7) | 16.536 | 16.154 | −0.382 s (−2.31%) |
| Self-scan wall s median | 16.606 | 16.214 | −0.392 s (−2.36%) |
| Self-scan files/s median | 12.88 | 13.19 | +2.4% |
| Self-scan peak RSS median | 38.5 MB | 38.4 MB | −0.1 MB |
| 5,000-file scan s (single-run comparison) | 69.96 | 64.02 | −5.6% |

The golden corpus moved +3.35% while the self-scan moved −2.31%. The signs disagree and the size stays inside ±3.4%. On the same container with no concurrent load, a new session alone moves numbers by about that much. I recorded the cost of removing 12 false positives as a noise-band figure.

The 5,000-file side agrees. Before the patch `cfbf8cd` took 69.96 s (71.47 files/s); the first post-patch run took 66.04 s (75.71 files/s) with the same 1,777 findings and severity split. No regression showed up at that scale either. For reference, the baseline I use now (`ecf5761`) is 64.018 s at 5,000 files, the median of three runs.

<figure>
<img src="/blog/assets/2026-12-23/perf-ledger-en-1223.png" alt="Terminal output: NextSAST speed runs re-tallied from raw JSON on December 23. Stage 1, the false-positive patch from cfbf8cd to ecf5761: golden FP 12/12 to 0/12 with TP 14/14 kept, golden median 28.492 to 29.447 ms (+3.35%), self-scan 213 files 16.536 to 16.154 s (−2.31%). Stage 2, the cProfile bottleneck on 500 files: _is_comment tottime 2.0496 s, analyze 1.8301 s, scan_text 2.5269 s. Stage 3, the speed-up patch from ecf5761 to 8bbfb92: golden 29.942 to 14.531 ms (−51.47%), p95 31.840 to 15.653 ms, self-scan 15.649 to 13.760 s (−12.07%), throughput 13.61 to 15.48 files/s, findings 0." width="820" height="303" loading="lazy" decoding="async">
<figcaption>Figure 1. The three stages re-tallied from the raw JSON today. The false-positive patch cost stayed inside noise; the speed moved only after the speed-up patch.</figcaption>
</figure>

## cProfile pointed at call counts, not at the rules

With no cost to explain, the next question is what was already slow. I profiled the 500-file synthetic corpus (0.856 MB) with cProfile. The profiler inflates the call-heavy L1 path by about 3.1x (2.86 to 8.98 s) and Ultra by about 1.36x (3.13 to 4.25 s). I used it only to rank hotspots and took actual time from an unprofiled split: L1 2.858 s, Ultra 3.132 s, total 6.023 s.

| Rank | Function (tottime) | s |
|---:|---|---:|
| 1 | `ultra_rules_engine.py:1382 scan_text` | 2.5269 |
| 2 | `hybrid_runner.py:171 _is_comment` | 2.0496 |
| 3 | `hybrid_runner.py:196 analyze` | 1.8301 |
| 4 | `re.Pattern.search` (C) | 1.6670 |
| 5 | `str.startswith` (C) | 1.0979 |

Cumulative time ranks `scan_files` 8.9748 s, `analyze` 8.5617 s, `scan_file` 4.2490 s, `scan_text` 3.8705 s, and `_is_comment` 3.8025 s. Behind them came `suppression.non_code_lines` 0.8752 s, `_python_docstring_lines` 0.7788 s, `re._compile` 0.5939 s, and `re.finditer` 0.5435 s.

The shape of the hotspot is a rule-times-pattern-times-file product. There are 171 active L1 rules. L1 Python has 99 rules with 214 patterns, JavaScript 99 with 194. Ultra has Python 109 rules with 475 patterns, JavaScript 94 with 425, JSON 5 with 19.

L1 ran `line.search` over every line of every file for every pattern, and called `_is_comment` (strip plus startswith) again for each line. Ultra ran `re.finditer` over the full text for each rule pattern. The global `re` cache holds 512 entries, and the combined L1 and Ultra pattern count is larger than that, so a compile could miss the cache and run again. `non_code_lines`, which includes Python docstring parsing, was computed separately by L1 and Ultra for every file.

The unprofiled wall time also scales exactly with file count. At 500 files it is 6.023 s, or 12.8 ms per file, split 47.5% L1 (2.858 s) and 52.0% Ultra (3.132 s).

<figure>
<svg viewBox="0 0 900 380" role="img" aria-label="Diagram: three stages from the false-positive patch to the speed-up patch. Stage 1 moves cfbf8cd to ecf5761, golden FP 12/12 to 0/12, golden 28.49 to 29.45 ms and self-scan 16.54 to 16.15 s, inside noise. Stage 2 uses cProfile on 500 files to find _is_comment 2.05 s, scan_text 2.53 s, repeated re.compile and double non_code work. Stage 3 ships ed7fb2f and 8bbfb92 with caches and worker sharding: golden 14.53 ms (−51.5%), self-scan 13.76 s (−12.1%), 5,000 files 49.43 s single and 14.15 s with 4 workers (3.49x).">
  <rect x="0" y="0" width="900" height="380" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">The day 12 false positives went away — how much faster did the same scan get? (NextSAST, 2026-12-23)</text>

  <rect x="26" y="58" width="196" height="132" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="82" font-size="11" font-weight="700" fill="#334155">Stage 1 · FP patch cfbf8cd → ecf5761</text>
  <text x="40" y="112" font-size="19" font-weight="700" fill="#334155">FP 12/12 → 0/12</text>
  <text x="40" y="138" font-size="10.5" fill="#475569">TP 14/14 kept</text>
  <text x="40" y="158" font-size="10.5" fill="#475569">golden 28.49 → 29.45 ms (+3.35%)</text>
  <text x="40" y="176" font-size="10.5" fill="#475569">self-scan 16.54 → 16.15 s (−2.31%)</text>

  <text x="230" y="130" font-size="16" fill="#94a3b8">›</text>

  <rect x="252" y="58" width="196" height="132" rx="8" fill="#fff7ed" stroke="#fb923c"/>
  <text x="266" y="82" font-size="11" font-weight="700" fill="#9a3412">Stage 2 · cProfile hotspot (500 files)</text>
  <text x="266" y="112" font-size="19" font-weight="700" fill="#9a3412">call counts were the cost</text>
  <text x="266" y="138" font-size="10.5" fill="#9a3412">_is_comment tottime 2.05 s</text>
  <text x="266" y="158" font-size="10.5" fill="#9a3412">scan_text tottime 2.53 s</text>
  <text x="266" y="176" font-size="10.5" fill="#9a3412">re.compile repeats · non_code twice</text>

  <text x="456" y="130" font-size="16" fill="#94a3b8">›</text>

  <rect x="478" y="58" width="396" height="132" rx="8" fill="#ecfdf5" stroke="#34d399"/>
  <text x="492" y="82" font-size="11" font-weight="700" fill="#065f46">Stage 3 · speed-up ed7fb2f → 8bbfb92</text>
  <text x="492" y="112" font-size="19" font-weight="700" fill="#065f46">4 caches + --workers file sharding</text>
  <text x="492" y="138" font-size="10.5" fill="#065f46">golden 29.94 → 14.53 ms (−51.5%) · self-scan 15.65 → 13.76 s (−12.1%)</text>
  <text x="492" y="158" font-size="10.5" fill="#065f46">5,000 files 64.02 → 49.43 s (single, −22.8%) · RSS 44.9 → 25.4 MB</text>
  <text x="492" y="176" font-size="10.5" fill="#065f46">same 5,000 files --workers 4 → 14.15 s (3.49x) · SHA-256 digest identical</text>

  <rect x="26" y="210" width="848" height="146" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="44" y="238" font-size="12.5" font-weight="700" fill="#0f172a">Rule × pattern × file product (171 active L1 rules)</text>
  <text x="44" y="266" font-size="12" fill="#334155">· L1 Python: 99 rules, 214 patterns — line.search on every line per pattern, _is_comment called per line</text>
  <text x="44" y="290" font-size="12" fill="#334155">· L1 JavaScript: 99 rules, 194 patterns — same shape</text>
  <text x="44" y="314" font-size="12" fill="#334155">· Ultra Python: 109 rules, 475 patterns — re.finditer over full text per pattern (JS 94/425 · JSON 5/19)</text>
  <text x="44" y="340" font-size="10.5" fill="#64748b">Source: perf_benchmark.json · perf_benchmark_after_opt.json · deliverables/nextsast-tournament-20261223</text>
</svg>
<figcaption>Figure 2. The false-positive patch cost ended inside noise; the gain came from cutting the call counts cProfile found.</figcaption>
</figure>

## Four caches and one worker flag were enough

The speed-up patch has two halves. L1 and Ultra stopped repeating per-file work by caching it, and `main.py scan` gained a file-level multiprocessing option `--workers N`. Six files and one test file changed.

| File | Change |
|---|---|
| `scanner/hybrid_runner.py` | `_PATTERN_CACHE` and `_compiled_pattern()` compile L1 rule patterns once per module. Comment-line set computed once per file. `scan_core(filepaths, workers=…)` unifies the scan core path |
| `rules/suppression.py` | `comment_profile(language)` returns the comment style and Python docstring flag as a profile |
| `rules/world_class/ultra_rules_engine.py` | per-engine `self._pat_cache`. `scan_text` and `scan_file` accept `non_code` as an argument |
| `main.py` | `scan --workers N` (default 1). Calls `scan_core`, falls back to L1 on failure as before |
| `tournament/selfscan.py` | self-scan gate also uses `scan_core(files, workers=1)` |
| `tests/test_perf_cache_workers.py` | 16 new tests — cache reuse, `None` cache for non-regex, comment precompute equivalence, 1/4-worker and L2 consistency, `non_code` sharing conditions, CLI `--workers` parser |

The equivalence conditions are pinned in code. The set of lines L1 skips is the old `non_code | {_is_comment(line)}` computed once per file with the same function and the same meaning. The regex cache is fixed at `(pattern, re.IGNORECASE | re.MULTILINE)`, which matches the old `re.compile(pat, flags)`. Patterns that fail to compile are cached as `None` and skipped as before.

Sharing Ultra's `non_code` has conditions. Ultra reuses L1's set only when the content Ultra read (`errors="ignore"`) equals L1's (`errors="replace"`) and the two languages' `comment_profile` values match. For `.yml`, L1 maps to `iac` (no comments) and Ultra to `yaml` (# comments), so each engine computes its own set.

Here are the results. The baseline is `ecf5761`; the patched tree is `8bbfb92`.

| Metric | Previous `ecf5761` | Patched `8bbfb92` | Change |
|---|---:|---:|---:|
| Golden TP / FP | 14/14 · 0/12 | 14/14 · 0/12 | kept |
| Golden ms median (n=120) | 29.942 | **14.531** | **−51.47%** |
| Golden ms p95 | 31.840 | 15.653 | −50.84% |
| Self-scan 213 files s median (n=7) | 15.649 | **13.760** | **−12.07%** |
| Self-scan throughput files/s | 13.61 | 15.48 | +13.74% |
| Self-scan peak RSS | 37.8 MB | 37.3 MB | −0.5 MB |
| 500-file s median | 6.023 (baseline doc) | **4.453** | **−26.07%** |
| 2,000-file s median | 25.201 (baseline doc) | **17.800** | **−29.37%** |
| 5,000-file s median | 64.018 (baseline doc) | **49.430** | **−22.79%** |
| 5,000-file peak RSS | 44.9 MB | **25.4 MB** | −19.5 MB |
| 5,000-file findings | 1,777 | 1,777 | same |

The −51.5% on the golden corpus looks much larger than the rest for a reason. That benchmark repeats Ultra `scan_text` over 26 items for 200 passes, so the pattern compile cache shows its full effect there. The file-count scan lands in the −12 to −29% range.

The peak RSS at 5,000 files also fell from 44.9 MB to 25.4 MB in the same patch. The old `HybridRunner.scan_files` kept a map of file contents for all 5,000 files even with L2 off. The new `scan_core` does not hold contents when L2 is not enabled.

## Four workers gave 3.49x, not 4x

Before adding `--workers`, I tested how much file sharding could buy with an external driver. The corpus had 2,000 files on 4 vCPUs; the driver split the file list across P forked processes that ran the same core path.

| Setup | Scan s | files/s | vs pool 1 | Parallel efficiency |
|---|---:|---:|---:|---:|
| Sequential (same process, cold) | 28.08 | 71.22 | — | — |
| pool 1 worker (warm baseline) | 24.341 | 82.17 | 1.00x | 100% |
| pool 2 workers | 12.429 | 160.91 | **1.96x** | 98% |
| pool 4 workers | 8.827 | 226.57 | **2.76x** | 69% |

Two workers scaled almost linearly (1.96x); four workers reached 2.76x. Sharing 4 vCPUs pushed the summed worker CPU time to 30.9 s against 24.3 s for one worker. The findings matched the single process exactly (588 L1 + 407 Ultra, 712 after dedupe). That is why the file-level multiprocessing option went into the scanner itself.

The implementation lives in `scan_core(filepaths, workers=…)`. With `workers>1`, it shards the file list with `files[i::w]`, sends the chunks to a fork process pool, and reassembles per-file results in the original order through the index `i = k + j*w`. The final L1 sort and dedupe run through the same `_l1_sort_dedupe` as the single worker. L2 is cross-file tracing, so it runs in the parent in file order.

The measured numbers after shipping it are below. Each setup ran 3 independent processes; the table shows medians.

| Files | Single s | `--workers 4` s | Speed-up | 4-worker files/s | Single peak RSS | 4-worker sum RSS |
|---:|---:|---:|---:|---:|---:|---:|
| 500 | 4.453 | **1.318** | **3.38x** | 379.31 | 22.3 MB | 97.9 MB (parent 23.9 + worker 18.9) |
| 2,000 | 17.800 | **4.746** | **3.75x** | 421.38 | 23.4 MB | 102.6 MB (parent 25.4 + worker 19.6) |
| 5,000 | 49.430 | **14.152** | **3.49x** | 353.31 | 25.4 MB | 110.5 MB (parent 28.6 + worker 21.0) |

Parallel efficiency on 4 vCPUs is 85 to 94%. The speed-up stays below 4.0x because the container has 4 cores. The previous single-worker files/s was 83.01, 79.36, and 78.10, so the single worker alone already improved and the three extra workers sit on top of that.

The two RSS columns use different instruments. Single-worker RSS is the process `ru_maxrss`; 4-worker RSS sums the parent and children sampled every 20 ms. The larger 4-worker number reflects that method, and memory still rises with worker count.

<figure>
<img src="/blog/assets/2026-12-23/perf-workers-en-1223.png" alt="Terminal output: NextSAST synthetic corpus rerun on December 23. 500 files: previous 6.023 s, single 4.453 s (−26.07%), 4 workers 1.318 s (3.38x, 379.31 files/s). 2,000 files: 25.201 s, single 17.800 s (−29.37%), 4 workers 4.746 s (3.75x, 421.38 files/s). 5,000 files: 64.018 s, single 49.430 s (−22.79%), 4 workers 14.152 s (3.49x, 353.31 files/s). Finding digest SHA-256: corpus_500 a1c6de9b…653db0 181 findings, corpus_2000 3619d047…542b72 712 findings, corpus_5000 a348b95b…5d4549 1777 findings, all identical. Gates: pytest 1,579 passed, 2 skipped, 16 new, 165.5 s; gate_selftest 4/0; doc_sync 0; self-scan 0 findings; golden TP 14/14 FP 0/12; GitHub Actions CI success on run 51252253535." width="820" height="429" loading="lazy" decoding="async">
<figcaption>Figure 3. The synthetic corpus table and digest check, recomputed from the per-run raw JSON files, with the gate results.</figcaption>
</figure>

## Identical findings, proven with digests

A faster scanner that reports different findings is unusable. So for each of the three corpus sizes I normalized the findings from before the patch, the single worker, and `--workers 4` to `(relative path, line, rule ID, severity)`, sorted them, and hashed the full list with SHA-256.

| Corpus | Digest SHA-256 | Findings | Before = single = 4 workers |
|---|---|---:|---|
| corpus_500 | `a1c6de9b…653db0` | 181 | same |
| corpus_2000 | `3619d047…542b72` | 712 | same |
| corpus_5000 | `a348b95b…5d4549` | 1,777 | same |

I also compared the order, not only the count. On corpus_500 the dict list from the legacy sequential path (`HybridRunner.scan_files` plus the Ultra `scan_file` loop), `scan_core(workers=1)`, and `scan_core(workers=4)` matched in order and content, and the comparison returned `True`. The 16 new unit tests pin the same equivalence and the `non_code` sharing conditions on a mixed corpus (py, js, ts, json, yml; 20 files). With L2 enabled, 1 worker and 3 workers also return the same result.

The full test suite and gates passed. `pytest` reported 1,579 passed and 2 skipped, 16 more than the previous 1,563, and the run took 165.5 s against 187.6 s before. `gate_selftest` passed 4 with 0 failures, `verify_doc_sync --gate` showed 0 mismatches. Golden TP 14/14 and FP 0/12 held, the 213-file self-scan stayed at 0 findings, and GitHub Actions `NextSAST CI` (run `51252253535`) returned success.

One CI failure is worth recording. The first CI on `ed7fb2f` failed its self-scan unit test: a source string in `scripts/doc_sync_facts.json` (`2 skipped … NextSAST`) matched the `CI-AI-SAST-BYPASS` pattern `skip.*sast`. `8bbfb92` rewrote that wording, restored the 0-finding self-scan, and reran CI. No code changed.

<figure>
<svg viewBox="0 0 900 320" role="img" aria-label="Diagram: the --workers file sharding pipeline. A file list is sharded four ways with files[i::4]; a fork pool of four workers runs L1 and Ultra on each chunk; results are reassembled in original file order by index i = k + j*w; the same L1 sort and dedupe as the single worker runs; the finding digest SHA-256 matches the pre-patch digest. L2 is cross-file tracing and runs in the parent in file order.">
  <rect x="0" y="0" width="900" height="320" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">--workers 4 file sharding — the path that keeps results identical, order included</text>

  <rect x="26" y="66" width="146" height="98" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="90" font-size="11" font-weight="700" fill="#334155">File list</text>
  <text x="40" y="116" font-size="12" fill="#0f172a">files[0 … N−1]</text>
  <text x="40" y="138" font-size="10" fill="#475569">scan_core(files, workers=4)</text>

  <text x="176" y="118" font-size="16" fill="#94a3b8">›</text>

  <rect x="198" y="66" width="146" height="98" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="212" y="90" font-size="11" font-weight="700" fill="#334155">Shard files[i::4]</text>
  <text x="212" y="114" font-size="10.5" fill="#334155">worker 0 · i % 4 = 0</text>
  <text x="212" y="132" font-size="10.5" fill="#334155">worker 1 · i % 4 = 1</text>
  <text x="212" y="150" font-size="10.5" fill="#334155">workers 2 and 3 likewise</text>

  <text x="348" y="118" font-size="16" fill="#94a3b8">›</text>

  <rect x="370" y="66" width="150" height="98" rx="8" fill="#eff6ff" stroke="#60a5fa"/>
  <text x="384" y="90" font-size="11" font-weight="700" fill="#1e3a8a">Fork pool</text>
  <text x="384" y="114" font-size="10.5" fill="#1e3a8a">each worker L1 → Ultra</text>
  <text x="384" y="132" font-size="10.5" fill="#1e3a8a">per-file results</text>
  <text x="384" y="150" font-size="10.5" fill="#1e3a8a">same findings</text>

  <text x="524" y="118" font-size="16" fill="#94a3b8">›</text>

  <rect x="546" y="66" width="152" height="98" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="560" y="90" font-size="11" font-weight="700" fill="#334155">Order restore</text>
  <text x="560" y="114" font-size="11" fill="#0f172a">i = k + j·w</text>
  <text x="560" y="134" font-size="10.5" fill="#475569">reassemble by file order</text>
  <text x="560" y="152" font-size="10.5" fill="#475569">L1 sort and dedupe use</text>
  <text x="560" y="166" font-size="10.5" fill="#475569">the single-worker code</text>

  <text x="702" y="118" font-size="16" fill="#94a3b8">›</text>

  <rect x="724" y="66" width="150" height="98" rx="8" fill="#ecfdf5" stroke="#34d399"/>
  <text x="738" y="90" font-size="11" font-weight="700" fill="#065f46">Digest SHA-256</text>
  <text x="738" y="116" font-size="12" font-weight="700" fill="#065f46">same as pre-patch</text>
  <text x="738" y="140" font-size="10.5" fill="#065f46">181 / 712 / 1,777 findings</text>
  <text x="738" y="158" font-size="10.5" fill="#065f46">order-included compare True</text>

  <rect x="26" y="190" width="848" height="100" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="44" y="216" font-size="12.5" font-weight="700" fill="#0f172a">What pins the identity</text>
  <text x="44" y="242" font-size="11.5" fill="#334155">· digest = (relative path, line, rule ID, severity) normalized, sorted, SHA-256 over the whole list</text>
  <text x="44" y="264" font-size="11.5" fill="#334155">· 16 unit tests: compile cache reuse · None cache · comment precompute equivalence · 1/4-worker and L2 consistency · non_code sharing</text>
  <text x="44" y="282" font-size="10.5" fill="#64748b">Source: perf_benchmark_after_opt.json · tests/test_perf_cache_workers.py · CI run 51252253535</text>
</svg>
<figcaption>Figure 4. Four-way sharding restores order by index and confirms identity with a SHA-256 digest of the findings.</figcaption>
</figure>

## What these numbers do not cover

The scope comes first. The synthetic corpus is built by a deterministic generator (`gen_corpus.py`, seed 20261223) with Python 40%, JavaScript 20%, TypeScript 20%, and JSON 20%. Mean file size is 1.7 KB, and about 8% of code files carry one seeded vulnerable line. Time per file depends more on file count (rule × pattern × line product) than on size, so a real repository with larger files will show a lower MB/s.

The sample count is narrow too. Synthetic corpora ran 3 independent processes per size and the self-scan ran 7 times. The p95 is therefore close to a quasi-maximum above the median; only the golden corpus has 120 samples.

Three readings need care.

- The 3.38 to 3.75x for 4 workers is a 4-vCPU container measurement. It changes with cores, memory, and file count, and small jobs carry a larger share of pool startup cost.
- The −51.5% golden figure comes from the `scan_text` repeat microbenchmark, where the compile-cache gain shows larger than in a whole scan (−12 to −29%).
- The 4-worker RSS sums parent and children sampled every 20 ms; the single-worker RSS uses `ru_maxrss`, a different instrument.

Scope ends at the `scan_core` path (L1 → [L2] → Ultra). L2 (`enable_l2=True`), the 21 AI agents, report generation, CVE DB lookup, and L3 are out of the measurement. The CLI `main.py scan --workers 2` was only smoke-tested for behavior. `non_code` sharing happens only when content and `comment_profile` match; files with invalid UTF-8 or extensions that map differently such as `.yml` and `.tf` still let Ultra compute its own set.

The self-scan change against the baseline document is 16.154 s to 13.760 s, or −14.8%. The same-session before/after pair (15.649 to 13.760 s) gives −12.07%. I computed the difference from the same-session pair to cut the ±3% session noise, and both numbers are in the table above.

## How to re-run it

```bash
# Build pre-patch and post-patch trees (in a temporary directory)
git archive ecf5761 | tar -x -C trees/pre
git archive 8bbfb92 | tar -x -C trees/post

# Golden corpus (3 runs each, rounds=40 repeats=5)
python3 scripts/golden_bench.py $PWD/trees/pre  $PWD/trees/pre/samples/tournament/golden_corpus.json  golden_pre.json  40 5
python3 scripts/golden_bench.py $PWD/trees/post $PWD/trees/post/samples/tournament/golden_corpus.json golden_post.json 40 5

# Self-scan of 213 files (7 runs each)
python3 scripts/selfscan_bench.py $PWD/trees/pre  selfscan_pre.json  7
python3 scripts/selfscan_bench.py $PWD/trees/post selfscan_post.json 7

# Generate synthetic corpora and sweep single worker vs 4 workers (3 runs per size)
python3 scripts/gen_corpus.py corpus 500 2000 5000
python3 scripts/run_workers_sweep.py $PWD/trees/post post $PWD 500  3 1,4
python3 scripts/run_workers_sweep.py $PWD/trees/post post $PWD 2000 3 1,4
python3 scripts/run_workers_sweep.py $PWD/trees/post post $PWD 5000 3 1,4

# Compare finding digests and re-tally today
python3 scripts/snapshot_findings.py $PWD/trees/pre  $PWD/corpus/corpus_500 pre_500.json
python3 scripts/snapshot_findings.py $PWD/trees/post $PWD/corpus/corpus_500 post_500_w4.json --core --workers 4
python3 work/blog-perf-1223/perf_ledger.py --lang en
```

The source material is local. The baseline benchmark is `deliverables/nextsast-tournament-20261223/PERF_BENCHMARK_20261223.md`. The post-patch rerun is `PERF_BENCHMARK_AFTER_OPT_20261223.md` in the same folder, and the raw measurement JSON sits under the `perf_benchmark_after_opt_raw/raw/` folder.

---

**References**

- Korean edition of this article: https://changgi.archives.ai.kr/blog/posts/nextsast-scan-speedup.html
- NextSAST repository — https://github.com/changgi/nextsast
- Speed-up commit `ed7fb2f` · doc wording fix `8bbfb92` — https://github.com/changgi/nextsast/commit/ed7fb2f · https://github.com/changgi/nextsast/commit/8bbfb92
- GitHub Actions CI run — https://github.com/changgi/nextsast/actions/runs/51252253535
- Previous post — When a Scan Excludes Tests and Data Dumps, How Many Real Findings Vanish With Them?: https://changgi.archives.ai.kr/blog/en/posts/excluded-findings-relabeled.html
