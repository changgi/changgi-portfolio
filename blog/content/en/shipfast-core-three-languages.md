---
title: "If You Rewrite the Same Backend in Python, Rust and Rattle, What Actually Gets Faster?"
slug: shipfast-core-three-languages
lang: en
date: 2026-12-29
category: architecture
summary: "I rebuilt the ShipFast AI backend core, 7 routes and the same wallet, webhook and BYOK rules, in Python FastAPI, std-only Rust and Rattle. All 42 shared requests returned identical status codes and body bytes. In a December 29 rerun, cold start fell from 223.41 ms to 2.62 ms (85.3×), peak RSS from 50.6 MB to 0.83 MB (60.8×), and warm throughput rose from 5,927.5 to 10,272.9 req/s (1.73×). Rattle passed 35 invariant checks; the contract proof stopped at a 2 GiB memory limit."
dek: "Three implementations of one contract leave the language as the only variable. Cold start and memory differ by two orders of magnitude. A warm loopback workload that opens a new connection per request separates them far less. Both measurement days are shown."
tags: ["Rust", "Rattle", "FastAPI", "Benchmark", "Evals"]
og: /blog/og/shipfast-core-en.png
pair: /blog/posts/shipfast-core-three-languages.html
brief:
  question: "If you rewrite the same backend contract in Python, Rust and Rattle, how much do cold start and memory change?"
  answer: "All 42 requests matched byte for byte. In the Dec 29 rerun cold start went from 223.41 ms to 2.62 ms (85.3×), peak RSS from 50.6 MB to 0.83 MB (60.8×), and warm throughput rose 1.73×."
  audience:
    - "Developers rewriting a backend in another language"
    - "Serverless engineers measuring cold start and memory limits"
    - "Teams checking agent-written code with contract regression tests"
  layers:
    - "L1 — 42 scenarios, byte for byte"
    - "L2 — cold start, RSS, throughput"
    - "L3 — Rattle invariants vs proof"
hook: "42 requests, three languages, zero byte differences. Cold start fell from 223.41 ms to 2.62 ms; peak RSS from 50.6 MB to 0.83 MB. Warm throughput moved only 1.73×."
linkedin_problem: "The ShipFast AI domain is a wallet: plans grant 500, 1,000 or 2,500 credits, a Polar webhook signs every grant with HMAC-SHA256 inside a ±300 s window, and a consume request must answer 402 when balance or the monthly cap runs out. I rebuilt those 7 routes in Python FastAPI, std-only Rust and Rattle, then sent the same 42 requests to each."
linkedin_points:
  - "Parity: 42/42 scenarios returned identical status codes and body bytes, including duplicate webhook events, a tampered body (401) and a 301 s stale timestamp (401)."
  - "Speed (Dec 29 rerun): cold start 223.41 → 2.62 ms (85.3×), peak RSS 50.6 → 0.83 MB (60.8×), warm 5,927.5 → 10,272.9 req/s (1.73×). The Dec 25 run measured 81.0×, 53.0× and 1.36×."
  - "Rattle compiled 225 lines in 0.32 s to a 129,832 B binary and passed 35 invariant checks. The contract proof ran out of memory under a 2 GiB limit, so formal verification is not passed."
linkedin_lesson: "A rewrite is safe only when every gated side effect answers byte for byte as before. Fix the 42 expectations first and treat the speed table as the second question."
hashtags: ["#Rust", "#Rattle", "#FastAPI", "#Benchmark", "#Evals"]
---

On December 25 and 29 I ran the same ShipFast AI backend core in three languages. The original app is a Next.js and Supabase SaaS. I took only its domain rules and HTTP contract and rebuilt them in Python (FastAPI), Rust (std only) and Rattle, a Rust dialect from Anthropic. All 42 shared requests came back with identical status codes and response body bytes. Cold start went from 223.41 ms to 2.62 ms and peak RSS from 50.6 MB to 0.83 MB.

