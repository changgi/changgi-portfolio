---
title: "Thirty Screens, One Page — Seventeen Milliseconds Behind the Presenter"
slug: live-lecture-sync
lang: en
date: 2026-12-14
category: architecture
summary: "Instead of printed handouts and a projector, the course file becomes a lecture site and a QR code puts the audience into one room. Presenter-to-audience page sync measured p50 17 ms and p95 19 ms over 30 rounds on the public relay. All 74 unit tests that could run today passed. Late joiners, permissions, an outdated relay build, and the record left after the talk — written from values we actually measured."
dek: "Moving course material onto a screen is easy. The hard parts are making thirty screens agree, letting the person who scans the code in minute 23 start on the right page, and keeping the lecture alive when the relay is an older build."
tags: ["real-time sync", "WebSocket", "SSE", "lecture tools", "HWP"]
og: /blog/og/lecture-sync-en.png
pair: /blog/posts/live-lecture-sync.html
brief:
  question: "What does it take to keep thirty screens on the same page as the presenter?"
  answer: "Turn the handout into a site and let a QR code put the room inside it: p50 17 ms and p95 19 ms over 30 rounds, with all 74 runnable unit tests green."
  audience:
    - "People running in-person or hybrid lectures"
    - "Engineers wiring real-time sync themselves"
    - "Planners who rebuild the handout after every session"
hook: "A presenter advances to slide 12. The projector follows. The paper in the audience's hands does not.\nWe replaced the paper with a room, and the room now moves in 17 milliseconds."
linkedin_problem: "Every lecture has the same broken moment: the presenter moves on, half the room is still looking for the page. Sharing a PDF over a projector does not fix attention, and a slide deck exported to images cannot be searched, summarised, or turned into a report afterwards."
linkedin_points:
  - "Course files in five formats (PDF, PPTX, DOCX, HWP, HWPX) become one deck, then a lecture site. A QR code puts a phone into a room; the presenter's page advance reaches the audience in p50 17 ms, p95 19 ms over 30 rounds on the public relay."
  - "The relay holds one state object per room (page, mode, revision, spot) and sends the same snapshot to everyone including the presenter. A joiner receives the current snapshot rather than a replay of past events, so a lost message cannot desynchronise the room."
  - "The same state travels over WebSocket or Server-Sent Events, so a blocked upgrade does not end the lecture; and when the deployed relay is an older build, the app folds the highlight signal into the 120-character announcement channel it already forwards."
linkedin_lesson: "Judge synchronisation by what happens when someone joins late, drops for ten seconds, or meets a server that does not know the new signal, rather than by average latency. Design for those three, and the happy path takes care of itself."
hashtags: ["#WebSockets", "#ServerSentEvents", "#EdTech", "#SystemDesign", "#PublicSector"]
---

Every lecture contains the same broken moment. The presenter is looking at a laptop, the audience is looking at a screen, and the material sits in each person's hands on paper. The presenter advances to slide 12; the projector follows; the paper does not. Someone bows their head to find page 12, and by the time they look up the presenter is on 13.

This tool exists to remove that moment. A presenter uploads the course file they already use, and it becomes a lecture site. Someone in the room scans the QR code on screen, and their phone joins the same lecture. When the presenter advances, the room advances. When the talk ends, the session remains as a single file.

The difficult sentences are the last two. "When the presenter advances, the room advances" is easy to demonstrate once. Keeping it true for forty minutes, across thirty devices, without a single divergence, is a different problem.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">The premise</span>

The quality of a synchronisation system is not its average latency. It is its ability to **recover when the room has already diverged**. Someone joins late, someone drops for ten seconds, someone meets a relay that predates the feature. All of them must end up on the same page. This article reports those three cases and the numbers we measured for them.
</aside>

## Turn the handout into a site and half the problem is gone

Five input formats are accepted: PDF, PPTX, DOCX, HWP and HWPX. Public-sector training material in Korea is almost always inside those five. Leave out HWP, the native word processor format, and half of the real lectures cannot be imported.

The conversion does not bake pages into images. It **extracts lines and builds structure**: headings, bullets, tables and numbered lists become slides, and the lecture state is layered on top. A deck rendered to images cannot be searched, cannot yield keywords, and cannot produce a report afterwards.

The structure suite passed **16 of 16** when re-run today. Two of those checks describe the character of the tool better than the rest.

- `enforceLimits` splits a slide with too many bullets and fills the minimum slide count. A slide carrying fourteen bullets cannot be read on any screen.
- `classifyLine` refuses to turn a table cell into a slide heading. The first cell of a table is usually an item name, not a section.

The first is a layout rule. The second is a **judgement about document structure**, and that is where a converter has to be careful. A badly split slide puts the presenter and the audience in different places for the rest of the talk.

## One room, one state

