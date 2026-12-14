---
title: "「이 엑셀을 AI에 붙여넣어도 되나요?」 — 폐쇄망에서 원문이 나가는 경로를 없앤 두 현장"
slug: zero-leak-mcp-architecture
lang: ko
date: 2026-12-12
category: architecture
summary: "원문이 경계를 넘지 않게 만드는 것이 답이다. 브라우저 안에서 끝나는 0바이트 마스킹, 43개 기관을 하나의 프로토콜로 묶은 MCP 게이트웨이, 그리고 차단을 우회하지 않고 사실대로 보고하는 설계를 실측 수치와 함께 남긴다."
dek: "폐쇄망에서는 '클라우드 LLM을 쓰지 마라'가 답이 아니다. 데이터가 국경을 넘는 경로를 없애는 것이 답이다. 12월의 두 현장 — 금융정보분석원 특강 준비와 43채널 기록 검색 — 에서 실제로 돌린 구조를 그대로 적는다."
tags: ["MCP", "0바이트 마스킹", "공공 AX", "가명처리", "아키텍처"]
og: /blog/og/zero-leak-ko.png
pair: /blog/en/posts/zero-leak-mcp-architecture.html
brief:
  question: "「이 엑셀을 AI에 붙여넣어도 되나요?」라는 질문에 무엇으로 답할 것인가?"
  answer: "원문이 나가는 경로를 없애면 된다. 브라우저 안에서 2만 행을 가려 경보 231건을 1.3초에 냈고, 네트워크에는 0바이트가 남았다."
  audience:
    - "공공·금융에서 생성형 AI 도입을 검토하는 담당자"
    - "개인정보 반출 심의를 통과해야 하는 개발자"
    - "여러 기관 기록을 한 화면에서 검색하려는 기획자"
  layers:
    - "1층 — 파일·프롬프트·로그"
    - "2층 — 마스킹과 가명 코드"
    - "3층 — 게이트웨이 경계"
hook: "공공기관에서 \"이 엑셀을 AI에 붙여넣어도 되나요?\"라는 질문을 12월에 두 번 받았습니다. 제 답은 늘 같습니다 — 붙여넣지 마세요. 대신 붙여넣을 필요가 없게 만드세요."
---

「이 엑셀을 AI에 붙여넣어도 되나요?」 12월에 두 번 받은 질문이다. 두 번 다 같은 말을 했다. 붙여넣지 마세요, 대신 붙여넣을 필요가 없게 만드세요. 그 말이 현장에서 버티는지 확인해야 했던 두 사례가 있다.

2만 행짜리 가상 거래 명세를 브라우저에 올리면 1.3초 뒤 경보 231건이 뜨고 네트워크 탭에는 요청이 한 건도 남지 않는다. 같은 주에 기록 검색 서버는 다른 문제와 씨름하고 있었다. 8개국 43개 기관 중 한 곳이 자동 요청을 차단했는데, 그 차단이 **HTTP 403이 아니라 200**으로 돌아왔다.

두 사건은 같은 질문의 양면이다. 공공·금융 영역에서 AI를 쓰려면 **데이터가 어디까지 가도 되는가**를 먼저 정해야 한다. 그 답을 "클라우드는 안 된다"로 끝내면 현장은 아무것도 얻지 못한다. 필요한 것은 원문이 경계를 넘는 경로 자체를 없애는 설계다.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">이 글의 전제</span>

보안은 모델을 믿느냐의 문제가 아니다. **경로를 없애느냐의 문제**다. 모델이 아무리 착해도, 업로드 버튼이 있으면 데이터는 나간다. 반대로 경로가 없으면 모델이 무엇을 하든 원문은 그대로 남는다.
</aside>

## 충돌은 세 곳에서 일어난다

현장에서 데이터가 새는 자리는 생각보다 좁다. 파일 업로드, 프롬프트 본문, 도구 호출과 로그 — 이 셋이다.

