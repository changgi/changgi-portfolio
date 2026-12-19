---
title: "GPT-6 Astra의 74.8%, 이긴 건 모델일까 하네스일까?"
slug: astranomy-harness-numbers
lang: ko
date: 2026-12-20
category: agents
summary: "NVIDIA Astranomy의 RoboLab-120 표에서 74.8%(Agentic Policy)는 모델 단독 점수가 아니었다. 같은 모델이 하네스 없이 66.3%를 냈고 그 대가는 호출당 13.37초, 성공 1회에 3,090만 토큰(36.40달러), 태스크당 5회뿐인 시험이었다. 감독자로 앉힌 경우 개입의 64.4%는 잡기 실패였다."
dek: "2026년 11월 13일 Fortune의 'OpenAI, 독립 로보틱스 팀 해체' 보도 뒤에 서 있던 근거 하나가 NVIDIA Seattle Robotics Lab의 Astranomy(2026년 10월 14일)였다. 프로젝트 페이지의 표와 각주, 한계 절까지 다시 읽고 헤드라인에 빠진 숫자를 옮긴다."
tags: ["AI 에이전트", "하네스", "로보틱스", "평가", "GPT-6 Astra"]
og: /blog/og/astranomy-ko.png
pair: /blog/en/posts/astranomy-harness-numbers.html
brief:
  question: "범용 모델이 로봇 특화 정책을 이겼다는 소식에서 빠진 숫자는 무엇인가요?"
  answer: "74.8%는 모델 단독이 아니라 Codex 하네스가 함께 낸 값이다. 하네스 없이 같은 모델은 66.3%였고 대가는 호출당 13.37초, 성공 1회에 3,090만 토큰(36.40달러), 태스크당 5회뿐인 시험이었다."
  audience:
    - "에이전트와 로봇 정책을 평가하는 엔지니어"
    - "감독자 패턴과 하네스 설계를 검토하는 개발자"
    - "헤드라인 뒤의 1차 자료를 확인하려는 독자"
  layers:
    - "1층 — 세 가지 정책 형태"
    - "2층 — 헤드라인 밖의 숫자"
    - "3층 — 개입 기록과 한계"
---

2026년 11월 13일 Fortune은 「OpenAI disbands its stand-alone robotics team as its general AI models start running robots」라는 제목의 기사를 냈다. 그 기사와 뒤따른 논의에서 가장 많이 인용된 숫자가 NVIDIA Seattle Robotics Lab의 74.8%다. 나는 12월 20일에 Astranomy 프로젝트 페이지와 기사 원문을 직접 열어 표, 각주, 한계 절을 다시 읽었다.

Astranomy는 「Astranomy: An empirical study of GPT-6 Astra as a native robot policy」(CoRL 2026 LBR, 2026년 10월 14일)다. 저자는 Jenai Xuning Yang·Ashna Khetan·Shun Zhang 세 사람이다. 질문은 하나였다. 범용 모델이 로봇 정책용 미세조정 없이, 추론 시점에 프롬프트로 지정한 인터페이스만으로 로봇을 제어할 수 있는가.

답을 내는 방법은 GPT-6 Astra를 세 가지 역할에 앉혀 같은 RoboLab-120 벤치마크에서 재는 것이었다. 아래 숫자는 12월 20일에 프로젝트 페이지와 RoboLab 논문 원문에서 확인한 값이다. 우리 도구 쪽 숫자는 같은 날 verify.sh와 demo를 직접 실행해 다시 쟀다.

## 74.8%는 세 번째 정책 형태의 점수였다

Astranomy는 같은 모델에 주변 장치를 세 가지로 바꿔 붙였다. Direct Policy는 하네스 없이 API를 바로 호출해 행동 덩어리를 받는다. 호출 사이에 대화 기록을 남기지 않는다. Agentic Policy는 지속적인 Codex 세션 안에서 Astra를 돌린다. 이전 대화와 계획, 행동 호출을 계속 들고 있고 이미지 검사·계산·메모를 위한 선택 도구를 쓸 수 있다.

