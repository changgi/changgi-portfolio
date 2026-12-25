---
title: "AI가 쓴 코드를 수학으로 증명하면 끝일까? — Rattle이 계약을 바이트까지 내려보낸 이유"
slug: rattle-formal-verification
lang: ko
date: 2026-12-25
category: agents
summary: "Anthropic이 12월 17일 연구 프리뷰로 공개한 Rattle은 함수마다 requires·ensures 계약을 걸고 x86-64 실행 파일의 바이트까지 검증하는 언어다. 우리는 그전에 Z3로 규칙 17개와 개정 5개를 0.43~0.71초에 갈랐고 93단계 릴리스 게이트에서 시험 1,827개를 돌렸다."
dek: "형식 검증은 계약이 맞을 때만 작동한다. Rattle의 README가 스스로 밝힌 신뢰 구간과, 판정 변화를 Z3 반례로 확인하고 93단계 게이트를 통과시킨 우리 실측을 나란히 놓았다."
tags: ["Rattle", "정형 검증", "Z3", "AI 에이전트", "릴리스 게이트"]
og: /blog/og/rattle-ko.png
pair: /blog/en/posts/rattle-formal-verification.html
brief:
  question: "AI가 쓴 코드와 판정을, 기계에 어디까지 증명하게 할 수 있나?"
  answer: "Rattle은 계약을 x86-64 바이트까지 증명하지만 프론트엔드와 계약 자체는 사람이 검토할 몫이다. 우리는 Z3로 규칙 17개와 개정 5개를 0.43~0.71초에 갈랐고 93단계 게이트에서 시험 1,827개를 돌렸다."
  audience:
    - "에이전트가 만든 코드를 검증하려는 개발자"
    - "AI 판정을 감사·보안 관점에서 받는 실무자"
    - "정형 검증과 릴리스 게이트를 팀에 들이려는 리더"
  layers:
    - "1층 — 계약에서 바이트까지"
    - "2층 — 어디서 믿음으로 바뀌나"
    - "3층 — Z3와 93단계 게이트"
    - "4층 — 계약을 누가 서명하나"
---

12월 17일 Anthropic이 GitHub에 올린 Rattle은 코드를 '잘 짠다'보다 '맞다고 증명한다'를 앞세우는 언어다. 함수마다 `requires`와 `ensures` 계약을 걸고 그 계약을 증명 보조기 AnTT로 검사한 뒤 x86-64 실행 파일의 바이트까지 끌고 내려간다. 저장소 첫머리에는 연구 프리뷰라서 유지보수하지 않고 기여도 받지 않는다고 적혀 있다.

우리는 그보다 먼저 같은 질문을 붙들고 있었다. 에이전트가 바꾼 규칙 하나가 어떤 판정을 뒤집는지 Z3로 갈랐고(12월 14일), 93단계 릴리스 게이트에서 시험 1,827개를 돌렸다(12월 25일 08:29). 오늘 오전에 Rattle의 README와 공개 직후 보도를 직접 읽고 거기 적힌 약속과 한계를 우리 실측과 나란히 놓았다.

## 계약을 걸면 컴파일러가 증명 의무를 만든다

Rattle은 Rust와 문법·타입 체계·표준 라이브러리가 닮은 의존 타입 언어다. 차이는 함수 서명에 붙는 계약이다. `requires`는 호출하는 쪽이 지켜야 하는 조건이고 `ensures`는 함수가 끝난 뒤 보장하는 조건이다. README에 실린 예제 하나를 보자.

<!--code:rattle/README.md 예제-->
```rattle
#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}
```

`Vec`의 원소를 꺼내는 함수인데 경계 검사가 없다. 호출하는 쪽마다 인덱스가 범위 안에 있다는 것을 증명하니, 함수 안에서 다시 확인하지 않는다. 안전성 검사를 없애면서 안전성을 지키는 방식이다.

