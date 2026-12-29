---
title: "같은 백엔드를 Python·Rust·Rattle로 다시 쓰면 무엇이 빨라지나?"
slug: shipfast-core-three-languages
lang: ko
date: 2026-12-29
category: architecture
summary: "쉽패스트(ShipFast AI) 백엔드 코어의 7개 라우트와 도메인 규칙을 Python FastAPI, Rust std, Rattle 세 언어로 각각 구현했다. 같은 42개 요청의 상태코드와 응답 본문 바이트가 42/42 일치했다. 12월 29일 재측정에서 콜드 스타트는 223.41ms에서 2.62ms(85.3배), 피크 RSS는 50.6MB에서 0.83MB(60.8배)였고 웜 처리량은 5,927.5에서 10,272.9 req/s(1.73배)였다. Rattle은 불변식 35건을 통과했고 계약 증명은 2GiB 메모리 한도에 막혔다."
dek: "같은 지갑·웹훅·BYOK 규칙을 세 번 구현했으니 남는 차이는 언어 몫이다. 콜드 스타트와 메모리에서는 큰 차이가 났고, 요청마다 새 연결을 여는 웜 워크로드에서는 차이가 작았다. 12월 25일과 29일 두 날의 측정값을 함께 둔다."
tags: ["Rust", "Rattle", "FastAPI", "Benchmark", "Evals"]
og: /blog/og/shipfast-core-ko.png
pair: /blog/en/posts/shipfast-core-three-languages.html
brief:
  question: "같은 백엔드 계약을 Python·Rust·Rattle로 다시 쓰면 콜드 스타트와 메모리는 얼마나 달라지나?"
  answer: "42개 요청의 상태코드와 본문 바이트가 42/42 일치했다. 12월 29일 재측정에서 콜드 스타트는 223.41ms에서 2.62ms(85.3배), 피크 RSS는 50.6MB에서 0.83MB(60.8배)였고 웜 처리량은 1.73배였다."
  audience:
    - "같은 백엔드를 다른 언어로 다시 쓰려는 개발자"
    - "콜드 스타트와 메모리 한도를 재는 서버리스 엔지니어"
    - "에이전트가 만든 코드를 계약 회귀 테스트로 검증하려는 팀"
  layers:
    - "1층 — 42개 시나리오 바이트 일치"
    - "2층 — 콜드 스타트·RSS·웜 처리량"
    - "3층 — Rattle 불변식과 막힌 증명"
---

12월 25일과 29일, 쉽패스트(ShipFast AI)의 백엔드 코어를 세 가지 언어로 나란히 돌렸다. 원본은 Next.js와 Supabase로 만든 쉽패스트 앱이다. 그 안의 도메인 규칙과 HTTP 계약만 떼어 Python(FastAPI), Rust(std만 사용), Rattle(Rust 다이얼렉트)로 다시 썼다. 같은 42개 요청을 보내 상태코드와 응답 본문 바이트를 맞댄 결과가 42/42 일치였다. 콜드 스타트는 223.41ms에서 2.62ms, 피크 RSS는 50.6MB에서 0.83MB가 됐다.

하지만 웜 처리량은 1.73배 차이에 그쳤다. 하루 전 12월 25일 측정에서는 1.36배였다. 이 글은 세 구현이 같게 지킨 것과 빨라진 폭, Rattle이 멈춘 자리를 측정값 그대로 적는다.

## 같은 지갑 규칙을 Python·Rust·Rattle이 각각 들고 있다

쉽패스트 앱의 돈 경로는 세 파일에서 나온다. 플랜은 $49/$99/$199 세 개이고 각각 500·1,000·2,500크레딧을 지급한다. Polar 웹훅은 Standard Webhooks 방식의 HMAC-SHA256 서명과 ±300초 시계 창을 확인한다. 크레딧은 1,000토큰을 1크레딧으로 바꾸고 최소 1을 보장하며 월 한도 100을 넘으면 결제를 거절한다. BYOK 키는 마스킹만 돌려주고 평문을 응답에 담지 않는다.

