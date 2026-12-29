---
title: "The Finale Is Locked. What Stops a Viewer From Minting Their Own Coins?"
slug: dramafast-finale-paywall-gate
lang: en
date: 2026-12-29
category: architecture
summary: "On December 28 the short-drama platform DramaFast published the finale of its third original series, EP.04 'The Surgery Bill', at 58.6 s. Episodes 1–3 are free; EP.04 sits behind 30 coins, a series pass at KRW 9,900 or VIP. The eight drama tables have SELECT policies only and no write grants, and the eight SECURITY DEFINER RPCs are executable by service_role alone. The Polar webhook is idempotent on both the event and the ledger ref. I rechecked 7 live URLs and the 47-case Vitest suite today."
dek: "Releasing a finale takes the video QC, catalogue tests, security scan, deploy and paywall path together. Coins that open a locked episode cannot be created on the viewer's side; the payment webhook grants them through fixed functions."
tags: ["DramaFast", "Supabase", "Paywall", "RLS", "Auditability"]
og: /blog/og/dramafast-finale-en.png
pair: /blog/posts/dramafast-finale-paywall-gate.html
brief:
  question: "On a short-drama site whose finale is locked, what stops a viewer from minting their own coins?"
  answer: "The 8 drama tables have no write policy and writes are revoked. Coins, VIP and unlocks go only through 8 SECURITY DEFINER RPCs that service_role alone can execute. The webhook is idempotent on event id and ledger ref."
  audience:
    - "Developers wiring micro-payments and coin wallets"
    - "Security reviewers checking Supabase RLS and webhook idempotency"
    - "Creators taking an AI-made short drama to a live service"
  layers:
    - "L1 — finale 58.6 s and QC"
    - "L2 — three free, one locked"
    - "L3 — no writes, idempotent twice"
hook: "Episodes 1–3 are free. Episode 4 is locked behind 30 coins. Viewer-side writes to every wallet table are revoked, so the only way a coin exists is a signed webhook calling a service-role function."
linkedin_problem: "DramaFast puts a 58.6 s AI-made finale behind a paywall: 30 coins, a KRW 9,900 series pass or VIP. The app ships its Supabase anon key to the browser, so any table with an INSERT policy would be a coin mint. I checked what closes that door and what keeps a retried Polar webhook from granting twice."
linkedin_points:
  - "8 drama tables have RLS on, 7 SELECT policies and 0 write policies; insert, update, delete and truncate are revoked from anon and authenticated. Writes go through 8 SECURITY DEFINER RPCs executable only by service_role."
  - "The Polar webhook verifies HMAC-SHA256 inside a ±300 s window, claims the event id in drama_polar_events, then grants under a unique ledger ref (polar:<order_id>). A replay returns duplicate_event or granted:false."
  - "Release gates on Dec 28: EP.04 58.6 s, 19 cuts, 15 subtitle cues, Whisper 15/15 (mean 0.951), loudness −15.6 LUFS, black 0, freeze 0, Vitest 47/47, NextSAST 0 findings, CI success. Today: 7 live URLs and Vitest 47/47 rechecked."
linkedin_lesson: "A paywall is a database permission problem before it is a UI problem. Close every write path, leave one service-role function per transaction, and make the payment webhook idempotent twice."
hashtags: ["#Supabase", "#RLS", "#Paywall", "#Postgres", "#WebSecurity"]
---

On the morning of December 28, DramaFast (dramafast.vercel.app) published EP.04, "The Surgery Bill", as the proper finale of "The Nurse They Scorned Was the Hospital Director". A 7.5-second teaser became a 58.6-second completed episode. Episodes 1–3 of the series are free without signing in; only the EP.04 finale sits behind 30 coins, a series pass at KRW 9,900 or VIP. When I opened `/play/nurse-director/4` today, the locked page showed a locked notice, a log-in-to-unlock button and a line offering all four episodes at once.

This post lists the gates that a finale has to pass: video QC, the catalogue and its tests, the security scan, the deploy and the path of the coins that open a lock. That last gate was the tightest of this round.

