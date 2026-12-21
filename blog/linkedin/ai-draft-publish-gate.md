---
title: What Does a Publishing Gate Catch in an AI-Written Official Draft?
slug: ai-draft-publish-gate
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/ai-draft-publish-gate.html
image: https://changgi.archives.ai.kr/blog/og/ai-draft-gate-en.png
status: drafted
generated_at: '2026-12-21T09:16:44+09:00'
---

An 819-character AI-style official draft went through the kofiu-harness publish gate: 16 blocking S1 findings. After 15 auto-fixes, 3 S1 stayed, and 10 AI-style hits went on a human rewrite list. What did the gate catch?

👉 101 rules (89 proofreading + 12 AI style), 44 auto-fixes, 13 protected spans for masking tokens, statute citations, dates, acronyms and URLs. AI-style rules are S2/S3, never S1.
👉 Manuscript S1 16 / S2 13 / S3 5. Auto-fix fixed 15, leaving an unmatched bracket, a double passive and a missing space after a period. A broken .doc sample failed D01 (no BOM), D05 (leftover markup) and D07 (no approval line).
👉 A 5-page STR draft PDF passed L01-L10: A4 210.2 x 297.3 mm, narrowest margin 15.1 mm, 1 embedded font, page numbers 5/5, 0 empty pages. 58 gate checks and 527 total checks passed.

It runs offline with no model call: same input, same verdict. In regulated and on-prem settings that is the point.

🔗 Write-up: https://changgi.archives.ai.kr/blog/en/posts/ai-draft-publish-gate.html
🔗 Public portal: https://kofiu.archives.ai.kr/harness/
🔗 Earlier tool guide: https://changgi.archives.ai.kr/blog/en/posts/seven-tools-field-guide.html

#PublicSectorAI #DocumentQA #DeterministicGates #AIWriting #KoFIU
