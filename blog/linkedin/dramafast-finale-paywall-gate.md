---
title: The Finale Is Locked. What Stops a Viewer From Minting Their Own Coins?
slug: dramafast-finale-paywall-gate
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/dramafast-finale-paywall-gate.html
image: https://changgi.archives.ai.kr/blog/og/dramafast-finale-en.png
status: drafted
generated_at: '2026-12-29T09:16:51+09:00'
---

Episodes 1–3 are free. Episode 4 is locked behind 30 coins. Viewer-side writes to every wallet table are revoked, so the only way a coin exists is a signed webhook calling a service-role function.

DramaFast puts a 58.6 s AI-made finale behind a paywall: 30 coins, a KRW 9,900 series pass or VIP. The app ships its Supabase anon key to the browser, so any table with an INSERT policy would be a coin mint. I checked what closes that door and what keeps a retried Polar webhook from granting twice.

What we built:
• 8 drama tables have RLS on, 7 SELECT policies and 0 write policies; insert, update, delete and truncate are revoked from anon and authenticated. Writes go through 8 SECURITY DEFINER RPCs executable only by service_role.
• The Polar webhook verifies HMAC-SHA256 inside a ±300 s window, claims the event id in drama_polar_events, then grants under a unique ledger ref (polar:<order_id>). A replay returns duplicate_event or granted:false.
• Release gates on Dec 28: EP.04 58.6 s, 19 cuts, 15 subtitle cues, Whisper 15/15 (mean 0.951), loudness −15.6 LUFS, black 0, freeze 0, Vitest 47/47, NextSAST 0 findings, CI success. Today: 7 live URLs and Vitest 47/47 rechecked.

A paywall is a database permission problem before it is a UI problem. Close every write path, leave one service-role function per transaction, and make the payment webhook idempotent twice.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/dramafast-finale-paywall-gate.html

#Supabase #RLS #Paywall #Postgres #WebSecurity
