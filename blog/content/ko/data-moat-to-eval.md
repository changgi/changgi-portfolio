---
title: "데이터를 가장 많이 모은 회사가 이긴다는 말, 지금도 맞을까?"
slug: data-moat-to-eval
lang: ko
date: 2026-12-20
category: architecture
summary: "환경·물체의 다양성이 시연 개수보다 먼저라는 데이터 스케일링 법칙(arXiv 2410.18647), 12개월 동안 50명이 모아 350시간을 공개한 DROID, 장소 3곳에서 104곳으로 늘며 성능이 오른 π0.5, 합성 데이터를 내놓는 NVIDIA Cosmos 3를 차례로 놓고, 남는 자산이 평가와 검증 하네스임을 우리 trajectory-eval-harness 실측으로 확인한다."
dek: "2026년 12월 20일에 arXiv 2410.18647 원문, DROID 공식 페이지, π0.5 논문, NVIDIA Cosmos 3 발표문과 Astranomy 프로젝트 페이지를 직접 읽고 수치를 확인했다. 우리 도구의 비교 판정과 감사 값도 같은 날 다시 실행했다."
tags: ["로봇 데이터", "데이터 스케일링", "합성 데이터", "평가", "하네스"]
og: /blog/og/data-moat-ko.png
pair: /blog/en/posts/data-moat-to-eval.html
brief:
  question: "로봇 AI에서 데이터를 많이 가진 쪽이 이긴다는 말은 지금도 맞을까요?"
  answer: "개수보다 환경·물체의 다양성이 먼저다. 40,000개 시연으로 잰 법칙이 그렇고, DROID는 350시간을 공개했고, π0.5는 장소 104곳에서 성능이 올랐다. 합성 데이터와 평가 설계가 남는 자산이다."
  audience:
    - "로봇·AI 데이터 전략을 검토하는 실무자"
    - "평가 하네스와 벤치마크를 만드는 엔지니어"
    - "합성 데이터의 효과와 한계를 궁금해하는 독자"
  layers:
    - "1층 — 많음보다 다양한 데이터"
    - "2층 — 개방과 합성 데이터"
    - "3층 — 남는 해자, 평가"
---

「우리 데이터가 제일 많으니까 이기겠죠?」 현장에서 자주 듣는 말이다. 나는 12월 20일에 로봇 학습 데이터에 관한 1차 자료 네 편을 직접 열어 읽었다. 데이터 스케일링 법칙을 다룬 arXiv 2410.18647, 350시간을 공개한 DROID 데이터셋, 장소 수를 늘려 가며 성능을 잰 π0.5, 합성 데이터를 내놓은 NVIDIA Cosmos 3 발표문이다.

읽고 나니 데이터 해자는 한 자리에 머물러 있지 않았다. 이 글은 네 자료에서 확인한 숫자로 많이 모으고 나만 가진 데이터가 약해지는 자리를 따라간다. 그 뒤에 남는 자산이 무엇인지도 본다. 마지막에는 우리가 만든 비교·감사 도구로 같은 날 다시 잰 값을 붙인다.

## 시연 40,000개로 잰 법칙은 개수보다 환경 수를 먼저 봤다

arXiv 2410.18647 「Data Scaling Laws in Imitation Learning for Robotic Manipulation」은 칭화대·상하이 치즈 연구소·상하이 AI 연구소의 Fanqi Lin, Yingdong Hu, Pingyue Sheng, Chuan Wen, Jiacheng You, Yang Gao가 썼다. 2024년 10월 24일에 첫 판이 올라왔고 2026년 6월 26일에 v4가 올라와 있다. 프로젝트 페이지에는 ICLR 2025 Oral 발표라고 적혀 있다.

연구는 시연 40,000개가 넘고 실제 로봇 롤아웃이 15,000회가 넘는다. 손에 들고 쓰는 UMI 그리퍼로 사람 시연을 모았고 Diffusion Policy로 학습했다. 물 붓기(Pour Water)와 마우스 정리(Mouse Arrangement)를 사례로 분석한 뒤, 수건 접기(Fold Towels)와 충전기 뽑기(Unplug Charger)로 제안한 수집 전략을 검증했다.

