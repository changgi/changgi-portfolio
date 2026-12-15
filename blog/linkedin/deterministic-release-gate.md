---
title: How Do You Prove a Gate Scored the Same File Twice?
slug: deterministic-release-gate
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/deterministic-release-gate.html
image: https://changgi.archives.ai.kr/blog/og/deterministic-release-gate-en.png
status: drafted
generated_at: '2026-12-15T09:37:06+09:00'
---

A score of 66.7 means nothing to a reviewer until you can show it was 66.7 yesterday too, and that nobody edited the file.

Agents now produce pages, reports and scores at a rate no one can re-check by hand. The moment you hand a machine's score to a reviewer, the questions change from 'what is the score' to 'prove it'.

What we built:
• Score the same file twice and compare the output with the timestamp stripped. Same sha256 or the claim of determinism is fiction.
• Chain each step to the previous one by hash and sign the chain with HMAC-SHA256. One edited score flips verification to FAIL and names the step.
• The gate never says 'passed'. It says pending-human and exits non-zero, because publishing is a person's decision, not the machine's.

A gate that scores everything teaches people to ignore gates. Three real pages scored 66.7, 33.3 and 0.0 today — the 0.0 was not a bad page, it was the wrong page for this gate.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/deterministic-release-gate.html

#Determinism #AuditTrail #AIAgents #PublicSector #ReleaseGates
