---
title: "Supabase 대시보드가 1.63GB라는데 실제 저장소는 왜 5.38GB였나?"
slug: supabase-5gb-quota-audit
lang: ko
date: 2026-12-30
category: architecture
summary: "Free 조직 changgigo의 대시보드 Storage Size는 1.631/1GB(163%)였지만 Storage API로 전수 목록을 세니 실제 객체는 3,351개 5.38GB로 전부 MusicFast 카탈로그였다. 1.63GB는 주기 12-21~1-21의 기간 평균이었고 원본 음원 4.69GiB를 Cloudflare R2로 옮기면 0.46GB만 남는다. DB 0.711/0.5GB의 원인도 open-go-kr-archive 678.39MB 하나이고 VACUUM FULL 후보다. changgi Pro 3개 DB는 records→semi 흡수와 stock→새 Free 조직 이전으로 월 $49.46에서 $27.50(−44%)까지 줄일 수 있다. 아무것도 바꾸지 않은 읽기 전용 조사 단계다."
dek: "저장소·DB·요금은 각각 다른 층에서 초과한다. 대시보드의 1.63GB는 기간 평균이었고 실제 양은 그 세 배가 넘었다. 재기 전에 어느 숫자가 현재량인지부터 확인했다."
tags: ["Supabase", "Storage", "Cost", "Audit", "Billing"]
og: /blog/og/supabase-quota-ko.png
pair: /blog/en/posts/supabase-5gb-quota-audit.html
brief:
  question: "Free Supabase 대시보드가 1.63GB라고 했는데 실제 저장량은 얼마이고 요금은 어디서 새나?"
  answer: "실제 객체는 3,351개 5.38GB로 전부 MusicFast 카탈로그였고 1.63GB는 주기 평균이었다. Pro 3개 DB는 통합안 B로 월 $49.46에서 $27.50(−44%)으로 줄일 수 있지만 아직 실행 전이다."
  audience:
    - "Supabase 프로젝트를 여러 개 운영하며 요금을 점검하는 개발자"
    - "유예 종료 전에 스토리지·DB 쿼터를 실사하는 팀"
    - "관리형 저장소에서 음원 자산을 옮길지 결정하는 아키텍트"
  layers:
    - "1층 — 기간 평균 1.63GB vs 실제 5.38GB"
    - "2층 — 저장소·DB·요금의 세 층"
    - "3층 — $49.46 → $27.50 절감안"
---

12월 30일 아침, Supabase 두 조직의 대시보드를 열었다. Free 조직 `changgigo`의 Usage Summary 첫 줄에는 `Storage Size 1.631 / 1 GB (163%)`가 찍혀 있었다. 한도 1GB를 이미 63% 넘겼다는 뜻이다. 그런데 같은 화면 한 줄 아래에 작은 글씨로 `Average in period 1.63 GB`가 붙어 있었다.

그 말은 1.63GB가 지금 저장된 양이 아니라는 뜻이다. Storage API로 버킷을 전수로 세니 객체 3,351개, 합계 5,376,987,503바이트(5.376GB)가 나왔다. 대시보드 숫자의 세 배가 넘는다. 이 조사는 읽기 전용으로 했다. 프로젝트 삭제·이전·Pause, 오브젝트 삭제, 결제·업그레이드를 하나도 하지 않았다.

이 글은 저장소·DB·요금 세 층에서 숫자가 서로 어떻게 다른지, 무엇을 먼저 재야 하는지, 그리고 지금은 조사와 제안까지만 해 둔 절감안을 적는다.

## 대시보드의 1.63GB는 현재량이 아니라 주기 평균이었다

`changgigo` 조직의 청구 주기는 2026년 12월 21일부터 2027년 1월 21일까지다. Usage Summary의 숫자는 이 주기 안에서 시간 가중 평균을 낸 값으로 보인다. 화면 문구가 `Average in period 1.63 GB`, `overage 0.63 GB`라고 적혀 있고 12월 29일 04시 41분에 온 메일에 찍힌 1.12GB도 그 시점의 평균이었다.