## A 7.5-second teaser became a 58.6-second finale

EP.04 is a 58.6 s vertical video at 1080×1920 and 30fps. It holds 19 shots: 15 dialogue shots, 3 b-roll shots and 1 end card. There are 15 subtitle cues, the master loudness is −15.6 LUFS with a true peak of −2.4 dBFS and LRA 4.6, and both black frames and frozen intervals count 0. The master file is 66.45 MB and the 720×1280 web copy is 14.32 MB.

The script is 16 lines: 15 spoken lines and 1 inner thought. Fish Audio Korean TTS built the voices, VAD at −35 dB found the speech boundaries, and Vidu S3 Offline Avatar produced 15 lip-sync clips at 1080p for 62 credits, 15 successes and 0 failures. The b-roll came from Vidu Q2-pro-fast in three shots. Two were new, a KRW 38,000,000 surgery bill and a hospital room at dawn, and the two image-to-video clips cost 48 credits. The round spent 110 Vidu credits and the balance fell from 2,583 to 2,473. Paid spend was zero.

| Measure | Value |
|---|---:|
| Length, resolution, frame rate | 58.6 s · 1080×1920 · 30fps |
| Shots | 19 (15 dialogue · 3 b-roll · 1 end card) |
| Subtitle cues | 15 |
| Loudness (master) | −15.6 LUFS · TP −2.4 dBFS · LRA 4.6 |
| Loudness (web 720×1280) | −15.7 LUFS · TP −1.9 dBFS |
| Black / freeze | 0 / 0 |
| Whisper subtitle match | 15/15 (similarity ≥ 0.70) · mean 0.951 · min 0.733 |
| First-word offset | mean 0.15 s · max 0.60 s |
| File size | master 66.45 MB · web 14.32 MB |

`build_episodes.py --ep 4` did the assembly. The BGM ducks from `bgm_tense` to `bgm_power` by −14 dB, numpy adds boom, whoosh, tick and 3.4 kHz ear-ring SFX, and a two-pass loudnorm lands on −15.6 LUFS. ASS subtitles sit at 70% of the frame height in white, weight 700, 64 px, with inner thoughts in violet italics. Compared against a Whisper transcript, all 15 cues scored 0.70 or higher, the lowest at 0.733 on cue 3. The first word starts 0.15 s off on average and at most 0.60 s off.

## A passing video still has to move the catalogue and its tests

The `nurseDirector` entry in `src/lib/catalog.ts` sets `totalEpisodes: 4`, `freeEpisodes: 3`, `unlockCost: 30` and `editorRank: 3`. EP.04 carries the title "The Surgery Bill", a 58.6 s duration, the video `/videos/nurse-director-ep04.mp4` and the subtitle `/subs/nurse-director/ep04.vtt`. The teaser file `nurse-director-ep04-teaser.mp4` was removed from the repository, and the live site returns 404 for it.

I reran the catalogue tests today. `npx vitest run` passed 47 tests across 8 files in 751 ms. The December 28 deploy record adds `tsc --noEmit` at 0, `eslint .` at 0 and a successful `next build`. One of the tests pins the EP.04 finale: no teaser label, a duration above 50 s, and video and subtitle paths that exist on disk.

On the database side, `supabase/migrations/0005_nurse_director_finale.sql` does the work. It sets `total_episodes` and `free_episodes` on `drama_series` to 4 and 3, rewrites the synopsis for the finale, and upserts the (nurse-director, 4) row in `drama_episodes` with `on conflict do update`. Running it more than once lands on the same state. The December 28 apply returned 201, and the catalogue then held 8 series and 25 episodes.

Security scan and CI looked at the same commit. The December 28 targeted NextSAST rescan at commit `29d27f89` found 0 issues, a risk score of 100 and 60 files. GitHub Actions run `52183001179` passed gitleaks, lint, typecheck, 47 tests and build with a success status. The Vercel production deployment `dpl_komr1rZRAgcdTw1dYrpi963pajSH` reached READY and was aliased to dramafast.vercel.app.

