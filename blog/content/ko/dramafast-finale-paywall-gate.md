---
title: "4화 최종화 잠금 사이트에서 사용자가 코인을 스스로 만들 수 없는 이유는?"
slug: dramafast-finale-paywall-gate
lang: ko
date: 2026-12-29
category: architecture
summary: "12월 28일 숏드라마 플랫폼 DramaFast에 《간호조무사라던 며느리, 알고 보니 병원 원장이었다》 EP.04 〈수술비 청구서〉(58.6초)를 최종화로 올렸다. 1~3화는 무료이고 4화는 30코인·전편 패스 ₩9,900·VIP 뒤에 있다. drama 테이블 8개는 SELECT 정책만 있고 쓰기 권한을 회수했으며, SECURITY DEFINER RPC 8개는 service_role만 실행한다. Polar 웹훅은 서명과 이벤트·원장 ref 두 겹으로 멱등하다. 오늘 라이브 7개 URL과 Vitest 47건을 다시 확인했다."
dek: "최종화 한 편을 공개하는 날은 영상 QC, 카탈로그 테스트, 보안 스캔, 배포, 잠금 경로를 함께 통과해야 한다. 잠긴 회차를 여는 코인은 사용자 쪽에서 만들 수 없고, 결제 웹훅만이 정해진 함수로 지급한다."
tags: ["DramaFast", "Supabase", "Paywall", "RLS", "Auditability"]
og: /blog/og/dramafast-finale-ko.png
pair: /blog/en/posts/dramafast-finale-paywall-gate.html
brief:
  question: "4화 최종화를 잠근 숏드라마 사이트에서 사용자가 코인을 스스로 만들 수 없는 이유는?"
  answer: "drama 테이블 8개에 쓰기 정책이 없고 insert·update·delete 권한을 회수했다. 코인·VIP·해제는 SECURITY DEFINER RPC 8개로만 쓰며 service_role만 실행한다. Polar 웹훅은 서명과 이벤트·원장 ref 두 겹으로 멱등하다."
  audience:
    - "소액 결제와 코인 지갑을 붙이는 프론트·백엔드 개발자"
    - "Supabase RLS와 웹훅 멱등성을 점검하는 보안 담당자"
    - "AI로 만든 숏드라마를 서비스로 올리려는 제작자"
  layers:
    - "1층 — 최종화 58.6초와 QC"
    - "2층 — 무료 3화와 잠금 1화 판정"
    - "3층 — 쓰기 권한 0개·멱등 2겹"
---

12월 28일 아침 DramaFast(dramafast.vercel.app)에 《간호조무사라던 며느리, 알고 보니 병원 원장이었다》 EP.04 〈수술비 청구서〉를 정식 최종화로 올렸다. 7.5초짜리 예고를 58.6초 완결편으로 바꾼 날이다. 이 시리즈는 1~3화가 로그인 없이 무료이고 4화 최종화만 30코인·전편 패스 ₩9,900·VIP 뒤에 있다. 오늘 사이트에서 `/play/nurse-director/4`를 열어 보니 잠긴 회차에는 "잠겨 있어요", "로그인하고 잠금 해제" 버튼, "잠긴 회차 포함 전 4화 즉시 열림" 문구가 떴다.

이 글은 최종화 한 편을 공개하는 데 통과해야 했던 문들을 적는다. 영상 QC, 카탈로그와 테스트, 보안 스캔, 배포, 그리고 잠금을 여는 코인의 경로다. 마지막 문이 이번 라운드에서 가장 촘촘했다.

## 예고 7.5초가 58.6초 최종화로 바뀌었다

EP.04 〈수술비 청구서〉는 58.6초, 1080×1920, 30fps 세로 영상이다. 19컷 가운데 대사 컷이 15개, b-roll이 3개, 엔드카드가 1개다. 자막 큐는 15개이고 마스터 음량은 −15.6 LUFS, 트루피크 −2.4 dBFS, LRA 4.6이다. black 프레임과 freeze 구간은 둘 다 0건이다. 마스터 파일은 66.45MB이고 720×1280 웹본은 14.32MB다.

