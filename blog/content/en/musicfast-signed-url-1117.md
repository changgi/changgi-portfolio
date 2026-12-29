---
title: "Where Do You Put 1,117 Songs (4.9 GB) When the Serverless Function Caps at 250 MB?"
slug: musicfast-signed-url-1117
lang: en
date: 2026-12-27
category: architecture
summary: "1,117 tracks (4,919.5 MB) could not fit inside a 250 MB Vercel function bundle, so MusicFast moved them into three Supabase Storage buckets and made every request check entitlement before answering with a 302 to a 900-second signed URL. Upload and verification passed 1,117/1,117, the build went live as version 0.2.0, and the first live check caught an edge-cache bug in the preview redirect."
dek: "The function returns a 302 header and Supabase Storage sends the bytes. Here are the sizes of the three buckets, the two signed-URL lifetimes, the upload measurements, and the cache header the first live check exposed."
tags: ["MusicFast", "Supabase Storage", "Signed URL", "Vercel", "Serverless"]
og: /blog/og/musicfast-signed-url-en.png
pair: /blog/posts/musicfast-signed-url-1117.html
brief:
  question: "Where do 1,117 songs (4.9 GB) go when a serverless function bundle tops out at 250 MB?"
  answer: "Keep the masters in a private Supabase Storage bucket, check entitlement on every request, and answer with a 302 to a 900-second signed URL. Upload and verification passed 1,117/1,117."
  audience:
    - "Developers attaching large static files to serverless functions"
    - "Engineers designing Supabase Storage permissions and signed URLs"
    - "Product owners growing a music or media catalog past 1,000 items"
  layers:
    - "L1 — the 250 MB and 4.5 MB caps"
    - "L2 — three buckets, one 302"
    - "L3 — upload, then the deploy"
hook: "1,117 songs, 4.9 GB of MP3, built for a serverless function that tops out at 250 MB. The function now returns a 302 header and Supabase Storage sends the bytes."
linkedin_problem: "A 250 MB function bundle and a 4.5 MB response body cap leave no room for a 5 GB music catalog. The fix was to move the audio to object storage and gate every request with a signed URL."
linkedin_points:
  - "Three buckets, 1,117 objects each: musicfast-audio (private, 4,919.5 MB), musicfast-previews (public, 375.7 MB, 42 s at 64 kbps), musicfast-covers (public, 80.7 MB, 640x640). Audio inside the function bundle: 0 B."
  - "Every request re-checks the session cookie. Entitled listeners get a 302 to a 900-second signed URL (120 seconds for downloads with an attachment filename); everyone else gets a 302 to the public 42-second preview. Supabase Storage answers Range requests with 206."
  - "Upload took 176.7 s for 1,064 tracks, 5,134 MB at 29 MB/s, 0 failures; storage verification passed 1,117/1,117. The build is live on musicfast.archives.ai.kr (health 0.2.0, 1,117 tracks, 15 free). The first live check caught the preview 302 cached at the edge and served to a signed-in listener; setting it to private, no-store fixed it."
linkedin_lesson: "When a serverless function cannot hold the bytes, keep the function small and let it hand out short-lived permission instead."
hashtags: ["#Supabase", "#Serverless", "#Vercel", "#SignedURL", "#Architecture"]
---

In the early hours of December 27 we put 1,117 tracks into MusicFast. The MP3 files alone weigh 4,919.5 MB, the result of folding ten volumes and five collections of AI-made songs into one catalog. The day before, the site served 24 tracks. Those 24 sat in a `private-audio/` folder next to the server code, and once the catalog passed a thousand songs that arrangement hit the 250 MB Vercel function bundle limit.

The audio moved outside the function. Supabase Storage now holds one private bucket and two public buckets, and every request checks the session cookie before answering with a 302 to a signed URL. What the function returns is a redirect header; the 4.9 GB of bytes come straight from Storage.

## At the 250 MB bundle wall, 4.9 GB does not fit

The old layout was simple. The 24 MP3 files, previews and covers lived in `private-audio/` (61 MB) and `public/` inside the repository, and `outputFileTracingIncludes` in `next.config.ts` bundled them with the function. At 61 MB it stayed well under 250 MB.

Put 1,117 tracks in the same place and the number becomes 4,919.5 MB. Vercel's limits page lists the function size cap as 250 MB uncompressed, and that number applies to Node runtime functions. The catalog is roughly 20 times over it.

