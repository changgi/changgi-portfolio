---
title: "탐지 규칙을 에이전트가 만들 때, 누가 그 규칙을 검증하는가"
slug: agent-detection-rule-gate
lang: ko
date: 2026-12-21
category: agents
summary: "Google Cloud 블로그는 Detection Engineering 에이전트가 탐지 규칙 생성을 자동화해 테스트·배포 수명주기를 30분 미만으로 압축할 수 있다고 적었다. 그 숫자는 Google Cloud가 인용한 고객·IDC 사례다. 우리 NextSAST는 룰 정의 325개, 오탐 회귀 시험 337건, 전체 시험 1,396건, 결함 주입 자기시험 4/4, 문서–코드 동기화 5/5로 규칙 변경을 CI에서 막는다."
dek: "2026년 11월 24일 Google Cloud 블로그는 2026 Gartner Magic Quadrant for SIEM 소식을 전하며 에이전틱 SOC의 탐지 엔지니어링 자동화를 설명했다. 블로그가 인용한 수치와 12월 21일 우리가 직접 돌린 수치를 나눠 적는다."
tags: ["탐지 엔지니어링", "SIEM", "정적 분석", "오탐", "NextSAST"]
og: /blog/og/det-rule-gate-ko.png
pair: /blog/en/posts/agent-detection-rule-gate.html
brief:
  question: "에이전트가 탐지 규칙 초안을 만든다면, 그 규칙이 오탐을 내지 않는지 누가 어떻게 확인하나요?"
  answer: "Google Cloud가 인용한 수치와 우리 실측은 따로 봐야 한다. NextSAST는 룰 정의 325개, 오탐 회귀 337건, 전체 시험 1,396건, 결함 주입 자기시험 4/4, 문서–코드 동기화 5/5로 규칙 변경을 CI에서 막는다."
  audience:
    - "보안 자동화와 탐지 엔지니어링을 설계하는 엔지니어"
    - "정적 분석 도구의 오탐을 통제해 본 개발자"
    - "AI 에이전트 산출물의 검증 절차를 따지는 독자"
  layers:
    - "1층 — Google Cloud가 인용한 수치"
    - "2층 — 룰 325개와 오탐 회귀 시험"
    - "3층 — 게이트 자기시험과 감사 사슬"
---

2026년 11월 24일 Google Cloud 블로그는 Detection Engineering 에이전트가 탐지 규칙 작성을 자동화하고 테스트·배포 수명주기를 30분 미만으로 압축할 수 있다고 적었다. 나는 같은 질문을 우리 정적 분석기 NextSAST에 던져, 규칙 325개가 어떤 시험과 게이트를 통과해야 기준선에 오르는지 12월 21일 직접 쟀다.

Google Cloud 글에서 규칙 생성 자동화는 이미 제품 기능이다. 그렇다면 남는 문제는 규칙을 만드는 속도가 아니라, 그 규칙이 진짜 취약점만 잡고 오탐을 내지 않는다는 사실을 누가 어떤 증거로 보증하는가다.

## 「30분 미만」은 Google Cloud가 인용한 숫자다

Google Cloud 블로그(국문 2026년 11월 24일, 영문 11월 23일)는 Gartner가 2026 Gartner Magic Quadrant for Security Information and Event Management(2026년 11월 8일, Andrew Davies·Mitchell Schneider·Rustam Malik·Eric Ahlm)에서 Google을 Leader로 선정했다고 전했다. 평가된 벤더 15개 가운데 Google이 Completeness of Vision 항목에서 가장 앞섰다는 설명도 같은 글에 있다.

글은 Gemini in Security Operations를 Triage and Investigation, Threat Hunt, Detection Engineering, Third-party Context 네 에이전트로 확장하고 플레이북 안에서 자동 조치를 조율하는 에이전틱 자동화(agentic automation)를 도입했다고 적는다. Detection Engineering 에이전트는 규칙 생성을 자동화하고 요청에 따라 탐지 범위를 시뮬레이션해, 엔드투엔드 테스트·배포 수명주기를 30분 미만으로 압축할 수 있다고 한다. Threat Hunting 에이전트는 하루가 꼬박 걸리던 헌팅을 1시간 미만에 마친다는 설명이다.

