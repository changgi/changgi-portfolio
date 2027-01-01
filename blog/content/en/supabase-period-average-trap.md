---
title: "Delete Every File and the Cycle Average Is Still 2.4 GB. What Actually Stops the 402?"
slug: supabase-period-average-trap
lang: en
date: 2027-01-02
category: architecture
summary: "At 04:03 KST on 2027-01-02 the free org changgigo showed Storage Size 2.542 / 1 GB (254%) with no new uploads. One batch of 3,351 objects, 5,126.9 MiB, created in 4 minutes 16 seconds on Dec 27 at 01:10 KST was still there. The dashboard's 1.40 to 1.68 to 2.31 to 2.54 GB was a time-weighted average over the Dec 21 to Jan 21 cycle catching up to the real storage. Deleting all of it now would still leave about 2.4 GB on Jan 3, so the 402 could not be dodged by deleting. Between 04:26 and 04:33 KST I transferred the two active projects to the changgi Pro org, leaving zero active projects in changgigo. Nine live responses returned 200 and the projected monthly bill went from $49.09 to $68.70."
dek: "The dashboard figure was an average over the cycle, not the stored bytes. Since deleting could not clear the limit, two projects moved to another organization before the grace period ended."
tags: ["Supabase", "Storage", "Billing", "Quota", "Operations"]
og: /blog/og/supabase-average-en.png
pair: /blog/posts/supabase-period-average-trap.html
brief:
  question: "The dashboard rose from 1.40 to 2.54 GB with no new uploads. What stops the 402 when deleting files cannot?"
  answer: "A cycle average stays near 2.4 GB on Jan 3 even after deleting every file. At 04:26-04:33 KST the two active projects moved to the Pro org; three live sites returned 200 and the bill went from $49.09 to $68.70."
  audience:
    - "Developers who received a Supabase free-quota warning"
    - "Operators choosing delete, transfer or upgrade before a deadline"
    - "Anyone who has to read the dashboard's average in period figure"
  layers:
    - "L1 — 2.54 GB is not new uploads"
    - "L2 — deleting still leaves 2.4 GB"
    - "L3 — 04:26 transfer, 04:56 check"
hook: "At 04:03 KST on Jan 2 the Supabase dashboard showed 2.542 GB against a 1 GB free limit, and the grace period ended on Jan 3. Nothing had been uploaded for six days. Deleting every file would still leave the cycle average at about 2.4 GB on Jan 3, so the 402 was already booked."
linkedin_problem: "The free org changgigo showed Storage Size 2.542 / 1 GB (254%) on Jan 2. One batch of 3,351 objects, 5.13 GiB, had been uploaded on Dec 27 at 01:10 KST and nothing since. The dashboard figure had climbed 1.40, 1.68, 2.31, 2.54 GB day by day because it is a time-weighted average over the Dec 21 to Jan 21 billing cycle catching up to the real storage."
linkedin_points:
  - "A cycle average does not fall when you delete. Deleting all 5.13 GiB on Jan 2 leaves the average at about 2.4 GB on Jan 3, still over 1 GB; deleting only audio leaves about 2.6 GB. Supabase's Fair Use Policy returns 402 to every project in the org, and pausing or deleting a project does not remove usage already accumulated in the cycle."
  - "Between 04:26 and 04:33 KST I transferred shipfast-ai and open-go-kr-archive to the existing changgi Pro org. The dialog warned of +$10 per month per project. changgi Pro went from 3 to 5 active projects, changgigo to 0 active and 7 paused, and Database size dropped to 0 / 500 MB."
  - "Nine live responses returned 200 after the transfer: musicfast home 159,547 B, a 302 to signed URL then 200 for a 4,326,656-byte stream, health tracks 1117, shipfast home 112,571 B, and open-go-kr-archive with about 491,383 documents. The projected bill on Jan 29 went from $49.09 to $68.70."
linkedin_lesson: "Check whether a quota number is a current total or an average over the period before deciding to delete. When the average is the limit, deleting cannot clear it in time."
hashtags: ["#Supabase", "#CloudCost", "#Quota", "#Operations", "#Postmortem"]
---

At 04:03 KST on January 2, the Usage Summary for the Supabase free org `changgigo` opened with `Storage Size 2.542 / 1 GB (254%)`. No new file had been uploaded. The last upload was a batch of 1,117 tracks that started at 01:10 KST on December 27 and finished 4 minutes 16 seconds later. Yet the number climbed day by day: 1.40 on December 29, 1.68 on December 30, 2.31 on January 1, 2.54 on January 2.

The banner above it read: `Your grace period has started. Your organization went over its quota (Storage Size Exceeded). You can continue with your projects until your grace period ends on 03 Jan, 2027. After that, the Fair Use Policy will apply. If restrictions are applied, requests to your projects will return a 402 status code.` On December 30 the same banner had given the grace end as January 28. Today it said January 3. The screen does not explain the change.

This post covers why the number rose with no uploads, why deleting every file would not bring it down, and what was actually moved before the grace period ended, with the live responses checked afterwards.