<figure>
<svg viewBox="0 0 900 460" role="img" aria-label="Diagram: the lock decision and unlock path for DramaFast's EP.04 finale. A viewer opens /play/nurse-director/4 and resolveAccess splits into four outcomes: free for episodes 1 to 3, VIP, already unlocked, or locked. A locked episode opens a modal offering 30 coins, a KRW 9,900 series pass, four VIP tiers and two coin packs. POST /api/checkout goes to Polar, then POST /api/webhook/polar checks HMAC-SHA256 inside a 300-second window, claims the event id in drama_polar_events and grants once under a ledger ref. The grant runs in one of eight SECURITY DEFINER RPCs executable only by service_role.">
  <rect x="0" y="0" width="900" height="460" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">The EP.04 lock decision and the path that opens it</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">DramaFast · EP.04 "The Surgery Bill" 58.6 s · freeEpisodes 3 · unlockCost 30 · 2026-12-28 / 12-29</text>

  <rect x="16" y="68" width="150" height="68" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="28" y="90" font-size="11.5" font-weight="700" fill="#0f172a">Viewer</text>
  <text x="28" y="108" font-size="10.5" fill="#334155">/play/nurse-director/4</text>
  <text x="28" y="124" font-size="10.5" fill="#334155">EP.04 finale</text>

  <line x1="166" y1="102" x2="192" y2="102" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-c)"/>

  <rect x="194" y="68" width="232" height="68" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="206" y="90" font-size="11.5" font-weight="700" fill="#0f766e">resolveAccess( )</text>
  <text x="206" y="108" font-size="10.5" fill="#0f172a">1 ≤ ep ≤ freeEpisodes → free</text>
  <text x="206" y="124" font-size="10.5" fill="#0f172a">VIP · unlocked · else → locked</text>

  <rect x="446" y="68" width="438" height="24" rx="6" fill="#ffffff" stroke="#64748b"/>
  <text x="458" y="84" font-size="10.5" fill="#0f172a">free — episodes 1–3 · plays without login · 200</text>
  <rect x="446" y="98" width="438" height="24" rx="6" fill="#ffffff" stroke="#64748b"/>
  <text x="458" y="114" font-size="10.5" fill="#0f172a">vip — VIP expiry &gt; now() → plays</text>
  <rect x="446" y="128" width="438" height="24" rx="6" fill="#ffffff" stroke="#64748b"/>
  <text x="458" y="144" font-size="10.5" fill="#0f172a">unlocked — row in drama_unlocks for (user, series, ep)</text>
  <rect x="446" y="158" width="438" height="24" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="458" y="174" font-size="10.5" font-weight="700" fill="#b45309">locked — paywall modal (guest: log in to unlock)</text>

  <line x1="338" y1="136" x2="338" y2="214" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-c)"/>
  <text x="345" y="182" font-size="10.5" fill="#64748b">locked →</text>

  <rect x="16" y="216" width="260" height="96" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="28" y="238" font-size="11.5" font-weight="700" fill="#b45309">Paywall modal</text>
  <text x="28" y="256" font-size="10.5" fill="#0f172a">Enough coins: unlock with 30 coins</text>
  <text x="28" y="272" font-size="10.5" fill="#0f172a">Whole series now KRW 9,900 ($6.99)</text>
  <text x="28" y="288" font-size="10.5" fill="#0f172a">VIP 4 tiers · coin packs 1,099 / 1,299</text>
  <text x="28" y="303" font-size="10" fill="#64748b">Auto-unlock switch · Polar secure checkout</text>

  <line x1="276" y1="264" x2="300" y2="264" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-c)"/>

  <rect x="302" y="216" width="208" height="96" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="314" y="238" font-size="11.5" font-weight="700" fill="#0f172a">POST /api/checkout</text>
  <text x="314" y="256" font-size="10.5" fill="#334155">login check → Polar checkout</text>
  <text x="314" y="272" font-size="10.5" fill="#334155">metadata {kind, user_id, series_id}</text>
  <text x="314" y="288" font-size="10.5" fill="#334155">7 products · KRW shown · USD billed</text>

  <line x1="510" y1="264" x2="534" y2="264" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-c)"/>

  <rect x="536" y="216" width="200" height="96" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="548" y="238" font-size="11.5" font-weight="700" fill="#0f172a">POST /api/webhook/polar</text>
  <text x="548" y="256" font-size="10.5" fill="#334155">HMAC-SHA256 · ±300 s</text>
  <text x="548" y="272" font-size="10.5" fill="#334155">drama_polar_events claim</text>
  <text x="548" y="288" font-size="10.5" fill="#334155">ref = polar:&lt;order_id&gt;</text>
  <text x="548" y="303" font-size="10" fill="#64748b">On error delete claim → retry</text>

  <line x1="736" y1="264" x2="760" y2="264" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-c)"/>

  <rect x="762" y="216" width="122" height="96" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="774" y="238" font-size="11.5" font-weight="700" fill="#0f766e">8 RPCs</text>
  <text x="774" y="256" font-size="10.5" fill="#0f172a">service_role</text>
  <text x="774" y="272" font-size="10.5" fill="#0f172a">grant_coins</text>
  <text x="774" y="288" font-size="10.5" fill="#0f172a">grant_vip · pass</text>
  <text x="774" y="303" font-size="10.5" fill="#0f172a">unlock_episode</text>

  <rect x="16" y="326" width="868" height="42" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="30" y="346" font-size="11" fill="#0f172a">drama_wallets (paid_coins · bonus_coins · vip_expires_at) → drama_coin_ledger · drama_vip_grants · drama_series_passes · drama_unlocks</text>
  <text x="30" y="361" font-size="10" fill="#64748b">These tables take no direct writes: 0 write policies across all 8 · RPCs are SECURITY DEFINER · pg_advisory_xact_lock(user_id)</text>

  <rect x="16" y="380" width="868" height="58" rx="9" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="402" font-size="11" fill="#0f172a">Unlock spends bonus coins first and returns insufficient_coins when short · VIP extends from the remaining period · a pass unlocks every episode of that series</text>
  <text x="30" y="422" font-size="10.5" fill="#64748b">Source: deliverables/dramafast/app/src/lib/server/access.ts · supabase/migrations/0001_drama_init.sql · 0005_nurse_director_finale.sql · BOOK_ARCHIVE_PLATFORM.md</text>
  <defs>
    <marker id="arr1229en-c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>Figure 1. The lock decision and the unlock path. Past the three free episodes the decision has four branches, and a locked episode opens only through the payment webhook and service-role functions.</figcaption>