이 규칙을 7개 HTTP 라우트로 옮겼다. `GET /health`, `GET /pricing`, `GET /credits/balance`, `POST /credits/consume`, `POST /webhooks/polar`, `POST /byok/validate`, `GET /auth/session`이다. 404와 405는 `{"error":{"code","message"}}` 봉투로 답한다. 시계는 `SHIPFAST_FIXED_NOW=1798156800`(2026-12-25T00:00:00Z)으로 고정했고 사용자 6명과 웹훅·권한·경계 시나리오 42개를 공통 파일로 두었다.

세 구현의 크기는 이렇다. Python은 앱 836줄에 테스트 390줄이고 `pytest` 24건이 통과했다(오늘 재실행 0.36초). Rust는 소스 2,480줄에 테스트 333줄이고 외부 crate 0개, `unsafe` 0줄이며 `cargo test --release` 15건이 통과했다(오늘 재실행). Rattle은 `main.rt` 225줄에 불변식 함수 12개와 자체 검사 35건을 담았다. 프리빌드 rattle로 컴파일한 바이너리가 `35 checks, 0 failures`를 출력했다(오늘 재실행).

<figure>
<svg viewBox="0 0 900 440" role="img" aria-label="도해: 쉽패스트 백엔드 코어를 Python FastAPI, Rust std, Rattle 세 구현으로 만들고 같은 요청 42개를 상태코드와 본문 바이트로 비교한다. Python은 앱 836줄에 pytest 24건, Rust는 2,480줄에 unsafe 0줄과 cargo test 15건, Rattle은 main.rt 225줄에 불변식 12함수와 35건 검사다. 세 구현에 같은 요청 42개를 보내 42/42 일치를 확인했고, 12월 29일 벤치에서 콜드 스타트 85.3배, 피크 RSS 60.8배, 웜 처리량 1.73배였다.">
  <rect x="0" y="0" width="900" height="440" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">같은 계약 7개 라우트를 세 구현으로 — 42개 요청을 바이트로 채점</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">ShipFast AI 백엔드 코어 · 2026-12-25 / 12-29 · common/scenarios.json 42개 · 고정 시계 2026-12-25T00:00:00Z</text>

  <rect x="16" y="72" width="270" height="104" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="30" y="94" font-size="12.5" font-weight="700" fill="#0f766e">① Python · FastAPI</text>
  <text x="30" y="114" font-size="11" fill="#0f172a">앱 836줄 · 테스트 390줄</text>
  <text x="30" y="133" font-size="11" fill="#0f172a">pytest 24 passed · 0.36 s</text>
  <text x="30" y="152" font-size="11" fill="#0f172a">콜드 223.41 ms · RSS 50.6 MB</text>
  <text x="30" y="168" font-size="10.5" fill="#64748b">의존성 14개 패키지</text>

  <rect x="315" y="72" width="270" height="104" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="329" y="94" font-size="12.5" font-weight="700" fill="#0f766e">② Rust · std만</text>
  <text x="329" y="114" font-size="11" fill="#0f172a">2,480줄 · crate 0 · unsafe 0</text>
  <text x="329" y="133" font-size="11" fill="#0f172a">cargo test 15 passed</text>
  <text x="329" y="152" font-size="11" fill="#0f172a">콜드 2.62 ms · RSS 0.83 MB</text>
  <text x="329" y="168" font-size="10.5" fill="#64748b">바이너리 620,968 B · 빌드 4.64 s</text>

  <rect x="614" y="72" width="270" height="104" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="628" y="94" font-size="12.5" font-weight="700" fill="#b45309">③ Rattle · Rust 다이얼렉트</text>
  <text x="628" y="114" font-size="11" fill="#0f172a">main.rt 225줄 · 불변식 12함수</text>
  <text x="628" y="133" font-size="11" fill="#0f172a">35 checks, 0 failures</text>
  <text x="628" y="152" font-size="11" fill="#0f172a">컴파일 0.32 s · 129,832 B</text>
  <text x="628" y="168" font-size="10.5" fill="#b45309">계약 증명은 2 GiB 한도에 막힘</text>

  <line x1="151" y1="176" x2="151" y2="206" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229a)"/>
  <line x1="450" y1="176" x2="450" y2="206" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229a)"/>
  <line x1="749" y1="176" x2="749" y2="206" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229a)"/>

  <rect x="110" y="208" width="680" height="76" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="124" y="232" font-size="12.5" font-weight="700" fill="#0f172a">같은 요청 42개 → 상태코드 + 응답 본문 바이트 완전 비교</text>
  <text x="124" y="252" font-size="11" fill="#334155">헬스·가격 2 · 세션 4 · 크레딧 10 · Polar 웹훅 15 · BYOK 5 · 라우팅 2 · 최종 잔액 4</text>
  <text x="124" y="271" font-size="10.5" fill="#64748b">bench/run_scenarios.py · JSON 키 순서까지 같은 직렬화 · 2026-12-29 재실행</text>

  <line x1="300" y1="284" x2="300" y2="310" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229a)"/>
  <line x1="600" y1="284" x2="600" y2="310" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1229a)"/>

  <rect x="110" y="312" width="360" height="70" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="124" y="336" font-size="12.5" font-weight="700" fill="#0f766e">파리티 42/42 일치 (ALL MATCH)</text>
  <text x="124" y="356" font-size="11" fill="#0f172a">기대와 다른 응답 0건 · 401·402·404·405 봉투까지</text>
  <text x="124" y="373" font-size="10.5" fill="#64748b">중복 웹훅 duplicate_event · 같은 order granted:false</text>

  <rect x="490" y="312" width="300" height="70" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="504" y="336" font-size="12.5" font-weight="700" fill="#0f172a">벤치 재측정 · 2026-12-29</text>
  <text x="504" y="356" font-size="11" fill="#0f172a">콜드 85.3× · RSS 60.8× · 웜 1.73×</text>
  <text x="504" y="373" font-size="10.5" fill="#64748b">2,000건 × 3회 · 요청마다 새 연결 · 중앙값</text>

  <rect x="16" y="398" width="868" height="30" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="418" font-size="10.5" fill="#64748b">출처: deliverables/shipfast-3way-benchmark/COMPARISON_REPORT.md · raw/bench_results.json (2026-12-29 08:41 KST·raw/bench_results_20261225.json 보존)</text>
  <defs>
    <marker id="arr1229a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>그림 1. 세 구현과 42개 시나리오 하네스. 같은 계약에 같은 응답을 내는지가 먼저다. 속도는 그다음이다.</figcaption>