Orchestrated Policy는 Cosmos3-Nano-Policy가 제안한 궤적을 Astra가 검토하는 구조다. Cosmos3-Nano-Policy는 목표 로봇에 맞춰 DROID 데이터로 미세조정한 WAM이다. Astra는 15스텝 제안을 수락하거나, 제안을 편집하거나, 직접 말단장치 목표를 내어 개입한다.

RoboLab-120 표에서 1~3위는 모두 GPT-6 Astra다. 차이는 모델에서 나오지 않았다.

| 순위 | 정책 | 성공률(SR) | 완료 점수(SCORE) |
|---|---|---|---:|
| 1 | Agentic Policy (Astra + 지속 Codex 세션) | 74.8% | 83.6 |
| 2 | Orchestrated Policy (Astra 감독 + Cosmos3-Nano) | 66.5% | 79.1 |
| 3 | Direct Policy · EEF | 66.3% | 76.7 |
| 4 | Lakeside (리더보드 최고 특화 정책) | 51.0% | 65.3 |
| 5 | Direct Policy · 관절 위치 | 50.2% | 63.7 |
| 6 | FLUX 3 Action | 42.9% | — |
| 7 | Cosmos3-Nano-Policy (WAM) | 36.8% | 51.9 |
| 8 | π0.5 (VLA) | 28.0% | 43.4 |

표의 SCORE는 과제의 부분 완료까지 반영한 평균 점수다. 같은 모델에 세션과 기록을 붙인 Agentic 구성이 Direct EEF보다 8.5포인트 높게 나왔다. Agentic은 리더보드 참조 정책 가운데 가장 높은 Lakeside(51.0%)보다 23.8포인트 앞선다.

반대로 Orchestrated는 Direct보다 0.2포인트 높은 데 그쳤다. 특화 모델의 행동 제안에 감독자를 앉히는 방식이, Astra가 직접 행동을 생성하는 Agentic 구성보다 낮았다. 논문은 어떤 결정을 위임하고 언제 개입할지를 두고 특화 정책과 범용 모델을 어떻게 조합할지가 열린 문제라고 적는다.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="도해: 같은 GPT-6 Astra를 세 가지 형태로 돌린 RoboLab-120 성공률. Direct Policy EEF 66.3퍼센트, Agentic Policy 74.8퍼센트, Orchestrated Policy 66.5퍼센트. 리더보드 최고 특화 정책 Lakeside는 51.0퍼센트다.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">같은 GPT-6 Astra, 세 가지 정책 형태 — RoboLab-120 성공률</text>

  <rect x="26" y="56" width="272" height="214" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="84" font-size="16" font-weight="700" fill="#0f172a">Direct Policy</text>
  <text x="44" y="108" font-size="11" fill="#475569">API 직접 호출 · 호출 사이 기록 없음</text>
  <text x="44" y="126" font-size="11" fill="#475569">행동 덩어리 3~15개 · EEF 목표</text>
  <text x="44" y="178" font-size="30" font-weight="700" fill="#475569">66.3%</text>
  <text x="44" y="200" font-size="11" fill="#475569">SCORE 76.7</text>
  <text x="44" y="234" font-size="10.5" fill="#64748b">18.56초/호출 · 추론 97.0%</text>
  <text x="44" y="252" font-size="10.5" fill="#64748b">160k 토큰 · $1.96 / 성공</text>

  <rect x="314" y="56" width="272" height="214" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <text x="332" y="84" font-size="16" font-weight="700" fill="#0f172a">Agentic Policy</text>
  <text x="332" y="108" font-size="11" fill="#475569">지속 Codex 세션 · 기록 + 선택 도구</text>
  <text x="332" y="126" font-size="11" fill="#475569">목표 하나를 1~5 제어 스텝 유지</text>
  <text x="332" y="178" font-size="30" font-weight="700" fill="#b45309">74.8%</text>
  <text x="332" y="200" font-size="11" fill="#475569">SCORE 83.6</text>
  <text x="332" y="234" font-size="10.5" fill="#64748b">13.37초/호출 · 추론 97.8%</text>
  <text x="332" y="252" font-size="10.5" fill="#64748b">30.9M 토큰 · $36.40 / 성공</text>

  <rect x="602" y="56" width="272" height="214" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="620" y="84" font-size="16" font-weight="700" fill="#0f172a">Orchestrated Policy</text>
  <text x="620" y="108" font-size="11" fill="#475569">Cosmos3 제안 → Astra 검토·개입</text>
  <text x="620" y="126" font-size="11" fill="#475569">수락 / 편집 / 직접 EEF 제어</text>
  <text x="620" y="178" font-size="30" font-weight="700" fill="#475569">66.5%</text>
  <text x="620" y="200" font-size="11" fill="#475569">SCORE 79.1</text>
  <text x="620" y="234" font-size="10.5" fill="#64748b">11.50초 + 2.74초 · 추론 94.9%</text>
  <text x="620" y="252" font-size="10.5" fill="#64748b">11.0M 토큰 · $17.72 / 성공</text>

  <rect x="26" y="288" width="848" height="86" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="316" font-size="12.5" fill="#c9d5e1">1~3위 모두 같은 모델 · 차이는 세션·기록·감독 구조에서 나왔다</text>
  <text x="44" y="340" font-size="11" fill="#c9d5e1">리더보드 최고 특화 정책 Lakeside 51.0% · Agentic이 23.8포인트 앞선다</text>
  <text x="44" y="362" font-size="10.5" fill="#7d8da3">RoboLab-120 · 태스크당 5 에피소드(고정 시드 0~4) · 통계적 유의성 미확립</text>