Warm throughput, however, moved only 1.73×. A day earlier, on December 25, it moved 1.36×. This post lays out what the three implementations keep identical, how much faster the Rust side gets, and where Rattle stopped, using the measured numbers as they are.

## Three implementations carry the same wallet rules

The money path of ShipFast AI comes from three source files. There are three plans at $49, $99 and $199 that grant 500, 1,000 and 2,500 credits. The Polar webhook checks a Standard Webhooks HMAC-SHA256 signature inside a ±300 s clock window. Credits convert 1,000 tokens into 1 credit with a minimum of 1, and a request is rejected once the monthly cap of 100 is reached. A BYOK key is returned masked only; the plaintext never appears in a response.

Those rules became 7 HTTP routes: `GET /health`, `GET /pricing`, `GET /credits/balance`, `POST /credits/consume`, `POST /webhooks/polar`, `POST /byok/validate` and `GET /auth/session`. Unknown routes answer 404 and wrong methods 405, both in the envelope `{"error":{"code","message"}}`. The clock is pinned to `SHIPFAST_FIXED_NOW=1798156800` (2026-12-25T00:00:00Z). Six seeded users and 42 webhook, auth and boundary scenarios live in shared files.

Here is the size of each implementation. Python is 836 app lines plus 390 test lines, with 24 `pytest` cases passing in 0.36 s when rerun today. Rust is 2,480 source lines plus 333 test lines, with 0 external crates and 0 `unsafe` lines; `cargo test --release` passed 15 cases today. Rattle is a 225-line `main.rt` holding 12 invariant functions and 35 self-checks, and the binary built with a prebuilt rattle compiler printed `35 checks, 0 failures` today.