| 누출면 | 실제로 새는 것 | 흔한 실수 | 우리가 둔 경계 |
|---|---|---|---|
| 파일 업로드 | 원본 `.xlsx`·`.csv`의 주민번호·계좌·성명 | "AI가 알아서 가려 주겠지" | 브라우저 안에서 마스킹한 사본만 다룬다. 원본은 전송 자체가 없다 |
| 프롬프트 본문 | 복사·붙여넣기, 화면 캡처 | 표를 통째로 붙이고 "익명 처리해 줘"라고 쓴다 | 붙일 것이 없게 만든다. 가명 코드가 붙은 표만 나간다 |
| 도구 호출·로그 | 외부 API 파라미터, 벡터 DB, 서버 로그 | 검색어에 실명·계좌가 들어간다 | 게이트웨이가 허용된 채널만 호출하고, 요청 본문에 원문이 없게 한다 |

세 번째가 가장 늦게 발견된다. 파일은 조심해도, "홍길동 계좌 내역 찾아줘"라고 검색창에 쓰는 순간 검색어가 외부로 나간다. 그래서 검색 기능을 붙일 때는 **질의 자체를 개인정보 없는 형태로 바꾸는 단계**가 먼저다.

## 원칙 세 줄, 어기면 나머지가 장식이 된다

이 구조를 만들면서 정한 원칙은 세 줄이다. 화려하지 않지만 이 셋을 어기면 뒤의 모든 장치가 장식이 된다.

<ol class="steps">
<li><b>원문은 경계를 넘지 않는다</b><p>마스킹도, 집계도, 판정도 경계 안에서 끝낸다. 경계 밖으로 나가는 것은 사람이 읽어도 개인이 특정되지 않는 요약뿐이다.</p></li>
<li><b>계산은 코드가, 문장은 모델이</b><p>더하기·나누기·조문 대조·보존기간 판정은 결정론적 코드가 한다. 모델은 그 결과를 설명하는 문장을 쓴다. 산수를 모델에 맡기면 틀린 숫자가 그럴듯한 문장에 실려 나간다.</p></li>
<li><b>차단은 우회하지 않고 사실대로 보고한다</b><p>기관이 막으면 막혔다고 쓴다. 브라우저 위장 UA도, 프록시도 쓰지 않는다. 우회한 수집은 재현도, 인용도, 감사도 불가능하다.</p></li>
</ol>

## 0바이트 마스킹: 브라우저가 곧 경계가 된다

가장 단순한 구현은 서버를 없애는 것이다. 파일을 읽고 가리고 다시 쓰는 일을 전부 브라우저 안에서 하면 **전송할 대상 자체가 사라진다**. 서버가 없으니 망분리 정책과 충돌할 일도, 전송 로그를 남길 일도 없다.

마스킹 규칙은 실무 표를 기준으로 여섯 가지다. 성명은 가운데를 가리고(홍길동 → 홍○동), 계좌는 앞 세 자리만 남기며, 주민번호는 뒷자리, 전화번호는 가운데, 이메일은 아이디 앞부분, 카드번호는 가운데 두 블록을 가린다. 중요한 것은 **무엇을 가리지 않는가**다. 법인명·기관명·ATM 위치·거래일시·금액은 그대로 둔다. 이걸 가리면 분석 자체가 불가능해진다.

여기서 실무가 막히는 지점은 하나다. 같은 사람이 A은행 파일과 B은행 파일에 각각 등장할 때, 두 파일을 따로 가리면 **동일인 추적이 끊긴다**. 그래서 가명 코드를 유형별로 일관되게 붙인다.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

동일 원문 → 동일 코드. 성명은 `홍○동 #1`, 계좌는 `110-***-****** #A01`, 주민번호는 `#R01`, 연락처는 `#P01`, 이메일은 `#E01`, 카드번호는 `#C01`. 여러 기관 파일을 병합해도 같은 사람·계좌가 같은 코드로 이어진다.
</aside>