대본은 16줄(대사 15 + 속마음 1)이다. Fish Audio 한국어 TTS로 목소리를 만든 뒤 VAD −35dB로 발화 경계를 재고, Vidu S3 Offline Avatar로 립싱크 클립 15개(1080p, 62크레딧)를 뽑았다. 성공 15/15에 실패 0건이다. b-roll은 Vidu Q2-pro-fast로 3컷을 썼는데, 그중 `m07_bill`(수술비 청구서 38,000,000원)과 `m08_room`(병실 아침)을 새로 만들어 i2v 2클립에 48크레딧을 썼다. 이번 라운드 Vidu 사용량은 110크레딧이고 잔여는 2,583에서 2,473으로 줄었다. 유료 결제는 0원이다.

| 항목 | 측정값 |
|---|---:|
| 길이·해상도·프레임 | 58.6 s · 1080×1920 · 30fps |
| 컷 | 19 (대사 15 · b-roll 3 · 엔드카드 1) |
| 자막 큐 | 15 |
| 음량 (마스터) | −15.6 LUFS · TP −2.4 dBFS · LRA 4.6 |
| 음량 (웹 720×1280) | −15.7 LUFS · TP −1.9 dBFS |
| black / freeze | 0 / 0 |
| Whisper 자막 일치 | 15/15 (유사도 ≥ 0.70) · 평균 0.951 · 최소 0.733 |
| 첫 단어 오프셋 | 평균 0.15 s · 최대 0.60 s |
| 파일 크기 | 마스터 66.45 MB · 웹 14.32 MB |

조립은 `build_episodes.py --ep 4`가 맡았다. BGM은 `bgm_tense`에서 `bgm_power`로 덕킹 −14dB, numpy로 붐·후시미·틱·귀울림 3.4kHz SFX를 얹고 loudnorm 2-pass로 −15.6 LUFS에 맞췄다. ASS 자막은 화면 70% 지점에 흰색 700·64px로 얹고 속마음만 바이올렛 이탤릭이다. Whisper 전사와 대조해 15개 큐가 모두 0.70 이상의 유사도를 냈고 최저가 0.733(3번 큐)이다. 첫 단어 시작 시각 차이는 평균 0.15초, 최대 0.60초다.

## 영상이 문을 통과해도 카탈로그와 테스트가 함께 움직여야 한다

앱 카탈로그 `src/lib/catalog.ts`의 `nurseDirector` 항목은 `totalEpisodes: 4`, `freeEpisodes: 3`, `unlockCost: 30`, `editorRank: 3`이다. EP.04는 제목 〈수술비 청구서〉, 길이 58.6초, 영상 `/videos/nurse-director-ep04.mp4`, 자막 `/subs/nurse-director/ep04.vtt`로 들어 있다. 예고 파일 `nurse-director-ep04-teaser.mp4`는 저장소에서 지웠고 라이브에서도 404를 돌려준다.

카탈로그 시험은 오늘 다시 돌렸다. `npx vitest run` 결과 8개 파일 47건이 통과했고 751ms 걸렸다. 12월 28일 배포 기록에는 이어서 `tsc --noEmit` 0건, `eslint .` 0건, `next build` 성공이 남아 있다. 시험 목록에는 "nurse-director의 EP.04 최종화가 예고 라벨 없이 50초를 넘고 video·sub 경로가 실제 파일로 존재하는가"를 고정한 항목이 들어 있다.

DB 쪽은 `supabase/migrations/0005_nurse_director_finale.sql`이 맡는다. `drama_series`의 `total_episodes`와 `free_episodes`를 4와 3으로 맞추고 synopsis를 최종화 내용으로 바꾼 뒤 `drama_episodes`에 (nurse-director, 4) 행을 `on conflict do update`로 올린다. 여러 번 실행해도 결과가 같은 형태다. 12월 28일 적용 응답은 201이었고, 그 뒤 `drama_series` 8편·`drama_episodes` 25화가 됐다.

보안 스캔과 CI도 같은 커밋을 봤다. 12월 28일 NextSAST 표적 재스캔은 `29d27f89` 커밋에서 탐지 0건, 위험 점수 100이었고 파일 60개를 봤다. GitHub Actions CI 실행 `52183001179`는 gitleaks·lint·typecheck·47 tests·build를 지나 success다. Vercel 프로덕션 배포는 `dpl_komr1rZRAgcdTw1dYrpi963pajSH` READY로 dramafast.vercel.app에 붙었다.