이 구조가 작동하는 자리는 컴파일러 중간 표현인 MIR이다. Rattle은 MIR에 형식 의미론을 완전히 정의해 두고 함수의 계약을 MIR 위의 증명 의무로 올린다. 그다음 검증된 백엔드가 MIR을 x86 Linux 실행 파일로 내리고 각 백엔드는 원래 의미를 보존한다는 것을 증명한다. 컴파일러 자신도 AnTT에서 부트스트랩한다.

README가 내건 실증 목록은 짧지 않다. 작은 표현식 언어용 검증된 컴파일러가 있고 같은 약 500줄 명세를 만족하는 구현 세 가지를 가진 검증된 zlib가 있다. README는 이 zlib가 전체 파일 압축 해제에서 libdeflate보다 약 1.5배 빠르다고 예비 벤치마크 값으로 적었다. 인라인 AVX-512 어셈블리까지 증명했다. 실수에서 부동소수점·SIMD·스레드까지 증명한 광선 추적기도 함께 올라 있다.

| 항목 | 값 (2026-12-25 오전 README·저장소 확인) |
|---|---|
| 공개 | 2026-12-17 (저장소 생성 15:10 UTC) |
| 라이선스 | Apache-2.0 |
| 저장소 | ★ 32,934 · 포크 2,755 · 열린 이슈 701 |
| 상태 | 연구 프리뷰 · 유지보수 안 함 · 기여 안 받음 |
| 대상 | x86-64 Linux(glibc 없음) 단일 사용자 프로세스 |
| 경고 | 보안 감사 안 됨 · 신뢰할 수 없는 코드의 검증에 쓰지 말 것 |
| 에이전트용 | Agent Skills 형식 스킬 2개(rattle·antt) 동봉 |

AnTT 쪽 규모도 함께 적혀 있다. Lean의 Mathlib을 거의 전부 옮겨 정리 23만 개 이상을 검사했고 리만 가설의 일반화 증명 하나를 1.4GB의 AnTT 증명 항으로 옮겨 검사했다. README는 이 증명이 동료 검토 전이라고 밝혔다. x86 모델은 실행 가능해서 리눅스가 모델 위에서 네 프로세서로 부팅해 셸에 닿고 GCC·Python·JIT를 켠 Java·nginx·Doom이 그 위에서 돈다. 더 레지스터는 Anthropic이 Mathlib 정리 23만 개를 16개 CPU 코어로 약 6분에 검사했다고 전했다.

Anthropic이 이 언어를 왜 만들었는지도 README에 한 문장 있다. "LLM이 대부분의 코드를 작성하는 상황에서, 형식 검증은 올바르고 안전한 소프트웨어 개발을 가능하게 하는 핵심 기술이라고 믿는다." 이 문장을 따르면 Rattle의 독자는 사람보다 에이전트다. 저장소에 Agent Skills 형식으로 스킬 두 개를 넣어 둔 이유도 같다.

## 증명 사슬은 어디서 믿음으로 바뀐다