<!--code:mask_pii.py (축약)-->
```python
# 같은 원문은 같은 코드로 — 유형별 접두사로 충돌을 막는다
PREFIX = {"name": "", "acct": "A", "rrn": "R", "phone": "P", "email": "E", "card": "C"}

def code_for(kind, canonical, table):
    key = (kind, canonical)
    if key not in table:
        table[key] = len([k for k in table if k[0] == kind]) + 1
    return f"#{PREFIX[kind]}{table[key]:02d}" if PREFIX[kind] else f"#{table[key]}"

# 표시 + 코드: 홍○동 #1 — 모양은 가리고 연결은 남긴다
def emit(kind, original, shaped, table):
    return f"{shaped} {code_for(kind, normalize(original), table)}"
```

복원은 반대 방향이다. 클라우드 AI가 돌려준 보고서에는 가명 코드만 남아 있으므로, 로컬에만 있는 매핑표로 되돌린다. 매핑표는 내려받는 순간부터 "반출 금지" 파일이고 복원도 브라우저 안에서 끝난다. 코드가 길어질 때 생기는 사고 — `#1`을 복원하면서 `#10`까지 건드리는 문제 — 를 막으려고 **긴 토큰을 먼저, 경계를 확인해** 치환한다.

마지막 단계는 자기 검사다. 산출물 전체를 다시 훑어 원문이 한 건이라도 남아 있으면 실패로 처리한다. "가렸습니다"라고 말하는 것과, 가려졌는지 기계로 확인하는 것은 다르다.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

가상 2만 건 기준 브라우저 엔진과 파이썬 CLI의 판정이 **231/231 일치**했고 정규식·날짜 규칙 동기화 이후 경계 시험 **588/588**을 통과했다. 생성 시간은 2만 건에 1.1~1.45초, 결재용 STR 검토 의견서(`.doc`, 16,195B)에는 원문 실명·계좌가 **0건** 남았다.
</aside>

## "믿어 주세요" 대신 계수기

무전송을 주장하는 가장 흔한 방식은 문장이다. "이 도구는 데이터를 보내지 않습니다." 감사자 입장에서 그 문장은 근거가 아니다. 그래서 화면 상단에 계수기를 붙였다. `fetch`, `XMLHttpRequest`, `sendBeacon`을 감싸 호출 횟수와 바이트를 세고 파일 처리 건수·행 수·소요 시간과 함께 보여 준다.

<!--code:egress-meter.js (축약)-->
```js
// 전송 함수를 감싸 '몇 바이트 나갔는가'를 화면에 그대로 노출한다
let bytesOut = 0;
const realFetch = window.fetch;
window.fetch = function (...args) {
  const body = args[1] && args[1].body;
  bytesOut += body ? new Blob([body]).size : 0;
  return realFetch.apply(this, args);
};
// sendBeacon·XHR도 같은 방식으로 계수. 배지는 실측값만 표시한다
document.querySelector('#meter').textContent =
  `${files} files · ${rows} rows · ${ms} ms · ${bytesOut} bytes out`;
```

강연 중에 이 배지를 클릭하면 팝오버가 열리고 "외부 API 전송 0 bytes"가 실시간 값으로 찍힌다. 주장이 아니라 관측이다. 이 장치를 만든 뒤로 질문이 바뀌었다. "정말 안 보내나요?"에서 "어떤 경로를 세고 있나요?"로. 후자가 훨씬 좋은 질문이다.

## MCP 게이트웨이: 43개 기관을 하나의 문으로