<figure>
<svg viewBox="0 0 900 460" role="img" aria-label="도해: DramaFast 4화 최종화의 잠금 판정과 여는 길. 시청자가 /play/nurse-director/4에 들어오면 resolveAccess가 무료(1~3화), VIP, 이미 해제, 잠금 네 갈래로 나눈다. 잠금이면 모달이 코인 30개, 전편 패스 ₩9,900, VIP 4티어, 코인팩 2종을 보여 준다. 결제는 POST /api/checkout에서 Polar로 가고, POST /api/webhook/polar가 HMAC-SHA256과 ±300초 창을 확인한 뒤 drama_polar_events에 event_id를 claim하고 원장 ref로 한 번만 지급한다. 지급은 service_role만 실행할 수 있는 SECURITY DEFINER RPC 8종이 맡는다.">
  <rect x="0" y="0" width="900" height="460" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">4화 최종화 잠금 판정과 여는 길</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">DramaFast · EP.04 〈수술비 청구서〉 58.6 s · freeEpisodes 3 · unlockCost 30 · 2026-12-28 / 12-29</text>

  <rect x="16" y="68" width="150" height="68" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="28" y="90" font-size="11.5" font-weight="700" fill="#0f172a">시청자</text>
  <text x="28" y="108" font-size="10.5" fill="#334155">/play/nurse-director/4</text>
  <text x="28" y="124" font-size="10.5" fill="#334155">EP.04 최종화</text>

  <line x1="166" y1="102" x2="192" y2="102" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229c)"/>

  <rect x="194" y="68" width="232" height="68" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="206" y="90" font-size="11.5" font-weight="700" fill="#0f766e">resolveAccess( )</text>
  <text x="206" y="108" font-size="10.5" fill="#0f172a">1≤ep≤freeEpisodes → free</text>
  <text x="206" y="124" font-size="10.5" fill="#0f172a">VIP · unlocked · else → locked</text>

  <rect x="446" y="68" width="438" height="24" rx="6" fill="#ffffff" stroke="#64748b"/>
  <text x="458" y="84" font-size="10.5" fill="#0f172a">free — 1~3화 · 로그인 없이 재생 · 200</text>
  <rect x="446" y="98" width="438" height="24" rx="6" fill="#ffffff" stroke="#64748b"/>
  <text x="458" y="114" font-size="10.5" fill="#0f172a">vip — VIP 만료 시각 &gt; now() → 재생</text>
  <rect x="446" y="128" width="438" height="24" rx="6" fill="#ffffff" stroke="#64748b"/>
  <text x="458" y="144" font-size="10.5" fill="#0f172a">unlocked — drama_unlocks에 (user, series, ep) 존재</text>
  <rect x="446" y="158" width="438" height="24" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="458" y="174" font-size="10.5" font-weight="700" fill="#b45309">locked — 잠금 모달 표시 (게스트: 로그인하고 잠금 해제)</text>

  <line x1="338" y1="136" x2="338" y2="214" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229c)"/>
  <text x="345" y="182" font-size="10.5" fill="#64748b">locked →</text>

  <rect x="16" y="216" width="260" height="96" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="28" y="238" font-size="11.5" font-weight="700" fill="#b45309">잠금 모달</text>
  <text x="28" y="256" font-size="10.5" fill="#0f172a">잔액 충분: 코인 30개로 잠금 해제</text>
  <text x="28" y="272" font-size="10.5" fill="#0f172a">본작 전편 바로 시청 ₩9,900 ($6.99)</text>
  <text x="28" y="288" font-size="10.5" fill="#0f172a">VIP 4티어 · 코인팩 1,099 / 1,299</text>
  <text x="28" y="303" font-size="10" fill="#64748b">자동 잠금 해제 스위치 · Polar 안전결제</text>

  <line x1="276" y1="264" x2="300" y2="264" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229c)"/>

  <rect x="302" y="216" width="208" height="96" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="314" y="238" font-size="11.5" font-weight="700" fill="#0f172a">POST /api/checkout</text>
  <text x="314" y="256" font-size="10.5" fill="#334155">로그인 확인 → Polar 체크아웃</text>
  <text x="314" y="272" font-size="10.5" fill="#334155">metadata {kind, user_id, series_id}</text>
  <text x="314" y="288" font-size="10.5" fill="#334155">상품 7종 · KRW 표시 · USD 청구</text>

  <line x1="510" y1="264" x2="534" y2="264" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229c)"/>

  <rect x="536" y="216" width="200" height="96" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="548" y="238" font-size="11.5" font-weight="700" fill="#0f172a">POST /api/webhook/polar</text>
  <text x="548" y="256" font-size="10.5" fill="#334155">HMAC-SHA256 · ±300 s</text>
  <text x="548" y="272" font-size="10.5" fill="#334155">drama_polar_events claim</text>
  <text x="548" y="288" font-size="10.5" fill="#334155">ref = polar:&lt;order_id&gt;</text>
  <text x="548" y="303" font-size="10" fill="#64748b">실패 시 claim 삭제 → 재시도</text>

  <line x1="736" y1="264" x2="760" y2="264" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229c)"/>

  <rect x="762" y="216" width="122" height="96" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="774" y="238" font-size="11.5" font-weight="700" fill="#0f766e">RPC 8종</text>
  <text x="774" y="256" font-size="10.5" fill="#0f172a">service_role</text>
  <text x="774" y="272" font-size="10.5" fill="#0f172a">grant_coins</text>
  <text x="774" y="288" font-size="10.5" fill="#0f172a">grant_vip · pass</text>
  <text x="774" y="303" font-size="10.5" fill="#0f172a">unlock_episode</text>

  <rect x="16" y="326" width="868" height="42" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="30" y="346" font-size="11" fill="#0f172a">drama_wallets (paid_coins · bonus_coins · vip_expires_at) → drama_coin_ledger · drama_vip_grants · drama_series_passes · drama_unlocks</text>
  <text x="30" y="361" font-size="10" fill="#64748b">쓰기는 이 box의 표에 직접 하지 않는다. 8테이블 모두 쓰기 정책 0개 · RPC는 SECURITY DEFINER · pg_advisory_xact_lock(user_id)</text>

  <rect x="16" y="380" width="868" height="58" rx="9" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="402" font-size="11" fill="#0f172a">코인 차감은 보너스 코인부터, 부족하면 insufficient_coins · VIP는 남은 기간에 이어서 연장 · 패스는 그 시리즈 전 회차 해제</text>
  <text x="30" y="422" font-size="10.5" fill="#64748b">출처: deliverables/dramafast/app/src/lib/server/access.ts · supabase/migrations/0001_drama_init.sql · 0005_nurse_director_finale.sql · BOOK_ARCHIVE_PLATFORM.md</text>
  <defs>
    <marker id="arr1229c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>그림 1. 최종화 잠금 판정과 여는 길. 무료 3화를 지나면 판정은 네 갈래로 갈리고, 잠금 회차는 결제 웹훅과 서비스 롤 함수를 지나야 열린다.</figcaption>
