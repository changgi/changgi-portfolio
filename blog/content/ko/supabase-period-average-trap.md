---
title: "파일을 다 지워도 평균은 2.4GB였다면, 1월 3일 전 무엇을 옮겨야 했나?"
slug: supabase-period-average-trap
lang: ko
date: 2027-01-02
category: architecture
summary: "2027년 1월 2일 04시 3분, Free 조직 changgigo의 Storage Size는 2.542/1GB(254%)였고 새 업로드는 없었다. 12월 27일 01시 10분부터 4분 16초 동안 올라간 3,351개 5,126.9MiB가 그대로 남아 있고, 대시보드 숫자 1.40→1.68→2.31→2.54GB는 주기 12-21~1-21의 시간가중 평균이 실저장량으로 수렴해 오른 것이었다. 지금 전량을 지워도 1월 3일 평균은 약 2.4GB라 402 제한을 피할 수 없었다. 04시 26분~04시 33분에 활성 프로젝트 2개를 changgi Pro로 옮겨 changgigo의 활성 프로젝트를 0개로 만들었고, 라이브 9개 응답이 200을 돌려줬으며 예상 월 청구는 $49.09에서 $68.70이 됐다."
dek: "대시보드의 숫자는 저장량이 아니라 주기 평균이었다. 파일을 지워서는 못 막는 제한이었기에 유예 종료 전에 프로젝트 두 개를 다른 조직으로 옮겼다."
tags: ["Supabase", "Storage", "Billing", "Quota", "Operations"]
og: /blog/og/supabase-average-ko.png
pair: /blog/en/posts/supabase-period-average-trap.html
brief:
  question: "대시보드가 매일 오르는데 새로 올린 파일이 없다면, 1월 3일 402 제한을 무엇으로 막아야 하나?"
  answer: "주기 평균이라 파일을 다 지워도 1월 3일 평균은 약 2.4GB로 남는다. 1월 2일 04시 26분~04시 33분에 활성 프로젝트 2개를 changgi Pro로 옮겨 제한 대상 자체를 없앴고, 라이브 9개가 200을 돌려줬으며 예상 월 청구는 $49.09에서 $68.70이 됐다."
  audience:
    - "Supabase 무료 쿼터 경고를 받고 대시보드 숫자를 해석해야 하는 개발자"
    - "유예 종료 전에 삭제·이전·업그레이드 중 하나를 골라야 하는 운영자"
    - "조직 이전(Transfer)으로 다운타임 없이 요금을 정리하려는 사람"
  layers:
    - "1층 — 2.54GB는 새 업로드가 아니다"
    - "2층 — 삭제로는 못 피하는 1월 3일 402"
    - "3층 — 04시 26분 이전과 04시 56분 재확인"
---

1월 2일 04시 3분, Supabase Free 조직 `changgigo`의 Usage Summary 첫 줄은 `Storage Size 2.542 / 1 GB (254%)`였다. 새로 올린 파일은 없었다. 마지막 업로드는 12월 27일 01시 10분에 시작해 4분 16초 만에 끝난 1,117곡 배치 하나다. 그런데 숫자는 12월 29일 1.40, 12월 30일 1.68, 1월 1일 2.31을 지나 1월 2일 2.54까지 매일 올랐다.

같은 화면 위쪽 배너는 이랬다. `Your grace period has started. Your organization went over its quota (Storage Size Exceeded). You can continue with your projects until your grace period ends on 03 Jan, 2027. After that, the Fair Use Policy will apply. If restrictions are applied, requests to your projects will return a 402 status code.` 12월 30일 화면에 적혀 있던 유예 종료일은 1월 28일이었는데, 오늘은 1월 3일로 바뀌어 있었다. 바뀐 이유는 화면에 적혀 있지 않다.

이 글은 새 업로드가 없는데도 숫자가 오른 이유, 파일을 다 지워도 그 숫자가 내려가지 않는 이유, 그리고 유예 종료 전에 실제로 옮긴 것과 옮긴 뒤 라이브에서 확인한 값을 적는다.

## 대시보드가 센 2.542GB는 기간 평균이었다

04시 4분 대시보드 Usage Summary의 나머지 항목은 한도 안이었다. 청구 주기는 `21 Dec 2026 - 21 Jan 2027`이다.

| 항목 | 사용 / 한도 | 비율 | 화면 문구 |
| --- | --- | --- | --- |
| Storage Size | 2.542 / 1 GB | 254% | Average in period 2.54 GB · Overage in period 1.54 GB |
| Database Size | 0.516 / 0.5 GB | 103% | 프로젝트별 초과 표시 |
| Egress | 0.246 / 5 GB | 5% | |
| Cached Egress | 0.159 / 5 GB | 3% | |
| Log Ingestion | 0.033 / 1 GB | 3% | |
| Monthly Active Users | 1 / 50,000 | <1% | |

Storage Size 칸을 열면 설명이 세 줄 나온다. `Sum of all objects in your storage buckets`, `Average in period 2.54 GB`, `Overage in period 1.54 GB`. 맨 아래에 `Billing is prorated down to the hour and will be displayed GB-Hrs`도 적혀 있다. 지금의 1GB 한도와 비교하는 값이 시간가중 평균이라는 뜻이다.

