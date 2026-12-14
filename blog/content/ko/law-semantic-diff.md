---
title: "규정을 바꾸면 무엇이 뒤집히는가 — Z3로 반례를 찾고 '바뀌지 않음'을 증명한 기록"
slug: law-semantic-diff
lang: ko
date: 2026-12-14
category: publicax
summary: "기준금액을 천만 원에서 이천만 원으로 올리면 어떤 거래가 감시 밖으로 나가는가. 표본 몇 건으로 짐작하던 일을 형식 술어와 Z3로 옮겼다. 탐지 규칙 16개·개정 5종, 처분 판정 3갈래·개정 4종을 오늘 다시 돌려 잰 값과, '바뀌지 않음'을 증명하는 unsat의 뜻을 적는다."
dek: "개정 영향 분석의 함정은 표본에 없는 사각지대다. 돌려 본 몇 건에 걸리지 않은 구간은 아무도 보지 못한다. 술어를 데이터로 만들고 두 술어가 갈리는 입력의 집합을 SMT로 확인하면, 반례는 계산되고 동등성은 증명된다."
tags: ["Z3", "형식검증", "법령 개정", "기록관리", "SMT"]
og: /blog/og/lawdiff-ko.png
pair: /blog/en/posts/law-semantic-diff.html
brief:
  question: "기준금액을 천만 원에서 이천만 원으로 올리면 어떤 거래가 감시 밖으로 나가는가?"
  answer: "표본으로는 답할 수 없어 술어를 데이터로 만들고 Z3에 물었다. 탐지 규칙 16개·개정 5종, 처분 판정 3갈래·개정 4종에서 반례와 '없음'의 증명을 함께 받았다."
  audience:
    - "법령·규정 개정의 영향을 분석하는 기획 담당"
    - "탐지 규칙을 운영하는 금융 IT 담당자"
    - "표본 검증의 한계를 설명해야 하는 검토자"
  layers:
    - "1층 — 술어"
    - "2층 — 반례"
    - "3층 — 동등성 증명"
---

2026년 12월, 금융정보분석원(FIU) 전 직원 대상 생성형 AI 특강을 준비하면서 계속 걸렸던 문장이 있다. "기준금액 이상 거래는 보고한다." 규정집에서 이 문장은 한 줄이다. 그런데 이 한 줄 위에 탐지 규칙 16개가 서 있고 기준금액을 천만 원에서 이천만 원으로 올리면 **어떤 규칙이 어떤 거래에서 조용히 꺼지는지** 아무도 한 번에 답하지 못한다.

지금까지의 방법은 표본이었다. 실제 데이터 몇 건을 돌려 보고 "이 정도면 괜찮겠지"로 끝냈다. 표본에 걸린 것은 보이고 표본에 없던 것은 보이지 않는다. 개정 영향 분석에서 가장 위험한 것은 틀린 답이 아니라 **질문되지 않은 구간**이다.

그래서 규정을 **형식 술어**로 옮기고 개정 전후 두 술어를 SMT 솔버(Z3)로 비교하는 도구를 만들었다. 이름은 `law-semantic-diff`. 원형은 공개 프로젝트 `serithemage/law-semantic-diff`(Apache-2.0)의 발상이고 우리 업무 규정 세 곳에 이식했다.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">이 글의 전제</span>

이 도구는 **법률 자문기가 아니다.** 조문 문언의 해석("합당한 근거", "상당한 이유")은 사람이 한다. 이 도구가 답하는 질문은 하나다 — **"기준을 이렇게 바꾸면, 같은 입력에서 판정이 갈리는 사례가 존재하는가?"** 그 답은 `있다(반례 제시)` 또는 `없다(증명)` 둘 중 하나이고 둘 다 기계적으로 확인된다.
</aside>

## 판정은 세 갈래다

개정 전 술어를 `old`, 개정 후 술어를 `new`라고 하면, 판정이 갈리는 입력의 집합은 다음과 같다.

<!--code:판정이 갈리는 입력-->
```text
(old ∧ ¬new) ∨ (new ∧ ¬old)
```

이 식이 만족 가능(sat)하면 그 입력이 반례다. 만족 불가능(unsat)하면 **"갈리는 입력이 없다"는 증명**이다. 여기서 세 번째 갈래가 나온다. 술어 하나만 놓고 봤을 때 도메인 안에서 아예 발동할 수 없는 경우 — 임계값을 잘못 옮겨 만든 **죽은 규칙**이다.