정형 검증이라는 말은 '증명이 끝났으니 버그가 없다'로 읽히기 쉽다. Rattle의 README는 그 독법을 먼저 끊는다. 보안 감사를 거치지 않았고 AnTT와 Rattle 모두 알려진 구멍이 있으며 더 있을 수 있고 프로덕션에 쓰지 말라고 첫 줄에 적는다.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="도해: Rattle의 증명 사슬. Rattle 소스와 계약이 프론트엔드를 거쳐 MIR 의미론에서 증명 의무가 되고, 검증된 백엔드가 x86-64 실행 파일을 만든다. 프론트엔드, AnTT, x86·Linux 모델, 빌드 캐시, FFI 계약은 증명 밖의 신뢰 구간이다.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Rattle의 증명 사슬 — 기계가 확인하는 자리와 믿음으로 덮인 자리</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">계약(requires·ensures) → MIR 증명 의무 → 검증된 백엔드 → x86-64 바이트 · 출처: anthropics/rattle README (2026-12-17)</text>
  <rect x="24" y="74" width="146" height="82" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="97" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Rattle 소스</text>
  <text x="97" y="118" text-anchor="middle" font-size="11" fill="#334155">+ requires·ensures</text>
  <text x="97" y="136" text-anchor="middle" font-size="11" fill="#334155">계약을 함수 서명에</text>
  <polygon points="170,115 186,115 186,109 196,119 186,129 186,123 170,123" fill="#64748b"/>
  <rect x="196" y="74" width="150" height="82" rx="8" fill="#fff7ed" stroke="#b45309" stroke-dasharray="5 3"/>
  <text x="271" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">프론트엔드</text>
  <text x="271" y="118" text-anchor="middle" font-size="11" fill="#334155">표면 언어 → MIR</text>
  <text x="271" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">신뢰 구간</text>
  <polygon points="346,115 362,115 362,109 372,119 362,129 362,123 346,123" fill="#64748b"/>
  <rect x="372" y="74" width="156" height="82" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="450" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">MIR 의미론</text>
  <text x="450" y="118" text-anchor="middle" font-size="11" fill="#334155">계약 → 증명 의무</text>
  <text x="450" y="136" text-anchor="middle" font-size="11" fill="#334155">AnTT가 검사</text>
  <polygon points="528,115 544,115 544,109 554,119 544,129 544,123 528,123" fill="#64748b"/>
  <rect x="554" y="74" width="150" height="82" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="629" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">검증된 백엔드</text>
  <text x="629" y="118" text-anchor="middle" font-size="11" fill="#334155">의미 보존 증명</text>
  <text x="629" y="136" text-anchor="middle" font-size="11" fill="#334155">자체 호스팅 O3</text>
  <polygon points="704,115 720,115 720,109 730,119 720,129 720,123 704,123" fill="#64748b"/>
  <rect x="730" y="74" width="146" height="82" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="803" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">x86-64 실행 파일</text>
  <text x="803" y="118" text-anchor="middle" font-size="11" fill="#334155">바이트 단위</text>
  <text x="803" y="136" text-anchor="middle" font-size="11" fill="#334155">x86 Linux</text>
  <text x="24" y="196" font-size="12" font-weight="700" fill="#b45309">증명이 여기서 멈춘다 — 슬래시 빗금이 그어지지 않은 가정</text>
  <rect x="24" y="210" width="200" height="86" rx="8" fill="#fef2f2" stroke="#b45309"/>
  <text x="36" y="232" font-size="12" font-weight="700" fill="#0f172a">AnTT 미검증</text>
  <text x="36" y="252" font-size="10.5" fill="#334155">rattle 실행 파일은 AnTT와 musl을</text>
  <text x="36" y="268" font-size="10.5" fill="#334155">정적 링크 → 정리가 그대로 가지 않음</text>
  <text x="36" y="286" font-size="10.5" fill="#334155">Rust 툴체인에 의존</text>
  <rect x="240" y="210" width="200" height="86" rx="8" fill="#fef2f2" stroke="#b45309"/>
  <text x="252" y="232" font-size="12" font-weight="700" fill="#0f172a">x86·Linux 모델</text>
  <text x="252" y="252" font-size="10.5" fill="#334155">실제 프로세서·커널과의 일치는</text>
  <text x="252" y="268" font-size="10.5" fill="#334155">시험했을 뿐 증명하지 않음</text>
  <text x="252" y="286" font-size="10.5" fill="#334155">버그·디버거·/proc 쓰기 없음 가정</text>
  <rect x="456" y="210" width="200" height="86" rx="8" fill="#fef2f2" stroke="#b45309"/>
  <text x="468" y="232" font-size="12" font-weight="700" fill="#0f172a">빌드 파일·캐시</text>
  <text x="468" y="252" font-size="10.5" fill="#334155">악의적인 빌드 파일과 위조 캐시는</text>
  <text x="468" y="268" font-size="10.5" fill="#334155">막지 못함 · 증명 없는 빌드는</text>
  <text x="468" y="286" font-size="10.5" fill="#334155">보장 없음</text>
  <rect x="672" y="210" width="204" height="86" rx="8" fill="#fef2f2" stroke="#b45309"/>
  <text x="684" y="232" font-size="12" font-weight="700" fill="#0f172a">FFI · 못 증명하는 것</text>
  <text x="684" y="252" font-size="10.5" fill="#334155">C 호출은 선언한 계약을 공리로</text>
  <text x="684" y="268" font-size="10.5" fill="#334155">liveness · 시간·측면 채널 ·</text>
  <text x="684" y="286" font-size="10.5" fill="#334155">스택·힙 넘침에 따른 중단 자유</text>
  <text x="24" y="330" font-size="12" font-weight="700" fill="#0f172a">README가 직접 밝힌 실측 규모</text>
  <text x="24" y="354" font-size="11.5" fill="#334155">Lean Mathlib 정리 23만 개 이상을 옮겨 검사 · 리만 가설 일반화 증명 1.4GB 증명 항(동료 검토 전)</text>
  <text x="24" y="376" font-size="11.5" fill="#334155">x86 모델은 실행 가능 — 리눅스가 네 프로세서로 셸까지 부팅, GCC·Python·Java(JIT)·nginx·Doom 실행</text>
  <text x="24" y="398" font-size="11.5" fill="#334155">zlib 3개 구현이 같은 약 500줄 명세를 만족 · 전체 파일 압축 해제 약 1.5배(libdeflate 대비, 예비)</text>
