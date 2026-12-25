---
title: "에이전트에게 저장소를 맡기기 전에, PRODUCT.md와 verify는 왜 강제 게이트여야 하나"
slug: agentic-repo-standard
lang: ko
date: 2026-12-25
category: agents
summary: "Claude Code를 만든 Boris Cherny의 사용법 12가지 가운데 저장소로 옮길 수 있는 넷(verify 스킬·주간 유지보수·원칙 문서 3종·수치 목표)을 ai-dev-toolkit 3.76.0의 agentic-repo-standard로 구현했다. 게이트 RS-1~RS-10(100점), 단위 시험 46개, 망가뜨린 사본 14종, 레시피 실제 실행(루프백 서버 준비 208ms)을 오늘 다시 돌렸다."
dek: "원칙 문서가 없으면 에이전트는 대화마다 다른 기준으로 고치고 verify가 없으면 '됐다'는 말을 믿어야 한다. 게이트 10개가 무엇을 요구하고 오늘 무엇을 통과했고 아직 못 잰 것이 무엇인지 적는다."
tags: ["AI 에이전트", "Agent Skills", "MCP", "저장소 표준", "검증 게이트"]
og: /blog/og/repostd-ko.png
pair: /blog/en/posts/agentic-repo-standard.html
brief:
  question: "에이전트에게 저장소를 맡기려면 무엇을 문서와 스크립트로 못 박아야 하나?"
  answer: "원칙 문서 3종과 verify 스킬·레시피를 RS-1~RS-10 게이트로 심는다. 오늘 재실행에서 단위 시험 46개와 자체 시험 14/14가 통과했고 레시피 실제 실행은 루프백 서버 준비 208ms에 확인 2/2를 냈다."
  audience:
    - "에이전트에게 장기 저장소를 맡기려는 개발자"
    - "Claude Code·MCP 스킬을 팀 표준으로 굳히려는 리더"
    - "PR을 자동으로 받는 저장소의 게이트를 설계하는 사람"
  layers:
    - "1층 — 원칙 문서 세 장"
    - "2층 — verify 스킬과 레시피"
    - "3층 — 게이트를 시험하는 게이트"
    - "4층 — 승인과 주간 유지보수"
---

Claude Code를 만든 Boris Cherny가 공개한 사용법 12가지를 읽고 저장소 파일로 옮길 수 있는 것을 골랐다. 12월 25일 오전에 그 넷을 `ai-dev-toolkit` 3.76.0의 새 스킬 `agentic-repo-standard`로 구현하고 오늘 다시 돌렸다. 답은 말로 강조하는 문장이 아니라, 어떤 파일이 없으면 FAIL인지를 정하는 일이었다.

결과부터 적으면 이렇다. 게이트 10개·배점 100점, 단위 시험 46개 통과, 망가뜨린 사본 14종 전부 검출, 레시피 실제 실행 PASS(루프백 서버 준비 208ms·확인 2/2·못 잰 목표 1). 이 수치는 모두 오늘 08시 47분에서 50분 사이에 다시 잰 값이다.

## 좋은 사용법은 저장소에 남지 않으면 사라진다

Boris Cherny의 12가지 가운데 넷은 저장소 파일로 옮길 수 있었다. ④ 스스로 검증하는 verify 스킬, ⑤ Routines 주간 자동 유지보수, ⑧ `docs/PRODUCT.md`·`DESIGN.md`·`SECURITY.md`(위협 모델), ⑩ 모든 성능 지표를 수치 목표로(p90 5분·로딩 500ms 같은 예)다. 나머지 여덟은 이런 것이다. 큰 과제는 Projects 95%로 두고 Tag는 5%만 쓴다. 모든 작업을 클라우드에서 무인 실행한다. Auto Mode를 기본으로 둔다. 단계별 지시 대신 큰 목표를 준다. 코드 리뷰와 PR 자동화를 붙인다. 핵심 MCP를 상시 연결한다. 설명 영상과 인터랙티브 아티팩트를 남긴다. 너무 어려워 보이는 일을 맡긴다. 이 여덟은 운영 습관에 가까워서 저장소 파일 하나로 강제하기 어렵다.