논문이 확인한 법칙은 셋이다. 새 물체·새 환경·환경-물체 쌍에 대한 일반화가 학습 환경 수, 물체 수, 쌍의 수에 대해 대략 거듭제곱 법칙을 따른다. 환경과 물체의 다양성을 늘리는 쪽이 시연 개수를 늘리는 쪽보다 훨씬 효과가 크다. 환경이나 물체당 시연 수는 일정 임계점을 넘으면 더 늘려도 효과가 작다.

| 본 것 | 논문이 확인한 내용 |
|---|---|
| 무엇을 불리나 | 학습 환경 수·물체 수·환경-물체 쌍의 수에서 일반화가 거듭제곱 법칙을 따름 |
| 시연 개수 | 환경·물체 다양성보다 효과가 작음. 임계점 이후 추가 시연은 효과가 작음 |
| 효율적인 배분 | 환경 32개 · 환경마다 고유 물체 1종 · 시연 50개 → 새 환경·새 물체에서 90% 성공 |
| 수집 비용 | 수집자 4명이 한 오후 → 새 과제 2종을 새 환경 8곳·새 물체에서 약 90% 성공 |

이 실험의 대상은 단일 과제 정책이다. 저자들도 과제 수준 일반화는 다루지 않았다고 적는다.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="도해: 시연 1,600개의 두 가지 배분. 한 환경에 1,600개를 넣는 방식은 임계점을 넘으면 효과가 작다. 32개 환경에 물체 1종씩 시연 50개를 넣는 방식은 새 환경과 새 물체에서 90퍼센트 성공을 냈다.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">시연 1,600개를 놓는 두 가지 방법 — 논문이 제안한 수집 전략</text>

  <rect x="26" y="56" width="400" height="220" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="84" font-size="14" font-weight="700" fill="#0f172a">한 환경에 1,600개</text>
  <rect x="44" y="102" width="364" height="18" rx="3" fill="#cbd5e1"/>
  <rect x="44" y="126" width="364" height="18" rx="3" fill="#cbd5e1"/>
  <rect x="44" y="150" width="364" height="18" rx="3" fill="#cbd5e1"/>
  <rect x="44" y="174" width="364" height="18" rx="3" fill="#cbd5e1"/>
  <text x="44" y="222" font-size="11.5" fill="#475569">임계점을 넘으면 시연을 더 넣어도 효과가 작다</text>
  <text x="44" y="244" font-size="11.5" fill="#475569">새 환경·새 물체로의 일반화는 따로 재야 한다</text>

  <rect x="474" y="56" width="400" height="220" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <text x="492" y="84" font-size="14" font-weight="700" fill="#0f172a">환경 32개 × 물체 1종 × 시연 50개</text>
  <rect x="492" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="538" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="584" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="630" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="676" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="722" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="768" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="814" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="492" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="538" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="584" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="630" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="676" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="722" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="768" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="814" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <text x="492" y="196" font-size="26" font-weight="700" fill="#b45309">90%</text>
  <text x="492" y="222" font-size="11.5" fill="#475569">새 환경과 새 물체에서 성공</text>
  <text x="492" y="244" font-size="11.5" fill="#475569">합계 시연 수는 왼쪽과 같은 1,600개다</text>

  <rect x="26" y="292" width="848" height="46" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="320" font-size="11.5" fill="#c9d5e1">시연 40,000개 이상 · 실제 롤아웃 15,000회 이상 · 손에 든 UMI 그리퍼 · Diffusion Policy · 단일 과제 정책</text>
</svg>
<figcaption>그림 1. 논문은 환경과 물체의 다양성이 시연 개수보다 중요하다고 결론짓고, 환경 32개에 고유 물체 1종·시연 50개씩(합계 1,600개)을 모으는 전략을 제시했다. 왼쪽은 같은 1,600개를 한 환경에 넣은 경우를 비교용으로 그린 구조 도해다.</figcaption>
</figure>

