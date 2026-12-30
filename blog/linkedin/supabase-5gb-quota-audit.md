---
title: The Dashboard Said 1.63 GB. Why Was the Real Supabase Storage 5.38 GB?
slug: supabase-5gb-quota-audit
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/supabase-5gb-quota-audit.html
image: https://changgi.archives.ai.kr/blog/og/supabase-quota-en.png
status: drafted
generated_at: '2026-12-30T09:11:14+09:00'
---

The Free Supabase dashboard said 1.63 GB against a 1 GB cap. Listing every object returned 3,351 files and 5.38 GB, all of it the MusicFast catalogue. The dashboard number was a period average.

Supabase flagged the Free org changgigo at 163% of its Storage quota ahead of a grace period ending Jan 28, 2027. The dashboard read 1.631 GB. I listed every object through the Storage API and got 3,351 files, 5.38 GB, all of it the MusicFast music catalogue. The dashboard shows a time-weighted average for the billing cycle, which started six days before the upload.

What we built:
• Real storage: 3,351 objects, 5.376 GB. musicfast-audio 1,117 files, 4,691.6 MiB (91.5%), previews 358.3 MiB, covers 77.0 MiB. A 1:1 check against music_tracks found 0 orphans and 0 missing paths, so there was nothing safe to delete.
• Database: changgigo is at 0.711/0.5 GB. One project, open-go-kr-archive, holds 678.39 MB: documents 587 MB and files 64 MB with an estimated 0 rows, a VACUUM FULL candidate.
• Pro bill: $49.46 a month for three Micro databases. Plan B absorbs records-ai-workspace into semi-dashboard's records schema and moves stock-valuation-platform to a new Free org: $27.50 a month, −44%. 0 changes made; approval pending.

A quota dashboard can be an average while your quota is a limit. Count the actual objects first, then decide which layer to move.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/supabase-5gb-quota-audit.html

#Supabase #Storage #CloudCost #Audit #Billing