There was a second option: move the files to Storage and have the function read and stream them. This round skipped it. Vercel caps a non-streamed function response body at 4.5 MB and returns `500 FUNCTION_RESPONSE_PAYLOAD_TOO_LARGE` above that. Of the 1,117 tracks, 46 are larger than 4.5 MiB and the largest is 6.36 MB. A branch that routed only those 46 down another path would add code; sending every track through the same 302 path was shorter.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

Across the catalog the MP3 files range from 2.41 MB to 6.36 MB, and 46 files exceed 4.5 MiB. The figures add up the 1,117 entries in the `upload_state.json` file.
</aside>

## The masters stay locked, previews and covers stay open

Storage holds three buckets. The full tracks in `musicfast-audio` are private, while the 42-second previews in `musicfast-previews` and the covers in `musicfast-covers` are public. Each bucket holds 1,117 objects.

| Bucket | Access | Object path | Objects | Size | Role |
|---|---|---|---:|---:|---|
| `musicfast-audio` | private | `audio/<id>.mp3` | 1,117 | 4,919.5 MB | Full track, signed URL 900 s |
| `musicfast-previews` | public | `previews/<id>.mp3` | 1,117 | 375.7 MB | 42 s preview, 64 kbps |
| `musicfast-covers` | public | `covers/<id>.jpg` | 1,117 | 80.7 MB | 640×640 JPEG |

The full tracks went up as the original MP3 files without re-encoding. A preview is the first 42 seconds cut by ffmpeg, encoded at 64 kbps, with a 0.4 s fade-in and a 1.8 s fade-out starting at 40.2 s. Each clip is about 336 KB, 375.7 MB across the catalog. Covers are centre-cropped to 640×640 and saved as JPEG at quality 4, 80.7 MB in total. ffmpeg writes to a pipe, so no temporary file touches the disk.

The `private-audio/` folder and `outputFileTracingIncludes` are gone. Audio left inside the function bundle: 0 bytes.

<figure>
<img src="/blog/assets/2026-12-27/musicfast-buckets-en-1227.png" alt="Table capture: MusicFast Supabase Storage buckets. musicfast-audio private audio/&lt;id&gt;.mp3 1,117 objects 4,919.5 MB full track signed URL 900 s; musicfast-previews public previews/&lt;id&gt;.mp3 1,117 objects 375.7 MB 42 s preview 64 kbps; musicfast-covers public covers/&lt;id&gt;.jpg 1,117 objects 80.7 MB 640×640 cover. Total 5,375.9 MB, audio inside the function bundle 0 B, largest track 6.36 MB, 46 files above 4.5 MiB, upload 1,117/1,117." width="820" height="314" loading="lazy" decoding="async">
<figcaption>Figure 1. Storage is split into three buckets. The locked masters are reachable only through a signed URL; previews and covers use public addresses.</figcaption>
</figure>

## Check entitlement on every request, then hand over a 302

The browser's `<audio>` element calls `/api/stream/[id]`. The route is `force-dynamic`, so each request reads the session cookie to identify the viewer and asks `isTrackEntitled` whether the track is free, whether a pass is active, or whether this account unlocked it.

Without entitlement the route sends a 302 to the public preview, with `Cache-Control: public, max-age=3600` and `X-MusicFast-Stream: preview`. With entitlement it calls `createSignedAudioUrl(audioPath, { ttlSeconds: 900 })` and sends a 302 to the result, with `Cache-Control: private, no-store` and `X-MusicFast-Stream: full`. When the browser follows that URL, Supabase Storage answers the range request with 206 and `Accept-Ranges: bytes`.

<!--code:src/app/api/stream/[id]/route.ts-->
```ts
const viewer = await getViewer();
const entitled = isTrackEntitled(track, viewer.access);

if (!entitled) {
  const res = NextResponse.redirect(track.preview, 302);
  res.headers.set("Cache-Control", "public, max-age=3600");
  res.headers.set("X-MusicFast-Stream", "preview");
  return res;
}

const signedUrl = await createSignedAudioUrl(track.audioPath, { ttlSeconds: 900 });
if (!signedUrl) return NextResponse.json({ error: { code: "audio_unavailable" } }, { status: 503 });
const res = NextResponse.redirect(signedUrl, 302);
res.headers.set("Cache-Control", "private, no-store");
res.headers.set("X-MusicFast-Stream", "full");
```

