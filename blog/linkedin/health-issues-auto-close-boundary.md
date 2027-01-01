---
title: Three Monitoring Issues Opened Overnight. Why Did Only One Close Itself?
slug: health-issues-auto-close-boundary
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/health-issues-auto-close-boundary.html
image: https://changgi.archives.ai.kr/blog/og/health-boundary-en.png
status: drafted
generated_at: '2027-01-01T08:57:31+09:00'
---

At 10:59 KST on December 30, the korea-archive-mcp health workflow failed on four channels and opened a regression issue for foia. By the next morning two of the four failures were external and transient, the foia issue was a false alarm, and only one of the three open issues could close itself.

korea-archive-mcp monitors 43 archive sources with a daily GitHub Actions health run that opens auto-health issues. On Dec 30 the run failed on commons (cirrussearch-too-busy-error), nara (HTTP 429), i815 and ndl (HTTP 503), and the foia step opened #557 after reading a blocked response as a marker regression. On Dec 31 the three-way watchdog was wired into the workflow, too-busy joined the transient markers, and a degraded nrich index was reverted.

👉 Inline v5.2 treated every red row except archives as a failure without a recheck. scripts/health_watchdog.py (v5.3) had unit tests since Dec 7, but the GitHub App lacked workflows permission, so the step went in through the browser editor. Tests moved from 41 to 44 items, and the classification and retry budget suite passed 49.

👉 A Dec 31 06:26 manual run produced 42 rows (35 green, 6 red, 1 blocked), 4 warning lines, and 3 failures outside the base list: i815, oldnews, ndl. foia answered 0 and 2 hits on two queries at 05:50 and #557 closed at 06:08.

👉 nrich was rolled back to 30,647 records with ksm still returning a 48-byte empty body, so #555 stays open until a clean harvest; #552 stays open for a person to decide how external HTTP 503 from i815 and ndl should be classified.

Auto-close needs a measured recovery, not a timeout. A block or a transient earns a warning, a structural regression fails at once, and a policy change stays with a person.

🔗 Full post (EN): https://changgi.archives.ai.kr/blog/en/posts/health-issues-auto-close-boundary.html
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/health-issues-auto-close-boundary.html
🔗 korea-archive-mcp: https://github.com/changgi/korea-archive-mcp

#Observability #GitHubActions #Evals #MCP #IncidentManagement
