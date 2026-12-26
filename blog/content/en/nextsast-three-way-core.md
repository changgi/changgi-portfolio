---
title: "Is a Rust and Rattle Rewrite Really 25× Faster? — 1,015 Identical Findings Across Three Languages"
slug: nextsast-three-way-core
lang: en
date: 2026-12-26
category: architecture
summary: "On December 25 we implemented the shared core of the NextSAST scanner (21 rules, 119 patterns) three times: in Python, in Rust, and in Rattle. On the morning of December 26 we re-ran all three on the same 5,000-file corpus. All three returned the same 1,015 findings, and scan time fell from 7.973 s to 0.328 s, 24.3× faster. Rattle compiled and ran as a dev build; its proof step stopped at a 2 GiB memory cap."
dek: "The comparison only starts once the three implementations return the same findings on the same input. Here are the speed, memory and binary-size numbers, next to the failure log that shows where Rattle's formal verification stops."
tags: ["NextSAST", "Rust", "Rattle", "Static Analysis", "Benchmarks"]
og: /blog/og/threeway-core-en.png
pair: /blog/posts/nextsast-three-way-core.html
brief:
  question: "If you rewrite a security scanner in Rust and Rattle, is it really 25× faster?"
  answer: "On the same 5,000 files all three returned the same 1,015 findings and scan time fell from 7.973 s to 0.328 s, 24.3× faster. Rattle compiled and ran, but its proof step stopped at a 2 GiB memory cap."
  audience:
    - "Engineers benchmarking a security scanner"
    - "Developers planning a language port with a parity check"
    - "Leaders judging what Rattle-style formal verification delivers today"
  layers:
    - "L1 — the same-result precondition"
    - "L2 — speed and memory"
    - "L3 — Rattle's honest failure"
hook: "A security scanner, written three times in Python, Rust and Rattle, returned the same 1,015 findings on 5,000 files. Scan time dropped from 7.973 s to 0.328 s. Rattle compiled and ran, then its proof step stopped at a 2 GiB memory cap."
linkedin_problem: "A rewrite is only faster if it finds the same things. Here is how we checked parity by SHA-256 fingerprint across three languages before trusting any speed number."
linkedin_points:
  - "Shared core: 21 rules and 119 patterns taken verbatim from NextSAST's Python baseline, on a 5,000-file corpus (8.579 MB). All three implementations returned the same 1,015 findings; the fingerprint sets are identical."
  - "Re-measured on Dec 26: scan 7.973 s to 0.328 s (24.3×), wall 8.185 s to 0.403 s (20.3×), peak RSS 22.4 MB to 10.3 MB. Four workers made Python 3.06× faster and made Rust 2.27× slower on this small corpus."
  - "Rattle: the real compiler built a 217,176 B dev binary in four steps, and the 5,000-file run matched 1,015 of 1,015. The contracts step died opening the AnTT term arena at a 27 GiB address-space default against a 2 GiB process cap, so formal verification has not passed."
linkedin_lesson: "Fix the output first, then measure speed; put the scope and the failed step in the same table as the win."
hashtags: ["#Rust", "#Rattle", "#StaticAnalysis", "#Benchmark", "#FormalVerification"]
---

On December 25 we implemented the shared core of the NextSAST security scanner (v7.3.0) three times: a Python baseline with 21 rules and 119 patterns, a Rust port of the same rules, and a rewrite in Rattle that carries contracts. A day later, on the morning of December 26, we ran all three again on the same 5,000-file corpus and compared speed, memory and findings.

The first number we checked was not speed. It was the finding set. Only when all 1,015 findings carry the same SHA-256 fingerprint can the times and memory that follow be compared at all. With that condition fixed, we measured a 24.3× faster scan and a 2.2× lower peak RSS, and logged where Rattle's formal verification stops.

## The precondition was an identical result

The shared conditions came first. The corpus is synthetic code from the same generator used for the December 23 speed work (`common/gen_corpus.py`, seed 20261223). It holds 5,000 files and 8.579 MB: 40% Python, 20% JavaScript, 20% TypeScript, 20% JSON, 1.7 KB on average. About 8% of the files carry one vulnerable line.

The rule set is 21 rules and 119 patterns pulled verbatim from `ALL_ULTRA_RULES` in the Python baseline (commit `8bbfb92`). That is the 6 rules that fire on the corpus plus 15 representative vulnerable patterns. Each of the 21 rules also has a positive and a negative sample, 42 fixtures in total, so we could see that no rule fires on clean code.