Database Size 0.516GB의 대부분은 `open-go-kr-archive` 한 곳이다. 대시보드에 찍힌 프로젝트별 DB 크기는 `open-go-kr-archive` 491.98 MB, `shipfast-ai` 45.15 MB다. 조직에는 프로젝트가 9개 있었고 활성은 두 개(`open-go-kr-archive`, `shipfast-ai`)뿐이었다. 나머지 일곱(`archives-restore-kr`, `edu-collab`, `iarna`, `mylingo`, `power_mylingo`, `vehicle-driving-log`, `villa-inventory`)은 모두 Paused로 리소스를 쓰지 않았다.

<figure>
<img src="/blog/assets/2027-01-02/supabase-usage-0102.png" alt="화면 캡처: Supabase changgigo 무료 조직의 Usage Summary 2027-01-02 04:04 KST. 청구 주기 21 Dec 2026 - 21 Jan 2027. Storage Size 2.542 / 1 GB (254%), Database Size 0.516 / 0.5 GB (103%), Egress 0.246 / 5 GB (5%), Cached Egress 0.159 / 5 GB (3%), Log Ingestion 0.033 / 1 GB (3%), Monthly Active Users 1 / 50,000 MAU. 상단 주황 배너에 유예 기간이 시작됐고 03 Jan, 2027에 끝나며 그 뒤에는 402 상태 코드가 돌아온다고 적혀 있다." width="960" height="472" loading="lazy" decoding="async">
<figcaption>그림 1. 2027년 1월 2일 04시 4분 KST 사용량 요약. 저장소 254%, 데이터베이스 103%가 빨간 원으로 표시되고 배너에 유예 종료일 1월 3일이 적혀 있다.</figcaption>
</figure>

## 새 업로드는 없었다, 12월 27일 새벽 4분 16초의 배치 3,351개

`shipfast-ai` SQL Editor에서 `storage.objects`를 버킷별로 세었다. 결과는 세 줄이었고 세 버킷이 모두 1,117개씩이다. 합계 3,351개, 5,126.9MiB(십진 5,375.9MB, 5.376GB)다.

| 버킷 | 파일 | MiB | 십진 MB | 첫 생성 ~ 마지막 생성 (UTC) |
| --- | ---: | ---: | ---: | --- |
| musicfast-audio (private) | 1,117 | 4,691.6 | 4,919.5 | 16:10:43 ~ 16:14:56 |
| musicfast-previews (public) | 1,117 | 358.3 | 375.7 | 16:10:42 ~ 16:14:55 |
| musicfast-covers (public) | 1,117 | 77.0 | 80.7 | 16:10:40 ~ 16:14:55 |
| 합계 | 3,351 | 5,126.9 | 5,375.9 | 16:10:40 ~ 16:14:56 |

모든 객체의 `created_at`이 2026년 12월 26일 16시 10분 40초에서 16시 14분 56초 UTC 사이에 몰려 있다. 한국시간으로 12월 27일 01시 10분 40초부터 01시 14분 56초까지, 4분 16초짜리 한 배치다. 다른 시간대에 만들어진 객체는 없었다.

MIME별로는 `audio/mpeg` 2,234개 5,049.9MiB(audio와 previews), `image/jpeg` 1,117개 77.0MiB(covers)다. 파일 크기는 audio가 평균 4.2MiB·최대 6.1MiB, previews가 평균 0.32MiB·최대 0.4MiB, covers가 최대 0.2MiB다.

`music_tracks` 1,117행 전부가 `audio_storage_path`를 갖고 있었고 가장 작은 경로는 `audio/0001-saebyeok-du-siui-piano.mp3`로 버킷 안 객체 이름과 같았다. 빠진 트랙도, 참조되지 않는 고아 객체도 사실상 없다. 12월 27일 업로드 기록(`deliverables/musicfast/BULK_1117_20261227.md`)의 audio 4,919.5MB, previews 375.7MB, covers 80.7MB와 오늘 SQL 값이 소수점까지 같다. 추가 업로드도 자동 증식도 없었고, 그날 올린 1,117곡이 그대로 남아 있다.

<figure>
<img src="/blog/assets/2027-01-02/supabase-storage-chart-0102.png" alt="화면 캡처: Supabase Usage의 Storage Size 영역. Included in Free Plan 1 GB, Average in period 2.54 GB, Overage in period 1.54 GB. Average Storage Size per day 막대 차트는 26 Dec 약 3.1GB, 27 Dec 약 3.1GB, 28 Dec 이후 5GB 선에서 평탄하다. 위쪽에는 open-go-kr-archive 491.98 MB와 shipfast-ai 45.15 MB의 Database Size가 보인다." width="960" height="472" loading="lazy" decoding="async">
<figcaption>그림 2. 같은 화면의 Storage Size 영역. 일별 평균 막대는 12월 28일 이후 5GB 선에서 평탄하고, 기간 평균만 2.54GB로 적혀 있다.</figcaption>
</figure>

## 1.40 → 1.68 → 2.31 → 2.54, 움직인 것은 저장량이 아니라 분모였다

일별 막대 높이를 그 SVG 좌표로 읽었다. 12월 26일과 27일은 약 3.1GB, 28일부터 1월 1일까지는 약 4.8~5.0GB로 평탄하다. 막대는 저장량이 그대로인데 오른 숫자는 기간 평균 하나뿐이다.

