---
title: "1,117곡 4.9GB를 서버리스에 넣을 수 없다면, 음원을 어디에 둬야 하나?"
slug: musicfast-signed-url-1117
lang: ko
date: 2026-12-27
category: architecture
summary: "음원 1,117곡 4,919.5MB를 Vercel 함수 번들(250MB 한도)에 넣을 수 없어 Supabase Storage 세 버킷으로 옮기고 요청마다 권한을 확인한 뒤 900초 서명 URL로 302를 돌려보내도록 바꿨다. 업로드와 검증은 1,117/1,117을 통과했고 버전 0.2.0으로 라이브에 올랐으며, 첫 라이브 점검에서 미리듣기 302의 엣지 캐시 문제를 찾아 고쳤다."
dek: "함수는 302 헤더만 돌려주고 바이트는 Storage가 직접 보낸다. 세 버킷의 크기, 서명 URL TTL 두 가지, 1,117곡 업로드 실측, 첫 라이브 점검이 드러낸 캐시 헤더를 한 번에 적었다."
tags: ["MusicFast", "Supabase Storage", "Signed URL", "Vercel", "Serverless"]
og: /blog/og/musicfast-signed-url-ko.png
pair: /blog/en/posts/musicfast-signed-url-1117.html
brief:
  question: "1,117곡 4.9GB 음원을 250MB 서버리스 함수에 넣을 수 없다면 어디에 둬야 하나?"
  answer: "Supabase Storage 비공개 버킷에 원본을 두고 요청마다 권한을 확인한 뒤 900초 서명 URL로 302를 돌려보낸다. 업로드와 검증은 1,117/1,117을 통과했고 함수 응답 본문은 헤더뿐이다."
  audience:
    - "서버리스 함수에 큰 정적 파일을 붙이려는 개발자"
    - "Supabase Storage 권한과 서명 URL을 설계하는 엔지니어"
    - "음원·영상 카탈로그를 1,000건 규모로 키우려는 제품 담당자"
  layers:
    - "1층 — 250MB 번들과 4.5MB 응답 한도"
    - "2층 — 세 버킷과 서명 URL 302"
    - "3층 — 1,117곡 업로드 실측과 라이브 배포"
---

12월 27일 새벽 MusicFast에 1,117곡을 올렸다. MP3만 4,919.5MB이고 10개 볼륨과 다섯 컬렉션에 흩어져 있던 AiM 곡을 한 카탈로그로 합친 숫자다. 하루 전까지 사이트에는 24곡이 들어 있었다. 그 24곡은 서버 코드 옆 `private-audio/` 폴더에서 읽었고 곡이 1,100개를 넘자 같은 방식이 Vercel 함수 번들 한도 250MB 앞에서 멈췄다.

음원을 함수 밖으로 옮겼다. Supabase Storage에 비공개 버킷 하나와 공개 버킷 둘을 만들고 요청마다 세션 쿠키로 권한을 확인한 다음 서명 URL로 302를 돌려보내도록 바꿨다. 이제 함수가 내주는 것은 302 헤더가 전부이고 4.9GB의 바이트는 Storage가 직접 보낸다.

## 함수 번들 250MB 벽 앞에서 4.9GB를 만나면

이전 구조는 단순했다. 24곡의 MP3와 미리듣기, 커버를 저장소 안 `private-audio/`(61MB)와 `public/` 폴더에 두고 `next.config.ts`의 `outputFileTracingIncludes`로 함수에 함께 묶었다. 61MB는 250MB 아래라 문제가 없었다.

같은 자리에 1,117곡을 넣으면 4,919.5MB가 된다. Vercel 문서가 적은 함수 크기 한도는 압축을 푼 상태 250MB이고 Node 런타임 함수에 이 숫자가 그대로 걸린다. 4.9GB는 한도의 약 20배다.

Storage로 옮기고 함수가 파일을 대신 읽어 내보내는 길도 있었다. 이번에는 그 길을 쓰지 않았다. Vercel은 스트리밍하지 않는 함수 응답 본문을 4.5MB로 제한하고 넘으면 `500 FUNCTION_RESPONSE_PAYLOAD_TOO_LARGE`를 돌려준다. 1,117곡 가운데 4.5MiB를 넘는 파일이 46곡이고 가장 큰 곡은 6.36MB다. 그 46곡만 다른 길로 보내는 분기를 넣느니, 전곡을 같은 302 경로로 보내는 편이 코드가 짧았다.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