| 판정 | 뜻 | 근거 |
|---|---|---|
| **판정 변화** | 개정 전후로 발동/미발동이 뒤집히는 입력이 있다 | Z3 `sat` + 경계 반례 제시 |
| **명세상 동등** | 그런 입력이 없다 | Z3 `unsat` — 반례 없음의 증명 |
| **검토 필요** | 한쪽 술어가 도메인 안에서 발동 불가(죽은 규칙) | 술어 단독 `unsat` |

세 번째 갈래가 실무에서 가장 자주 나를 구했다. 사람이 쓴 임계값은 조용히 모순을 만든다. 예를 들어 "최소 30년 이상이면서 20년 미만" 같은 술어는 아무 입력에서도 발동하지 않는다. 그런 규칙은 시험에서 실패하지 않는다. **아무것도 잡지 않을 뿐, 잘 도는 것처럼 보인다.**

## 술어는 데이터이고, 코드가 아니다

명세 파일은 JSON이다. 규칙마다 술어 한 줄과 변수 도메인, 기준값 이름을 적는다.

<!--code:spec.example.json (축약)-->
```json
{
  "defaults": { "min_age": 18, "report_threshold": 1000000 },
  "vars": {
    "age": { "type": "int", "min": 15, "max": 30, "unit": "세", "label": "나이" },
    "income": { "type": "int", "min": 0, "max": 5000000, "unit": "원" }
  },
  "rules": [{
    "id": "R_ELIGIBLE", "name": "지원금 자격",
    "vars": ["age", "income", "years_resident"],
    "predicate": "age >= min_age and income <= max_income and years_resident >= min_years_resident",
    "laws": ["가상복지법 제5조"]
  }]
}
```

중요한 것은 술어가 **평가되는 방식**이다. 파이썬 `ast`로 파싱한 뒤, 허용 노드(And/Or/Not/비교/사칙연산)만 해석한다. 모르는 이름이 나오면 즉시 예외를 던진다. 명세 파일이 곧 코드가 되어 `import os`를 부르는 일은 구조적으로 불가능하다.

<!--code:scripts/z3_diff.py — 술어 해석-->
```python
if isinstance(node, ast.Name):
    if node.id in consts:            # 기준값 이름 → 상수
        return consts[node.id]
    if node.id in env:               # 변수 → z3 상수
        return num(env[node.id])
    raise KeyError(f"술어식이 모르는 이름을 씁니다: {node.id}")
raise ValueError(f"해석할 수 없는 구문: {type(node).__name__}")
```

그리고 판정 본체는 짧다. 죽은 규칙 검사 → 갈리는 입력의 만족성 검사 → 통과하면 경계 격자에서 반례를 고른다.

<!--code:scripts/z3_diff.py (skills/law-semantic-diff)-->

```python
def satisfiable(f):
    s = Solver(); s.add(*dom); s.add(f)
    return s.check() == sat

res["fireable_old"] = satisfiable(old_f)
res["fireable_new"] = satisfiable(new_f)
if not res["fireable_old"] or not res["fireable_new"]:
    res["verdict"] = "검토 필요"          # 죽은 규칙
    return res

s = Solver(); s.add(*dom)
s.add(Or(And(old_f, Not(new_f)), And(new_f, Not(old_f))))
if s.check() != sat:
    res["verdict"] = "명세상 동등"        # 반례 없음의 증명
    return res
res["verdict"] = "판정 변화"              # 반례를 경계 격자에서 고른다
```

