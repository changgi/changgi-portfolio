---
title: When a Scan Excludes Tests and Data Dumps, How Many Real Findings Vanish With
  Them?
slug: excluded-findings-relabeled
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/excluded-findings-relabeled.html
image: https://changgi.archives.ai.kr/blog/og/fn-ledger-en.png
status: drafted
generated_at: '2026-12-23T09:03:12+09:00'
---

A security scan dropped 614 findings when it excluded tests and data dumps. How many findings worth a look went with them?

On December 17 the file policy left 83 worth-looking findings under that day's 31-rule label table. Today I re-tallied the same 614 findings with the 69-rule table. The number is 130.

👉 Same data, two rulers: FP confirmed 57 · FP likely 245 · review needed 82 · true (low) 48 · unclassified 182. Worth a look today: 130 (21.2%), on December 17: 83 (13.5%).
👉 After 4 verdicts on 2,856 findings: FP confirmed 42, FP likely 1,753, review needed 650, true (low) 56, informational 325, unclassified 30 (1.1%). Recall stays unmeasured because the denominator is unknown.
👉 Today's checks: 337 + 25 = 362 regression tests passed; L1 171 rules, Ultra 141, multilingual 19 (331 distinct rule IDs), 1,529 tests collected; 7 full runs re-tallied from 1,673 raw JSON files.

An FP/FN evaluation is a measuring instrument. Version its label table, keep the policy-OFF run beside the policy-ON run, and re-tally the excluded set every time the table grows.

🔗 Full write-up: https://changgi.archives.ai.kr/blog/en/posts/excluded-findings-relabeled.html
🔗 NextSAST: https://github.com/changgi/nextsast
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/excluded-findings-relabeled.html

#StaticAnalysis #FalsePositives #SecurityScanning #Evals #NextSAST