카탈로그 1,117곡의 MP3 크기는 최소 2.41MB, 최대 6.36MB다. 4.5MiB를 넘는 파일은 46곡이다. 이 숫자는 업로드 상태 파일 `upload_state.json`의 1,117개 항목에서 직접 합산했다.
</aside>

## 원본은 잠그고 미리듣기와 커버는 열었다

Storage에는 버킷 세 개를 만들었다. 전체곡 `musicfast-audio`는 비공개이고 42초 미리듣기 `musicfast-previews`와 커버 `musicfast-covers`는 공개다. 세 버킷 모두 1,117개 객체를 담는다.

| 버킷 | 공개 | 객체 경로 | 객체 수 | 용량 | 쓰임 |
|---|---|---|---:|---:|---|
| `musicfast-audio` | private | `audio/<id>.mp3` | 1,117 | 4,919.5 MB | 전체곡 · 서명 URL 900초 |
| `musicfast-previews` | public | `previews/<id>.mp3` | 1,117 | 375.7 MB | 42초 미리듣기 · 64 kbps |
| `musicfast-covers` | public | `covers/<id>.jpg` | 1,117 | 80.7 MB | 640×640 JPEG |

전체곡은 원본 MP3를 다시 인코딩하지 않고 그대로 올렸다. 미리듣기는 ffmpeg이 첫 42초를 잘라 64 kbps로 인코딩하고 앞 0.4초에 페이드 인, 40.2초부터 1.8초 페이드 아웃을 건다. 곡마다 약 336KB이고 1,117곡 합계가 375.7MB다. 커버는 640×640으로 중앙 크롭해 JPEG 품질 4로 눌렀고 합계 80.7MB다. ffmpeg 결과를 파이프로 넘겨 디스크에는 임시 파일을 만들지 않았다.

`private-audio/` 폴더와 `outputFileTracingIncludes`는 지웠다. 함수 번들 안에 남은 음원은 0바이트다.

<figure>
<img src="/blog/assets/2026-12-27/musicfast-buckets-ko-1227.png" alt="표 캡처: MusicFast Supabase Storage 세 버킷. musicfast-audio private audio/&lt;id&gt;.mp3 1,117개 4,919.5 MB 전체곡 서명 URL 900초, musicfast-previews public previews/&lt;id&gt;.mp3 1,117개 375.7 MB 42초 미리듣기 64 kbps, musicfast-covers public covers/&lt;id&gt;.jpg 1,117개 80.7 MB 640×640 커버. 합계 5,375.9 MB, 함수 번들 안의 음원 0 B, 전체곡 최대 6.36 MB, 4.5 MiB 초과 46곡, 업로드 1,117/1,117." width="820" height="314" loading="lazy" decoding="async">
<figcaption>그림 1. Storage는 세 버킷으로 나눴다. 잠긴 원본은 서명 URL로만 닿고 미리듣기와 커버는 공개 주소를 쓴다.</figcaption>
</figure>

## 요청마다 권한을 다시 묻고 302로 바이트를 넘긴다

브라우저의 `<audio>`가 `/api/stream/[id]`를 부른다. 이 라우트는 `force-dynamic`이라 요청마다 세션 쿠키를 읽어 시청자를 확인하고 곡이 무료인지, 패스가 살아 있는지, 잠금 해제한 곡인지를 `isTrackEntitled`로 판정한다.