왜 낮게 보이는지는 업로드 시각에 있다. MusicFast 카탈로그 1,117곡의 업로드가 12월 27일 01시 32분 KST에 끝났다. 주기 첫 6일(21~26일)의 저장량은 0이었다. 그 0이 평균에 섞여 1.63GB로 보인다. 손대지 않으면 주기가 끝나는 1월 21일에는 평균이 약 4.4GB가 된다(5.376GB × 25.3일 ÷ 31일).

같은 화면의 Database Size는 `0.711 / 0.5 GB (142%)`다. 이쪽은 실제 크기다. Egress 0.138/5GB, Cached Egress 0.115/5GB, Log Ingestion 0.027/1GB, MAU 1/50,000으로 나머지 항목은 한도 안이다.

대시보드가 안내한 경고는 이렇다. 유예 기간이 시작됐고 저장소·DB 쿼터를 넘겼으며 유예는 2027년 1월 28일에 끝난다. 그 뒤에는 Fair Use Policy가 적용돼 프로젝트 요청이 402 상태 코드를 돌려준다. `changgigo`의 `shipfast-ai` 프로젝트는 ShipFast·MusicFast·DramaFast·ClubFast·BookFast 다섯 제품의 공용 DB다. 그대로 두면 다섯 서비스와 `open-go-kr-archive`가 같은 날 함께 멈춘다.

기간 평균이 쿼터 판정의 공식 기준인지는 대시보드 문구만으로 확인되지 않는다. 이 글에서는 기간 평균이라고 읽었지만 추정이다. 확실한 사실은 실제 Storage 5.376GB가 한도 1GB 위에 있다는 것 하나다.