<figure>
<svg viewBox="0 0 900 440" role="img" aria-label="Diagram: the ShipFast AI backend core built as three implementations in Python FastAPI, std-only Rust and Rattle, with the same 42 requests compared by status code and response body bytes. Python has 836 app lines and 24 pytest cases; Rust has 2,480 lines, 0 unsafe lines and 15 cargo tests; Rattle has a 225-line main.rt with 12 invariant functions and 35 checks. All 42 requests matched. The December 29 benchmark measured 85.3× cold start, 60.8× lower peak RSS and 1.73× warm throughput.">
  <rect x="0" y="0" width="900" height="440" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">One contract, 7 routes, three builds — graded on 42 requests, byte for byte</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">ShipFast AI backend core · 2026-12-25 / 12-29 · 42 shared scenarios · fixed clock 2026-12-25T00:00:00Z</text>

  <rect x="16" y="72" width="270" height="104" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="30" y="94" font-size="12.5" font-weight="700" fill="#0f766e">1 · Python FastAPI</text>
  <text x="30" y="114" font-size="11" fill="#0f172a">836 app lines · 390 test lines</text>
  <text x="30" y="133" font-size="11" fill="#0f172a">pytest 24 passed · 0.36 s</text>
  <text x="30" y="152" font-size="11" fill="#0f172a">cold 223.41 ms · RSS 50.6 MB</text>
  <text x="30" y="168" font-size="10.5" fill="#64748b">14 runtime packages</text>

  <rect x="315" y="72" width="270" height="104" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="329" y="94" font-size="12.5" font-weight="700" fill="#0f766e">2 · Rust, std only</text>
  <text x="329" y="114" font-size="11" fill="#0f172a">2,480 lines · 0 crates · 0 unsafe</text>
  <text x="329" y="133" font-size="11" fill="#0f172a">cargo test 15 passed</text>
  <text x="329" y="152" font-size="11" fill="#0f172a">cold 2.62 ms · RSS 0.83 MB</text>
  <text x="329" y="168" font-size="10.5" fill="#64748b">binary 620,968 B · build 4.64 s</text>

  <rect x="614" y="72" width="270" height="104" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="628" y="94" font-size="12.5" font-weight="700" fill="#b45309">3 · Rattle, Rust dialect</text>
  <text x="628" y="114" font-size="11" fill="#0f172a">main.rt 225 lines · 12 invariants</text>
  <text x="628" y="133" font-size="11" fill="#0f172a">35 checks, 0 failures</text>
  <text x="628" y="152" font-size="11" fill="#0f172a">compile 0.32 s · 129,832 B</text>
  <text x="628" y="168" font-size="10.5" fill="#b45309">contract proof blocked by a 2 GiB limit</text>

  <line x1="151" y1="176" x2="151" y2="206" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-a)"/>
  <line x1="450" y1="176" x2="450" y2="206" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-a)"/>
  <line x1="749" y1="176" x2="749" y2="206" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-a)"/>

  <rect x="110" y="208" width="680" height="76" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="124" y="232" font-size="12.5" font-weight="700" fill="#0f172a">Same 42 requests → status code + response body bytes, compared exactly</text>
  <text x="124" y="252" font-size="11" fill="#334155">health/pricing 2 · session 4 · credits 10 · Polar webhook 15 · BYOK 5 · routing 2 · final balances 4</text>
  <text x="124" y="271" font-size="10.5" fill="#64748b">bench/run_scenarios.py · JSON serialized with the same key order · rerun 2026-12-29</text>

  <line x1="300" y1="284" x2="300" y2="310" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-a)"/>
  <line x1="600" y1="284" x2="600" y2="310" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-a)"/>

  <rect x="110" y="312" width="360" height="70" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="124" y="336" font-size="12.5" font-weight="700" fill="#0f766e">Parity 42/42 identical (ALL MATCH)</text>
  <text x="124" y="356" font-size="11" fill="#0f172a">0 responses differ · 401/402/404/405 envelopes included</text>
  <text x="124" y="373" font-size="10.5" fill="#64748b">Duplicate webhook → duplicate_event · same order → granted:false</text>

  <rect x="490" y="312" width="300" height="70" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="504" y="336" font-size="12.5" font-weight="700" fill="#0f172a">Benchmark rerun · 2026-12-29</text>
  <text x="504" y="356" font-size="11" fill="#0f172a">cold 85.3× · RSS 60.8× · warm 1.73×</text>
  <text x="504" y="373" font-size="10.5" fill="#64748b">2,000 requests × 3 runs · new connection each · median</text>

  <rect x="16" y="398" width="868" height="30" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="418" font-size="10.5" fill="#64748b">Source: deliverables/shipfast-3way-benchmark/COMPARISON_REPORT.md · raw/bench_results.json (2026-12-29 08:41 KST; Dec 25 raw kept as raw/bench_results_20261225.json)</text>
  <defs>
    <marker id="arr1229en-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>Figure 1. Three implementations and the 42-scenario harness. Matching the contract comes first; speed is the second question.</figcaption>
</figure>

## 42 requests, sent in order, compared down to the byte

The parity harness sends the same request bytes to the Python server and the Rust server in sequence and compares the status code and the full response body string. JSON is serialized with the same key order on both sides: Python uses `json.dumps(ensure_ascii=False, separators=(",",":"))` and Rust uses a hand-written JSON writer. Today's rerun printed `PARITY: 42/42 scenarios identical (ALL MATCH)` and exited cleanly.

| Group | Count | Example scenario | Result |
|---|---:|---|---|
| Health, pricing | 2 | `/health` with the fixed clock · `/pricing` | 200 matched |
| Session | 4 | No header 401 · one-character signature edit 401 `invalid_session` · expired 401 `session_expired` | matched |
| Credits | 10 | 1,500 tokens → 2 credits (1500 → 1498) · same ref retry `charged:false,duplicate:true` · zero balance → 402 · monthly cap → 402 `monthly_cap_reached` | matched |
| Polar webhook | 15 | `order.paid` EARLY → +500 · same webhook-id replay `duplicate_event` · new id, same order → `granted:false` · bad signature 401 · 301 s late 401 · 1-byte body edit 401 | matched |
| BYOK | 5 | Valid key → `••••••••1234` (plaintext hidden) · short key 400 · inner space 400 | matched |
| Routing | 2 | 404 `not_found` · `DELETE /pricing` 405 `method_not_allowed` | matched |
| Final balances | 4 | user_rich 1,998 (1500−2+500) · user_poor 2,501 (1+2,500) · user_zero 1,000 · user_by_email 1,000 | matched |