숫자는 더 나온다. Genuine Parts Company 글로벌 CISO David Nagel은 오탐을 42% 줄였다고 블로그에 인용됐다. LATAM Airlines CISO André Pires Ferreira Magalhães는 대응 시간이 수 시간에서 수 분으로 줄었다고 말했다. IDC Business Value 보고서 인용값으로는 MTTI 98% 단축, 월간 중대한 보안 사고 50% 감소, 보안 보고서·사고 요약 초안 작성 시간 84% 감소, 3년 ROI 319%, 7개월 회수, 조직당 연평균 540만 달러 이익, 팀 효율성 38.2% 향상이 적혀 있다.

| 항목 | 블로그에 적힌 수치 | 출처 구분 |
|---|---|---|
| Gartner 평가 | 벤더 15개 중 Leader, Completeness of Vision 최상위 | Google Cloud, 2026 Gartner MQ for SIEM(2026-11-08) |
| 오탐 감소 | 42% | Genuine Parts Company CISO 발언(블로그 인용) |
| 탐지 규칙 테스트·배포 수명주기 | 30분 미만 | Google Cloud, Detection Engineering 에이전트 |
| 위협 헌팅 | 하루 → 1시간 미만 | Google Cloud, Threat Hunting 에이전트 |
| MTTI 단축 | 98% | IDC Business Value 보고서(블로그 인용) |
| 월간 중대 사고 | 50% 감소 | IDC Business Value 보고서(블로그 인용) |
| 보고서 초안 작성 시간 | 84% 감소 | IDC Business Value 보고서(블로그 인용) |
| 3년 ROI | 319% · 7개월 회수 · 연 540만 달러 · 팀 효율 38.2% | IDC Business Value 보고서(블로그 인용) |

이 표의 숫자는 전부 Google Cloud가 인용한 고객 발언과 IDC 보고서 기준이다. 우리가 잰 값이 아니고 Gartner 평가는 우리 성과가 아니다. 이 글 뒤에 나오는 NextSAST 수치는 12월 21일 오전에 내가 저장소에서 직접 실행해 확인한 값이다.

## 규칙을 만드는 일과 규칙을 믿는 일은 다른 시험을 받는다

규칙 작성 속도가 빨라지면 병목은 검증으로 옮겨 간다. 자동으로 만들어진 정규식 하나가 흔한 문자열을 잡기 시작하면 경보 수천 건이 한꺼번에 늘어나고 그 소음 속에서 진짜 취약점이 묻힌다. 탐지 규칙이 조용히 틀리는 자리는 세 곳이다. 오탐(FP)이 늘어 경보를 못 믿게 되는 자리, 미탐(FN)이 생겨 원래 잡던 취약점을 놓치는 자리, 그리고 문서와 코드의 수치가 서로 다른 말을 하는 자리다.