<figure>
<svg viewBox="0 0 900 470" role="img" aria-label="도해: 2026년 12월 30일 06시 45분에서 07시 20분 KST 읽기 전용 실사. 세 층이 나뉜다. 저장소 changgigo Free는 한도 1GB, 실제 3,351개 5.376GB, 대시보드 1.631GB는 12월 21일에서 1월 21일 주기 평균이다. musicfast-audio 4,691.6MiB가 91.5%, previews 358.3MiB, covers 77.0MiB다. DB changgigo Free는 한도 0.5GB에 0.711GB로, open-go-kr-archive 678.39MB가 documents 587MB와 files 64MB를 차지한다. 요금 changgi Pro는 월 예상 49.46달러로 Pro 25달러, compute 19.96달러, 세금 4.50달러이고 Micro 3개에 9.68달러씩 29.04달러에서 10달러 크레딧을 뺀다. 통합안 B로 월 27.50달러, 44% 절감이다. 유예 종료는 2027년 1월 28일이다.">
  <rect x="0" y="0" width="900" height="470" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">세 층에서 서로 다른 숫자가 초과하고 있었다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-30 06:45~07:20 KST · 대시보드·Storage API 읽기 전용 실측 · 변경 0건</text>

  <rect x="16" y="68" width="282" height="318" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="30" y="92" font-size="12.5" font-weight="700" fill="#0f766e">① 저장소 · changgigo (Free)</text>
  <text x="30" y="112" font-size="11" fill="#0f172a">한도 1 GB · 실제 5.376 GB (163%)</text>
  <text x="30" y="130" font-size="11" fill="#0f172a">객체 3,351개 · 3개 버킷 · 1,117곡</text>
  <text x="30" y="152" font-size="10.5" fill="#b45309">대시보드 1.631 GB = 주기 평균</text>
  <text x="30" y="168" font-size="10.5" fill="#64748b">12-21~1-21 · 12-27 01:32 업로드 완료</text>
  <text x="30" y="190" font-size="11" fill="#0f172a">musicfast-audio 4,691.6 MiB (91.5%)</text>
  <text x="30" y="208" font-size="11" fill="#0f172a">musicfast-previews 358.3 MiB (7.0%)</text>
  <text x="30" y="226" font-size="11" fill="#0f172a">musicfast-covers 77.0 MiB (1.5%)</text>
  <text x="30" y="248" font-size="10.5" fill="#64748b">music_tracks 1,117행과 1:1 · 고아 0</text>
  <rect x="30" y="264" width="254" height="52" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="42" y="284" font-size="11" font-weight="700" fill="#0f766e">A안: 음원 원본을 R2로</text>
  <text x="42" y="302" font-size="10.5" fill="#0f172a">4.69 GiB 이전 → 남는 것 0.46 GB</text>

  <rect x="309" y="68" width="282" height="318" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="323" y="92" font-size="12.5" font-weight="700" fill="#b45309">② DB · changgigo (Free)</text>
  <text x="323" y="112" font-size="11" fill="#0f172a">한도 0.5 GB · 실제 0.711 GB (142%)</text>
  <text x="323" y="130" font-size="11" fill="#0f172a">open-go-kr-archive 678.39 MB</text>
  <text x="323" y="152" font-size="11" fill="#0f172a">documents · 38컬럼 · 추정 0행</text>
  <text x="323" y="168" font-size="10.5" fill="#64748b">587 MB (삭제분 bloat 추정)</text>
  <text x="323" y="188" font-size="11" fill="#0f172a">files · 18컬럼 · 추정 0행 · 64 MB</text>
  <text x="323" y="208" font-size="11" fill="#0f172a">collection_runs · 173행 · 288 kB</text>
  <text x="323" y="230" font-size="10.5" fill="#64748b">shipfast-ai 45.14 MB = 5개 제품 공용</text>
  <rect x="323" y="264" width="254" height="52" rx="8" fill="#fff7ed" stroke="#b45309"/>
  <text x="335" y="284" font-size="11" font-weight="700" fill="#b45309">VACUUM FULL 후보 (미실행)</text>
  <text x="335" y="302" font-size="10.5" fill="#0f172a">documents · files → 0.5 GB 아래로</text>

  <rect x="602" y="68" width="282" height="318" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="616" y="92" font-size="12.5" font-weight="700" fill="#0f172a">③ 요금 · changgi (Pro)</text>
  <text x="616" y="112" font-size="11" fill="#0f172a">예상 청구 $49.46 / 월 (due Jan 29)</text>
  <text x="616" y="130" font-size="11" fill="#0f172a">Pro $25.00 + compute $19.96</text>
  <text x="616" y="148" font-size="11" fill="#0f172a">+ 세금 10.01% $4.50 = $49.46</text>
  <text x="616" y="170" font-size="10.5" fill="#64748b">Micro 3개 × $9.68 = $29.04 − $10 크레딧</text>
  <text x="616" y="192" font-size="11" fill="#0f172a">semi-dashboard 2.4 GB · 50 tables</text>
  <text x="616" y="210" font-size="11" fill="#0f172a">records-ai-ws 695.9 MB · 43 tables</text>
  <text x="616" y="228" font-size="11" fill="#0f172a">stock-valuation 278.6 MB · 8 tables</text>
  <text x="616" y="246" font-size="10.5" fill="#64748b">stock은 GitHub 소스 없음 · anon 직접 조회</text>
  <rect x="616" y="264" width="254" height="52" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="628" y="284" font-size="11" font-weight="700" fill="#0f766e">권장안 B: 월 $27.50 (−44%)</text>
  <text x="628" y="302" font-size="10.5" fill="#0f172a">records→semi 흡수 + stock→새 Free 조직</text>

  <rect x="16" y="400" width="868" height="34" rx="8" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="30" y="422" font-size="11" fill="#991b1b">유예 종료 2027-01-28 → changgigo 402 → ShipFast·MusicFast·DramaFast·ClubFast·BookFast + open-go-kr-archive 중단 위험</text>
  <text x="24" y="456" font-size="10" fill="#64748b">출처: deliverables/supabase-quota-merge-20261230/REPORT.md · storage_inventory.json (2026-12-30 06:50) · db_tables/*.tsv</text>
</svg>
<figcaption>그림 1. 저장소는 changgigo Free에서 5.38GB로, DB는 같은 조직에서 0.711GB로, 요금은 changgi Pro 3개 DB에서 각각 과금되고 있었다.</figcaption>
</figure>

## 3,351개 5.38GB를 세어 보니 전부 MusicFast 카탈로그였다

12월 30일 06시 50분 KST에 `shipfast-ai` 프로젝트의 Storage API로 세 버킷의 객체를 전수로 받아 셌다.

| 버킷 | 공개 | 객체 수 | 크기 | 비중 |
|---|---|---:|---:|---:|
| `musicfast-audio` | Private | 1,117 | 4,691.6 MiB (4,919.5 MB) | 91.5% |
| `musicfast-previews` | Public | 1,117 | 358.3 MiB (375.7 MB) | 7.0% |
| `musicfast-covers` | Public | 1,117 | 77.0 MiB (80.7 MB) | 1.5% |
| 합계 | | 3,351 | 5,126.9 MiB = 5.376 GB | 100% |

`music_tracks` 1,117행과 경로를 1:1로 맞대 보니 누락 0, 고아 0, 경로 중복 0이었다. 무료 15곡과 잠금 1,102곡이 모두 저장돼 있다. 미리듣기는 전부 328.5KB, 커버는 23.0~153.8KB다. 원본 오디오 평균은 4,301KB(최소 2,352, 최대 6,212)로 192kbps MP3이고 평균 길이는 183초다.

다른 프로젝트 8개의 저장소는 0이었다. `open-go-kr-archive`의 `documents` 버킷에도 파일이 0개다. 테스트 업로드, 미사용 버킷, 중복, 고아 파일이 하나도 없다는 뜻이다. 안전하게 지울 임시 파일은 0건이다. 5.38GB는 지금 라이브로 서비스 중인 MusicFast 카탈로그 그 자체다.

## DB 0.711GB의 범인은 open-go-kr-archive 678.39MB다

조직 DB 한도의 원인은 `open-go-kr-archive` 한 프로젝트다. DB 크기 678.39MB이고 테이블은 셋이다.

| 테이블 | 컬럼 | 추정 행 | 추정 크기 |
|---|---:|---:|---:|
| `documents` | 38 | 0 | 587 MB |
| `files` | 18 | 0 | 64 MB |
| `collection_runs` | 9 | 173 | 288 kB |

추정 행이 0인데 587MB를 차지한다. 삭제된 행의 자리(dead tuple)가 회수되지 않은 bloat로 보이며 이는 대시보드 추정 크기로 세운 가설이다. 실행안은 SQL Editor에서 `VACUUM FULL documents; VACUUM FULL files; ANALYZE;`를 돌리는 것이다. 수 초에서 수 분 잠금이 생길 수 있고 부족하면 `REINDEX`를 붙인다. 이 명령도 아직 실행하지 않았다.

같은 조직의 `shipfast-ai` DB 45.14MB는 다섯 제품이 함께 쓰는 DB다. 손대면 안 된다. 나머지 프로젝트 7개는 Paused 상태로 과금이 0이다.

## 1GB 아래로 내리려면 원본 음원 4.69GiB를 R2로 옮긴다

지금 실제 5.376GB 중 91.5%가 원본 MP3다. 미리듣기와 커버를 합치면 435.3MiB(0.46GB)로 1GB 한도 아래다.

| 안 | 방법 | 남는 용량 | 비고 |
|---|---|---:|---|
| A (권장) | `musicfast-audio` 1,117개(4.69GiB)를 Cloudflare R2로 이전한 뒤 검증하고 Supabase에서 삭제 | 435.3 MiB (0.46 GB) | R2 무료 10GB·이그레스 0원 · 코드 1곳 수정 |
| B | A에 미리듣기·커버까지 R2로 | 0 B | DB의 `preview_url`·`cover_url` 1,117행 갱신 필요 · 수고 큼 |
| C | changgigo를 Pro로 업그레이드 | 한도 100GB | +$25/월 · 절감 목표와 상충 |
| D | 음원을 64kbps로 압축만 | 약 1.8 GB | 1GB 아래로 내릴 수 없음 |

A안의 순서는 여섯 단계다. R2 버킷과 API 토큰을 만들고 로컬 원본 1,117개를 `audio/<id>.mp3` 키 그대로 올려 크기와 개수를 대조한다. MusicFast `src/lib/server/storage.ts`의 `createSignedAudioUrl`과 `/api/download/[id]`의 서명 URL을 R2 presigned GET(TTL 900초)으로 바꾸고 `R2_ACCOUNT_ID`·`R2_ACCESS_KEY_ID`·`R2_SECRET_ACCESS_KEY`·`R2_BUCKET` 환경변수를 넣는다. 배포 뒤 라이브에서 무료곡 302와 미리듣기, 다운로드 서명 URL이 200/206을 내는지 확인한다. 그 검증을 통과한 뒤에만 Supabase 오브젝트 1,117개를 지운다. 삭제 목록은 `musicfast-audio-objects.txt`에 1,117줄로 준비해 두었다.

시점도 계산해 두었다. 주기는 12월 21일~1월 21일(31일)이다. 12월 27일 01시 32분에 5.376GB가 쌓인 뒤라서, 12월 30일 오전인 지금 지우면 이번 주기 평균이 약 0.97GB로 끝난다. 저녁이면 1.06GB, 하루 늦을 때마다 약 0.16GB씩 오른다. 절대 데드라인은 2027년 1월 21일 주기 리셋이다. 그 전에 실제 0.46GB로 내려 두어야 다음 주기가 0.46GB에서 시작하고 1월 28일 유예 종료 뒤의 402를 피한다.

## Pro 세 DB는 각자 Micro로 과금되고 있었다

요금이 초과하는 층은 `changgi` 조직(Pro)이다. 청구 주기는 2026년 12월 29일부터 2027년 1월 29일까지이고 Upcoming Invoice에는 Pro Plan $25.00, compute 투영 $19.96, 소계 $44.96, 세금 $4.50, 합계 $49.46(due Jan 29)이 찍혀 있다. Spend cap은 켜져 있다.

| 프로젝트 | ref | 리전 | DB | WAL | 디스크(8GB) | 테이블 | 추정 행 |
|---|---|---|---:|---:|---:|---:|---:|
| `semi-dashboard` | `zhhdbwxlurgozdqesfkp` | ap-southeast-1 | 2.4 GB | 224 MB | 36% | 50 | 10,578,903 |
| `records-ai-workspace` | `wmrvypokepngnbcgsjkn` | ap-northeast-2 | 695.9 MB | 112 MB | 12% | 43 | 580,136 |
| `stock-valuation-platform` | `emntsjwdnkkjtiellnsz` | ap-northeast-2 | 278.6 MB | 96 MB | 7% | 8 | 273,171 |

세 프로젝트는 모두 Micro 인스턴스다. 단가는 시간당 $0.01344로 월 720시간이면 $9.68이다. 세 개가 $29.04이고 Pro 크레딧 $10을 빼면 $19.04가 된다. 대시보드 투영값은 $19.96이었다. Usage의 Egress 0.069/250GB, Storage 0/100GB, MAU 0/100,000, Edge Function 21, Log Ingestion 0.041/20GB로 DB와 컴퓨트 바깥에는 초과가 없다. 세 앱 모두 Supabase Storage와 Auth를 쓰지 않는다.

DB 안을 들여다보면 성격이 셋으로 갈린다.

- **semi-dashboard**는 테이블 50개, 추정 10,578,903행이다. `price_history` 7,387,366행 1,555MB와 `agent_opinions` 2,327,212행 668MB가 대부분이다. Next.js 15, API 라우트 94개, Vercel Cron 22개, 마이그레이션 17파일. 코드는 전부 기본 `public` 스키마를 쓴다.
- **records-ai-workspace**는 테이블 43개, 580,136행이다. `ontology_sources` 168,270행 135MB, `paper_sections` 19,795행 122MB, `ontology_relationships` 107,463행 72MB, `kv_cache` 30,331행 69MB. 확장에 `vector`가 있고 `createClient` 호출이 6곳이다.
- **stock-valuation-platform**은 테이블 8개, 273,171행이다. `valuation_results` 249,638행 245MB가 거의 전부다. 그런데 이 앱은 GitHub 저장소가 없다. 2026년 4월 Vercel CLI로 수동 배포했고 Git이 연결돼 있지 않다. 브라우저에서 anon 키 하나로 Supabase REST를 직접 호출한다.

메모리 사용률은 semi 41%, records 59%, stock 39%였다.

## 소스가 없는 stock은 스키마를 옮길 수 없다

세 DB를 하나로 합치는 계산을 먼저 해 봤다. Micro 단가로 세 개가 $29.04이니 하나로 줄이면 compute가 $9.68로 떨어지고 크레딧 $10이 이를 덮는다. Pro $25만 남아 월 $27.50이 된다. 그런데 계산이 서지 않는 자리가 있다. `stock-valuation-platform`은 소스 저장소가 없어 앱 코드를 고칠 수 없고 anon 키로 `public` 스키마를 직접 조회한다. 스키마를 새 이름으로 옮기면 앱이 깨진다.

그래서 권장안 B를 만들었다. 1단계로 `records-ai-workspace`를 `semi-dashboard` 프로젝트 안의 `records` 스키마로 흡수한다. 2단계로 `stock-valuation-platform`은 프로젝트 Transfer로 새 Free 조직으로 옮긴다.

1단계의 준비물은 SQL 초안에 정리해 두었다. 각 프로젝트를 `pg_dump`로 백업한 다음, 호스트인 `semi-dashboard`에 `records` 스키마를 만들고 records가 쓰던 확장 `vector`·`pg_trgm`·`pg_net`을 추가한다. 덤프의 `public.` 접두를 `records.`로 바꿔 적재하고 grant를 건다. 대시보드 Exposed schemas에 `records`를 더하고 records 코드의 `createClient` 6곳에 `db: { schema: 'records' }`를 붙인다. Vercel 환경변수를 호스트 값으로 바꿔 재배포하고 `/api/health`와 조회·쓰기를 검증한다. 1주일 관찰 뒤 원본 프로젝트를 지우면 Micro가 3개에서 2개로 줄어든다.

<!--code:deliverables/supabase-quota-merge-20261230/merge_schema_setup.sql · records 스키마 자리-->
```sql
create schema if not exists records;

-- records 원본이 쓰던 확장
create extension if not exists vector   with schema extensions;
create extension if not exists pg_trgm  with schema extensions;
create extension if not exists pg_net   with schema extensions;

grant usage on schema records to anon, authenticated, service_role;
grant all on all tables    in schema records to anon, authenticated, service_role;
grant all on all sequences in schema records to anon, authenticated, service_role;
grant all on all functions in schema records to anon, authenticated, service_role;
-- 복원 뒤: ANALYZE; NOTIFY pgrst, 'reload schema';
```

2단계는 `changgigo`가 이미 활성 2/2에 쿼터 초과라서 새 Free 조직을 하나 만들어야 한다. stock DB 278.6MB는 Free 한도 0.5GB 안이고 Storage는 0이다. 다만 Free 프로젝트는 7일 비활동이면 자동 Pause될 수 있다.

| 상태 | Compute | 크레딧 차감 후 | Pro | 세금 포함 월 청구 | 절감 |
|---|---:|---:|---:|---:|---:|
| 현재 (Micro 3개) | $29.04 | $19.04 (투영 $19.96) | $25 | $49.46 | — |
| records→semi 흡수 (Micro 2개) | $19.36 | $9.36 | $25 | 약 $37.80 | −$11.66/월 |
| + stock 새 Free 조직 (Micro 1개) | $9.68 | $0 | $25 | 약 $27.50 | −$21.96/월 (−44%) |
| 대안 A: 3개를 1개 Small로 | $14.83 | $4.83 | $25 | 약 $32.82 | −$16.64/월 |

연 절감은 $21.96 × 12 ≈ $264이고 REPORT 기준 약 36~38만원이다.

대안 A는 세 개를 정말 하나의 DB로 합치는 안이다. 소스가 없는 stock 프로젝트를 호스트로 쓰면 stock 앱은 0 변경으로 둘 수 있다. 대신 데이터 3.1GB를 옮겨야 하고 메모리 사용률 41%·59%·39%를 한 Micro(1GB)에 합치면 넘친다. 호스트를 Small($0.0206/h, 월 $14.83)로 올려야 안정하니 월 $32.82가 된다. 권장안 B보다 비싸고 수고도 크다.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="도해: 세금 포함 월 청구 절감 비교 막대. 현재 Micro 3개는 49.46달러, records를 semi로 흡수한 1단계는 37.80달러로 11.66달러 절감, stock을 새 Free 조직으로 옮긴 권장안 B는 27.50달러로 21.96달러 절감, 44퍼센트 절감이다. 대안 A 3개를 1개 Small로 합치면 32.82달러로 16.64달러 절감이다.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Pro 월 청구 $49.46 → $27.50 (세금 포함, 대시보드 투영값)</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">가로 눈금: $10 = 100px · Pro $25.00 + compute + 세금 10.01% · Micro $0.01344/h × 720h = $9.68</text>

  <text x="24" y="94" font-size="11.5" font-weight="700" fill="#0f172a">현재 · Micro 3개</text>
  <rect x="220" y="78" width="495" height="26" rx="5" fill="#b91c1c"/>
  <text x="727" y="96" font-size="12" font-weight="700" fill="#0f172a">$49.46</text>

  <text x="24" y="144" font-size="11.5" font-weight="700" fill="#0f172a">1단계 · records→semi</text>
  <rect x="220" y="128" width="378" height="26" rx="5" fill="#b45309"/>
  <text x="610" y="146" font-size="12" font-weight="700" fill="#0f172a">$37.80 · −$11.66/월</text>

  <text x="24" y="194" font-size="11.5" font-weight="700" fill="#0f766e">권장안 B · Micro 1개</text>
  <rect x="220" y="178" width="275" height="26" rx="5" fill="#0f766e"/>
  <text x="507" y="196" font-size="12" font-weight="700" fill="#0f766e">$27.50 · −$21.96/월 (−44%)</text>

  <text x="24" y="244" font-size="11.5" font-weight="700" fill="#0f172a">대안 A · 1개 Small로</text>
  <rect x="220" y="228" width="328" height="26" rx="5" fill="#64748b"/>
  <text x="560" y="246" font-size="12" font-weight="700" fill="#0f172a">$32.82 · −$16.64/월</text>

  <line x1="220" y1="70" x2="220" y2="268" stroke="#475569" stroke-width="1.2"/>
  <line x1="220" y1="268" x2="760" y2="268" stroke="#475569" stroke-width="1.2"/>

  <rect x="24" y="292" width="852" height="46" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="38" y="312" font-size="11" fill="#0f172a">연 절감: −$21.96 × 12 ≈ $264 (REPORT 기준 약 36~38만원) · 공수 2~3시간 · 되돌리기: env 원복</text>
  <text x="38" y="330" font-size="10.5" fill="#0f766e">실행 전: 이 조사에서 바꾼 것 0건 · 최종 삭제는 1주 관찰 뒤 별도 확인</text>
</svg>
<figcaption>그림 2. 권장안 B는 records를 semi에 흡수하고 stock을 새 Free 조직으로 옮겨 Micro를 3개에서 1개로 줄인다.</figcaption>
</figure>

## 세 층을 재고 아직 아무것도 바꾸지 않았다

이번 조사는 읽기 전용이었다. 프로젝트 삭제, 이전, Pause, 오브젝트 삭제, 결제·업그레이드, 앱 코드 수정, 환경변수 변경, 덤프·복원을 하나도 하지 않았다. 지금 상태는 조사와 제안까지다. 실행 승인은 아직 받지 않았다.

지금 단계에서 하지 않는 것이 좋은 것도 적어 둔다. 원본 프로젝트는 검증과 1주 관찰이 끝난 뒤에만 지운다. Pro 플랜은 Pause 버튼이 비활성이고 "will always be running"이라 멈출 수 없다. 앱 코드와 환경변수, DB 덤프·복원은 승인 전까지 건드리지 않는다.

남은 위험은 넷이다. Free 조직으로 옮긴 stock 프로젝트가 7일 비활동으로 자동 Pause될 수 있다. records를 흡수할 때 RLS 정책이나 pgvector 확장이 빠지면 안 된다. cutover 동안의 쓰기 유실을 막으려면 저트래픽 시간대와 동결 창이 필요하다. semi DB가 월 0.7GB씩 커지고 있어서 8GB 디스크가 머지 않아 찬다. 합친 뒤 3.4GB 남짓에 WAL과 System을 더하면 약 4.5GB(56%)이고 `price_history` 오래된 행 정리가 함께 필요하다.

## 확인한 값과 확인하지 못한 것

확인한 값은 이렇다. 대시보드 Usage Summary의 Storage Size 1.631/1GB(163%), Database Size 0.711/0.5GB(142%), 유예 종료 2027-01-28. Storage API 전수 목록 3,351개 5,376,987,503바이트(5.376GB). 버킷별 4,691.6MiB·358.3MiB·77.0MiB. `open-go-kr-archive` DB 678.39MB와 테이블 셋. `changgi` Pro의 예상 청구 $49.46과 세 프로젝트의 DB 크기·테이블 수·추정 행. 오늘 08시 43분에 `storage_inventory.json`과 `db_tables/*.tsv`를 다시 읽어 같은 숫자를 확인했다.

확인하지 못한 것이 있다. 기간 평균이 쿼터 판정의 공식 기준인지는 대시보드 문구만으로 확인되지 않았다. `VACUUM FULL`로 회수될 크기도 실행 전이라 가설이다. 테이블별 행과 크기는 대시보드 추정값이다. 원화 환산 약 36~38만원은 REPORT가 $264를 환산한 값이다.

<figure>
<img src="/blog/assets/2026-12-30/supabase-quota-ko-1230.png" alt="터미널 캡처: 2026년 12월 30일 06시 50분 KST 읽기 전용 실사, 변경 0건. musicfast-audio 1,117개 4,691.6MiB 91.5% private, musicfast-previews 1,117개 358.3MiB 7.0% public, musicfast-covers 1,117개 77.0MiB 1.5% public, 합계 3,351개 5,126.9MiB 5.376GB. music_tracks 1,117행과 1:1, 누락 0, 고아 0, 경로 중복 0, 테스트 버킷 0. 대시보드 Usage Summary 주기 12-21~1-21, Storage Size 1.631/1GB 163% Average in period 1.63GB, Database Size 0.711/0.5GB 142%, 유예 종료 2027-01-28 402. open-go-kr-archive DB 678.39MB, documents 587MB 추정 0행, files 64MB 추정 0행. changgi Pro Upcoming Invoice 주기 12-29~1-29, Pro 25.00달러 + compute 19.96달러 = 44.96달러 + tax 4.50달러 = 49.46달러 due Jan 29. 3 × Micro 0.01344달러/h × 720h = 9.68달러 → 29.04달러 - 10달러 크레딧 → 19.04달러 투영 19.96달러. semi-dashboard 2.4GB 50 tables 10,578,903행, records-ai-ws 695.9MB 43 tables 580,136행, stock-valuation 278.6MB 8 tables 273,171행 GitHub 소스 없음. 안 B records→semi 흡수 -11.66달러 → 37.80달러, stock→새 Free 조직 -10.30달러 → 27.50달러/월 -44%." width="820" height="530" loading="lazy" decoding="async">
<figcaption>그림 3. 2026-12-30 06:50 KST 읽기 전용 실사. 저장소·DB·요금에서 바꾼 것은 0건이고 실행은 승인 대기다.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

2026년 12월 30일 06시 45분~07시 20분 KST에 대시보드와 Storage API를 읽기 전용으로 확인했다. `storage_inventory.json`(06:50 KST): 객체 3,351개, 5,376,987,503바이트, 5,126.9MiB. `db_tables/*.tsv`: semi-dashboard 50테이블 10,578,903행, records-ai-workspace 43테이블 580,136행, stock-valuation-platform 8테이블 273,171행. `merge_schema_setup.sql`은 3,881바이트 초안이며 미실행이다. `musicfast-audio-objects.txt`에 삭제 후보 1,117줄. 오늘 08시 43분에 같은 파일을 다시 읽어 숫자가 같음을 확인했다. 이 조사에서 변경한 것은 0건이다.

</aside>

---

**참고 자료**

- 영문판 — The Dashboard Said 1.63 GB. Why Was the Real Supabase Storage 5.38 GB?: https://changgi.archives.ai.kr/blog/en/posts/supabase-5gb-quota-audit.html
- 지난 글 — 1,117곡 4.9GB를 서버리스에 넣을 수 없다면, 음원을 어디에 둬야 하나? (MusicFast 서명 URL): https://changgi.archives.ai.kr/blog/posts/musicfast-signed-url-1117.html
- Supabase — Storage 관리와 사용량 문서: https://supabase.com/docs/guides/storage
- Supabase — Pricing(Free·Pro·컴퓨트 단가): https://supabase.com/pricing
- Cloudflare R2 — 가격(무료 10GB·이그레스 0원): https://developers.cloudflare.com/r2/pricing/
- PostgreSQL — VACUUM FULL 문서: https://www.postgresql.org/docs/current/sql-vacuum.html
