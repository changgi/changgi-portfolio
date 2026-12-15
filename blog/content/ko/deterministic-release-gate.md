---
title: "같은 파일을 두 번 채점해도 점수가 같다는 걸 어떻게 증명하나"
slug: deterministic-release-gate
lang: ko
date: 2026-12-15
category: publicax
summary: "출품 전에 기계가 매긴 점수를 사람에게 내밀려면 점수만으로는 부족하다. 같은 파일이면 같은 점수가 나온다는 것, 검사·수정 제안·재검사가 실제로 일어났다는 것, 그 기록이 손대지 않았다는 것을 각각 증거로 만들어야 한다. 오늘 세 페이지를 채점하고 증적에 HMAC 서명을 붙여 변조 탐지까지 확인한 기록이다."
dek: "결정론은 비교로 확인한다. 같은 파일을 두 번 채점해 시각 필드를 뺀 JSON의 해시를 맞춰 보고, 증적은 단계마다 앞 단계 해시를 물고 이어지게 만든 뒤 HMAC-SHA256으로 서명한다. 점수 하나를 고쳐 보면 검증이 FAIL로 떨어진다."
tags: ["결정론", "감사 증적", "HMAC", "출품 게이트", "에이전트"]
og: /blog/og/deterministic-release-gate-ko.png
pair: /blog/en/posts/deterministic-release-gate.html
brief:
  question: "기계가 매긴 점수를 심사위원이나 감사자에게 근거로 내밀 수 있나?"
  answer: "같은 파일이면 같은 점수가 나온다는 것을 정규화 JSON 해시로 확인하고, 검사·수정·재검사 단계를 해시 사슬로 이어 HMAC-SHA256으로 서명한다. 점수를 한 번 고쳐 보면 검증이 FAIL로 떨어진다."
  audience:
    - "공모전·공공기관 제출물을 준비하는 기획·개발 담당"
    - "심사·감사에 근거 자료를 내야 하는 검토자"
    - "에이전트가 만든 결과를 검수하는 팀 리드"
  layers:
    - "1층 — 결정론"
    - "2층 — 범위"
    - "3층 — 서명된 증적"
---

출품 마감 전날, 기계가 매긴 점수 66.7점을 사람에게 보여 준다고 생각해 보자. 상대가 묻는 것은 점수가 아니다. "이 점수가 어제 것과 같은가", "검사가 실제로 돌았나", "그 기록을 누가 손대지 않았나"다. 세 질문에 각각 답이 있어야 점수가 근거가 된다.

이 글은 그 세 답을 만드는 도구 하나를 다룬다. `public-sector-gate`는 공공기관·공모전에 내는 웹앱을 세 관문으로 정적으로 판정하고, `evidence_chain`은 검사·수정 제안·재검사의 이력에 서명을 붙인다. 오늘 세 페이지를 채점하고, 같은 파일을 두 번 돌려 보고, 증적을 한 글자 고쳐 검증이 무너지는지까지 확인했다.

## 심사위원 앞에서 필요한 것은 이력이다

자동 채점 도구는 흔하다. 문제는 그 점수를 제3자에게 내미는 순간 생긴다. 점수를 매긴 코드가 바뀌었을 수도 있고, 같은 파일을 다시 돌렸을 때 66.7이 70.0이 될 수도 있고, 누군가 결과 파일의 숫자만 고쳐 놓았을 수도 있다. 어느 경우에도 "그때 66.7이었습니다"라는 말은 증거가 되지 못한다.

세 가지를 따로 만들어야 한다.

| 질문 | 필요한 증거 | 이 도구가 하는 일 |
|---|---|---|
| 같은 입력이면 같은 점수인가 | 두 번 돌린 결과의 비교 | 시각 필드를 뺀 JSON의 sha256 대조 |
| 검사가 실제로 돌았나 | 단계별 이력과 각 단계의 입력 | 검사 → 수정 제안 → 재검사, 단계마다 대상 파일 해시 |
| 기록이 손대지 않았나 | 서명과 사슬 | 앞 단계 해시를 물고 이어지는 HMAC-SHA256 |