계산으로 확인했다. 주기 시작인 12월 21일부터 12월 27일 01시 10분까지는 저장량이 0이었다. 그 뒤 6.13일 동안 5.13GiB가 쌓여 있다. 누적은 6.13 × 5.13 = 31.4GiB·일이고, 1월 2일 04시까지 경과 11.8일로 나누면 2.66GiB다. 단순 모델의 근사값이지만 대시보드 2.54GB와 추세가 맞는다. 12월 29일 1.40, 12월 30일 1.68, 1월 1일 2.31, 1월 2일 2.54가 모두 이 곡선 위에 있다.

저장량이 그대로여도 분모인 경과 시간이 커지므로 평균은 내려가지 않고 실저장량 쪽으로 올라간다. 아무것도 하지 않으면 주기 끝인 1월 21일에는 5.13GiB × 25일 ÷ 31일 ≈ 4.14GB가 된다.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="도해: 저장량과 기간 평균의 궤적. 주기 2026-12-21부터 2027-01-21까지 31일 동안 실제 저장량은 12월 27일 01시 10분에 5.13GiB로 올라가 그대로 평탄하다. 무료 한도 1GB 선은 아래에 있다. 기간 평균 곡선은 12월 27일에 0에서 출발해 12월 29일 1.40, 12월 30일 1.68, 1월 1일 2.31, 1월 2일 2.54GB까지 오르고, 손대지 않으면 1월 21일 약 4.14GB로 끝난다. 1월 2일에 전량을 삭제한 경우에도 1월 3일 평균은 약 2.4GB로 1GB 위에 남는다. 세로 축은 0에서 6GB까지 1GB 간격이다.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">저장량 5.13GiB는 12월 27일 이후 그대로다 — 오른 것은 기간 평균이다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">주기 2026-12-21 ~ 2027-01-21 (31일) · 대시보드 Average in period(시간가중 평균) · 세로축 GB</text>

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
  <text x="224.8" y="336" font-size="10" fill="#475569" text-anchor="middle">12-27 01:10</text>
  <text x="405.5" y="336" font-size="10" fill="#b91c1c" text-anchor="middle">01-03 유예 종료</text>
  <text x="70" y="336" font-size="10" fill="#475569" text-anchor="middle">12-21</text>
  <text x="870" y="336" font-size="10" fill="#475569" text-anchor="middle">01-21</text>

  <line x1="70" y1="275" x2="870" y2="275" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="864" y="269" font-size="10.5" font-weight="700" fill="#b91c1c" text-anchor="end">무료 한도 1GB</text>

  <polyline points="70,320 224.8,320 224.8,89.2 870,89.2" fill="none" stroke="#64748b" stroke-width="2.4"/>
  <text x="600" y="82" font-size="11.5" font-weight="700" fill="#334155">실제 저장 5.13GiB (5.376GB) · 객체 3,351개</text>

  <polyline points="224.8,320.0 250.6,287.0 276.5,257.0 302.3,244.4 328.1,227.7 353.9,216.1 379.7,205.7" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>
  <polyline points="379.7,205.7 405.5,201.9 457.1,181.5 508.7,170.6 560.3,162.1 611.9,155.1 663.5,149.4 715.2,144.6 766.8,140.4 818.4,136.9 870,133.8" fill="none" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="5 4"/>
  <circle cx="379.7" cy="205.7" r="4.5" fill="#1d4ed8"/>
  <text x="388" y="199" font-size="11" font-weight="700" fill="#1d4ed8">01-02 04:04 → 2.54GB</text>
  <text x="746" y="125" font-size="10.5" fill="#1d4ed8">손대지 않으면 01-21 ≈ 4.14GB</text>

  <polyline points="379.7,205.7 405.5,212.9 560.3,244.6 715.2,268.1 870,274.4" fill="none" stroke="#047857" stroke-width="1.8" stroke-dasharray="2 4"/>
  <circle cx="405.5" cy="212.9" r="3.6" fill="#047857"/>
  <text x="418" y="226" font-size="10.5" font-weight="700" fill="#047857">01-02 전량 삭제 시 01-03 ≈ 2.4GB → 여전히 402</text>

  <text x="24" y="362" font-size="10.5" fill="#475569">측정점 4개: 12-29 1.40 · 12-30 1.68 · 01-01 2.31 · 01-02 2.54GB. 곡선은 5.13GiB × 경과일 ÷ 주기일의 단순 모델이며, 12-29와 12-30 점은 측정값을 그렸다.</text>
  <text x="24" y="380" font-size="10" fill="#64748b">출처: Supabase Usage Summary 2027-01-02 04:04 KST · Average Storage Size per day 막대(12-28 이후 ≈5GB) · Diagnostic DIAGNOSIS.md §3·§4</text>
</svg>
<figcaption>그림 3. 실제 저장량은 12월 27일부터 5.13GiB로 평탄하다. 기간 평균은 실저장량 쪽으로 오르고, 주기 끝에는 약 4.14GB가 된다. 1월 2일에 전량을 지워도 1월 3일 평균은 약 2.4GB로 한도 위다.</figcaption>
</figure>

## 파일을 다 지워도 1월 3일 평균은 2.4GB로 남았다

Supabase Billing FAQ와 요금 페이지로 계산을 다시 했다. 제재 수단은 프로젝트 Pause, DB 읽기 전용, 신규 프로젝트 생성·이전 금지, API 요청에 402를 돌려주는 것이다. FAQ는 제한이 보통 조직의 모든 프로젝트에 적용된다고 적고 있다. Storage 초과로 제한되면 목록 조회와 삭제는 계속 되지만 다운로드·업로드와 다른 서비스는 402가 된다. 해제 시점은 Pro 업그레이드 즉시, 또는 다음 주기 리셋인 1월 21일이고 지원팀은 유예 연장이나 예외를 두지 않는다.