The semantics follow Python's `scan_text`: a global `finditer` with `re.IGNORECASE|re.MULTILINE`, comment and docstring lines removed, the `nextsast:ignore` and `ignore-file` markers, three context filters, the first finding per rule per file, and `overlap_dedupe` for the same line. All three implementations build the fingerprint the same way.

<!--code:common/fingerprint.py-- (same in Python hashlib, Rust and Rattle)-->
```
FID = "FID-" + SHA-256("{relpath}:{line}:{rule_id}")[:12].upper()
# backend/pkg00/service_0000.py : 86 : ULTRA-LOG-002  ->  FID-AB9A2EDE18CE
```

## On the same input, three implementations returned the same 1,015 findings

In the December 26 re-run all three implementations returned 1,015 findings on the 5,000 files. The fingerprint sets match and no finding exists on one side only. Python and Rust also match on 103 findings for 500 files, 407 for 2,000 files, and 23 on the 42 fixtures.

Rattle implements only the 6 rule families that fire on the corpus, as literal matchers, so on the fixtures it returns 8 of 23. The other 15 belong to 14 rules it does not implement. On this corpus only 6 of the 141 Ultra rules fire, so for 500, 2,000 and 5,000 files Rattle matched all 103, 407 and 1,015 findings.

| Corpus | Python | Rust | Rattle | Common | Verdict |
|---|---:|---:|---:|---:|---|
| fixtures, 42 files | 23 | 23 | 8 (6 families) | 8 | 6 families match, 14 rules missing |
| 500 files | 103 | 103 | 103 | 103 | IDENTICAL |
| 2,000 files | 407 | 407 | 407 | 407 | IDENTICAL |
| 5,000 files | 1,015 | 1,015 | 1,015 | 1,015 | IDENTICAL |

The 1,015 findings split across six rules: `CRYPTO-BS-005` 245, and `ULTRA-LOG-002`, `ULTRA-DESER-001`, `CRYPTO-BS-004`, `ULTRA-ATTCK-003` and `ULTRA-CMD-001` at 154 each. By severity that is HIGH 553 and CRITICAL 462.

The comparison key is five fields: filepath, line, rule_id, severity and fingerprint. Rust output carries one extra field, `rule_name`, which stays out of the key. Five fields are enough to say that the same rule matched the same line.

<figure>
<img src="/blog/assets/2026-12-26/threeway-parity-en-1226.png" alt="Table capture: NextSAST three-language parity. 500 files covers 103 findings, 2,000 files 407 and 5,000 files 1,015 across Python, Rust and Rattle, all IDENTICAL. Fixtures: Python 23, Rust 23, Rattle 8 across 6 rule families. The 5,000-file distribution is ULTRA-LOG-002 154, ULTRA-DESER-001 154, CRYPTO-BS-004 154, ULTRA-ATTCK-003 154, ULTRA-CMD-001 154, CRYPTO-BS-005 245, HIGH 553, CRITICAL 462." width="820" height="352" loading="lazy" decoding="async">
<figcaption>Figure 1. What the three implementations returned in the December 26 re-run. Rattle scores 8 on the fixtures because 14 rules are not implemented; on the three corpus sizes it matches to the last finding.</figcaption>
</figure>

## How 8.185 seconds became 0.403 seconds

At 08:45 KST on December 26 we ran all three under the same conditions. Each process was forked and waited on with `wait4`, so the wall clock and peak RSS are measured from outside, next to the engine's own timer. The page cache was warm and the table shows medians.

| Implementation (5,000 files, 1 worker) | Wall | Scan | Peak RSS | Findings |
|---|---:|---:|---:|---:|
| Python 3.12, 21 rules | 8.185 s | 7.973 s | 22.4 MB | 1,015 |
| Rust, regex crate | 0.403 s | 0.328 s | 10.3 MB | 1,015 |
| Rattle, dev, unproved | 0.138 s | — | 10.3 MB | 1,015 |
| Python, 4 workers | 2.674 s | 2.405 s | 25.9 MB | 1,015 |
| Rust, 4 workers | 0.914 s | 0.834 s | 15.3 MB | 1,015 |