## 12개월 동안 50명이 모은 DROID 350시간은 공개됐다

DROID(Distributed Robot Interaction Dataset)는 76,000개 시연 궤적, 350시간 상호작용 데이터다. 564개 장면과 86개 과제에서 모았고, 북미·아시아·유럽의 수집가 50명이 12개월 동안 13개 기관에서 수집했다. 내·외부 보정이 붙은 카메라 시점은 1,417개다.

| 항목 | DROID 공식 페이지 값 |
|---|---|
| 시연 궤적 | 76,000개 |
| 상호작용 시간 | 350시간 |
| 장면 | 564개 |
| 과제 | 86개 |
| 수집가 | 50명 (북미·아시아·유럽) |
| 기관 | 13곳 |
| 기간 | 12개월 |
| 카메라 시점 | 1,417개 |

DROID 팀은 데이터셋 전체와 정책 학습 코드, 로봇 하드웨어 재현 안내를 공개했다. 실험에서도 DROID를 함께 학습한 정책이 같은 분포에서 다음 최고 방법보다 22%포인트 절대값으로, 분포 밖에서 17%포인트 높은 성공률을 냈다. 카메라 시점 1,417개라는 숫자는 잘 찍은 한 환경에서 많이 모으는 것과 다른 종류의 데이터라는 점을 보여 준다.

공개된 DROID는 다른 연구의 기반이 됐다. RoboLab 논문은 평가 대상 정책을 모두 실제 DROID 데이터로만 학습했다고 적는다. Astranomy가 감독자 실험에 쓴 Cosmos3-Nano-Policy도 DROID 데이터로 미세조정한 WAM이다. 12개월, 50명, 13개 기관이 만든 350시간짜리 자산이 누구나 내려받는 바닥이 됐다.

## 장소 3곳에서 104곳으로 늘자 성능이 따라 올랐다

π0.5는 Physical Intelligence가 2025년 4월 22일 arXiv에 올린(2504.16054) VLA 모델이다. 여러 출처를 섞어 학습(co-training)하는 구조가 특징이다. 모바일 매니퓰레이터로 여러 실제 가정집에서 모은 데이터는 약 400시간, 약 100개 가정 환경이다.

논문에 따르면 첫 학습 단계에서 모바일 매니퓰레이터의 가사 과제 데이터가 아닌 곳에서 오는 학습 예시가 97.6%다. 다른 로봇 데이터, 실험실 과제 데이터, 고수준 의미 과제 예측, 사람이 준 언어 지시, 웹 데이터에서 만든 예시다.

장소 수 스케일링 실험이 눈에 띈다. 모바일 매니퓰레이션 데이터를 학습 장소 3, 12, 22, 53, 82, 104곳으로 나눠 후학습을 하고, 학습에서 본 적 없는 모의 가정 환경에서 평가했다. 학습 스텝은 40k로 맞춰 각 모델이 같은 수의 고유 샘플을 보게 했다. 논문은 학습 장소 수가 늘수록 성공률과 언어 지시 따라가기 성능이 일반적으로 올라갔다고 적는다. 104곳 모델은 테스트 가정의 데이터로 직접 학습한 대조군과 비슷한 성적에 도달했다.

같은 π0.5가 Astranomy의 RoboLab-120 제로샷 평가에서는 28.0%(완료 점수 43.4)를 냈다. 서로 다른 데이터와 로봇으로 학습된 정책을 다른 시뮬레이션에서 잰 값이니 같은 자로 잰 비교는 아니다. 그래도 특화 데이터를 가진 정책의 점수가 범용 모델과 하네스의 74.8%와 크게 벌어졌다는 사실은 눈여겨볼 만하다.

## 합성 데이터가 수집 병목을 메우는 쪽에서 나왔다

