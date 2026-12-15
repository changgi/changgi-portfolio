---
title: "기관이 429를 돌려주면 우리 테스트는 그걸 우리 버그로 셉니다"
slug: channel-failure-attribution
lang: ko
date: 2026-12-15
category: architecture
summary: "43개 문서고를 한 검색어로 부르는 게이트웨이의 회귀 시험 181건을 오늘 다시 돌렸다. 통과 156·기관 차단 7·경고 13·오류 5였고, 오류 5건은 전부 한 기관이 돌려준 HTTP 429였다. 기관 거부와 일시 지연과 우리 회귀를 어떻게 갈라 세는지, 그리고 그 분류가 아직 429를 놓치는 자리를 적는다."
dek: "실패를 세 갈래로 나눠도, 세 갈래 목록에 없는 응답은 결국 '우리 잘못' 칸으로 떨어진다. 오늘 181건을 돌려 그 자리를 하나 찾았다. 같은 서버가 현황판에서는 그 실패를 '일시 조회 불가 · 0건 아님'으로 적고, 도구는 'Error: HTTP 429' 열다섯 바이트로 돌려준다."
tags: ["MCP", "회귀시험", "관측성", "공공데이터", "장애 분류"]
og: /blog/og/channel-failure-attribution-ko.png
pair: /blog/en/posts/channel-failure-attribution.html
brief:
  question: "회귀 시험에 빨간불이 켜졌을 때, 그게 우리 코드 탓인지 기관 탓인지 어떻게 가르나?"
  answer: "기관 거부·일시 지연·우리 회귀를 세 갈래로 나눠 세고, 차단 중에도 응답 크기와 금지 패턴과 JSON은 그대로 검사한다. 오늘 181건은 통과 156·기관 차단 7·경고 13·오류 5였고, 오류 5건은 전부 같은 기관의 429였다."
  audience:
    - "외부 API를 여러 곳 묶어 쓰는 서비스 운영자"
    - "회귀 시험의 빨간불을 매일 판정하는 개발자"
    - "공공 데이터 연계를 맡은 SI·기획 담당"
  layers:
    - "1층 — 실패의 세 갈래"
    - "2층 — 12초 예산"
    - "3층 — 오늘의 181건"
---

2026년 12월 15일 아침, 43개 문서고를 한 검색어로 부르는 게이트웨이의 회귀 시험 181건을 다시 돌렸다. 빨간불이 다섯 개 켜졌다. 로그를 열어 보니 다섯 건 모두 같은 도구, 같은 기관이었고 본문은 `Error: HTTP 429` 열다섯 바이트였다.

파서를 뜯어볼 일이 아니었다. 기관이 우리 요청을 잠시 막았다. 우리가 고칠 것은 그 사실을 적는 문장이었다. 그런데 그날 시험은 그 다섯 건을 우리 회귀로 셌다.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">이 글의 범위</span>

수치는 2026년 12월 15일 09시(한국시간)에 다시 잰 값이다. 대상은 공개 원격 MCP 서버 `korea-archive-mcp`(43채널 통합검색)와 그 골든 회귀 `tests/golden.json` 181건이다. 기관이 돌려주는 응답은 시각에 따라 달라지므로, 같은 날 오후에 돌리면 다른 숫자가 나온다.
</aside>

## 빨간불 하나에 세 가지 뜻이 있다

외부 기관 열 곳을 묶는 순간, 실패의 주인이 열 명이 된다. 국립기록원이 점검 중일 수도, 우리 요청이 차단당했을 수도, 기관이 사이트를 개편해 파서가 헛돌 수도 있다. 셋은 대응이 전혀 다르다. 첫째는 기다리고, 둘째는 표시하고, 셋째는 그날 고친다.

그래서 실패 사유를 세 갈래로 가른다. 판정 함수는 `lib/health_classify.js` 한 파일에 있다. 서버의 채널 상태와 자동 감시 스크립트가 같은 규칙을 쓴다.

| 갈래 | 무엇 | 누가 고치나 | 표시 |
|---|---|---|---|
| `blocked` | 기관이 우리 요청을 거부(401·403·WAF) | 아무도. 우회하지 않고 사실대로 표시 | ⛔ |
| `transient` | 기관이 잠깐 응답하지 못함(일시 조회 불가·타임박스·응답 지연) | 기다린다. 한 번 더 확인 | 🟡 |
| `failed` | 그 밖 — 파서·구조 회귀, 우리 쪽 키·주소 | 우리가 그날 고친다 | 🔴 |