<figure>
<svg viewBox="0 0 900 440" role="img" aria-label="Diagram: MusicFast audio streaming flow. The browser calls /api/stream/[id]; the Vercel function checks the session cookie and entitlement. Without entitlement it returns a 302 to the 42-second preview in the public musicfast-previews bucket; with entitlement it returns a 302 to a 900-second signed URL in the private musicfast-audio bucket. Supabase Storage sends the bytes directly with Range 206. The bottom band lists the numbers: 250 MB bundle limit, 4.5 MB response body limit, largest track 6.36 MB, 46 files above 4.5 MiB, 0 B of audio in the function bundle, 5,375.9 MB in Storage.">
  <rect x="0" y="0" width="900" height="440" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Audio stays outside the bundle — the function checks rights, Storage sends bytes</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">MusicFast 2026-12-27 · /api/stream/[id] · force-dynamic · checked per request from the session cookie</text>

  <rect x="16" y="86" width="140" height="84" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="86" y="114" font-size="12.5" font-weight="700" fill="#0f172a" text-anchor="middle">Browser &lt;audio&gt;</text>
  <text x="86" y="136" font-size="11" fill="#334155" text-anchor="middle">GET /api/stream/&#123;id&#125;</text>
  <text x="86" y="156" font-size="11" fill="#334155" text-anchor="middle">seeks with Range</text>

  <line x1="156" y1="128" x2="190" y2="128" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr1227a)"/>

  <rect x="190" y="72" width="270" height="152" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="204" y="96" font-size="12.5" font-weight="700" fill="#0f766e">Vercel Function · /api/stream/[id]</text>
  <text x="204" y="120" font-size="11" fill="#0f172a">1. getViewer() — session cookie</text>
  <text x="204" y="140" font-size="11" fill="#0f172a">2. isTrackEntitled() — free · pass · unlocked</text>
  <text x="204" y="160" font-size="11" fill="#0f172a">3. not entitled → 302 to preview</text>
  <text x="204" y="180" font-size="11" fill="#0f172a">4. entitled → mint signed URL → 302</text>
  <text x="204" y="206" font-size="10.5" fill="#64748b">no body · the redirect header is the response</text>

  <line x1="460" y1="104" x2="520" y2="104" stroke="#64748b" stroke-width="1.6" marker-end="url(#arr1227a)"/>
  <text x="462" y="97" font-size="10.5" fill="#475569">no right · 302</text>
  <line x1="460" y1="210" x2="520" y2="230" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr1227a)"/>
  <text x="462" y="232" font-size="10.5" fill="#0f766e">entitled · 302</text>

  <rect x="520" y="66" width="360" height="78" rx="10" fill="#ffffff" stroke="#64748b" stroke-dasharray="5 3"/>
  <text x="534" y="88" font-size="12.5" font-weight="700" fill="#334155">musicfast-previews · public</text>
  <text x="534" y="108" font-size="11" fill="#334155">42 s preview (64 kbps) · 1,117 objects · 375.7 MB</text>
  <text x="534" y="128" font-size="11" fill="#334155">Cache-Control: public, max-age=3600</text>

  <rect x="520" y="170" width="360" height="126" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="534" y="192" font-size="12.5" font-weight="700" fill="#0f766e">musicfast-audio · private</text>
  <text x="534" y="212" font-size="11" fill="#0f172a">1,117 MP3 objects · 4,919.5 MB · no public URL</text>
  <text x="534" y="232" font-size="11" fill="#0f172a">signed URL TTL 900 s → 302 Location</text>
  <text x="534" y="252" font-size="11" fill="#0f172a">Supabase Storage answers Range 206 directly</text>
  <text x="534" y="278" font-size="10.5" fill="#64748b">X-MusicFast-Stream: full · Cache-Control: private, no-store</text>

  <rect x="16" y="314" width="868" height="100" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="338" font-size="12" font-weight="700" fill="#0f172a">The numbers that built the wall, and how they were avoided</text>
  <text x="30" y="360" font-size="11.5" fill="#334155">Vercel function bundle 250 MB (uncompressed) · response body 4.5 MB (non-streamed) · largest track 6.36 MB · 46 files above 4.5 MiB</text>
  <text x="30" y="380" font-size="11.5" fill="#0f766e">Audio inside the bundle was 4,919.5 MB / after the move: 0 B in the bundle · 5,375.9 MB in Storage</text>
  <text x="30" y="402" font-size="10.5" fill="#64748b">Source: deliverables/musicfast/BULK_1117_20261227.md · changgi/musicfast commit e284e17 · Vercel Functions Limits docs</text>
  <defs>
    <marker id="arr1227a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>Figure 2. One 302 per request. The function confirms the right to listen, and the private signed URL or the public preview delivers the bytes.</figcaption>