2026년 5월 31일(한국 시간 6월 1일) NVIDIA GTC Taipei에서 Cosmos 3가 공개됐다. NVIDIA 보도자료는 Cosmos 3를 물리 AI용 공개 월드 파운데이션 모델로 소개한다. mixture-of-transformers 구조로 시각 추론, 월드 생성, 행동 예측을 한 시스템에 합쳤다. 텍스트·이미지·비디오·주변 소리·행동을 네이티브로 이해하고 생성한다.

규모는 허깅페이스 블로그 기준 Super 64B(추론부 32B + 생성부 32B), Nano 16B(8B + 8B)다. 보도자료는 텍스트·이미지·비디오·소리·행동 궤적 전반에 걸쳐 수십억 샘플로 학습했다고 적는다. 용도로는 비전 언어 모델, 환경을 시뮬레이션하는 월드 모델, 로봇 정책을 위한 월드 액션 모델의 백본을 든다.

합성 데이터 산출물도 함께 나왔다. 허깅페이스에 Embodied-Robot-Scenes, Physical-Interaction-Scenes, Digital-Human-Scenes, Autonomous-Driving-Scenarios, Warehouse-Operations-Scenes 다섯 합성 데이터셋 묶음이 공개됐다. NVIDIA는 Cosmos Coalition에 Agile Robots, Black Forest Labs, Generalist, LTX, Runway, Skild AI가 참여한다고 밝혔다.

합성 데이터가 데이터 수집의 한계를 어디까지 대신하는지는 아직 열려 있다. 같은 시기 Astranomy 표에서 Cosmos3-Nano-Policy는 RoboLab-120에서 36.8%(완료 점수 51.9)를 냈다. DROID로 미세조정한 공개 WAM이 특화 정책 참조 최고인 Lakeside 51.0%에 못 미치고, 범용 모델 Agentic(74.8%)과도 38.0포인트 차이였다. NVIDIA 블로그는 Cosmos 3 Nano를 후학습한 정책이 RoboLab에서 1위라고 적었다. 지금 확인한 Astranomy 표(2026년 10월 14일)와는 조건이나 시점이 다를 수 있어 어느 쪽이 최신인지는 확인하지 않았다.

## 데이터가 공개되고 합성되면 남는 자산은 평가다

네 자료를 나란히 놓으면 결이 맞는다. 40,000개 시연으로 환경 수가 시연 수보다 중요하다는 법칙이 나왔고, 350시간짜리 DROID는 공개됐고, 합성 데이터 도구는 오픈 모델로 나왔다. 데이터를 많이 모으는 비용은 여전히 비싸다. 그래도 모은 데이터를 잠가 둘 수 있는 시간은 짧아지고 있다.

그때 해자를 만드는 자리는 세 군데로 모인다. 첫째, 값싸게 모으기 어려운 환경·물체 다양성을 확보하는 수집망이다. 논문은 수집자 4명이 한 오후면 새 과제 2종의 새 환경 8곳·새 물체 일반화를 90%까지 올린다고 적는다. 둘째, 합성 데이터 파이프라인이다. Cosmos 3처럼 생성과 행동 예측을 한 모델로 묶는 도구가 나오면 데이터 생산 비용이 내려간다. 셋째, 평가다.

평가는 과제, 조건, 반복, 판정 규칙의 묶음이다. RoboLab-120은 120개 집기·놓기 과제를 쉬움 65·보통 38·어려움 18개로 나누고, 능력 축을 시각 44·절차 91·관계 36개로 잡았다. RoboLab 논문(arXiv 2604.09860 v4)은 평가 대상을 실제 DROID 데이터로만 학습한 정책으로 한정하고 정책마다 5 에피소드씩 돌린다. 본문은 RoboLab-120 성적이 실제 벤치마크와 벤치마크 수준의 상관을 보였다고 적는다.