## The 2.542 GB on the dashboard was an average over the cycle

The rest of the Usage Summary at 04:04 was inside its limits. The billing cycle ran from 21 Dec 2026 to 21 Jan 2027.

| Item | Used / limit | Share | Dashboard wording |
| --- | --- | --- | --- |
| Storage Size | 2.542 / 1 GB | 254% | Average in period 2.54 GB · Overage in period 1.54 GB |
| Database Size | 0.516 / 0.5 GB | 103% | over the per-project mark |
| Egress | 0.246 / 5 GB | 5% | |
| Cached Egress | 0.159 / 5 GB | 3% | |
| Log Ingestion | 0.033 / 1 GB | 3% | |
| Monthly Active Users | 1 / 50,000 | <1% | |

Opening the Storage Size card shows three lines: `Sum of all objects in your storage buckets`, `Average in period 2.54 GB`, `Overage in period 1.54 GB`. Below them sits `Billing is prorated down to the hour and will be displayed GB-Hrs`. The value being compared with the 1 GB limit is a time-weighted average.

The 0.516 GB of database is almost all one project: the dashboard listed `open-go-kr-archive` at 491.98 MB and `shipfast-ai` at 45.15 MB. The org held nine projects and only two were active, `open-go-kr-archive` and `shipfast-ai`. The other seven (`archives-restore-kr`, `edu-collab`, `iarna`, `mylingo`, `power_mylingo`, `vehicle-driving-log`, `villa-inventory`) were paused and consumed nothing.

<figure>
<img src="/blog/assets/2027-01-02/supabase-usage-0102.png" alt="Screenshot: the Supabase changgigo free org Usage Summary at 04:04 KST on 2027-01-02. Billing cycle 21 Dec 2026 - 21 Jan 2027. Storage Size 2.542 / 1 GB (254%), Database Size 0.516 / 0.5 GB (103%), Egress 0.246 / 5 GB (5%), Cached Egress 0.159 / 5 GB (3%), Log Ingestion 0.033 / 1 GB (3%), Monthly Active Users 1 / 50,000 MAU. The orange banner at the top says the grace period ends on 03 Jan, 2027 and that requests will return a 402 status code afterwards." width="960" height="472" loading="lazy" decoding="async">
<figcaption>Figure 1. The usage summary at 04:04 KST on January 2, 2027. Storage is at 254% and database at 103%, both in red, and the banner gives the grace end as January 3.</figcaption>
</figure>

## No upload: 3,351 objects from one 4-minute-16-second batch

In the SQL Editor of `shipfast-ai` I counted `storage.objects` by bucket. The result was three rows, 1,117 objects each. Total 3,351 objects, 5,126.9 MiB, which is 5,375.9 MB in decimal units, or 5.376 GB.

| Bucket | Objects | MiB | Decimal MB | First to last created (UTC) |
| --- | ---: | ---: | ---: | --- |
| musicfast-audio (private) | 1,117 | 4,691.6 | 4,919.5 | 16:10:43 to 16:14:56 |
| musicfast-previews (public) | 1,117 | 358.3 | 375.7 | 16:10:42 to 16:14:55 |
| musicfast-covers (public) | 1,117 | 77.0 | 80.7 | 16:10:40 to 16:14:55 |
| Total | 3,351 | 5,126.9 | 5,375.9 | 16:10:40 to 16:14:56 |

Every `created_at` falls between 16:10:40 and 16:14:56 UTC on December 26. In KST that is 01:10:40 to 01:14:56 on December 27, a single batch of 4 minutes 16 seconds. No object was created in any other hour.

By MIME type the rows are `audio/mpeg` 2,234 objects at 5,049.9 MiB (audio plus previews) and `image/jpeg` 1,117 objects at 77.0 MiB (covers). Audio files average 4.2 MiB with a maximum of 6.1 MiB, previews average 0.32 MiB with a maximum of 0.4 MiB, and covers top out at 0.2 MiB.

All 1,117 rows in `music_tracks` carry an `audio_storage_path`, and the lowest path `audio/0001-saebyeok-du-siui-piano.mp3` matches an object name in the bucket. There are no missing tracks and effectively no orphan objects. The upload record from that night (`deliverables/musicfast/BULK_1117_20261227.md`) lists audio 4,919.5 MB, previews 375.7 MB and covers 80.7 MB, the same figures today's SQL returned to the decimal. There was no second upload and no growth by itself; the 1,117 tracks uploaded that morning are exactly what remains.

<figure>
<img src="/blog/assets/2027-01-02/supabase-storage-chart-0102.png" alt="Screenshot: the Storage Size section of Supabase Usage. Included in Free Plan 1 GB, Average in period 2.54 GB, Overage in period 1.54 GB. The Average Storage Size per day bar chart reads about 3.1 GB on 26 Dec, 3.1 GB on 27 Dec, and stays flat at the 5 GB line from 28 Dec on. Above it the Database Size lists open-go-kr-archive 491.98 MB and shipfast-ai 45.15 MB." width="960" height="472" loading="lazy" decoding="async">
<figcaption>Figure 2. The Storage Size section of the same page. Daily bars stay flat at the 5 GB line from December 28, while the period average reads 2.54 GB.</figcaption>
</figure>