NextSAST는 이 세 자리를 서로 다른 층에서 막는다. 룰 정의는 L1 엔진과 Ultra 엔진으로 나뉘고 오탐 회귀 시험은 결함마다 「오탐 0건」과 「탐지 유지」를 한 쌍으로 고정한다. 그 위에 결함을 일부러 넣어 시험이 실제로 빨간불이 되는지 보는 자기시험, 문서 수치를 코드에서 다시 재는 동기화 게이트, 결과를 해시 사슬로 남기는 감사 기록이 얹힌다.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="도해: NextSAST 규칙 검증의 네 관문. 규칙 정의 325개(L1 171, Ultra 154), 오탐·실탐 쌍 회귀 시험 337건, 결함 주입 게이트 자기시험 4/4, 문서–코드 동기화 5/5와 CI. 아래 검은 막대에 전체 pytest 1,396 통과, 2 건너뜀, 수집 1,398, 자기탐지 484건에서 0건을 적었다.">
  <rect x="0" y="0" width="900" height="430" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">규칙을 믿기 위해 거치는 네 관문 — 2026-12-21 NextSAST 실측</text>

  <rect x="26" y="56" width="198" height="248" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="42" y="84" font-size="13" font-weight="700" fill="#0f172a">① 규칙 정의</text>
  <text x="42" y="126" font-size="30" font-weight="700" fill="#0f172a">325</text>
  <text x="42" y="148" font-size="11" fill="#475569">L1 룰셋 171</text>
  <text x="42" y="166" font-size="10.5" fill="#64748b">66 + 20 + 85</text>
  <text x="42" y="188" font-size="11" fill="#475569">Ultra 154</text>
  <text x="42" y="206" font-size="10.5" fill="#64748b">135 + 멀티언어 19</text>
  <text x="42" y="232" font-size="10.5" fill="#64748b">두 엔진 중복 0</text>
  <text x="42" y="264" font-size="10.5" fill="#475569">L1 CRITICAL 52</text>
  <text x="42" y="282" font-size="10.5" fill="#475569">HIGH 90 · MEDIUM 28 · INFO 1</text>

  <rect x="240" y="56" width="198" height="248" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <text x="256" y="84" font-size="13" font-weight="700" fill="#0f172a">② 오탐·실탐 회귀</text>
  <text x="256" y="126" font-size="30" font-weight="700" fill="#b45309">337</text>
  <text x="256" y="148" font-size="11" fill="#475569">tests/test_rule_false_positives.py</text>
  <text x="256" y="170" font-size="10.5" fill="#64748b">51 클래스 · 199 시험 함수</text>
  <text x="256" y="192" font-size="10.5" fill="#64748b">오탐 0 + 탐지 유지 쌍</text>
  <text x="256" y="214" font-size="10.5" fill="#64748b">0.41초</text>
  <text x="256" y="246" font-size="11" fill="#475569">자기탐지 억제 25건</text>
  <text x="256" y="264" font-size="10.5" fill="#64748b">주석·docstring 건너뛰기</text>
  <text x="256" y="282" font-size="10.5" fill="#64748b"># nextsast:ignore</text>

  <rect x="454" y="56" width="198" height="248" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="470" y="84" font-size="13" font-weight="700" fill="#0f172a">③ 게이트 자기시험</text>
  <text x="470" y="126" font-size="30" font-weight="700" fill="#0f172a">4/4</text>
  <text x="470" y="148" font-size="11" fill="#475569">scripts/gate_selftest.py</text>
  <text x="470" y="170" font-size="10.5" fill="#64748b">clean-rules</text>
  <text x="470" y="190" font-size="10.5" fill="#64748b">severity-drift 34곳 치환</text>
  <text x="470" y="210" font-size="10.5" fill="#64748b">missing-rule-module 삭제</text>
  <text x="470" y="230" font-size="10.5" fill="#64748b">bandit-fallback-regression</text>
  <text x="470" y="262" font-size="10.5" fill="#475569">결함을 넣으면 시험이</text>
  <text x="470" y="280" font-size="10.5" fill="#475569">0이 아닌 코드로 멈춘다</text>

  <rect x="668" y="56" width="198" height="248" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="684" y="84" font-size="13" font-weight="700" fill="#0f172a">④ 동기화와 CI</text>
  <text x="684" y="126" font-size="30" font-weight="700" fill="#0f172a">5/5</text>
  <text x="684" y="148" font-size="11" fill="#475569">문서 ↔ 코드 실물 대조</text>
  <text x="684" y="170" font-size="10.5" fill="#64748b">룰 154 · 시험 1,396</text>
  <text x="684" y="190" font-size="10.5" fill="#64748b">수집 1,398 · API 213 · WS 2</text>
  <text x="684" y="222" font-size="11" fill="#475569">e2e 게이트 2/2</text>
  <text x="684" y="242" font-size="10.5" fill="#64748b">live-showcase 200 · cli-scan 0</text>
  <text x="684" y="274" font-size="10.5" fill="#475569">gitleaks · pyflakes 3.2.0</text>
  <text x="684" y="292" font-size="10.5" fill="#64748b">py_compile 전수 검사</text>

  <rect x="26" y="324" width="848" height="82" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="354" font-size="12.5" fill="#c9d5e1">전체 pytest 1,396 passed · 2 skipped (1,398 collected) · 174.37초</text>
  <text x="44" y="378" font-size="11.5" fill="#c9d5e1">자기탐지 484건(CRITICAL 108) → 0건 · 룰 기준선 66 → 171</text>
  <text x="44" y="398" font-size="10.5" fill="#7d8da3">수치는 2026-12-21 KST 오전, 커밋 82e978c · NextSAST 7.1.0에서 직접 실행한 값</text>
