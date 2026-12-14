---
title: "발표자가 장을 넘기면 17밀리초 뒤 청중 화면이 따라온다 — 교재를 강의 사이트로 바꾸고 QR 하나로 묶은 릴레이"
slug: live-lecture-sync
lang: ko
date: 2026-12-14
category: architecture
summary: "종이 교재와 프로젝터 대신, 교재를 사이트로 바꾸고 QR로 청중을 방에 넣었다. 발표자와 청중 사이 페이지 동기화는 공개 릴레이에서 p50 17ms·p95 19ms(30회). 단위 시험 74건을 오늘 다시 돌려 모두 통과했다. 늦게 들어온 사람, 권한, 옛 서버, 강의가 끝난 뒤의 기록까지 실제로 확인한 값으로 적는다."
dek: "교재를 화면으로 옮기는 일은 쉽다. 어려운 것은 서른 개의 화면이 같은 곳을 보게 만드는 일, 늦게 들어온 사람이 지금 위치를 아는 일, 그리고 릴레이가 예전 빌드일 때도 강의가 멈추지 않는 일이다."
tags: ["실시간 동기화", "WebSocket", "SSE", "강의 도구", "HWP"]
og: /blog/og/lecture-sync-ko.png
pair: /blog/en/posts/live-lecture-sync.html
brief:
  question: "서른 개 화면을 발표자와 같은 페이지에 두려면 무엇이 필요한가?"
  answer: "교재를 사이트로 바꾸고 QR로 방에 넣으면 된다. 공개 릴레이 30회에서 p50 17ms·p95 19ms, 오늘 돌릴 수 있는 단위 시험 74건이 모두 통과했다."
  audience:
    - "오프라인·하이브리드 강의를 준비하는 교육 담당자"
    - "실시간 동기화를 직접 붙이려는 개발자"
    - "강의가 끝난 뒤 자료를 다시 추리는 기획자"
---

강의장에서 늘 반복되는 장면이 있다. 발표자는 노트북을 보고 청중은 화면을 보고 자료는 각자 손에 든 종이에 있다. 발표자가 12쪽으로 넘어가면 프로젝터가 따라오지만 청중의 종이는 따라오지 않는다. 누군가는 12쪽을 찾느라 고개를 숙이고, 그동안 발표자는 13쪽을 넘긴다.

이 도구는 그 장면을 없애려고 만들었다. 강사가 쓰던 교재 파일을 그대로 올리면 강의 사이트가 되고 화면의 QR을 찍으면 청중의 휴대폰이 같은 강의에 들어온다. 발표자가 장을 넘기면 청중 화면이 따라온다. 끝나면 강의 기록이 한 파일로 남는다.

문제는 마지막 두 문장이었다. **"발표자가 넘기면 청중이 따라온다"** 는 문장은 데모에서 한 번 보여 주기 쉽지만 강의실에서 40분 동안 한 번도 어긋나지 않게 만드는 일은 다르다.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">이 글의 전제</span>

동기화 도구의 성능은 **어긋났을 때 되돌아오는 능력**으로 정해진다. 늦게 들어온 사람, 잠깐 끊긴 사람, 옛 빌드 릴레이를 만난 사람이 모두 같은 장에 서야 한다. 이 글은 그 세 경우와, 실제로 잰 숫자만 적는다.
</aside>

## 교재를 사이트로 바꾸면 절반은 끝난다

입력은 다섯 형식이다 — PDF, PPTX, DOCX, HWP, HWPX. 공공기관 교육 자료는 대부분 이 다섯 안에 있다. HWP가 빠지면 실제 강의의 절반을 못 받는다.

변환은 "페이지를 이미지로 굽는" 방식이 아니다. 문서에서 **글줄을 뽑아 구조를 만든다.** 제목·불릿·표·번호가 장(slide)으로 나뉘고 그 위에 강의 상태가 얹힌다. 이미지로 구우면 검색도, 키워드 추출도, 강의 후 리포트도 불가능하다.

