---
title: 'Retention Periods Are Not Clean Numbers: Turning 116 Spellings into a Records
  Disposition Engine'
slug: retention-disposition-engine
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/retention-disposition-engine.html
image: https://changgi.archives.ai.kr/blog/og/retention-en.png
status: drafted
generated_at: '2026-12-13T08:47:08+09:00'
---

A retention period field that says "3 years" where the law says ten does not look like a bug. It looks like a value. Twelve months later the record is gone.

Public records adjudication is usually described as a legal skill. In practice the first thing that breaks is vocabulary: one catalogue of legal retention minimums contains 116 different ways to spell a period.

What we built:
• In 10,084 rows of legal minimums, the parser reads 10,083. The one row it cannot read is left unread rather than guessed, and it surfaces as 'period unverified' on screen.
• A single ranking table once put '40 years' above 'permanent' because the scale mixed grade numbers with year counts. The fix moved permanent to 10^6 and put years, months, days and hours on one real-number scale.
• 50 records judged in one batch take 0.37 ms at the median over 200 runs; six repeated runs produce exactly one SHA-256 for the CSV export and one for the document export.

The expensive lesson is ordering. Run the statutory-minimum comparison after the length test and a record below the legal minimum passes through as an ordinary appraisal case. In an adjudication path, order is priority.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/retention-disposition-engine.html

#RecordsManagement #PublicSectorAI #Determinism #Archives #DataQuality