기록 검색은 반대편 문제다. 데이터를 내보내지 않는 대신, 흩어진 기관을 **한 문장으로** 조회해야 한다. 8개국 43개 채널(국내 20 · 국외 21 · 자체 2)을 20개 도구로 감싸고 모델은 MCP(Model Context Protocol)로 그 도구를 부른다. MCP는 JSON-RPC 2.0 위에서 호스트·클라이언트·서버가 도구·자원·프롬프트를 주고받는 공개 규격이다.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="0바이트 마스킹과 MCP 게이트웨이 구조도: 브라우저 경계 안에서 파일 마스킹과 분석이 끝나고, 경계 밖으로는 가명 요약만 나간다. 기록 검색은 게이트웨이가 43개 기관 채널을 허용 목록·타임박스·캐시·레이트리밋으로 감싼다.">
  <defs>
    <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#8a5715"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13">
    <rect x="20" y="20" width="420" height="390" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="40" y="48" font-size="12" letter-spacing="2" fill="#8a5715">BROWSER BOUNDARY · 0 BYTES OUT</text>
    <rect x="45" y="70" width="170" height="74" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="60" y="98" font-weight="600">원본 파일</text>
    <text x="60" y="120" fill="#6d6455" font-size="12">xlsx · csv · 다중 시트</text>
    <rect x="245" y="70" width="170" height="74" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="260" y="98" font-weight="600">마스킹 엔진</text>
    <text x="260" y="120" fill="#6d6455" font-size="12">일관 가명 · 복원표</text>
    <rect x="45" y="180" width="170" height="74" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="60" y="208" font-weight="600">R1~R13 판정</text>
    <text x="60" y="230" fill="#6d6455" font-size="12">결정론 · 코드가 계산</text>
    <rect x="245" y="180" width="170" height="74" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="260" y="208" font-weight="600">증명 계수기</text>
    <text x="260" y="230" fill="#6d6455" font-size="12">fetch · XHR · beacon</text>
    <rect x="45" y="300" width="370" height="80" fill="#e2efe7" stroke="#1d6444"/>
    <text x="60" y="326" font-weight="600" fill="#1d6444">밖으로 나가는 것</text>
    <text x="60" y="348" fill="#3c362b" font-size="12">가명 표 · 집계 · 문장 — 개인이 특정되지 않는 요약</text>
    <text x="60" y="367" fill="#6d6455" font-size="12">원본 · 실명 · 계좌 · 매핑표는 나가지 않는다</text>

    <rect x="480" y="20" width="400" height="390" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="500" y="48" font-size="12" letter-spacing="2" fill="#8a5715">MCP GATEWAY · ALLOWLIST ONLY</text>
    <rect x="500" y="70" width="360" height="66" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="516" y="96" font-weight="600">모델 / 클라이언트</text>
    <text x="516" y="117" fill="#6d6455" font-size="12">JSON-RPC 2.0 · 도구 20종</text>
    <rect x="500" y="160" width="360" height="86" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="516" y="186" font-weight="600">게이트웨이 경계</text>
    <text x="516" y="207" fill="#6d6455" font-size="12">허용 목록 · 12초 타임박스 · 6시간 캐시</text>
    <text x="516" y="227" fill="#6d6455" font-size="12">분당 60회 · 1MB 상한 · 4분류 판정</text>
    <rect x="500" y="270" width="360" height="110" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="516" y="296" font-weight="600">기관 채널 43</text>
    <text x="516" y="318" fill="#6d6455" font-size="12">국내 20 · 국외 21 · 자체 2</text>
    <text x="516" y="338" fill="#6d6455" font-size="12">국가기록원 · NARA · TNA · Gallica · Europeana …</text>
    <text x="516" y="360" fill="#8a5715" font-size="12">차단은 우회하지 않는다 → '확인 불가'로 표시</text>

    <path d="M407 107 H445 V103 H472" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar)"/>
    <path d="M407 217 H472" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar)"/>
    <path d="M680 136 V158" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar)"/>
    <path d="M680 246 V268" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar)"/>
  </g>
</svg>
<figcaption>그림 1. 왼쪽은 데이터가 나가지 않는 경계, 오른쪽은 나가는 요청을 통제하는 경계다. 두 경계를 같은 원칙 — 경로를 없애거나, 경로를 하나로 모은다 — 으로 묶었다.</figcaption>
</figure>