</svg>
<figcaption>그림 1. Rattle이 증명하는 사슬과 그 사슬이 멈추는 자리. 빗금 친 칸은 기계가 확인한 몫이고 아래 빨간 네 칸은 가정과 시험으로 덮인 몫이다.</figcaption>
</figure>

README는 신뢰 구간을 문장으로도 적는다. 표면 언어에는 아직 의미론이 정의돼 있지 않아 프론트엔드의 컴파일을 신뢰한다. AnTT도 아직 검증되지 않았고 rattle 실행 파일은 AnTT와 musl을 정적 링크하기 때문에 컴파일러에 관한 정리가 그 실행 파일에 그대로 옮겨지지 않는다.

증명은 x86과 Linux의 모델에서 끝난다. 모델이 실제와 맞는다는 것은 시험했을 뿐 증명하지 않았다. 모델은 프로세서와 커널에 버그가 없고 디버거가 붙지 않았고 누구도 `/proc`로 그 메모리를 쓰지 않는다고 가정한다. 실행할 때 이 가정을 검사하지 않는다. 빌드 파일과 캐시도 증명 밖이다. 증명 없이 빌드한 프로그램에는 아무 보장이 없고 C 호출은 선언한 계약을 공리로 받는다.

할 수 없는 것도 README의 "Open questions"에 적혀 있다. 종료는 증명하지만 liveness와 시간·부하 측면 채널은 못 한다. 스택·힙 넘침에 따른 중단 자유도 아직 증명하지 못한다. 대상은 x86-64 Linux(glibc 없음) 단일 사용자 프로세스로 묶여 있고 패키지 레지스트리도 없다.

공개 직후의 반응은 곱지 않았다. 12월 21일 더 레지스터는 형식 검증 전문가가 프로젝트 코드 1,300만 줄을 지우자는 제목의 장난성 풀 리퀘스트("No Thanks")를 올려 보도 시점에 5,000 가까운 추천을 받았다고 전했다. Rust 개발자 Francesco Ciulla가 X에 남긴 "Rust와 C++ 개발자가 드디어 무언가에 동의할 것 같다. Rattle 싫어하기"도 같은 기사에 인용됐다. 이 반응은 Rattle을 쓰지 말라는 뜻보다, 형식 검증을 이렇게 밀어붙이는 방식에 대한 반감으로 읽힌다.

## 계약을 고치는 쪽이 틀리면 증명은 무엇을 지켜 주나

뉴 스택은 12월 19일 기사에서 증명 바깥의 다른 구멍을 짚었다. 버그를 고치라는 지시를 받은 에이전트가 함수의 계약을 고쳐 버그가 생기는 조건을 계약에서 빼 버리면, 코드를 고치지 않고도 검증을 통과한다. 더 레지스터가 전한 "증명을 건너뛰는 플래그"도 같은 자리를 본다. Rattle이 스킬 파일에 "단위 시험을 다시 쓰는 것 같은 속임수를 하지 말라"는 문구를 넣어 둔 것도 이 구멍을 알고 있다는 뜻이다.