<!--code:lib/health_classify.js-->
```js
export const BLOCKED_MARKERS = ['접근 차단', 'WAF 차단', '접근 거부', '접속 불가', 'HTTP 401', 'HTTP 403', 'Forbidden'];
export const TRANSIENT_MARKERS = ['일시 조회 불가', 'timebox', '응답 지연'];

export const classifyChannelError = (msg) => {
  const m = String(msg || '');
  if (m.includes(WAF_MARK) || BLOCKED_RX.test(m)) return 'blocked';
  if (TRANSIENT_RX.test(m)) return 'transient';
  return 'failed';
};
```

이 분류가 없던 시절의 기록이 파일 주석에 남아 있다. 2026년 12월 7일, 한국사DB가 WAF 차단을 내자 채널 상태가 그것을 🔴로 세어 매일 실패로 보고됐다. 같은 실패를 ⛔로 표시하던 다른 채널은 문제가 되지 않았다. 표시 규칙이 두 곳에 따로 있었기 때문이다. 그래서 표지 정규식을 한 파일로 모았다.

## 차단은 옆 칸에 따로 센다

골든 회귀는 181개 케이스가 각 도구의 출력 '모양'을 지키는지 본다. 기관이 응답을 거부하는 동안에는 모양 자체를 검사할 수 없다. 그렇다고 실패로 세면 초록이어야 할 날이 계속 빨간불이 된다. 빨간불에 익숙해진 사람은 진짜 회귀를 놓친다.

그래서 회귀기는 차단을 별도 칸에 센다. 조건이 있다. 기관이 응답하지 않는다는 사실을 **실서비스가 사실대로 표시하고 대체 경로까지 안내한 경우**만 차단으로 인정한다. 차단을 빙자한 퇴행을 막으려고 차단 중에도 응답 크기 상한과 금지 패턴과 JSON 절단 여부는 그대로 검사한다.

<!--code:scripts/golden.py-->
```python
BLOCK_RX = re.compile(WAF_RX.pattern + '|' + OUTAGE_RX.pattern + '|' + NET_RX.pattern)
...
is_blocked = bool(txt) and bool(c.get('waf_ok') or c.get('block_ok')) and bool(BLOCK_RX.search(txt))
if is_blocked:  # 외부 차단 — 결과 기대(must) 불일치는 차단이 설명한다
    hard = [p for p in probs if p.startswith(('금지 패턴', '응답 ', 'JSON', '호출 실패', '빈 응답'))]
    miss = [f'차단 폴백 표지 없음: /{rx}/' for rx in (c.get('waf_must') or c.get('block_must') or []) if not re.search(rx, txt)]
    probs = hard + miss
```

대체 경로 안내 문구가 빠지면 `차단 폴백 표지 없음`이 붙어 그 케이스는 실패로 돌아간다. 오늘 그렇게 차단으로 인정된 케이스가 7건이다. 전부 교차검색이었다. 그중 다섯 건은 재시도 한 번 만에 정상 응답을 받아 통과했다.

## 타임박스가 재시도보다 짧으면 채널은 이름 없이 죽는다

채널 하나가 응답을 기다리는 시간에는 상한이 있다. 소스 타임박스 12초, 그 안에서 재시도와 요청에 쓸 수 있는 예산 10.5초, 한 번의 시도에 최소 1.2초. 상한을 넘긴 채널은 자기 이름을 잃고 교차검색 전체가 '응답 지연'으로 덮인다.

이 순서를 거꾸로 만들었을 때 벌어진 일이 파일 주석에 있다. 미국 국립문서기록관리청(NARA)에 재시도(6초씩 3회)를 넣었더니 그 합이 약 20초가 되어 12초 타임박스를 넘겼다. 결과는 언제나 'timebox 12s — 응답 지연'이었다. 기관 장애인지 파서 회귀인지 알 수 없었다.

<!--code:lib/retry_budget.js-->
```js
export const SOURCE_TIMEBOX_MS = 12000;
export const SOURCE_RETRY_BUDGET_MS = 10500;   // 타임박스 12s − 여유 1.5s
export const MIN_ATTEMPT_MS = 1200;            // 이보다 짧은 시도는 하지 않는다

export const canAfford = (deadline, costMs, now = Date.now()) => remainingOf(deadline, now) > costMs;
export const attemptTimeout = (deadline, wantMs, now = Date.now()) =>
  Math.max(MIN_ATTEMPT_MS, Math.min(wantMs, remainingOf(deadline, now)));
```