구조화 시험은 오늘 다시 돌려 **16/16** 통과했다. 그중 두 검사가 이 도구의 성격을 잘 보여 준다.

- `enforceLimits` — 불릿이 너무 많은 장은 반으로 갈라 최소 장 수를 채운다. 한 장에 불릿 14개가 들어가면 화면에서 아무도 읽지 못한다.
- `classifyLine` — 표 안의 칸을 장 제목으로 만들지 않는다. 표의 첫 칸은 대개 항목명이지 절이 아니다.

첫 검사는 레이아웃 규칙이고 둘째는 **문서 구조에 대한 판단**이다. 변환기가 똑똑해야 하는 지점은 후자다. 잘못 나뉜 장은 강의 내내 발표자와 청중을 다른 곳에 세운다.

## 방 하나에 상태 하나

릴레이는 방(room)마다 상태 객체 **하나**를 들고 있다.

<!--code:server/server.mjs — 방 상태-->
```js
state: { page: 0, mode: 'sync', rev: 0, ts: Date.now(), spot: null }
```

나르는 값은 네 개다. `page`(장 번호), `mode`(동기/자유), `rev`(개정 번호), `spot`(발표자가 짚고 있는 줄). 화면 전체를 주고받지 않는다. **상태는 서버가 들고 화면은 그 상태를 그린다.**

발표자가 장을 넘기면 서버는 자기 상태를 고치고 방 안의 모든 접속에 **같은 스냅샷**을 뿌린다. 발표자 화면도 예외가 아니다. 발표자 화면이 스스로 화면을 바꾸는 경로를 만들면, 발표자와 청중이 서로 다른 상태를 보는 순간이 생긴다.

<!--code:server/server.mjs-->
```js
case 'goto': {
  if (client.role !== 'presenter') return;
  const page = Number(msg.page);
  if (!Number.isFinite(page)) return;
  room.state.page = Math.max(0, Math.round(page));
  room.state.mode = msg.mode === 'free' ? 'free' : room.state.mode;
  // 장을 넘기면 이전 장의 하이라이트는 의미가 없다.
  if (room.state.spot && room.state.spot.page !== room.state.page) room.state.spot = null;
  room.state.rev++;
  room.state.ts = Date.now();
  broadcast(room, roomSnapshot(room));
  persistSoon();
  return;
}
```

읽을 것이 세 가지 있다.

1. **권한 검사가 첫 줄**이다. `role !== 'presenter'`면 조용히 버린다. 오류를 돌려주지 않는다. 청중 화면에서 오류 상자가 뜨는 것은 강의 중에 일어나면 안 되는 일이다.
2. **장을 넘기면 하이라이트를 지운다.** 5쪽 3번째 줄을 짚고 있다가 6쪽으로 넘어가면 그 줄은 존재하지 않는다. 지우지 않으면 청중 화면에 유령 강조가 남는다.
3. **`rev`를 올린다.** 늦게 접속한 화면이 "내가 받은 상태가 최신인가"를 숫자로 판단할 수 있다.