</figure>

## Three episodes are free, the fourth is locked, and the decision has four branches

The lock decision lives in `resolveAccess` in `src/lib/server/access.ts`. If the episode number is at least 1 and at most `freeEpisodes`, the answer is `free`. Otherwise an active VIP wallet gets `vip`, an episode already in the unlocked list gets `unlocked`, and everything else gets `locked`. In the catalogue, "Fired Today" and "Secret Ledger" have 3 free of 6 episodes, "The Shining Chronicle" has 3 free of 5, and "The Nurse They Scorned" has 3 free of 4. The four single-episode series are fully free. Across 25 episodes, 16 are free and 9 are locked.

<!--code:deliverables/dramafast/app/src/lib/server/access.ts · resolveAccess-->
```ts
export function resolveAccess(args: {
  freeEpisodes: number;
  episodeNumber: number;
  wallet: Wallet | null;
  unlockedNumbers: readonly number[];
  now?: number;
}): AccessState {
  const { freeEpisodes, episodeNumber, wallet, unlockedNumbers } = args;
  if (episodeNumber >= 1 && episodeNumber <= freeEpisodes) return "free";
  if (wallet && isVipActive(wallet.vipExpiresAt, args.now)) return "vip";
  if (unlockedNumbers.includes(episodeNumber)) return "unlocked";
  return "locked";
}
```