</svg>
<figcaption>그림 1. 같은 GPT-6 Astra를 세 가지 형태로 감싸 RoboLab-120에서 돌린 결과. 1~3위가 모두 같은 모델이고 차이는 세션과 기록, 감독 구조에서 나왔다.</figcaption>
</figure>

## 하네스를 붙였을 때 올라간 건 기억이었다

Astranomy는 30개 과제 하위 집합에서 주변 요소를 하나씩 바꿔 보는 실험(ablation)을 했다. Agentic Policy의 기록 조건 다섯 가지 가운데 전체 대화 기록을 유지한 경우가 23개 과제에서 23/23, 100.0%였다. 시각 기록만 남긴 경우는 13/23, 56.5%로 떨어졌다. 텍스트 기록만 남긴 경우는 20/23, 87.0%였다.

| 남긴 기록 (23개 과제) | 성공 | SR | SCORE |
|---|---:|---:|---:|
| 전체 기록 (텍스트 + 시각) | 23/23 | 100.0% | 100.0 |
| 전체 텍스트 + 최근 시각 기록 | 22/23 | 95.7% | 95.7 |
| 텍스트 기록만 | 20/23 | 87.0% | 94.9 |
| 최근 텍스트 + 최근 시각 기록 | 17/23 | 73.9% | 78.3 |
| 시각 기록만 (텍스트 없음) | 13/23 | 56.5% | 61.6 |

표 A4의 조건에서 모든 정책은 현재 이미지와 로봇 상태, 동작 피드백을 함께 받는다. 남긴 기록의 양과 종류만 달랐다. 시각 기록만 있을 때보다 텍스트 기록만 있을 때 성공률이 30.5포인트 높다는 점이 눈에 띈다.

도구를 허용한 경우는 도구를 끈 경우보다 30개 과제에서 88.0% 대 86.0%로 2.0포인트 높았다. 논문은 도구 사용이 성능에 뚜렷한 영향을 주지 않는 것으로 보인다고 적는다. 명시적 계획을 요구한 기본 설정은 86.0%였고 계획 지시를 뺀 조건은 90.0%, 계획 작성을 아예 막은 조건은 81.0%였다. 30개 과제에서 각 150·150·147 에피소드를 돌린 값이다. 논문은 계획 지시를 빼야 통합 성공률이 가장 높았다고 정리한다.

Direct Policy 쪽에서는 현재 관측만 준 경우가 49.3%, 최근 관측 세 개를 준 경우가 72.7%였다. 그보다 길거나 촘촘한 관측은 더 올라가지 않았다. 시연을 문맥에 넣은 조건은 첫 시도에 집는 경우가 생겼지만 에피소드 전체의 제어 스텝 수는 평균 8.8% 늘었다.

이 실험에서 하네스가 바꾼 것은 더 똑똑한 추론이나 더 많은 도구 호출 쪽에서 나오지 않았다. 이전에 무엇을 시도했고 어디까지 진행됐는지를 텍스트와 시각 기록으로 계속 들고 있는 데서 나왔다. 기록을 남기는 일이 점수가 된다는 뜻이다.