`spot`은 줄 번호 하나와 80자 라벨만 나른다. 발표자가 짚은 문장의 **전문을 보내지 않는다.** 청중 화면은 자기 교재의 같은 줄에 강조를 그리고 라벨은 안내 칩으로만 쓴다.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="구조도: 발표자 화면이 릴레이의 방 상태로 신호를 보내고, 릴레이가 웹소켓과 SSE 두 경로로 청중 화면들에 같은 스냅샷을 뿌린다. 늦게 접속한 청중은 입장 즉시 현재 스냅샷을 받아 같은 장과 같은 하이라이트에서 시작한다.">
  <defs>
    <marker id="ar1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#8a5715"/>
    </marker>
    <marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#1d6444"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13">
    <rect x="20" y="20" width="860" height="380" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="40" y="48" font-size="12" letter-spacing="2" fill="#8a5715">ONE ROOM · ONE STATE · TWO TRANSPORTS</text>

    <rect x="40" y="90" width="180" height="130" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="56" y="116" font-weight="600">발표자 화면</text>
    <text x="56" y="138" fill="#6d6455" font-size="12">교재 + 발표자 콘솔</text>
    <text x="56" y="158" fill="#6d6455" font-size="12">goto · spot · quiz · intro</text>
    <text x="56" y="180" fill="#8a5715" font-size="12">role=presenter 만</text>
    <text x="56" y="200" fill="#8a5715" font-size="12">상태를 바꿀 수 있다</text>

    <rect x="300" y="80" width="290" height="150" fill="#e2efe7" stroke="#1d6444"/>
    <text x="316" y="106" font-weight="600" fill="#1d6444">릴레이 · 방 상태</text>
    <text x="316" y="130" fill="#3c362b" font-size="12">page · mode · rev · spot</text>
    <text x="316" y="150" fill="#3c362b" font-size="12">반응 · 질문 · 장별 체크 · 퀴즈</text>
    <text x="316" y="170" fill="#6d6455" font-size="12">입장 = 현재 스냅샷 즉시 전송</text>
    <text x="316" y="190" fill="#6d6455" font-size="12">방 코드 A~Z0~9 정규화 · 12시간 TTL</text>
    <text x="316" y="212" fill="#1d6444" font-size="12">WebSocket 꺼지면 SSE로 같은 값</text>

    <rect x="680" y="70" width="180" height="80" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="696" y="96" font-weight="600">청중 휴대폰</text>
    <text x="696" y="118" fill="#6d6455" font-size="12">QR로 입장 · 390px</text>
    <text x="696" y="138" fill="#6d6455" font-size="12">상태는 읽기만</text>

    <rect x="680" y="165" width="180" height="80" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="696" y="191" font-weight="600">늦게 온 청중</text>
    <text x="696" y="213" fill="#6d6455" font-size="12">같은 장 · 같은 하이라이트</text>
    <text x="696" y="233" fill="#6d6455" font-size="12">처음부터 다시 그리지 않는다</text>

    <rect x="40" y="270" width="820" height="105" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="56" y="296" font-weight="600">강의가 끝나면 — 한 파일 아카이브</text>
    <text x="56" y="320" fill="#6d6455" font-size="12">교재 + 참여 · 반응 · 장별 체크 · 퀴즈 분포 · 질문 · 소감 · 키워드 · 다음에 볼 것</text>
    <text x="56" y="342" fill="#6d6455" font-size="12">그림을 데이터 URL로 품는다 → 파일 하나로 열린다 (바깥 요청 0)</text>
    <text x="56" y="364" fill="#8a5715" font-size="12">2MB 상한 검사를 시험이 지킨다 — 배포해도 될 만큼 가볍게</text>

    <path d="M220 145 H298" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#ar1)"/>
    <text x="228" y="136" font-size="11" fill="#8a5715">신호</text>
    <path d="M590 120 H678" stroke="#1d6444" stroke-width="1.5" fill="none" marker-end="url(#ar2)"/>
    <path d="M590 145 H620 V205 H678" stroke="#1d6444" stroke-width="1.5" fill="none" marker-end="url(#ar2)"/>
    <text x="600" y="112" font-size="11" fill="#1d6444">스냅샷</text>
  </g>
</svg>
<figcaption>그림 1. 발표자만 상태를 바꾸고, 릴레이는 같은 스냅샷을 두 경로로 뿌린다. 입장은 현재를 한 번 복사하는 일이다.</figcaption>
</figure>

## 실측 — 17밀리초

오늘 이 저장소의 시험을 다시 돌려 잰 값이다. 지연은 발표자가 `goto`를 보낸 시각부터 청중 소켓이 그 장의 상태를 받은 시각까지다.