The modal on a locked episode has seven parts: a title (episode locked, or "balance is short, please top up"), the wallet line (paid plus bonus coins, VIP mark), an unlock button for 30 coins when the balance covers it, a single-episode offer at the top for the whole series at KRW 9,900 down from KRW 34,900 ($6.99), a two-column grid of four VIP tiers, two coin packs, and an auto-unlock switch. For a guest the button becomes "log in to unlock" and routes to `/login?next=…`. Today the live page returned those strings, the KRW 9,900 price and the 1,099-plus-1,099 coin pack copy.

## Only eight SECURITY DEFINER functions can create coins

DramaFast keeps eight tables with a `drama_` prefix inside a shared Supabase project: `drama_series`, `drama_episodes`, `drama_wallets`, `drama_coin_ledger`, `drama_vip_grants`, `drama_series_passes`, `drama_unlocks` and `drama_polar_events`. All eight have RLS enabled. There are 7 SELECT policies: the two catalogue tables are public, the five wallet, ledger, VIP, pass and unlock tables allow only the owner's rows, and `drama_polar_events` has no policy at all. There are zero INSERT, UPDATE, DELETE or TRUNCATE policies.

<!--code:deliverables/dramafast/app/supabase/migrations/0001_drama_init.sql · revoke-->
```sql
revoke insert, update, delete, truncate on
  public.drama_series,
  public.drama_episodes,
  public.drama_wallets,
  public.drama_coin_ledger,
  public.drama_vip_grants,
  public.drama_series_passes,
  public.drama_unlocks,
  public.drama_polar_events
from anon, authenticated;
```

That revoke means a signed-in viewer who sends an INSERT to a table with the app's public API key is stopped by the permission check itself. Writes happen only through eight SECURITY DEFINER functions: `drama_unlock_episode`, `drama_grant_coins`, `drama_grant_vip`, `drama_grant_series_pass`, `drama_claim_attendance`, `drama_set_auto_unlock`, `drama_find_user_by_email` and `drama_handle_new_user`. For each function the migration runs `revoke all ... from public; from anon; from authenticated;` and then `grant execute ... to service_role;`. The service_role key lives only in server environment variables and never enters the browser bundle.

| Table | SELECT policy | Write policy | Write path |
|---|---|---|---|
| `drama_series` · `drama_episodes` | public read | none | migrations |
| `drama_wallets` · `drama_coin_ledger` · `drama_vip_grants` · `drama_series_passes` · `drama_unlocks` | own rows only | none | 8 RPCs (service_role) |
| `drama_polar_events` | none | none | service role only |