</figure>

## 1~3화는 무료, 4화는 잠금 — 판정은 네 갈래다

잠금 판정은 `src/lib/server/access.ts`의 `resolveAccess`가 한다. 에피소드 번호가 1 이상이고 `freeEpisodes` 이하이면 `free`다. 아니면 VIP가 살아 있을 때 `vip`, 이미 해제 목록에 있을 때 `unlocked`, 나머지는 `locked`다. 카탈로그 기준으로 시리즈 8편 가운데 《해고당한 날, 백수 남편의 속마음이 들렸다》와 《비밀 장부》는 6화 중 3화, 《그 빛나는 기록》은 5화 중 3화, 《간호조무사라던 며느리…》는 4화 중 3화가 무료다. 한 화짜리 시리즈 4편은 전부 무료다. 전체 25화 중 16화가 무료이고 9화가 잠금이다.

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

4화 잠금 화면의 모달은 7줄이다. 제목(`4화는 잠겨 있어요` 또는 `잔액이 부족합니다. 충전해 주세요`), 내 지갑(`유료 x + 보너스 y = z 코인 · VIP ✓`), 잔액이 충분할 때의 `코인 30개로 잠금 해제` 버튼, 최상단 단건 오퍼 `본작 전편 바로 시청`(정가 ₩34,900에서 ₩9,900, Polar $6.99), VIP 4티어 2열 그리드, 코인 팩 2종, `에피소드 자동 잠금 해제` 스위치다. 게스트에게는 버튼이 `로그인하고 잠금 해제`로 바뀌고 `/login?next=…`로 보낸다. 오늘 라이브 페이지에서 이 문구들과 ₩9,900, "코인 + 1,099 보너스"가 그대로 내려오는 것을 확인했다.

## 코인을 만들 수 있는 입구는 SECURITY DEFINER 함수 8개뿐이다