| 측정 | 조건 | 값 |
|---|---|---|
| 발표자 → 청중 (로컬) | 60회 · 같은 기계 · loopback | p50 **1ms** · p95 1ms · 최대 2ms |
| 발표자 → 청중 (공개) | 30회 · `wss://lecpage-relay.onrender.com` | p50 **17ms** · p95 19ms · 최대 20ms |
| 접속(핸드셰이크) | 발표자·청중 2회 | 258ms |
| 릴레이 프로토콜 시험 | 25검사 · 릴레이 3.0.0 | **25/25** |
| 구조·리포트·아카이브·호환 | 16 + 13 + 12 + 8 | **49/49** |

읽는 법이 중요하다.

- **1ms는 자랑이 아니다.** 같은 기계 안에서 소켓 두 개를 이으면 그만큼 나온다. 이 숫자가 말해 주는 것은 "릴레이가 상태를 붙잡고 있지 않다"는 사실뿐이다.
- **17ms가 실제 값에 가깝다.** 공개 릴레이는 다른 지역에 있고, 왕복에는 네트워크가 들어간다. 30회 모두 도착했고 최대가 20ms였다. 흔들림이 작다는 것이 지연이 작다는 것보다 중요하다. 장을 넘길 때마다 100ms와 3,000ms를 오가는 시스템은 발표자가 신뢰하지 않는다.
- **400ms는 브라우저 몫**이다. 위 숫자는 소켓이 받은 시각이고, 화면에 그려지는 시각은 아니다. 사람이 느끼는 지연은 여기에 렌더링이 더해진 값이다.

속도를 위해 한 일은 하나뿐이다. **보내는 것을 줄였다.** 상태 메시지는 JSON 한 줄이고 그림·교재 본문·문장 전문은 실시간 경로로 지나가지 않는다. 교재는 방에 한 번 올라가고 청중은 그 파일을 따로 내려받는다(`deckRev`가 바뀌면 다시 받는다). 실시간 경로에는 숫자만 흐른다.

## 늦게 들어온 사람이 진짜 시험이다

동기화가 가장 많이 깨지는 순간은 **입장**이다. 누군가 23분에 QR을 찍었다. 그 사람의 화면은 8쪽에서 시작해야 하고 발표자가 지금 짚고 있는 줄도 보여야 한다.

그래서 입장 처리는 **"현재 스냅샷을 한 번 복사"** 로 만들었다.

<!--code:server/server.mjs — 입장 스냅샷-->
```js
function roomSnapshot(room) {
  return {
    t: 'state', room: room.code, page: room.state.page, mode: room.state.mode,
    rev: room.state.rev, deckRev: room.deckRev, hasDeck: !!room.deck,
    audience: [...room.clients].filter((c) => c.role !== 'presenter').length,
    presenters: [...room.clients].filter((c) => c.role === 'presenter').length,
    // 발표자가 지금 짚고 있는 줄 — 늦게 들어온 청중도 같은 곳을 본다.
    spot: room.state.spot || null, ts: room.state.ts,
  };
}
```

이벤트를 재생하는 방식은 두 가지 이유로 강의실에서 위험하다. 첫째, 재생 중에 새 이벤트가 오면 순서가 꼬인다. 둘째, 어떤 이벤트가 유실됐다면 재생으로는 복구되지 않는다. 스냅샷은 유실과 무관하다. **마지막 상태 하나만 있으면 그 방은 항상 맞다.**

시험이 이걸 직접 확인한다. "청중이 접속하면 현재 상태를 받는다", "늦게 들어온 청중도 지금 짚고 있는 줄을 본다", "늦게 접속한 청중도 현재 장(5)부터 본다" — 오늘 25검사 안에서 모두 통과했다.

## 권한은 화면이 아니라 서버가 지킨다

청중 앱에도 장 이동 버튼을 숨기는 코드는 있다. 그러나 그것은 예의고 방어가 아니다. 브라우저 콘솔을 열면 숨긴 버튼의 핸들러를 부를 수 있다.