<figure>
<svg viewBox="0 0 900 470" role="img" aria-label="도해: 개정 전 술어와 개정 후 술어를 Z3에 넣어 갈리는 입력을 찾는다. 만족하면 판정 변화와 경계 반례, 불만족이면 동등성 증명, 한쪽 술어가 발동 불가면 죽은 규칙으로 판정한다. 오른쪽은 기준금액을 천만 원에서 이천만 원으로 올릴 때 900만 원에서 1000만 원 구간이 감시 밖으로 나가는 모습을 보여 준다.">
  <defs>
    <marker id="ar3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#8a5715"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13">
    <rect x="20" y="20" width="860" height="430" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="40" y="48" font-size="12" letter-spacing="2" fill="#8a5715">PREDICATE → SMT → THREE VERDICTS</text>

    <rect x="40" y="70" width="150" height="54" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="54" y="94" font-weight="600">개정 전 술어</text>
    <text x="54" y="114" font-size="12" fill="#6d6455">old (JSON)</text>

    <rect x="40" y="140" width="150" height="54" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="54" y="164" font-weight="600">개정 후 술어</text>
    <text x="54" y="184" font-size="12" fill="#6d6455">new (값만 교체)</text>

    <rect x="230" y="90" width="200" height="84" fill="#e2efe7" stroke="#1d6444"/>
    <text x="244" y="114" font-weight="600" fill="#1d6444">갈리는 입력</text>
    <text x="244" y="136" font-size="12" fill="#3c362b">(old ∧ ¬new) ∨</text>
    <text x="244" y="154" font-size="12" fill="#3c362b">(new ∧ ¬old)</text>
    <text x="244" y="168" font-size="11" fill="#6d6455">경계 격자 · 결정적</text>

    <rect x="470" y="58" width="390" height="60" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="484" y="80" font-weight="600">판정 변화 — sat</text>
    <text x="484" y="100" font-size="12" fill="#6d6455">반례: 9,000,000원 · 2회 → 개정 전 경보 · 개정 후 정상</text>

    <rect x="470" y="128" width="390" height="60" fill="#e2efe7" stroke="#1d6444"/>
    <text x="484" y="150" font-weight="600" fill="#1d6444">명세상 동등 — unsat</text>
    <text x="484" y="170" font-size="12" fill="#3c362b">“갈리는 입력이 없음”을 증명. 전수 증명이다</text>

    <rect x="470" y="198" width="390" height="60" fill="#f6e6e2" stroke="#8f4232"/>
    <text x="484" y="220" font-weight="600" fill="#8f4232">검토 필요 — 술어 단독 unsat</text>
    <text x="484" y="240" font-size="12" fill="#3c362b">죽은 규칙: 시험은 통과하지만 아무것도 잡지 않는다</text>

    <path d="M190 97 H228" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar3)"/>
    <path d="M190 167 H210 V132 H228" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar3)"/>
    <path d="M430 110 H468" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar3)"/>
    <path d="M430 130 H450 V158 H468" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar3)"/>
    <path d="M430 150 H450 V228 H468" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar3)"/>

    <text x="40" y="300" font-size="12" letter-spacing="2" fill="#8a5715">CTR 기준금액 1,000만 → 2,000만 원 — 감시 구간이 오른쪽으로 밀린다</text>

    <text x="40" y="331" font-size="12" fill="#3c362b">개정 전</text>
    <rect x="110" y="316" width="750" height="22" fill="#e9e2d3" stroke="#d3c6ae"/>
    <rect x="360" y="316" width="500" height="22" fill="#e2efe7" stroke="#1d6444"/>
    <text x="372" y="331" font-size="11" fill="#1d6444">경보 · 보고 대상</text>

    <text x="40" y="361" font-size="12" fill="#3c362b">개정 후</text>
    <rect x="110" y="346" width="750" height="22" fill="#e9e2d3" stroke="#d3c6ae"/>
    <rect x="360" y="346" width="250" height="22" fill="#f6e6e2" stroke="#8f4232"/>
    <text x="372" y="361" font-size="11" fill="#8f4232">감시 밖</text>
    <rect x="610" y="346" width="250" height="22" fill="#e2efe7" stroke="#1d6444"/>
    <text x="622" y="361" font-size="11" fill="#1d6444">경보</text>

    <text x="110" y="386" font-size="11" fill="#6d6455" text-anchor="middle">0</text>
    <text x="360" y="386" font-size="11" fill="#6d6455" text-anchor="middle">1,000만</text>
    <text x="610" y="386" font-size="11" fill="#6d6455" text-anchor="middle">2,000만</text>
    <text x="852" y="386" font-size="11" fill="#6d6455" text-anchor="middle">3,000만 원</text>

    <text x="40" y="410" font-size="12" fill="#8f4232">1,000만 ~ 2,000만 구간이 통째로 감시 밖으로 나간다 — 900만 원 · 2회는 이제 정상(탐지 누락)</text>
    <text x="40" y="432" font-size="12" fill="#1d6444">반면 새 임계 근처를 겨냥한 1,800만 원 · 2회는 새로 걸린다(신규 포착)</text>
  </g>