첫 번째가 없으면 점수가 재현되지 않고, 두 번째가 없으면 결과만 있고 과정이 없으며, 세 번째가 없으면 과정을 신뢰할 이유가 없다.

## 세 관문은 서로 다른 것을 본다

판정은 정적이다. 네트워크를 쓰지 않고 HTML·Markdown 파일만 읽는다. 관문은 셋이고, 점수는 통과 수를 100으로 나눈 값이라 33.3·66.7·100 세 가지 중 하나로 떨어진다.

| 관문 | 무엇을 보나 | 실패하는 전형 |
|---|---|---|
| ① `frame` | 첫 화면 1,600자 안에 범용 행정 어휘와 Before→After 대조가 있는가 | 「○○기관 전용 ○○법 하네스」처럼 기관 이름으로만 열려 다른 부처 담당자가 남의 일로 읽는다 |
| ② `bench` | 정량 지표를 쓰면서 표본·측정 조건·한계를 같이 밝혔는가 | 「정밀도 100%」만 있고 무엇을 어떤 표본으로 쟀는지 없다 |
| ③ `offline` | 로컬 sLLM 이름과 0바이트 무전송 또는 루프백 근거가 있는가 | 「망분리 대응」이라고만 쓰고 어떻게 도는지 없다 |

<!--code:scripts/public_gate.py-->
```python
HERO_CHARS = 1600          # 첫 화면으로 볼 글자 수
...
def grade(score: float) -> str:
    return "A+" if score >= 95 else "A" if score >= 85 else "B" if score >= 75 else "C" if score >= 60 else "D"
...
score = round(100 * passed / len(results), 1)
```

점수가 세 값으로만 떨어지는 것은 설계다. 관문을 잘게 쪼개 87.3점 같은 값을 만들면, 그 소수점이 무엇을 뜻하는지 아무도 설명하지 못한다. 통과 관문 수와 등급, 그리고 **어느 관문이 왜 실패했는지**가 실질적인 정보다.

## 같은 파일, 같은 점수 — 비교로 확인한다

결정론을 코드 주석에 적어 두는 것으로는 부족하다. 같은 파일을 두 번 채점하고 결과를 비교했다. 두 번째 실행은 2초 뒤에 돌렸다.

| 항목 | 값 |
|---|---|
| 대상 | `changgi-portfolio/index.html` |
| 점수 | **66.7 (C)** · 통과 2/3 (실패: `frame`) |
| 첫 실행 시각 | 2026-12-15T09:25:14 |
| 둘째 실행 시각 | 2026-12-15T09:25:16 |
| `generated` 필드를 뺀 JSON의 sha256 | `0380c57f8bae692b…` (두 실행 동일, 951바이트) |

두 결과에서 실행 시각만 지우면 바이트 단위로 같아진다. 판정에 난수도 현재 시각도 관여하지 않는다는 뜻이고, 이 비교 자체가 다시 돌릴 수 있는 검사다.

## 게이트는 '통과'라고 말하지 않는다

여기서 되돌리기 어려운 일이 갈린다. 채점은 기계가 끝까지 할 수 있고, 출품·배포·게시는 사람이 누른다. 도구는 그 경계를 문장으로 표시한다.

<!--code:증적 엔진 — 결과 판정-->
```python
if after >= 95 and all(g["ok"] for g in rep2["gates"]):
    outcome = "resolved"
elif after > before:
    outcome = "improved-pending-human"
else:
    outcome = "pending-human" if plan else "unchanged"
```

오늘 66.7점 파일은 `pending-human`으로 떨어졌다. 통과하지 못한 관문이 남아 있고 고칠 틀이 제안되었다. 그 틀을 채우는 일은 사람이 한다는 뜻이다. 이 상태에서 보고서는 "검사 66.7 (C) → 재검사 66.7 (C) · 결과 pending-human"이라고 적는다. 초록으로 포장하지 않는다.