같은 시기에 읽은 `shanraisshan/claude-code-best-practice`(MIT, ★ 75,669·포크 7,322, 12월 24일 갱신)도 같은 방향을 가리켰다. 공식 번들 스킬 31개에 `verify`, `run`, `run-skill-generator`가 들어 있었다. 스킬 front matter 필드는 20개, 서브에이전트 필드는 16개, 기본 에이전트는 5종이다. 저장소는 공식 `verify` 스킬의 설명을 "빌드·실행으로 변경이 실제로 하는 일을 확인한다. 테스트·타입 검사로 대체하지 않는다"로 적어 두었다.

이 저장소는 CLAUDE.md가 읽히는 순서도 정리해 두었다. 시작할 때는 위쪽 조상 폴더의 CLAUDE.md만 읽고 아래 자식 폴더의 문서는 그 폴더의 파일을 열 때에야 읽힌다. 원칙이 루트에 있고 에이전트가 첫 턴부터 보는 자리에 놓여야 하는 까닭이 여기 있다.

그래서 새 스킬 `agentic-repo-standard`를 만들었다. `scaffold`는 원칙 문서 3종과 verify 스킬·레시피, 주간 유지보수 목록을 심고 `AGENTS.md`에 절을 한 번만 붙인다. `lint`는 RS-1~RS-10을 채점해서 FAIL이면 종료코드 1을 낸다. `run`은 레시피를 실제로 돌리고 `demo`와 `doctor`가 그 뒤를 받친다. 툴킷 스킬은 68개(실행형 49·안내 19)가 됐다.

## 원칙 문서 세 장이 게이트가 되려면 절이 있어야 한다

파일이 있는지만 보면 빈 파일도 통과한다. 게이트는 절과 줄을 센다. `PRODUCT.md`는 8줄 이상이면서 문제·사용자·비목표·성공 지표 절 4개를 모두 갖춰야 한다. `DESIGN.md`는 5줄 이상이면서 색·글꼴·간격·컴포넌트·접근성 중 4개를 덮는다. `SECURITY.md`는 8줄 이상이고 자산·행위자·신뢰 경계·STRIDE 위협·비밀 관리·취약점 신고 6개 절이 전부 있어야 한다.

