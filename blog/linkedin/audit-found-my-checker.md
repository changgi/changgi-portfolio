---
title: All 39 Pages Returned 200. My Auditor Reported Four Broken Links
slug: audit-found-my-checker
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/audit-found-my-checker.html
image: https://changgi.archives.ai.kr/blog/og/audit-check-en.png
status: drafted
generated_at: '2026-12-17T09:07:47+09:00'
---

My site-wide audit found four broken links this morning. All four were bugs in the auditor itself.

Teams trust a broken-link count without asking how the checker classifies an unreachable URL. A missing path encoding turns a live page into a phantom failure, while a build check that scans only href never sees a dead og:image.

What we built:
• 39 sitemap pages and 39 og:image cards all returned HTTP 200; sixty-six internal paths were crawled separately.
• Four Korean-named asset paths failed only because the script skipped percent-encoding, and an exception became status 0, which the report then counted as a broken link.
• Six social cards had been 404 for three weeks because build_blog.py verifies href attributes but never meta content, so a fully green build said nothing about them.

Split unreachable from missing in the report, and put src and meta content into the scan; that turns a lying audit into a useful one.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/audit-found-my-checker.html

#Auditability #Observability #WebOps #OpenGraph #Engineering