</figure>

## 42개 요청을 순서대로 보내고 상태코드와 본문을 바이트로 맞댔다

파리티 하네스는 같은 요청 바이트를 Python 서버와 Rust 서버에 순서대로 보낸 뒤 상태코드와 응답 본문 문자열을 완전 비교한다. JSON은 키 순서까지 같게 직렬화한다. Python은 `json.dumps(ensure_ascii=False, separators=(",",":"))`로, Rust는 직접 만든 JSON 작성기로 쓴다. 오늘 다시 돌린 하네스도 `PARITY: 42/42 scenarios identical (ALL MATCH)`를 출력했다.

| 묶음 | 개수 | 대표 시나리오 | 결과 |
|---|---:|---|---|
| 헬스·가격 | 2 | `/health` 고정 시계 · `/pricing` | 200 일치 |
| 세션 | 4 | 헤더 없음 401 · 서명 1글자 조작 401 `invalid_session` · 만료 401 `session_expired` | 일치 |
| 크레딧 | 10 | 1,500토큰→2크레딧(1500→1498) · 같은 ref 재시도 `charged:false,duplicate:true` · 잔액 0 → 402 · 월 한도 → 402 `monthly_cap_reached` | 일치 |
| Polar 웹훅 | 15 | `order.paid` EARLY → +500 · 같은 webhook-id 재전송 `duplicate_event` · 새 id·같은 order → `granted:false` · 잘못된 서명 401 · 301초 지연 401 · 본문 1바이트 변조 401 | 일치 |
| BYOK | 5 | 유효 키 → `••••••••1234`(평문 미노출) · 짧은 키 400 · 내부 공백 400 | 일치 |
| 라우팅 | 2 | 404 `not_found` · `DELETE /pricing` 405 `method_not_allowed` | 일치 |
| 최종 잔액 | 4 | user_rich 1,998(1500−2+500) · user_poor 2,501(1+2,500) · user_zero 1,000 · user_by_email 1,000 | 일치 |

