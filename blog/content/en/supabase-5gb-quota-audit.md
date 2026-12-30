---
title: "The Dashboard Said 1.63 GB. Why Was the Real Supabase Storage 5.38 GB?"
slug: supabase-5gb-quota-audit
lang: en
date: 2026-12-30
category: architecture
summary: "The Free org changgigo showed Storage Size 1.631/1 GB (163%) on the Supabase dashboard, but listing every object through the Storage API gave 3,351 files and 5.38 GB, all of it the MusicFast catalogue. The 1.63 GB figure was a period average for the Dec 21 to Jan 21 cycle; moving the 4.69 GiB of audio masters to Cloudflare R2 leaves 0.46 GB. The database over quota (0.711/0.5 GB) is one project, open-go-kr-archive at 678.39 MB, a VACUUM FULL candidate. For the three Pro databases, absorbing records-ai-workspace into semi-dashboard's records schema and moving stock-valuation-platform to a new Free org would cut the bill from $49.46 to $27.50 a month (−44%). This was a read-only audit: 0 changes."
dek: "Storage, database and billing overrun on different layers. The dashboard's 1.63 GB was a period average far below what was actually stored. Before measuring anything else I checked which number was the current total."
tags: ["Supabase", "Storage", "Cost", "Audit", "Billing"]
og: /blog/og/supabase-quota-en.png
pair: /blog/posts/supabase-5gb-quota-audit.html
brief:
  question: "The Free Supabase dashboard reads 1.63 GB. How much is really stored, and where is the bill leaking?"
  answer: "The real objects total 3,351 files and 5.38 GB, all the MusicFast catalogue; 1.63 GB was a period average. Plan B would cut the Pro bill from $49.46 to $27.50 a month (−44%), but nothing has been executed yet."
  audience:
    - "Developers running several Supabase projects across pricing tiers"
    - "Teams auditing storage and database quota before a grace period ends"
    - "Architects deciding whether to move audio assets off managed storage"
  layers:
    - "L1 — avg 1.63 GB vs 5.38 GB real"
    - "L2 — storage, DB, billing layers"
    - "L3 — $49.46 → $27.50 plan, not run"
hook: "The Free Supabase dashboard said 1.63 GB against a 1 GB cap. Listing every object returned 3,351 files and 5.38 GB, all of it the MusicFast catalogue. The dashboard number was a period average."
linkedin_problem: "Supabase flagged the Free org changgigo at 163% of its Storage quota ahead of a grace period ending Jan 28, 2027. The dashboard read 1.631 GB. I listed every object through the Storage API and got 3,351 files, 5.38 GB, all of it the MusicFast music catalogue. The dashboard shows a time-weighted average for the billing cycle, which started six days before the upload."
linkedin_points:
  - "Real storage: 3,351 objects, 5.376 GB. musicfast-audio 1,117 files, 4,691.6 MiB (91.5%), previews 358.3 MiB, covers 77.0 MiB. A 1:1 check against music_tracks found 0 orphans and 0 missing paths, so there was nothing safe to delete."
  - "Database: changgigo is at 0.711/0.5 GB. One project, open-go-kr-archive, holds 678.39 MB: documents 587 MB and files 64 MB with an estimated 0 rows, a VACUUM FULL candidate."
  - "Pro bill: $49.46 a month for three Micro databases. Plan B absorbs records-ai-workspace into semi-dashboard's records schema and moves stock-valuation-platform to a new Free org: $27.50 a month, −44%. 0 changes made; approval pending."
linkedin_lesson: "A quota dashboard can be an average while your quota is a limit. Count the actual objects first, then decide which layer to move."
hashtags: ["#Supabase", "#Storage", "#CloudCost", "#Audit", "#Billing"]
---

On the morning of December 30 I opened the Supabase dashboard for two organizations. The first line of the Usage Summary for the Free org changgigo read Storage Size 1.631 / 1 GB (163%). The 1 GB cap was already 63% over. One line lower, in small type, came the label Average in period 1.63 GB.

That small line means 1.63 GB is not what is stored right now. Listing the buckets through the Storage API gave 3,351 objects and 5,376,987,503 bytes (5.376 GB). That is more than three times the dashboard number. The audit was read-only: no project was deleted, transferred or paused, no object was removed, and no payment or upgrade was made.