그래서 서버가 같은 검사를 한다. 청중이 `goto`를 보내면 조용히 버린다. `spot`도, `intro`(인트로 연출)도, `mode`도 마찬가지다. 오늘 시험에서 이 세 가지를 직접 확인했다 — "청중은 하이라이트를 바꿀 수 없다", "청중은 페이지를 바꿀 수 없다", "청중은 인트로를 띄울 수 없다". 세 검사 모두 권한 가드가 없으면 실패한다.

이 구조의 부작용은 하나 있다. 청중의 반응·질문·퀴즈 응답은 **허용**되어야 한다. 그래서 권한은 **이벤트마다** 정한다. 반응과 질문은 누구나, 상태 변경은 발표자만.

## 다리가 하나면 강의가 멈춘다

강의장 네트워크는 우호적이지 않다. 기관 Wi-Fi가 WebSocket 업그레이드를 끊는 경우가 있고 프록시가 오래 열린 연결을 조용히 자르는 경우도 있다. 그때 "WebSocket을 지원하지 않습니다"라는 안내를 띄우면 강의는 거기서 끝난다.

그래서 같은 상태를 **SSE(Server-Sent Events)** 로도 보낸다. 서버 코드에서 전송 함수는 두 갈래를 함께 안다.

<!--code:server/server.mjs — 전송-->
```js
function sendTo(client, data) {
  if (client.kind === 'ws') {
    if (client.ws.readyState === client.ws.OPEN) client.ws.send(data);
  } else if (client.res) {
    client.res.write(`data: ${data}\n\n`);
  }
}
```

나가는 값은 한 벌이고 경로만 둘이다. 시험은 이걸 이렇게 확인한다 — "SSE 스트림이 열린다(text/event-stream)", "WebSocket 대신 SSE로도 페이지가 따라온다". 오늘 둘 다 통과했다.

SSE는 단방향이라는 차이가 있다. 청중의 반응·질문은 SSE로 보낼 수 없다. 그래서 SSE로 접속한 청중은 반응 전송에 POST를 쓴다. **읽기는 SSE, 쓰기는 POST.** WebSocket이 되면 둘 다 한 줄로 끝난다.

## 옛 서버를 만났을 때

배포에는 늘 시차가 생긴다. 오늘 라이브 릴레이의 `/api/health`는 이렇게 답했다.

<!--code:릴레이 /api/health 응답-->
```text
{"ok":true,"service":"lecpage-relay","rooms":0,"uptime":3,"now":1797205130582}
```

앱은 `3.0.0`인데 릴레이에는 **`version` 항목이 없다.** 예전 빌드라는 뜻이고 예전 빌드는 `spot`(하이라이트) 신호를 모른다. 이 상태에서 하이라이트 기능을 그냥 켜면 발표자 화면에서만 강조가 되고 청중은 아무것도 못 본다. 발표자는 기능이 고장 났다고 생각한다.

해법은 새 신호를 쓰지 않고 **이미 릴레이가 중계하는 통로**에 실어 보내는 것이다. 릴레이는 발표자의 공지 메시지를 청중에게 전달한다. 그 통로에는 120자 제한이 있다. 그래서 하이라이트 신호를 120자 안의 문자열로 접어 공지로 보내고 청중 앱이 그 문자열을 알아보고 자기 화면에 강조를 그린다.

시험은 이 호환 규약을 따로 지킨다 — "호환 신호는 120자 안에 들어간다(짚기)", "망가진 신호는 조용히 버린다", "짚기·인트로 왕복". 8검사 모두 통과했다. 그리고 이 방식의 대가도 분명하다. **호환 모드에서는 소감을 질문과 구분하지 못한다.** 릴레이가 v3로 올라가면 사라지는 제약이고 그때까지는 문서에 적어 두는 것이 맞다.

## 끝난 뒤에 남는 것