가장 눈에 띄는 대목은 웹훅이다. 정상 결제 한 건이 500크레딧을 지급한다. 같은 이벤트가 다시 오면 아무것도 바꾸지 않는다. 이벤트 id가 새로워도 주문 ref가 같으면 `granted:false`와 "Ledger ref already existed"를 돌려준다. 서명 검증이 실패하거나 타임스탬프가 300초를 넘거나 본문이 1바이트라도 바뀌면 401이다. 세 구현이 이 모든 경계에서 같은 바이트를 냈다.

## 콜드 스타트 223.41ms가 2.62ms가 됐다

오늘(12월 29일 08:41 KST) 같은 벤치마크를 다시 돌렸다. 워크로드는 10개 요청을 순환하고 요청마다 새 TCP 연결을 연다. 워밍업 100건 뒤 2,000건씩 3회 측정하고 중앙값을 쓴다. 콜드 스타트는 프로세스를 띄우고 첫 `/health` 200까지를 5회 잰 값이다.

| 지표 | Python FastAPI | Rust std | 배수 | 12월 25일 값과 배수 |
|---|---:|---:|---:|---|
| 콜드 스타트 중앙값 | 223.41 ms | 2.62 ms | 85.3× | 212.27 → 2.62 ms (81.0×) |
| 피크 RSS | 50.6 MB | 0.83 MB | 60.8× | 49.9 → 0.94 MB (53.0×) |
| 웜 처리량 | 5,927.5 req/s | 10,272.9 req/s | 1.73× | 6,041.7 → 8,218.7 req/s (1.36×) |
| p50 | 0.159 ms | 0.090 ms | 1.77× | 0.156 → 0.114 ms (1.37×) |
| p95 | 0.220 ms | 0.142 ms | 1.55× | 0.218 → 0.192 ms (1.14×) |
| p99 | 0.286 ms | 0.203 ms | 1.41× | 0.280 → 0.256 ms (1.09×) |
| 최대 | 0.492 ms | 0.455 ms | 1.08× | 0.726 → 0.617 ms (1.18×) |

콜드 스타트 표본은 Python이 745.42, 223.41, 218.02, 224.82, 221.50ms였고 Rust가 3.17, 2.63, 2.58, 2.60, 2.62ms였다. 12월 25일 Python의 첫 표본이 1,235.34ms였던 것처럼 첫 한 번은 페이지 캐시가 식어 크게 나온다. 중앙값으로 비교한다. 피크 RSS는 `/proc/<pid>/status`의 `VmHWM`을 읽었다. 세 회차 값은 Python 51,676·51,852·51,768KB, Rust 980·848·852KB였다.

## 웜 처리량은 1.36배와 1.73배 사이에서 흔들렸다