</figure>

## Signed URLs last 15 minutes for streams and 120 seconds for downloads

The two paths use different lifetimes. For streaming, the `<audio>` element receives a signed URL once and keeps using it for seeks and loops, so the URL has to outlive one song. The 1,117 tracks total 204,490 seconds of audio, 183.1 seconds on average. 900 seconds covers about four and a half average tracks.

A download ends once the file is saved. That path uses a 120-second signed URL and passes an attachment name to Storage in the form `Content-Disposition: attachment; filename*=UTF-8''{no} {title} (AiM).mp3`. The `/api/download/[id]` route returns 401 for a visitor who is not signed in and 402 for a signed-in account on a locked track. On success it answers with a 302 and writes a `music_log_download` row; a failed log never blocks the download.

When a signed URL cannot be minted, because Storage configuration is missing or the call fails, both routes return 503 with `audio_unavailable`. The failure is logged and the redirect is dropped.

<figure>
<svg viewBox="0 0 900 340" role="img" aria-label="Diagram: three signed URL lifetimes on a seconds axis. Stream TTL 900 seconds spans the whole axis, download TTL 120 seconds, preview clip 42 seconds, average track length 183.1 seconds. After an entitlement check the stream route calls createSignedUrl with 900 seconds and returns 302; visitors without entitlement get a 302 to the public preview with Cache-Control max-age 3600; downloads pass a 401 or 402 guard and get a 120-second signed URL with an attachment header. The catalog total of 204,490 seconds divided by 1,117 tracks gives 183.1 seconds.">
  <rect x="0" y="0" width="900" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">How long should a signed URL live — four lifetimes on a seconds axis</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">1,117 tracks total 204,490 s ÷ 1,117 = 183.1 s average · stream 900 s · download 120 s · preview 42 s</text>

  <line x1="80" y1="86" x2="80" y2="250" stroke="#cbd5e1"/>
  <line x1="880" y1="86" x2="880" y2="250" stroke="#cbd5e1"/>
  <text x="80" y="270" font-size="11" fill="#475569" text-anchor="middle">0 s</text>
  <text x="190" y="270" font-size="11" fill="#475569" text-anchor="middle">120 s</text>
  <text x="247" y="288" font-size="11" fill="#b45309" text-anchor="middle">avg 183 s</text>
  <text x="400" y="270" font-size="11" fill="#475569" text-anchor="middle">300 s</text>
  <text x="640" y="270" font-size="11" fill="#475569" text-anchor="middle">600 s</text>
  <text x="880" y="270" font-size="11" fill="#475569" text-anchor="middle">900 s</text>

  <text x="24" y="112" font-size="12" font-weight="700" fill="#0f766e">Stream TTL</text>
  <rect x="80" y="98" width="800" height="24" rx="4" fill="#0f766e"/>
  <text x="88" y="115" font-size="11.5" font-weight="700" fill="#ffffff">900 s · createSignedUrl(audioPath, 900) → 302</text>

  <text x="24" y="152" font-size="12" font-weight="700" fill="#334155">Download TTL</text>
  <rect x="80" y="138" width="107" height="24" rx="4" fill="#475569"/>
  <text x="195" y="155" font-size="11.5" font-weight="700" fill="#334155">120 s · attachment</text>

  <text x="24" y="192" font-size="12" font-weight="700" fill="#64748b">Preview</text>
  <rect x="80" y="178" width="38" height="24" rx="4" fill="#94a3b8"/>
  <text x="126" y="195" font-size="11.5" font-weight="700" fill="#475569">42 s · public · Cache-Control max-age=3600</text>

  <line x1="247" y1="90" x2="247" y2="240" stroke="#b45309" stroke-dasharray="4 3"/>
  <text x="247" y="232" font-size="10.5" font-weight="700" fill="#b45309" text-anchor="middle">average track edge</text>

  <rect x="24" y="292" width="852" height="1" fill="#cbd5e1"/>
  <text x="24" y="312" font-size="11.5" fill="#334155">No right → 302 preview · entitled → 302 signed URL · download guarded by 401/402, then 120 s · signing failure → 503</text>
  <text x="24" y="331" font-size="10.5" fill="#64748b">Source: deliverables/musicfast/app/src/lib/server/storage.ts · api/stream/[id]/route.ts · api/download/[id]/route.ts · catalog_summary.json</text>