## 1.40 to 1.68 to 2.31 to 2.54: the denominator moved, not the storage

I read the daily bar heights from the chart's SVG coordinates. December 26 and 27 sit near 3.1 GB; from December 28 to January 1 the bars sit at about 4.8 to 5.0 GB, flat. The bars do not move while one number climbs: the period average.

The arithmetic agrees. From the cycle start on December 21 until 01:10 on December 27 the stored amount was zero. Since then 5.13 GiB has been in place for 6.13 days. That accumulates to 6.13 × 5.13 = 31.4 GiB-days. Dividing by 11.8 days elapsed at 04:00 on January 2 gives 2.66 GiB. This is a rough model, but it tracks the dashboard's 2.54 GB, and the four readings 1.40, 1.68, 2.31 and 2.54 all sit on the same curve.

Storage stays the same while the denominator, elapsed time, grows, so the average climbs toward the real storage instead of falling. Left alone, the average reaches 5.13 GiB × 25 days ÷ 31 days ≈ 4.14 GB at the cycle reset on January 21.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: stored amount versus period average. Over the 31-day cycle from 2026-12-21 to 2027-01-21 the actual storage steps up to 5.13 GiB at 01:10 on December 27 and stays flat. The 1 GB free limit line sits far below. The period average starts at zero on December 27, rises through 1.40 on December 29, 1.68 on December 30, 2.31 on January 1 and 2.54 GB on January 2, and ends the cycle near 4.14 GB if nothing is done. Even deleting everything on January 2 leaves the January 3 average near 2.4 GB, above the 1 GB line. The vertical axis runs from 0 to 6 GB in steps of 1 GB.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Storage has been flat at 5.13 GiB since Dec 27. The line that climbs is the period average.</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">Cycle 2026-12-21 to 2027-01-21 (31 days) · dashboard "Average in period" (time-weighted) · vertical axis in GB</text>

  <line x1="70" y1="95" x2="870" y2="95" stroke="#e2e8f0"/>
  <line x1="70" y1="140" x2="870" y2="140" stroke="#e2e8f0"/>
  <line x1="70" y1="185" x2="870" y2="185" stroke="#e2e8f0"/>
  <line x1="70" y1="230" x2="870" y2="230" stroke="#e2e8f0"/>
  <line x1="70" y1="275" x2="870" y2="275" stroke="#fee2e2"/>
  <line x1="70" y1="320" x2="870" y2="320" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="58" y="99" font-size="10" fill="#64748b" text-anchor="end">5</text>
  <text x="58" y="144" font-size="10" fill="#64748b" text-anchor="end">4</text>
  <text x="58" y="189" font-size="10" fill="#64748b" text-anchor="end">3</text>
  <text x="58" y="234" font-size="10" fill="#64748b" text-anchor="end">2</text>
  <text x="58" y="279" font-size="10" fill="#64748b" text-anchor="end">1</text>
  <text x="58" y="324" font-size="10" fill="#64748b" text-anchor="end">0</text>

  <line x1="224.8" y1="60" x2="224.8" y2="320" stroke="#cbd5e1" stroke-dasharray="3 3"/>
  <line x1="405.5" y1="60" x2="405.5" y2="320" stroke="#b91c1c" stroke-dasharray="4 3"/>
  <text x="224.8" y="336" font-size="10" fill="#475569" text-anchor="middle">Dec 27 01:10</text>
  <text x="405.5" y="336" font-size="10" fill="#b91c1c" text-anchor="middle">Jan 3 grace ends</text>
  <text x="70" y="336" font-size="10" fill="#475569" text-anchor="middle">Dec 21</text>
  <text x="870" y="336" font-size="10" fill="#475569" text-anchor="middle">Jan 21</text>

  <line x1="70" y1="275" x2="870" y2="275" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="864" y="269" font-size="10.5" font-weight="700" fill="#b91c1c" text-anchor="end">Free limit 1 GB</text>

  <polyline points="70,320 224.8,320 224.8,89.2 870,89.2" fill="none" stroke="#64748b" stroke-width="2.4"/>
  <text x="600" y="82" font-size="11.5" font-weight="700" fill="#334155">Real storage 5.13 GiB (5.376 GB) · 3,351 objects</text>

  <polyline points="224.8,320.0 250.6,287.0 276.5,257.0 302.3,244.4 328.1,227.7 353.9,216.1 379.7,205.7" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>
  <polyline points="379.7,205.7 405.5,201.9 457.1,181.5 508.7,170.6 560.3,162.1 611.9,155.1 663.5,149.4 715.2,144.6 766.8,140.4 818.4,136.9 870,133.8" fill="none" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="5 4"/>
  <circle cx="379.7" cy="205.7" r="4.5" fill="#1d4ed8"/>
  <text x="388" y="199" font-size="11" font-weight="700" fill="#1d4ed8">Jan 2 04:04 → 2.54 GB</text>
  <text x="746" y="125" font-size="10.5" fill="#1d4ed8">no action: Jan 21 ≈ 4.14 GB</text>

  <polyline points="379.7,205.7 405.5,212.9 560.3,244.6 715.2,268.1 870,274.4" fill="none" stroke="#047857" stroke-width="1.8" stroke-dasharray="2 4"/>
  <circle cx="405.5" cy="212.9" r="3.6" fill="#047857"/>
  <text x="418" y="226" font-size="10.5" font-weight="700" fill="#047857">delete all on Jan 2: Jan 3 ≈ 2.4 GB, still a 402</text>

  <text x="24" y="362" font-size="10.5" fill="#475569">Four measured points: Dec 29 1.40 · Dec 30 1.68 · Jan 1 2.31 · Jan 2 2.54 GB. The curve is a simple model, 5.13 GiB × days elapsed ÷ cycle days.</text>
  <text x="24" y="380" font-size="10" fill="#64748b">Source: Supabase Usage Summary at 04:04 KST, 2027-01-02 · Average Storage Size per day bars (about 5 GB from Dec 28) · DIAGNOSIS.md §3-§4</text>