종료 코드도 같은 원칙을 따른다. `--gate`를 주면 실패한 관문이 있을 때 1을 돌려준다. 주지 않으면 안내용이라 0이다. 자동화 파이프라인은 `--gate`로 붙인다. 사람이 구경할 때는 결과만 본다.

<figure>
<svg viewBox="0 0 900 470" role="img" aria-label="도해: 검사, 수정 제안, 재검사 세 단계가 앞 단계의 해시를 물고 이어지고, 마지막에 HMAC-SHA256 서명이 붙는다. 검증은 사슬과 서명을 함께 확인하며, 어떤 단계의 점수를 고치면 검증이 FAIL로 떨어진다.">
  <defs>
    <marker id="ar4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#6b7280"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13" fill="#1f2937">
    <text x="24" y="34" font-size="12" font-weight="700">검사 이력 — 단계마다 앞 단계 해시를 문다</text>

    <rect x="24" y="52" width="180" height="86" rx="10" fill="#eef2ff" stroke="#6366f1"/>
    <text x="114" y="76" text-anchor="middle" font-weight="700">1 check</text>
    <text x="114" y="96" text-anchor="middle" font-size="11" fill="#4b5563">66.7 (C) · frame 실패</text>
    <text x="114" y="116" text-anchor="middle" font-size="11" fill="#64748b">hash 759e1ec0e0c5</text>

    <path d="M204 95 L244 95" stroke="#6b7280" marker-end="url(#ar4)"/>

    <rect x="250" y="52" width="180" height="86" rx="10" fill="#f9fafb" stroke="#d1d5db"/>
    <text x="340" y="76" text-anchor="middle" font-weight="700">2 fix</text>
    <text x="340" y="96" text-anchor="middle" font-size="11" fill="#4b5563">틀 1개 · 제안만</text>
    <text x="340" y="116" text-anchor="middle" font-size="11" fill="#64748b">hash 3b6d741109de</text>

    <path d="M430 95 L470 95" stroke="#6b7280" marker-end="url(#ar4)"/>

    <rect x="476" y="52" width="180" height="86" rx="10" fill="#f9fafb" stroke="#d1d5db"/>
    <text x="566" y="76" text-anchor="middle" font-weight="700">3 recheck</text>
    <text x="566" y="96" text-anchor="middle" font-size="11" fill="#4b5563">66.7 (C) · 같음</text>
    <text x="566" y="116" text-anchor="middle" font-size="11" fill="#64748b">hash 38c3879499a7</text>

    <path d="M656 95 L696 95" stroke="#6b7280" marker-end="url(#ar4)"/>

    <rect x="702" y="52" width="174" height="86" rx="10" fill="#ecfdf5" stroke="#10b981"/>
    <text x="789" y="76" text-anchor="middle" font-weight="700">서명</text>
    <text x="789" y="96" text-anchor="middle" font-size="11" fill="#4b5563">HMAC-SHA256</text>
    <text x="789" y="116" text-anchor="middle" font-size="11" fill="#64748b">키 지문 535de7e9…</text>

    <rect x="24" y="164" width="852" height="70" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="44" y="190" font-size="12" font-weight="700">검증은 사슬과 서명을 함께 본다</text>
    <text x="44" y="212" font-size="12" fill="#334155">① 각 단계의 prev 가 앞 단계 hash 와 같은가 ② 서명이 이 내용과 키로 다시 계산한 값과 같은가 (hmac.compare_digest)</text>

    <rect x="24" y="252" width="410" height="196" rx="10" fill="#ecfdf5" stroke="#10b981"/>
    <text x="44" y="278" font-size="12" font-weight="700">손대지 않은 증적</text>
    <text x="44" y="302" font-size="12" fill="#065f46">결과 PASS · 단계 3 · 키 지문 535de7e96003edb0</text>
    <text x="44" y="328" font-size="11" fill="#475569">검사 → 수정 제안 → 재검사</text>
    <text x="44" y="348" font-size="11" fill="#475569">결과: pending-human</text>
    <text x="44" y="374" font-size="11" fill="#475569">서명은 검사 이력에 붙고, 통과 주장에는 붙지 않는다</text>
    <text x="44" y="404" font-size="12" fill="#065f46">exit 0</text>

    <rect x="466" y="252" width="410" height="196" rx="10" fill="#fef2f2" stroke="#ef4444"/>
    <text x="486" y="278" font-size="12" font-weight="700">점수 한 칸을 95.0으로 고친 증적</text>
    <text x="486" y="302" font-size="12" fill="#991b1b">결과 FAIL · 단계 3</text>
    <text x="486" y="328" font-size="11" fill="#7f1d1d">✗ check: 내용이 변조되었다</text>
    <text x="486" y="348" font-size="11" fill="#7f1d1d">✗ 서명이 맞지 않다 — 증적이나 키가 바뀌었다</text>
    <text x="486" y="374" font-size="11" fill="#475569">어느 단계가 깨졌는지 이름으로 알려 준다</text>
    <text x="486" y="404" font-size="12" fill="#991b1b">exit 1</text>
  </g>
