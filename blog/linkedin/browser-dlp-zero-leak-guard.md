---
title: What Can a Browser Extension Catch Before Employees Paste Into an AI Chat?
slug: browser-dlp-zero-leak-guard
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/browser-dlp-zero-leak-guard.html
image: https://changgi.archives.ai.kr/blog/og/zero-leak-dlp-en.png
status: drafted
generated_at: '2026-12-23T09:03:12+09:00'
---

Banning generative AI at work pushes employees onto personal phones. Opening it without guardrails turns one hurried Ctrl+V into a data leak. Zero-Leak AI Guard v1.1.0 intercepts sensitive fields right above the chat box—with zero outbound prompt bytes.

Server-side DLP proxies are too heavy for small teams, while browser extensions that call external APIs to scan prompts create a second leak path.

What we built:
• Zero-byte local boundary: content.js (439 lines), detector.js (479 lines), and masker.js (166 lines) scan and replace 13 sensitive types (national IDs, Luhn cards, bank accounts, API keys, private IPs) entirely in browser memory.
• 95/95 automated audit: running tools/verify_manifest.py today confirmed 95 passes and 0 failures—permissions limited strictly to ['storage'], CSP script-src 'self', zero XHR/WebSocket/eval, and a single fetch helper inside license.js.
• Reversible workflow + Polar.sh Pro: pseudonym tokens ([ID_1]) live only in chrome.storage.session (max 500 entries, wiped on browser close), while Pro adds 4 compliance presets, unlimited regex rules, and 0-raw-text audit logs.

A privacy extension earns trust through its manifest and network audit, not marketing copy. Keep prompt egress at zero bytes and prove it in CI on every package.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/browser-dlp-zero-leak-guard.html

#BrowserDLP #ZeroLeak #ManifestV3 #PrivacyEngineering #PolarSh