The relay keeps exactly **one state object** per room.

<!--code:server/server.mjs — room state-->
```js
state: { page: 0, mode: 'sync', rev: 0, ts: Date.now(), spot: null }
```

Four values travel: `page` (slide number), `mode` (synced or free), `rev` (revision counter) and `spot` (the line the presenter is pointing at). The screen is never transmitted. **The server owns the state; every screen draws it.**

When the presenter advances, the server updates its own state and broadcasts the **same snapshot** to every connection in the room. The presenter's own screen is not exempt. Give the presenter's screen a private path to change itself, and you will eventually have a presenter looking at a different slide than the room.

<!--code:server/server.mjs (comments translated for this article; logic unchanged)-->
```js
case 'goto': {
  if (client.role !== 'presenter') return;
  const page = Number(msg.page);
  if (!Number.isFinite(page)) return;
  room.state.page = Math.max(0, Math.round(page));
  room.state.mode = msg.mode === 'free' ? 'free' : room.state.mode;
  // A highlight from the previous slide means nothing on the new one.
  if (room.state.spot && room.state.spot.page !== room.state.page) room.state.spot = null;
  room.state.rev++;
  room.state.ts = Date.now();
  broadcast(room, roomSnapshot(room));
  persistSoon();
  return;
}
```

Three details matter.

1. **The permission check is the first line.** A non-presenter message is dropped silently. No error is returned, because an error toast on an audience phone during a lecture is itself a failure.
2. **Advancing clears the highlight.** Having pointed at line 3 of slide 5, then moving to slide 6, that line no longer exists. Keep it and the audience sees a ghost highlight on an unrelated slide.
3. **`rev` increments.** A screen that joined late can compare numbers and know whether what it holds is current.

A `spot` message carries one line index and a label capped at 80 characters. It does **not** carry the text of the sentence. The audience screen draws the highlight on the same line of its own copy, and uses the label only as a caption chip.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="Diagram: the presenter screen sends signals into the relay's room state, and the relay broadcasts the same snapshot to audience screens over both WebSocket and Server-Sent Events. A late joiner receives the current snapshot on entry and starts on the same slide and the same highlight.">
  <defs>
    <marker id="en1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#8a5715"/>
    </marker>
    <marker id="en2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#1d6444"/>
    </marker>
  </defs>
  <g font-family="Noto Sans KR, sans-serif" font-size="13">
    <rect x="20" y="20" width="860" height="380" fill="#fbf8f1" stroke="#d3c6ae"/>
    <text x="40" y="48" font-size="12" letter-spacing="2" fill="#8a5715">ONE ROOM · ONE STATE · TWO TRANSPORTS</text>

    <rect x="40" y="90" width="180" height="130" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="56" y="116" font-weight="600">Presenter screen</text>
    <text x="56" y="138" fill="#6d6455" font-size="12">deck + presenter console</text>
    <text x="56" y="158" fill="#6d6455" font-size="12">goto · spot · quiz · intro</text>
    <text x="56" y="180" fill="#8a5715" font-size="12">only role=presenter</text>
    <text x="56" y="200" fill="#8a5715" font-size="12">may change state</text>

    <rect x="300" y="80" width="290" height="150" fill="#e2efe7" stroke="#1d6444"/>
    <text x="316" y="106" font-weight="600" fill="#1d6444">Relay · room state</text>
    <text x="316" y="130" fill="#3c362b" font-size="12">page · mode · rev · spot</text>
    <text x="316" y="150" fill="#3c362b" font-size="12">reactions · questions · checks · quiz</text>
    <text x="316" y="170" fill="#6d6455" font-size="12">join = current snapshot, sent at once</text>
    <text x="316" y="190" fill="#6d6455" font-size="12">room code A-Z0-9 · 12-hour TTL</text>
    <text x="316" y="212" fill="#1d6444" font-size="12">WebSocket blocked, SSE carries the same</text>

    <rect x="680" y="70" width="180" height="80" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="696" y="96" font-weight="600">Audience phone</text>
    <text x="696" y="118" fill="#6d6455" font-size="12">joins by QR · 390px wide</text>
    <text x="696" y="138" fill="#6d6455" font-size="12">reads state, never writes it</text>

    <rect x="680" y="165" width="180" height="80" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="696" y="191" font-weight="600">Late joiner</text>
    <text x="696" y="213" fill="#6d6455" font-size="12">same slide, same highlight</text>
    <text x="696" y="233" fill="#6d6455" font-size="12">no replay from the beginning</text>

    <rect x="40" y="270" width="820" height="105" fill="#f4eee3" stroke="#d3c6ae"/>
    <text x="56" y="296" font-weight="600">After the talk — one-file archive</text>
    <text x="56" y="320" fill="#6d6455" font-size="12">deck + attendance · reactions · per-slide checks · quiz distribution · questions · notes · keywords · next steps</text>
    <text x="56" y="342" fill="#6d6455" font-size="12">images embedded as data URLs, so the file opens on its own with zero external requests</text>
    <text x="56" y="364" fill="#8a5715" font-size="12">a 2 MB ceiling is enforced by a test — small enough to send anywhere</text>

    <path d="M220 145 H298" stroke="#8a5715" stroke-width="1.5" fill="none" marker-end="url(#en1)"/>
    <text x="228" y="136" font-size="11" fill="#8a5715">signal</text>
    <path d="M590 120 H678" stroke="#1d6444" stroke-width="1.5" fill="none" marker-end="url(#en2)"/>
    <path d="M590 145 H620 V205 H678" stroke="#1d6444" stroke-width="1.5" fill="none" marker-end="url(#en2)"/>
    <text x="600" y="112" font-size="11" fill="#1d6444">snapshot</text>
  </g>
