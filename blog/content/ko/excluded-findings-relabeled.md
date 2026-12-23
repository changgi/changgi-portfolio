---
title: "스캔에서 테스트와 데이터를 빼면, 함께 사라진 취약점은 몇 건인가?"
slug: excluded-findings-relabeled
lang: ko
date: 2026-12-23
category: architecture
summary: "12월 17일 NextSAST 전수 스캔에서 파일 정책이 걷어낸 614건을 오늘 다시 채점했다. 정책 당일 31룰 판정표로는 83건이 '볼 만한 것'이었고 69룰 판정표로 다시 세니 130건이었다. 오탐 필터의 비용은 고정된 수가 아니라 판정표의 눈금이었다."
dek: "오탐을 걷어낸 수치만 보고하면 스캐너는 조용히 안전해 보인다. 걷어낸 614건을 다시 채점하자 같은 데이터에서 83건이 130건으로 바뀌었다. 판정표를 버전으로 남기지 않으면 평가는 성과처럼 접힌다."
tags: ["정적분석", "오탐", "미탐", "보안스캔", "평가"]
og: /blog/og/fn-ledger-ko.png
pair: /blog/en/posts/excluded-findings-relabeled.html
brief:
  question: "보안 스캔에서 테스트와 데이터 디렉터리를 빼면 진짜 취약점도 함께 사라지는데, 그 비용은 몇 건이고 어떻게 다시 재나?"
  answer: "정책이 걷어낸 614건의 '볼 만한 것'은 당일 31룰 판정표로 83건, 오늘 69룰 판정표로 다시 세니 130건이었다. 판정표를 버전으로 고정하지 않으면 오탐 정리의 비용도 표류한다."
  audience:
    - "정적 분석·보안 스캔 도구를 직접 운영하는 엔지니어"
    - "오탐·미탐 지표로 품질을 보고하는 보안 담당자"
    - "평가 데이터셋과 판정표를 설계하는 AI 엔지니어"
  layers:
    - "1층 — 22,562 → 2,856건"
    - "2층 — 정책이 걷어낸 614건"
    - "3층 — 판정표 31룰 → 69룰"
---

12월 18일 이 블로그에 「내 저장소 239개에서 22,562건이 잡혔을 때, 나는 코드부터 고치지 않았다」를 썼다. 그 글에는 「정책을 바꾼 날 조용히 함께 빠진 83건」이라는 절이 있다. 12월 17일 코드 스캔에서 테스트와 데이터 덤프를 빼는 파일 정책을 켜자 614건이 사라졌고 그 안에 '볼 만한 것'이 83건 있었다는 기록이다.

오늘 아침 같은 614건을 다시 채점했다. 스캔 결과 파일은 그대로 두고 판정표만 지금 것으로 바꿔 넣었다. 결과는 83건에서 130건으로 늘었다.

스캔 코드도, 결과 JSON도, 정책도 바꾸지 않았다. 달라진 것은 판정표뿐이다. 그날 31룰이던 표가 6차에서 67룰, 오늘은 69룰로 커졌다. 오탐을 걷어낸 스캔의 비용은 재는 자에 따라 움직이는 눈금이었다.

## 여섯 번의 재스캔을 원본 JSON에서 다시 세면

오늘 재집계는 회차별 저장소 결과 JSON 1,673개(7회 × 239개)를 직접 읽어 낸 값이다. 12월 17일에 적어 둔 `BEFORE_AFTER.md`의 표와 한 건도 다르지 않았다.

| 실행 | 발견 수 | CRITICAL | HIGH | MEDIUM | LOW | INFO |
|---|---:|---:|---:|---:|---:|---:|
| 1회차 | 22,562 | 3,564 | 12,369 | 6,621 | 8 | 0 |
| 1차 패치 | 13,753 | 773 | 6,304 | 6,668 | 8 | 0 |
| 2차 패치 | 3,620 | 689 | 2,516 | 407 | 8 | 0 |
| 3차 패치 (정책 켬) | 2,937 | 355 | 1,949 | 164 | 255 | 214 |
| 3차 패치 (정책 끔) | 3,551 | 689 | 2,186 | 193 | 269 | 214 |
| 171룰 전환 | 3,683 | 405 | 2,039 | 620 | 405 | 214 |
| 6차 (after4) | 2,856 | 201 | 1,736 | 312 | 394 | 213 |