DramaFast는 Supabase 공유 프로젝트 안에 `drama_` 접두 테이블 8개를 둔다. `drama_series`, `drama_episodes`, `drama_wallets`, `drama_coin_ledger`, `drama_vip_grants`, `drama_series_passes`, `drama_unlocks`, `drama_polar_events`다. 여덟 테이블 모두 RLS를 켰다. SELECT 정책은 7개인데 카탈로그 두 테이블은 전체 공개, 지갑·원장·VIP·패스·해제 다섯 테이블은 본인 행만, `drama_polar_events`는 정책이 없다. INSERT·UPDATE·DELETE·TRUNCATE 정책은 하나도 없다.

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

이 회수 문장은 로그인한 사용자가 앱의 공개 API 키로 테이블에 직접 INSERT를 보내도 권한에서 막힌다는 뜻이다. 쓰기는 SECURITY DEFINER 함수 8개로만 한다. `drama_unlock_episode`, `drama_grant_coins`, `drama_grant_vip`, `drama_grant_series_pass`, `drama_claim_attendance`, `drama_set_auto_unlock`, `drama_find_user_by_email`, `drama_handle_new_user`다. 마이그레이션은 함수마다 `revoke all ... from public; from anon; from authenticated;`에 이어 `grant execute ... to service_role;`을 붙인다. service_role 키는 서버 환경변수에만 있고 브라우저 번들에 들어가지 않는다.

| 테이블 | SELECT 정책 | 쓰기 정책 | 쓰기 경로 |
|---|---|---|---|
| `drama_series` · `drama_episodes` | 전체 공개 | 없음 | 마이그레이션 |
| `drama_wallets` · `drama_coin_ledger` · `drama_vip_grants` · `drama_series_passes` · `drama_unlocks` | 본인 행만 | 없음 | RPC 8종 (service_role) |
| `drama_polar_events` | 없음 | 없음 | 서비스 롤 전용 |