FAQ에는 한 줄이 더 있다. `Pausing or deleting a project stops new usage from accumulating, but does not remove usage that already occurred during the current billing cycle.` 프로젝트를 Pause하거나 지워도 이번 주기에 이미 쌓인 평균은 남는다는 뜻이다.

1월 3일 시점(주기 13.2일 경과)의 평균을 시나리오별로 계산했다.

| 1월 3일 시점 시나리오 | 기간 평균 | 판정 |
| --- | ---: | --- |
| 아무것도 안 함 | ≈ 2.8GB | 제한 |
| 지금 스토리지 전량(5.13GiB) 삭제 | ≈ 2.4GB | 여전히 초과 → 제한 |
| 오디오만 삭제(0.425GiB 잔류) | ≈ 2.6GB | 제한 |

전량을 지워도 1월 3일 평균이 1GB 아래로 내려가는 시점은 1월 20일경이다. DB도 따로 초과 상태다. 스토리지만 정리해도 0.516/0.5GB가 남아 다음 주기에 다시 걸린다.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="도해: 네 가지 선택지와 04시 26분의 결정. A안은 활성 프로젝트 2개를 changgi Pro로 이전하는 것으로 월 증액 약 20달러, 중단 없음, 예상 청구 68.70달러이며 채택됐다. B안은 Cloudflare R2로 옮기고 Supabase Storage를 삭제하는 것으로 비용 0달러지만 1월 3일부터 21일까지 약 3주 402와 DB 초과가 남는다. C안은 changgigo 자체를 Pro로 올리는 것으로 월 약 38.5달러다. D안은 백업 후 전량 삭제로 비용 0달러지만 1월 3일 제한은 그대로다. 아래 시간선은 04시 3분 진단 시작, 04시 22분 진단 끝, 04시 26분 A안 승인, 04시 33분 이전 성공, 04시 56분 라이브 재확인이다.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">1월 3일 402를 막는 길은 넷이었고, 04시 26분에 A안을 골랐다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2027-01-02 04:03~04:22 진단(읽기 전용) · 승인 04:26 · 실행 04:26~04:33 KST</text>

  <rect x="24" y="68" width="204" height="168" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
  <text x="38" y="90" font-size="12.5" font-weight="700" fill="#047857">A · changgi Pro로 이전 (채택)</text>
  <text x="38" y="110" font-size="10.5" fill="#334155">활성 2개 그대로 옮김</text>
  <text x="38" y="128" font-size="10.5" fill="#334155">증액 +$10 × 2 = +$20/월</text>
  <text x="38" y="146" font-size="10.5" fill="#334155">예상 $49.09 → $68.70/월</text>
  <text x="38" y="164" font-size="10.5" fill="#334155">중단 0 · 삭제 0 · 코드 변경 0</text>
  <text x="38" y="186" font-size="10.5" font-weight="700" fill="#047857">04:26~04:33 성공</text>
  <text x="38" y="204" font-size="10" fill="#64748b">changgigo 활성 0개 → 402 대상 없음</text>
  <text x="38" y="222" font-size="10" fill="#64748b">Storage 100GB · DB 8GB/프로젝트</text>

  <rect x="236" y="68" width="204" height="168" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="250" y="90" font-size="12.5" font-weight="700" fill="#0f172a">B · R2 이전 + Storage 삭제</text>
  <text x="250" y="110" font-size="10.5" fill="#334155">비용 $0 · 4.58GiB 절감</text>
  <text x="250" y="128" font-size="10.5" fill="#b45309">01-03~01-21 약 3주 402</text>
  <text x="250" y="146" font-size="10.5" fill="#334155">R2 활성화 미완(결제 오류)</text>
  <text x="250" y="164" font-size="10.5" fill="#334155">DB 0.516/0.5GB는 별도</text>
  <text x="250" y="186" font-size="10" fill="#64748b">두 프로젝트 402 중단을</text>
  <text x="250" y="202" font-size="10" fill="#64748b">감수할 때만 고를 수 있었다</text>

  <rect x="448" y="68" width="204" height="168" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="462" y="90" font-size="12.5" font-weight="700" fill="#0f172a">C · changgigo를 Pro로</text>
  <text x="462" y="110" font-size="10.5" fill="#334155">즉시 해제 · 이전 불필요</text>
  <text x="462" y="128" font-size="10.5" fill="#334155">약 $35 + 세금 ≈ $38.5/월</text>
  <text x="462" y="146" font-size="10.5" fill="#334155">open-go Pause 시 ≈ $27.5/월</text>
  <text x="462" y="164" font-size="10.5" fill="#b45309">Pro 기본료 이중 부담</text>
  <text x="462" y="186" font-size="10" fill="#64748b">changgi Pro $49 + 새 Pro</text>
  <text x="462" y="202" font-size="10" fill="#64748b">합계 약 $87/월</text>

  <rect x="660" y="68" width="216" height="168" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="674" y="90" font-size="12.5" font-weight="700" fill="#0f172a">D · 백업 후 전량 삭제</text>
  <text x="674" y="110" font-size="10.5" fill="#334155">비용 $0 · 실저장 0</text>
  <text x="674" y="128" font-size="10.5" fill="#b45309">01-03 제한 그대로</text>
  <text x="674" y="146" font-size="10.5" fill="#334155">MusicFast 오디오 중단</text>
  <text x="674" y="164" font-size="10.5" fill="#334155">로컬 원본에서 재업로드</text>

  <line x1="40" y1="330" x2="860" y2="330" stroke="#94a3b8" stroke-width="2"/>
  <circle cx="80" cy="330" r="6" fill="#64748b"/>
  <text x="80" y="314" font-size="10" fill="#475569" text-anchor="middle">04:03</text>
  <text x="80" y="352" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">진단 시작</text>
  <text x="80" y="368" font-size="10" fill="#475569" text-anchor="middle">읽기 전용 · 변경 0</text>

  <circle cx="255" cy="330" r="6" fill="#64748b"/>
  <text x="255" y="314" font-size="10" fill="#475569" text-anchor="middle">04:22</text>
  <text x="255" y="352" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">진단 끝</text>
  <text x="255" y="368" font-size="10" fill="#475569" text-anchor="middle">3,351개 · 5,126.9MiB</text>

  <circle cx="430" cy="330" r="6" fill="#1d4ed8"/>
  <text x="430" y="314" font-size="10" fill="#475569" text-anchor="middle">04:26</text>
  <text x="430" y="352" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">A안 승인</text>
  <text x="430" y="368" font-size="10" fill="#475569" text-anchor="middle">사용자 선택 카드</text>

  <circle cx="605" cy="330" r="6" fill="#047857"/>
  <text x="605" y="314" font-size="10" fill="#475569" text-anchor="middle">04:33</text>
  <text x="605" y="352" font-size="10.5" font-weight="700" fill="#047857" text-anchor="middle">이전 2건 성공</text>
  <text x="605" y="368" font-size="10" fill="#475569" text-anchor="middle">changgigo 활성 0개</text>

  <circle cx="790" cy="330" r="6" fill="#047857"/>
  <text x="790" y="314" font-size="10" fill="#475569" text-anchor="middle">04:56</text>
  <text x="790" y="352" font-size="10.5" font-weight="700" fill="#047857" text-anchor="middle">라이브 재확인</text>
  <text x="790" y="368" font-size="10" fill="#475569" text-anchor="middle">3개 서비스 200</text>

  <text x="24" y="404" font-size="10" fill="#64748b">출처: DIAGNOSIS.md §5·§6 · transfer/REPORT.md · Billing 페이지 2027-01-02 04:32 KST · 달러는 부가세 별도/포함 구분 표기</text>