The webhook rows carry the most weight. One valid payment grants 500 credits, and the same event delivered again changes nothing. A fresh event id for the same order ref still returns `granted:false` with "Ledger ref already existed". If signature verification fails, the timestamp is more than 300 s off, or a single byte of the body changes, the answer is 401. All three implementations produced the same bytes at every one of those boundaries.

## Cold start went from 223.41 ms to 2.62 ms

Today, December 29 at 08:41 KST, I reran the same benchmark. The workload cycles through 10 requests and opens a new TCP connection for each one. After 100 warm-up requests it runs 2,000 requests three times and takes the median. Cold start is five runs from process spawn to the first `/health` 200.

| Metric | Python FastAPI | Rust std | Ratio | Dec 25 values and ratio |
|---|---:|---:|---:|---|
| Cold start median | 223.41 ms | 2.62 ms | 85.3× | 212.27 → 2.62 ms (81.0×) |
| Peak RSS | 50.6 MB | 0.83 MB | 60.8× | 49.9 → 0.94 MB (53.0×) |
| Warm throughput | 5,927.5 req/s | 10,272.9 req/s | 1.73× | 6,041.7 → 8,218.7 req/s (1.36×) |
| p50 | 0.159 ms | 0.090 ms | 1.77× | 0.156 → 0.114 ms (1.37×) |
| p95 | 0.220 ms | 0.142 ms | 1.55× | 0.218 → 0.192 ms (1.14×) |
| p99 | 0.286 ms | 0.203 ms | 1.41× | 0.280 → 0.256 ms (1.09×) |
| Max | 0.492 ms | 0.455 ms | 1.08× | 0.726 → 0.617 ms (1.18×) |

The cold start samples for Python were 745.42, 223.41, 218.02, 224.82 and 221.50 ms, and for Rust 3.17, 2.63, 2.58, 2.60 and 2.62 ms. On December 25 the first Python sample was 1,235.34 ms; the first run always lands high because the page cache is cold. The comparison uses the median. Peak RSS is `VmHWM` from `/proc/<pid>/status`; the three runs measured 51,676, 51,852 and 51,768 KB for Python and 980, 848 and 852 KB for Rust.

## Warm throughput swung between 1.36× and 1.73×

Running the same code on two consecutive days put the warm throughput ratio anywhere between 1.36× and 1.73×. Rust's three runs were 8,070.2, 8,384.9 and 8,218.7 req/s on December 25, then 9,190.1, 10,345.8 and 10,272.9 req/s today. Python stayed almost flat, from 5,754.7, 6,041.7 and 6,091.3 to 5,927.5, 5,904.8 and 6,091.1 req/s.

The workload explains why the warm gap stays small. Each request carries a few hundred bytes of JSON, and HMAC-SHA256 in Python `hmac` also runs in OpenSSL, which is C. Connection setup, syscalls and parsing dominate the clock. The TCP connect-and-close floor I measured in this container is p50 0.020 ms and p95 0.030 ms. Python with uvicorn serves on a single event loop; the Rust server spawns a thread per connection. With only three runs, p95 and p99 sit close to the maximum. I did not measure larger bodies, concurrent connections or CPU-heavy work.

Cold start and memory are where the gap widens. A process that starts often, as in serverless or a CLI, accumulates the distance between 223 ms and 2.62 ms. On one long-lived server, looking only at requests per second, the gap narrows to 1.4×–1.7×.

## Rust wrote its own SHA-256 and JSON parser with no crates