</svg>
<figcaption>Figure 3. The stored amount is flat at 5.13 GiB from December 27. The period average climbs toward it and would reach about 4.14 GB at the end of the cycle. Deleting everything on January 2 still leaves about 2.4 GB on January 3.</figcaption>
</figure>

## Delete everything and the January 3 average is still 2.4 GB

I re-ran the arithmetic against the Supabase Billing FAQ and pricing page. The penalties are a paused project, a read-only database, a block on creating or transferring projects, and HTTP 402 for API requests. The FAQ says restrictions usually apply to every project in the organization. When a storage overage triggers a restriction, listing and deleting objects still works, while downloads, uploads and other services return 402. The restriction lifts immediately on a Pro upgrade or at the cycle reset on January 21, and support does not extend the grace period.

The FAQ also has this line: `Pausing or deleting a project stops new usage from accumulating, but does not remove usage that already occurred during the current billing cycle.` Pausing or deleting a project leaves the average already accumulated in the cycle on the organization's record.

I computed the January 3 average, 13.2 days into the cycle, for three scenarios.

| Scenario at January 3 | Period average | Verdict |
| --- | ---: | --- |
| Do nothing | ≈ 2.8 GB | restricted |
| Delete all 5.13 GiB of storage now | ≈ 2.4 GB | still over → restricted |
| Delete audio only (0.425 GiB left) | ≈ 2.6 GB | restricted |