</svg>
<figcaption>그림 4. 선택지 A~D와 04시 3분부터 04시 56분까지의 시간선. 유예 종료 전에 실행할 수 있고 중단이 없는 길은 A안 하나였다.</figcaption>
</figure>

## 04시 26분에 A안을 골라 7분 만에 두 프로젝트를 옮겼다

진단은 04시 3분부터 04시 22분까지였다. 읽기 전용이었고 삭제·Pause·업그레이드·키 변경은 하나도 하지 않았다. 04시 26분에 A안(`활성 2개를 changgi Pro로 이전`)이 승인됐고 실행은 04시 26분부터 04시 33분까지 7분이 걸렸다.

대시보드의 Transfer project 대화상자에서 대상 조직으로 `changgi`를 골랐다. 화면에는 두 가지 안내가 붙었다. `The costs for the target organization will increase by $10/month, as it already has active projects.`와 유료 조직으로 옮기면 Micro로 무료 업그레이드할 수 있다는 문장이다. 전자는 프로젝트마다 $10씩이라 두 건 합계가 +$20/월이고, 후자의 업그레이드 버튼은 누르지 않아 두 프로젝트 모두 NANO로 남았다. 성공 토스트는 `Successfully transferred project shipfast-ai.`와 `Successfully transferred project open-go-kr-archive.`였다. 카드 입력·2FA·CAPTCHA·즉시 결제는 없었다.

<figure>
<img src="/blog/assets/2027-01-02/supabase-transfer-dialog-0102.png" alt="화면 캡처: Supabase의 Transfer project shipfast-ai 대화상자. Select Target Organization에 changgi가 선택돼 있고, 노란 안내 상자에 The costs for the target organization will increase by $10/month, as it already has active projects라고 적혀 있다. 유료 조직으로 옮기면 Micro 컴퓨트로 무료 업그레이드할 수 있다는 안내도 함께 있다. 아래에 Cancel과 Transfer Project 버튼이 있다." width="960" height="472" loading="lazy" decoding="async">
<figcaption>그림 5. 04시 27분쯤 shipfast-ai의 Transfer project 대화상자. 대상 조직 `changgi`, 증액 안내는 월 $10이다.</figcaption>
</figure>

결과는 두 조직의 목록에서 확인했다. `changgigo`는 프로젝트가 9개에서 7개로 줄었고 남은 일곱이 모두 PAUSED다. 사이드바는 `Database size 0 / 500 MB`와 `File storage 2.54 / 1 GB`를 보여 준다. 파일 스토리지 숫자는 기간 평균 지표라 주기 리셋(1월 21일)까지 서서히 줄어든다. 상단 배너는 남아 있지만 제한이 적용될 활성 프로젝트가 0개다. Paused 일곱은 건드리지 않았다.