The Rust implementation uses std only. With 0 external crates, SHA-256 and HMAC (checked against RFC 4231 vectors), base64, a JSON parser and writer, an HTTP/1.1 parser, a threaded server and epoch-to-ISO date conversion are all in the tree. There is not a single line of `unsafe`. The container has no C compiler such as gcc, cc or clang, so the build targets static musl with rustc's bundled `rust-lld` and `link-self-contained=yes`. A clean release build takes 4.64 s and produces a 620,968-byte binary (606.4 KB, static-pie, stripped).

The Python side is 836 app lines plus 14 runtime packages. The benchmark script summed those packages at 14.4 MB today, and the December 25 report recorded 15.8 MB, with the CPython runtime on top. The features are the same, yet the shape of the deliverable differs: an interpreter with a package bundle on one side, a 606 KB static binary on the other.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="Diagram: the Rattle compile pipeline. A 225-line main.rt compiled through interface 0.09 s, bodies 0.02 s, object dev 0.14 s and link 0.07 s, for 0.32 s total and a 129,832-byte binary. Running it takes 0.0003 s at 12.0 MB RSS and passes 35 invariant checks. The contract proof step, rattle contracts, died in the AnTT session term arena with out-of-memory at exit minus 6, 4.3 s and 269 MB RSS. verdict needs core.theorem at 881 MB and std.theorem at 864 MB, beyond the 512 MiB file limit; upstream asks for 16 GiB RAM for the compiler. Formal verification is not passed.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Rattle compiled the invariants and stopped at the contract proof</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">anthropics/rattle 3237c14 prebuilt · main.rt 225 lines · dev (unproved) build · container RLIMIT_DATA 2 GiB · RAM 3.9 GiB · no swap</text>

  <text x="24" y="82" font-size="12" font-weight="700" fill="#0f766e">1 · Compile and run — passed</text>
  <rect x="16" y="92" width="150" height="62" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="28" y="114" font-size="11.5" font-weight="700" fill="#0f172a">interface</text>
  <text x="28" y="132" font-size="11" fill="#334155">0.09 s · 21.1 MB</text>
  <text x="28" y="146" font-size="10" fill="#64748b">rti + rtc</text>

  <rect x="178" y="92" width="150" height="62" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="190" y="114" font-size="11.5" font-weight="700" fill="#0f172a">bodies</text>
  <text x="190" y="132" font-size="11" fill="#334155">0.02 s · 22.7 MB</text>
  <text x="190" y="146" font-size="10" fill="#64748b">rtb + rtg</text>

  <rect x="340" y="92" width="150" height="62" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="352" y="114" font-size="11.5" font-weight="700" fill="#0f172a">object (dev)</text>
  <text x="352" y="132" font-size="11" fill="#334155">0.14 s · 14.0 MB</text>
  <text x="352" y="146" font-size="10" fill="#64748b">.rts</text>

  <rect x="502" y="92" width="150" height="62" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="514" y="114" font-size="11.5" font-weight="700" fill="#0f172a">link --unproved</text>
  <text x="514" y="132" font-size="11" fill="#334155">0.07 s · 11.8 MB</text>
  <text x="514" y="146" font-size="10" fill="#64748b">total 0.32 s</text>

  <rect x="670" y="92" width="214" height="62" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="682" y="112" font-size="11.5" font-weight="700" fill="#0f766e">shipfast_rattle 129,832 B</text>
  <text x="682" y="130" font-size="11" fill="#0f172a">run 0.0003 s · RSS 12.0 MB</text>
  <text x="682" y="146" font-size="11" fill="#0f766e">35 checks, 0 failures</text>

  <text x="24" y="194" font-size="12" font-weight="700" fill="#b45309">2 · Contract proof — blocked</text>
  <rect x="16" y="204" width="420" height="110" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="30" y="226" font-size="12" font-weight="700" fill="#b45309">rattle contracts · AnTT proof</text>
  <text x="30" y="246" font-size="11" fill="#0f172a">Session term arena commit: Out of memory (os error 12)</text>
  <text x="30" y="264" font-size="11" fill="#0f172a">exit −6 · 4.3 s · RSS 269 MB · 27 GiB address space requested</text>
  <text x="30" y="283" font-size="11" fill="#334155">RLIMIT_DATA 2 GiB · RLIMIT_FSIZE 512 MiB · CPU 300 s</text>
  <text x="30" y="301" font-size="10.5" fill="#64748b">verdict: core.theorem 881 MB · std.theorem 864 MB &gt; 512 MiB</text>

  <rect x="456" y="204" width="428" height="110" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="470" y="226" font-size="12" font-weight="700" fill="#0f172a">Out of reach in this container</text>
  <text x="470" y="246" font-size="11" fill="#334155">The requires/ensures draft stays unverified on disk</text>
  <text x="470" y="264" font-size="11" fill="#334155">Upstream: compiler 16 GiB RAM · bootstrap 32 GiB, 12 cores, 4–6 h</text>
  <text x="470" y="283" font-size="11" fill="#334155">Official Bazel path fails with no gcc: Cannot find gcc or CC</text>
  <text x="470" y="301" font-size="10.5" fill="#64748b">The Bazel steps were replayed through the prebuilt rattle CLI</text>

  <rect x="16" y="332" width="868" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="354" font-size="11.5" fill="#0f172a">Result: 35 invariant checks pass in an unproved dev build · formal verification is not passed · rerun contracts on a 16 GiB machine</text>
  <text x="30" y="374" font-size="10.5" fill="#64748b">Source: shipfast-rattle/feasibility/05_compile_and_run.log · 06_proof_attempt.log · 06_contracts_attempt.log (2026-12-25); today only the binary was rerun</text>
  <defs>
    <marker id="arr1229en-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>Figure 2. Rattle's four compile steps and the blocked proof. Compilation in 0.32 s and 35 checks pass; the machine-checked proof stops at the memory limit.</figcaption>