## 헤드라인 밖에서 기다린 시간은 18.56초였다

표의 성공률 옆에는 런타임 표가 붙어 있다. Direct Policy EEF의 호출당 추론 시간은 평균 18.56초였고 추론이 에피소드 추정 소요 시간의 97.0%를 차지했다. Agentic Policy는 호출당 13.37초, 97.8%다. Orchestrated Policy는 Astra 결정 11.50초에 Cosmos 동작 추론 2.74초를 더해 94.9%다.

| 구성 | 호출당 지연 | 추론 비중 | 성공 1회당 토큰·비용 |
|---|---:|---:|---:|
| Direct Policy · EEF | 18.56초 | 97.0% | 160k · $1.96 |
| Direct Policy · 관절 위치 | 20.19초 | 97.4% | — |
| Direct Policy · B-스플라인 | 21.68초 | 97.0% | — |
| Agentic Policy | 13.37초 | 97.8% | 30.9M · $36.40 |
| Orchestrated Policy | 11.50초 + 2.74초 | 94.9% | 11.0M · $17.72 |
| 참고 · π0.5 (VLA) | 46.96ms | 4.6% | — |
| 참고 · FLUX 3 Action (WAM) | 397.74ms | 16.1% | — |
| 참고 · Cosmos3-Nano-Policy (WAM) | 713.76ms | 25.6% | — |

참고 세 줄은 같은 조건에서 잰 값이 아니다. 프로젝트 페이지는 π0.5·FLUX 3 Action·Cosmos3-Nano-Policy의 지연을 Black Forest Labs가 H200 BF16에서 보고한 동작 덩어리당 중앙값이라고 밝힌다. Astra 수치는 네트워크 지연을 포함한 평균이다. 측정 조건이 다르므로 줄을 나눠 두었다.

논문에 나온 성공 예시를 하나 보면 요거트를 그릇에 담는 과제는 추론 대기 시간을 넣으면 추정 3분 57초가 걸렸고 실제 동작 시간은 약 5.2초였다.

비용도 적지 않다. Agentic Policy는 성공한 에피소드 한 번에 평균 3,090만 토큰, 36.40달러를 썼다. Direct Policy의 16만 토큰, 1.96달러와 비교하면 토큰으로는 193배, 비용으로는 18.6배다. 두 값을 단순히 나눈 비율이다. 성공률 74.8%를 51.0%보다 높이는 대가로 로봇이 다음 행동을 기다리는 시간과 호출 단가를 함께 치른 셈이다.

실험 조건도 표에 적혀 있다. RoboLab에서 DROID 로봇을 제로샷으로 평가했고 제어는 15Hz, 추론 중에는 시뮬레이션을 멈췄다. 세 시점(왼쪽 어깨·오른쪽 어깨·손목) 이미지를 모두 384×216으로 줄여 보여 줬다. GPT-6 Astra는 medium 추론 강도로 돌렸고 호출당 상한은 추론과 행동·도구 출력을 합쳐 8,192 완료 토큰이다. 시뮬레이션은 NVIDIA L40s GPU에서 돌렸고 태스크마다 고정 시드 0~4로 5 에피소드만 수행했다.

## 감독자 Astra는 14.5%의 스텝에서 개입했고 64.4%가 잡기 실패였다

