---
title: My Scanner Flagged 22,562 Findings in My Own Repos. I Fixed the Scanner First.
slug: my-scanner-flagged-22562
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/my-scanner-flagged-22562.html
image: https://changgi.archives.ai.kr/blog/og/scanner-fix-en.png
status: drafted
generated_at: '2026-12-18T08:57:33+09:00'
---

My own static analyzer returned 22,562 findings across 239 of my repositories. The first thing I fixed was the analyzer.

A scanner built in-house is judged by its own output. One rule matched 232 of 239 repositories because the pattern lacked a word boundary, and a rule meant to catch leaked secrets flagged the GitHub Actions syntax that hides them, which teaches developers to switch the tool off.

What we built:
• First pass over 239 repositories: 22,562 findings, of which 6,932 were confirmed false positives and 6,483 were informational; the 70 real findings and 527 context-dependent ones barely moved after the first patch.
• Raising the rule set from 66 to 171 took five repositories from 523 to 8,060 findings, and 95 percent of the increase was defects in the new rules themselves; after fixing 28 of them the same five repositories landed at 573.
• Changing the file policy removed 614 findings, including 83 that a human should look at, so policy and rule changes were measured in separate runs instead of one total.

A scan report needs two lines, what fell and what stayed, because a total that only goes down can be hiding findings you stopped measuring.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/my-scanner-flagged-22562.html

#SAST #AppSec #FalsePositives #StaticAnalysis #Engineering