</figure>

<!--code:deliverables/shipfast-3way-benchmark/shipfast-rattle/rattle_crate/src/main.rt · evaluate_gate-->
```rust
fn evaluate_gate(balance: i64, monthly_spent: i64, monthly_cap: i64) -> Gate {
    if balance < 1 {
        return Gate::InsufficientCredits;
    }
    if monthly_cap > 0 && monthly_spent >= monthly_cap {
        return Gate::MonthlyCapReached;
    }
    Gate::Allow
}

fn spend_balance(balance: i64, amount: i64) -> Option<i64> {
    if balance < amount { None } else { Some(balance - amount) }
}
```

## Rattle passed 35 invariant checks and stopped at the proof step

Rattle is an agent-oriented language Anthropic released on December 17. It pairs Rust syntax with `requires`/`ensures` contracts and checks them with the AnTT prover. For this comparison I compiled and ran the 225-line `main.rt` with a reproducible prebuilt rattle from the same commit (`3237c14`). The steps took 0.09 s for the interface, 0.02 s for bodies, 0.14 s for the dev object and 0.07 s for the link, 0.32 s in total. The binary is 129,832 bytes, runs in 0.0003 s at 12.0 MB peak RSS and reports 0 failures across 35 checks.

The trouble starts at the next step. `rattle contracts` died while AnTT committed its session term arena, with `Out of memory (os error 12)`, exit −6 after 4.3 s at 269 MB RSS. The container limits are `RLIMIT_DATA` 2 GiB, `RLIMIT_FSIZE` 512 MiB, 3.9 GiB of RAM and no swap. `verdict` needs `core.theorem` at 881 MB and `std.theorem` at 864 MB, both beyond the 512 MiB file limit. Upstream asks for 16 GiB of RAM for the compiler and 32 GiB, 12 cores and 4 to 6 hours for the bootstrap.

So the Rattle result reaches "35 invariant checks pass in an unproved dev build" and no further. Formal verification is not passed. The Rattle port is also not the HTTP server: it is 12 invariant functions, so porting the 42 scenarios was out of scope. The contract draft with `requires`/`ensures` sits in `draft_uncompiled/` without verification.

## What a rewrite has to keep is the answer from a gated side effect, not the speed