<figure>
<svg viewBox="0 0 900 480" role="img" aria-label="도해: agentic-repo-standard 게이트 10개와 배점 100점. 원칙 문서 34점(RS-1 12, RS-2 10, RS-3 12), verify와 레시피 30점(RS-4 10, RS-5 12, RS-6 8), 위생 36점(RS-7 10, RS-8 10, RS-9 8, RS-10 8)으로 나뉜다. 한 게이트라도 FAIL이면 종료코드 1.">
  <rect x="0" y="0" width="900" height="480" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">agentic-repo-standard — 게이트 10개, 배점 100점</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">한 게이트라도 FAIL이면 종료코드 1 · 2026-12-25 demo PASS 100.0 · 망가뜨린 사본 FAIL 58.0(RS-3·RS-5·RS-6·RS-7)</text>
  <rect x="40" y="76" width="98.4" height="54" rx="4" fill="#0f766e"/>
  <text x="89" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-1 · 12</text>
  <rect x="138.4" y="76" width="82" height="54" rx="4" fill="#0f766e"/>
  <text x="179" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-2 · 10</text>
  <rect x="220.4" y="76" width="98.4" height="54" rx="4" fill="#0f766e"/>
  <text x="270" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-3 · 12</text>
  <rect x="318.8" y="76" width="82" height="54" rx="4" fill="#b45309"/>
  <text x="360" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-4 · 10</text>
  <rect x="400.8" y="76" width="98.4" height="54" rx="4" fill="#b45309"/>
  <text x="450" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-5 · 12</text>
  <rect x="499.2" y="76" width="65.6" height="54" rx="4" fill="#b45309"/>
  <text x="532" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">RS-6 · 8</text>
  <rect x="564.8" y="76" width="82" height="54" rx="4" fill="#475569"/>
  <text x="606" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-7 · 10</text>
  <rect x="646.8" y="76" width="82" height="54" rx="4" fill="#475569"/>
  <text x="688" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">RS-8 · 10</text>
  <rect x="728.8" y="76" width="65.6" height="54" rx="4" fill="#475569"/>
  <text x="762" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">RS-9 · 8</text>
  <rect x="794.4" y="76" width="65.6" height="54" rx="4" fill="#475569"/>
  <text x="827" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">RS-10 · 8</text>
  <text x="179" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">원칙 문서 34점 · RS-1~3</text>
  <text x="432" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">verify·레시피 30점 · RS-4~6</text>
  <text x="712" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">위생 36점 · RS-7~10</text>
  <text x="40" y="192" font-size="11.5" fill="#0f172a">RS-1  docs/PRODUCT.md · 12점 — 문제·사용자·비목표·성공 지표 4/4절, 8줄 이상</text>
  <text x="40" y="216" font-size="11.5" fill="#0f172a">RS-2  DESIGN.md · 10점 — 색·글꼴·간격·컴포넌트·접근성 중 4개, 5줄 이상</text>
  <text x="40" y="240" font-size="11.5" fill="#0f172a">RS-3  docs/SECURITY.md · 12점 — 자산·행위자·신뢰 경계·STRIDE 위협·비밀·신고 6/6절</text>
  <text x="40" y="264" font-size="11.5" fill="#0f172a">RS-4  verify 스킬 · 10점 — name: verify · 레시피 참조 · "skip은 통과가 아니다" · 실제 실행 문구</text>
  <text x="40" y="288" font-size="11.5" fill="#0f172a">RS-5  verify.recipe.v1 · 12점 — build 1개↑ · launch(port·health_url) · checks 1개↑ · skip_policy fail</text>
  <text x="40" y="312" font-size="11.5" fill="#0f172a">RS-6  수치 목표 · 8점 — budgets 모두 0보다 큰 숫자 · 시간 예산 1개↑ · 모호한 말 금지</text>
  <text x="40" y="336" font-size="11.5" fill="#0f172a">RS-7  자리표시자 0 · 10점 — TODO · {{…}} · TBD · 작성 예정 · PLACEHOLDER 없음</text>
  <text x="40" y="360" font-size="11.5" fill="#0f172a">RS-8  docs/WEEKLY_MAINTENANCE.md · 10점 — 체크박스 8개↑ · 범주 6/6</text>
  <text x="40" y="384" font-size="11.5" fill="#0f172a">RS-9  AGENTS.md 또는 CLAUDE.md · 8점 — PRODUCT·DESIGN·SECURITY·verify를 가리킴</text>
  <text x="40" y="408" font-size="11.5" fill="#0f172a">RS-10 문서·레시피·AGENTS의 비밀·개인정보 0 · 8점 — AWS·GitHub·Slack 키 · 개인 키 · 주민등록번호 · 휴대전화</text>
  <line x1="40" y1="428" x2="860" y2="428" stroke="#cbd5e1"/>
  <text x="40" y="452" font-size="11.5" fill="#334155">무게는 전부 100점 · 템플릿은 채울 곳에 &lt;!-- TODO: … --&gt; 를 남기고, 채우지 않은 프로젝트는 RS-7에서 FAIL한다</text>