같은 코드로 이틀 연속 재니 웜 처리량 배수가 1.36배와 1.73배로 벌어졌다. Rust의 세 회차 값이 12월 25일 8,070.2·8,384.9·8,218.7 req/s였다가 오늘 9,190.1·10,345.8·10,272.9 req/s로 올라갔다. Python은 5,754.7·6,041.7·6,091.3에서 5,927.5·5,904.8·6,091.1로 거의 그대로였다.

왜 웜 차이가 작은지는 워크로드를 보면 나온다. 요청당 JSON이 수백 바이트이고 HMAC-SHA256은 Python `hmac`도 OpenSSL(C)이라 연결 수립과 syscall, 파싱 오버헤드가 시간을 지배한다. 이 컨테이너에서 잰 TCP connect+close 바닥값은 p50 0.020ms·p95 0.030ms다. Python/uvicorn은 단일 이벤트 루프로 비동기 처리한다. Rust 서버는 연결마다 스레드를 만든다. 표본이 3회라서 p95와 p99는 최댓값에 가깝다. 더 큰 본문과 동시 연결, CPU가 무거운 작업에서의 순위는 측정하지 않았다.

차이가 커지는 곳은 콜드 스타트와 메모리다. 서버리스나 CLI처럼 프로세스를 자주 띄우는 자리에서는 223ms와 2.62ms의 차이가 누적된다. 상주 서버 한 대에서 초당 요청 수만 보면 1.4~1.7배 차이로 좁혀진다.

## Rust는 외부 crate 없이 SHA-256과 JSON 파서를 직접 썼다

Rust 구현은 std만 쓴다. 외부 crate가 0개라 SHA-256/HMAC(RFC 4231 벡터로 검증), base64, JSON 파서와 직렬화, HTTP/1.1 파서, 스레드 서버, epoch↔ISO 날짜 변환까지 직접 들어 있다. `unsafe`는 한 줄도 없다. 이 컨테이너에 gcc·cc·clang 같은 C 링커가 없어서 musl 정적 타깃에 rustc 번들 `rust-lld`와 `link-self-contained=yes`로 우회했다. 클린 릴리스 빌드는 4.64초, 바이너리는 620,968바이트(606.4KB, static-pie, stripped)다.

