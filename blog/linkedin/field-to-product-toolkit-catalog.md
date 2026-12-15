---
title: How One-Off Field Scripts Became a 48-Skill Catalog Without External CDNs
slug: field-to-product-toolkit-catalog
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/field-to-product-toolkit-catalog.html
image: https://changgi.archives.ai.kr/blog/og/toolkit-en.png
status: drafted
generated_at: '2026-12-16T08:46:54+09:00'
---

We stopped copying old automation scripts across folders and compiled 48 skills and 22 engines into one zero-CDN catalog.

One-off scripts mix workflow rules, model pricing, and machine-specific paths in one file—so the next project ends up rewriting everything from scratch.

What we built:
• ai-dev-toolkit v3.58.0 indexes 48 skills (32 runnable, 16 guides) separately from 22 engines (11 offline, 12 zero-cost) and 14 local libraries.
• build_catalog.py compiles both JSON registries into a single self-contained HTML page with zero external CDNs for air-gapped or offline inspection.
• route_model.py doctor verifies 5 routing checks with 0 problems, keeping docs and live counts aligned.

Field-to-product engineering starts when you decouple what a workflow requires from which engine pays for or runs it.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/field-to-product-toolkit-catalog.html

#FieldToProduct #AIAgents #PlatformEngineering #DeveloperTools #Automation