Orchestrated Policy의 롤아웃 추적을 보면 Astra는 전체 시뮬레이션 스텝의 14.5%에서 개입했다. 연달아 이어진 개입 결정을 블록으로 묶으니 4,254개였고 논문은 이 블록의 주된 문제를 Qwen3.5-35B-A3B로 분류했다. 개입이 한 번도 없었던 과제는 10개였다.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="도해: Orchestrated Policy에서 Astra가 개입한 블록 4,254개의 원인 분류. 잡기 실패 64.4퍼센트, 잘못된 대상·계획 20.2퍼센트, 배치·조작 실패 11.4퍼센트, 운송 실패 3.7퍼센트, 불명 0.3퍼센트.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Astra가 Cosmos 동작을 대신한 이유 — 개입 블록 4,254개</text>
  <text x="26" y="56" font-size="11" fill="#475569">전체 시뮬레이션 스텝의 14.5%에서 개입 · 과제 10개는 개입 없음</text>

  <text x="26" y="102" font-size="12" font-weight="700" fill="#0f172a">잡기 실패</text>
  <rect x="220" y="84" width="399" height="24" rx="4" fill="#b45309"/>
  <text x="629" y="101" font-size="12" font-weight="700" fill="#0f172a">64.4%</text>

  <text x="26" y="146" font-size="12" fill="#0f172a">잘못된 대상·계획</text>
  <rect x="220" y="128" width="125" height="24" rx="4" fill="#92400e"/>
  <text x="355" y="145" font-size="12" font-weight="700" fill="#0f172a">20.2%</text>

  <text x="26" y="190" font-size="12" fill="#0f172a">배치·조작 실패</text>
  <rect x="220" y="172" width="71" height="24" rx="4" fill="#a16207"/>
  <text x="301" y="189" font-size="12" font-weight="700" fill="#0f172a">11.4%</text>

  <text x="26" y="234" font-size="12" fill="#0f172a">운송 실패</text>
  <rect x="220" y="216" width="23" height="24" rx="4" fill="#ca8a04"/>
  <text x="253" y="233" font-size="12" font-weight="700" fill="#0f172a">3.7%</text>

  <text x="26" y="278" font-size="12" fill="#0f172a">불명</text>
  <rect x="220" y="260" width="3" height="24" rx="1" fill="#eab308"/>
  <text x="233" y="277" font-size="12" font-weight="700" fill="#0f172a">0.3%</text>

  <rect x="26" y="304" width="848" height="38" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="328" font-size="11" fill="#c9d5e1">분류 Qwen3.5-35B-A3B · 연속 개입 결정을 블록으로 묶음 · 실행 전 예방 포함 · Orchestrated 66.5%</text>
</svg>
<figcaption>그림 2. 감독자로 앉은 Astra가 Cosmos3-Nano-Policy의 동작을 대신한 이유. 개입의 64.4%가 잡기 실패였다.</figcaption>
</figure>

가장 큰 항목은 잡기 실패(64.4%)다. 잘못된 대상이나 계획이 20.2%, 배치·조작 실패가 11.4%, 운송 실패가 3.7%, 불명이 0.3%다. 논문 6절은 실패 롤아웃에서 그리퍼가 물체를 확보하지 못한 채 주변을 계속 조정하거나, 물체를 옮겼지만 목적지에 닿지 못하는 장면을 적는다. 온라인 동작 교정이 어려운 잡기 과제에서 물리적 진전으로 이어지지 않는다는 관찰이다.

이 분류는 실행 전에 막은 예상 실수까지 포함하고 연속 개입을 묶은 블록 단위이며 분류기가 VLM 한 종류라는 한계가 있다. 그래도 감독자가 어디를 고쳐 주는지를 숫자로 남긴 기록이다. 개입과 실패 이유를 블록으로 남겨야 나중에 같은 조건으로 다시 비교할 수 있다.

## 태스크당 5 에피소드로는 74.8%와 66.3%의 차이를 확정하지 못한다

논문 7절 Study Limitations의 첫 항목은 통계적 유의성이다. 추론 비용과 벽시계 시간 때문에 반복 시험 수가 제한됐고 저자들은 세 정책 사이의 차이, 특히 작은 ablation 차이의 통계적 유의성을 확립하지 못했다고 적는다. 보고된 숫자는 능력의 증거이며 어떤 설계 선택이 더 낫다는 확정 증거로 다루면 안 된다는 설명이다.

범위 제한도 분명하다. 평가는 RoboLab-120의 일반 집기·놓기 조작에 한정됐다. 삽입이나 조립처럼 접촉이 많은 과제, 아주 긴 모바일 조작, 빠른 반응이 필요한 동적 과제는 다루지 않았다. 추론 중 시뮬레이션을 멈췄으므로 환경이 계속 변하는 동안의 반응성도 시험하지 않았다. 모델 제공 서버 내부는 볼 수 없어, 관찰된 입출력과 바꿀 수 있는 추론 시점 파라미터만 분석했다고 밝힌다.