</svg>
<figcaption>그림 1. 판정 세 갈래와, 임계값을 올릴 때 실제로 움직이는 감시 구간. 반례는 Z3가 만족성을 확인한 뒤 경계 격자에서 결정적으로 고른다.</figcaption>
</figure>

## 실측 1 — 탐지 규칙 16개, 개정 5종

첫 이식처는 FIU 업무 하네스다. 이상거래 탐지 규칙 R1~R13을 16개 술어로 옮기고(일부 규칙이 여러 변형을 가진다), 가상 개정안 5종을 돌렸다. 오늘 다시 실행한 결과다.

| 개정안 | 판정 변화 | 명세상 동등 | 검토 필요 |
|---|---:|---:|---:|
| `ctr_20m` — CTR 기준금액 1,000만 → 2,000만 원 | **3** | 13 | 0 |
| `split_tighten` — 분할 탐지 30분·3회 → 15분·4회 | **3** | 13 | 0 |
| `near_ctr_ratio_95` — 임계 근접 비율 90% → 95% | **2** | 14 | 0 |
| `travel_rule_500k` — 가상자산 정보제공 100만 → 50만 원 | **1** | 15 | 0 |
| `no_change` — 대조군(값 그대로) | **0** | 16 | 0 |

마지막 줄이 이 표의 안전장치다. **아무것도 바꾸지 않은 개정안에서 0건이 나와야** 도구를 믿을 수 있다. 대조군이 0이 아니면 그 도구는 잡음을 재고 있는 것이다.

`ctr_20m`의 반례 셋은 이렇게 나왔다.

<!--code:실행 출력 — ctr_20m-->
```text
[판정 변화] R4_CTR_THRESHOLD_HUGGING — CTR 임계 직하 분할
   반례 1: 9,000,000원 (900만원) · 2회
     개정 전 경보 → 개정 후 정상  (탐지 누락)
   반례 2: 18,000,000원 (1,800만원) · 2회
     개정 전 정상 → 개정 후 경보  (신규 포착)
   반례 3: 9,999,999원 (1,000만원) · 2회
     개정 전 경보 → 개정 후 정상  (탐지 누락)
```

이 숫자들이 표본에서 나왔다면 우연이다. 여기서는 **경계에서 나왔다.** 반례 생성기는 임계값 자체, 임계값 ±1, ±1만 원, 도메인 끝을 차례로 훑는다. 그래서 900만 원(임계값의 90% 지점), 999만 9,999원(임계값 −1원), 1,800만 원(새 임계값의 90% 지점)이 나온다. 사람이 표본을 돌려서는 이 세 점을 동시에 맞히기 어렵다.

`travel_rule_500k`는 방향이 반대다. 기준을 절반으로 내리면 50만 원짜리 1건과 99만 원짜리 1건이 새로 걸린다(신규 포착). 규정을 완화하면 탐지가 늘고 규정을 강화하면 탐지가 줄어든다는 직관이 숫자로 확인되는 셈이다.

같은 저장소의 회귀 시험은 **74건 전부 통과**했다(실패 0). 이 중에는 술어 화이트리스트, 대조군, 결정성, 0바이트 정적 검사, 그래프 최신성, 브라우저 데모 페이지의 원천 일치까지 들어 있다.

## 실측 2 — 처분 판정 3갈래, 개정 4종

두 번째 이식처는 기록물 처분 도구다. 판정은 세 갈래 — 이관 / 평가심의 / 보류 — 이고 세 갈래는 보존기간·법정 최소기준 51종·영구 여부·비밀 여부·시행령 부칙 위에 서 있다.

| 개정안 | 판정 변화 | 명세상 동등 | 검토 필요 |
|---|---:|---:|---:|
| `legal_min_up` — 법정 최소 하한 1년 → 10년 | **3** | 0 | 0 |
| `long_20y` — 이관 대상 30년 → 20년 | **2** | 1 | 0 |
| `classified_release` — 비밀기록물 자동 보류 해제 (위험 대조군) | **1** | 2 | 0 |
| `no_change` — 대조군 | **0** | 3 | 0 |

`long_20y`의 반례는 실무 문장으로 바로 읽힌다.