`changgi` Pro는 프로젝트가 3개에서 5개가 됐고 전부 ACTIVE다. 새로 들어온 `open-go-kr-archive`와 `shipfast-ai`는 Project Overview에 `Status: Healthy`, `Last backup 2 hours ago`가 찍혔다. 리전은 둘 다 ap-northeast-2이고 compute는 NANO다. 기존 세 개는 `records-ai-workspace`(MICRO), `semi-dashboard`(MICRO), `stock-valuation-platform`(NANO)다.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="도해: 이전 전후 조직 구조. 이전 전 changgigo Free에는 활성 프로젝트 shipfast-ai와 open-go-kr-archive 2개와 Paused 7개가 있고, Storage 기간 평균 2.54GB/1GB, Database 0.516/0.5GB, 유예 종료 1월 3일이다. 04시 26분부터 04시 33분까지 Transfer 2건으로 두 프로젝트가 changgi Pro로 옮겨진다. 이전 후 changgi Pro는 5개 전부 ACTIVE이고 open-go-kr-archive, shipfast-ai가 NANO로 추가된다. changgigo에는 Paused 7개만 남고 활성 0개, Database 0/500MB라 402가 걸릴 대상이 없다.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">이전 한 번으로 402가 걸릴 활성 프로젝트를 0개로 만들었다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2027-01-02 04:26~04:33 KST · Transfer project 2회 · 삭제 0건 · 코드 변경 0건</text>

  <rect x="24" y="70" width="270" height="250" rx="10" fill="#fff7ed" stroke="#b45309" stroke-width="1.4"/>
  <text x="40" y="94" font-size="12.5" font-weight="700" fill="#b45309">이전 전 · changgigo (Free)</text>
  <text x="40" y="116" font-size="10.5" fill="#334155">활성 2 · Paused 7</text>
  <rect x="40" y="128" width="238" height="36" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="52" y="142" font-size="10.5" font-weight="700" fill="#0f172a">shipfast-ai · oxmahiukcsptjjrufuaz</text>
  <text x="52" y="157" font-size="10" fill="#475569">NANO · Storage 5.13GiB · DB 45.15MB</text>
  <rect x="40" y="170" width="238" height="36" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="52" y="184" font-size="10.5" font-weight="700" fill="#0f172a">open-go-kr-archive · tnsqkpuvdiinzljnfubu</text>
  <text x="52" y="199" font-size="10" fill="#475569">NANO · DB 491.98MB · Storage 0</text>
  <text x="40" y="226" font-size="10.5" fill="#b45309">Storage 2.54 / 1 GB (254%, 기간 평균)</text>
  <text x="40" y="244" font-size="10.5" fill="#b45309">Database 0.516 / 0.5 GB (103%)</text>
  <text x="40" y="262" font-size="10.5" fill="#b91c1c">유예 종료 01-03 → 이후 402</text>
  <text x="40" y="284" font-size="10" fill="#64748b">Paused 7: archives-restore-kr · edu-collab · iarna</text>
  <text x="40" y="299" font-size="10" fill="#64748b">mylingo · power_mylingo · vehicle-driving-log</text>
  <text x="40" y="314" font-size="10" fill="#64748b">villa-inventory</text>

  <line x1="300" y1="190" x2="346" y2="190" stroke="#334155" stroke-width="1.8"/>
  <polygon points="346,182 358,190 346,198" fill="#334155"/>
  <text x="329" y="170" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">Transfer ×2</text>
  <text x="329" y="216" font-size="10" fill="#334155" text-anchor="middle">+$10/월 × 2</text>
  <text x="329" y="231" font-size="10" fill="#334155" text-anchor="middle">04:26~04:33</text>

  <rect x="366" y="70" width="300" height="250" rx="10" fill="#ecfdf5" stroke="#047857" stroke-width="1.4"/>
  <text x="382" y="94" font-size="12.5" font-weight="700" fill="#047857">이전 후 · changgi (Pro)</text>
  <text x="382" y="116" font-size="10.5" fill="#334155">ACTIVE 5 · NANO 2 신규 + 기존 3</text>
  <rect x="382" y="128" width="268" height="32" rx="6" fill="#ffffff" stroke="#047857"/>
  <text x="394" y="142" font-size="10.5" font-weight="700" fill="#0f172a">open-go-kr-archive · ACTIVE · Healthy · NANO</text>
  <text x="394" y="155" font-size="10" fill="#475569">DB 491.98MB → Pro 8GB/프로젝트 안</text>
  <rect x="382" y="164" width="268" height="32" rx="6" fill="#ffffff" stroke="#047857"/>
  <text x="394" y="178" font-size="10.5" font-weight="700" fill="#0f172a">shipfast-ai · ACTIVE · Healthy · NANO</text>
  <text x="394" y="191" font-size="10" fill="#475569">Storage 5.13GiB → Pro 100GB 안</text>
  <text x="382" y="216" font-size="10.5" fill="#334155">records-ai-workspace · MICRO</text>
  <text x="382" y="233" font-size="10.5" fill="#334155">semi-dashboard · MICRO</text>
  <text x="382" y="250" font-size="10.5" fill="#334155">stock-valuation-platform · NANO</text>
  <text x="382" y="274" font-size="10.5" fill="#047857">Storage 100GB · DB 8GB/프로젝트 · Egress 250GB</text>
  <text x="382" y="292" font-size="10.5" fill="#047857">예상 청구 $49.09 → $68.70/월 (01-29 납부)</text>
  <text x="382" y="310" font-size="10" fill="#64748b">compute Micro 무료 업그레이드는 누르지 않음(둘 다 NANO)</text>

  <rect x="680" y="70" width="196" height="250" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="696" y="94" font-size="12.5" font-weight="700" fill="#0f172a">이전 후 · changgigo</text>
  <text x="696" y="116" font-size="10.5" fill="#334155">Paused 7 · 활성 0</text>
  <text x="696" y="140" font-size="10.5" fill="#047857">Database 0 / 500 MB</text>
  <text x="696" y="160" font-size="10.5" fill="#334155">File storage 2.54 / 1 GB</text>
  <text x="696" y="177" font-size="10" fill="#64748b">기간 평균 · 01-21 리셋까지 감소</text>
  <text x="696" y="202" font-size="10.5" fill="#334155">상단 배너는 남지만</text>
  <text x="696" y="220" font-size="10.5" font-weight="700" fill="#047857">제한 걸릴 활성 프로젝트 0개</text>
  <text x="696" y="246" font-size="10" fill="#64748b">Paused 일곱은 손대지 않음</text>
  <text x="696" y="268" font-size="10" fill="#64748b">삭제·Pause·키 변경 0건</text>

  <text x="24" y="348" font-size="10.5" fill="#475569">두 프로젝트의 ref는 이전 뒤에도 그대로다. Vercel 등 외부 설정을 바꾸지 않고도 세 서비스가 200으로 응답했다(그림 5·본문 §7).</text>
  <text x="24" y="366" font-size="10" fill="#64748b">출처: transfer/REPORT.md §1~§4 · 대시보드 스크린샷 04:26~04:32 KST · 09-after-changgi-list.png · 10-after-changgigo-list.png</text>
  <text x="24" y="386" font-size="10" fill="#64748b">게이트: changgi/garrzzqnlmuxzmnllksm (Pro, ap-northeast-2) · changgigo/micjpdyaoovpornxwddm (Free)</text>