</svg>
<figcaption>검사·수정 제안·재검사가 해시로 이어지고 HMAC 서명이 붙는다. 숫자 한 칸을 고치면 어느 단계가 깨졌는지 이름으로 나온다.</figcaption>
</figure>

## 한 글자만 고쳐도 서명이 깨진다

증적 파일은 사람이 읽는 JSON이다. 손으로 고칠 수 있다는 뜻이다. 고칠 수 있으면 검증해야 한다. 검증은 두 겹이다. 각 단계가 앞 단계의 해시를 물고 있는지 확인한다. 서명을 다시 계산해 `hmac.compare_digest`로 대조한다.

<!--code:scripts/evidence_chain.py-->
```python
def verify(evidence_path: Path, key_path: str | None) -> tuple[bool, list[str]]:
    prev = ""
    for step in doc.get("steps", []):
        if step.get("prev") != prev:
            problems.append(f"{step.get('name')}: 사슬이 끊겼다")
        prev = step.get("hash", "")
    key_file = Path(key_path) if key_path else evidence_path.parent / "evidence.key"
    expect = sign(payload, key_file.read_bytes())
    if not hmac.compare_digest(expect, doc.get("signature", {}).get("value", "")):
        problems.append("서명이 맞지 않다 — 증적이나 키가 바뀌었다")
```

실제로 첫 단계의 점수를 66.7에서 95.0으로 바꿔 보았다. 검증 결과는 FAIL, 종료 코드 1이었다. 메시지는 두 줄이었다 — `check: 내용이 변조되었다`, `서명이 맞지 않다 — 증적이나 키가 바뀌었다`. 사슬 검사만으로 잡히지 않는 변조도 서명이 잡는다. 서명만으로는 어느 단계인지 알 수 없는 것을 사슬이 알려 준다.

키 파일 `evidence.key`는 증적 폴더에 32바이트로 생기고 권한은 소유자 읽기·쓰기(0600)다. 키를 잃으면 기존 증적은 검증할 수 없다. 키가 바뀌면 키 지문이 달라진다. 지문을 보고서에 같이 적는 이유가 여기 있다.

## 범위 밖 페이지가 0.0점일 때

오늘 세 페이지를 채점했다.

| 페이지 | 점수 | 통과 | 실패한 관문 |
|---|---|---|---|
| 포트폴리오 첫 화면 | **66.7 (C)** | 2/3 | `frame` — 첫 화면에 Before→After 대조가 없다 |
| 블로그 글 한 편(zero-leak) | **33.3 (D)** | 1/3 | `frame` · `bench` |
| 문서고 플러그인 안내 | **0.0 (D)** | 0/3 | 셋 다 |