This post covers how the storage, database and billing layers disagree, which number to measure first, and the saving plan that so far exists only as a proposal.

## The dashboard's 1.63 GB was a period average, not the current total

The billing cycle of the `changgigo` org runs from December 21, 2026 to January 21, 2027. The Usage Summary numbers appear to be time-weighted averages over that cycle. The screen labels them `Average in period 1.63 GB` and `overage 0.63 GB`, and the 1.12 GB in a December 29 04:41 email was the average at that moment too.

The upload time explains the low figure. The MusicFast catalogue of 1,117 tracks finished uploading at 01:32 KST on December 27. Storage was zero for the first six days of the cycle, December 21 to 26. That zero pulls the average down to 1.63 GB. Left alone, the average at the end of the cycle on January 21 would be about 4.4 GB (5.376 GB × 25.3 days ÷ 31 days).

The Database Size on the same screen reads `0.711 / 0.5 GB (142%)`. That one is the actual size. Egress 0.138/5 GB, Cached Egress 0.115/5 GB, Log Ingestion 0.027/1 GB and MAU 1/50,000 stay inside their caps.

The warning on the dashboard says the grace period has started because Storage and Database quotas are exceeded, and that the grace period ends on January 28, 2027. After that the Fair Use Policy applies and requests to the projects return HTTP 402. The `shipfast-ai` project in `changgigo` is the shared database for five products: ShipFast, MusicFast, DramaFast, ClubFast and BookFast. Left as is, five services and `open-go-kr-archive` stop on the same day.

Whether the period average is the official quota criterion is not confirmed by the dashboard wording. Reading it as a period average is my inference. The certain fact is one: actual Storage of 5.376 GB sits above the 1 GB cap.