게이트웨이에 둔 것은 네 가지다. **허용 목록**은 등록된 43개 채널 외의 주소를 부르지 못하게 한다. **타임박스**는 소스별로 12초를 걸어 느린 한 곳이 전체를 잡아먹지 않게 한다. **캐시**는 같은 질의를 6시간 재사용한다. **레이트리밋**은 분당 60회로 제한하고 초과 시 429를 돌려준다. 여기에 CSV 압축 폭탄을 막는 1MB 상한(초과 시 400)이 붙는다.

<!--code:route.js (축약)-->
```js
// 가장 느린 소스가 전체 지연을 지배하지 않게 — 소스별 타임박스
const SOURCE_TIMEBOX_MS = 12000;

async function withTimebox(promise, label) {
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve({ label, kind: 'timeout', items: [] }), SOURCE_TIMEBOX_MS);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}
```

## 세 번의 장애가 남긴 수정

문서화된 아키텍처보다 값이 나가는 것은 실제로 터진 문제들이다. 셋 다 코드를 고치지 않고 **판정 기준을 고쳐서** 해결했다.

### 차단이 200으로 돌아올 때

국사편찬위원회 한국사DB가 어느 날부터 결과를 돌려주지 않았다. 응답 코드는 200이었고 본문은 1,751바이트에서 끊겼다. 선언된 길이는 1,818바이트였다. HTTP 클라이언트는 이것을 "응답이 잘렸다"로만 보고했고 우리 코드는 "결과 0건"으로 해석했다.

원인은 기관 WAF(웹 방화벽)였다. 차단 페이지를 200으로 돌려주면서 본문에 `this request was blocked by the web application firewall`이라고 적어 두었다. 길이 불일치 때문에 그 문장이 끝까지 오지 않는 경우도 있었다.

해결은 네 갈래 판정이었다. ① 결과 페이지(총 N건) ② 기관이 밝힌 확정 0건 ③ WAF 차단 ④ 판정 불가. 이 넷을 구분하고 나서야 "검색 결과가 없다"와 "우리가 차단됐다"가 갈렸다.

<!--code:nedb_waf.js-->
```js
// 200 + 에러페이지를 '결과 0건'으로 읽지 않는다
export const WAF_RX = /this request was blocked by the web application firewall/i;
export const ZERO_RX = /검색결과\s*0\s*건|찾을\s*수\s*없습니다/;

export function classify(text) {
  if (WAF_RX.test(text)) return { kind: 'waf' };
  const total = (text.match(/총\s*([\d,]+)\s*건/) || [])[1];
  if (total) return { kind: 'results', total: Number(total.replace(/,/g, '')) };
  if (ZERO_RX.test(text)) return { kind: 'zero', total: 0 };
  return { kind: 'unknown' };  // 확인 불가 — 0건이라고 말하지 않는다
}
```

중요한 결정은 우회하지 않기로 한 것이다. 브라우저인 척하는 UA도, 프록시도 쓰지 않았다. 대신 화면에 "기관 WAF 차단"이라고 표시하고 대체 경로를 안내했다. 자동 수집을 뚫는 순간 그 데이터는 인용할 수 없고 나중에 감사에서 설명할 수도 없다.

### 22.1초가 전체를 잡아먹을 때

국립중앙도서관 응답이 22.1초까지 늘어난 날, 골든 회귀가 무너졌다. 코드가 바뀐 줄 알고 되짚었지만 구조는 그대로였다. 원인은 **가장 느린 소스가 전체 지연을 지배**하는 구조였다.

소스별 타임박스를 12초와 9초로 나누고 XML 응답을 6시간 캐시했다. 전체 지연은 21.7초에서 약 12초로 내려갔고 골든 180케이스는 에러 0으로 돌아왔다. 느린 기관을 빼는 대신, 느린 기관이 있어도 나머지가 제때 돌아오게 만든 것이다.

### 압축 폭탄과 분당 60회

외부 입력을 받는 순간 공격면이 생긴다. 작은 CSV가 압축을 풀면 기가바이트가 되는 파일, 같은 질의를 초당 수백 번 보내는 스크립트. 전자는 1MB 상한으로 400을 돌려주고, 후자는 분당 60회 제한으로 429를 돌려준다. 둘 다 "서비스가 죽지 않게" 하는 최소 장치다.