이 표에서 눈여겨볼 줄은 3차 패치의 두 줄이다. 같은 날, 같은 룰, 같은 클론인데 파일 정책만 켜고 끄며 두 번 쟀다. 3,551건과 2,937건의 차이 614건이 정책이 걷어낸 몫이다. 이 두 줄을 나란히 남겨 둔 덕에 오늘 같은 재채점이 가능했다.

171룰 전환에서 수가 3,683건으로 늘었다가 6차에서 2,856건이 된 과정은 지난 글에 적었다. 그때의 결론은 오탐이었다. 이 글은 그 뒤에 남은 질문 하나를 다룬다. 걷어낸 614건 중에 진짜로 볼 만한 것은 몇 건이었나.

<figure>
<img src="/blog/assets/2026-12-23/fpfn-ledger-ko-1223.png" alt="터미널 화면: 2026-12-23 오전에 원본 JSON에서 다시 집계한 결과. 1회차 22,562건에서 1차 13,753건, 2차 3,620건, 3차 정책 켬 2,937건, 정책 끔 3,551건, 171룰 3,683건, 6차 2,856건. 6차 판정 분포는 오탐(확정) 42, 오탐(대부분) 1,753, 검토필요 650, 실탐(낮음) 56, 정보성 325, 미분류 30이다. 정책이 걷어낸 614건을 오늘의 판정표로 다시 세면 '볼 만한 것'이 130건이고 12월 17일 당시 31룰 판정표로는 83건이었다." width="820" height="535" loading="lazy" decoding="async">
<figcaption>그림 1. 12월 23일 오전에 원본 JSON 1,673개를 다시 집계한 출력. 7회의 전수 실행과 정책이 걷어낸 614건의 두 판정표가 한 화면에 나온다.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 380" role="img" aria-label="도해: NextSAST 전수 스캔 7회의 발견 수 변화. 1회차 22,562건에서 1차 패치 13,753건, 2차 3,620건, 3차 정책 켬 2,937건으로 줄었고 같은 날 정책을 끈 실행은 3,551건이었다. 171룰 전환에서 3,683건으로 늘었다가 6차에서 2,856건이 됐다. 정책이 걷어낸 614건 중 볼 만한 것은 당일 판정표로 83건, 오늘 판정표로 130건이다.">
  <rect x="0" y="0" width="900" height="380" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">전수 스캔 7회 — 22,562건에서 2,856건까지 (저장소 239개, 원본 JSON 재집계)</text>

  <rect x="26" y="62" width="132" height="122" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="38" y="86" font-size="11" font-weight="700" fill="#334155">1회차</text>
  <text x="38" y="118" font-size="21" font-weight="700" fill="#7f1d1d">22,562</text>
  <text x="38" y="142" font-size="10" fill="#475569">C 3,564</text>
  <text x="38" y="158" font-size="10" fill="#475569">H 12,369</text>

  <text x="163" y="130" font-size="14" fill="#94a3b8">›</text>
  <rect x="179" y="62" width="132" height="122" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="191" y="86" font-size="11" font-weight="700" fill="#334155">1차 패치</text>
  <text x="191" y="118" font-size="21" font-weight="700" fill="#334155">13,753</text>
  <text x="191" y="142" font-size="10" fill="#475569">−39.0%</text>

  <text x="316" y="130" font-size="14" fill="#94a3b8">›</text>
  <rect x="332" y="62" width="132" height="122" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="344" y="86" font-size="11" font-weight="700" fill="#334155">2차 패치</text>
  <text x="344" y="118" font-size="21" font-weight="700" fill="#334155">3,620</text>
  <text x="344" y="142" font-size="10" fill="#475569">문맥 결함 정리</text>

  <text x="469" y="130" font-size="14" fill="#94a3b8">›</text>
  <rect x="485" y="62" width="132" height="122" rx="8" fill="#fff7ed" stroke="#fb923c"/>
  <text x="497" y="86" font-size="11" font-weight="700" fill="#9a3412">3차 패치 · 정책 켬</text>
  <text x="497" y="118" font-size="21" font-weight="700" fill="#9a3412">2,937</text>
  <text x="497" y="142" font-size="10" fill="#9a3412">정책 끔 3,551</text>
  <text x="497" y="158" font-size="10" fill="#9a3412">차이 614건</text>

  <text x="622" y="130" font-size="14" fill="#94a3b8">›</text>
  <rect x="638" y="62" width="112" height="122" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="650" y="86" font-size="11" font-weight="700" fill="#334155">171룰 전환</text>
  <text x="650" y="118" font-size="21" font-weight="700" fill="#334155">3,683</text>
  <text x="650" y="142" font-size="10" fill="#475569">+746</text>

  <text x="754" y="130" font-size="14" fill="#94a3b8">›</text>
  <rect x="770" y="62" width="104" height="122" rx="8" fill="#ecfdf5" stroke="#34d399"/>
  <text x="782" y="86" font-size="11" font-weight="700" fill="#065f46">6차</text>
  <text x="782" y="118" font-size="21" font-weight="700" fill="#065f46">2,856</text>
  <text x="782" y="142" font-size="10" fill="#065f46">C 201</text>
  <text x="782" y="158" font-size="10" fill="#065f46">H 1,736</text>

  <rect x="26" y="210" width="848" height="140" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="44" y="238" font-size="12.5" font-weight="700" fill="#0f172a">정책이 걷어낸 614건 — 같은 데이터, 두 개의 판정표</text>
  <text x="44" y="266" font-size="12" fill="#334155">· 12월 17일 당시 31룰 판정표: 검토필요 52 · 실탐(낮음) 31 →  볼 만한 것 83건 (13.5%)</text>
  <text x="44" y="292" font-size="12" fill="#9a3412">· 오늘 69룰 판정표: 검토필요 82 · 실탐(낮음) 48 →  볼 만한 것 130건 (21.2%)</text>
  <text x="44" y="322" font-size="11" fill="#64748b">줄어든 미분류 244 → 182 · 98개 룰 · 30개 저장소에서 나온 614건</text>
  <text x="44" y="340" font-size="10.5" fill="#64748b">출처: deliverables/security-scans/2026-12-17*/repos/*.json · 재집계 2026-12-23 KST</text>
</svg>
<figcaption>그림 2. 발견 수는 22,562건에서 2,856건으로 줄었다. 주황색 3차 정책 켬 칸의 614건이 오늘 다시 채점한 몫이다.</figcaption>
</figure>

## 판정표 없이는 오탐률도 재현율도 말할 수 없다

스캔 결과 2,856건은 그 자체로 좋은 숫자도 나쁜 숫자도 아니다. 2,856건 가운데 몇 건이 진짜 결함인지 말하려면 각 건에 판정이 붙어 있어야 한다. 그래서 `run_org_scan.py`에는 여섯 칸짜리 판정표 `TRIAGE`가 있다.

| 판정 | 뜻 |
|---|---|
| 오탐(확정) | 룰이 의도와 다르게 동작한 사례가 확인됨 |
| 오탐(대부분) | 표본을 열어 보니 대다수가 정상 코드 |
| 검토필요 | 문맥에 따라 위험. 사람이 파일과 줄을 봐야 함 |
| 실탐(낮음) | 실제 위험한 자리이고 심각도는 낮음 |
| 정보성 | 보안 위험이 아닌 정보 |
| 미분류 | 아직 판정이 없는 나머지 |

6차 실행 2,856건을 오늘의 69룰 판정표로 나눈 분포는 이렇다.

| 판정 | 6차 (2,856건) | 비율 |
|---|---:|---:|
| 오탐(확정) | 42 | 1.5% |
| 오탐(대부분) | 1,753 | 61.4% |
| 검토필요 | 650 | 22.8% |
| 실탐(낮음) | 56 | 2.0% |
| 정보성 | 325 | 11.4% |
| 미분류 | 30 | 1.1% |

이 표에서 재현율(recall)을 계산할 수 없다는 점을 먼저 적어 둔다. 재현율의 분모는 내 저장소 239개에 실제로 존재하는 모든 취약점인데, 우리는 그 목록을 모른다. 실탐(낮음) 56건은 라벨이 붙은 부분집합 안에서 확인된 실탐의 수다. 스캐너가 놓친 미탐(false negative)은 이 표 바깥에 있다.

오탐률(precision의 반대쪽)도 마찬가지로 분수다. 분자에 오탐(확정) 42건과 오탐(대부분) 1,753건을 넣을 수 있지만, 미분류 30건과 검토필요 650건을 어디에 놓느냐에 따라 값이 달라진다. 그래서 나는 "오탐률 63%" 같은 한 줄 결론을 쓰지 않는다. 대신 판정 분포를 그대로 남기고 미분류 30건(1.1%)이라는 잔여분을 함께 적는다.

판정은 건이 아니라 룰 ID에 붙는다. `TRIAGE`의 69개 항목이 각각 `verdict`, `why`, `evidence`, `fix`를 갖고 같은 룰의 탐지는 모두 같은 판정을 받는다. 6차 2,856건이 69개 룰로 나뉘는 이유다. 채점이 빨라지는 대신 한 룰 안에 성격이 다른 탐지가 섞이면 대표 표본을 열어 본 판정을 그 룰 전체에 붙인다.

오탐(대부분) 1,753건(61.4%)도 같은 성격이다. "대다수의 표본이 정상 코드"라는 뜻이지 1,753건 전부가 오탐이라는 선언은 아니다. 미분류 30건은 23개 룰에 하나둘씩 남아 있다. 이 세부를 지우고 "오탐 63%"로 줄이면 표는 깔끔해지지만, 다음 판정표를 만들 때 무엇을 다시 봐야 하는지 알 수 없게 된다.

## 같은 614건을 다시 채점하자 83건이 130건이 됐다

정책이 걷어낸 614건을 그날의 31룰 판정표로 나눈 값과 오늘 69룰 판정표로 나눈 값을 나란히 놓으면 이렇게 된다.

| 판정 | 12-17 판정표 (31룰) | 오늘 판정표 (69룰) |
|---|---:|---:|
| 오탐(확정) | 51 | 57 |
| 오탐(대부분) | 236 | 245 |
| 검토필요 | 52 | 82 |
| 실탐(낮음) | 31 | 48 |
| 미분류 | 244 | 182 |
| **볼 만한 것** (검토필요 + 실탐) | **83 (13.5%)** | **130 (21.2%)** |

차이가 생긴 이유는 간단하다. 6차에서 판정표를 31룰에서 67룰로 늘렸다. 새로 판정을 받은 룰 중 상당수가 정책이 걷어낸 614건 안에도 걸려 있었다. 미분류가 62건 줄고 검토필요와 실탐(낮음)이 각각 30건과 17건 늘었다. 같은 데이터에 자만 바꿔 댄 결과다.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="도해: 같은 614건을 두 판정표로 나눈 비교. 12월 17일 31룰 판정표로는 검토필요 52와 실탐 31로 볼 만한 것 83건이었고 69룰로 늘어난 오늘 판정표로는 검토필요 82와 실탐 48로 볼 만한 것 130건이다. 미분류는 244건에서 182건으로 줄었다.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">같은 614건, 두 개의 판정표 — 볼 만한 것 83건 → 130건</text>

  <rect x="26" y="58" width="390" height="250" rx="10" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="86" font-size="13" font-weight="700" fill="#334155">12-17 판정표 (31룰)</text>
  <text x="44" y="118" font-size="12" fill="#475569">오탐(확정) 51 · 오탐(대부분) 236</text>
  <text x="44" y="144" font-size="12" fill="#475569">미분류 244</text>
  <text x="44" y="170" font-size="12" fill="#475569">검토필요 52 · 실탐(낮음) 31</text>
  <rect x="44" y="196" width="354" height="20" rx="4" fill="#e2e8f0"/>
  <rect x="44" y="196" width="48" height="20" rx="4" fill="#f59e0b"/>
  <text x="44" y="244" font-size="19" font-weight="700" fill="#9a3412">볼 만한 것 83건 · 13.5%</text>
  <text x="44" y="270" font-size="11" fill="#64748b">노란 막대가 614건 중 볼 만한 몫</text>
  <text x="44" y="292" font-size="11" fill="#64748b">나머지 531건은 오탐·정보성·미분류</text>

  <text x="428" y="190" font-size="16" fill="#64748b">→</text>
  <text x="434" y="214" font-size="10" fill="#64748b">31룰</text>
  <text x="434" y="228" font-size="10" fill="#64748b">→ 69룰</text>

  <rect x="474" y="58" width="400" height="250" rx="10" fill="#fff7ed" stroke="#fb923c"/>
  <text x="492" y="86" font-size="13" font-weight="700" fill="#9a3412">오늘 판정표 (69룰)</text>
  <text x="492" y="118" font-size="12" fill="#475569">오탐(확정) 57 · 오탐(대부분) 245</text>
  <text x="492" y="144" font-size="12" fill="#475569">미분류 182</text>
  <text x="492" y="170" font-size="12" fill="#475569">검토필요 82 · 실탐(낮음) 48</text>
  <rect x="492" y="196" width="364" height="20" rx="4" fill="#e2e8f0"/>
  <rect x="492" y="196" width="77" height="20" rx="4" fill="#ea580c"/>
  <text x="492" y="244" font-size="19" font-weight="700" fill="#9a3412">볼 만한 것 130건 · 21.2%</text>
  <text x="492" y="270" font-size="11" fill="#64748b">늘어난 47건 = 미분류 62건이 판정을 받음</text>
  <text x="492" y="292" font-size="11" fill="#64748b">614건 중 96건은 nextsast 자기 픽스처, 34건은 다른 저장소</text>
</svg>
<figcaption>그림 3. 같은 614건을 두 판정표로 나눈 값. 판정표를 31룰에서 69룰로 늘리자 볼 만한 것이 83건에서 130건으로 늘었다.</figcaption>
</figure>

614건의 출처를 경로로 나누면 테스트 경로 356건, nextsast 저장소의 자기 픽스처(`rules/` 131건, `samples/` 104건) 235건, 데이터 덤프(`docs/data/**`) 23건이다. 저장소로는 nextsast가 396건이고 나머지 29개 저장소가 218건이다. nextsast 몫은 스캐너가 자기 룰 카탈로그와 시험용 취약 예제를 파일 안에 들고 있어서 생긴 것이다.

볼 만한 130건도 nextsast 몫이 96건으로 대부분이다. 다른 29개 저장소에서 나온 34건은 agentic-web 11건, ai-dev-toolkit 7건, records-ai-workspace 3건, global-archive-research-monitor 3건, lecpage-qr-sync 2건 등에 흩어져 있다.

| 룰 | 건수 | 판정 | 근거 |
|---|---:|---|---|
| `KR-GOV-KISA-1-05-CMD-001` | 19 | 실탐(낮음) | `subprocess(shell=True)`가 테스트·게이트 스크립트에 있다 |
| `ULTRA-SESS-001` | 14 | 검토필요 | 쿠키 쓰기 싱크에 Secure·HttpOnly·SameSite 문맥 |
| `ULTRA-FW-002` | 12 | 검토필요 | `Access-Control-Allow-Origin: *` 공개 읽기 설정 |
| `KR-GOV-KISA-5-05-DESER-001` | 12 | 실탐(낮음) | `pickle.load`가 로컬 진단 스크립트에 있다 |
| `KR-GOV-KISA-2-09-RAND-001` | 10 | 검토필요 | `Math.random()` 기반 식별자·예약 코드 |
| `KR-GOV-KISA-2-04-CRYPTO-001` | 9 | 검토필요 | 체크섬·캐시 키 용도의 md5·sha1 |
| `KR-GOV-KISA-1-01-SQL-001` | 7 | 검토필요 | f-string SQL, 값은 바인딩하고 이름은 보간 |

위 표의 7개 룰이 83건이고 나머지 47건은 11개 룰에 하나둘씩 흩어져 있다. 130건 전부가 테스트 코드 안의 문자열이거나 로컬 도구의 자리라는 판단은 변하지 않았다. 그래서 정책은 그대로 둔다. 달라진 것은 보고서에 적을 비용의 숫자다.

## 그럼 무엇을 다시 해야 하나

첫째, 판정표를 바꾼 날에는 정책으로 걷어낸 몫도 같은 판정표로 다시 채점한다. 614건처럼 작은 집합이면 원본 JSON에서 몇 분이면 재집계가 끝난다. 오늘 실행한 스크립트가 그 예다.

둘째, 정책을 켜고 끈 두 실행을 계속 같이 보관한다. 3차의 2,937건과 3,551건처럼 나란히 있어야 정책의 비용을 매번 다시 잴 수 있다. 3,551건만 덮어쓰고 지웠다면 오늘 130건은 영영 나오지 않았을 것이다.

셋째, 평가표 자체를 버전으로 남긴다. 31룰, 67룰, 69룰은 서로 다른 자다. 룰 수만 적어 두어도 "그때의 83건"과 "오늘의 130건"이 같은 데이터에서 나왔다는 사실을 나중에 설명할 수 있다. `TRIAGE`의 항목마다 근거 파일과 줄을 `evidence`로 남긴 것도 같은 이유다.

넷째, 미분류는 반올림하지 않고 그대로 보고한다. 30건(1.1%)은 작아 보이지만 판정표가 0건이 된 적은 없다. 미분류를 빼고 백분율을 적으면 표는 깔끔해지고 결론은 조금 더 자신만만해진다.

## 171룰 전환과 자기탐지 484건은 무엇을 바꿨나

이 글의 두 숫자와 얽힌 회차를 짧게 정리한다. 3차 패치에서 66룰 기준선이 2,937건이었는데, L1 룰셋을 171룰로 켜자 3,683건이 됐다. 새 룰 105종이 726건을 더했고 그중 CRITICAL 50건과 HIGH 94건이었다. 심각도를 HIGH에서 MEDIUM으로 내린 두 룰 399건을 빼면 HIGH 증가분은 90건으로 줄었다.

6차에서는 nextsast 저장소 자신의 탐지 484건(CRITICAL 108건)을 0건으로 만들었다. 원인은 셋이었다. 스캐너의 지식베이스인 패턴·예시 문자열 175건, 실제로 고쳐야 할 코드 265건, 규칙 자체의 결함 44건이다. 두 엔진이 같은 기준으로 주석과 docstring을 건너뛰고 `# nextsast:ignore` 표시를 읽는 `rules/suppression.py`가 이때 생겼다.

6차 전수 스캔에서 nextsast에는 2건이 남아 있었다. 시크릿 스캔 단계가 없는 CI 워크플로 두 자리였다. 12월 18일 브라우저로 그 워크플로를 올려 해소했고 지금 nextsast 자기탐지는 0건이다.

## 오늘 다시 돌린 시험 362건과 룰 141개

오탐을 막는 회귀 시험은 오늘 아침에도 그대로 통과했다. `tests/test_rule_false_positives.py` 337건이 0.52초에, `tests/test_suppression.py` 25건이 15.21초에 통과해 합계 362건이다.

<figure>
<img src="/blog/assets/2026-12-23/fpfn-tests-ko-1223.png" alt="터미널 화면: 2026-12-23 오전 NextSAST 저장소에서 실행한 시험과 수치 측정. test_rule_false_positives.py 337 passed in 0.52s, test_suppression.py 25 passed in 15.21s, measure_facts는 rules_ultra 141(engine 61, extended 28, part3 46, crypto_bs 6), rules_multilang 19, rules_total 160, rules_v5 20, api_http 213, api_ws 2, tests_collected 1529, L1 get_all_rules() 171, TRIAGE 69 rules." width="820" height="240" loading="lazy" decoding="async">
<figcaption>그림 4. 오늘 저장소에서 직접 실행한 시험과 수치 측정 출력. 12월 21일의 시험 362건이 그대로이고 12월 22일 추가된 Boneh–Shoup 암호 오용 룰 6종까지 Ultra 룰이 141개가 됐다.</figcaption>
</figure>

`measure_facts.py`는 오늘 Ultra 룰 141개(엔진 61, 확장 28, part3 46, 그리고 12월 21일 추가된 crypto_bs 6), 멀티언어 19개, 합계 160개, L1 룰셋 171개, 수집 시험 1,529개를 냈다. 룰 ID 기준으로 L1 171개와 Ultra 141개, 멀티언어 19개를 직접 세어 보니 중복 0개, 전체 331개였다. 12월 21일 글의 325개에서 6개가 늘었다.

## 다시 재는 방법

```bash
# 전수 스캔 7회의 원본 JSON을 다시 집계하고 정책이 걷어낸 614건을 현재 판정표로 재채점
python3 work/blog-1223/recompute_fpfn.py --lang ko

# 오늘 확인한 회귀 시험과 룰 수
cd work/nextsast
python3 -m pytest tests/test_rule_false_positives.py tests/test_suppression.py -q
python3 scripts/measure_facts.py --pretty
```

원천 자료는 모두 로컬에 있다. 전수 스캔 결과는 `deliverables/security-scans/2026-12-17*/repos/*.json`, 전후 비교는 `deliverables/security-scans/2026-12-17/BEFORE_AFTER.md`, 판정표는 `deliverables/security-scans/run_org_scan.py`의 `TRIAGE`, 스캔 이력은 `deliverables/security-scans/history/scan_history.jsonl` 2,225줄이다.

---

**참고 자료**

- 지난 글 — 내 저장소 239개에서 22,562건이 잡혔을 때, 나는 코드부터 고치지 않았다: https://changgi.archives.ai.kr/blog/posts/my-scanner-flagged-22562.html
- 영문판 — When a Scan Excludes Tests and Data Dumps, How Many Real Findings Vanish With Them?: https://changgi.archives.ai.kr/blog/en/posts/excluded-findings-relabeled.html
- NextSAST 저장소 — https://github.com/changgi/nextsast
- 전수 스캔 요약 — `deliverables/security-scans/2026-12-17/SUMMARY.md`
- 회차별 전후 비교 — `deliverables/security-scans/2026-12-17/BEFORE_AFTER.md`