</svg>
<figcaption>그림 1. 규칙 정의부터 CI 게이트와 감사 사슬까지, 규칙 하나가 기준선에 오르기 전에 지나는 관문.</figcaption>
</figure>

## 오늘 센 규칙은 325개, 세는 범위마다 이름이 달랐다

저장소에서 룰 모듈을 직접 불러 세니 두 엔진의 룰 정의가 325개였다. L1 룰셋은 `get_all_rules()`가 돌려주는 171개로, 기본 66개에 v5 20개, 확장 85개가 붙는다. 심각도 분포는 CRITICAL 52, HIGH 90, MEDIUM 28, INFO 1이다. Ultra 엔진은 135개(엔진 61, 확장 28, part3 46)에 멀티언어 19개를 더해 154개다. 두 엔진의 룰 ID가 겹치는 것은 0개다.

숫자가 하나가 아니라 둘로 보이는 이유는 `scripts/measure_facts.py`가 Ultra 엔진 쪽만 세는 수다. 이 스크립트 출력은 `rules_ultra 135`, `rules_multilang 19`, `rules_total 154`, `rules_v5 20`, `api_http 213`, `api_ws 2`, `tests_collected 1398`이다. README의 「Ultra Rule 154개」는 이 값을 말하고 171은 L1 룰셋을 부르는 수다. 12월 15일 커밋 메시지가 「룰 171(Ultra 135)」처럼 두 범위를 섞어 적은 적이 있어 문서 동기화 게이트는 「룰 171」을 Ultra 룰 수로 적은 지난 표기로 잡는다. 같은 171도 어느 엔진을 세느냐에 따라 정답이 되거나 오표기가 된다.

<figure>
<img src="../assets/2026-12-21/sast-rules-1221.png" alt="터미널 화면: NextSAST 룰 모듈을 직접 불러 센 결과. L1 룰셋 get_all_rules() 171개(기본 66 + v5 20 + 확장 85), Ultra 135개(엔진 61 + 확장 28 + part3 46), 멀티언어 19개, Ultra와 멀티언어 합계 154개, L1과 Ultra 전체 룰 정의 325개에 중복 0, L1 심각도 CRITICAL 52·HIGH 90·MEDIUM 28·INFO 1. measure_facts 출력은 rules_ultra 135, rules_multilang 19, rules_total 154, rules_v5 20, api_http 213, api_ws 2, tests_collected 1398이다." width="820" height="279" loading="lazy" decoding="async">
<figcaption>그림 2. 12월 21일 오전에 룰 모듈을 불러 센 값과 measure_facts.py의 출력. 171은 L1 룰셋, 154는 Ultra 엔진의 수다.</figcaption>
</figure>

## 171룰로 켜자 8,060건이 나왔고 95%가 규칙 결함이었다

NextSAST의 변경 기록을 보면 이 검증 층이 왜 생겼는지 선명하다. 12월 17일 3차 작업에서 L1 엔진이 룰셋을 171개로 바꿔도 실제로는 66개만 돌던 배선 결함을 고쳤다. 그러자 같은 5개 저장소의 파일럿 결과가 66룰 523건에서 171룰 8,060건으로 뛰었다. 증가분 7,537건을 파일과 줄로 확인하니 95%가 새로 켠 룰의 정규식 결함이었다.

