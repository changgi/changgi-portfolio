---
title: 'Zero-Leak Architecture for Public-Sector AI: Bridging Air-Gapped Legacy Systems
  with Model Context Protocol (MCP)'
slug: zero-leak-mcp-architecture
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/zero-leak-mcp-architecture.html
image: https://changgi.archives.ai.kr/blog/og/zero-leak-en.png
status: drafted
generated_at: '2026-12-12T09:28:44+09:00'
---

Twice in December a public official asked me whether it was safe to paste an Excel sheet into an AI chat.
My answer is always the same: don't paste it. Make pasting unnecessary.

Korea's administrative and financial networks are physically separated. The usual answer — 'so do not use cloud LLMs' — leaves the team with nothing. The real question is which path the original data takes.

What we built:
• The browser is the boundary: 20,000 rows masked and analysed in 1.1–1.45 s with 0 bytes sent out, measured by a meter that wraps fetch, XHR and sendBeacon.
• Consistent pseudonyms (#A01, #R01) keep the same person linked across bank files, while the restore map never leaves the machine.
• A 43-institution MCP gateway adds an allowlist, a 12 s timebox, a 6 h cache and 60 requests/min — and reports a WAF block as 'unverified' instead of zero results.

The most useful lesson came from a block that arrived as HTTP 200 with a 1,751-byte error page. We stopped reading it as 'zero results'. We did not try to bypass it.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/zero-leak-mcp-architecture.html

#MCP #AIAgents #PublicSectorAI #PrivacyEngineering #Archives