자격이 없으면 공개 미리듣기 주소로 302를 보낸다. 응답에는 `Cache-Control: public, max-age=3600`과 `X-MusicFast-Stream: preview`가 붙는다. 자격이 있으면 `createSignedAudioUrl(audioPath, { ttlSeconds: 900 })`로 서명 URL을 만들어 302로 보낸다. 이때는 `Cache-Control: private, no-store`와 `X-MusicFast-Stream: full`을 붙인다. 브라우저가 그 주소로 다시 요청하면 Supabase Storage가 `Accept-Ranges: bytes`로 범위 요청에 206을 돌려준다.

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
<svg viewBox="0 0 900 440" role="img" aria-label="도해: MusicFast 음원 스트리밍 구조. 브라우저가 /api/stream/[id]를 부르면 Vercel 함수가 세션 쿠키로 자격을 판정한다. 자격이 없으면 musicfast-previews 공개 버킷의 42초 미리듣기로 302, 있으면 musicfast-audio 비공개 버킷의 900초 서명 URL로 302한다. 바이트는 Supabase Storage가 Range 206으로 직접 보낸다. 아래에 함수 번들 250MB 한도, 응답 본문 4.5MB 한도, 최대 파일 6.36MB, 4.5MiB 초과 46곡, 함수 번들 안 음원 0B, Storage 합계 5,375.9MB를 적었다.">
  <rect x="0" y="0" width="900" height="440" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">음원은 함수 번들 밖에 둔다 — 함수는 권한을 보고 바이트는 Storage가 보낸다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">MusicFast 2026-12-27 · /api/stream/[id] · force-dynamic · 세션 쿠키로 요청마다 판정</text>

  <rect x="16" y="86" width="140" height="84" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="86" y="114" font-size="12.5" font-weight="700" fill="#0f172a" text-anchor="middle">브라우저 &lt;audio&gt;</text>
  <text x="86" y="136" font-size="11" fill="#334155" text-anchor="middle">GET /api/stream/&#123;id&#125;</text>
  <text x="86" y="156" font-size="11" fill="#334155" text-anchor="middle">Range 요청으로 시킹</text>

  <line x1="156" y1="128" x2="190" y2="128" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr1227a)"/>

  <rect x="190" y="72" width="270" height="152" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="204" y="96" font-size="12.5" font-weight="700" fill="#0f766e">Vercel Function · /api/stream/[id]</text>
  <text x="204" y="120" font-size="11" fill="#0f172a">1. getViewer() — 세션 쿠키 확인</text>
  <text x="204" y="140" font-size="11" fill="#0f172a">2. isTrackEntitled() — 무료 · 패스 · 해제</text>
  <text x="204" y="160" font-size="11" fill="#0f172a">3. 자격 없음 → 미리듣기로 302</text>
  <text x="204" y="180" font-size="11" fill="#0f172a">4. 자격 있음 → 서명 URL 발급 → 302</text>
  <text x="204" y="206" font-size="10.5" fill="#64748b">응답 본문 없음 · 헤더만 되돌린다</text>

  <line x1="460" y1="104" x2="520" y2="104" stroke="#64748b" stroke-width="1.6" marker-end="url(#arr1227a)"/>
  <text x="462" y="97" font-size="10.5" fill="#475569">자격 없음 · 302</text>
  <line x1="460" y1="210" x2="520" y2="230" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr1227a)"/>
  <text x="462" y="232" font-size="10.5" fill="#0f766e">자격 있음 · 302</text>

  <rect x="520" y="66" width="360" height="78" rx="10" fill="#ffffff" stroke="#64748b" stroke-dasharray="5 3"/>
  <text x="534" y="88" font-size="12.5" font-weight="700" fill="#334155">musicfast-previews · public</text>
  <text x="534" y="108" font-size="11" fill="#334155">42초 미리듣기 (64 kbps) · 1,117객체 · 375.7 MB</text>
  <text x="534" y="128" font-size="11" fill="#334155">Cache-Control: public, max-age=3600</text>

  <rect x="520" y="170" width="360" height="126" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="534" y="192" font-size="12.5" font-weight="700" fill="#0f766e">musicfast-audio · private</text>
  <text x="534" y="212" font-size="11" fill="#0f172a">원본 MP3 1,117객체 · 4,919.5 MB · 공개 URL 없음</text>
  <text x="534" y="232" font-size="11" fill="#0f172a">서명 URL TTL 900초 → 302 Location</text>
  <text x="534" y="252" font-size="11" fill="#0f172a">Supabase Storage 가 Range 206 직접 응답</text>
  <text x="534" y="278" font-size="10.5" fill="#64748b">X-MusicFast-Stream: full · Cache-Control: private, no-store</text>

  <rect x="16" y="314" width="868" height="100" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="338" font-size="12" font-weight="700" fill="#0f172a">벽이 된 숫자와 피한 방법</text>
  <text x="30" y="360" font-size="11.5" fill="#334155">Vercel 함수 번들 250 MB (uncompressed) · 응답 본문 4.5 MB (non-streamed) · 전체곡 최대 6.36 MB · 4.5 MiB 초과 46곡</text>
  <text x="30" y="380" font-size="11.5" fill="#0f766e">음원을 함수 안에 두면 4,919.5 MB / Storage 로 옮긴 뒤 함수 번들 안의 음원 0 B · 전체 5,375.9 MB</text>
  <text x="30" y="402" font-size="10.5" fill="#64748b">출처: deliverables/musicfast/BULK_1117_20261227.md · changgi/musicfast 커밋 e284e17 · Vercel Functions Limits 문서</text>
  <defs>
    <marker id="arr1227a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>그림 2. 요청 한 번에 302 한 번. 함수는 권한만 확인하고 바이트는 비공개 버킷의 서명 URL과 공개 미리듣기 주소가 직접 내보낸다.</figcaption>