결함의 모양은 단순했다. `console\.error.*req\|res`에서 `\|`가 최상위 교대라 `res`가 들어간 아무 줄이나 걸려 7,152건이 났다. `innerHTML = (?!.*sanitize)`는 XSS-001과 같은 줄을 두 번 셌다. `user`나 `input` 같은 부분 문자열은 `User-Agent` 헤더와 `urllib.request.Request(`까지 잡았다. lockfile 의존성 줄마다 라이선스 충돌을 세는 룰은 `LGPL-3.0`을 `GPL-3.0` 부분 문자열로 잡았고 `server.tool(`은 도구를 등록할 때마다 감사 로그가 없다고 외쳤다. GitHub Actions의 시크릿 스캔 단계가 정상 코드로 있으면 닿지 않던 룰도 날마다 모든 `steps:`에서 걸렸다.

정규식 결함 28종을 고친 뒤 같은 클론에서 다시 재니 171룰이 573건이 됐다. 66룰 523건보다 9.6% 많은 수준이다. 239개 저장소 전수에서는 66룰 2,937건에서 171룰 3,684건으로 25.4% 늘었다. 증가분 747건의 60%가 두 룰이었다. 오류 상세가 응답에 실리는 경우 298건과 CI 워크플로에 시크릿 스캔 단계가 없는 경우 102건이다. 둘 다 탐지는 그대로 두고 심각도를 HIGH에서 MEDIUM으로 내려 171룰을 기준선으로 삼았다.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="도해: 171룰 전환 파일럿과 전수 재측정. 5개 저장소 파일럿은 66룰 523건에서 171룰 8,060건으로 늘었다가 정규식 결함 28종을 고친 뒤 573건이 됐다. 239개 저장소 전수는 66룰 2,937건에서 171룰 3,684건으로 25.4퍼센트 늘었고 증가분의 60퍼센트가 두 룰이었다. 자기탐지는 484건에서 0건이 됐다.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">171룰로 켠 날 — 5개 저장소 파일럿 523 → 8,060 → 573</text>

  <text x="26" y="76" font-size="12" fill="#475569">66룰 · 5개 저장소</text>
  <rect x="170" y="62" width="34" height="20" rx="4" fill="#94a3b8"/>
  <text x="214" y="77" font-size="12" font-weight="700" fill="#334155">523건</text>

  <text x="26" y="118" font-size="12" fill="#475569">171룰로 전환</text>
  <rect x="170" y="104" width="600" height="20" rx="4" fill="#dc2626"/>
  <text x="620" y="119" font-size="12" font-weight="700" fill="#ffffff">8,060건</text>
  <text x="26" y="142" font-size="10.5" fill="#64748b">증가분 7,537건의 95%가 새로 켠 룰의 정규식 결함</text>

  <text x="26" y="184" font-size="12" fill="#475569">결함 28종 수리</text>
  <rect x="170" y="170" width="38" height="20" rx="4" fill="#16a34a"/>
  <text x="218" y="185" font-size="12" font-weight="700" fill="#166534">573건 (66룰 대비 +9.6%)</text>

  <rect x="26" y="212" width="848" height="164" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="238" font-size="13" font-weight="700" fill="#0f172a">239개 저장소 전수 — 66룰 2,937 → 171룰 3,684 (+25.4%)</text>
  <text x="44" y="262" font-size="11.5" fill="#475569">증가분 747건의 60%는 두 룰</text>
  <text x="44" y="284" font-size="11" fill="#475569">KR-GOV-KISA-4-01-ERROR-INFO 298건 · CI-AI-SECRET-SCAN-SKIP 102건</text>
  <text x="44" y="306" font-size="11" fill="#475569">탐지는 유지하고 심각도만 HIGH → MEDIUM · 171룰 기준선</text>
  <text x="44" y="332" font-size="11" fill="#475569">자기탐지 484건(CRITICAL 108 · HIGH 104 · MEDIUM 243 · LOW 28 · INFO 1) → 0건</text>
  <text x="44" y="354" font-size="10.5" fill="#64748b">주석·docstring 건너뛰기 · # nextsast:ignore · 스니펫 카탈로그 JSON 분리</text>

  <text x="26" y="396" font-size="10" fill="#64748b">출처: changgi/nextsast CHANGELOG 2026-12-17 4차·5차·6차 기록(파일럿 5개 저장소 · 전수 239개 저장소)</text>
