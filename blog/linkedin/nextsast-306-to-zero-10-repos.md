---
title: 306 Findings Down to Zero. How Many Were Real Vulnerabilities?
slug: nextsast-306-to-zero-10-repos
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/nextsast-306-to-zero-10-repos.html
image: https://changgi.archives.ai.kr/blog/og/nextsast-306-en.png
status: drafted
generated_at: '2026-12-31T09:23:05+09:00'
---

NextSAST reported 306 findings across 10 repositories at 05:41 and 06:03 KST on 2026-12-31. By 06:41 the same scan returned 0 in all 10. Five repos got real code fixes. The other 272 lines carry a nextsast:ignore marker with a reason written on each line.

A static scan returned 306 findings across 10 repositories, including 18 CRITICAL and 193 HIGH. The easy way to reach zero is to silence the tool. This run went the other way: fix what is a real defect, and for the rest write down on each line why it is safe, in a marker the scanner reads (nextsast:ignore).

What we built:
• 306 findings -> 0 in 10 repos (215 in 6 repos + 91 in 4), rescanned from a fresh clone of main. Real code fixes: 3 XSS in lecpage-qr-sync (escapeHtml/escape on slide title, image and room code), 2 unverified downloads in kyle-song (download_verified with streaming SHA-256), CORS allowlist and AIBOM.md in nara-ai-project, server-side systemPrompt plus a CORS regex in openclaw-framework, pip==26.3.1 in archives-law-chatbot.
• 143 of the 306 findings (46.7%) came from one rule, KR-GOV-KISA-1-04-XSS-001, which flags any innerHTML assignment regardless of value source. Each line needed its value source checked. The work added 272 nextsast:ignore lines across 8 repos, each with a concrete reason.
• Zero is a statement about this rule set (L1 + Ultra, L2/L3 off), not a penetration test. The ignore reasons are the author's claim; if the value source changes, the marker has to be revisited.

A zero-finding report is only as strong as the reason written on each silenced line.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/nextsast-306-to-zero-10-repos.html

#Security #StaticAnalysis #XSS #Triage #NextSAST