<figure>
<svg viewBox="0 0 900 470" role="img" aria-label="Diagram: read-only audit on 2026-12-30 between 06:45 and 07:20 KST. Three layers overrun. Storage, changgigo Free: cap 1 GB, real 3,351 objects 5.376 GB, dashboard 1.631 GB is the Dec 21 to Jan 21 cycle average; musicfast-audio 4,691.6 MiB is 91.5%, previews 358.3 MiB, covers 77.0 MiB. Database, changgigo Free: cap 0.5 GB at 0.711 GB; open-go-kr-archive 678.39 MB with documents 587 MB and files 64 MB. Billing, changgi Pro: projected $49.46 a month, Pro $25.00 plus compute $19.96 plus tax $4.50, three Micros at $9.68 each is $29.04 minus a $10 credit. Plan B reaches $27.50 a month, 44% down. Grace ends 2027-01-28.">
  <rect x="0" y="0" width="900" height="470" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Three layers, three different overruns</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-30 06:45–07:20 KST · dashboard and Storage API · read-only · 0 changes</text>

  <rect x="16" y="68" width="282" height="318" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="30" y="92" font-size="12.5" font-weight="700" fill="#0f766e">1. Storage · changgigo (Free)</text>
  <text x="30" y="112" font-size="11" fill="#0f172a">cap 1 GB · real 5.376 GB (163%)</text>
  <text x="30" y="130" font-size="11" fill="#0f172a">3,351 objects · 3 buckets · 1,117 tracks</text>
  <text x="30" y="152" font-size="10.5" fill="#b45309">dashboard 1.631 GB = cycle average</text>
  <text x="30" y="168" font-size="10.5" fill="#64748b">Dec 21–Jan 21 · upload done Dec 27 01:32</text>
  <text x="30" y="190" font-size="11" fill="#0f172a">musicfast-audio 4,691.6 MiB (91.5%)</text>
  <text x="30" y="208" font-size="11" fill="#0f172a">musicfast-previews 358.3 MiB (7.0%)</text>
  <text x="30" y="226" font-size="11" fill="#0f172a">musicfast-covers 77.0 MiB (1.5%)</text>
  <text x="30" y="248" font-size="10.5" fill="#64748b">1:1 with music_tracks 1,117 rows · 0 orphans</text>
  <rect x="30" y="264" width="254" height="52" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="42" y="284" font-size="11" font-weight="700" fill="#0f766e">Plan A: audio masters to R2</text>
  <text x="42" y="302" font-size="10.5" fill="#0f172a">move 4.69 GiB → 0.46 GB left</text>

  <rect x="309" y="68" width="282" height="318" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="323" y="92" font-size="12.5" font-weight="700" fill="#b45309">2. Database · changgigo (Free)</text>
  <text x="323" y="112" font-size="11" fill="#0f172a">cap 0.5 GB · real 0.711 GB (142%)</text>
  <text x="323" y="130" font-size="11" fill="#0f172a">open-go-kr-archive 678.39 MB</text>
  <text x="323" y="152" font-size="11" fill="#0f172a">documents · 38 cols · est. 0 rows</text>
  <text x="323" y="168" font-size="10.5" fill="#64748b">587 MB (suspected deleted-row bloat)</text>
  <text x="323" y="188" font-size="11" fill="#0f172a">files · 18 cols · est. 0 rows · 64 MB</text>
  <text x="323" y="208" font-size="11" fill="#0f172a">collection_runs · 173 rows · 288 kB</text>
  <text x="323" y="230" font-size="10.5" fill="#64748b">shipfast-ai 45.14 MB = shared by 5 products</text>
  <rect x="323" y="264" width="254" height="52" rx="8" fill="#fff7ed" stroke="#b45309"/>
  <text x="335" y="284" font-size="11" font-weight="700" fill="#b45309">VACUUM FULL candidate (not run)</text>
  <text x="335" y="302" font-size="10.5" fill="#0f172a">documents · files → under 0.5 GB</text>

  <rect x="602" y="68" width="282" height="318" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="616" y="92" font-size="12.5" font-weight="700" fill="#0f172a">3. Billing · changgi (Pro)</text>
  <text x="616" y="112" font-size="11" fill="#0f172a">projected $49.46 / mo (due Jan 29)</text>
  <text x="616" y="130" font-size="11" fill="#0f172a">Pro $25.00 + compute $19.96</text>
  <text x="616" y="148" font-size="11" fill="#0f172a">+ tax 10.01% $4.50 = $49.46</text>
  <text x="616" y="170" font-size="10.5" fill="#64748b">3 × Micro $9.68 = $29.04 − $10 credit</text>
  <text x="616" y="192" font-size="11" fill="#0f172a">semi-dashboard 2.4 GB · 50 tables</text>
  <text x="616" y="210" font-size="11" fill="#0f172a">records-ai-ws 695.9 MB · 43 tables</text>
  <text x="616" y="228" font-size="11" fill="#0f172a">stock-valuation 278.6 MB · 8 tables</text>
  <text x="616" y="246" font-size="10.5" fill="#64748b">stock has no GitHub source · anon direct read</text>
  <rect x="616" y="264" width="254" height="52" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="628" y="284" font-size="11" font-weight="700" fill="#0f766e">Plan B: $27.50 / mo (−44%)</text>
  <text x="628" y="302" font-size="10.5" fill="#0f172a">absorb records into semi + stock to new Free org</text>

  <rect x="16" y="400" width="868" height="34" rx="8" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="30" y="422" font-size="11" fill="#991b1b">Grace ends 2027-01-28 → HTTP 402 for changgigo → ShipFast, MusicFast, DramaFast, ClubFast, BookFast + open-go-kr-archive stop</text>
  <text x="24" y="456" font-size="10" fill="#64748b">Source: deliverables/supabase-quota-merge-20261230/REPORT.md · storage_inventory.json (2026-12-30 06:50) · db_tables/*.tsv</text>
</svg>
<figcaption>Figure 1. Storage overruns in changgigo Free at 5.38 GB, the database in the same org at 0.711 GB, and billing in changgi Pro across three Micro databases.</figcaption>
</figure>

## Counting 3,351 objects at 5.38 GB: all of it is the MusicFast catalogue

At 06:50 KST on December 30 I listed every object in the three buckets of the `shipfast-ai` project through the Storage API.

| Bucket | Access | Objects | Size | Share |
|---|---|---:|---:|---:|
| `musicfast-audio` | Private | 1,117 | 4,691.6 MiB (4,919.5 MB) | 91.5% |
| `musicfast-previews` | Public | 1,117 | 358.3 MiB (375.7 MB) | 7.0% |
| `musicfast-covers` | Public | 1,117 | 77.0 MiB (80.7 MB) | 1.5% |
| Total | | 3,351 | 5,126.9 MiB = 5.376 GB | 100% |

Matching paths 1:1 against the 1,117 rows of `music_tracks` gave 0 missing, 0 orphans and 0 duplicate paths. All 15 free tracks and 1,102 locked tracks are stored. Previews are 328.5 KB each; covers run from 23.0 to 153.8 KB. The audio average is 4,301 KB (min 2,352, max 6,212), which is 192 kbps MP3 at a mean length of 183 seconds.

The other eight projects hold 0 storage. The `documents` bucket of `open-go-kr-archive` has 0 files too. There are no test uploads, unused buckets, duplicates or orphan files. Nothing can be deleted safely. The 5.38 GB is the live MusicFast catalogue itself.

## The database over quota is one project: open-go-kr-archive at 678.39 MB

One project causes the database overrun: `open-go-kr-archive`, at 678.39 MB across three tables.

| Table | Columns | Estimated rows | Estimated size |
|---|---:|---:|---:|
| `documents` | 38 | 0 | 587 MB |
| `files` | 18 | 0 | 64 MB |
| `collection_runs` | 9 | 173 | 288 kB |

An estimated 0 rows taking 587 MB looks like bloat from deleted rows whose space was never reclaimed. That is a hypothesis built on the dashboard's estimated sizes. The proposed action is to run `VACUUM FULL documents; VACUUM FULL files; ANALYZE;` in the SQL editor. It may lock the tables for seconds to minutes; `REINDEX` follows if needed. This has not been run either.

The `shipfast-ai` database at 45.14 MB is shared by five products and must not be touched. The remaining seven projects are Paused and cost 0.

## To get under 1 GB, move the 4.69 GiB of audio masters to R2

Of the 5.376 GB, 91.5% is the original MP3 files. Previews plus covers add up to 435.3 MiB (0.46 GB), which sits under the 1 GB cap.

| Plan | Method | Storage left | Notes |
|---|---|---:|---|
| A (recommended) | Move `musicfast-audio` 1,117 objects (4.69 GiB) to Cloudflare R2, verify, then delete from Supabase | 435.3 MiB (0.46 GB) | R2 free 10 GB, 0 egress · one code location to change |
| B | A plus previews and covers to R2 | 0 B | would need `preview_url` and `cover_url` updated in 1,117 rows · more work |
| C | Upgrade changgigo to Pro | 100 GB cap | +$25/mo · against the saving goal |
| D | Recompress audio to 64 kbps only | about 1.8 GB | cannot reach 1 GB |

Plan A takes six steps. Create an R2 bucket and API token, upload the 1,117 local masters under the same `audio/<id>.mp3` keys, and check count and size. Switch `createSignedAudioUrl` in MusicFast `src/lib/server/storage.ts` and the signed URL in `/api/download/[id]` to R2 presigned GET with a 900-second TTL, and add `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` and `R2_BUCKET`. After deploy, check on the live site that free tracks answer 302, previews work, and the download signed URL answers 200 or 206. Only after that passes, delete the 1,117 Supabase objects. The deletion list is ready in `musicfast-audio-objects.txt` with 1,117 lines.

The timing is calculated too. The cycle runs December 21 to January 21, 31 days. With 5.376 GB stored since 01:32 on December 27, deleting on the morning of December 30 puts the cycle average at about 0.97 GB. By the evening it is 1.06 GB, and every day later adds about 0.16 GB. The hard deadline is the cycle reset on January 21, 2027. Actual storage must be down to 0.46 GB before then so the next cycle starts at 0.46 GB and the HTTP 402 after the January 28 grace end is avoided.

## Three Pro projects, each billed as its own Micro instance

The overrun on the billing layer is in the `changgi` org (Pro). Its cycle runs from December 29, 2026 to January 29, 2027. The Upcoming Invoice shows Pro Plan $25.00, projected compute $19.96, subtotal $44.96, tax $4.50 and a total of $49.46 due January 29. The spend cap is enabled.

| Project | ref | Region | DB | WAL | Disk (of 8 GB) | Tables | Estimated rows |
|---|---|---|---:|---:|---:|---:|---:|
| `semi-dashboard` | `zhhdbwxlurgozdqesfkp` | ap-southeast-1 | 2.4 GB | 224 MB | 36% | 50 | 10,578,903 |
| `records-ai-workspace` | `wmrvypokepngnbcgsjkn` | ap-northeast-2 | 695.9 MB | 112 MB | 12% | 43 | 580,136 |
| `stock-valuation-platform` | `emntsjwdnkkjtiellnsz` | ap-northeast-2 | 278.6 MB | 96 MB | 7% | 8 | 273,171 |

All three run on Micro instances. The rate is $0.01344 per hour, which is $9.68 for 720 hours a month. Three of them cost $29.04; after the $10 Pro compute credit that is $19.04. The dashboard projection was $19.96. Usage shows Egress 0.069/250 GB, Storage 0/100 GB, MAU 0/100,000, Edge Function 21 and Log Ingestion 0.041/20 GB, so nothing outside database and compute is over. None of the three apps uses Supabase Storage or Auth.

Inside the databases the three projects have different shapes.

- **semi-dashboard** has 50 tables and an estimated 10,578,903 rows. `price_history` (7,387,366 rows, 1,555 MB) and `agent_opinions` (2,327,212 rows, 668 MB) are most of it. Next.js 15, 94 API routes, 22 Vercel Crons, 17 migration files. All code uses the default `public` schema.
- **records-ai-workspace** has 43 tables and 580,136 rows. `ontology_sources` 168,270 rows at 135 MB, `paper_sections` 19,795 rows at 122 MB, `ontology_relationships` 107,463 rows at 72 MB, `kv_cache` 30,331 rows at 69 MB. Its extensions include `vector`, and it calls `createClient` in 6 places.
- **stock-valuation-platform** has 8 tables and 273,171 rows; `valuation_results` (249,638 rows, 245 MB) is nearly all of it. This app has no GitHub repository. It was deployed by hand with the Vercel CLI in April 2026 and has no Git link. The browser calls Supabase REST directly with a single anon key.

Memory use was 41% for semi, 59% for records and 39% for stock.

## The stock project has no source, so Plan B absorbs and moves

The first calculation was to merge the three databases into one. At Micro rates the three cost $29.04, so one would be $9.68, covered by the $10 credit, leaving Pro at $25 and a total of $27.50. One project blocks that arithmetic. `stock-valuation-platform` has no source repository, so its app cannot be changed, and it reads the `public` schema directly with an anon key. Moving its tables to a new schema name breaks the app.

Plan B came out of that constraint. Step 1 absorbs `records-ai-workspace` into the `semi-dashboard` project as a `records` schema. Step 2 transfers `stock-valuation-platform` to a new Free org.

The preparation for step 1 is in the SQL draft. Back up each project with `pg_dump`, create schema `records` on the `semi-dashboard` host, and add the extensions records used: `vector`, `pg_trgm` and `pg_net`. Rewrite the `public.` prefix in the dump to `records.`, load it and apply grants. Add `records` to Exposed schemas in the dashboard, add `db: { schema: 'records' }` to the 6 `createClient` calls in records, switch the Vercel environment variables to the host values and redeploy. Verify `/api/health`, reads and writes. Delete the original project after a week of observation, and the Micro count drops from 3 to 2.

<!--code:deliverables/supabase-quota-merge-20261230/merge_schema_setup.sql · records schema setup (excerpt, comments translated)-->
```sql
create schema if not exists records;

-- extensions the records project used
create extension if not exists vector   with schema extensions;
create extension if not exists pg_trgm  with schema extensions;
create extension if not exists pg_net   with schema extensions;

grant usage on schema records to anon, authenticated, service_role;
grant all on all tables    in schema records to anon, authenticated, service_role;
grant all on all sequences in schema records to anon, authenticated, service_role;
grant all on all functions in schema records to anon, authenticated, service_role;
-- after restore: ANALYZE; NOTIFY pgrst, 'reload schema';
```

Step 2 needs a fresh Free org because `changgigo` already has 2 of 2 active projects and is over quota. The stock database of 278.6 MB fits the 0.5 GB Free limit and its Storage is 0. A Free project can be auto-paused after 7 days of inactivity, though.

| State | Compute | After credit | Pro | Monthly bill incl. tax | Saving |
|---|---:|---:|---:|---:|---:|
| Current (3 Micro) | $29.04 | $19.04 (projected $19.96) | $25 | $49.46 | — |
| records into semi (2 Micro) | $19.36 | $9.36 | $25 | about $37.80 | −$11.66/mo |
| + stock to new Free org (1 Micro) | $9.68 | $0 | $25 | about $27.50 | −$21.96/mo (−44%) |
| Alternative A: 3 into 1 Small | $14.83 | $4.83 | $25 | about $32.82 | −$16.64/mo |

The yearly saving is $21.96 × 12 ≈ $264, about 0.36 to 0.38 million won at the rate used in the report.

Alternative A merges all three into one database. Using the sourceless stock project as the host leaves the stock app unchanged. It means moving 3.1 GB of data, and memory use of 41%, 59% and 39% does not fit in one Micro (1 GB). The host has to be a Small at $0.0206 per hour ($14.83 a month), which puts the bill at about $32.82. That costs more than Plan B and takes more work.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram: monthly bill with tax. Current three Micros cost 49.46 dollars. Step 1 absorbing records into semi costs 37.80 dollars, saving 11.66. Plan B moving stock to a new Free org costs 27.50 dollars, saving 21.96 or 44 percent. Alternative A with one Small costs 32.82 dollars, saving 16.64.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Pro monthly bill $49.46 → $27.50 (with tax, dashboard projection)</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">Scale: $10 = 100 px · Pro $25.00 + compute + tax 10.01% · Micro $0.01344/h × 720h = $9.68</text>

  <text x="24" y="94" font-size="11.5" font-weight="700" fill="#0f172a">Current · 3 Micro</text>
  <rect x="220" y="78" width="495" height="26" rx="5" fill="#b91c1c"/>
  <text x="727" y="96" font-size="12" font-weight="700" fill="#0f172a">$49.46</text>

  <text x="24" y="144" font-size="11.5" font-weight="700" fill="#0f172a">Step 1 · records→semi</text>
  <rect x="220" y="128" width="378" height="26" rx="5" fill="#b45309"/>
  <text x="610" y="146" font-size="12" font-weight="700" fill="#0f172a">$37.80 · −$11.66/mo</text>

  <text x="24" y="194" font-size="11.5" font-weight="700" fill="#0f766e">Plan B · 1 Micro</text>
  <rect x="220" y="178" width="275" height="26" rx="5" fill="#0f766e"/>
  <text x="507" y="196" font-size="12" font-weight="700" fill="#0f766e">$27.50 · −$21.96/mo (−44%)</text>

  <text x="24" y="244" font-size="11.5" font-weight="700" fill="#0f172a">Alt A · 1 Small</text>
  <rect x="220" y="228" width="328" height="26" rx="5" fill="#64748b"/>
  <text x="560" y="246" font-size="12" font-weight="700" fill="#0f172a">$32.82 · −$16.64/mo</text>

  <line x1="220" y1="70" x2="220" y2="268" stroke="#475569" stroke-width="1.2"/>
  <line x1="220" y1="268" x2="760" y2="268" stroke="#475569" stroke-width="1.2"/>

  <rect x="24" y="292" width="852" height="46" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="38" y="312" font-size="11" fill="#0f172a">Yearly saving: −$21.96 × 12 ≈ $264 · effort 2–3 hours · rollback: restore env values</text>
  <text x="38" y="330" font-size="10.5" fill="#0f766e">Before execution: 0 changes made in this audit · final deletion only after a week of observation</text>
</svg>
<figcaption>Figure 2. Plan B absorbs records into semi and moves stock to a new Free org, cutting Micro instances from three to one.</figcaption>
</figure>

## Three layers measured, nothing changed yet

This audit was read-only. No project deletion, transfer or pause, no object deletion, payment, upgrade, app code change, environment variable change or dump and restore was made. The current state is an investigation with a proposal. Execution approval has not been given.

What should not happen at this stage is written down too. Original projects go only after verification and a week of observation. Pro projects cannot be paused; the Pause button is disabled and the dashboard says they "will always be running". App code, environment variables and dumps stay untouched until approval.

Four risks remain. A stock project moved to a Free org can be auto-paused after 7 days of inactivity. Absorbing records can miss RLS policies or the pgvector extension. Preventing write loss during cutover needs a low-traffic window and a freeze. The semi database grows by about 0.7 GB a month, so its 8 GB disk fills before long. After the merge, 3.4 GB of data plus WAL and system comes to about 4.5 GB (56%), and old rows in `price_history` need pruning alongside.

## What I measured and what is still unchecked

These are the measured values: the Usage Summary Storage Size 1.631/1 GB (163%), Database Size 0.711/0.5 GB (142%), grace period ending 2027-01-28. The full Storage API listing: 3,351 objects, 5,376,987,503 bytes (5.376 GB), and buckets of 4,691.6 MiB, 358.3 MiB and 77.0 MiB. The `open-go-kr-archive` database at 678.39 MB with its three tables. The `changgi` Pro projection of $49.46 and the three projects' database sizes, table counts and estimated rows. At 08:43 today I re-read `storage_inventory.json` and `db_tables/*.tsv` and got the same numbers.

Some things stay unchecked. Whether the period average is the official quota criterion is not confirmed by the dashboard wording. How much `VACUUM FULL` would reclaim is a hypothesis until it runs. Per-table rows and sizes are dashboard estimates. The won conversion of about 0.36 to 0.38 million is the report's conversion of $264.

<figure>
<img src="/blog/assets/2026-12-30/supabase-quota-en-1230.png" alt="Terminal capture: read-only audit on 2026-12-30 at 06:50 KST, 0 changes. musicfast-audio 1,117 objects 4,691.6 MiB 91.5% private, musicfast-previews 1,117 objects 358.3 MiB 7.0% public, musicfast-covers 1,117 objects 77.0 MiB 1.5% public, total 3,351 objects 5,126.9 MiB = 5.376 GB. 1:1 with music_tracks 1,117 rows, missing 0, orphans 0, duplicate paths 0, test buckets 0. Dashboard Usage Summary cycle Dec 21 to Jan 21, Storage Size 1.631/1 GB 163% Average in period 1.63 GB, Database Size 0.711/0.5 GB 142%, grace ends 2027-01-28 HTTP 402. open-go-kr-archive DB 678.39 MB, documents 587 MB est. 0 rows, files 64 MB est. 0 rows. changgi Pro Upcoming Invoice cycle Dec 29 to Jan 29, Pro $25.00 + compute $19.96 = $44.96 + tax $4.50 = $49.46 due Jan 29. 3 × Micro $0.01344/h × 720h = $9.68 → $29.04 − $10 credit → $19.04 projected $19.96. semi-dashboard 2.4 GB 50 tables 10,578,903 rows, records-ai-ws 695.9 MB 43 tables 580,136 rows, stock-valuation 278.6 MB 8 tables 273,171 rows no GitHub source. Plan B: absorb records into semi −$11.66 → $37.80, move stock to a new Free org −$10.30 → $27.50/mo −44%." width="820" height="550" loading="lazy" decoding="async">
<figcaption>Figure 3. The read-only audit at 06:50 KST on 2026-12-30. Nothing was changed in storage, database or billing; execution awaits approval.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

Between 06:45 and 07:20 KST on December 30, 2026 I read the dashboard and the Storage API in read-only mode. `storage_inventory.json` (06:50 KST): 3,351 objects, 5,376,987,503 bytes, 5,126.9 MiB. `db_tables/*.tsv`: semi-dashboard 50 tables and 10,578,903 rows, records-ai-workspace 43 tables and 580,136 rows, stock-valuation-platform 8 tables and 273,171 rows. `merge_schema_setup.sql` is a 3,881-byte draft and has not been run. `musicfast-audio-objects.txt` holds 1,117 lines of deletion candidates. At 08:43 today I re-read the same files and the numbers matched. Changes made in this audit: 0.

</aside>

---

**References**

- Korean edition (same figures, Korean text): https://changgi.archives.ai.kr/blog/posts/supabase-5gb-quota-audit.html
- Earlier post — Where Do You Put 1,117 Songs (4.9 GB) When the Serverless Function Caps at 250 MB? (MusicFast signed URLs): https://changgi.archives.ai.kr/blog/en/posts/musicfast-signed-url-1117.html
- Supabase — Storage documentation: https://supabase.com/docs/guides/storage
- Supabase — Pricing (Free, Pro, compute rates): https://supabase.com/pricing
- Cloudflare R2 — Pricing (10 GB free, zero egress): https://developers.cloudflare.com/r2/pricing/
- PostgreSQL — VACUUM FULL documentation: https://www.postgresql.org/docs/current/sql-vacuum.html