</svg>
<figcaption>그림 3. 171룰로 기준선을 올리는 과정에서 드러난 규칙 결함과 재측정 값. 룰을 늘린 날보다 룰을 고친 날에 건수가 내려갔다.</figcaption>
</figure>

## 회귀 시험은 「오탐 0건」과 「탐지 유지」를 한 쌍으로 건다

오탐을 고치며 탐지까지 끄면 검사기는 조용해지지만 쓸모도 사라진다. 그래서 NextSAST는 결함 하나를 고칠 때마다 두 문장을 함께 시험에 건다. 정상 코드에서 그 룰이 침묵하는지, 같은 종류의 진짜 취약 코드에서는 여전히 잡히는지다.

오늘 `tests/test_rule_false_positives.py`를 돌리니 337건이 0.41초에 통과했다. 파일에는 시험 클래스 51개와 시험 함수 199개가 있고 각 절은 12월 17일 전수 스캔에서 드러난 결함을 묶는다. 예를 들어 `urlopen(`과 `Open(true)`는 경로 조작 `ULTRA-FILE-002`로 잡히지 않지만 `open(request.args["path"])`는 잡힌다. `streamToken === streamToken`은 타이밍 공격 룰에 걸리지 않고 `password == stored_password`는 걸린다. 화면 상태 변수 `const diagnosis = await diagRes.json();`는 의료정보 평문 전송이 아니지만 `requests.post(..., patient_data)`는 맞다.

자기탐지도 시험으로 고정했다. `tests/test_suppression.py` 25건이 13.26초에 통과했고 주석·모듈 docstring·클래스·함수 docstring을 두 엔진이 같은 기준으로 건너뛰는지, `# nextsast:ignore`와 `# nextsast:ignore-file`이 머리 20줄 안에서만 동작하는지, 저장소 자기탐지가 상한 0건인지 확인한다. 전체 시험은 1,396건 통과, 2건 건너뜀, 1,398건 수집, 174.37초였다. 건너뛴 2건은 semgrep과 safety가 설치되지 않은 환경이라는 이유가 기록에 남는다.

| 시험 묶음 | 오늘 실행 결과 | 무엇을 고정하는가 |
|---|---|---|
| `tests/test_rule_false_positives.py` | 337 passed · 0.41초 | 결함마다 오탐 0건과 실제 탐지 유지 한 쌍 |
| `tests/test_suppression.py` | 25 passed · 13.26초 | 주석·docstring 제외, ignore 표시 범위, 자기탐지 0건 |
| 전체 `pytest tests -q` | 1,396 passed · 2 skipped · 174.37초 | 1,398건 수집, 회귀 없음 |
| `scripts/gate_selftest.py` | 통과 4 · 실패 0 | 결함을 넣으면 게이트가 실제로 0이 아닌 코드로 멈춘다 |
| `scripts/verify_doc_sync.py --gate --measure` | 5/5 일치 · 어긋남 0 | 문서 수치와 코드 실물 대조 |
| `scripts/e2e_gate.py` | 통과 2 · 실패 0 | 라이브 쇼케이스 HTTP 200, CLI 스캔 종료 코드 0 |

## 게이트가 초록인 이유는 결함을 넣어 빨간불을 확인한 데 있다

시험이 통과했다는 말만으로는 게이트를 믿기 어렵다. 게이트가 아무것도 보고 있지 않아 초록일 수도 있다. `scripts/gate_selftest.py`는 룰이나 설정을 일부러 망가뜨린 사본에서 같은 시험을 돌려, 시험이 0이 아닌 코드로 멈추는지 확인한다. 오늘 결과는 4건 통과, 0건 실패다.

<!--code:nextsast/scripts/gate_selftest.json (축약)-->
```json
{
  "cases": [
    {"id": "clean-rules", "gate": "pytest tests/test_rules.py -q", "expect": {"exit": "zero"}},
    {"id": "severity-drift", "mutations": [
      {"file": "rules/world_class/ultra_rules_engine.py",
       "find": "severity=Severity.CRITICAL", "replace": "severity=Severity.HIGH"}],
     "gate": "pytest tests/test_world_class.py -q", "expect": {"exit": "nonzero"}},
    {"id": "missing-rule-module", "mutations": [
      {"file": "rules/world_class/ultra_rules_part3.py", "delete": true}],
     "gate": "scripts/measure_facts.py --no-collect", "expect": {"exit": "nonzero"}}
  ]
}
```