이 지적이 남기는 교훈은 짧다. 증명이 지켜 주는 것은 계약이 말한 범위까지이고 계약이 맞는지는 다른 장치가 봐야 한다. 계약을 쓰는 쪽이 에이전트라면 그 장치는 사람의 문장 검토만으로는 부족하다. 계약이 바뀐 사실과 바뀐 방향을 기계가 먼저 드러내야 한다.

우리에게 계약에 해당하는 것은 법령 조문과 탐지 규칙이다. 그래서 규칙을 바꿀 때 바뀌기 전 규칙과 바뀐 뒤 규칙을 나란히 놓고 판정이 갈리는 입력을 Z3에게 찾게 했다. 규칙 개정이 곧 계약 개정이고 개정된 계약을 아무도 검토하지 않으면 그 규칙이 그대로 판정 기준이 된다. 계약을 바꾼 사람과 이유를 기록에 남기는 일이 감사 가능성(Auditability)의 절반이다.

## 우리는 먼저 규칙 변경을 반례로 갈랐다

12월 14일부터 쓰는 `z3_semantic_diff.py`는 규칙 개정안 하나를 받아 규칙 17개(R1~R13과 하위 규칙 3개)의 판정이 바뀌는지 묻는다. 답은 셋으로 갈린다. 판정 변화는 판정이 갈리는 입력을 반례로 찾은 경우, 명세상 동등은 그런 입력이 없다는 것을 Z3가 증명(unsat)한 경우다. 검토 필요는 규칙 자체가 발동 불가라 도메인 안에서 판단할 수 없는 경우다.

오늘 오전에 개정 프리셋 5개를 다시 돌렸다. 결과는 이렇다.

| 개정안 (가상 개정) | 판정 변화 | 명세상 동등 | 검토 필요 |
|---|---|---|---|
| `ctr_20m` — CTR 기준 1천만 → 2천만 원 | 3 | 14 | 0 |
| `near_ctr_ratio_95` — 임계 근접 비율 90 → 95% | 2 | 15 | 0 |
| `split_tighten` | 3 | 14 | 0 |
| `travel_rule_500k` | 1 | 16 | 0 |
| `no_change` (대조군) | 0 | 17 | 0 |

가장 눈에 띄는 반례는 `R4_CTR_THRESHOLD_HUGGING`에서 나왔다. 900만 원을 2회 나눠 내는 거래는 개정 전 경보였다가 개정 뒤 정상으로 뒤집힌다. 탐지 누락이다. 같은 규칙에서 1,800만 원·2회는 개정 전 정상에서 개정 후 경보로 바뀐다. 신규 포착이다. 기준금액을 한 번 올리면 같은 규칙에서 놓치는 거래와 새로 잡히는 거래가 함께 생긴다.

<figure>
<img src="/blog/assets/2026-12-25/rattle-z3-ko-1225.png" alt="터미널 화면: 2026-12-25 오전 kofiu-harness에서 z3_semantic_diff.py --all 실행. ctr_20m 개정은 판정 변화 3·명세상 동등 14·검토 필요 0. R4 9,000,000원 2회는 경보에서 정상으로(탐지 누락), 18,000,000원 2회는 정상에서 경보로(신규 포착). 프리셋 5개 요약은 ctr_20m 3/14, near_ctr_ratio_95 2/15, no_change 0/17, split_tighten 3/14, travel_rule_500k 1/16이며 검토 필요는 모두 0. sha256 c4f41355287d846f… 3회 실행 동일, 0.43~0.71초, 외부 전송 0 bytes." width="820" height="535" loading="lazy" decoding="async">
<figcaption>그림 2. 12월 25일 오전 다시 돌린 Z3 의미 차분. 개정 하나가 규칙 17개 중 몇 개의 판정을 뒤집는지 반례와 함께 낸다.</figcaption>
</figure>