재시도를 남은 예산에서 계산하니 채널이 타임박스 **안에서** 자기 사유로 실패한다. 최저속 채널이 전체 지연을 지배하던 실측 21.7초는 약 12초가 됐다.

<figure>
<svg viewBox="0 0 900 470" role="img" aria-label="도해: 검색어 하나가 43개 채널로 퍼지고, 각 채널의 응답이 세 갈래(기관 거부·일시 지연·우리 회귀)로 분류된다. 골든 회귀는 차단을 옆 칸에 따로 세고, 차단 중에도 응답 크기와 금지 패턴은 검사한다. 오른쪽은 2026년 12월 15일 181건의 집계다.">
  <defs>
    <marker id="ar1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#6b7280"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13" fill="#1f2937">
    <rect x="24" y="60" width="132" height="64" rx="10" fill="#eef2ff" stroke="#6366f1"/>
    <text x="90" y="86" text-anchor="middle" font-weight="700">검색어 하나</text>
    <text x="90" y="106" text-anchor="middle" font-size="11" fill="#4b5563">한국전쟁 · 43채널</text>

    <path d="M156 92 L214 52" stroke="#6b7280" marker-end="url(#ar1)"/>
    <path d="M156 92 L214 92" stroke="#6b7280" marker-end="url(#ar1)"/>
    <path d="M156 92 L214 132" stroke="#6b7280" marker-end="url(#ar1)"/>

    <rect x="220" y="30" width="150" height="44" rx="8" fill="#f9fafb" stroke="#d1d5db"/>
    <text x="295" y="57" text-anchor="middle" font-size="12">12초 타임박스</text>
    <rect x="220" y="70" width="150" height="44" rx="8" fill="#f9fafb" stroke="#d1d5db"/>
    <text x="295" y="97" text-anchor="middle" font-size="12">예산 10.5초</text>
    <rect x="220" y="110" width="150" height="44" rx="8" fill="#f9fafb" stroke="#d1d5db"/>
    <text x="295" y="137" text-anchor="middle" font-size="12">최소 시도 1.2초</text>

    <path d="M370 92 L420 92" stroke="#6b7280" marker-end="url(#ar1)"/>

    <rect x="426" y="18" width="196" height="48" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="524" y="38" text-anchor="middle" font-size="12" font-weight="700">⛔ 기관 거부</text>
    <text x="524" y="56" text-anchor="middle" font-size="11" fill="#4b5563">우회하지 않고 표시 · 0건 아님</text>

    <rect x="426" y="74" width="196" height="48" rx="8" fill="#fef9c3" stroke="#eab308"/>
    <text x="524" y="94" text-anchor="middle" font-size="12" font-weight="700">🟡 일시 지연</text>
    <text x="524" y="112" text-anchor="middle" font-size="11" fill="#4b5563">타임박스·응답 지연 · 기다린다</text>

    <rect x="426" y="130" width="196" height="48" rx="8" fill="#fee2e2" stroke="#ef4444"/>
    <text x="524" y="150" text-anchor="middle" font-size="12" font-weight="700">🔴 우리 회귀</text>
    <text x="524" y="168" text-anchor="middle" font-size="11" fill="#4b5563">파서·키·주소 · 그날 고친다</text>

    <path d="M622 92 L672 92" stroke="#6b7280" marker-end="url(#ar1)"/>

    <rect x="678" y="18" width="198" height="160" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="777" y="40" text-anchor="middle" font-size="12" font-weight="700">골든 회귀 181건</text>
    <text x="694" y="66" font-size="12" fill="#15803d">✅ 통과 156</text>
    <text x="694" y="90" font-size="12" fill="#a16207">⛔ 기관 차단 7</text>
    <text x="694" y="114" font-size="12" fill="#a16207">⚠️ 경고 13</text>
    <text x="694" y="138" font-size="12" fill="#b91c1c">❌ 오류 5</text>
    <text x="694" y="162" font-size="11" fill="#475569">오류 5건 = 전부 nara_search</text>

    <rect x="24" y="238" width="852" height="86" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="44" y="266" font-size="12" font-weight="700">차단 칸에 넣는 조건</text>
    <text x="44" y="288" font-size="12" fill="#334155">① 실서비스가 사실대로 표시한다 ② 대체 경로를 안내한다 ③ 그런데도 응답 크기·금지 패턴·JSON 절단은 그대로 검사한다</text>
    <text x="44" y="310" font-size="12" fill="#334155">표지가 빠진 실패는 차단으로 인정되지 않고 회귀로 되돌아간다 — 차단을 빙자한 퇴행을 막는 장치다</text>

    <rect x="24" y="344" width="852" height="96" rx="10" fill="#fff" stroke="#cbd5e1"/>
    <text x="44" y="370" font-size="12" font-weight="700">아직 목록에 없는 응답 — HTTP 429</text>
    <text x="44" y="392" font-size="12" fill="#334155">거부(401·403)에도 사람이 쓴 지연 문장에도 걸리지 않아 세 갈래의 빈칸으로 떨어지며 그 빈칸의 이름이 `failed`다</text>
    <text x="44" y="414" font-size="12" fill="#b91c1c">→ 기관이 잠시 막은 것을 우리 회귀로 세는 자리. 오늘 5건이 여기서 나왔다</text>
    <text x="44" y="434" font-size="11" fill="#64748b">같은 서버의 현황판은 같은 실패를 `일시 조회 불가 — 외부 기관 점검·과부하(HTTP 429)`로 적는다</text>
  </g>