</figure>

## 서명 URL은 15분, 다운로드 URL은 120초

두 경로의 TTL을 다르게 뒀다. 스트리밍은 `<audio>`가 서명 URL을 한 번 받아 두고 범위 요청으로 시킹과 반복 청취를 이어 가므로, 곡 하나가 끝날 때까지 URL이 살아 있어야 한다. 카탈로그 1,117곡의 총 재생 시간은 204,490초이고 곡당 평균 183.1초다. 900초는 평균 길이 곡 네 곡 반에 해당한다.

다운로드는 한 번 누르고 파일이 저장되면 끝난다. 그래서 120초짜리 서명 URL을 쓰고 Storage에 `Content-Disposition: attachment; filename*=UTF-8''0002 눈물보다 먼저 (AiM).mp3` 형태의 파일명을 넘긴다. `/api/download/[id]`는 로그인하지 않았으면 401, 로그인했지만 잠긴 곡이면 402를 돌려준다. 통과하면 서명 URL로 302하고 `music_log_download` 기록을 남긴다. 이 기록은 실패해도 다운로드를 막지 않는다.

서명 URL을 만들지 못하면(Storage 설정이 빠졌거나 호출이 실패하면) 두 라우트 모두 503과 `audio_unavailable`을 돌려준다. 로그를 남기고 302를 포기하는 자리다.