</svg>
<figcaption>그림 6. 04시 26분~04시 33분 이전 전후. 활성 2개가 changgi Pro로 옮겨지고 changgigo에는 Paused 7개만 남아 402가 걸릴 대상이 사라졌다.</figcaption>
</figure>

## 청구 예상액은 $49.09에서 $68.70으로 올랐다

이전 직후 `changgi` Billing 페이지의 Upcoming Invoice는 주기 `December 29 - January 29`, 27일 남음이었다. Spend cap은 켜져 있었다.

| 항목 | 금액 |
| --- | ---: |
| Costs to date — Pro Plan | $25.00 |
| Projected Costs | $37.45 |
| Subtotal | $62.45 |
| Tax (10.01%) | $6.25 |
| Projected Total (due on January 29) | $68.70 |

이전 전 12월 29일 확인한 예상액 $49.09에서 $19.61 올랐다. 대시보드 안내에 `Add-on changes or new projects may take up to an hour to appear`가 있어 시간이 더 지나면 소폭 달라질 수 있다. Usage 페이지(04시 32분)의 값은 Egress 0.755/250GB, Log Ingestion 0.176/20GB, Storage Size 0/100GB(집계 1시간 지연으로 아직 0), Micro Compute Hours 270h($3.63), 프로젝트별 디스크 5개(open-go-kr-archive 2GB, shipfast-ai 2GB 포함)다.

<figure>
<img src="/blog/assets/2027-01-02/supabase-billing-0102.png" alt="화면 캡처: Supabase changgi Pro 조직의 Billing 페이지 2027-01-02 04:32 KST. Upcoming Invoice 기간 December 29 - January 29, 27 days left. Costs to date 25.00달러, Projected Costs 37.45달러, Subtotal 62.45달러, Tax 10.01% 6.25달러, Projected Total (due on January 29) 68.70달러. Spend cap enabled로 표시된다." width="960" height="472" loading="lazy" decoding="async">
<figcaption>그림 7. 이전 직후 `changgi` Pro의 다가오는 인보이스. 예상 총액 $68.70, 납부일은 1월 29일이다.</figcaption>
</figure>

## 무중단이었는지 라이브 9개 응답으로 확인했다

이전 직후 04시 29분부터 04시 32분까지 서비스 3곳의 응답을 확인했다. 이 글을 쓰며 04시 56분에 같은 주소를 다시 쟀다. HTTP 코드와 받은 바이트가 그대로다.

| 대상 | 확인 | 04:29~04:32 KST | 04:56 KST 재확인 |
| --- | --- | --- | --- |
| musicfast.archives.ai.kr 홈 | GET | 200 · 159,547 B | 200 · 159,547 B |
| musicfast-covers 공개 버킷 jpg | GET | 200 · image/jpeg 43,676 B | — |
| musicfast-previews 공개 버킷 mp3 | GET | 200 · audio/mpeg 336,358 B | — |
| `/api/stream/0001-saebyeok-du-siui-piano` | GET | 302 → 서명 URL → 200 · audio/mpeg 4,326,656 B · `x-musicfast-stream: full` | — |
| musicfast `/api/health` | GET | 200 · tracks 1117 · freeTracks 15 · audio supabase-storage-signed-url | 200 · version 0.2.0 · series 15 · polar true · webhook true |
| shipfast.archives.ai.kr 홈 | GET | 200 · 112,571 B | 200 · 112,571 B |
| shipfast `/api/health` | GET | 200 · service shipfast-ai · version 0.1.0 | 200 · 같은 값 |
| open-go-kr-archive.vercel.app/ | GET | 200 · "총 수집 문서 약 491,383" 렌더 | 200 · 83,347 B |
| open-go-kr-archive.vercel.app/stats | GET | 200 · 기관별 분포·공개구분 차트 | 200 · 15,102 B |