On the same 5,000 files the Python scan took 7.973 s and the Rust scan 0.328 s, 24.3× faster. Wall clock fell from 8.185 s to 0.403 s, 20.3×. Peak RSS dropped from 22.4 MB to 10.3 MB, 2.2× lower.

The first measurement on December 25 gave a scan of 8.412 s against 0.337 s (24.96×), wall 8.657 s against 0.411 s, and peak RSS 22.1 MB against 10.7 MB. Today's numbers differ slightly and the ratio lands in the same place. This is a shared container with variance between runs, and the first run is slower because of disk I/O. Python's three wall-clock runs today were 12.424, 8.185 and 7.687 s; the first came right after the page cache had gone cold. That is why the table keeps only the median.

Rattle took 0.138 s and 10.3 MB of RSS. Its wall clock is 59× faster than Python, but this is a dev build with six rule families matched as literals, so it is not a comparison at equal terms. The 3× gap between Rust and Rattle comes from rule count and build kind, and it plays no part in the speed conclusion.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: December 26 re-measurement of scan time and peak RSS as bars. On 5,000 files and 1 worker, Python with 21 rules scans in 7.973 s at 22.4 MB RSS, Rust in 0.328 s at 10.3 MB, Rattle dev in 0.138 s at 10.3 MB. Rust is 24.3× faster on scan, 20.3× on wall clock, 2.2× lower on RSS. With 4 workers Python takes 2.674 s and Rust 0.914 s, slower for Rust than 1 worker.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">One 5,000-file corpus, three implementations — scan time and peak RSS</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-26 08:45 KST · 4 vCPU · warm page cache · median (3 runs Python, 5 runs Rust/Rattle)</text>
  <text x="24" y="188" font-size="12" font-weight="700" fill="#0f766e">Scan time (s), 1 worker</text>
  <text x="150" y="122" font-size="12" fill="#0f172a">Python 21 rules</text>
  <rect x="150" y="108" width="379" height="22" rx="4" fill="#94a3b8"/>
  <text x="537" y="124" font-size="12" font-weight="700" fill="#0f172a">7.973 s</text>
  <text x="150" y="154" font-size="12" fill="#0f172a">Rust</text>
  <rect x="150" y="140" width="16" height="22" rx="3" fill="#0f766e"/>
  <text x="174" y="156" font-size="12" font-weight="700" fill="#0f766e">0.328 s · 24.3×</text>
  <text x="150" y="186" font-size="12" fill="#0f172a">Rattle dev</text>
  <rect x="150" y="172" width="7" height="22" rx="2" fill="#b45309"/>
  <text x="165" y="188" font-size="12" font-weight="700" fill="#b45309">0.138 s</text>
  <text x="560" y="110" font-size="11.5" font-weight="700" fill="#0f766e">Peak RSS (MB)</text>
  <text x="560" y="132" font-size="11.5" fill="#0f172a">Python</text>
  <rect x="650" y="120" width="168" height="18" rx="3" fill="#94a3b8"/>
  <text x="824" y="134" font-size="11.5" font-weight="700" fill="#0f172a">22.4</text>
  <text x="560" y="160" font-size="11.5" fill="#0f172a">Rust</text>
  <rect x="650" y="148" width="77" height="18" rx="3" fill="#0f766e"/>
  <text x="733" y="162" font-size="11.5" font-weight="700" fill="#0f766e">10.3</text>
  <text x="560" y="188" font-size="11.5" fill="#0f172a">Rattle</text>
  <rect x="650" y="176" width="77" height="18" rx="3" fill="#b45309"/>
  <text x="733" y="190" font-size="11.5" font-weight="700" fill="#b45309">10.3</text>
  <rect x="24" y="212" width="852" height="1" fill="#cbd5e1"/>
  <text x="24" y="240" font-size="12" font-weight="700" fill="#0f172a">Today and yesterday</text>
  <text x="24" y="262" font-size="11.5" fill="#334155">12-26 · scan 7.973 → 0.328 s (24.3×) · wall 8.185 → 0.403 s (20.3×) · RSS 22.4 → 10.3 MB (2.2×)</text>
  <text x="24" y="282" font-size="11.5" fill="#334155">12-25 · scan 8.412 → 0.337 s (24.96×) · wall 8.657 → 0.411 s · RSS 22.1 → 10.7 MB · Rattle 0.208 s · 7.9 MB</text>
  <text x="24" y="306" font-size="12" font-weight="700" fill="#0f172a">Four workers sped Python up and slowed Rust down</text>
  <text x="24" y="328" font-size="11.5" fill="#334155">12-26 · Python 1 worker 8.185 s → 4 workers 2.674 s (3.06×) · Rust 1 worker 0.403 s → 4 workers 0.914 s (2.27× slower)</text>
  <text x="24" y="350" font-size="11.5" fill="#b45309">On an 8.58 MB corpus, thread spawn and concurrent reads cost more than the compute · larger corpora not measured</text>
  <text x="24" y="376" font-size="11" fill="#64748b">Rattle figures come from a dev, unproved build with six literal rule families and are not used in the speed conclusion</text>