Even with everything deleted, the average would not drop below 1 GB until around January 20. The database is over on its own account: clearing storage alone leaves 0.516 / 0.5 GB to trip the next cycle.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="Diagram: four options and the 04:26 decision. Option A moves the two active projects to the changgi Pro org: about 20 dollars a month more, no downtime, projected bill 68.70 dollars; it was chosen. Option B moves audio to Cloudflare R2 and deletes Supabase Storage: zero cost, but roughly three weeks of 402 from January 3 to 21 and an over-limit database remain. Option C upgrades changgigo itself to Pro at about 38.5 dollars a month. Option D backs up and deletes everything: zero cost, the January 3 restriction stays. The timeline below runs 04:03 diagnosis start, 04:22 diagnosis end, 04:26 approval of option A, 04:33 both transfers succeeded, 04:56 live re-check.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Four ways to stop the Jan 3 402. At 04:26 the choice was A.</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">Diagnosis 2027-01-02 04:03-04:22 KST (read-only) · approval 04:26 · execution 04:26-04:33 KST</text>

  <rect x="24" y="68" width="204" height="168" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
  <text x="38" y="90" font-size="12.5" font-weight="700" fill="#047857">A · move to changgi Pro (chosen)</text>
  <text x="38" y="110" font-size="10.5" fill="#334155">both active projects transferred</text>
  <text x="38" y="128" font-size="10.5" fill="#334155">+$10 × 2 = +$20 a month</text>
  <text x="38" y="146" font-size="10.5" fill="#334155">projected $49.09 to $68.70</text>
  <text x="38" y="164" font-size="10.5" fill="#334155">0 downtime · 0 deletes · 0 code edits</text>
  <text x="38" y="186" font-size="10.5" font-weight="700" fill="#047857">04:26-04:33 both succeeded</text>
  <text x="38" y="204" font-size="10" fill="#64748b">changgigo active 0 → no 402 target</text>
  <text x="38" y="222" font-size="10" fill="#64748b">Pro: 100 GB storage · 8 GB DB per project</text>

  <rect x="236" y="68" width="204" height="168" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="250" y="90" font-size="12.5" font-weight="700" fill="#0f172a">B · R2 move + delete Storage</text>
  <text x="250" y="110" font-size="10.5" fill="#334155">$0 · frees 4.58 GiB</text>
  <text x="250" y="128" font-size="10.5" fill="#b45309">Jan 3 to Jan 21: about 3 weeks of 402</text>
  <text x="250" y="146" font-size="10.5" fill="#334155">R2 activation stuck on a payment error</text>
  <text x="250" y="164" font-size="10.5" fill="#334155">DB 0.516 / 0.5 GB still over</text>
  <text x="250" y="186" font-size="10" fill="#64748b">only viable if two projects can be</text>
  <text x="250" y="202" font-size="10" fill="#64748b">down for three weeks</text>

  <rect x="448" y="68" width="204" height="168" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="462" y="90" font-size="12.5" font-weight="700" fill="#0f172a">C · upgrade changgigo to Pro</text>
  <text x="462" y="110" font-size="10.5" fill="#334155">lifted at once · no transfer</text>
  <text x="462" y="128" font-size="10.5" fill="#334155">about $35 + tax ≈ $38.5 a month</text>
  <text x="462" y="146" font-size="10.5" fill="#334155">≈ $27.5 if open-go is paused</text>
  <text x="462" y="164" font-size="10.5" fill="#b45309">pays the Pro base fee twice</text>
  <text x="462" y="186" font-size="10" fill="#64748b">changgi Pro $49 + new Pro</text>
  <text x="462" y="202" font-size="10" fill="#64748b">≈ $87 a month in total</text>

  <rect x="660" y="68" width="216" height="168" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="674" y="90" font-size="12.5" font-weight="700" fill="#0f172a">D · back up and delete all</text>
  <text x="674" y="110" font-size="10.5" fill="#334155">$0 · real storage 0</text>
  <text x="674" y="128" font-size="10.5" fill="#b45309">Jan 3 restriction unchanged</text>
  <text x="674" y="146" font-size="10.5" fill="#334155">MusicFast audio offline</text>
  <text x="674" y="164" font-size="10.5" fill="#334155">re-upload from local originals</text>

  <line x1="40" y1="330" x2="860" y2="330" stroke="#94a3b8" stroke-width="2"/>
  <circle cx="80" cy="330" r="6" fill="#64748b"/>
  <text x="80" y="314" font-size="10" fill="#475569" text-anchor="middle">04:03</text>
  <text x="80" y="352" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">diagnosis starts</text>
  <text x="80" y="368" font-size="10" fill="#475569" text-anchor="middle">read-only · 0 changes</text>

  <circle cx="255" cy="330" r="6" fill="#64748b"/>
  <text x="255" y="314" font-size="10" fill="#475569" text-anchor="middle">04:22</text>
  <text x="255" y="352" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">diagnosis done</text>
  <text x="255" y="368" font-size="10" fill="#475569" text-anchor="middle">3,351 objects · 5,126.9 MiB</text>

  <circle cx="430" cy="330" r="6" fill="#1d4ed8"/>
  <text x="430" y="314" font-size="10" fill="#475569" text-anchor="middle">04:26</text>
  <text x="430" y="352" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">option A approved</text>
  <text x="430" y="368" font-size="10" fill="#475569" text-anchor="middle">user choice card</text>

  <circle cx="605" cy="330" r="6" fill="#047857"/>
  <text x="605" y="314" font-size="10" fill="#475569" text-anchor="middle">04:33</text>
  <text x="605" y="352" font-size="10.5" font-weight="700" fill="#047857" text-anchor="middle">2 transfers succeeded</text>
  <text x="605" y="368" font-size="10" fill="#475569" text-anchor="middle">changgigo active 0</text>

  <circle cx="790" cy="330" r="6" fill="#047857"/>
  <text x="790" y="314" font-size="10" fill="#475569" text-anchor="middle">04:56</text>
  <text x="790" y="352" font-size="10.5" font-weight="700" fill="#047857" text-anchor="middle">live re-check</text>
  <text x="790" y="368" font-size="10" fill="#475569" text-anchor="middle">3 services returned 200</text>

  <text x="24" y="404" font-size="10" fill="#64748b">Source: DIAGNOSIS.md §5-§6 · transfer/REPORT.md · Billing page 04:32 KST, 2027-01-02 · dollar amounts before and after tax as labelled</text>
</svg>
<figcaption>Figure 4. Options A to D and the timeline from 04:03 to 04:56. Only option A could run before the grace deadline with no downtime.</figcaption>
</figure>

## At 04:26 I picked option A and moved two projects in seven minutes

The diagnosis ran from 04:03 to 04:22 and was read-only: no delete, no pause, no upgrade, no key change. Option A, moving the two active projects to `changgi` Pro, was approved at 04:26 and executed from 04:26 to 04:33, seven minutes.

In the dashboard's Transfer project dialog the target organization was `changgi`. The dialog carried two notices: `The costs for the target organization will increase by $10/month, as it already has active projects.` and a line saying a paid organization allows a free upgrade to Micro compute. The first applies per project, so two transfers add $20 a month. The free-upgrade button was not pressed, and both projects stayed on NANO. The toasts read `Successfully transferred project shipfast-ai.` and `Successfully transferred project open-go-kr-archive.` No card entry, 2FA, CAPTCHA or immediate charge appeared.