잠금 해제 함수 `drama_unlock_episode`는 무료 회차면 `free`, 이미 해제면 `already`, VIP면 `vip`를 돌려준다. 그 밖에는 30코인을 보너스 코인부터 차감하고 부족하면 `insufficient_coins`와 함께 잔액·필요 코인을 돌려준다. 동시 요청은 `pg_advisory_xact_lock(hashtextextended(p_user_id::text, 7))`로 사용자 단위 직렬화를 건다. 12월 26일 실제 DB에서 트랜잭션을 열어 18단계를 돌리고 롤백하는 스모크를 했다. `unlock_coin_ep4` 뒤 보너스가 1,099에서 1,069로 줄었고, 중복 지급·중복 출석은 `duplicate`·`already_claimed`로 막혔으며, 마지막 지갑은 유료 1,099·보너스 1,074였다. 적용 뒤 RLS 8테이블 true, RPC 8종의 anon·authenticated execute=false도 함께 확인했다.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="도해: DramaFast의 데이터 쓰기 경계. 브라우저의 anon과 authenticated는 SELECT만 할 수 있고 INSERT·UPDATE·DELETE·TRUNCATE 권한은 회수됐다. drama 테이블 8개는 RLS가 켜져 있고 쓰기 정책이 없다. SECURITY DEFINER RPC 8종은 service_role만 실행하며 코인·VIP·시리즈 패스·해제를 기록한다. Polar 웹훅은 HMAC-SHA256과 ±300초 창을 확인하고 event_id를 기본키로 claim하며 원장 ref로 두 번째 멱등을 건다.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">쓰기 문이 닫힌 표 8개 — 여는 열쇠는 service_role뿐이다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">drama_* 8테이블 RLS ON · SELECT 정책 7개 · 쓰기 정책 0개 · insert·update·delete·truncate 회수</text>

  <rect x="16" y="68" width="868" height="44" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="30" y="88" font-size="11.5" font-weight="700" fill="#0f172a">anon · authenticated (브라우저)</text>
  <text x="30" y="104" font-size="10.5" fill="#334155">SELECT만 가능 — 카탈로그 2개는 전체 공개 · 지갑·원장·VIP·패스·해제는 본인 행만 · polar_events는 정책 없음</text>

  <rect x="16" y="130" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="28" y="150" font-size="11" font-weight="700" fill="#0f172a">drama_wallets</text>
  <text x="28" y="166" font-size="10" fill="#64748b">본인만 SELECT · 쓰기 없음</text>
  <rect x="231" y="130" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="243" y="150" font-size="11" font-weight="700" fill="#0f172a">drama_coin_ledger</text>
  <text x="243" y="166" font-size="10" fill="#64748b">ref 유니크 (유저별)</text>
  <rect x="446" y="130" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="458" y="150" font-size="11" font-weight="700" fill="#0f172a">drama_vip_grants</text>
  <text x="458" y="166" font-size="10" fill="#64748b">ref 유니크 · 기간 연장</text>
  <rect x="661" y="130" width="223" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="673" y="150" font-size="11" font-weight="700" fill="#0f172a">drama_series_passes</text>
  <text x="673" y="166" font-size="10" fill="#64748b">ref 유니크 · 시리즈 해제</text>

  <rect x="16" y="188" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="28" y="208" font-size="11" font-weight="700" fill="#0f172a">drama_unlocks</text>
  <text x="28" y="224" font-size="10" fill="#64748b">(user, series, ep) PK</text>
  <rect x="231" y="188" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="243" y="208" font-size="11" font-weight="700" fill="#0f172a">drama_polar_events</text>
  <text x="243" y="224" font-size="10" fill="#64748b">event_id PK · 정책 없음</text>
  <rect x="446" y="188" width="208" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="458" y="208" font-size="11" font-weight="700" fill="#0f172a">drama_series</text>
  <text x="458" y="224" font-size="10" fill="#64748b">SELECT 전체 공개</text>
  <rect x="661" y="188" width="223" height="48" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="673" y="208" font-size="11" font-weight="700" fill="#0f172a">drama_episodes</text>
  <text x="673" y="224" font-size="10" fill="#64748b">SELECT 전체 공개</text>

  <rect x="16" y="258" width="430" height="96" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="28" y="280" font-size="11.5" font-weight="700" fill="#0f766e">SECURITY DEFINER RPC 8종 — execute는 service_role만</text>
  <text x="28" y="299" font-size="10" fill="#0f172a">drama_unlock_episode · grant_coins · grant_vip · grant_series_pass</text>
  <text x="28" y="315" font-size="10" fill="#0f172a">claim_attendance · set_auto_unlock · find_user_by_email · new_user</text>
  <text x="28" y="333" font-size="10" fill="#334155">anon · authenticated execute=false · 보너스 코인 먼저 차감</text>
  <text x="28" y="348" font-size="10" fill="#64748b">pg_advisory_xact_lock(hashtextextended(user_id, 7))</text>

  <line x1="462" y1="306" x2="448" y2="306" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229d)"/>

  <rect x="464" y="258" width="204" height="96" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="476" y="280" font-size="11.5" font-weight="700" fill="#0f172a">Polar 웹훅</text>
  <text x="476" y="299" font-size="10" fill="#334155">HMAC-SHA256 · ±300 s</text>
  <text x="476" y="315" font-size="10" fill="#334155">event_id PK claim</text>
  <text x="476" y="331" font-size="10" fill="#334155">ref = polar:&lt;order_id&gt;</text>
  <text x="476" y="347" font-size="10" fill="#64748b">order.paid → kind 매핑</text>

  <rect x="684" y="258" width="200" height="96" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="696" y="280" font-size="11.5" font-weight="700" fill="#0f172a">멱등 2겹</text>
  <text x="696" y="299" font-size="10" fill="#334155">1) drama_polar_events PK</text>
  <text x="696" y="315" font-size="10" fill="#334155">2) 원장 ref 유니크(유저별)</text>
  <text x="696" y="331" font-size="10" fill="#334155">실패 시 claim 삭제</text>
  <text x="696" y="347" font-size="10" fill="#64748b">Polar 재시도가 정상 처리</text>

  <rect x="16" y="364" width="868" height="46" rx="9" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="384" font-size="11" fill="#0f172a">실측: 12-26 실제 DB 롤백 스모크 18단계 · 적용 후 RLS 8테이블 true · 정책 7개 · RPC 8종 anon/authenticated execute=false</text>
  <text x="30" y="401" font-size="10.5" fill="#64748b">출처: supabase/migrations/0001_drama_init.sql · drama_unlock_episode · src/lib/server/polar.ts · polar-grants.ts · BOOK_ARCHIVE_PLATFORM.md §4</text>
  <defs>
    <marker id="arr1229d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>그림 2. 쓰기 경계. 브라우저는 읽기만 하고, 표에 쓰는 문은 서비스 롤만 실행하는 함수 8개와 멱등 2겹을 거치는 웹훅에만 열려 있다.</figcaption>