같은 실행을 세 번 돌렸다. JSON의 sha256은 `c4f41355287d846f…`로 셋이 같았고 걸린 시간은 0.43~0.71초, `meta.external_send`는 `0 bytes`였다. 규칙과 금액이 밖으로 나가지 않는다. 오늘 다시 돌린 이 도구의 자체 시험은 82 통과·0 실패였다.

테스트는 개발자가 떠올린 입력을 재고 Z3는 그 밖의 입력에서 판정이 갈리는지 묻는다. 900만 원·2회 같은 반례는 릴리스 뒤에 민원이 들어와서야 발견했을 입력이었을 수도 있다. 반례가 나오면 우리는 그 숫자를 금액과 횟수까지 보고서에 적는다.

## 93단계 게이트는 마지막에 숫자 다섯 개를 남긴다

Meta Muse의 에이전트 「호롱이」가 만드는 `Doc AI RAG Ops`는 단계마다 실패 유형 하나를 시험으로 박는다. 12월 25일 08:29에 93단계가 끝났다. 보고에 남은 숫자는 다섯 개다. total 1,827, passed 1,824, failed 0, skipped 3, coverage 96.27%(12,917/13,418줄, 바닥 96.0%). 파일 320개, 후보 zip 13,753,356바이트·1,377개 파일, 게이트 93단계 전 단계 PASS(exit 0)까지 함께 남았다.

<figure>
<img src="/blog/assets/2026-12-25/rattle-gate-ko-1225.png" alt="터미널 화면: Doc AI RAG Ops 93단계 릴리스 게이트 보고(2026-12-25 08:29 KST). 1827 total, 1824 passed, 0 failed, 3 skipped, 커버리지 96.27%(12917/13418줄, floor 96.0% PASS), 320 files, 후보 zip 13,753,356바이트 1377파일, 93단계 소스 indirect_prompt_injection.py와 eval_drift_monitor.py, 지시 탈취 0, 무단 도구 실행 0, 드리프트 미탐지 0, 오경보 0, 94단계 지시 08:44." width="820" height="240" loading="lazy" decoding="async">
<figcaption>그림 3. 93단계 릴리스 게이트 보고. 1,827개 중 3개를 건너뛰었고 그 3개는 통과로 세지 않는다.</figcaption>
</figure>

1,827은 1,824 통과와 3 건너뜀을 더한 값이다. 건너뛴 3개를 통과로 세면 이 보고는 1,827/1,827로 읽힌다. 우리는 passed 1,824로 적는다. 12월 24일 06:17에 끝난 73단계는 1,660 total·1,657 passed·커버리지 96.38%였다. 26시간 남짓에 20단계가 늘었다.

93단계가 새로 박은 계약은 간접 프롬프트 인젝션 방어와 평가 드리프트 감시다. 지시 탈취 0, 무단 도구 실행 0, 정상 질의 오탐 0, 드리프트 미탐지 0, 오경보 0을 합격선으로 두었다. 94단계 지시는 08:44에 나갔다. 리랭킹 타임아웃 폴백의 지연 예산과 피드백 루프 회귀 시험이 다음 계약이다.