Python 쪽은 앱 836줄에 런타임 의존성 14개 패키지가 붙는다. 오늘 벤치 스크립트가 집계한 의존성 크기는 14.4MB이고 12월 25일 리포트의 값은 15.8MB였다(CPython 런타임은 별도). 기능은 같지만 배포물의 모양이 다르다. 하나는 인터프리터와 패키지 묶음이고 다른 하나는 606KB 정적 바이너리 하나다.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="도해: Rattle 컴파일 파이프라인. main.rt 225줄을 interface 0.09초, bodies 0.02초, object dev 0.14초, link 0.07초로 컴파일해 합계 0.32초, 바이너리 129,832바이트를 얻었다. 실행은 0.0003초, RSS 12.0MB, 불변식 35건 통과다. 계약 증명 rattle contracts는 AnTT 세션 term 아레나 커밋에서 OOM으로 죽었다(exit -6, 4.3초, RSS 269MB). verdict는 core.theorem 881MB, std.theorem 864MB를 읽어야 해 512MiB 파일 한도를 넘고, 업스트림 요구는 컴파일러 16GiB RAM이다. 따라서 정형 검증 통과는 아니다.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Rattle은 불변식까지 컴파일했고 계약 증명에서 멈췄다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">anthropics/rattle 3237c14 프리빌드 · main.rt 225줄 · dev(unproved) 빌드 · 컨테이너 RLIMIT_DATA 2 GiB · RAM 3.9 GiB · 스왑 0</text>

  <text x="24" y="82" font-size="12" font-weight="700" fill="#0f766e">① 컴파일·실행 — 통과</text>
  <rect x="16" y="92" width="150" height="62" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="28" y="114" font-size="11.5" font-weight="700" fill="#0f172a">interface</text>
  <text x="28" y="132" font-size="11" fill="#334155">0.09 s · 21.1 MB</text>
  <text x="28" y="146" font-size="10" fill="#64748b">rti + rtc</text>

  <rect x="178" y="92" width="150" height="62" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="190" y="114" font-size="11.5" font-weight="700" fill="#0f172a">bodies</text>
  <text x="190" y="132" font-size="11" fill="#334155">0.02 s · 22.7 MB</text>
  <text x="190" y="146" font-size="10" fill="#64748b">rtb + rtg</text>

  <rect x="340" y="92" width="150" height="62" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="352" y="114" font-size="11.5" font-weight="700" fill="#0f172a">object (dev)</text>
  <text x="352" y="132" font-size="11" fill="#334155">0.14 s · 14.0 MB</text>
  <text x="352" y="146" font-size="10" fill="#64748b">.rts</text>

  <rect x="502" y="92" width="150" height="62" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="514" y="114" font-size="11.5" font-weight="700" fill="#0f172a">link --unproved</text>
  <text x="514" y="132" font-size="11" fill="#334155">0.07 s · 11.8 MB</text>
  <text x="514" y="146" font-size="10" fill="#64748b">합계 0.32 s</text>

  <rect x="670" y="92" width="214" height="62" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="682" y="112" font-size="11.5" font-weight="700" fill="#0f766e">shipfast_rattle 129,832 B</text>
  <text x="682" y="130" font-size="11" fill="#0f172a">실행 0.0003 s · RSS 12.0 MB</text>
  <text x="682" y="146" font-size="11" fill="#0f766e">35 checks, 0 failures</text>

  <text x="24" y="194" font-size="12" font-weight="700" fill="#b45309">② 계약 증명 — 차단</text>
  <rect x="16" y="204" width="420" height="110" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="30" y="226" font-size="12" font-weight="700" fill="#b45309">rattle contracts · AnTT 증명</text>
  <text x="30" y="246" font-size="11" fill="#0f172a">세션 term 아레나 커밋에서 Out of memory (os error 12)</text>
  <text x="30" y="264" font-size="11" fill="#0f172a">exit −6 · 4.3 s · RSS 269 MB · 27 GiB 주소공간 요구</text>
  <text x="30" y="283" font-size="11" fill="#334155">RLIMIT_DATA 2 GiB · RLIMIT_FSIZE 512 MiB · CPU 300 s</text>
  <text x="30" y="301" font-size="10.5" fill="#64748b">verdict: core.theorem 881 MB · std.theorem 864 MB &gt; 512 MiB</text>

  <rect x="456" y="204" width="428" height="110" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="470" y="226" font-size="12" font-weight="700" fill="#0f172a">이 컨테이너에서 불가능한 것</text>
  <text x="470" y="246" font-size="11" fill="#334155">계약 requires/ensures 초안은 미검증 상태로 보관</text>
  <text x="470" y="264" font-size="11" fill="#334155">업스트림 요구: 컴파일러 16 GiB · 부트스트랩 32 GiB·12코어·4~6 h</text>
  <text x="470" y="283" font-size="11" fill="#334155">공식 Bazel 경로는 gcc 없음으로 실패(Cannot find gcc or CC)</text>
  <text x="470" y="301" font-size="10.5" fill="#64748b">같은 커밋 프리빌드 rattle로 Bazel 스텝을 CLI로 재현</text>

  <rect x="16" y="332" width="868" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="354" font-size="11.5" fill="#0f172a">결과: 증명 없는 dev 빌드에서 불변식 35건 통과까지 · 정형 검증 통과는 아님 · 16 GiB 이상 환경에서 contracts를 이어서 실행</text>
  <text x="30" y="374" font-size="10.5" fill="#64748b">출처: shipfast-rattle/feasibility/05_compile_and_run.log · 06_proof_attempt.log · 06_contracts_attempt.log (2026-12-25) · 오늘은 바이너리 실행만 재확인</text>
  <defs>
    <marker id="arr1229b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>그림 2. Rattle 빌드 4단계와 막힌 증명 단계. 0.32초 컴파일과 35건 검사는 통과했다. 기계 증명은 메모리 한도에서 멈췄다.</figcaption>
