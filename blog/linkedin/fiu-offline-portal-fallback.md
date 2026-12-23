---
title: When Screen Sharing Failed 44 Minutes Into a Live Class of 50 Civil Servants
slug: fiu-offline-portal-fallback
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/fiu-offline-portal-fallback.html
image: https://changgi.archives.ai.kr/blog/og/fiu-fallback-en.png
status: drafted
generated_at: '2026-12-23T09:03:12+09:00'
---

Forty-four minutes into a live generative AI class for 50 civil servants at Korea's Financial Intelligence Unit, the government video conferencing client refused to share my browser screen. Here is the offline fallback architecture that kept the two-hour workshop intact.

Public and financial-sector workshops routinely fail when presenters assume live browser demos will survive older video-conferencing clients, strict firewalls, and network isolation.

What we built:
• Dual-track prep: alongside the 47-slide web deck, I built a 53-slide, 66.3 MB offline PPTX holding 41 full-bleed 1920x1080 captures, 6 live kofiu-harness screenshots, and 6 embedded MP4 demos (0.18 MB to 22.25 MB).
• Zero-byte browser portal: when sharing failed at 14:44 KST, the organizer directed attendees to kofiu.archives.ai.kr/?lang=ko via QR and chat so they could run the client-side R1–R13 analyzer locally without sending files to any server.
• Verified completion: 50 unique attendees (49 learners plus instructor), 11 simultaneous quiz answers at 15:03 KST (correctly confirming 0-byte local processing), and self-paced portal practice recognized through 16:00 KST.

Live demos shine only when the network cooperates. Turning field constraints into a self-contained offline deck and a zero-byte client-side portal turns a potential cancellation into a repeatable delivery pattern.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/fiu-offline-portal-fallback.html

#FieldEngineering #PublicSectorAI #OfflineFirst #ZeroByteDLP #FIU
