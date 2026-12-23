---
title: After 74 Release Gates, Trusting an Agent Came Down to Writing a Failure List
slug: agent-retro-failure-list
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/agent-retro-failure-list.html
image: https://changgi.archives.ai.kr/blog/og/agent-retro-en.png
status: posted
generated_at: '2026-12-24T07:33:32+09:00'
posted_at: '2026-12-24T07:37:32+09:00'
linkedin_url: https://www.linkedin.com/feed/update/urn:li:share:7541632526541582336/
---

After 74 release gates, what did we actually trust an AI agent on? A list of everything that failed.

We closed stage 73 of Doc AI RAG Ops on Dec 24: 1,657 of 1,660 tests passing, 96.38% coverage. NextSAST re-measured its org-wide scan from 22,562 findings down to 2,856.

👉 Failure list as a metric: NextSAST scanned 239 repositories and returned 22,562 findings. A verdict table showed 96.5% were engine bugs. After five fixes and repeated re-scans on the same corpus, findings fell to 2,856, confirmed false positives 6,932 → 137, and true positives stayed 70 → 71.

👉 One failure type, one gate per stage: stage 70 held RBAC at 1.0 and 78 golden items at zero regression. Stage 73: 1,660 total, 1,657 passed, 280 files, destructive tool calls without approval 0, OCR severe 84.5247 sent to a review queue.

👉 Judge how the answer was built: at the same 50% mean, pass@2 was 83.3% while pass^2 was 16.7%. A judge that picked the first slot 100% of the time was rejected. A 300-document PII benchmark showed 100% account recall beside 227 over-redactions.

🔗 Full retrospective: https://changgi.archives.ai.kr/blog/en/posts/agent-retro-failure-list.html
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/agent-retro-failure-list.html

#AIagents #ReleaseGates #Evaluation #RecordsManagement #Retrospective