</figure>

## 결제 웹훅은 두 겹으로 멱등하다

웹훅 수신기는 `POST /api/webhook/polar`다. `POLAR_WEBHOOK_SECRET`이 없으면 503 `webhook_not_configured`, 서명이 틀리면 401 `invalid_signature`로 답한다. `verifyPolarWebhook`는 `webhook-id`, `webhook-timestamp`, 본문을 이어 붙인 문자열의 HMAC-SHA256을 `v1,<sig>` 형식과 비교하고 타임스탬프가 300초를 넘게 벌어지면 거절한다. 본문이 JSON이 아니면 400, `webhook-id`도 `id`도 없으면 400과 코드 `missing_event_id`를 돌려준다.

첫 번째 멱등은 이벤트 표다. `handlePolarEvent`는 결제 종류(`order.paid`)와 상품 매핑, 사용자 매칭을 확인한 뒤 `drama_polar_events`에 `event_id`를 기본키로 넣는다. 이미 있는 id면 `duplicate_event`를 돌려주고 지갑을 건드리지 않는다. 두 번째 멱등은 원장 ref다. 지급 ref는 `polar:<order_id>`이고 `drama_coin_ledger`·`drama_vip_grants`·`drama_series_passes`가 유저별 ref 유니크를 건다. 같은 주문이 새 이벤트 id로 다시 와도 `granted:false`와 "already granted for this order ref"로 끝난다. 지급 중 오류가 나면 함수는 claim을 삭제(`releaseEvent`)하고 500을 던져 Polar 재시도가 정상 처리되게 한다.

| 상품 kind | 표시 가격(KRW) | Polar USD | 지급 |
|---|---:|---:|---|
| `coins_1099` | ₩38,900 | $27.99 | 유료 1,099 + 보너스 1,099 |
| `coins_1299` | ₩46,900 | $32.99 | 유료 1,299 + 보너스 1,599 |
| `vip_1w` | ₩34,900 | $24.99 | VIP +7일 |
| `vip_2w` | ₩56,900 | $39.99 | VIP +14일 |
| `vip_1m` | ₩73,900 | $49.99 | VIP +30일 |
| `vip_1y` | ₩349,000 | $249.99 | VIP +365일 |
| `series_pass` | ₩9,900 (정가 ₩34,900) | $6.99 | 해당 시리즈 전 회차 해제 |

상품 7종은 Polar 조직 `Korea Archive 43`에 원타임 상품으로 있다. 체크아웃은 로그인한 사용자만 만들고 metadata에 `kind`, `user_id`, `series_id`를 싣는다. 표시 가격은 원화 기준 참고로 적고 청구는 USD로 한다. 테스트는 코인 팩 1,299가 1,099보다 코인당 저렴하고 VIP 일당이 1주에서 1년으로 갈수록 내려가는지까지 고정한다. 실패 상태는 타입 코드로 돌려준다(503 `webhook_not_configured`, 401 `invalid_signature`, 400 `missing_event_id`, 409 `already_claimed`, 402 `insufficient_coins`).

## 최종화를 올린 날 라이브에서 직접 잰 값

오늘(12월 29일 08:43 KST) 라이브에서 직접 잰 응답이다. 새 최종화 영상은 14,319,135바이트 `video/mp4`로 내려오고, 예고 파일은 404다. 잠금 회차 페이지는 200이지만 본문에 "잠겨 있어요"와 "로그인하고 잠금 해제"가 있고, 시리즈 페이지에는 "4화 최종화는 코인·전편 패스·VIP로 유료 공개" 안내와 〈수술비 청구서〉가 보인다.

| 요청 | 상태 | 크기 | 비고 |
|---|---:|---:|---|
| `/` | 200 | 65,724 B | 홈 |
| `/series/nurse-director` | 200 | 32,392 B | EP.01~04 · 최종화 |
| `/play/nurse-director/4` | 200 | 22,786 B | 잠금 문구 · 게스트 |
| `/videos/nurse-director-ep04.mp4` | 200 | 14,319,135 B | `video/mp4` |
| `/videos/nurse-director-ep04-teaser.mp4` | 404 | 12,953 B | 삭제된 예고 |
| `/subs/nurse-director/ep04.vtt` | 200 | 1,349 B | `text/vtt` |
| `/covers/nurse-director-poster.jpg` | 200 | 148,058 B | 포스터 v2 |