<figure>
<svg viewBox="0 0 900 340" role="img" aria-label="도해: 서명 URL TTL 세 가지를 초 단위 축에 놓은 막대. 스트리밍 TTL 900초(전체 축), 다운로드 TTL 120초, 미리듣기 클립 42초, 평균 곡 길이 183.1초를 표시했다. 스트리밍은 자격 판정 뒤 createSignedUrl(900초)로 302하고 미자격자는 public 미리듣기로 302(Cache-Control max-age 3600)하며 다운로드는 401/402 가드 뒤 120초 서명 URL을 attachment로 302한다. 카탈로그 총 재생 204,490초를 1,117곡으로 나눈 평균이 183.1초다.">
  <rect x="0" y="0" width="900" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">서명 URL은 얼마나 살아 있어야 하나 — 초 단위 축에 올린 TTL 네 가지</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">1,117곡 총 재생 204,490초 ÷ 1,117 = 평균 183.1초 · 스트림 900초 · 다운로드 120초 · 미리듣기 42초</text>

  <line x1="80" y1="86" x2="80" y2="250" stroke="#cbd5e1"/>
  <line x1="880" y1="86" x2="880" y2="250" stroke="#cbd5e1"/>
  <text x="80" y="270" font-size="11" fill="#475569" text-anchor="middle">0 s</text>
  <text x="190" y="270" font-size="11" fill="#475569" text-anchor="middle">120 s</text>
  <text x="247" y="288" font-size="11" fill="#b45309" text-anchor="middle">평균 183 s</text>
  <text x="400" y="270" font-size="11" fill="#475569" text-anchor="middle">300 s</text>
  <text x="640" y="270" font-size="11" fill="#475569" text-anchor="middle">600 s</text>
  <text x="880" y="270" font-size="11" fill="#475569" text-anchor="middle">900 s</text>

  <text x="24" y="112" font-size="12" font-weight="700" fill="#0f766e">스트림 TTL</text>
  <rect x="80" y="98" width="800" height="24" rx="4" fill="#0f766e"/>
  <text x="88" y="115" font-size="11.5" font-weight="700" fill="#ffffff">900 s · createSignedUrl(audioPath, 900) → 302</text>

  <text x="24" y="152" font-size="12" font-weight="700" fill="#334155">다운로드 TTL</text>
  <rect x="80" y="138" width="107" height="24" rx="4" fill="#475569"/>
  <text x="195" y="155" font-size="11.5" font-weight="700" fill="#334155">120 s · attachment</text>

  <text x="24" y="192" font-size="12" font-weight="700" fill="#64748b">미리듣기</text>
  <rect x="80" y="178" width="38" height="24" rx="4" fill="#94a3b8"/>
  <text x="126" y="195" font-size="11.5" font-weight="700" fill="#475569">42 s · public · Cache-Control max-age=3600</text>

  <line x1="247" y1="90" x2="247" y2="240" stroke="#b45309" stroke-dasharray="4 3"/>
  <text x="247" y="232" font-size="10.5" font-weight="700" fill="#b45309" text-anchor="middle">평균 곡 경계</text>

  <rect x="24" y="292" width="852" height="1" fill="#cbd5e1"/>
  <text x="24" y="312" font-size="11.5" fill="#334155">자격 없음 → 302 미리듣기 · 자격 있음 → 302 서명 URL · 다운로드는 401/402 가드 뒤 120초 · 서명 실패는 503</text>
  <text x="24" y="331" font-size="10.5" fill="#64748b">출처: deliverables/musicfast/app/src/lib/server/storage.ts · api/stream/[id]/route.ts · api/download/[id]/route.ts · catalog_summary.json</text>
</svg>
<figcaption>그림 3. 스트리밍 URL은 평균 곡 길이의 약 4.9배인 900초, 다운로드 URL은 120초, 미리듣기는 공개 42초 클립을 쓴다.</figcaption>
</figure>

## 1,117곡을 176.7초에 올렸다

업로드 스크립트 `upload_assets.py`는 곡마다 커버와 미리듣기, 원본을 ffmpeg 파이프에서 바로 Storage REST로 보낸다. 16개 스레드로 1,064곡을 176.7초에 올렸고 전송량은 5,134MB, 초당 29MB였다. 실패는 0곡이었고 앞서 시험 삼아 올린 3곡까지 합쳐 1,117/1,117이 됐다. 임시 파일을 만들지 않아 업로드 중 디스크 여유는 6.4GB로 일정했다.

업로드 뒤 `verify_storage.py`가 세 버킷의 객체 수와 크기를 다시 셌다. 각각 1,117개, 4,919.5MB·80.7MB·375.7MB로 업로드 전 원본 합계와 같았다. 공개 커버와 미리듣기의 HEAD 200은 1,117/1,117이었고 서명 URL로 받은 원본도 HEAD 200과 원본 크기 일치가 1,117/1,117이었다. ffprobe로 잰 미리듣기 한 곡은 길이 42.031초, 비트레이트 64,020bps다.

DB에는 `music_tracks` 테이블을 만들고 1,117행을 넣었다(`0002_music_tracks.sql`). 무료 공개 15곡, 잠금 1,102곡에 곡당 30코인이다. 1,117곡은 여섯 출처에서 모았다.

| 출처 | 곡 수 | 번호 |
|---|---:|---|
| AiM 1,000곡 아카이브 (vol01~10) | 1,000 | `0001`~`1000` |
| AiM 첫 100곡 컬렉션 | 100 | `A001`~`A100` |
| 가요 컬렉션 (원본이 남은 16~20) | 5 | `K16`~`K20` |
| 크리스마스 이브 찬양 | 3 | `X01`~`X03` |
| 성탄 시리즈 「예수님이 주인공」 | 7 | `E05`·`E10`·`E15`~`E18`·`E22` |
| Tunee A/B 테스트 «남겨 둔 불빛» | 2 | `T01`~`T02` |
| 합계 | 1,117 | |