<figure>
<img src="/blog/assets/2027-01-02/supabase-transfer-dialog-0102.png" alt="Screenshot: the Supabase Transfer project shipfast-ai dialog. Select Target Organization shows changgi selected. A yellow notice says the costs for the target organization will increase by $10 per month, as it already has active projects, and another note says a paid organization allows a free upgrade to Micro compute. Cancel and Transfer Project buttons sit at the bottom." width="960" height="472" loading="lazy" decoding="async">
<figcaption>Figure 5. The Transfer project dialog for shipfast-ai around 04:27. Target org changgi, and the notice states +$10 a month.</figcaption>
</figure>

The project lists showed the result. `changgigo` went from nine projects to seven, and all seven are PAUSED. Its sidebar reads `Database size 0 / 500 MB` and `File storage 2.54 / 1 GB`. The storage number is the period average and will fall until the cycle reset on January 21. The top banner stays, but there are zero active projects in changgigo for it to restrict. The seven paused projects were not touched.

`changgi` Pro went from three projects to five, all ACTIVE. The two arrivals, `open-go-kr-archive` and `shipfast-ai`, show `Status: Healthy` and `Last backup 2 hours ago` on Project Overview. Both sit in ap-northeast-2 on NANO compute. The three existing projects are `records-ai-workspace` (MICRO), `semi-dashboard` (MICRO) and `stock-valuation-platform` (NANO).

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: organization structure before and after the transfer. Before, changgigo Free holds two active projects, shipfast-ai and open-go-kr-archive, plus seven paused, with storage period average 2.54 GB against 1 GB, database 0.516 against 0.5 GB, and grace ending January 3. Between 04:26 and 04:33 two Transfer actions move both projects to changgi Pro. After, changgi Pro holds five projects, all active, with open-go-kr-archive and shipfast-ai added on NANO. changgigo keeps only seven paused projects, zero active, and database 0 of 500 MB, so no project is left to receive the 402.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">One move left zero active projects for the 402 to hit</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2027-01-02 04:26-04:33 KST · Transfer project twice · 0 deletes · 0 code changes</text>

  <rect x="24" y="70" width="270" height="250" rx="10" fill="#fff7ed" stroke="#b45309" stroke-width="1.4"/>
  <text x="40" y="94" font-size="12.5" font-weight="700" fill="#b45309">Before · changgigo (Free)</text>
  <text x="40" y="116" font-size="10.5" fill="#334155">2 active · 7 paused</text>
  <rect x="40" y="128" width="238" height="36" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="52" y="142" font-size="10.5" font-weight="700" fill="#0f172a">shipfast-ai · oxmahiukcsptjjrufuaz</text>
  <text x="52" y="157" font-size="10" fill="#475569">NANO · Storage 5.13 GiB · DB 45.15 MB</text>
  <rect x="40" y="170" width="238" height="36" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="52" y="184" font-size="10.5" font-weight="700" fill="#0f172a">open-go-kr-archive · tnsqkpuvdiinzljnfubu</text>
  <text x="52" y="199" font-size="10" fill="#475569">NANO · DB 491.98 MB · Storage 0</text>
  <text x="40" y="226" font-size="10.5" fill="#b45309">Storage 2.54 / 1 GB (254%, period average)</text>
  <text x="40" y="244" font-size="10.5" fill="#b45309">Database 0.516 / 0.5 GB (103%)</text>
  <text x="40" y="262" font-size="10.5" fill="#b91c1c">grace ends Jan 3 → 402 after that</text>
  <text x="40" y="284" font-size="10" fill="#64748b">paused 7: archives-restore-kr · edu-collab · iarna</text>
  <text x="40" y="299" font-size="10" fill="#64748b">mylingo · power_mylingo · vehicle-driving-log</text>
  <text x="40" y="314" font-size="10" fill="#64748b">villa-inventory</text>

  <line x1="300" y1="190" x2="346" y2="190" stroke="#334155" stroke-width="1.8"/>
  <polygon points="346,182 358,190 346,198" fill="#334155"/>
  <text x="329" y="170" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">Transfer ×2</text>
  <text x="329" y="216" font-size="10" fill="#334155" text-anchor="middle">+$10/mo × 2</text>
  <text x="329" y="231" font-size="10" fill="#334155" text-anchor="middle">04:26-04:33</text>

  <rect x="366" y="70" width="300" height="250" rx="10" fill="#ecfdf5" stroke="#047857" stroke-width="1.4"/>
  <text x="382" y="94" font-size="12.5" font-weight="700" fill="#047857">After · changgi (Pro)</text>
  <text x="382" y="116" font-size="10.5" fill="#334155">5 ACTIVE · 2 new on NANO + 3 existing</text>
  <rect x="382" y="128" width="268" height="32" rx="6" fill="#ffffff" stroke="#047857"/>
  <text x="394" y="142" font-size="10.5" font-weight="700" fill="#0f172a">open-go-kr-archive · ACTIVE · Healthy · NANO</text>
  <text x="394" y="155" font-size="10" fill="#475569">DB 491.98 MB fits the 8 GB per-project limit</text>
  <rect x="382" y="164" width="268" height="32" rx="6" fill="#ffffff" stroke="#047857"/>
  <text x="394" y="178" font-size="10.5" font-weight="700" fill="#0f172a">shipfast-ai · ACTIVE · Healthy · NANO</text>
  <text x="394" y="191" font-size="10" fill="#475569">Storage 5.13 GiB fits the 100 GB allowance</text>
  <text x="382" y="216" font-size="10.5" fill="#334155">records-ai-workspace · MICRO</text>
  <text x="382" y="233" font-size="10.5" fill="#334155">semi-dashboard · MICRO</text>
  <text x="382" y="250" font-size="10.5" fill="#334155">stock-valuation-platform · NANO</text>
  <text x="382" y="274" font-size="10.5" fill="#047857">100 GB storage · 8 GB DB per project · 250 GB egress</text>
  <text x="382" y="292" font-size="10.5" fill="#047857">projected bill $49.09 to $68.70 a month (due Jan 29)</text>
  <text x="382" y="310" font-size="10" fill="#64748b">free Micro upgrade not pressed; both stayed NANO</text>

  <rect x="680" y="70" width="196" height="250" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="696" y="94" font-size="12.5" font-weight="700" fill="#0f172a">After · changgigo</text>
  <text x="696" y="116" font-size="10.5" fill="#334155">7 paused · 0 active</text>
  <text x="696" y="140" font-size="10.5" fill="#047857">Database 0 / 500 MB</text>
  <text x="696" y="160" font-size="10.5" fill="#334155">File storage 2.54 / 1 GB</text>
  <text x="696" y="177" font-size="10" fill="#64748b">period average, falls until the Jan 21 reset</text>
  <text x="696" y="202" font-size="10.5" fill="#334155">banner remains, but</text>
  <text x="696" y="220" font-size="10.5" font-weight="700" fill="#047857">0 active projects to restrict</text>
  <text x="696" y="246" font-size="10" fill="#64748b">7 paused projects untouched</text>
  <text x="696" y="268" font-size="10" fill="#64748b">0 deletes · 0 pauses · 0 key changes</text>

  <text x="24" y="348" font-size="10.5" fill="#475569">Both project refs are unchanged, and no external setting was edited. The three services answered 200 after the transfer (Figure 6 and the table below).</text>
  <text x="24" y="366" font-size="10" fill="#64748b">Source: transfer/REPORT.md §1-§4 · dashboard screenshots 04:26-04:32 KST · 09-after-changgi-list.png · 10-after-changgigo-list.png</text>
  <text x="24" y="386" font-size="10" fill="#64748b">Orgs: changgi/garrzzqnlmuxzmnllksm (Pro, ap-northeast-2) · changgigo/micjpdyaoovpornxwddm (Free)</text>