같은 날 NextSAST v7.3.0 작업 사본에서 `measure_facts.py`를 돌렸다. 룰은 160개(Ultra 141·멀티언어 19)이고 L1 `get_all_rules()`는 171개(CRITICAL 52·HIGH 90·MEDIUM 28·INFO 1), 수집된 시험은 1,581개였다. 12월 23일 같은 저장소의 `pytest`는 1,579개 통과·2개 건너뜀이었다. `gate_selftest.py`는 오늘 통과 4·실패 0·건너뜀 0이었다. 이 시험은 룰 파일을 하나씩 망가뜨린 사본을 만들어 게이트가 실제로 잡는지 확인한다.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="도해: 세 겹의 확인. 1층 Rattle의 계약·증명은 계약을 만족하는지 x86-64 바이트까지 답한다. 2층 Z3는 규칙 개정으로 판정이 갈리는 입력이 있는지 반례로 답한다. 3층 릴리스 게이트는 이 단계가 전 단계를 통과했는지 시험 1827개로 답한다. 각 층의 오늘 숫자와 한계를 적었다.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">세 겹의 확인 — 무엇을 묻고, 오늘 무엇을 냈고, 어디서 멈추나</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">왼쪽부터 계약·증명, 반례·동등, 릴리스 게이트. 세 층은 서로를 대신하지 못한다.</text>
  <rect x="24" y="72" width="272" height="324" rx="10" fill="#ffffff" stroke="#0f766e"/>
  <text x="38" y="98" font-size="13" font-weight="700" fill="#0f766e">1층 · 계약과 증명</text>
  <text x="38" y="122" font-size="11.5" fill="#0f172a">묻는 것: 함수가 계약을 만족하나</text>
  <text x="38" y="140" font-size="11.5" fill="#0f172a">— x86-64 바이트까지</text>
  <text x="38" y="168" font-size="11.5" font-weight="700" fill="#0f172a">Rattle · AnTT</text>
  <text x="38" y="192" font-size="11" fill="#334155">오늘 숫자</text>
  <text x="38" y="210" font-size="11.5" fill="#0f766e">zlib 약 1.5배 · Mathlib 23만 정리</text>
  <text x="38" y="226" font-size="11.5" fill="#0f766e">230,000+ 정리 · 1.4GB 증명 항</text>
  <text x="38" y="252" font-size="11" fill="#334155">멈추는 곳</text>
  <text x="38" y="270" font-size="11" fill="#b45309">프론트엔드·AnTT 미검증</text>
  <text x="38" y="286" font-size="11" fill="#b45309">계약이 틀리면 못 잡음</text>
  <text x="38" y="302" font-size="11" fill="#b45309">모델은 시험만 · 스킵 플래그</text>
  <text x="38" y="330" font-size="11" fill="#334155">research preview · 유지보수 안 함</text>
  <text x="38" y="350" font-size="11" fill="#334155">x86-64 Linux만 · 보안 감사 없음</text>
  <rect x="314" y="72" width="272" height="324" rx="10" fill="#ffffff" stroke="#b45309"/>
  <text x="328" y="98" font-size="13" font-weight="700" fill="#b45309">2층 · 반례와 동등</text>
  <text x="328" y="122" font-size="11.5" fill="#0f172a">묻는 것: 규칙 개정으로 판정이</text>
  <text x="328" y="140" font-size="11.5" fill="#0f172a">갈리는 입력이 있나</text>
  <text x="328" y="168" font-size="11.5" font-weight="700" fill="#0f172a">Z3 · z3_semantic_diff.py</text>
  <text x="328" y="192" font-size="11" fill="#334155">오늘 숫자 (12-25 오전)</text>
  <text x="328" y="210" font-size="11.5" fill="#b45309">규칙 17 · 개정 5 · 판정 변화 3/2/3/1/0</text>
  <text x="328" y="226" font-size="11.5" fill="#b45309">0.43~0.71초 · sha256 3회 동일</text>
  <text x="328" y="242" font-size="11.5" fill="#b45309">외부 전송 0 bytes · 자체 시험 82/82</text>
  <text x="328" y="268" font-size="11" fill="#334155">멈추는 곳</text>
  <text x="328" y="286" font-size="11" fill="#b45309">술어로 적은 범위까지</text>
  <text x="328" y="302" font-size="11" fill="#b45309">법령 해석·기준선의 옳음은 증명 밖</text>
  <text x="328" y="318" font-size="11" fill="#b45309">상수·가중치 모델은 사람이 정함</text>
  <rect x="604" y="72" width="272" height="324" rx="10" fill="#ffffff" stroke="#334155"/>
  <text x="618" y="98" font-size="13" font-weight="700" fill="#334155">3층 · 릴리스 게이트</text>
  <text x="618" y="122" font-size="11.5" fill="#0f172a">묻는 것: 이 단계가 전 단계를</text>
  <text x="618" y="140" font-size="11.5" fill="#0f172a">통과했나</text>
  <text x="618" y="168" font-size="11.5" font-weight="700" fill="#0f172a">Doc AI RAG Ops · NextSAST</text>
  <text x="618" y="192" font-size="11" fill="#334155">오늘 숫자</text>
  <text x="618" y="210" font-size="11.5" fill="#334155">93단계 PASS · 1,827 total · 1,824 passed</text>
  <text x="618" y="226" font-size="11.5" fill="#334155">3 skipped(통과 아님) · 커버리지 96.27%</text>
  <text x="618" y="242" font-size="11.5" fill="#334155">NextSAST 171룰 · 수집 시험 1,581 · 자체 시험 4/4</text>
  <text x="618" y="268" font-size="11" fill="#334155">멈추는 곳</text>
  <text x="618" y="286" font-size="11" fill="#b45309">통과가 계약의 옳음을 뜻하지 않음</text>
  <text x="618" y="302" font-size="11" fill="#b45309">시험이 놓친 실패 유형은 못 셈</text>
  <text x="618" y="318" font-size="11" fill="#b45309">건너뛴 시험은 세지 않음</text>