</svg>
<figcaption>Figure 2. December 26 re-measurement. Rust scans 24.3× faster than Python, 20.3× on wall clock, at 2.2× lower peak RSS.</figcaption>
</figure>

<figure>
<img src="/blog/assets/2026-12-26/threeway-bench-en-1226.png" alt="Table capture: nextsast 3-way re-run 2026-12-26 08:45 KST. 5,000 files, 8.579 MB, AMD EPYC 9R45 4 vCPU, 3.9 GiB RAM, warm page cache. Python 21 rules 1 worker: wall 8.185 s, scan 7.973 s, peak RSS 22.4 MB. Rust 1 worker: 0.403 s, 0.328 s, 10.3 MB. Rattle dev 1 worker: 0.138 s, 10.3 MB. Python 4 workers: 2.674 s, 2.405 s, 25.9 MB. Rust 4 workers: 0.914 s, 0.834 s, 15.3 MB. All rows 1,015 findings, SHA-256 fingerprint sets identical." width="820" height="362" loading="lazy" decoding="async">
<figcaption>Figure 3. The raw table from today's re-run. All five rows returned the same 1,015 findings.</figcaption>
</figure>

## Four workers sped Python up 3.1× and slowed Rust down

We raised the worker count from 1 to 4 on the same corpus. Python's wall clock fell from 8.185 s to 2.674 s, 3.06× faster. Its scan time went from 7.973 s to 2.405 s, peak RSS was 25.9 MB, and CPU time had a median of 8.377 s.

Rust went the other way: 0.403 s with one worker to 0.914 s with four, 2.27× slower. Scan time was 0.834 s and CPU time 2.624 s. In the December 25 run Rust also slowed with four workers, from 0.411 s to 0.528 s, with CPU time rising from 0.410 s to 1.489 s.

The corpus size explains it. At 8.58 MB, the cost of spawning threads and reading files at once is larger than the compute itself. A corpus of tens of megabytes might reverse the order, and that size has not been measured.

## Rattle compiled and ran. Its proof did not pass.

Rattle is a dependently typed language Anthropic published as a research preview on December 17. It ships no official release, tag or workflow artifact. We used a community prebuilt of the same commit `3237c14`, built with `./bootstrap.sh`, sha256 `f33002fb…`, matching across three independent builders. The container has no gcc, so the Bazel path stopped after 52.7 s with `Cannot find gcc or CC`; instead we reproduced the `interface`, `bodies`, `object` and `link` steps from `rattle/bazel/*.bzl` through the CLI. The 37 logic hashes embedded in the compiler were recomputed from source and all 37 matched.

The `nextsast_rattle` crate is 380 lines of the Rust dialect. With no regex crate it implements the six rule families as literal matchers, plus its own SHA-256. The four compile steps total about 0.04 s and the binary is 217,176 bytes. `object -O3` asks for 9 GiB of address space and was not available, so this is the dev generator build. A dev build is an unproved link with no safety guarantee.

Formal verification did not pass. `rattle contracts` read the prepared standard-library contracts, 3,118 checked_logic modules and 41 logic libraries, then died when it tried to open the AnTT session. The term arena defaults to 536,870,912 nodes, 27.0 GiB of address space, against a container that caps each process at RLIMIT_DATA 2 GiB, RLIMIT_FSIZE 512 MiB, with 3.9 GiB of RAM and no swap. It ended with `cannot commit 35 MiB for an interner index: Out of memory (os error 12)` after 16 s at 265 MB RSS. Lowering RLIMIT_AS to 4 GiB shrank the arena to 27,366,493 nodes and hit the same out-of-memory error.