The unlock function `drama_unlock_episode` returns `free` for a free episode, `already` if the episode is already unlocked, and `vip` for an active VIP. Otherwise it takes 30 coins, spending bonus coins first, and returns `insufficient_coins` with the balance and required amount when the wallet is short. Concurrent calls serialize per user through `pg_advisory_xact_lock(hashtextextended(p_user_id::text, 7))`. On December 26 a smoke test opened a real transaction, ran 18 steps and rolled back. After `unlock_coin_ep4` the bonus balance fell from 1,099 to 1,069, duplicate grants and a second attendance claim came back `duplicate` and `already_claimed`, and the final wallet held 1,099 paid and 1,074 bonus coins. After applying the migration all 8 tables reported RLS true and all 8 RPCs reported execute=false for anon and authenticated.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="Diagram: the DramaFast data write boundary. The browser roles anon and authenticated can only SELECT, and insert, update, delete and truncate are revoked. The eight drama tables have RLS on and zero write policies. Eight SECURITY DEFINER RPCs executable only by service_role record coins, VIP days, series passes and unlocks. The Polar webhook checks HMAC-SHA256 inside a 300-second window, claims the event id as a primary key and applies a second idempotency check through the unique ledger ref.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Eight tables with the write door shut — only service_role holds the key</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">drama_* 8 tables ✓ RLS on · 7 SELECT policies · 0 write policies · insert, update, delete, truncate revoked</text>

  <rect x="16" y="68" width="868" height="44" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="30" y="88" font-size="11.5" font-weight="700" fill="#0f172a">anon · authenticated (browser)</text>
  <text x="30" y="104" font-size="10.5" fill="#334155">SELECT only — catalogue tables are public · wallets, ledger, VIP, passes, unlocks are own rows only · polar_events has no policy</text>

  <rect x="16" y="130" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="28" y="150" font-size="11" font-weight="700" fill="#0f172a">drama_wallets</text>
  <text x="28" y="166" font-size="10" fill="#64748b">own SELECT · no write</text>
  <rect x="231" y="130" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="243" y="150" font-size="11" font-weight="700" fill="#0f172a">drama_coin_ledger</text>
  <text x="243" y="166" font-size="10" fill="#64748b">unique ref per user</text>
  <rect x="446" y="130" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="458" y="150" font-size="11" font-weight="700" fill="#0f172a">drama_vip_grants</text>
  <text x="458" y="166" font-size="10" fill="#64748b">unique ref · extends VIP</text>
  <rect x="661" y="130" width="223" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="673" y="150" font-size="11" font-weight="700" fill="#0f172a">drama_series_passes</text>
  <text x="673" y="166" font-size="10" fill="#64748b">unique ref · series unlock</text>

  <rect x="16" y="188" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="28" y="208" font-size="11" font-weight="700" fill="#0f172a">drama_unlocks</text>
  <text x="28" y="224" font-size="10" fill="#64748b">(user, series, ep) PK</text>
  <rect x="231" y="188" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="243" y="208" font-size="11" font-weight="700" fill="#0f172a">drama_polar_events</text>
  <text x="243" y="224" font-size="10" fill="#64748b">event_id PK · no policy</text>
  <rect x="446" y="188" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="458" y="208" font-size="11" font-weight="700" fill="#0f172a">drama_series</text>
  <text x="458" y="224" font-size="10" fill="#64748b">public SELECT</text>
  <rect x="661" y="188" width="223" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="673" y="208" font-size="11" font-weight="700" fill="#0f172a">drama_episodes</text>
  <text x="673" y="224" font-size="10" fill="#64748b">public SELECT</text>

  <rect x="16" y="258" width="430" height="96" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="28" y="280" font-size="11.5" font-weight="700" fill="#0f766e">8 SECURITY DEFINER RPCs — execute for service_role only</text>
  <text x="28" y="299" font-size="10" fill="#0f172a">drama_unlock_episode · grant_coins · grant_vip · grant_series_pass</text>
  <text x="28" y="315" font-size="10" fill="#0f172a">claim_attendance · set_auto_unlock · find_user_by_email · new_user</text>
  <text x="28" y="333" font-size="10" fill="#334155">anon and authenticated execute=false · bonus coins spent first</text>
  <text x="28" y="348" font-size="10" fill="#64748b">pg_advisory_xact_lock(hashtextextended(user_id, 7))</text>

  <line x1="462" y1="306" x2="448" y2="306" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229en-d)"/>

  <rect x="464" y="258" width="204" height="96" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="476" y="280" font-size="11.5" font-weight="700" fill="#0f172a">Polar webhook</text>
  <text x="476" y="299" font-size="10" fill="#334155">HMAC-SHA256 · ±300 s</text>
  <text x="476" y="315" font-size="10" fill="#334155">event_id PK claim</text>
  <text x="476" y="331" font-size="10" fill="#334155">ref = polar:&lt;order_id&gt;</text>
  <text x="476" y="347" font-size="10" fill="#64748b">order.paid → kind mapping</text>

  <rect x="684" y="258" width="200" height="96" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="696" y="280" font-size="11.5" font-weight="700" fill="#0f172a">Double idempotency</text>
  <text x="696" y="299" font-size="10" fill="#334155">1) drama_polar_events PK</text>
  <text x="696" y="315" font-size="10" fill="#334155">2) ledger ref unique per user</text>
  <text x="696" y="331" font-size="10" fill="#334155">On error delete the claim</text>
  <text x="696" y="347" font-size="10" fill="#64748b">Polar retry then succeeds</text>

  <rect x="16" y="364" width="868" height="46" rx="9" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="384" font-size="11" fill="#0f172a">Measured: Dec 26 DB rollback smoke of 18 steps on the real database · after apply RLS true on 8 tables · 7 policies · 8 RPCs execute=false for anon and authenticated</text>
  <text x="30" y="401" font-size="10.5" fill="#64748b">Source: supabase/migrations/0001_drama_init.sql · drama_unlock_episode · src/lib/server/polar.ts · polar-grants.ts · BOOK_ARCHIVE_PLATFORM.md §4</text>
  <defs>
    <marker id="arr1229en-d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>Figure 2. The write boundary. The browser reads only; the door to the tables opens for eight service-role functions and for a webhook with two idempotency checks.</figcaption>