</svg>
<figcaption>Figure 1. Only the presenter changes state; the relay pushes the same snapshot down two transports. Joining is not a replay of the past — it is a copy of the present.</figcaption>
</figure>

## The measurement: seventeen milliseconds

These are values from re-running the repository's tests today. Latency is measured from the moment the presenter's `goto` leaves until the audience socket receives the state for that slide.

| Measurement | Condition | Value |
|---|---|---|
| Presenter to audience (local) | 60 rounds, same machine, loopback | p50 **1 ms**, p95 1 ms, max 2 ms |
| Presenter to audience (public) | 30 rounds, `wss://lecpage-relay.onrender.com` | p50 **17 ms**, p95 19 ms, max 20 ms |
| Connection handshake | presenter and audience, two sockets | 258 ms |
| Relay protocol tests | 25 checks, relay 3.0.0 | **25 / 25** |
| Structure, report, archive, compat | 16 + 13 + 12 + 8 | **49 / 49** |

How to read them matters more than the numbers.

- **1 ms is not a boast.** Two sockets on one machine produce that. What it establishes is narrower: the relay holds no state back. It does not queue, debounce or batch the broadcast.
- **17 ms is closer to reality.** The public relay sits in another region and the round trip crosses a network. All 30 rounds arrived, with a maximum of 20 ms. Low variance matters more than low latency here: a system that swings between 100 ms and 3,000 ms teaches the presenter not to trust it.
- **The browser is not in these numbers.** The figures stop when the socket receives the message. What a person perceives adds rendering.

Only one thing was done for speed: **send less.** A state message is a single JSON line. Images, deck bodies and sentence text never travel on the real-time path. The deck is uploaded to the room once and each phone downloads that file separately, refetching only when `deckRev` changes. Numbers are all that move in real time.

## The real test is the person who joins late

Synchronisation breaks at **entry** more often than during the talk. Someone scans the code in minute 23. Their screen must start on slide 8, not slide 1, and must also show the line the presenter is currently pointing at.

So joining **copies the current snapshot once** instead of replaying the events in order.

<!--code:server/server.mjs — snapshot on entry-->
```js
function roomSnapshot(room) {
  return {
    t: 'state', room: room.code, page: room.state.page, mode: room.state.mode,
    rev: room.state.rev, deckRev: room.deckRev, hasDeck: !!room.deck,
    audience: [...room.clients].filter((c) => c.role !== 'presenter').length,
    presenters: [...room.clients].filter((c) => c.role === 'presenter').length,
    // the line the presenter is pointing at — late joiners see it too
    spot: room.state.spot || null, ts: room.state.ts,
  };
}
```

Replay is hazardous in a lecture room for two reasons. First, if a new event arrives mid-replay, the ordering gets complicated in exactly the moment you cannot afford it. Second, if any event was lost, replay cannot recover it. A snapshot is indifferent to loss: **one current value is enough for the room to be correct.**

The tests check this directly — "audience receives the current state on connect", "a late joiner sees the line currently being pointed at", "a late joiner starts on the current slide (5)". All passed in today's 25-check run.

## Permissions belong to the server, not the screen

The audience app does hide the navigation buttons. That is politeness, not defence. Open the browser console and you can call the hidden handler.

So the server repeats the check. An audience `goto` is dropped silently — same for `spot`, `intro` (the opening animation) and `mode`. Three tests confirm it: "the audience cannot change the highlight", "the audience cannot change the page", "the audience cannot trigger the intro". Each of those tests fails if the guard is removed.

There is one necessary asymmetry. Audience reactions, questions and quiz answers must be **allowed**. So permission is not "presenter only" globally; it is decided **per event**. Reactions and questions from anyone, state changes from the presenter alone.

## With one bridge, the lecture stops

Lecture-room networks are not friendly. Institutional Wi-Fi sometimes refuses the WebSocket upgrade, and proxies quietly close long-lived connections. Showing "your browser does not support WebSocket" at that point ends the lecture.