</svg>
<figcaption>그림 1. 게이트 10개의 배점과 요구 조건. 세 묶음의 합이 100점이고 하나라도 FAIL이면 lint가 종료코드 1을 낸다.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 300" role="img" aria-label="도해: verify.recipe.v1 실제 실행 흐름. build 0.018초 코드 0, launch http.server 127.0.0.1:47291, ready 209ms(한도 5000), checks 2/2(index-200, title-present), budgets ready_ms OK·ci_p90_minutes 미측정은 통과로 세지 않음. 판정 PASS 0.32초.">
  <rect x="0" y="0" width="900" height="300" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">verify.recipe.v1 실제 실행 — build → launch → ready → checks → budgets</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-25 demo 프로젝트 · 판정 PASS · 0.32초 · 서버는 127.0.0.1 루프백만, 외부 네트워크 0</text>
  <rect x="14" y="70" width="150" height="120" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="89" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">① build</text>
  <text x="89" y="116" text-anchor="middle" font-size="11" fill="#334155">python3 -c</text>
  <text x="89" y="132" text-anchor="middle" font-size="11" fill="#334155">print('build ok')</text>
  <text x="89" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">코드 0 · 0.018초</text>
  <polygon points="165,126 174,126 174,120 180,130 174,140 174,134 165,134" fill="#64748b"/>
  <rect x="180" y="70" width="150" height="120" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="255" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">② launch</text>
  <text x="255" y="116" text-anchor="middle" font-size="11" fill="#334155">python3 -m http.server</text>
  <text x="255" y="132" text-anchor="middle" font-size="11" fill="#334155">127.0.0.1:47291</text>
  <text x="255" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">health_url 대기</text>
  <polygon points="331,126 340,126 340,120 346,130 340,140 340,134 331,134" fill="#64748b"/>
  <rect x="346" y="70" width="150" height="120" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="421" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">③ ready</text>
  <text x="421" y="118" text-anchor="middle" font-size="16" font-weight="700" fill="#0f766e">209 ms</text>
  <text x="421" y="138" text-anchor="middle" font-size="11" fill="#334155">한도 ready_ms 5000</text>
  <text x="421" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">OK</text>
  <polygon points="497,126 506,126 506,120 512,130 506,140 506,134 497,134" fill="#64748b"/>
  <rect x="512" y="70" width="150" height="120" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="587" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">④ checks</text>
  <text x="587" y="116" text-anchor="middle" font-size="11" fill="#334155">index-200 OK</text>
  <text x="587" y="132" text-anchor="middle" font-size="11" fill="#334155">title-present OK</text>
  <text x="587" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">2/2 · exit 코드 + contains</text>
  <polygon points="663,126 672,126 672,120 678,130 672,140 672,134 663,134" fill="#64748b"/>
  <rect x="678" y="70" width="208" height="120" rx="8" fill="#fff7ed" stroke="#b45309"/>
  <text x="782" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">⑤ budgets</text>
  <text x="782" y="116" text-anchor="middle" font-size="11" fill="#334155">ready_ms 209 ≤ 5000 OK</text>
  <text x="782" y="134" text-anchor="middle" font-size="11" fill="#b45309">ci_p90_minutes 미측정</text>
  <text x="782" y="152" text-anchor="middle" font-size="11" fill="#b45309">통과로 세지 않음</text>
  <rect x="14" y="212" width="872" height="60" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="30" y="238" font-size="12.5" font-weight="700" fill="#0f172a">판정 PASS · 0.32초</text>
  <text x="30" y="258" font-size="11.5" fill="#334155">못 잰 목표 1개(ci_p90_minutes)는 unmeasured_budgets로 보고서에 남기고, 통과 개수에는 넣지 않는다. 서버는 POSIX killpg로 정리.</text>
</svg>
<figcaption>그림 2. 데모 프로젝트에서 레시피를 실제로 돌린 결과. 209ms는 서버를 띄운 뒤 health_url이 응답할 때까지 잰 값이다.</figcaption>
</figure>