벤치마크 자체의 규모도 보자. RoboLab 논문(arXiv 2604.09860, v4 2026년 8월 14일, RSS 2026)은 RoboLab-120을 난이도별 쉬움 65·보통 38·어려움 18개 과제, 능력 축으로 시각 44·절차 91·관계 36개로 구성된 120개 집기·놓기 과제로 소개한다. 평가 대상 정책은 모두 실제 DROID 데이터로만 학습했고 논문은 RoboLab-120 성적이 실제 벤치마크와 벤치마크 수준의 상관을 보였다고 적는다. 정책 구성마다 120개 과제에 5 에피소드씩이면 600 에피소드다.

그래서 이 표를 읽는 법은 이렇다. 범용 모델이 하네스와 함께 특화 정책보다 높은 점수를 냈다는 능력 증거로 읽는다. 8.5포인트나 23.8포인트를 소수점까지 믿을 근거로 쓰지 않는다. 30개 과제 ablation의 2포인트 차이도 마찬가지다.

## Fortune의 제목과 OpenAI의 설명은 서로 다르다

11월 13일 Fortune 기자 Wen Shao의 기사 제목은 「OpenAI disbands its stand-alone robotics team…」이다. Fortune은 OpenAI가 독립 로보틱스 팀을 해체하고 연구자들을 다른 팀으로 재배치했다고 썼다. Fortune이 확인을 요청했을 때 OpenAI는 재편이 맞다고 확인했다. OpenAI 대변인은 로보틱스가 장기 비전의 핵심으로 남아 있다고 말했고 Fortune은 OpenAI가 이 재편을 철수가 아닌 로보틱스에 대한 약속으로 설명했다고 전한다.

구체적인 재배치는 이렇다. 로보틱스 연구 팀은 최고연구책임자(CRO) Mark Chen 아래 메인 리서치 팀으로, 응용 로보틱스와 하드웨어 팀은 사장 Greg Brockman 아래의 Applied 조직으로 옮겼다. 기사에는 문맥도 실려 있다. CoRL 현장의 OpenAI 부스 208은 비어 있었고 초기 로보틱스 팀은 2020년에 정리했으며 2024년 팀을 다시 꾸려 Figure와 협력했다가 2025년 2월에 끝났다. Sam Altman은 휴머노이드 첫 공개 시연 목표를 2027년으로 잡았다. Fortune은 최근 분기 영업손실이 109억 달러로 보도됐고 새 투자 유치와 2027년 초 IPO 가능성을 앞두고 비용 절감 압박을 받는다고 덧붙였다.

기사의 근거로 다시 NVIDIA 연구가 나온다. Fortune은 OpenAI가 GPT-6 Astra 같은 범용 모델이 로보틱스에 직접 적용될 수 있음을 확인했고 그 발견이 독립 팀을 정리한 계기가 됐다고 적는다. 기사에 등장하는 카네기멜런대 Guanya Shi는 이번 변화를 OpenAI가 로보틱스를 더 이상 특별한 문제로 보지 않는다는 신호로 읽었다. MIT 교수이자 Walden Robotics CEO인 Russ Tedrake는 로보틱스 회사가 현장 배치 경험과 그 데이터에서 여전히 우위가 있다고 말했다. Generalist 공동창업자 Pete Florence는 어느 모델이 장기적으로 로보틱스를 지배할지 불확실하다는 쪽이다.

우리 글에서 구분할 것은 제목과 당사자 설명이다. 기사 제목은 해체(disband)라고 적었고 OpenAI는 메인 리서치 팀으로 통합해 가속한다고 설명했다. 두 문장 모두 기사에 실려 있다. 어느 쪽이 맞는지 따지는 대신, 기사가 근거로 댄 74.8%가 어떤 조건에서 나온 숫자인지 앞 절들에서 확인했다.

## 우리 하네스에서 다시 잰 숫자

우리 쪽에도 같은 질문을 던져 볼 수 있다. 모델 밖의 구조가 점수를 바꾸는가, 그때 무엇을 남겨야 하는가. 12월 20일 오전에 ai-dev-toolkit 3.73.0(커밋 e03e791)의 두 스킬을 다시 돌렸다.