`verdict` is blocked as well. It has to read the standard-library theorem files, `core.theorem` at 881,076,865 bytes and `std.theorem` at 863,632,267 bytes, both above the 512 MiB file limit. The upstream documentation asks for 16 GiB of RAM for the compiler and 32 GiB with 12 cores and 4 to 6 hours for the bootstrap. Formal verification has not passed yet.

<figure>
<img src="/blog/assets/2026-12-26/threeway-rattle-en-1226.png" alt="Terminal capture: nextsast-rattle feasibility/06_proof_attempt.log. rattle contracts failed: cannot open a session's term arena (536,870,912 term nodes, 27.0 GiB of address space), cannot commit 35 MiB for an interner index: Out of memory (os error 12), exit=1, 16 s, 265 MB RSS. RLIMIT_DATA 2 GiB, RLIMIT_FSIZE 512 MiB, 3.9 GiB RAM. verdict needs core.theorem 881,076,865 B and std.theorem 863,632,267 B, over the 512 MiB limit. What passed: real rattle compiler (commit 3237c14, prebuilt sha256 f33002fb, dev unproved), interface, bodies, object and link at 0.01 s each, 217,176 B binary, 5,000 files in 0.138 s at 10.3 MB RSS with 1,015 of 1,015 findings matching." width="820" height="486" loading="lazy" decoding="async">
<figcaption>Figure 4. The failure log of Rattle's proof step (Dec 25) next to today's run numbers. Compile and run passed; contract proof stopped at the container limit.</figcaption>
</figure>

## Numbers with different scopes stay apart