</figure>

<!--code:deliverables/shipfast-3way-benchmark/shipfast-rattle/rattle_crate/src/main.rt · evaluate_gate-->
```rust
fn evaluate_gate(balance: i64, monthly_spent: i64, monthly_cap: i64) -> Gate {
    if balance < 1 {
        return Gate::InsufficientCredits;
    }
    if monthly_cap > 0 && monthly_spent >= monthly_cap {
        return Gate::MonthlyCapReached;
    }
    Gate::Allow
}

fn spend_balance(balance: i64, amount: i64) -> Option<i64> {
    if balance < amount { None } else { Some(balance - amount) }
}
```

## Rattle은 불변식 35건을 통과하고 증명 단계에서 멈췄다

Rattle은 Anthropic이 12월 17일 공개한 에이전트용 언어다. Rust 문법에 `requires`/`ensures` 계약을 붙이고 AnTT 증명기로 기계 검증한다. 이번 비교에서는 같은 커밋(`3237c14`)의 재현 가능한 프리빌드 rattle로 `main.rt` 225줄을 실제로 컴파일해 실행했다. interface 0.09초, bodies 0.02초, object(dev) 0.14초, link 0.07초로 합 0.32초였다. 바이너리는 129,832바이트이다. 실행은 0.0003초에 피크 RSS 12.0MB였다. 35건 검사에 실패는 0건이다.

문제는 그 다음이다. 계약 증명(`rattle contracts`)은 AnTT가 세션 term 아레나를 커밋하다가 `Out of memory (os error 12)`로 죽었다(exit −6, 4.3초, RSS 269MB). 컨테이너 한도는 `RLIMIT_DATA` 2GiB, `RLIMIT_FSIZE` 512MiB, RAM 3.9GiB, 스왑 0이다. `verdict`가 읽어야 하는 `core.theorem`은 881MB, `std.theorem`은 864MB라 512MiB 파일 한도로는 만들 수도 없다. 업스트림 요구는 컴파일러 16GiB RAM, 부트스트랩 32GiB·12코어·4~6시간이다.

그래서 이번 Rattle 결과는 "증명 없는 dev 빌드에서 불변식 35건 통과"까지이고 정형 검증 통과는 아니다. Rattle 구현은 HTTP 서버를 이식한 것이 아닌 12개 불변식 함수라서 42개 시나리오 이식도 아니다. 계약 초안(`requires`/`ensures`)은 `draft_uncompiled/`에 미검증 상태로 남아 있다.

## 다시 쓸 때 지켜야 할 것은 속도보다 승인 게이트의 응답이다

세 언어 비교에서 배포 여부를 가를 숫자는 속도표가 아니라 파리티 42/42다. 이 백엔드는 크레딧 차감(`/credits/consume`)과 웹훅 지급(`/webhooks/polar`)처럼 승인 게이트가 걸린 부작용(Approval-gated side effects)을 다룬다. 잔액이 없으면 402, 월 한도를 넘으면 402, 서명이 틀리면 401, 중복 이벤트면 변화 없음이다. 다시 쓴 코드가 이 게이트 하나를 잘못 옮기면 사용자는 공짜로 크레딧을 받거나 결제하고도 못 받는다.

그래서 재작성 전에 42개 기대값을 고정해 두었다. 새 구현이 같은 상태코드와 같은 본문을 내는지 바이트로 채점했다. 기대와 다른 응답은 0건이다. 평가(Evals & FP/FN)라는 키워드로 보면 42개 시나리오는 거대한 평가 세트가 아니라 최소한의 회귀 평가다. 정상·오류·경계를 골고루 덮지만 전수 증명은 아니다. 속도가 85배 빨라져도 이 42건 중 하나가 어긋나면 배포하면 안 된다.