</svg>
<figcaption>그림 4. 세 층의 확인은 서로 다른 질문에 답한다. 아래 줄은 각 층이 멈추는 자리다.</figcaption>
</figure>

## 증명이 못 하는 것을 보고서에 적는다

세 층을 놓고 보면 각 층이 답하는 질문이 다르다. Rattle의 증명은 계약을 만족한다는 것까지 간다. Z3는 규칙 개정으로 판정이 갈리는 입력을 찾는다. 릴리스 게이트는 93단계가 전 단계를 통과했는지 센다. 어느 층도 계약 자체가 옳다는 것까지 증명하지 않는다.

우리 보고서에는 그래서 늘 숫자 옆에 조건이 붙는다. 측정 날짜와 명령, 건너뜀 수, 측정하지 못한 목표, 과잉으로 가린 건수까지 같은 표에 둔다. 12월 16일 민감정보 마스킹 벤치마크(300문서)에서는 계좌번호 재현율 100% 옆에 사업자번호 과잉 가림 227건과 분리되지 않은 계좌 누락 73건을 나란히 적었다. 재현율만 적으면 그 도구는 완벽해 보인다. 오탐과 미탐(FP/FN)을 함께 적어야 판정이 검토 가능한 것이 된다.

Rattle의 README는 "보안 감사 안 됨"을 첫 줄에 적었다. 우리는 그 문장을 Rattle의 약점으로 읽지 않는다. 무엇을 증명했고 무엇을 가정했는지 먼저 말해 주는 문서라서, 계약을 쓰는 사람이 검토할 자리를 정확히 남겨 준다.

계약을 누가 서명하는가. 이 질문에 기계는 답하지 않는다. Rattle의 저장소는 연구 프리뷰이고 프론트엔드는 신뢰 구간이고 계약은 사람이 검토한다. 그 세 문장을 보고서 맨 위에 적는 것이 오늘 우리가 Rattle을 읽고 남긴 방식이다.

---

**참고 자료**

- 영문판 — If a Machine Proves the AI's Code, What Is Still Left to Trust?: https://changgi.archives.ai.kr/blog/en/posts/rattle-formal-verification.html
- anthropics/rattle — https://github.com/anthropics/rattle
- The New Stack — Anthropic built a programming language to verify AI-generated code — but there's a catch: https://thenewstack.io/anthropic-rattle-verified-language/
- The Register — Anthropic's AI-first language rattles suspicious programmers: https://www.theregister.com/devops/2026/12/21/anthropics-ai-first-language-rattles-suspicious-programmers/5318058
- Anthropic — LLMs are making formal software verification feasible at a much larger scale (2026-10-22): https://www.anthropic.com/research/formal-verification
- 지난 글 — 규정을 바꾸면 무엇이 뒤집히는가 — Z3로 반례와 동등성 증명: https://changgi.archives.ai.kr/blog/posts/law-semantic-diff.html
- 지난 글 — 게이트 74단계를 지나며 알게 된 것: https://changgi.archives.ai.kr/blog/posts/agent-retro-failure-list.html
