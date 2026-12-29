---
title: If You Rewrite the Same Backend in Python, Rust and Rattle, What Actually Gets
  Faster?
slug: shipfast-core-three-languages
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/shipfast-core-three-languages.html
image: https://changgi.archives.ai.kr/blog/og/shipfast-core-en.png
status: drafted
generated_at: '2026-12-29T09:16:51+09:00'
---

42 requests, three languages, zero byte differences. Cold start fell from 223.41 ms to 2.62 ms; peak RSS from 50.6 MB to 0.83 MB. Warm throughput moved only 1.73×.

The ShipFast AI domain is a wallet: plans grant 500, 1,000 or 2,500 credits, a Polar webhook signs every grant with HMAC-SHA256 inside a ±300 s window, and a consume request must answer 402 when balance or the monthly cap runs out. I rebuilt those 7 routes in Python FastAPI, std-only Rust and Rattle, then sent the same 42 requests to each.

What we built:
• Parity: 42/42 scenarios returned identical status codes and body bytes, including duplicate webhook events, a tampered body (401) and a 301 s stale timestamp (401).
• Speed (Dec 29 rerun): cold start 223.41 → 2.62 ms (85.3×), peak RSS 50.6 → 0.83 MB (60.8×), warm 5,927.5 → 10,272.9 req/s (1.73×). The Dec 25 run measured 81.0×, 53.0× and 1.36×.
• Rattle compiled 225 lines in 0.32 s to a 129,832 B binary and passed 35 invariant checks. The contract proof ran out of memory under a 2 GiB limit, so formal verification is not passed.

A rewrite is safe only when every gated side effect answers byte for byte as before. Fix the 42 expectations first and treat the speed table as the second question.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/shipfast-core-three-languages.html

#Rust #Rattle #FastAPI #Benchmark #Evals