게이트 표를 다 채우면 100점이다. `RS-7`은 자리표시자를 0으로 만든다. 템플릿은 채울 곳에 `<!-- TODO: … -->`를 남기고 채우지 않은 프로젝트는 이 게이트에서 FAIL한다. 게이트 하나라도 FAIL이면 `lint`는 종료코드 1을 낸다.

## verify 스킬은 설명문이 아니라 레시피다

`verify` 스킬의 `SKILL.md`만 있으면 게이트는 통과하지 못한다. 이름이 `verify`이고 설명이 20자 이상이어야 하며 레시피 파일을 참조하고 "건너뜀(skip)은 통과가 아니다"와 실제 실행(E2E) 문구가 본문에 담겨야 한다. 그다음이 `verify.recipe.v1` 스키마를 따르는 `verify.recipe.json`이다.

<!--code:verify-recipe.v1 예제 (축약)-->
```json
{
  "schema": "verify-recipe.v1",
  "project": "my-app",
  "stack": "nextjs",
  "build": ["npm ci", "npm run build"],
  "launch": {"command": "npm run start", "port": 3000,
             "health_url": "http://127.0.0.1:3000/api/health", "ready_timeout_s": 60},
  "checks": [
    {"name": "home-200", "command": "curl -s -o /dev/null -w \"%{http_code}\" http://127.0.0.1:3000/",
     "expect": {"exit_code": 0, "contains": "200"}}
  ],
  "budgets": {"ready_ms": 500, "ci_p90_minutes": 5},
  "timeout_s": 900,
  "skip_policy": "fail"
}
```

`run`은 build가 실패하면 거기서 멈추고 launch와 checks를 돌리지 않는다. 서버를 띄운 뒤 `health_url`이 응답할 때까지 걸린 ms를 재서 `ready_ms` 한도와 비교한다. checks는 exit 코드와 `contains`로 판정하고 서버는 POSIX `killpg`로 정리한다. `ci_p90_minutes`처럼 이 실행에서 잴 수 없는 목표는 `unmeasured_budgets`로 보고서에 남기고 통과로 세지 않는다.

오늘 데모 프로젝트에 레시피를 돌렸다. 판정은 PASS, 0.32초였다. 빌드는 0.018초에 코드 0, 서버는 127.0.0.1:47291에 떠서 index.html이 응답하기까지 209ms가 걸렸고 한도 5000에 여유가 있었다. 확인 2/2(index-200·title-present), 못 잰 목표 1개(ci_p90_minutes)가 보고서에 남았다. `verify.sh` 안의 레시피 실행은 208ms·확인 2/2·못 잰 목표 1이었다.

<figure>
<img src="/blog/assets/2026-12-25/repostd-run-ko-1225.png" alt="터미널 화면: agentic-repo-standard demo 프로젝트에 verify.recipe.v1 을 실제 실행한 보고. 판정 PASS 0.32초, 빌드 코드 0·0.018초, http.server 127.0.0.1:47291, 준비 시간 209ms, 확인 index-200 OK·title-present OK 2/2, 목표 ready_ms 한도 5000·잰 값 209 OK, 못 잰 목표 ci_p90_minutes." width="820" height="240" loading="lazy" decoding="async">
<figcaption>그림 3. 레시피 실제 실행 결과. '준비 209ms'는 서버 기동부터 health_url 응답까지 잰 시간이다.</figcaption>
</figure>

## 망가뜨린 사본 열넷이 게이트를 검사한다

게이트가 잡아야 할 것을 실제로 잡는지도 시험한다. 한 군데씩 망가뜨린 사본 14종을 만들고 RS-1~RS-10이 각각 검출하는지 확인한다. 오늘 14/14가 통과했다. 데모의 기준 프로젝트는 100.0 PASS, 망가뜨린 사본은 58.0 FAIL이었고 떨어진 게이트는 RS-3·RS-5·RS-6·RS-7 네 개였다.