</figure>

## The payment webhook is idempotent in two layers

The webhook receiver is `POST /api/webhook/polar`. Without `POLAR_WEBHOOK_SECRET` it answers 503 `webhook_not_configured`; a bad signature gets 401 `invalid_signature`. `verifyPolarWebhook` compares the HMAC-SHA256 of `webhook-id`, `webhook-timestamp` and the body against a `v1,<sig>` header and rejects timestamps more than 300 seconds away. A body that is not JSON gets 400, and a request with neither `webhook-id` nor `id` gets 400 `missing_event_id`.

The first idempotency layer is the event table. `handlePolarEvent` checks the event type (`order.paid`), maps the product and resolves the customer, then inserts the `event_id` as the primary key of `drama_polar_events`. An id that already exists returns `duplicate_event` without touching a wallet. The second layer is the ledger ref. The grant ref is `polar:<order_id>`, and `drama_coin_ledger`, `drama_vip_grants` and `drama_series_passes` each enforce a unique ref per user. The same order arriving under a new event id ends with `granted:false` and "already granted for this order ref". If a grant throws, the handler deletes the claim (`releaseEvent`) and returns 500 so Polar's retry is processed normally.

| Product kind | Shown price (KRW) | Polar USD | Grant |
|---|---:|---:|---|
| `coins_1099` | 38,900 | $27.99 | 1,099 paid + 1,099 bonus |
| `coins_1299` | 46,900 | $32.99 | 1,299 paid + 1,599 bonus |
| `vip_1w` | 34,900 | $24.99 | VIP +7 days |
| `vip_2w` | 56,900 | $39.99 | VIP +14 days |
| `vip_1m` | 73,900 | $49.99 | VIP +30 days |
| `vip_1y` | 349,000 | $249.99 | VIP +365 days |
| `series_pass` | 9,900 (list 34,900) | $6.99 | unlocks every episode of the series |

The seven products are one-time products in the Polar organisation "Korea Archive 43". Checkout can only be created by a signed-in user and carries `kind`, `user_id` and `series_id` in metadata. The KRW price is shown for reference and the charge is in USD. Tests pin the unit economics: the 1,299 coin pack is cheaper per coin than the 1,099 pack, and VIP cost per day falls from one week to one year. Failure states come back as typed codes (503 `webhook_not_configured`, 401 `invalid_signature`, 400 `missing_event_id`, 409 `already_claimed`, 402 `insufficient_coins`).

## What the live site returned on release day

On December 29 at 08:43 KST the live site answered as follows. The new finale video comes back as 14,319,135 bytes of `video/mp4`, and the teaser path returns 404. The locked episode page is a 200 whose body carries the locked notice and the log-in-to-unlock button, and the series page shows "The Surgery Bill" with a line that the finale is paid through coins, the series pass or VIP.

| Request | Status | Size | Note |
|---|---:|---:|---|
| `/` | 200 | 65,724 B | home |
| `/series/nurse-director` | 200 | 32,392 B | episodes 1–4, finale |
| `/play/nurse-director/4` | 200 | 22,786 B | locked copy, guest |
| `/videos/nurse-director-ep04.mp4` | 200 | 14,319,135 B | `video/mp4` |
| `/videos/nurse-director-ep04-teaser.mp4` | 404 | 12,953 B | removed teaser |
| `/subs/nurse-director/ep04.vtt` | 200 | 1,349 B | `text/vtt` |
| `/covers/nurse-director-poster.jpg` | 200 | 148,058 B | poster v2 |