디스크에서 원본이 사라진 가요 01~15번 15곡과 12월 16일 캐럴 12곡은 빠졌다. LRC 가사 싱크는 1,105곡에 붙어 있고 새로 만든 12곡(xmas-eve 3, 성탄 시리즈 7, Tunee 2)은 일반 가사다.

기존 24곡의 ID(`0001-saebyeok-du-siui-piano` 등)와 차트 순위 1~24는 그대로 뒀다. 그래서 운영 계정의 90코인 지갑과 0002번 곡 잠금 해제 기록이 새 카탈로그에서도 그대로 이어졌다.

<figure>
<img src="/blog/assets/2026-12-27/musicfast-smoke-ko-1227.png" alt="터미널 캡처: verify_storage.py와 로컬 스모크 결과. musicfast-audio/audio 1117 objects 4919.5 MB, musicfast-covers/covers 1117 objects 80.7 MB, musicfast-previews/previews 1117 objects 375.7 MB, public cover+preview HEAD 200 1117/1117, signed audio HEAD 200 and size==source 1117/1117, preview ffprobe duration 42.031000 bit_rate 64020, audio ffprobe duration 198.710000 bit_rate 256073. 익명 0002 잠금 곡은 302 x-musicfast-stream preview 후 Range 206 bytes 0-99/336350, 익명 0001 무료 곡은 302 full 후 Range 206 bytes 0-1023/4326656, 로그인 0002 잠금 해제 곡은 302 full 후 Range 206 bytes 0-2047/3961472, /api/download/0002는 302 full 후 200 text 3,961,472 B Content-Disposition attachment, /api/download/0003은 402 locked. 가드 download 401 unlock 401 checkout 401 wallet 401 playlists 401 webhook nosig 401 bad track 404. /api/health version 0.2.0 tracks 1117 freeTracks 15 series 15 audio supabase-storage-signed-url." width="820" height="678" loading="lazy" decoding="async">
<figcaption>그림 4. 업로드 검증과 로컬 스모크. 프로덕션 빌드를 <code>next start</code>로 띄워 잰 값이다.</figcaption>
</figure>

## 1,117곡 목록은 24곡씩 47페이지, 검색은 서버가 한다

`/charts`를 다시 짰다. 24곡씩 서버 사이드 페이지네이션으로 47페이지이고 검색창에 「시티팝」을 넣으면 57곡이 나온다. 시리즈 칩 15종, 장르 셀렉트 63종, 무료/잠금 필터, 아카이브순·최신순·제목순 정렬이 GET 폼으로 동작한다. JavaScript 없이도 목록이 넘어간다.

홈에는 볼륨 레일 Vol.01~10(각 100곡)과 볼륨 밖 컬렉션 5종, 무료 공개 15곡을 걸었다. `/playlists`에는 큐레이션 8종과 시리즈 자동 플레이리스트 15종이 붙었다. 곡 상세에서는 `generateStaticParams`를 빼고 요청마다 같은 시리즈 12곡을 불러온다. 클라이언트 번들에 1,117곡 카탈로그가 새지 않도록 페이지마다 24곡 큐만 넘기고 `.next/static`에서 카탈로그 문자열이 0건인 것을 확인했다. `sitemap.xml`에는 곡 URL 1,117개가 들어간다.

## 배포, 그리고 첫 라이브 점검이 잡은 캐시 헤더

13시 30분에 배포가 나갔다. musicfast.archives.ai.kr의 라이브 `/api/health`는 이제 `version: 0.2.0`, `tracks: 1117`, `freeTracks: 15`, `series: 15`, `audio: "supabase-storage-signed-url"`를 보고한다. 그 전에 토큰이 필요했다. 이전 시험 토큰은 폐기됐고 그날 오전 원격 브라우저 대시보드는 `net::ERR_TUNNEL_CONNECTION_FAILED`로 끝났다. 터널이 돌아온 뒤 계정 메일로 인증 코드를 받아 30일 팀 토큰 `musicfast-deploy-20261227`을 만들었고, 배포 직후 `DELETE /v3/user/tokens/{tokenId}`로 지웠다.