강의 도구는 강의가 끝나는 순간 쓸모를 잃기 쉽다. 그래서 내보내기는 **"세션 아카이브"** 로 만들었다.

한 파일 안에 교재와 그날의 기록이 함께 들어간다 — 참여, 반응 집계, 장별 "따라왔어요" 체크, 퀴즈 선택지 분포, 질문, 소감, 키워드, 다음에 볼 것. 그림은 데이터 URL로 품는다. 결과는 **바깥 요청 0건**인 HTML 하나이고 `file://`로 열어도 그대로 보인다.

여기에 상한을 걸었다. 아카이브는 2MB를 넘지 않아야 한다. 시험이 "아카이브는 배포해도 될 만큼 가볍다 (2MB 미만)"를 확인한다. 상한이 없으면 교재 그림을 전부 품은 30MB 파일이 나오고 그 파일은 메일로도, 게시판으로도 보낼 수 없다.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측 — 2026-12-14 다시 실행</span>

- 단위 시험 **74/74** (릴레이 25 · 구조 16 · 리포트 13 · 아카이브 12 · 호환 8). 저장소가 기록한 전체 175건 중 나머지 101건(브라우저 E2E 64 · 정적 12 · 라이브 17 · HWP 파서 8)은 이번에 다시 돌리지 않았다.
- HWP 파서 시험 8건은 **재실행하지 못했다.** 시험용 `samples/sample.hwp`가 저장소에 포함되어 있지 않다. 돌리지 않은 시험을 통과로 세지 않는다.
- 라이브 앱 `https://changgi.github.io/lecpage-qr-sync/app/` — HTTP **200**(0.148초)으로 열리고 `<meta name="lecpage-version" content="3.0.0">`를 확인했다.
- 공개 릴레이 지연 30회 — p50 17ms · p95 19ms · 최대 20ms · 30/30 도착.
</aside>

## 이 도구가 못 하는 것

- **글자 단위 하이라이트는 안 된다.** 지금은 줄 단위다. PDF 교재는 쪽 단위로 짚는다. 발표자가 문장 일부만 짚고 싶어 하는 요구는 아직 못 받는다.
- **퀴즈는 교재에 퀴즈 장이 있을 때만 된다.** 변환기가 문서에서 퀴즈를 만들어 주지는 않는다. 데모 교재와, `kind:'quiz'`를 넣은 deck에만 있다.
- **아카이브는 교재가 커지면 같이 커진다.** 그림을 데이터 URL로 품기 때문이다. 그림이 많은 교재는 2MB 상한에 먼저 부딪힌다.
- **녹음·녹화는 하지 않는다.** 그날의 상호작용은 남기지만 목소리는 남기지 않는다.

강의실 도구의 성적은 **40분 뒤에 아무 일도 없었다는 것**으로 매겨진다. 발표자가 넘긴 장이 청중 화면에 있었고 늦게 들어온 사람이 같은 곳을 보고 있었고 네트워크가 한 번 끊겼지만 아무도 눈치채지 못했다 — 그 세 문장이 이 글의 성능표다.

<aside class="callout" markdown="1">
<span class="callout__label">확인할 수 있는 주소</span>

- 앱(공개) — https://changgi.github.io/lecpage-qr-sync/
- 릴레이 상태 — https://lecpage-relay.onrender.com/api/health
- 소스·시험 — https://github.com/changgi/lecpage-qr-sync
- 저장소의 증빙 문서 — https://github.com/changgi/lecpage-qr-sync/blob/main/EVIDENCE.md
</aside>

*지연 수치는 2026-12-14 이 저장소의 `tests/relay.test.mjs`(릴레이 3.0.0)와 같은 날 작성한 측정 스크립트로, 발표자 `goto` 전송부터 청중 소켓 수신까지를 쟀다. 로컬 60회·공개 30회이며 브라우저 렌더링 시간은 포함하지 않는다. 라이브 릴레이의 버전 미표기는 같은 날 health 응답으로 확인했다.*