</svg>
<figcaption>검색어 하나가 43채널로 퍼진다. 실패는 세 갈래로 갈린다. 골든 회귀는 세 번째 갈래만 우리 몫으로 센다.</figcaption>
</figure>

## 오늘 181건 — 통과 156, 기관 차단 7, 경고 13, 오류 5

한 번에 돌리면 13분이 넘어 실행 창(15분 상한)에 걸리므로, 케이스를 46·46·46·43으로 나눠 네 번에 걸쳐 돌렸다. 회차별 소요는 146초, 142초, 208초, 211초였다.

| 항목 | 값 | 비고 |
|---|---|---|
| 케이스 | **181** | 도구 15종 |
| ✅ 통과 | **156** | 86.2% |
| ⛔ 기관 차단 | **7** | 전부 교차검색 · 정직한 폴백 확인됨 |
| ⚠️ 경고 | **13** | nara_search 10 · 교차검색 2 · 권리판정 1 |
| ❌ 오류 | **5** | 전부 nara_search · 본문 `Error: HTTP 429` |
| 응답 시간 | p50 1.1초 · p95 12.6초 · 최대 22.8초 | 케이스당 |
| 최대 응답 크기 | 21,591바이트 | 상한 24,576바이트 |

응답 크기 상한은 협업 플랫폼이 거는 24KB 제한을 넘지 않게 둔 값이다. 넘으면 그 케이스는 JSON 절단 검사까지 함께 실패한다. 오늘 최대치는 상한 안쪽이었다.

## 429는 세 갈래 어디에도 없다

분류 함수에 오늘 실제로 돌아온 문자열을 넣어 봤다.

| 입력 문자열 | 판정 | 맞나 |
|---|---|---|
| `Error: HTTP 429` | **failed** | 아니다 — 기관이 잠시 막은 것 |
| `Error: HTTP 403` | blocked | 맞다 |
| `기관 WAF 차단` | blocked | 맞다 |
| `일시 조회 불가 — 외부 기관 점검` | transient | 맞다 |
| `fetch failed` | failed | 맞다 — 우리 쪽 연결 문제일 수 있다 |
| `장서각 오류(Error: HTTP 403)` | blocked | 맞다 |

`failed`는 "우리가 그날 고치는 것"이라는 뜻을 달고 있다. 429가 그 칸에 떨어지는 동안, 시험의 빨간불은 우리 몫이 아닌 일을 우리 몫으로 부른다. 재현율이 아니라 **정밀도** 문제다. 진짜 회귀를 놓친 적은 없는데 빨간불이 켜진 까닭이 여기 있다.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측 — 2026-12-15 09시</span>

- `nara_search` 직접 호출: 응답 본문 `Error: HTTP 429`, **15바이트**.
- 골든 오류 5건의 본문이 모두 같은 문자열이었다. 재시도 1회 뒤에도 같았다.
- 차단으로 인정된 7건 중 5건은 재시도 한 번 만에 통과했다. 나머지 2건은 폴백 표지를 갖춘 채 차단으로 남았다.
</aside>