Astranomy는 평가 규칙을 더 촘촘히 적었다. 15Hz 제어, 추론 중 시뮬레이션 정지, 384×216 세 시점, medium 추론 강도, 호출당 8,192 완료 토큰 상한, 고정 시드 0~4, 태스크당 5 에피소드. 이 조건을 그대로 적어 두어야 다음 연구가 같은 자로 다시 잴 수 있다. 개입 블록 4,254개의 원인 분류도 감독자가 어디에서 개입하는지를 재는 평가 항목이 된다.

우리 데이터가 제일 많다는 명제보다 우리 평가가 어떤 실패를 잡고 어떤 실패를 놓치는지 안다는 명제가 해자에 가깝다. 숫자가 나온 조건과 반복 횟수, 틀린 이유의 분류를 가진 쪽이 다음 개선을 먼저 본다.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="도해: 데이터 해자가 옮겨 가는 구조. 왼쪽 어제의 해자는 많이 모은 데이터와 한 환경에서의 반복 수집이다. 가운데 무엇이 약하게 했는지는 다양성이 개수보다 중요하다는 법칙, DROID 350시간 공개, Cosmos 3 합성 데이터 공개, π0.5의 장소 104곳 스케일링이다. 오른쪽 남은 자산은 다양성 수집망, 합성 데이터 파이프라인, 평가와 검증 하네스다.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">데이터 해자는 어디로 옮겨 가나</text>

  <rect x="26" y="56" width="250" height="286" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="84" font-size="10" letter-spacing="1" fill="#64748b">어제의 해자</text>
  <text x="44" y="116" font-size="14" font-weight="700" fill="#0f172a">많이 모은 데이터</text>
  <text x="44" y="140" font-size="11.5" fill="#475569">비공개 소유</text>
  <text x="44" y="162" font-size="11.5" fill="#475569">한 환경에서 반복 수집</text>
  <text x="44" y="212" font-size="11" fill="#64748b">시연 개수를 늘리는 쪽이</text>
  <text x="44" y="230" font-size="11" fill="#64748b">이긴다는 가정 위에 섰다</text>

  <path d="M284 199 H310" stroke="#b45309" stroke-width="2"/>
  <path d="M304 192 l8 7 -8 7z" fill="#b45309"/>

  <rect x="322" y="56" width="250" height="286" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="340" y="84" font-size="10" letter-spacing="1" fill="#64748b">무엇이 약하게 했나</text>
  <text x="340" y="116" font-size="12" font-weight="700" fill="#0f172a">다양성 &gt; 개수</text>
  <text x="340" y="136" font-size="10.5" fill="#475569">시연 40,000개 · 거듭제곱 법칙</text>
  <text x="340" y="166" font-size="12" font-weight="700" fill="#0f172a">DROID 공개</text>
  <text x="340" y="186" font-size="10.5" fill="#475569">76k 궤적 · 350시간 · 564 장면</text>
  <text x="340" y="216" font-size="12" font-weight="700" fill="#0f172a">Cosmos 3 합성 데이터</text>
  <text x="340" y="236" font-size="10.5" fill="#475569">공개 오픈 모델 · 5개 데이터셋</text>
  <text x="340" y="266" font-size="12" font-weight="700" fill="#0f172a">π0.5 장소 스케일링</text>
  <text x="340" y="286" font-size="10.5" fill="#475569">장소 3곳 → 104곳 · 성능 상승</text>

  <path d="M580 199 H606" stroke="#b45309" stroke-width="2"/>
  <path d="M600 192 l8 7 -8 7z" fill="#b45309"/>

  <rect x="618" y="56" width="256" height="286" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <text x="636" y="84" font-size="10" letter-spacing="1" fill="#b45309">남은 자산</text>
  <text x="636" y="116" font-size="12.5" font-weight="700" fill="#0f172a">① 다양성 수집망</text>
  <text x="636" y="136" font-size="10.5" fill="#475569">4명·한 오후 → 새 환경 8곳 90%</text>
  <text x="636" y="166" font-size="12.5" font-weight="700" fill="#0f172a">② 합성 데이터 파이프라인</text>
  <text x="636" y="186" font-size="10.5" fill="#475569">Cosmos 3 Super 64B · Nano 16B</text>
  <text x="636" y="216" font-size="12.5" font-weight="700" fill="#0f172a">③ 평가·검증 하네스</text>
  <text x="636" y="236" font-size="10.5" fill="#475569">RoboLab-120 · TE-1~TE-10</text>
  <text x="636" y="286" font-size="10.5" fill="#64748b">조건·반복·판정 규칙을 가진 쪽이</text>
  <text x="636" y="304" font-size="10.5" fill="#64748b">다음 개선을 먼저 본다</text>

  <rect x="26" y="358" width="848" height="40" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="383" font-size="11" fill="#c9d5e1">DROID 공개 · 합성 데이터 공개 · 남는 자산은 평가와 검증 하네스다</text>