</svg>
<figcaption>Figure 3. The streaming URL lives 900 seconds, about 4.9 times the average track; the download URL lives 120 seconds and the preview is a public 42-second clip.</figcaption>
</figure>

## 1,117 tracks uploaded in 176.7 seconds

The upload script `upload_assets.py` takes each cover, preview and MP3 from an ffmpeg pipe and pushes it straight to the Storage REST API. With 16 threads it uploaded 1,064 tracks in 176.7 seconds, 5,134 MB at 29 MB/s. There were no failures, and with 3 tracks from an earlier test the total reached 1,117 of 1,117. No temporary files were written, so free disk stayed at 6.4 GB throughout.

After the upload, `verify_storage.py` counted objects and bytes in all three buckets again. Each held 1,117 objects at 4,919.5 MB, 80.7 MB and 375.7 MB, matching the source totals before upload. Public covers and previews returned HEAD 200 for 1,117 of 1,117, and audio fetched through signed URLs returned HEAD 200 with a size match for 1,117 of 1,117. ffprobe on one preview reported 42.031 seconds at a 64,020 bps bitrate.

In the database, a new `music_tracks` table holds 1,117 rows (`0002_music_tracks.sql`). 15 tracks are free and 1,102 are locked at 30 coins each. The catalog draws from six sources.

| Source | Tracks | Numbering |
|---|---:|---|
| AiM 1,000-track archive (vol01–10) | 1,000 | `0001`–`1000` |
| AiM first 100-track collection | 100 | `A001`–`A100` |
| Kayo collection (16–20 survived on disk) | 5 | `K16`–`K20` |
| Christmas Eve worship | 3 | `X01`–`X03` |
| Christmas series | 7 | `E05`, `E10`, `E15`–`E18`, `E22` |
| Tunee A/B test tracks | 2 | `T01`–`T02` |
| Total | 1,117 | |

Kayo tracks 01–15 and the 12 carols from December 16 were left out because their source files were no longer on disk. Timed lyrics (LRC) cover 1,105 tracks; the 12 newest tracks carry plain lyrics.

The original 24 track IDs (`0001-saebyeok-du-siui-piano` and the rest) and chart ranks 1–24 stayed the same. That kept the demo account's 90-coin wallet and its unlock record for track 0002 intact against the new catalog.

<figure>
<img src="/blog/assets/2026-12-27/musicfast-smoke-en-1227.png" alt="Terminal capture: verify_storage.py and local smoke output. musicfast-audio/audio 1117 objects 4919.5 MB, musicfast-covers/covers 1117 objects 80.7 MB, musicfast-previews/previews 1117 objects 375.7 MB, public cover+preview HEAD 200 1117/1117, signed audio HEAD 200 and size==source 1117/1117, preview ffprobe duration 42.031000 bit_rate 64020, audio ffprobe duration 198.710000 bit_rate 256073. Anonymous locked track 0002 gets 302 x-musicfast-stream preview then Range 206 bytes 0-99/336350; anonymous free track 0001 gets 302 full then Range 206 bytes 0-1023/4326656; signed-in unlocked track 0002 gets 302 full then Range 206 bytes 0-2047/3961472; /api/download/0002 gives 302 full then 200 text 3,961,472 B Content-Disposition attachment; /api/download/0003 gives 402 locked. Guards: download 401, unlock 401, checkout 401, wallet 401, playlists 401, webhook nosig 401, bad track 404. /api/health version 0.2.0, tracks 1117, freeTracks 15, series 15, audio supabase-storage-signed-url." width="820" height="697" loading="lazy" decoding="async">
<figcaption>Figure 4. Storage verification and the local smoke run, measured against a production build served by <code>next start</code>.</figcaption>
</figure>

## The 1,117-track list runs 24 per page over 47 pages, and the server searches

`/charts` was rebuilt. It paginates on the server at 24 tracks per page, 47 pages in total, and a search for the city-pop term returns 57 tracks. Series chips (15), a genre select (63), a free/locked filter, and archive, newest and title sorting all work through a GET form. The list pages move without JavaScript.