<figure>
<img src="/blog/assets/2026-12-29/dramafast-finale-ko-1229.png" alt="터미널 캡처: 2026-12-29 08:43 KST 라이브 점검. / 200 65,724 B, /series/nurse-director 200 32,392 B, /play/nurse-director/4 200 22,786 B(잠겨 있어요 · 로그인하고 잠금 해제), /videos/nurse-director-ep04.mp4 200 14,319,135 B video/mp4, teaser 404, /subs/nurse-director/ep04.vtt 200 1,349 B text/vtt, /covers/nurse-director-poster.jpg 200 148,058 B image/jpeg. npx vitest run은 Test Files 8 passed, Tests 47 passed 751ms. QC 기록은 마스터 1080×1920 30fps 58.6s 66.45MB −15.6 LUFS TP −2.4 dBFS LRA 4.6, 웹 720×1280 58.6s 14.32MB −15.7 LUFS TP −1.9 dBFS, 19컷(대사 15·b-roll 3·엔드카드 1), 자막 15큐, black 0, freeze 0, Whisper 15/15 유사도 평균 0.951 최소 0.733 첫 단어 오프셋 평균 0.15s 최대 0.60s. 커밋 29d27f8, GitHub Actions CI run 52183001179 success, NextSAST 0건(60파일, 커밋 29d27f89), Vidu 110크레딧(아바타 15클립 62 + i2v 2클립 48), 잔여 2,583에서 2,473, migration 0005 applied." width="820" height="530" loading="lazy" decoding="async">
<figcaption>그림 3. 2026-12-29 08:43 KST 라이브 응답 7줄과 오늘 다시 돌린 Vitest 47건, 그리고 12월 28일 QC·CI·NextSAST 기록.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

12월 29일 08:43 KST에 라이브 7개 URL의 상태·크기·콘텐츠 타입을, 08:41 KST에 `npx vitest run` 47 passed(8 files, 751ms)를 직접 확인했다. QC 값(58.6초, 19컷, 자막 15큐, −15.6 LUFS, Whisper 15/15)은 `deliverables/short-drama-s3/work/qc_report_ep04.json`에서, CI success·NextSAST 0건·migration 0005·Vercel 배포 READY는 12월 28일 기록에서 확인했다.

</aside>

## 확인한 것과 확인하지 못한 것

오늘 직접 확인한 것은 라이브 HTTP 7줄과 `vitest` 47건이다. 카탈로그 API와 카드 값을 `curl`로 받아 잠금 문구와 가격 표기도 함께 봤다. 이 작업 사본에는 `node_modules`가 있어서 `vitest`는 실제로 돌았지만 `tsc`·`eslint`·`next build`는 오늘 다시 돌리지 않았고 12월 28일 빌드 기록을 그대로 인용했다. NextSAST 0건, CI success, Vercel 배포 READY, Supabase migration 0005 적용(201)도 12월 28일 기록이다.

실결제는 아직 0건이다. Polar 상품 7종 등록, 체크아웃 URL 생성, 서명 웹훅 왕복과 DB 롤백 스모크 18단계까지 확인했지만 실제 카드로 결제한 뒤 코인이 지급되는 일은 일어나지 않았다. 브라우저에서 Supabase에 직접 INSERT를 보내 거부되는지도 오늘 다시 시도하지 않았고, 마이그레이션에 적힌 권한 회수와 12월 26일 적용 뒤 확인값(anon·authenticated execute=false)이 근거다.

---

**참고 자료**

- 영문판 — The Finale Is Locked. What Stops a Viewer From Minting Their Own Coins?: https://changgi.archives.ai.kr/blog/en/posts/dramafast-finale-paywall-gate.html
- DramaFast 라이브 — https://dramafast.vercel.app
- 지난 글 — AI로 만든 1분 세로 드라마, 자막 44개가 소리와 맞다는 걸 어떻게 확인했나 (숏드라마 파일럿 QC): https://changgi.archives.ai.kr/blog/posts/short-drama-pilot-qc.html
- Supabase Docs — Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- PostgreSQL Docs — Explicit Locking (advisory locks): https://www.postgresql.org/docs/current/explicit-locking.html
- Standard Webhooks — signature specification: https://www.standardwebhooks.com/