</svg>
<figcaption>Figure 6. Before and after the transfer from 04:26 to 04:33. Two active projects moved to changgi Pro, and changgigo kept only seven paused projects with no target left for the 402.</figcaption>
</figure>

## The projected bill went from $49.09 to $68.70

Right after the transfer, the Upcoming Invoice on the `changgi` Billing page showed the cycle `December 29 - January 29` with 27 days left. Spend cap was enabled.

| Item | Amount |
| --- | ---: |
| Costs to date — Pro Plan | $25.00 |
| Projected Costs | $37.45 |
| Subtotal | $62.45 |
| Tax (10.01%) | $6.25 |
| Projected Total (due on January 29) | $68.70 |

That is $19.61 above the $49.09 projected on December 29. The dashboard notes `Add-on changes or new projects may take up to an hour to appear`, so the figure can move a little. The Usage page at 04:32 read Egress 0.755 / 250 GB, Log Ingestion 0.176 / 20 GB, Storage Size 0 / 100 GB (still zero because of a one-hour aggregation lag), Micro Compute Hours 270h ($3.63), and five project disks including 2 GB each for open-go-kr-archive and shipfast-ai.

<figure>
<img src="/blog/assets/2027-01-02/supabase-billing-0102.png" alt="Screenshot: the Billing page of the changgi Pro org at 04:32 KST on 2027-01-02. Upcoming Invoice for December 29 to January 29, 27 days left. Costs to date 25.00 dollars, Projected Costs 37.45 dollars, Subtotal 62.45 dollars, Tax 10.01% 6.25 dollars, Projected Total (due on January 29) 68.70 dollars. Spend cap is enabled." width="960" height="472" loading="lazy" decoding="async">
<figcaption>Figure 7. The changgi Pro Upcoming Invoice right after the transfer. Projected total $68.70, due January 29.</figcaption>
</figure>

## Nine live responses checked for downtime

From 04:29 to 04:32 I checked the three services. While writing this I re-ran the same addresses at 04:56. The status codes and byte counts matched.

