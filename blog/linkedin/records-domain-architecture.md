---
title: “How Long Must This Record Be Kept?” How a Records Domain Decided the Architecture
slug: records-domain-architecture
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/records-domain-architecture.html
image: https://changgi.archives.ai.kr/blog/og/domain-arch-en.png
status: drafted
generated_at: '2026-12-19T07:16:49+09:00'
---

A question I hear at every records-management workshop: “How long must this record be kept?” The legal disposition table holds 116 different spellings of the answer. Answering it took five tools and 239 repositories.

Records management allows no missing record and no misread character. Retention periods arrive in 116 spellings, a portal block can come back as HTTP 200, and an empty lacuna invites a plausible guess. Each of those constraints decided a piece of the architecture.

What we built:
• 116 retention spellings and 10,084 catalog rows became a parser and a verdict engine: bounds 35/35, batch 183/183, 50-row batch p50 0.369 ms, with “hold” kept as a valid third verdict.
• A no-egress rule became a browser-only boundary: 20,000 rows masked in 1.3 s, 231 alerts, 0 bytes out. On December 19 the kofiu-harness suite passed 527 checks, and 50,000 synthetic transactions alerted in 5.41 s.
• My own 239 repositories returned 22,562 findings from my own scanner. Fixing the scanner first cut that to 2,821 while real findings moved from 70 to 71.

Write down what a gate can answer and what it cannot. A hold is a verdict, and a check without a date is only a claim.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/records-domain-architecture.html

#RecordsManagement #Architecture #ZeroTrust #MCP #PublicSector