## 확인한 값과 다시 돌리지 않은 값

오늘(12월 29일 08:41~08:44 KST) 직접 돌린 것은 `pytest` 24건, `cargo test --release` 15건, 파리티 42/42, 벤치마크 재측정, `shipfast_rattle` 불변식 35건이다. 벤치마크를 다시 돌리면서 12월 25일 `raw/bench_results.json`은 `raw/bench_results_20261225.json`으로 보존했다.

다시 돌리지 않은 것은 Rattle 컴파일과 증명 시도다. 0.32초·129,832바이트·AnTT OOM 값은 12월 25일 로그(`feasibility/05_compile_and_run.log`·`06_proof_attempt.log`)의 기록이다. 오늘 재현한 것은 이미 만들어 둔 바이너리의 실행까지다. 비교 범위는 7개 라우트의 백엔드 코어이고 Next.js 화면·Supabase Postgres/RLS·LLM 스트리밍·AES-256-GCM 저장 암호화는 세 구현 어디에도 없다.

<figure>
<img src="/blog/assets/2026-12-29/shipfast-core-ko-1229.png" alt="터미널 캡처: 2026-12-29 08:41 KST에 직접 실행한 결과. pytest 24 passed in 0.36s. cargo test --release는 lib 10 passed, tests/api.rs 4 passed, doc 1 passed로 15 passed. bench/run_scenarios.py는 PARITY: 42/42 scenarios identical (ALL MATCH). bench/run_bench.py는 python 콜드 스타트 중앙값 223.41ms, 웜 5927 req/s, p50 0.159ms, p95 0.220ms, 피크 RSS 50.6MB, rust는 콜드 2.62ms, 웜 10273 req/s, p50 0.090ms, p95 0.142ms, 피크 RSS 0.8MB. shipfast_rattle은 invariants: 35 checks, 0 failures. 12월 25일 리포트 값 212.27→2.62ms, 49.9→0.94MB, 6,041.7→8,218.7 req/s도 함께 적혀 있다." width="820" height="467" loading="lazy" decoding="async">
<figcaption>그림 3. 2026-12-29 08:41 KST에 직접 돌린 테스트·파리티·벤치마크와 Rattle 불변식 검사.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

12월 29일 08:41~08:44 KST에 `pytest` 24 passed(0.36초), `cargo test --release` 15 passed, `bench/run_scenarios.py` 42/42 identical, `bench/run_bench.py --requests 2000 --runs 3 --cold-runs 5` 재측정, `shipfast_rattle` 35 checks·0 failures를 직접 확인했다. 12월 25일 리포트의 212.27→2.62ms(81.0×)·49.9→0.94MB(53.0×)·6,041.7→8,218.7 req/s(1.36×)와 Rattle 컴파일 0.32초는 같은 폴더 `COMPARISON_REPORT.md`와 `feasibility/` 로그의 기록이다.

</aside>

---

**참고 자료**

- 영문판 — If You Rewrite the Same Backend in Python, Rust and Rattle, What Actually Gets Faster?: https://changgi.archives.ai.kr/blog/en/posts/shipfast-core-three-languages.html
- 지난 글 — Rust·Rattle로 다시 쓰면 정말 25배 빠른가 (NextSAST 세 언어 코어): https://changgi.archives.ai.kr/blog/posts/nextsast-three-way-core.html
- 지난 글 — AI가 쓴 코드를 수학으로 증명하면 끝일까? (Rattle 정형 검증): https://changgi.archives.ai.kr/blog/posts/rattle-formal-verification.html
- Standard Webhooks — 서명 규격(webhook-id·webhook-timestamp·webhook-signature): https://www.standardwebhooks.com/
- Anthropic Rattle 저장소: https://github.com/anthropics/rattle