<figure>
<img src="/blog/assets/2026-12-25/repostd-verify-ko-1225.png" alt="터미널 화면: agentic-repo-standard verify.sh 실행 결과. 단위 시험 46개 OK 2.088초, 데모 기준 프로젝트 100.0 PASS와 망가뜨린 사본 FAIL(RS-3·RS-5·RS-6·RS-7), 레시피 실제 실행 PASS 준비 208ms·확인 2/2·못 잰 목표 1, 게이트 자체 시험 14/14, 게이트 10개 배점 100, 스택 7개, doctor problems 빈 목록, UTF-8·JSON 통과." width="820" height="450" loading="lazy" decoding="async">
<figcaption>그림 4. verify.sh 하나가 단위 시험·데모·레시피 실행·자체 시험·게이트 표·doctor·정적 검사를 차례로 돌린다.</figcaption>
</figure>

단위 시험 46개는 2.088초에 통과했다. 게이트 표는 10개·배점 합 100이고 스택 7종(nextjs·react·html·python-api·mcp·static·other)의 기본 레시피 스키마가 유효했다. `doctor`는 problems 빈 목록을 냈다. 정적 검사에서는 네트워크 모듈(requests·httpx·aiohttp) 0개, UTF-8과 JSON 유효성이 통과했다.

데모 점검을 그대로 적으면 이렇다. 기준 프로젝트 `lint`는 10/10 PASS·100.0이었다. RS-1은 절 4/4·10줄, RS-2는 절 5/5·12줄, RS-3은 절 6/6·14줄, RS-5는 checks 2·build 1·port 47291·skip_policy fail, RS-8은 체크박스 8개·범주 6/6이었다. 이 근거 줄까지 보고서에 붙는다.

## 세 저장소에 같은 자를 대는 법

레시피를 세 저장소에 맞춰 준비했다. `shipfast-ai`(nextjs)는 `npm ci` → lint → typecheck → test → build 뒤 `npm run start`, `/api/health` 응답에 `"status":"ok"` 포함, `/`·`/pricing`·`/docs` 200, `check-doc-links.mjs`, 예산 `ready_ms` 500·`ci_p90_minutes` 5, timeout 1200, `skip_policy` fail이다. `nextsast`(python-api)는 uvicorn 8080의 `/api/v1/health`, 확인 6개(measure_facts·pytest·gate_selftest·verify_doc_sync --gate·e2e_gate·health-200), 예산 `ready_ms` 5000·`ci_p90_minutes` 10, timeout 3600이다. `korea-archive-mcp`는 `ready_ms` 2000·`ci_p90_minutes` 5로 같은 형식이다.

세 레시피 모두 스키마 검사를 통과했다. 실제 `run`은 아직 돌리지 못했다. 저장소를 클론하고 `npm ci`나 pip 설치가 필요한데 그때 디스크 여유가 3.9GB 남짓이었다. 스키마만 통과한 레시피를 '검증됨'으로 적을 수는 없어서 실행 결과가 빈칸으로 남아 있다.

각 저장소가 이미 가진 것도 있다. `korea-archive-mcp`에는 `.claude/skills` 11종과 `scripts.test:gates`(gate_selftest → verify_doc_sync --gate → e2e_gate)가 있고 `shipfast-ai`에는 `/api/health` 라우트와 CI(`npm ci` → lint → typecheck → test → build)가 있다. 새 표준은 그 위에 판단 기준 문서와 레시피를 얹는다. `nextsast` 작업 사본에서 오늘 `measure_facts.py`는 룰 160개(Ultra 141·멀티언어 19), L1 규칙 171개, 수집 시험 1,581개를 셌고 `gate_selftest.py`는 통과 4·실패 0이었다.

## 승인이 필요한 부작용을 어디서 막나

에이전트에게 저장소를 맡길 때 무서운 것은 읽는 일보다 쓰는 일이다. `scaffold`는 이미 있는 파일을 덮어쓰지 않는다. `--force`를 줬을 때만 덮어쓴다. 원칙 문서와 레시피를 심는 일이 기존 파일을 지우는 사고로 이어지지 않게 한 장치다.