`severity-drift`는 `ultra_rules_engine.py`에서 `severity=Severity.CRITICAL`을 34곳 치환해 HIGH로 낮춘다. 그러자 `tests/test_world_class.py`가 실패로 멈췄다. `missing-rule-module`은 `ultra_rules_part3.py`를 지운 사본에서 `measure_facts.py`가 0룰을 조용히 통과시키지 않고 0이 아닌 코드로 끝나는지 본다. `bandit-fallback-regression`은 콘솔 바이너리가 없는 환경에서 `bandit`을 실행하던 12월 15일 회귀를 되살려, 통합 시험이 다시 실패를 잡는지 확인한다. 두 케이스 모두 오늘 통과했다.

문서–코드 동기화도 같은 자리에 있다. `verify_doc_sync.py --gate --measure`는 문서에 적힌 수치를 코드에서 다시 재 5개 항목을 대조하고 어긋남 0건, 확인 불가 0건, 이력으로 봐주는 항목 38건으로 통과했다. e2e 게이트는 라이브 쇼케이스가 HTTP 200인지, CLI가 샘플 파일을 스캔해 JSON 보고서를 내고 종료 코드 0으로 끝나는지 본다. 오늘 2건 모두 통과했고 CLI 스캔 한 번에 105.2초가 걸렸다.

<figure>
<img src="../assets/2026-12-21/sast-gates-1221.png" alt="터미널 화면: NextSAST 시험과 게이트 실행 출력. test_rule_false_positives 337 passed in 0.41초, test_suppression 25 passed in 13.26초, 전체 pytest 1396 passed 2 skipped in 174.37초, gate_selftest 통과 4 실패 0, verify_doc_sync 문서와 코드 실물 대조 5/5 일치, 판정 통과 어긋남 0, e2e_gate 통과 2 실패 0." width="820" height="383" loading="lazy" decoding="async">
<figcaption>그림 4. 12월 21일 오전에 다시 돌린 시험과 게이트. 자기시험 4건과 e2e 2건까지 모두 통과했다.</figcaption>
</figure>

## 규칙을 바꾼 일은 해시 사슬에 남고 스캔은 자기 저장소를 먼저 본다

자동화된 규칙 변경이 사람의 승인을 우회하지 않게 만드는 자리가 CI 게이트다. NextSAST의 `ci.yml`은 lint 잡에서 시크릿 스캔(gitleaks, 커밋 이력까지 보도록 `fetch-depth: 0`), 전 파일 `py_compile`, `pyflakes==3.2.0` 정적 분석을 돌린다. test 잡은 `pytest tests/`와 커버리지, `gate_selftest.py`, `verify_doc_sync.py --gate`를 차례로 통과해야 다음 단계로 간다. self-scan 잡은 NextSAST로 NextSAST를 스캔하고 IaC와 AIBOM 결과를 아티팩트로 30일 보관하지만 CRITICAL이 나와도 경고만 남기고 머지를 막지 않는다. 차단 게이트와 정보성 스캔을 잡 단위로 나눠 둔 것이다.

감사 기록은 `compliance/audit_trail.py`의 SHA-256 해시 사슬에 남는다. 스캔 시작과 완료, 취약점 상태 변경, 오탐 예외 요청(`EXCEPTION_REQUEST`)과 CISO 승인(`EXCEPTION_APPROVED`), 정책 변경, 보고서 출력이 각각 이전 항목의 해시를 붙인 항목으로 쌓인다. 직접 세 항목을 넣어 확인하니 `verify_integrity()`가 `valid=True`, `chain_length=3`, 마지막 해시 `36b58bae3b6c…`를 돌려줬다. 둘째 항목의 요청자 이름을 한 글자 바꾸자 같은 함수가 `valid=False`, 「항목 해시 불일치: #2」로 중단됐다.