<!--code:실행 출력 — long_20y-->
```text
[판정 변화] D1_TRANSFER — 이관 — 영구기록물관리기관으로
   반례 1: 보존기간 20년 · 법정최소 1년 · 영구 아니오 · 준영구 아니오 · 비밀 아니오
     개정 전 비해당 → 개정 후 해당  (해당 포함)
[판정 변화] D3_REVIEW — 평가심의 — 폐기 또는 보존 재책정
   반례 1: (같은 기록)
     개정 전 해당 → 개정 후 비해당  (해당 제외)
```

보존기간 20년짜리 기록물은 종전에 평가심의(사실상 폐기 검토)로 갔지만 이관 기준을 20년으로 내리면 이관 대상이 된다. **이관 물량과 이관 연도 계획이 그만큼 늘어난다**는 뜻이다. 같은 계산이 "30년·준영구·영구 기록물은 영향 없다"도 함께 보여 준다. 영향이 없는 쪽을 아는 것이 영향이 있는 쪽만 아는 것보다 실무에서 유용하다.

`classified_release`는 일부러 넣은 **위험 대조군**이다. "비밀기록물은 자동으로 보류한다"를 끄면 판정 변화가 1건 나온다. 위험한 개정이 위험하다고 계산되는지 확인하지 않으면, 이 도구는 위험을 걸러내지 못하고 안전한 개정만 통과시키는 계산기가 된다.

## 결정성 — 같은 개정안이면 같은 반례

감사 로그로 쓰려면 같은 입력에 같은 출력이 나와야 한다. Z3의 모델을 그대로 반례로 쓰면 실행마다 값이 달라진다. 그래서 판정만 Z3가 하고 **반례는 경계 격자를 결정적으로 훑어** 고른다.

오늘 같은 실행을 세 번 반복했다.

| 도구 | 규칙·개정 | 실행 시간 (3회) | 결과 sha256 |
|---|---|---|---|
| FIU 하네스 | 16규칙 × 5개정안 | 0.93s · 0.71s · 0.62s | `2b1a31b8cbf936f2…` (3회 동일) |
| 기록물 처분 | 3갈래 × 4개정안 | 0.50s · 0.49s · 0.47s | `e8be17c307eb6c6d…` (3회 동일) |
| 범용 스킬(예시) | 2규칙 × 3개정안 | 게이트 실행 | `f9611e0aa7c3058b…` (게이트 ③이 대조) |

Z3는 5.5.0을 로컬 프로세스로 쓴다. 16개 규칙에 개정 5종을 모두 돌리는 데 1초가 안 걸린다. 이 속도가 중요한 이유는 성능이 아니라 **습관**이다. 개정안을 하나 만들 때마다 1초면 확인할 수 있으면, 사람은 확인을 건너뛰지 않는다. 30분 걸리는 검사는 결국 마감 전날 한 번 돌리고 만다.

## 조문 인용 그래프 — 어느 규칙이 어느 조문에 매달려 있는가

판정만으로는 부족하다. "이 조문을 고치면 어느 규칙이 흔들리는가"를 기계가 따라갈 수 있어야 한다. 그래서 조문 인용을 정규식으로 뽑아 그래프를 만든다. 오늘 다시 만든 값이다.

| 대상 | 노드 | 간선 | 구성 | 미해결 |
|---|---:|---:|---|---:|
| FIU 하네스 (7대 법령·4규정 ↔ 16규칙) | **90** | **136** | 인용 73 · 규칙연결 36 · 법령교차 3 | 0 |
| 기록물 처분 (법령·51종 기준 ↔ 13도구) | **137** | **130** | 인용 15 · 기준 63 | — |
| 범용 스킬 예시 | 11 | 14 | 인용 9 | 0 |

<!--code:실행 출력 — build_law_graph.py --impact-->
```text
$ python3 scripts/build_law_graph.py --impact "SFIA 제4조의2"
{
  "node": "SFIA:제4조의2",
  "rules_direct": ["R12_CTR_LATE_REPORT", "R1_STRUCTURING_CASH",
                   "R4_CTR_THRESHOLD_HUGGING", "R5_NEAR_THRESHOLD_SINGLE"],
  "rules_via_articles": [],
  "upstream_articles": ["SFIA:제10조의2", "SFIA:제17조", "SFIA:제3조", "SFIA:제4조", …]
}
```

