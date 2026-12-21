---
title: When an Agent Writes Detection Rules, Who Verifies Them?
slug: agent-detection-rule-gate
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/agent-detection-rule-gate.html
image: https://changgi.archives.ai.kr/blog/og/det-rule-gate-en.png
status: drafted
generated_at: '2026-12-21T09:16:44+09:00'
---

A Google Cloud blog says its Detection Engineering agent can test and ship a detection rule in under 30 minutes. When an agent writes the rule, who proves it will not spam you with false positives?

👉 325 rule definitions measured: L1 171 + Ultra 154 (overlap 0). A commit once called "171" the Ultra count; the doc-sync gate now flags that as stale.
👉 337 FP/TP pair tests in 0.41 s: zero false positives on clean code and the true detection still firing. Full suite: 1,396 passed, 2 skipped (1,398 collected).
👉 The gate checks itself: 4/4 mutation tests (severity flipped in 34 places, a rule module deleted), doc sync 5/5, and a SHA-256 audit chain caught a one-character tamper at entry #2.

The Google Cloud figures (42% fewer false positives, 98% faster MTTI, 319% ROI) are customer and IDC numbers cited in its blog. The NextSAST numbers above are mine, measured on December 21.

🔗 Write-up: https://changgi.archives.ai.kr/blog/en/posts/agent-detection-rule-gate.html
🔗 Repo: https://github.com/changgi/nextsast
🔗 Source post (Google Cloud): https://cloud.google.com/blog/products/identity-security/google-is-named-a-leader-in-the-2026-gartner-magic-quadrant-for-siem

#DetectionEngineering #SIEM #StaticAnalysis #FalsePositives #NextSAST