prompt-craft-kit 1.2.0은 `bash skills/prompt-craft-kit/verify.sh`로 단위 시험 50개가 통과했고 라이브러리 30빌드와 파이프라인 11종이 게이트 PC-1~PC-17 판정으로 PASS(100점)를 받았으며 일부러 망가뜨린 사본 17개를 게이트가 17/17 잡았다. 프리셋 22종, 관문 17개다.

trajectory-eval-harness 1.0.0은 `bash skills/trajectory-eval-harness/verify.sh`로 시험 40개가 통과했고 게이트 TE-1~TE-10으로 산출물 9/9 PASS, 망가뜨린 사본 12/12를 잡았다. 데모는 trace 4건, fork 2건(fixed), compare 2건, audit 1건이다.

compare better의 판정은 delta +0.2292, 95% 구간 [+0.1042, +0.3333], verdict better였다. 조건 축 다섯(model·agent·harness·agent_options·config) 가운데 agent_options 하나만 달라 single_axis:agent_options로 귀속됐다. 같은 조건을 한 번 더 돌린 compare noise는 delta 0, 구간 [−0.125, +0.104], verdict uncertain이었다. 과제 분류는 fixed 3·improved 1·regressed 1·same_pass 2·same_flaky 1·broken 0이다.

audit은 4개 trial 가운데 성공 2건, 성공당 비용 0.01600625달러, 실패한 지출이 전체 0.0320125달러의 0.0181375달러(56.7%)였다. 단위 시험 40개와 게이트 자체 시험 12개는 같은 실행에서 통과했다.

<!--code:work/teh-demo-1220/compare/compare_better.json (축약)-->
```json
{
  "comparison": {
    "delta": 0.22916666666666669,
    "low": 0.10416666666666669,
    "high": 0.33333333333333337,
    "verdict": "better",
    "method": "run-level-bootstrap",
    "axes": {"model": "match", "agent": "match", "harness": "match",
             "agent_options": "differs", "config": "match"},
    "attribution": "single_axis:agent_options",
    "resamples": 10000, "level": 0.95, "seed": 294
  }
}
```

이 숫자들은 Astranomy와 같은 종류의 실험은 아니다. 우리 데모는 sample-fix-git 과제 세트와 합성 트레이스 4건으로 하네스 자체를 검사하는 값이다. 그래도 방향은 겹친다. 지속 세션과 기록이 같은 모델의 점수를 바꾸고 개입·분기·실패 이유를 블록으로 남겨야 나중에 비교할 수 있으며 점수 옆에 비용·지연·반복 횟수와 신뢰구간을 함께 적어야 한다. 12월 19일에 공개한 [CS329Z 게이트 5종·88개 시험](https://changgi.archives.ai.kr/blog/posts/agent-gates-88-tests.html)도 같은 자리에 있다.

<aside class="callout" markdown="1">
<span class="callout__label">확인할 수 있는 주소</span>

- Astranomy 프로젝트 페이지 — https://research.nvidia.com/labs/srl/projects/astranomy/
- Astranomy 블로그 글 (2026-10-07) — https://research.nvidia.com/labs/srl/post/astranomy/
- Fortune 기사 (2026-11-13, Wen Shao) — https://fortune.com/2026/11/13/openai-disbands-robotics-team-as-its-general-models-start-running-robots/
- RoboLab 논문 (arXiv 2604.09860) — https://arxiv.org/abs/2604.09860
- RoboLab 리더보드 — https://research.nvidia.com/labs/srl/projects/robolab/leaderboard.html
- DROID 데이터셋 — https://droid-dataset.github.io/

스킬 2종은 비공개 저장소 `ai-dev-toolkit` 3.73.0(커밋 `e03e791`)에 있다. 공개할 수 있게 되면 주소를 여기에 덧붙인다.
</aside>

*이 글의 외부 수치는 2026년 12월 20일에 NVIDIA Seattle Robotics Lab 프로젝트 페이지와 Fortune 기사 원문에서 직접 읽었고 우리 도구 수치는 같은 날 verify.sh와 demo를 실행해 확인한 값이다. 수치는 기능이 바뀌면 달라지므로 인용 전에 원문에서 현재 값을 확인하기를 권한다.*