<aside class="callout callout--pitfall" markdown="1">
<span class="callout__label">자주 하는 실수</span>

타임아웃을 크게 잡으면 "언젠가 답이 온다"고 생각하기 쉽다. 실제로는 **한 소스의 지연이 사용자 전체의 대기 시간**이 된다. 반대로 너무 짧게 잡으면 정상 응답을 버린다. 소스별로 나누고 버린 사실을 화면에 남기는 것이 정답에 가깝다.
</aside>

## 이 구조가 하지 않는 것

한계를 적는 이유는 과장을 막기 위해서다.

- **대용량 스트리밍은 아니다.** 브라우저 메모리 안에서 도는 구조라 수십만 행을 넘기면 브라우저가 먼저 지친다. 그 규모는 온프레미스 CLI로 내려간다.
- **가명처리는 익명처리가 아니다.** 같은 사람을 이어 붙일 수 있다는 것은 곧 재식별 가능성이 남는다는 뜻이다. 개인정보 보호법 제28조의2가 정한 가명정보의 조건 — 추가 정보 분리 보관, 특정 개인을 알아볼 목적의 처리 금지 — 을 그대로 지켜야 한다.
- **로컬 모델의 품질은 프런티어와 같지 않다.** 폐쇄망에서 쓸 수 있는 모델은 제한적이다. 그래서 계산·판정은 코드가 맡고, 모델은 설명과 요약에 집중하게 나눴다.
- **모든 채널이 항상 살아 있지는 않다.** 기관 점검, WAF, 응답 지연은 일상이다. 43개 중 몇 개가 죽어도 "확인 불가"로 정직하게 표시하는 것이 서비스의 일부다.
- **보안 인증이 아니다.** 이 글은 구조와 실측을 공유하는 기술 노트이지, 특정 기관의 보안성 승인을 대신하지 않는다.

## 폐쇄망 AI 도입 체크리스트

현장에서 바로 쓸 수 있게 일곱 줄로 줄였다.

1. **원문이 나가는 경로를 먼저 그린다.** 파일·프롬프트·검색어·로그 네 갈래를 모두 적는다.
2. **경계 안에서 끝나는 계산을 최대한 늘린다.** 마스킹·집계·판정은 로컬 코드로 옮긴다.
3. **가명 코드는 일관되게, 복원표는 로컬에만.** 코드 규칙을 문서로 남긴다.
4. **전송 계수기를 붙인다.** 주장 대신 바이트를 보여 준다.
5. **외부 호출은 게이트웨이 하나로 모은다.** 허용 목록·타임박스·캐시·레이트리밋을 기본값으로 둔다.
6. **차단을 우회하지 않는다.** 차단은 "확인 불가"로 표시하고 대체 경로를 안내한다.
7. **회귀 시험을 계약으로 삼는다.** 골든 케이스가 깨지면 배포하지 않는다.

12월의 두 현장에서 배운 것은 같다. AI를 공공에 들이는 일은 **경계를 설계하는 일**이다. 경계가 서면 모델은 그 안에서 마음껏 추론해도 된다. 오히려 그때 모델이 가장 쓸모 있다.

<aside class="callout" markdown="1">
<span class="callout__label">확인할 수 있는 주소</span>

- 43채널 기록 검색 — https://korea.archives.ai.kr/channels
- 0바이트 마스킹·판정 데모 — https://kofiu.archives.ai.kr/harness/
- 보존기간·처분 판정 12도구 — https://archive-bm-tools-web.archives.ai.kr/
- MCP 규격 — https://modelcontextprotocol.io/specification/2025-06-18
- 가명정보의 처리 — 개인정보 보호법 제28조의2
</aside>

*이 글의 수치는 2026년 12월 12일 기준으로 직접 실행해 확인한 값이다. 수치는 기능이 바뀌면 달라질 수 있으므로, 인용 전에 링크에서 현재 값을 확인하기를 권한다.*
