---
title: 'Seventeen Milliseconds Behind the Presenter: Turning Course Material into
  a Lecture Site and Wiring the Room with One QR Code'
slug: live-lecture-sync
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/live-lecture-sync.html
image: https://changgi.archives.ai.kr/blog/og/lecture-sync-en.png
status: drafted
generated_at: '2026-12-14T08:49:49+09:00'
---

A presenter advances to slide 12. The projector follows. The paper in the audience's hands does not.
We replaced the paper with a room, and the room now moves in 17 milliseconds.

Every lecture has the same broken moment: the presenter moves on, half the room is still looking for the page. Sharing a PDF over a projector does not fix attention, and a slide deck exported to images cannot be searched, summarised, or turned into a report afterwards.

What we built:
• Course files in five formats (PDF, PPTX, DOCX, HWP, HWPX) become one deck, then a lecture site. A QR code puts a phone into a room; the presenter's page advance reaches the audience in p50 17 ms, p95 19 ms over 30 rounds on the public relay.
• The relay holds one state object per room (page, mode, revision, spot) and sends the same snapshot to everyone including the presenter. A joiner receives the current snapshot rather than a replay of past events, so a lost message cannot desynchronise the room.
• The same state travels over WebSocket or Server-Sent Events, so a blocked upgrade does not end the lecture; and when the deployed relay is an older build, the app folds the highlight signal into the 120-character announcement channel it already forwards.

Synchronisation quality is not the average latency. It is what happens when someone joins late, drops for ten seconds, or meets a server that does not know the new signal. Design for those three, and the happy path takes care of itself.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/live-lecture-sync.html

#WebSockets #ServerSentEvents #EdTech #SystemDesign #PublicSector
