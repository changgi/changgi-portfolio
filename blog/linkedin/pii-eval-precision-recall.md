---
title: Mask 100% of Accounts and You Over-Redact 227 Business Numbers
slug: pii-eval-precision-recall
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/pii-eval-precision-recall.html
image: https://changgi.archives.ai.kr/blog/og/pii-eval-en.png
status: drafted
generated_at: '2026-12-16T08:46:54+09:00'
---

We chased 100% recall on a financial PII masker—and watched it erase 227 legitimate business registration numbers.

Teams often measure DLP redaction by missed PII alone, then wonder why analysts bypass the tool when over-redaction strips away business IDs and agency phone numbers.

What we built:
• Benchmarking 300 synthetic docs (1,961 cells) took 0.05s (6,420 docs/s), and 6 practice .xlsx files (52 rows) completed end-to-end in 1.39s.
• Formatted accounts, RRNs, and phone numbers reached 100.0% recall, yet dropped to 71.5%–79.5% precision because 227 non-PII numbers were over-redacted.
• Rather than hiding blind spots, our eval table isolates unseen memo-only names (65) and separator-free accounts (73) as explicit 0.0% rows for downstream review.

An eval suite earns trust by exposing both over-redaction and blind spots in the same table, not by averaging them away.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/pii-eval-precision-recall.html

#AIEvals #DataLossPrevention #RegulatedAI #PrivacyEngineering #LLMOps