0.0점을 페이지의 결함으로 읽을 이유가 없다. 그 셋은 이미 공개된 문서·안내 페이지다. 공공기관 제출물로 만든 것이 아니다. 첫 화면에 기관 이름이 있고 Before→After가 없는 것은 정상이다. 정량 벤치마크 표가 없는 것도, 로컬 sLLM 이야기가 없는 것도 정상이다.

게이트를 잘못 댄 쪽이 문제다. 이 구분을 하지 않으면 자동 채점은 두 방향으로 망가진다. 범위 밖 페이지를 0점으로 만들어 사람을 놀라게 하거나, 모든 페이지가 통과하도록 기준을 무디게 만든다. 둘 다 점수를 잃는 쪽으로 끝난다.

그래서 게이트에는 언제 쓰는지를 함께 적는다. 대상은 출품·심사용으로 만든 첫 화면이다. `--allow-missing offline`처럼 관문 하나를 건너뛰는 옵션은 사유와 함께 건너뛴 사실을 증적에 남긴다. 건너뛴 것도 기록이다.

## 오늘 다시 잰 값

| 항목 | 값 |
|---|---|
| 판정 회귀 시험 | **17검사 전부 통과** |
| 증적 회귀 시험 | **6검사 통과** (0.294초) |
| 결정론 | `generated` 제외 JSON sha256 동일 · 두 실행 951바이트 |
| 증적 단계 | 3단계 · 사슬 3개 해시 |
| 서명 | HMAC-SHA256 · 키 지문 `535de7e96003edb0` |
| 변조 탐지 | 점수 1칸 변경 → FAIL · 종료 코드 1 |

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측 — 2026-12-15 09시 25분</span>

- 채점 세 번, 증적 두 번(원본·변조본 검증), 회귀 시험 두 벌을 같은 시각대에 돌렸다.
- 네트워크 요청은 0건이다. 판정도 검증도 로컬 파일만 읽는다.
- 키 지문은 실행마다 새로 만든 키에서 나온 값이라, 다른 폴더에서 다시 돌리면 달라진다.
</aside>

## 이 구조가 하지 않는 것

첫 화면이 실제로 설득력 있는지는 판정하지 않는다. 어휘와 대조 구조의 유무를 볼 뿐이다. 그 문장이 좋은지는 사람이 읽어야 한다. 정량 지표의 숫자가 맞는지도 검사하지 않는다. 표본과 조건이 함께 적혔는지만 본다. 표에 적힌 정밀도가 틀렸다면 게이트는 통과시킨다. 그 거짓은 다른 사람이 잡는다.

증적도 마찬가지다. 서명이 보증하는 범위는 그 파일이 이 키로 서명된 뒤 바뀌지 않았다는 데까지다. 그래서 증적 파일 첫머리에 그렇게 적어 둔다. 증적이 남기는 것은 통과 주장이 아닌 검사 이력이다.

이 도구가 값어치를 하는 자리는 점수를 올리는 순간보다 점수를 누군가에게 설명하는 자리다. 66.7이 어제와 같다는 것, 세 단계가 실제로 돌았다는 것, 그 기록을 내가 손대지 않았다는 것을 각각 따로 보여 줄 수 있으면 66.7은 변명으로 끝나지 않고 근거가 된다.

<aside class="callout" markdown="1">
<span class="callout__label">확인할 수 있는 주소</span>

- 게이트·증적 엔진 — https://github.com/changgi/ai-dev-toolkit/tree/main/skills/public-sector-gate
- 판정 규칙과 회귀 시험 — https://github.com/changgi/ai-dev-toolkit/tree/main/skills/public-sector-gate/tests
- 채점 대상 예시 — https://changgi.archives.ai.kr/
</aside>

*이 글의 점수·해시·지문은 2026년 12월 15일 09시 25분(한국시간)에 로컬에서 실행해 확인했다. 결정론 비교는 실행 시각 필드를 제외한 JSON을 정렬 직렬화해 해시한 값이다. 파일이 바뀌면 같은 페이지도 다른 점수가 나오므로, 수치를 인용하기 전에 다시 채점하는 편이 좋다.*