For this three-language comparison, the number that decides whether to ship is parity at 42/42, not the speed table. The backend handles gated side effects: a credit deduction on `/credits/consume` and a grant on `/webhooks/polar`. No balance means 402, the monthly cap means 402, a bad signature means 401, a duplicate event means no change. One gate moved incorrectly in a rewrite lets a user take credits for free or pay without receiving them.

So the 42 expectations were fixed before the rewrite and every new implementation was graded on producing the same status code and the same body bytes. Zero responses differed. In the Evals & FP/FN vocabulary, 42 scenarios are a minimal regression suite rather than a large evaluation set. They cover valid, error and boundary paths but are not an exhaustive proof. If one of the 42 breaks, an 85× speedup still does not make the rewrite shippable.

## What was rerun today and what was not

Today, December 29 between 08:41 and 08:44 KST, I ran `pytest` (24), `cargo test --release` (15), the parity harness (42/42), the benchmark rerun and the `shipfast_rattle` binary (35 checks). Before rerunning the benchmark I copied the December 25 `raw/bench_results.json` to `raw/bench_results_20261225.json` first.

The Rattle compile and the proof attempt were not rerun. The 0.32 s compile, the 129,832-byte binary and the AnTT out-of-memory line come from the December 25 logs (`feasibility/05_compile_and_run.log` and `06_proof_attempt.log`). What I reproduced today stops at running the binary that was already built. The scope is the 7-route backend core; the Next.js UI, Supabase Postgres and RLS, LLM streaming and AES-256-GCM encryption at rest exist in none of the three implementations.

<figure>
<img src="/blog/assets/2026-12-29/shipfast-core-en-1229.png" alt="Terminal capture: results run on 2026-12-29 at 08:41 KST. pytest 24 passed in 0.36s. cargo test --release reported 10 passed in lib, 4 passed in tests/api.rs and 1 passed in doc, for 15 passed. bench/run_scenarios.py printed PARITY: 42/42 scenarios identical (ALL MATCH). bench/run_bench.py measured python cold start median 223.41ms, warm 5927 req/s, p50 0.159ms, p95 0.220ms, peak RSS 50.6MB; rust cold 2.62ms, warm 10273 req/s, p50 0.090ms, p95 0.142ms, peak RSS 0.8MB. shipfast_rattle printed invariants: 35 checks, 0 failures. The December 25 report line lists 212.27 to 2.62ms, 49.9 to 0.94MB and 6,041.7 to 8,218.7 req/s." width="820" height="486" loading="lazy" decoding="async">
<figcaption>Figure 3. Tests, parity, benchmark and the Rattle invariant check run on 2026-12-29 at 08:41 KST.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

On December 29 at 08:41–08:44 KST I confirmed `pytest` 24 passed (0.36 s), `cargo test --release` 15 passed, `bench/run_scenarios.py` 42/42 identical, a fresh `bench/run_bench.py --requests 2000 --runs 3 --cold-runs 5` run and `shipfast_rattle` 35 checks, 0 failures. The December 25 report figures (212.27 → 2.62 ms, 81.0×; 49.9 → 0.94 MB, 53.0×; 6,041.7 → 8,218.7 req/s, 1.36×) and the Rattle compile time of 0.32 s are the record in `COMPARISON_REPORT.md` and the `feasibility/` logs.

</aside>

---

**References**

- Korean edition (same figures, Korean text): https://changgi.archives.ai.kr/blog/posts/shipfast-core-three-languages.html
- Earlier post — Is a Rust and Rattle Rewrite Really 25× Faster? (NextSAST three-language core): https://changgi.archives.ai.kr/blog/en/posts/nextsast-three-way-core.html
- Earlier post — If a Machine Proves the AI's Code, What Is Still Left to Trust? (Rattle formal verification): https://changgi.archives.ai.kr/blog/en/posts/rattle-formal-verification.html
- Standard Webhooks — signature specification (webhook-id, webhook-timestamp, webhook-signature): https://www.standardwebhooks.com/
- Anthropic Rattle repository: https://github.com/anthropics/rattle
