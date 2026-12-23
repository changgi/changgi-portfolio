---
title: After removing 12 false positives, how do we cut a 5,000-file scan from 64s
  to 14s?
slug: nextsast-scan-speedup
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/nextsast-scan-speedup.html
image: https://changgi.archives.ai.kr/blog/og/nextsast-speedup-en.png
status: drafted
generated_at: '2026-12-23T14:24:49+09:00'
---

A scanner that removes 12 false positives and gets faster sounds too good. We measured the cost first: +0.96 ms, inside noise. Then cProfile found the real bottleneck.

When a false-positive patch lands, teams usually argue about accuracy and skip the speed check. We timed both: the patch cost +3.35% on the golden corpus and −2.31% on a self-scan, a ±3.4% noise band. Then we profiled what was actually slow.

What we built:
• cProfile on 500 files showed L1 calling _is_comment for every line of every pattern and re-compiling regexes; Ultra ran finditer over the whole file per rule pattern. 171 active L1 rules, and non_code_lines was computed twice per file.
• After caching comment sets and compiled patterns, the golden corpus went 29.94 → 14.53 ms (−51.5%), the 213-file self-scan 15.65 → 13.76 s (−12.1%), and 5,000 files 64.02 → 49.43 s (−22.8%) with peak RSS 44.9 → 25.4 MB.
• --workers 4 file sharding brought 5,000 files to 14.15 s (3.49x, 353 files/s). All three corpus sizes kept the same finding digest SHA-256 before and after, single vs 4 workers; pytest 1,579 passed; CI success on run 51252253535.

Measure the accuracy patch's speed cost before optimizing. Cache repeated calls, shard by file, and pin finding identity with a digest so a speed-up cannot hide a detection change.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/nextsast-scan-speedup.html

#StaticAnalysis #Performance #cProfile #Multiprocessing #NextSAST