The home page carries volume rails Vol.01–10 (100 tracks each), five collections outside the volumes, and the 15 free tracks. `/playlists` lists 8 curated playlists and 15 series playlists generated from the catalog. Track pages drop `generateStaticParams` and load 12 tracks from the same series per request. To keep the catalog out of the client bundle, each page passes a queue of 24 tracks, and a string search for catalog entries in `.next/static` returned 0 hits. `sitemap.xml` lists 1,117 track URLs.

## The deploy, and the cache header it caught

The deploy went out at 13:30 KST. Live `/api/health` on musicfast.archives.ai.kr now reports `version: 0.2.0`, `tracks: 1117`, `freeTracks: 15`, `series: 15`, `audio: "supabase-storage-signed-url"`. It needed a token first: the earlier test token had been revoked, and the dashboard in the remote browser had ended in `net::ERR_TUNNEL_CONNECTION_FAILED` that morning. With the tunnel back, a 30-day team token named `musicfast-deploy-20261227` was created (email code to the account mailbox) and deleted right after the deploy with the `DELETE /v3/user/tokens/{tokenId}` call.

The first live check then turned up a bug the local smoke could not see. The preview redirect carried `Cache-Control: public, max-age=3600`. After one anonymous request to `/api/stream/0002`, Vercel's edge cache answered a signed-in request for the same URL with `x-vercel-cache: HIT` and the preview, even though the account had unlocked 0002 and `/api/wallet` listed it. Adding a query string to the URL returned `full`. The preview branch now sends `Cache-Control: private, no-store` (commit `3b9f2f0`, deployed at 13:33 KST). On that build an anonymous request stays `MISS`, and the signed-in request gets the 302 to the signed URL.

On the live build, all 12 routes answered 200 (`/tracks/nope` 404), `/charts` counted 1,117 tracks over 47 pages with 24 rows, and `sitemap.xml` listed 1,117 track URLs. Anonymous requests: locked 0002 got 302 preview and Range 206 for bytes 0-99/336350; free 0001 got 302 full and Range 206 for bytes 0-1023/4326656, and the whole 4,326,656 B file came through; six free tracks from the new collections returned 200; download, unlock and wallet returned 401; a missing track returned 404. Signed in with a magic link for the demo account (90 coins, 0002 unlocked): 0002 got 302 full and Range 206 for bytes 0-2047/3961472, 0003 fell to preview, download 0002 returned 200 with 3,961,472 B, download 0003 returned 402, and checkout for `coins_100` and `pass_30d` returned Polar checkout URLs (no payment was made).

<aside class="callout callout--pitfall" markdown="1">
<span class="callout__label">Edge cache pitfall</span>

The entitlement answer depends on the session cookie, so the preview 302 cannot sit in a shared cache. With `Cache-Control: public`, one anonymous request stored the preview at the edge and the next hour of signed-in listeners got it too. The full-track branch already sent `private, no-store`; the preview branch sends the same header now.
</aside>

## What was verified, and what was not

The live smoke ran at 13:30–13:35 KST against the production deployment, but we did not measure latency between the Vercel edge and Supabase Storage, nor concurrent listening load. Live runs should also show how a 900-second signed URL behaves across repeated loops of a three-minute track, and whether the player fetches a fresh URL after expiry. The 29 MB/s upload rate is one run in this container. The site UI is still Korean only.

`deploy_vercel.sh` runs `vercel deploy --prod --yes`, and `e2e_live.sh` then checks live health (1,117 tracks), streaming 302 and 206, the guards, and six free tracks. The temporary token is deleted after the deploy.

---

**References**

- Korean edition: https://changgi.archives.ai.kr/blog/posts/musicfast-signed-url-1117.html
- Vercel Functions Limits (250 MB function bundle · 4.5 MB response body): https://vercel.com/docs/functions/limitations
- Vercel — FUNCTION_RESPONSE_PAYLOAD_TOO_LARGE: https://vercel.com/docs/errors/function_response_payload_too_large
- Supabase Docs — JavaScript: createSignedUrl: https://supabase.com/docs/reference/javascript/storage-from-createsignedurl
- Earlier post — How Do You Check That 44 Subtitles in an AI-Made Vertical Drama Line Up With the Sound?: https://changgi.archives.ai.kr/blog/en/posts/short-drama-pilot-qc.html