이전 직후 화면에는 `shipfast-ai` 최근 24시간 요청 461건·성공률 98.0%·CPU 3%·Disk 16%·RAM 57%·연결 9/60, `open-go-kr-archive` 최근 24시간 요청 72건·성공률 73.6%·Postgres 오류 0건이 찍혀 있었다.

확인 중에 기존 표시 결함 하나를 만났다. `open-go-kr-archive`의 `/documents`와 `/stats` 상단에 `총 0건`이 뜨는데, 이는 `count: exact` 쿼리가 약 49만 행 규모에서 DB 제한 시간 4초를 넘어 null이 되는 것이다. 대시보드 페이지 자체에 그 안내가 적혀 있고 추정치 약 491,383과 최근 목록·차트는 실제 데이터를 읽는다. 이전과 무관한 기존 문제라 코드는 고치지 않았다.

## 남은 것과 확인하지 못한 것

| 항목 | 값 (2027-01-02) |
| --- | --- |
| 진단·실행 | 04:03~04:22 진단 · 04:26 승인 · 04:26~04:33 이전 |
| 대시보드 Storage Size | 2.542 / 1 GB (254%) · Average in period 2.54 GB |
| 실제 저장소 | 3,351개 · 5,126.9MiB · 5.376GB (전부 12-27 01:10~01:14 KST 배치) |
| 이전 후 changgigo | 활성 0 · Paused 7 · DB 0/500MB · File storage 2.54/1GB(기간 평균) |
| 이전 후 changgi Pro | 5개 전부 ACTIVE · 예상 청구 $68.70 (이전 $49.09, +$19.61) |
| 라이브 | 서비스 3곳·엔드포인트 9개 200 (04:56 재확인) |

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

2027년 1월 2일 04시 3분~04시 56분 KST의 대시보드 화면, SQL SELECT, HTTP 응답에서 읽은 값이다. Usage Summary는 Storage Size 2.542/1GB(254%), Database Size 0.516/0.5GB(103%), Egress 0.246/5GB, Cached Egress 0.159/5GB, Log Ingestion 0.033/1GB. SQL 버킷 집계는 musicfast-audio 1,117개 4,691.6MiB, musicfast-previews 1,117개 358.3MiB, musicfast-covers 1,117개 77.0MiB, 합계 3,351개 5,126.9MiB, 생성 시각 16:10:40~16:14:56 UTC. 이전 뒤 changgi Pro 예상 청구는 Pro $25.00 + Projected $37.45 = $62.45, 세금 $6.25, 총 $68.70. 라이브 응답은 musicfast 홈 200 159,547B, 스트림 302→200 4,326,656B, `tracks` 1117, `freeTracks` 15, shipfast 홈 200 112,571B, open-go 홈 200, `/stats` 200. 04시 56분 재확인에서도 같은 코드와 크기가 돌아왔다.

</aside>

남은 사실은 하나다. `changgigo`의 상단 배너는 주기 리셋인 1월 21일까지 남는다. 활성 프로젝트가 0개라 제한이 걸릴 대상이 없다. 요금은 이전 전보다 월 $19.61 늘었다. 이전 뒤 compute를 Micro로 올리는 선택지는 남아 있지만 디스크·비용이 함께 오르므로 누르지 않았다.

확인하지 못한 값도 적는다. 배너의 유예 종료일이 12월 30일 화면에서 1월 28일이었다가 1월 2일 화면에서 1월 3일로 바뀐 이유는 화면에 적혀 있지 않다. 기간 평균의 공식은 화면 문구(`Average in period`, `GB-Hrs`, 시간 단위 비례)로 읽었을 뿐 정확한 산식은 공개돼 있지 않고, 2.66GiB는 단순 모델의 근사다. 일별 막대의 12월 26~27일 값(약 3.1GB)이 실저장 5.13GiB보다 낮게 찍힌 이유도 재현하지 못했다. 이전 후 인보이스 반영액은 최대 1시간 지연 안내가 있어 최종값이 달라질 수 있다. MusicFast 음원의 Google Drive 백업 존재 여부는 이번에 확인하지 않았다. 이전이라 삭제가 필요 없었기 때문이다.

---

**참고 자료**

- 영문판 — Delete Every File and the Average Stays at 2.4 GB. What Actually Stops the 402?: https://changgi.archives.ai.kr/blog/en/posts/supabase-period-average-trap.html
- 이전 글 — Supabase 대시보드가 1.63GB라는데 실제 저장소는 왜 5.38GB였나?: https://changgi.archives.ai.kr/blog/posts/supabase-5gb-quota-audit.html
- Supabase Billing FAQ (Fair Use Policy·제한·해제): https://supabase.com/docs/guides/platform/billing-faq
- Supabase 요금 (Free 1GB storage·500MB DB / Pro $25·100GB storage·8GB DB per project·250GB egress): https://supabase.com/pricing
- Cloudflare R2 요금: https://developers.cloudflare.com/r2/pricing/
