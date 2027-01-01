---
title: The Gate Is in 61 of 62 Repos. Why Did the Secret Scan Fail Only on Dependabot
  PRs?
slug: gate-61-of-62-dependabot-gitleaks
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/gate-61-of-62-dependabot-gitleaks.html
image: https://changgi.archives.ai.kr/blog/og/gate-61-62-en.png
status: drafted
generated_at: '2027-01-02T05:24:03+09:00'
---

At 04:38 KST on Jan 2 I merged six draft pull requests and the gate pair went from 57 of 62 repositories to 61 of 62. The same night, the secret scan inside dependabot pull requests had been failing in two private repos: 15 red runs, one error, Resource not accessible by integration.

Five dependabot PRs in korus-records (#7-#9) and kyle-song (#7-#8) failed across their ci, deploy and security workflows. The default GITHUB_TOKEN on a private repo grants only Contents, Metadata and Packages read, and a dependabot-triggered pull_request run gets that read-only token.

👉 gitleaks-action v3 calls GET /repos/{owner}/{repo}/pulls/{n}/commits unconditionally at line 161, before the GITLEAKS_ENABLE_COMMENTS check at line 187, and that call needs pull_requests: read. Push runs on the same branch pass because the action makes no API call on push. The v2 and v3 actions fail the same way, and a public repo ran the same v3 green.

👉 The fix is read access, not write. job-level permissions {contents: read, pull-requests: read} on the CI and security workflows, plus one pull-requests: read line under the top-level contents: write in the deploy workflow. Eleven lines per repository across three workflows. A leak still fails the job through the summary, SARIF artifact and exit code 1.

👉 On the merge side, only kara-project #2 was refused: a 3-way merge changed the CI workflow that another merged PR had already touched, so the GitHub App lacked workflows permission. It was finished in the owner's browser session. All four mains now carry the gate self-test harness, blob 44ad24f4, 19,316 bytes.

A green check on push says nothing about the pull_request event, and one missing read scope fails closed. Give the token the exact scope the action names in its error.

🔗 Full post (EN): https://changgi.archives.ai.kr/blog/en/posts/gate-61-of-62-dependabot-gitleaks.html
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/gate-61-of-62-dependabot-gitleaks.html
🔗 Previous post (57 of 58): https://changgi.archives.ai.kr/blog/en/posts/gate-selftest-21-repos-57-of-58.html

#GitHubActions #CICD #Dependabot #Security #Permissions