</svg>
<figcaption>그림 2. 데이터 해자가 소유에서 평가 쪽으로 옮겨 가는 구조. 중간 칸의 네 자료가 왼쪽 해자의 가정을 약하게 만들고, 오른쪽 세 자산이 남는다.</figcaption>
</figure>

## 우리 evaluate → trace → fork → compare → audit으로 다시 잰 값

우리 쪽 도구도 같은 질문을 잰다. 12월 20일 오전에 ai-dev-toolkit 3.73.0(커밋 e03e791)의 trajectory-eval-harness 1.0.0과 prompt-craft-kit 1.2.0을 다시 돌렸다.

trajectory-eval-harness는 a2sys Agent Studio v0.1.0의 Evaluate → Trace → Fork 루프와 Repeat-Noise 분리 비교, Cost-per-Success 감사를 표준 라이브러리 Python만으로 다시 만든 것이다. 기록(record), 추적(trace), 분기(fork), 비교(compare), 감사(audit) 다섯 명령과 게이트 TE-1~TE-10을 가진다.

`bash skills/trajectory-eval-harness/verify.sh`는 단위 시험 40개 통과, 게이트 10개로 산출물 9/9 PASS, 망가뜨린 사본 12/12 검출, doctor 문제 0건이었다. 반복 비교는 최소 5회, 부트스트랩 10,000회, 시드 294, 95% 구간을 쓴다.

| 항목 | 2026년 12월 20일 실행 값 |
|---|---|
| compare better | delta +0.2292 · 95% 구간 [+0.1042, +0.3333] · verdict better |
| 귀속 | single_axis:agent_options (다섯 축 중 하나만 다름) |
| 과제 분류 | fixed 3 · improved 1 · regressed 1 · same_pass 2 · same_flaky 1 · broken 0 |
| compare noise (같은 조건 반복) | delta 0 · 구간 [−0.125, +0.104] · verdict uncertain |
| fork | 2건 모두 fixed (append_user_message Δllm_calls −1, edit_tool_result Δllm_calls −2) |
| audit | 4 trial · 성공 2 · 성공당 $0.01600625 · 실패 지출 $0.0181375 / $0.0320125 (56.7%) |
| 게이트 | TE-1~TE-10 · 가중치 합 100 · 산출물 9/9 PASS |

<!--code:work/teh-demo-1220/audit/audit.json (축약)-->
```json
{
  "summary": {
    "trials": 4,
    "resolved": 2,
    "success_rate": 0.5,
    "total_cost_usd": 0.0320125,
    "cost_per_success": 0.01600625,
    "duration_per_success_ms": 13922.5,
    "steps_per_success": 8.5,
    "tool_calls_per_success": 8.5,
    "cost_of_failed": 0.0181375,
    "total_prompt_tokens": 37150,
    "total_completion_tokens": 1280,
    "total_cached_tokens": 24200,
    "top_cost_trace_id": "t-improved-001",
    "top_cost_usd": 0.011175
  }
}
```

