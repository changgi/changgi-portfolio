---
title: When an Archive Returns 429, Our Test Suite Calls It Our Bug
slug: channel-failure-attribution
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/channel-failure-attribution.html
image: https://changgi.archives.ai.kr/blog/og/channel-failure-attribution-en.png
status: drafted
generated_at: '2026-12-15T09:37:06+09:00'
---

Five tests failed this morning. The parser was fine. One institution had answered 429, and our suite filed that under our own name.

A red test suite is only useful if the red means you. Fan out to dozens of external APIs and most reds are somebody else's outage — which is exactly how a real regression gets ignored for a week.

What we built:
• Sort every failure into three kinds: refused (403/WAF), transient (timeout, budget), and ours. Only the third gets fixed today.
• Count blocks in their own column, and only when the service tells the truth and offers an alternate route. Size, forbidden patterns and JSON truncation are still checked inside a block.
• 12s timebox, 10.5s retry budget, 1.2s minimum attempt. A retry longer than the box turns every failure into 'delayed' and loses the channel's name.

The three buckets had no slot for HTTP 429, so it fell into 'ours'. 181 cases: 156 pass, 7 blocks, 13 warnings, 5 errors — all 429. Precision, not recall, is where an eval signal rots.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/channel-failure-attribution.html

#MCP #Observability #Testing #AIAgents #PublicData
