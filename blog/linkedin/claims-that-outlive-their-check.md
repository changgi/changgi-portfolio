---
title: The Slide Says 417 Tests Pass. How Many Pass Today?
slug: claims-that-outlive-their-check
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/claims-that-outlive-their-check.html
image: https://changgi.archives.ai.kr/blog/og/claims-drift-en.png
status: drafted
generated_at: '2026-12-17T09:07:47+09:00'
---

Our lecture deck promises 417 passing tests. This morning the same command printed 526, and no test failed.

Teams treat a green regression suite as proof that the numbers in their decks are still accurate. The suite compares code with code, while the slide compares a sentence with reality, so drift stays invisible until someone recounts by hand.

What we built:
• Thirty claim-integrity checks passed: 13 numbered rules, 16 variants, 32 thresholds, 7 statutes, 63 articles, 13 verbatim quotes, and 3 agency presets linking 23/23, 3/3 and 3/3 alerts to cited provisions.
• The live portal still shows 417/417 while run_all_tests prints 526, and the page's own itemization adds up to 347, so three totals describe the same system.
• A 20-line script that parses the measured total and the page's N/N figure exits 1 today, turning a stale sentence into a failing check instead of a memory.

Numbers stay true when the page reads them from the run, and a pre-commit comparison fails when the two disagree.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/claims-that-outlive-their-check.html

#AIEvals #Auditability #RegulatedAI #PublicSectorAI #Engineering