The Python baseline also runs at other scopes. On December 25 the full Python core (L1's 171 rules plus 141 Ultra rules) walked the 5,000 files in 50.667 s and returned 1,777 findings: L1 took 20.14 s and Ultra 30.35 s. Ultra alone at 30.35 s returned 1,015 findings, the same as the 21-rule core, which is how we confirmed that only six Ultra rules fire on this corpus.

The full CLI (`main.py scan --report json`) took 132.99 s with one worker and 114.66 s with four. The time that does not shrink sits after the scan, in the report, compliance, database and agent stages. Peak RSS was 93.7 MB with one worker and 91.2 MB with four, a different weight from the shared core.

Fair comparison therefore stays within rows of the same scope. The 20.3× from 8.185 s to 0.403 s and the 24.3× from 7.973 s to 0.328 s live inside the 21-rule core. Putting the 50.667 s full core or the 132.99 s full CLI next to Rust's 0.403 s to claim 123× or 324× compares different scopes, and we did not use it as a conclusion.

<figure>
<svg viewBox="0 0 900 340" role="img" aria-label="Diagram: three comparison scopes. Left, the shared 21-rule core: Python 8.185 s, Rust 0.403 s, Rattle 0.138 s, the only fair comparison. Middle, the full Python core of L1 171 rules plus Ultra 141 rules: 50.667 s, 44.7 MB, 1,777 findings. Right, the full CLI scan with JSON report: 132.99 s at 93.7 MB. The last two have different scopes and are not used for conclusions.">
  <rect x="0" y="0" width="900" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Three comparison scopes — only the left column supports a conclusion</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">5,000 files · full-path runs on Dec 25, shared-core re-run on Dec 26</text>
  <rect x="24" y="70" width="272" height="196" rx="10" fill="#ffffff" stroke="#0f766e"/>
  <text x="38" y="96" font-size="13" font-weight="700" fill="#0f766e">Shared core · 21 rules</text>
  <text x="38" y="118" font-size="11.5" fill="#0f172a">Python 8.185 s · 22.4 MB</text>
  <text x="38" y="138" font-size="11.5" fill="#0f766e">Rust 0.403 s · 10.3 MB</text>
  <text x="38" y="158" font-size="11.5" fill="#b45309">Rattle 0.138 s · 10.3 MB</text>
  <text x="38" y="186" font-size="11" fill="#334155">1,015 findings · identical fingerprints</text>
  <text x="38" y="206" font-size="11" fill="#334155">scan 24.3× · wall 20.3×</text>
  <text x="38" y="232" font-size="11.5" font-weight="700" fill="#0f766e">Fair comparison · the conclusion</text>
  <text x="38" y="252" font-size="10.5" fill="#64748b">Rattle: dev, unproved, 6 families</text>
  <rect x="314" y="70" width="272" height="196" rx="10" fill="#ffffff" stroke="#64748b" stroke-dasharray="5 3"/>
  <text x="328" y="96" font-size="13" font-weight="700" fill="#334155">Full Python core</text>
  <text x="328" y="116" font-size="11" fill="#475569">L1 171 rules + Ultra 141 rules</text>
  <text x="328" y="140" font-size="11" fill="#0f172a">50.667 s (L1 20.14 + Ultra 30.35)</text>
  <text x="328" y="160" font-size="11" fill="#0f172a">peak RSS 44.7 MB · 1,777 findings</text>
  <text x="328" y="186" font-size="11" fill="#334155">Ultra alone 30.35 s gives 1,015</text>
  <text x="328" y="206" font-size="11" fill="#334155">confirms 6 firing Ultra rules</text>
  <text x="328" y="232" font-size="11" font-weight="700" fill="#b45309">Different scope · not a conclusion</text>
  <text x="328" y="252" font-size="10.5" fill="#64748b">includes L1 and report</text>
  <rect x="604" y="70" width="272" height="196" rx="10" fill="#ffffff" stroke="#64748b" stroke-dasharray="5 3"/>
  <text x="618" y="96" font-size="13" font-weight="700" fill="#334155">Full Python CLI</text>
  <text x="618" y="116" font-size="11" fill="#475569">main.py scan --report json</text>
  <text x="618" y="140" font-size="11" fill="#0f172a">132.99 s (1 worker) · 114.66 s (4)</text>
  <text x="618" y="160" font-size="11" fill="#0f172a">peak RSS 93.7 / 91.2 MB</text>
  <text x="618" y="186" font-size="11" fill="#334155">stages that do not shrink with</text>
  <text x="618" y="206" font-size="11" fill="#334155">workers: report, DB, agents</text>
  <text x="618" y="232" font-size="11" font-weight="700" fill="#b45309">Different scope · not a conclusion</text>
  <text x="618" y="252" font-size="10.5" fill="#64748b">includes compliance and DB</text>
  <text x="24" y="298" font-size="11.5" fill="#0f172a">Reading 50.667 s or 132.99 s against Rust's 0.403 s as 123× or 324× mixes scopes — only the 21-rule core is compared.</text>
  <text x="24" y="320" font-size="11" fill="#64748b">Source: deliverables/nextsast-3way-benchmark/COMPARISON_REPORT.md · raw/bench_results.json · re-run verify_1226.json (Dec 26)</text>
</svg>
<figcaption>Figure 5. The three scopes answer different questions. The 25× result belongs to the shared core on the left.</figcaption>
</figure>

## Five conditions travel with every speed number

Today's environment is 4 vCPU (AMD EPYC 9R45, AVX2), 3.9 GiB of RAM, Python 3.12.16 and rustc/cargo 1.101.0. Every value in the tables is a median taken with a warm page cache, and the commands and raw JSON sit next to the deliverables.

Five conditions belong beside these numbers. One, 21 rules is 15% of the 141 Ultra rules. Two, the 50.667 s and 132.99 s full-path figures cover a different scope. Three, the Rattle figures come from an unproved dev build with six rule families. Four, the shared container adds variance between runs. Five, the measurement dates are December 25 and 26.

The next run of this question has two parts left: whether the worker order reverses on a corpus of tens of megabytes, and whether `rattle contracts`, `theorem`, `typing` and `verdict` complete on a machine with 16 GiB or more so the contract proof passes at all. The 25× belongs to one shared core for now, and the proof is still standing at the door.

---

**References**

- Korean edition: https://changgi.archives.ai.kr/blog/posts/nextsast-three-way-core.html
- anthropics/rattle — https://github.com/anthropics/rattle
- Earlier post — If a Machine Proves the AI's Code, What Is Still Left to Trust?: https://changgi.archives.ai.kr/blog/en/posts/rattle-formal-verification.html
- Earlier post — After removing 12 false positives, how do we cut a 5,000-file scan from 64s to 14s?: https://changgi.archives.ai.kr/blog/en/posts/nextsast-scan-speedup.html
- Earlier post — When a Scan Excludes Tests and Data Dumps, How Many Real Findings Vanish With Them?: https://changgi.archives.ai.kr/blog/en/posts/excluded-findings-relabeled.html