여기서 지킨 규칙이 하나 있다. **해석하지 못한 참조는 `unresolved`로 남기고 없는 연결을 만들지 않는다.** 정규식이 못 읽는 인용을 그럴듯하게 이어 붙이면 그래프는 예뻐지고 영향 분석은 틀린다. 기록물 처분 쪽은 판정하지 않는 조회 도구 8개를 그래프의 판정 도구 수에서 뺐다(13개 중 5개만 판정).

## 바깥으로 나가는 바이트는 0

이 도구들은 공공기관 자료를 다룬다. 그래서 Z3를 API로 부르지 않고 로컬 프로세스로만 쓴다. 엔진과 그래프 빌더에 네트워크 모듈이 없고 외부 URL도 없다는 것을 **정적 검사가** 확인한다.

<!--code:게이트 출력 — verify.sh ⑤-->
```text
⑤ 0바이트 정적 검사 — 네트워크 모듈 없음 · 외부 URL 없음
  ✓ 네트워크 모듈 0 · 외부 URL 0
```

브라우저 데모도 같은 원칙이다. FIU 하네스의 `semantic-diff.html`은 같은 술어와 같은 경계 격자를 페이지 안에 심어 두고 브라우저에서 즉시 재계산한다. 외부 스크립트·폰트 참조 0건을 시험이 확인하고 페이지의 데이터가 원천 파일과 일치하는지도 `--check`로 대조한다.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측 — 2026-12-14 다시 실행</span>

- 범용 스킬 게이트: 단위 **12/12**, 예시 3종 판정, 결정성 대조, 그래프 11노드·14간선, 0바이트 검사 — **5개 항목 전부 통과**.
- FIU 하네스: 회귀 **74/74**(실패 0) · 개정 5종 판정 위 표와 일치 · 그래프 90노드·136간선.
- 기록물 처분: 정적 시험 **22/22** · 개정 4종 판정 위 표와 일치 · 그래프 137노드·130간선.
- 실행 시간 3회 반복, 세 번 모두 같은 sha256. Z3 5.5.0, 전부 로컬.
</aside>

## 이 도구가 하지 않는 것

- **법률 자문이 아니다.** 조문 해석은 사람이 한다. 이 도구는 "바꾸면 무엇이 뒤집히는가"만 답한다.
- **판정을 대체하지 않는다.** 실무 판정은 여전히 원래 업무 코드가 한다. 이 도구는 개정 *전에* 영향 범위를 재는 도구다.
- **명세가 틀리면 답도 틀린다.** 술어를 잘못 옮기면 Z3는 잘못된 술어를 정확하게 계산한다. 그래서 명세와 원 조문을 나란히 두고 사람이 검토하는 절차가 필요하다.
- **죽은 규칙을 찾아 주지만, 고쳐 주지는 않는다.** "검토 필요"는 임계값이 모순이라는 신호이고, 어느 쪽을 고칠지는 규정 담당자가 정한다.
- **오늘 돌린 개정안은 전부 가상이다.** 실제 시행령 개정안으로 다시 돌리는 것이 다음 단계다.

이 도구가 내놓는 답에는 두 형태가 있다. "여기, 이 입력에서 뒤집힙니다" 또는 "뒤집히는 입력은 없습니다 — 증명했습니다". 두 번째 답을 낼 수 있다는 것이 이 도구의 쓸모다. 표본 몇 건으로는 절대 도달할 수 없는 답이고 규정을 고치는 사람이 가장 필요로 하는 답이다.

<aside class="callout" markdown="1">
<span class="callout__label">확인할 수 있는 주소</span>

- 범용 스킬(명세·개정안·게이트) — https://github.com/changgi/ai-dev-toolkit/tree/main/skills/law-semantic-diff
- FIU 하네스 이식본 — https://github.com/changgi/kofiu-harness
- 기록물 처분 이식본 — https://github.com/changgi/archive-bm-tools
- 원형 프로젝트 — https://github.com/serithemage/law-semantic-diff (Apache-2.0)
</aside>

*이 글의 판정·반례·노드·간선 수치는 2026년 12월 14일 세 저장소에서 직접 실행해 확인한 값이다. 실행 환경은 Python 3.12 · z3-solver 5.5.0이며, 모든 계산은 로컬에서 이루어졌다. 개정안은 모두 가상이며 실제 법령 해석이 아니다.*