prompt-craft-kit 1.2.0은 `bash skills/prompt-craft-kit/verify.sh`로 단위 시험 50개 통과, 라이브러리 30빌드와 파이프라인 11종이 PC-1~PC-17 판정 PASS(100점), 망가뜨린 사본 17/17 검출이었다. 프리셋 22종, 관문 17개다. 12월 19일에 공개한 [CS329Z 게이트 5종·88개 시험](https://changgi.archives.ai.kr/blog/posts/agent-gates-88-tests.html)도 같은 자리에 있다.

이 값들은 sample-fix-git 과제 세트와 합성 트레이스 4건 위에서 도구 자체를 검사한 결과다. 실제 배포 데이터로 잰 성과가 아니다. 그래도 절차는 같다. 같은 조건을 한 번 더 돌렸을 때 delta 0, 구간이 0을 포함한 uncertain이 나오는지, 개선으로 보이는 차이가 잡음 바깥인지 확인하는 일이 평가의 일부다.

## 확인하지 못한 것과 이 숫자가 닿는 범위

먼저 확인하지 못해 뺀 값이 있다. 계획서에 있던 DROID 52개 건물은 DROID 공식 페이지에서 찾지 못했다. 페이지에 적힌 장면 564개, 과제 86개, 수집가 50명, 기관 13곳, 시연 76,000개, 350시간, 카메라 시점 1,417개만 썼다.

데이터 스케일링 법칙은 단일 과제 정책을 손에 든 UMI 그리퍼와 Diffusion Policy로 잰 결과다. 범용 VLA나 멀티태스크 모델에 그대로 적용되는 법칙으로 넓혀 읽지 않았다. 과제도 물 붓기, 마우스 정리, 수건 접기, 충전기 뽑기 네 가지다.

π0.5의 장소 수 실험은 논문 본문이 일반적으로 성능이 올라간다고 적은 경향을 인용했다. Figure 8과 9의 막대별 정확한 수치는 이 글에서 읽지 않아 적지 않았다. 합성 데이터는 NVIDIA 발표문의 설명이며, 우리가 직접 만들어 성능을 재지는 않았다. Cosmos3-Nano-Policy의 36.8%는 Astranomy가 DROID 로봇·태스크당 5 에피소드 조건에서 제로샷으로 잰 값이다.

우리 도구 값은 합성 데모 출력이다. 하네스 자체를 고정하는 숫자이지 에이전트나 모델의 성능은 재지 않는다.

<aside class="callout" markdown="1">
<span class="callout__label">확인할 수 있는 주소</span>

- arXiv 2410.18647 Data Scaling Laws in Imitation Learning for Robotic Manipulation — https://arxiv.org/abs/2410.18647
- 데이터 스케일링 법칙 프로젝트 페이지 — https://data-scaling-laws.github.io/
- DROID 데이터셋 — https://droid-dataset.github.io/
- DROID 논문 (arXiv 2403.12945) — https://arxiv.org/abs/2403.12945
- π0.5 (arXiv 2504.16054) — https://arxiv.org/abs/2504.16054
- π0.5 블로그 (2025-04-22) — https://www.pi.website/blog/pi05
- NVIDIA Cosmos 3 보도자료 — https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-3-the-open-frontier-foundation-model-for-physical-ai
- Hugging Face Cosmos 3 — https://huggingface.co/blog/nvidia/cosmos-3-for-physical-ai
- Astranomy 프로젝트 페이지 — https://research.nvidia.com/labs/srl/projects/astranomy/
- RoboLab 논문 (arXiv 2604.09860) — https://arxiv.org/abs/2604.09860

스킬 2종은 비공개 저장소 `ai-dev-toolkit` 3.73.0(커밋 `e03e791`)에 있다. 공개할 수 있게 되면 주소를 여기에 덧붙인다.
</aside>

*이 글의 외부 수치는 2026년 12월 20일에 arXiv 원문, DROID 공식 페이지, π0.5 논문, NVIDIA 발표문과 Astranomy 프로젝트 페이지에서 직접 확인한 값이다. 우리 도구 수치는 같은 날 verify.sh와 demo를 실행해 다시 잰 값이다. 수치는 기능이 바뀌면 달라지므로 인용 전에 원문에서 현재 값을 확인하기를 권한다.*