첫 라이브 점검은 로컬 스모크가 볼 수 없었던 버그를 드러냈다. 미리듣기 302에 `Cache-Control: public, max-age=3600`이 붙어 있었다. 익명 요청 한 번이 `/api/stream/0002`를 거친 뒤, 같은 URL에 대한 로그인 요청을 Vercel 엣지 캐시가 `x-vercel-cache: HIT`로 받아 미리듣기를 돌려줬다. 계정은 0002를 잠금 해제했고 `/api/wallet`에도 그 곡이 있었다. URL에 쿼리 문자열을 붙이면 `full`이 나왔다. 미리듣기 분기는 이제 `Cache-Control: private, no-store`를 보낸다(커밋 `3b9f2f0`, 13시 33분 배포). 그 빌드에서 익명 요청은 `MISS`로 남고, 로그인 요청은 서명 URL로 가는 302를 받는다.

라이브 빌드에서 라우트 12개는 모두 200(`/tracks/nope`은 404)이었고, `/charts`는 1,117곡·47페이지·24행을 셌고, `sitemap.xml`에는 곡 URL 1,117개가 들어 있었다. 익명 요청은 잠긴 0002가 302 preview와 Range 206(0-99/336350), 무료 0001이 302 full과 Range 206(0-1023/4326656)에 이어 전체 4,326,656B를 받았다. 새 컬렉션의 무료곡 6곡은 200, download·unlock·wallet은 401, 없는 곡은 404였다. 데모 계정(코인 90개, 0002 해제)으로 매직링크 로그인을 하면 0002가 302 full과 Range 206(0-2047/3961472), 0003은 preview, 다운로드 0002는 200과 3,961,472B, 다운로드 0003은 402였고 `coins_100`·`pass_30d` 체크아웃은 Polar 체크아웃 URL을 돌려줬다(결제는 하지 않았다).

<aside class="callout callout--pitfall" markdown="1">
<span class="callout__label">엣지 캐시 함정</span>

권한 판정이 세션 쿠키에 달려 있으므로 미리듣기 302를 공유 캐시에 둘 수 없다. `Cache-Control: public`에서는 익명 요청 한 번이 미리듣기를 엣지에 저장했고, 그 뒤 한 시간 동안 로그인한 청취자도 같은 응답을 받았다. 전체곡 분기는 이미 `private, no-store`를 보내고 있었고, 이제 미리듣기 분기도 같은 헤더를 보낸다.
</aside>

## 확인한 것과 확인하지 못한 것

라이브 스모크는 13시 30분–13시 35분에 프로덕션 배포를 상대로 돌렸다. Vercel 엣지와 Supabase Storage 사이의 실제 지연과 동시 청취 부하는 재지 않았다. 서명 URL 900초가 3분 곡을 몇 번 반복 청취하면 만료되는지, 만료 뒤 플레이어가 새 URL을 받아 다시 붙는지도 라이브에서 확인해야 한다. 업로드 속도 29MB/s는 이 컨테이너에서 한 번 잰 값이고 사이트 UI는 아직 한국어뿐이다.

`deploy_vercel.sh`가 `vercel deploy --prod --yes`를 실행하고 이어서 `e2e_live.sh`가 라이브 health(1,117곡), 스트리밍 302와 206, 가드, 무료곡 6종을 확인한다. 임시 토큰은 배포 뒤 지운다.

---

**참고 자료**

- 영문판 — Where Do You Put 1,117 Songs (4.9 GB) When Your Serverless Function Caps at 250 MB?: https://changgi.archives.ai.kr/blog/en/posts/musicfast-signed-url-1117.html
- Vercel Functions Limits (함수 번들 250 MB · 응답 본문 4.5 MB): https://vercel.com/docs/functions/limitations
- Vercel — FUNCTION_RESPONSE_PAYLOAD_TOO_LARGE: https://vercel.com/docs/errors/function_response_payload_too_large
- Supabase Docs — JavaScript: createSignedUrl: https://supabase.com/docs/reference/javascript/storage-from-createsignedurl
- 지난 글 — AI로 만든 1분 세로 드라마, 자막 44개가 소리와 맞다는 걸 어떻게 확인했나: https://changgi.archives.ai.kr/blog/posts/short-drama-pilot-qc.html