| Target | Method | 04:29-04:32 KST | 04:56 KST re-check |
| --- | --- | --- | --- |
| musicfast.archives.ai.kr home | GET | 200 · 159,547 B | 200 · 159,547 B |
| musicfast-covers public bucket jpg | GET | 200 · image/jpeg 43,676 B | — |
| musicfast-previews public bucket mp3 | GET | 200 · audio/mpeg 336,358 B | — |
| `/api/stream/0001-saebyeok-du-siui-piano` | GET | 302 to signed URL then 200 · audio/mpeg 4,326,656 B · `x-musicfast-stream: full` | — |
| musicfast `/api/health` | GET | 200 · tracks 1117 · freeTracks 15 · audio supabase-storage-signed-url | 200 · version 0.2.0 · series 15 · polar true · webhook true |
| shipfast.archives.ai.kr home | GET | 200 · 112,571 B | 200 · 112,571 B |
| shipfast `/api/health` | GET | 200 · service shipfast-ai · version 0.1.0 | 200 · same values |
| open-go-kr-archive.vercel.app/ | GET | 200 · rendered "about 491,383 documents collected" | 200 · 83,347 B |
| open-go-kr-archive.vercel.app/stats | GET | 200 · per-agency and disclosure charts | 200 · 15,102 B |

The project overview right after the transfer showed `shipfast-ai` with 461 requests in the last 24 hours, 98.0% success, CPU 3%, disk 16%, RAM 57% and 9 of 60 connections. `open-go-kr-archive` showed 72 requests, 73.6% success and 0 Postgres errors.

One pre-existing display bug came up during the check. The `/documents` and `/stats` pages of `open-go-kr-archive` show `0 items` at the top because the `count: exact` query exceeds the 4-second database limit at roughly 490,000 rows and returns null. The page itself says so, and the estimate of about 491,383, the recent list and the charts all read real data. It predates the transfer, so I left the code alone.

## What is left and what I could not verify

| Item | Value (2027-01-02) |
| --- | --- |
| Diagnosis and execution | 04:03-04:22 diagnosis · 04:26 approval · 04:26-04:33 transfers |
| Dashboard Storage Size | 2.542 / 1 GB (254%) · Average in period 2.54 GB |
| Real storage | 3,351 objects · 5,126.9 MiB · 5.376 GB, all from the Dec 27 01:10-01:14 KST batch |
| changgigo after | 0 active · 7 paused · DB 0 / 500 MB · File storage 2.54 / 1 GB (period average) |
| changgi Pro after | 5 ACTIVE · projected $68.70 (was $49.09, +$19.61) |
| Live | 3 services, 9 endpoints returned 200 at the 04:56 re-check |

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

Values read from dashboard screens, SQL SELECT results and HTTP responses between 04:03 and 04:56 KST on 2027-01-02. Usage Summary: Storage Size 2.542 / 1 GB (254%), Database Size 0.516 / 0.5 GB (103%), Egress 0.246 / 5 GB, Cached Egress 0.159 / 5 GB, Log Ingestion 0.033 / 1 GB. SQL bucket totals: musicfast-audio 1,117 objects 4,691.6 MiB, musicfast-previews 1,117 objects 358.3 MiB, musicfast-covers 1,117 objects 77.0 MiB, total 3,351 objects 5,126.9 MiB, created 16:10:40 to 16:14:56 UTC. After the transfer, changgi Pro's projection: Pro $25.00 + Projected $37.45 = $62.45, tax $6.25, total $68.70. Live: musicfast home 200 with 159,547 B, stream 302 then 200 with 4,326,656 B, `tracks` 1117, `freeTracks` 15, shipfast home 200 with 112,571 B, open-go home 200, `/stats` 200. The 04:56 re-check returned the same codes and sizes.

</aside>

One fact remains. The banner on `changgigo` stays until the cycle reset on January 21. With zero active projects there is nothing in it for the restriction to hit. The bill rose by $19.61 a month. Upgrading compute to Micro is still an option, left unpressed because it raises disk and cost together.

Values I could not verify. The screen does not say why the grace end moved from January 28 (as read on December 30) to January 3 (as shown on January 2). The averaging formula is read only from the wording on the page (`Average in period`, `GB-Hrs`, hourly proration); the exact equation is not published and 2.66 GiB is a rough model. I could not reproduce why the December 26 and 27 daily bars (about 3.1 GB) sit below the real 5.13 GiB. The invoice carries a one-hour lag notice, so the final amount may move slightly. I did not check whether a Google Drive backup of the MusicFast audio exists, since a transfer required no deletion.

---

**References**

- Korean edition — If Deleting Every File Still Left the Average at 2.4 GB, What Had to Move Before Jan 3?: https://changgi.archives.ai.kr/blog/posts/supabase-period-average-trap.html
- Previous post — The Dashboard Said 1.63 GB. Why Was the Real Supabase Storage 5.38 GB?: https://changgi.archives.ai.kr/blog/en/posts/supabase-5gb-quota-audit.html
- Supabase Billing FAQ (Fair Use Policy, restrictions, lifting): https://supabase.com/docs/guides/platform/billing-faq
- Supabase pricing (Free 1 GB storage, 500 MB DB / Pro $25, 100 GB storage, 8 GB DB per project, 250 GB egress): https://supabase.com/pricing
- Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/