So the same state also goes out as **Server-Sent Events**. On the server, the send function knows both branches.

<!--code:server/server.mjs — send-->
```js
function sendTo(client, data) {
  if (client.kind === 'ws') {
    if (client.ws.readyState === client.ws.OPEN) client.ws.send(data);
  } else if (client.res) {
    client.res.write(`data: ${data}\n\n`);
  }
}
```

One payload, two paths. The tests state it plainly — "the SSE stream opens (text/event-stream)" and "pages follow over SSE when WebSocket is unavailable". Both passed today.

SSE is one-way, which is the cost. An audience reaction cannot travel down an SSE stream, so an SSE-connected audience page posts reactions back over HTTP. **Reads over SSE, writes over POST.** Where WebSocket works, both fit in one line.

## Meeting an older server

Deployment always lags somewhere. Today the live relay's health endpoint answered:

<!--code:relay /api/health response-->
```text
{"ok":true,"service":"lecpage-relay","rooms":0,"uptime":3,"now":1797205130582}
```

The app is `3.0.0`; the relay has **no `version` field at all**. That means an older build, and older builds do not know the `spot` signal. Turn the highlight on naively in that state and it works only on the presenter's screen. The presenter concludes the feature is broken, and the audience sees nothing.

The fix is to stop requiring the new signal and instead ride a channel the relay already forwards. The relay passes the presenter's announcement message to the audience, and that channel is capped at 120 characters. So the highlight is folded into a string under 120 characters, sent as an announcement, and the audience app recognises that string and draws the highlight locally.

The compatibility contract has its own tests — "the compat signal fits in 120 characters (spot)", "a malformed signal is discarded quietly", "spot and intro round-trip". All 8 passed. The cost is explicit too: **in compatibility mode a written note cannot be distinguished from a question.** That limitation disappears when the relay is redeployed at v3, and until then it belongs in the documentation rather than in a support ticket.

## What remains when the talk ends

A lecture tool tends to become useless the moment the lecture ends. So export was built as a **session archive**, not a deck HTML.

One file holds the course material and the day's record — attendance, reaction totals, per-slide "I am following" checks, quiz choice distribution, questions, notes, keywords, what to read next. Images are embedded as data URLs, so the result is a single HTML file with **zero external requests** that renders when opened from `file://`.

There is a ceiling on it. The archive must stay under 2 MB, and a test enforces that. Without a ceiling you get a 30 MB file carrying every image, which cannot be sent by mail or posted to a board — and an archive nobody can send is not an archive.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured — re-run 14 December 2026</span>

- Unit tests **74 / 74** (relay 25, structure 16, report 13, archive 12, compat 8). Of the 175 the repository records, the other 101 were not re-run this time: browser E2E 64, static 12, live 17 and 8 HWP parser tests.
- The 8 HWP parser tests **could not be re-run**: the fixture `samples/sample.hwp` is not shipped in the repository. A test that was not run is not counted as passed.
- Live app `https://changgi.github.io/lecpage-qr-sync/app/` — HTTP **200** in 0.148 s, serving `<meta name="lecpage-version" content="3.0.0">`.
- Public relay latency, 30 rounds — p50 17 ms, p95 19 ms, max 20 ms, 30 of 30 delivered.
</aside>

## What this tool does not do

- **No character-level highlight.** Currently the unit is a line; for PDF decks it is a page. A presenter who wants to underline half a sentence cannot.
- **Quizzes exist only where the deck has them.** The converter does not invent quiz slides. They live in the demo deck, or in a deck that carries `kind: 'quiz'`.
- **The archive grows with the deck.** Images are embedded, so an image-heavy deck hits the 2 MB ceiling first.
- **No recording.** The day's interactions are kept; the voice is not.

A classroom tool is graded not by its feature list but by the fact that **nothing happened for forty minutes**. The slide the presenter advanced to was on every phone, the person who joined late was looking at the same line, the network dropped once and nobody noticed. Those three sentences are this article's performance table.

<aside class="callout" markdown="1">
<span class="callout__label">Where to check</span>

- App (public) — https://changgi.github.io/lecpage-qr-sync/
- Relay health — https://lecpage-relay.onrender.com/api/health
- Source and tests — https://github.com/changgi/lecpage-qr-sync
- Repository evidence file — https://github.com/changgi/lecpage-qr-sync/blob/main/EVIDENCE.md
</aside>

*Latency figures were measured on 14 December 2026 with `tests/relay.test.mjs` (relay 3.0.0) and a measurement script written the same day, timing the interval from the presenter's `goto` send to the audience socket's receive: 60 rounds locally, 30 over the public relay. Browser rendering time is not included. The missing version field on the live relay was confirmed from its health response on the same day.*