<figure>
<img src="/blog/assets/2026-12-29/dramafast-finale-en-1229.png" alt="Terminal capture: live checks run on 2026-12-29 at 08:43 KST. Root 200 with 65,724 bytes, /series/nurse-director 200 with 32,392 bytes, /play/nurse-director/4 200 with 22,786 bytes and a locked copy, /videos/nurse-director-ep04.mp4 200 with 14,319,135 bytes video/mp4, the teaser 404, /subs/nurse-director/ep04.vtt 200 with 1,349 bytes text/vtt, /covers/nurse-director-poster.jpg 200 with 148,058 bytes image/jpeg. npx vitest run reported 8 test files passed and 47 tests passed in 751ms. The QC record lists master 1080x1920 30fps 58.6s 66.45MB, minus 15.6 LUFS, TP minus 2.4 dBFS, LRA 4.6; web 720x1280 58.6s 14.32MB, minus 15.7 LUFS, TP minus 1.9 dBFS; 19 shots (15 lines, 3 b-roll, 1 end card); 15 subtitle cues; black 0; freeze 0; Whisper 15/15 mean similarity 0.951, min 0.733; first-word offset mean 0.15s, max 0.60s. Commit 29d27f8, GitHub Actions CI run 52183001179 success, NextSAST 0 findings (60 files, commit 29d27f89), Vidu 110 credits (15 avatar clips 62 plus 2 i2v clips 48), balance 2,583 to 2,473, migration 0005 applied." width="820" height="530" loading="lazy" decoding="async">
<figcaption>Figure 3. Seven live responses at 08:43 KST on 2026-12-29, the 47-case Vitest run from today, and the December 28 QC, CI and NextSAST records.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

At 08:43 KST on December 29 I checked status, size and content type for 7 live URLs, and at 08:41 KST I ran `npx vitest run` with 47 passed across 8 files in 751 ms. The QC numbers (58.6 s, 19 shots, 15 subtitle cues, −15.6 LUFS, Whisper 15/15) come from `deliverables/short-drama-s3/work/qc_report_ep04.json`; CI success, NextSAST zero findings, migration 0005 and the Vercel READY deployment come from the December 28 records.

</aside>

## What I checked and what I did not

Today I checked the 7 live HTTP responses and the 47 Vitest cases. I also read the page body so the locked copy, the KRW 9,900 price and the coin pack labels were confirmed on the live site. This working copy has `node_modules`, so Vitest actually ran; `tsc`, `eslint` and `next build` were not rerun today and the December 28 build record is quoted as is. NextSAST zero findings, CI success, the Vercel READY deployment and the Supabase migration 0005 apply (201) are also December 28 records.

Real payments are still at zero. The seven Polar products exist, checkout URL creation works, and the signed webhook round trip plus the 18-step DB rollback smoke cover the grant logic, but no card has ever paid and no coin has been granted from a live purchase. Nor did I resend a direct INSERT from the browser to Supabase today; the basis is the revoke statements in the migration and the values confirmed after the December 26 apply (execute=false for anon and authenticated).

---

**References**

- Korean edition (same figures, Korean text): https://changgi.archives.ai.kr/blog/posts/dramafast-finale-paywall-gate.html
- DramaFast live — https://dramafast.vercel.app
- Earlier post — How Do You Check That 44 Subtitles in an AI-Made Vertical Drama Line Up With the Sound? (short-drama pilot QC): https://changgi.archives.ai.kr/blog/en/posts/short-drama-pilot-qc.html
- Supabase Docs — Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- PostgreSQL Docs — Explicit Locking (advisory locks): https://www.postgresql.org/docs/current/explicit-locking.html
- Standard Webhooks — signature specification: https://www.standardwebhooks.com/
