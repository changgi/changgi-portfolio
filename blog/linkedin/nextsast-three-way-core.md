---
title: Is a Rust and Rattle Rewrite Really 25× Faster? — 1,015 Identical Findings
  Across Three Languages
slug: nextsast-three-way-core
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/nextsast-three-way-core.html
image: https://changgi.archives.ai.kr/blog/og/threeway-core-en.png
status: drafted
generated_at: '2026-12-26T09:04:29+09:00'
---

A security scanner, written three times in Python, Rust and Rattle, returned the same 1,015 findings on 5,000 files. Scan time dropped from 7.973 s to 0.328 s.

On Dec 25 we ported the shared core of NextSAST, 21 rules and 119 patterns, three ways. On the morning of Dec 26 we re-ran all three on the same 5,000-file corpus and compared speed, memory and findings.

👉 Same result first: all three returned the same 1,015 findings with identical SHA-256 fingerprints. Rust scan 7.973 to 0.328 s (24.3×), wall 8.185 to 0.403 s (20.3×), peak RSS 22.4 to 10.3 MB. Four workers made Python 3.06× faster and Rust 2.27× slower on this 8.58 MB corpus.

👉 Rattle: the real compiler built a 217,176 B dev binary in four steps and matched 1,015 of 1,015. Its contracts step stopped opening the AnTT term arena, 27 GiB address space by default against a 2 GiB process cap. Formal verification has not passed yet.

👉 Scope stays apart: the 21-rule core is 15% of the 141 Ultra rules. The full Python core at 50.667 s and the full CLI at 132.99 s cover different work, so they are not used to claim 123× or 324×.

🔗 Full post: https://changgi.archives.ai.kr/blog/en/posts/nextsast-three-way-core.html
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/nextsast-three-way-core.html
🔗 anthropics/rattle: https://github.com/anthropics/rattle

#Rust #Rattle #StaticAnalysis #Benchmark #FormalVerification
