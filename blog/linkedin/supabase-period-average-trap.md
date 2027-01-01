---
title: Delete Every File and the Cycle Average Is Still 2.4 GB. What Actually Stops
  the 402?
slug: supabase-period-average-trap
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/supabase-period-average-trap.html
image: https://changgi.archives.ai.kr/blog/og/supabase-average-en.png
status: drafted
generated_at: '2027-01-02T05:24:03+09:00'
---

At 04:03 KST on Jan 2, the Supabase free org changgigo showed 2.542 / 1 GB (254%). Nothing had been uploaded for six days. Deleting every file would still leave the cycle average at about 2.4 GB on Jan 3, the day the grace period ended.

Storage had not changed since 01:10 KST on Dec 27, when 3,351 objects (5.13 GiB) went in during one 4-minute batch. The dashboard's 1.40, 1.68, 2.31, 2.54 GB was a time-weighted average over the Dec 21 to Jan 21 billing cycle catching up to the real storage. Deleting could not bring that average under 1 GB in time.

👉 A cycle average does not fall when you delete. Wiping all 5.13 GiB on Jan 2 leaves about 2.4 GB on Jan 3, still over the 1 GB limit; deleting only audio leaves about 2.6 GB. Supabase's Fair Use Policy returns 402 to every project in the org, and pausing or deleting a project does not remove usage already accumulated.

👉 Between 04:26 and 04:33 KST I transferred shipfast-ai and open-go-kr-archive to the existing changgi Pro org. The dialog warned +$10 per month per project. changgi Pro went from 3 to 5 active projects, changgigo to 0 active and 7 paused, and Database size dropped to 0 / 500 MB.

👉 Nine live responses returned 200 after the transfer: musicfast home 159,547 B, a 302 to a signed URL then 200 for a 4,326,656-byte stream, health tracks 1117, shipfast home 112,571 B, and open-go-kr-archive with about 491,383 documents. The projected bill on Jan 29 went from $49.09 to $68.70.

Check whether a quota number is a current total or an average over the period before you decide to delete. When the average is the limit, deleting cannot clear it in time.

🔗 Full post (EN): https://changgi.archives.ai.kr/blog/en/posts/supabase-period-average-trap.html
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/supabase-period-average-trap.html
🔗 Previous audit (5.38 GB): https://changgi.archives.ai.kr/blog/en/posts/supabase-5gb-quota-audit.html

#Supabase #CloudCost #Quota #Operations #Postmortem