`run`은 127.0.0.1 루프백 서버만 띄운다. `verify.sh` 머리말에는 외부 네트워크 0, API 키 0, 데모는 SYNTHETIC이라고 적혀 있다. 주간 유지보수 목록은 읽기·측정만 하고 커밋·푸시·삭제를 하지 않는다. 매주 월요일 09:00 초안은 파일로만 있고 아직 등록하지 않았다. 등록과 푸시는 사람이 결정한다.

스킬은 승인 없이 부작용을 일으키는 행동을 두지 않는다는 원칙(Approval-gated side effects)을 파일 수준에서 지킨다. `.claude/skills/verify/SKILL.md`는 Agent Skills 형식이다. MCP 서버가 도구를 노출하는 자리라면, 이 스킬은 저장소 안에서 에이전트가 읽는 절차와 레시피를 표준화한다. 둘 다 에이전트가 같은 일을 다르게 하지 않게 막는 파일이다.

주간 유지보수 목록의 여섯 범주는 죽은 코드, 불안정 테스트, CI 시간, 번들·용량, 문서 최신화, 의존성·보안이다. 각 범주에 체크박스를 두고 점검 결과를 제안으로만 남긴다. 회귀가 있을 때만 보고하고, 없으면 조용히 넘어간다.

## 오늘 잰 숫자와 아직 못 잰 숫자

| 확인 | 결과 (2026-12-25 08:47~08:50 KST) |
|---|---|
| `bash verify.sh` | PASS — 단위 46(2.088초) · 데모 100.0 / 망가뜨린 사본 58.0 · 레시피 준비 208ms · 확인 2/2 · 자체 시험 14/14 · 게이트 10·배점 100·스택 7 · doctor problems [] · 정적 통과 |
| `demo`·`run` | PASS 0.32초 · 빌드 0.018초 · 준비 209ms(한도 5000) · 확인 2/2 · 못 잰 목표 1(`ci_p90_minutes`) |
| `lint`(demo) | 10/10 PASS · 100.0 · 실패 없음 |
| 툴킷 | 3.76.0 · 스킬 68개(실행형 49·안내 19) · `agentic-repo-standard` 1.0.0 |
| 커밋 | `f7a4056` (로컬 · 푸시 안 함) |

못 잰 것도 함께 적는다. 레시피 3종의 실제 실행은 설치가 필요해 하지 않았고 PowerShell 시험은 이 환경에 `pwsh`가 없어 돌리지 못했다. 주간 유지보수는 초안만 있고 등록 전이며 툴킷 커밋 `f7a4056`은 아직 푸시하지 않았다.

원칙 문서와 verify가 게이트가 되면 에이전트가 "됐다"고 말할 때 무엇을 근거로 "됐다"고 하는지가 파일로 남는다. `lint`는 100점을 매기고 `run`은 빈말 대신 208ms와 2/2를 남긴다. 못 잰 목표는 통과 개수에서 빠진다.

---

**참고 자료**

- 영문판 — Handing a Repository to an Agent? Why PRODUCT.md and verify Have to Be Gates: https://changgi.archives.ai.kr/blog/en/posts/agentic-repo-standard.html
- shanraisshan/claude-code-best-practice — https://github.com/shanraisshan/claude-code-best-practice
- Claude Code 창시자 Boris Cherny의 사용법 정리 — https://www.threads.net/@boris_cherny/post/DhTZKwek_om
- 지난 글 — 에이전트가 「다 됐습니다」라고 말할 때, 우리는 무엇을 검사하나요?: https://changgi.archives.ai.kr/blog/posts/agent-gates-88-tests.html
- 지난 글 — 게이트 74단계를 지나며 알게 된 것: https://changgi.archives.ai.kr/blog/posts/agent-retro-failure-list.html