## 현황판은 같은 기관을 다르게 적는다

같은 서버가 내놓는 채널 현황은 09시 25분 기준 이랬다.

| 항목 | 값 |
|---|---|
| 등록 채널 | **43** (대표 질의가 있는 42개 실측) |
| 전체 점검 소요 | **12,854밀리초** · 최장 채널 11,102밀리초 |
| 🟢 정상 | **37** |
| 🟡 주의 | **0** |
| 🔴 실패 | **2** — NARA(HTTP 429) · 국가기록원(기관 점검 코드 04) |
| ⛔ 접근 제한 | **3** — LoC(403) · DigitalNZ(403, 키 미설정) · 정보공개포털(접속 시간 초과) |

주목할 줄은 NARA의 문장이다. 현황판은 그 실패를 이렇게 적는다.

```
미국 NARA 일시 조회 불가 — 외부 기관 점검·과부하(HTTP 429 · 응답 28B) · 0건 아님 · 잠시 후 재시도
```

같은 기관, 같은 시각인데 도구는 `Error: HTTP 429` 열다섯 바이트를 돌려준다. 현황판의 문장에는 "0건 아님"이라는 핵심이 붙어 있다. 도구의 문장에는 없다. 사용자는 0건을 받은 것인지 실패한 것인지 알 수 없다.

이 서버에서 표지 정규식을 한 파일로 모은 이유와 같은 문제가 여기서 다시 나온다. 두 표면이 각자 문장을 만들면, 하나는 정직하고 하나는 정직하지 않다.

## 데이터센터에서 막힌 기관은 사용자 망에서 열린다

접근 제한 3건의 사유가 서로 다르다. LoC는 이 서버 망의 요청을 403으로 거부한다. DigitalNZ는 API 키가 없어 익명 호출이 막힌다. 서울정보소통광장은 데이터센터·해외 망에서 TCP 연결 자체가 되지 않는다. 같은 주소를 일반 회선 브라우저로 열면 정상이다.

그래서 이 실패들을 우리 회귀로 세면 안 된다. "기관이 죽었다"고 단정해도 안 된다. 로컬 플러그인은 사용자의 망에서 직접 조회하므로 같은 코드가 다른 판정을 받는다. 망분리 배포를 하는 조직에서 이 구분은 선택이 아니다. 서버가 어디서 도느냐에 따라 같은 채널이 초록이 되기도 하고 ⛔가 되기도 한다.

## 오늘 발견한 결함 하나는 그대로 두었다

429를 `transient` 목록으로 옮기는 일은 오늘 하지 않았다. 옮기면 골든 181건의 집계가 달라진다. 차단 인정 조건(정직한 폴백 문구)을 NARA 도구 경로에도 붙이는 일이 함께 필요하다. 한 줄로 고칠 수 없고, 두 표면의 문장을 맞춰야 끝난다.

그래서 오늘 글에는 그 자리를 적어 두는 것으로 끝낸다. 시험의 초록불이 뜻하는 바를 지키는 일은 통과 수를 올리는 일보다 자주 문장을 고치는 일에 가깝다. 오늘 156건이 통과했다는 사실보다, 빨간불 5건을 우리 몫으로 세지 않는다는 근거를 함께 말할 수 있다는 쪽이 이 구조의 값어치다.

<aside class="callout" markdown="1">
<span class="callout__label">확인할 수 있는 주소</span>

- 서버·도구 20종·골든 181건 — https://github.com/changgi/korea-archive-mcp
- 채널 현황(실시간) — https://korea.archives.ai.kr/channels
- 플러그인·마켓플레이스 — https://github.com/changgi/korea-archive-marketplace
- 골든 케이스 — https://github.com/changgi/korea-archive-mcp/blob/main/tests/golden.json
</aside>

*이 글의 수치는 2026년 12월 15일 09시(한국시간)에 `scripts/golden.py`를 네 번 나눠 돌리고 `/api/channels/status`를 직접 호출해 확인했다. 분류 판정은 `lib/health_classify.js`의 함수를 그대로 불러 돌렸다. 기관 응답은 시각에 따라 달라지므로, 같은 수치를 인용하기 전에 다시 재는 편이 좋다.*