<figure>
<img src="../assets/2026-12-21/sast-demo-1221.png" alt="터미널 화면: NextSAST 데모 스캔과 감사 사슬 점검 결과. 샘플 6개 파일에서 총 42개 발견(CRITICAL 29, HIGH 9, MEDIUM 1, LOW 3)이 나왔고 auth_vuln.py 12건, cloud_vuln.tf 4건, crypto_vuln.py 6건, k8s_vuln.yaml 5건, pii_vuln.py 11건, sqli_vuln.py 4건이다. 감사 사슬은 entries 3, verify_integrity valid=True, chain_length 3이고 둘째 항목을 변조하면 valid=False와 항목 해시 불일치 #2가 나온다." width="820" height="238" loading="lazy" decoding="async">
<figcaption>그림 5. 취약 샘플 6개 파일을 돌린 데모 스캔은 42건을 냈고 감사 사슬은 둘째 항목의 한 글자 변조를 잡았다.</figcaption>
</figure>

## 우리가 아직 검증하지 못한 것

우리가 잰 값 가운데 「정확도 몇 퍼센트」라는 숫자는 없다. 레이블을 붙인 실제 조직 코드 표본에서 정밀도와 재현율을 잰 적이 없고 오늘 확인한 것은 결함마다 고정한 회귀 시험 337건과 전체 시험 1,396건의 통과 여부다. Google Cloud가 인용한 42%, 98%, 319%와 같은 성능 수치를 우리 도구에 옮겨 적을 수 없는 이유다.

룰을 고치면 새 오탐이 생긴다는 것도 12월 17일의 기록에 남아 있다. 2차 재스캔에서 Promise `reject(` 119건, 변수명 `rc2`, 음악 악보의 `des`가 새로 잡혔고 3차와 4차에서도 UI 라벨 `Sign-off`와 파일명 `국민은행_2026-11`이 걸렸다. 고친 뒤 같은 코퍼스로 다시 재는 일까지 해야 패치가 끝난다는 뜻이다. `# nextsast:ignore`로 억제한 수와 시험 2건을 건너뛴 이유도 각각 기록에 남겼다.

<aside class="callout" markdown="1">
<span class="callout__label">확인할 수 있는 주소와 원문</span>

- Google Cloud 블로그 국문 (2026-11-24) — https://cloud.google.com/blog/ko/products/identity-security/google-2026-gartner-magic-quadrant-siem-leader
- Google Cloud 블로그 영문 (2026-11-23) — https://cloud.google.com/blog/products/identity-security/google-is-named-a-leader-in-the-2026-gartner-magic-quadrant-for-siem
- Google Cloud 에이전틱 SOC 제품 안내 — https://cloud.google.com/solutions/security/agentic-soc
- IDC Business Value 보고서 PDF (블로그가 인용한 문서) — https://services.google.com/fh/files/misc/idc-bv-google-secops-gemini.pdf
- NextSAST 저장소 — https://github.com/changgi/nextsast
- NextSAST 라이브 쇼케이스 — https://nextsast.archives.ai.kr/
- 12월 18일 이전 글 「내 저장소 239개에서 22,562건이 잡혔을 때, 나는 코드부터 고치지 않았다」 — https://changgi.archives.ai.kr/blog/posts/my-scanner-flagged-22562.html

수치는 2026년 12월 21일 오전 KST에 NextSAST 7.1.0(커밋 `82e978c`)에서 직접 실행한 값이다. 외부 수치는 Google Cloud 블로그 원문에서 읽은 인용값이다. 룰과 시험이 바뀌면 값도 달라지므로 인용 전에 같은 명령을 다시 돌려 확인하기를 권한다.
</aside>

*이 글의 외부 수치는 2026년 12월 21일에 Google Cloud 블로그 국문·영문 원문에서 직접 읽었다. Gartner 평가와 고객 발언, IDC 보고서 수치는 모두 Google Cloud가 인용한 것이며 우리 성과가 아니다. NextSAST 수치는 같은 날 저장소에서 직접 실행해 확인했다.*
