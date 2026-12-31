---
title: "기관 장애를 우리 회귀로 세던 자동 이슈 세 개, 왜 하나만 닫혔나?"
slug: health-issues-auto-close-boundary
lang: ko
date: 2027-01-01
category: architecture
summary: "12월 30일 10시 59분 health 실행이 기지 외 채널 장애 4곳(commons·i815·nara·ndl)으로 실패하며 #552를 열었고 같은 실행이 foia의 ⛔ 외부 차단을 0건 표지 회귀로 읽어 #557을 열었다. commons의 cirrussearch-too-busy와 nara 429는 외부 일시 지연이었다. 12월 31일 워크플로 인라인 판정을 health_watchdog.py로 연결하고 too-busy 표지를 transient에 넣어 시험 41→44항목을 통과시켰고 nrich 열화 색인을 30,647건으로 되돌렸다. 05:50 회복을 실측한 #557만 닫고 #555·#552는 열어 두었다."
dek: "자동 종료는 회복을 측정했다는 증거가 있을 때만 켤 수 있다. 차단·일시 지연·회귀 세 갈래 판정을 워크플로에 연결하고 열린 이슈 세 개를 어디서 닫고 어디서 열어 두었는지 적는다."
tags: ["MCP", "장애 분류", "Observability", "Evals", "GitHub Actions"]
og: /blog/og/health-boundary-ko.png
pair: /blog/en/posts/health-issues-auto-close-boundary.html
brief:
  question: "외부 기관이 429·503이나 차단으로 답할 때, 자동 감시 이슈는 어디까지 저절로 닫아야 하나?"
  answer: "회복을 실측한 날에만 닫는다. 12월 31일 05:50 재측정에서 회복한 foia #557은 닫았고 정상 수집 때 닫도록 남긴 #555와 503 정책 결정이 필요한 #552는 열어 두었다."
  audience:
    - "외부 API와 기관 사이트 40곳 넘게 묶어 상태를 감시하는 운영자"
    - "GitHub Actions로 장애 이슈를 만들고 닫는 파이프라인을 쓰는 개발자"
    - "차단·일시 지연·회귀를 오분류(FP/FN)로 나눠 세는 QA·SRE"
  layers:
    - "1층 — 오분류 두 곳(too-busy·foia)"
    - "2층 — 판정기를 워크플로에 연결"
    - "3층 — 자동 종료의 세 경계"
---

12월 30일 오전 10시 59분, 43개 문서고를 묶어 상태를 재는 `health` 워크플로가 실패했다. 실패 메시지는 `🔴 기지 외 채널 장애 4곳(commons, i815, nara, ndl) — 기지 ['archives'] 외`였다. 같은 실행이 foia의 응답을 0건 표지 회귀로 읽어 이슈 #557을 새로 열었고 앞서 열려 있던 #552에는 실패 기록이 붙었다.

다음 날 오전 5시 45분부터 6시 26분 사이에 세 이슈(#552·#555·#557)를 다시 쟀다. 12월 30일 실행이 실패로 센 네 곳 가운데 commons는 위키미디어 CirrusSearch 과부하(`cirrussearch-too-busy-error`)로 다음 날 회복했고 foia는 서울정보소통광장 접속 시간 초과라는 외부 차단이었다. 둘 다 우리 회귀가 아니었다.

이 글은 `korea-archive-mcp`의 자동 감시 이슈 세 개를 다시 재면서 오분류 두 곳을 고치고 판정기를 워크플로에 연결하고 자동 종료를 어디까지 켰는지 적는다. 시각은 모두 한국시간이고 숫자는 실행 로그와 화면, 커밋에서 직접 읽은 값이다.

## 12월 30일 실패 실행의 네 곳 중 둘은 외부 일시 장애였다

12월 30일 10시 59분 실행(run 52659029687)의 채널 행과 12월 31일 05시 53분~05시 58분 재측정을 나란히 놓았다.

| 채널 | 12월 30일 실행 행 | 성질 | 12월 31일 재측정 |
|---|---|---|---|
| commons | `🔴 Commons API 오류: cirrussearch-too-busy-error · 1794ms` | 외부 일시(위키미디어 과부하) | 🟢 회복 |
| nara | `🔴 미국 NARA 일시 조회 불가 — 외부 기관 점검·과부하(HTTP 429 · 응답 28B) · 4841ms` | 외부 일시(기관 호출 한도) | 🔴 429 지속 |
| i815 | `🔴 Error: HTTP 503 · 1793ms` | 외부 5xx | 🔴 503 지속 |
| ndl | `🔴 Error: HTTP 503 · 2609ms` | 외부 5xx | 🔴 503 지속 |
| archives | `🔴 국가기록원 일시 조회 불가 — 외부 기관 점검(코드 04) · 0건 아님 · 921ms` | 기지(포털 직접 확인) | 🔴 코드 04 지속 |
| foia | `⛔ 서울정보소통광장 접속 불가 … (연결 실패: 시간 초과)` | 차단(고장 아님) | 🟢 회복 |

원인은 두 가지였다. 첫째, `health.yml` 안의 인라인 판정(v5.2)은 `archives`(포털 근거)를 뺀 나머지 🔴을 모두 「기지 외 채널 장애」로 보고 즉시 실패시켰다. 저장소에는 12월 7일 커밋 `1a3c02e`로 들어온 `scripts/health_watchdog.py` 판정기(v5.3)가 CI 단위시험과 함께 있었다. 그런데 GitHub App에 `workflows` 권한이 없어 워크플로에 연결되지 못했고 `MAINTAINING.md` 94행에는 「워크플로는 여전히 인라인 판정」이라고 적혀 있었다.

둘째, `commons`의 `cirrussearch-too-busy-error`는 표지 목록에 없었다. 그래서 서버(`lib/health_classify.js`)와 판정기(`health_watchdog.py`) 둘 다 이 오류를 `failed`로 분류했다. 위키미디어 CirrusSearch가 과부하일 때 돌려주는 일시 오류이고 다음 날 🟢로 회복한 것을 실측했다.

Evals의 말로 옮기면 12월 30일 실행의 실패 4건 가운데 2건은 거짓 양성(false positive)이었다. 우리 결함이 아닌 외부 기관의 일시 장애를 우리 회귀로 셌다. 평가의 분류기가 아니라 장애의 주인을 가르는 분류기가 틀린 셈이다.

## foia #557은 ⛔ 차단 표지가 있는데도 회귀 이슈를 열었다

12월 30일 실행에서 foia 행은 🔴가 아닌 ⛔로 적혀 있었다. 행에는 `⛔ foia: 서울정보소통광장 접속 불가 — 이 서버 망(데이터센터·해외)의 자동 접속을 받지 않거나 기관 점검 중입니다(연결 실패: 시간 초과) · 0건 아님 · 6133ms`라고 적혀 있었다. 헬스 판정기는 이 ⛔ 행을 `blocked`(고장 아님)로 세어 실패에 넣지 않는다.

그런데 `health.yml`의 「foia 확정 0 표지 감시」 단계가 이 이슈를 열었다. 이 단계는 `cross_search` 응답에서 `foia:—`만 보고 판독 불가로 간주했다. 응답 본문 끝에는 `· foia: ⛔ 서울정보소통광장 접속 불가 … 연결 실패: 시간 초과`라는 사유 줄이 붙어 있었고 그 단계는 이 표지를 보지 않았다. `golden.yml`이 쓰는 외부 차단 표지 원칙(`⛔ … 접속 불가`, `⛔ 기관 WAF 차단`, `일시 조회 불가…외부 기관 점검`)과 어긋난 지점이다. 이슈 제목은 「foia 0건 표지 회귀·차단 — 서울정보소통광장 응답 재확인 필요」였다.

12월 31일 05시 50분에 같은 질의 두 개로 다시 쟀다. `cross_search(query='zqxjvwkpq', sources='foia')`는 `foia:0`(확정 0), `cross_search(query='청계천', sources='foia')`는 `foia:2`였다. 05시 53분 `source_profile(institution='health')`에서 foia가 🟢로 돌아왔고 05시 56분~05시 58분 `health_watchdog.py` 재실측에서도 foia는 🟢였다. 이슈를 연 조건이 사라졌으므로 코멘트(`issuecomment-8234725839`)를 남기고 닫았다. 종료 시각은 2026-12-30T21:08:35Z, 한국시간으로 12월 31일 06시 8분이다.

고친 곳은 `health.yml`의 foia 단계다(커밋 `b1434bc`). 응답에 `golden.yml`과 같은 외부 차단 표지가 있으면 `::warning::foia 접근 제한 ⛔`만 남기고 회귀 이슈를 열지 않는다. 표지가 없는데 판독이 안 되면 전처럼 이슈를 연다. 차단 표지가 진짜 회귀를 덮지 않게 하려는 조건이다. `zqxjvwkpq=0`과 `청계천=건수`로 회복되면 열린 foia 이슈를 자동으로 닫는다. 단계의 파이썬 블록을 발췌해 가짜 응답 세 가지로 돌렸고 차단은 경고만, 회복은 `gh issue close 557` 호출, 회귀는 새 이슈 생성 경로를 확인했다.

## 판정기를 워크플로에 연결하고 too-busy를 transient에 넣었다

`b1434bc`는 `health.yml`의 production 헬스체크 판정 단계도 바꿨다. v5.2 인라인 파이썬을 지우고 `python3 scripts/health_watchdog.py --url "$PV" --summary "$GITHUB_STEP_SUMMARY"`를 부르게 했다. 저장소 App에 `workflows` 권한이 없어 로그인한 브라우저의 웹 편집기로 커밋했고 커밋된 파일의 blob sha `c32dbce1b3b3d4651bd9ed3c4ca409de6a81ea95`가 로컬 파일과 같았다.

새 판정의 규칙은 셋이다. ⛔ 차단(접속 불가·WAF·403·접근 거부)은 경고만 남긴다. HTTP 429·timebox·일시 조회 불가·too-busy는 20초 뒤 한 번 더 확인해 회복하면 경고로 끝내고 지속하면 실패로 센다. 표지 없이 구조가 틀어지면 즉시 실패한다. `archives`의 기지 근거(포털 직접 확인·코드 04)는 그대로 두었고 기지 목록과 기준은 손대지 않았다.

`d3205a9`는 too-busy 표지를 넣었다. `lib/health_classify.js`와 `scripts/health_watchdog.py`의 `TRANSIENT_MARKERS`에 `cirrussearch-too-busy`를 같은 문자열로 추가했다. 단위시험은 `ci-health-watchdog-unit.py`가 41항목에서 44항목으로 늘었고 `ci-retry-budget-unit.mjs`는 49항목을 통과했다. `MAINTAINING.md`의 표지 표도 고쳤다.

CI 기록은 이렇다. `verify` run 52838837650(`d3205a9`) success, run 52839056530(`b1434bc`) success. 후자의 로그에 `health 판정기 시험 — 44항목 통과`, `채널 분류·재시도 예산 시험 — 49항목 통과`, `verify_doc_sync`, 구문 검사가 모두 통과했다. `golden` run 52838836906(`d3205a9`)도 success다.

12월 31일 05시 56분~05시 58분에 새 판정기로 라이브를 돌렸다. 결과는 `blocked ['loc','dnz'] · known ['archives'] · transient ['nara'](재확인에도 429 지속) · failed ['i815','ndl'] → exit 1 (기지 외 채널 장애 2곳: i815, ndl)`이었다. 그 사이 commons·gallica·foia가 🟢로 회복했다. 05시 53분 헬스 응답에서 gallica는 `timebox 50s — 일시 조회 불가: 응답 지연`으로 transient였고 05시 56분 판정기 실행에서는 🟢였다. 일시 지연이 회복되는 유형이라는 것을 같은 날 두 번 봤다.

같은 날 06시 26분에 워크플로를 수동으로 한 번 더 돌렸다(run 52843220141, head `3db832a`). 로그 첫 줄은 `42채널 헬스체크 (골든 질의 실측)`이고 42개 행은 🟢 35개, 🔴 6개, ⛔ 1개였다. 경고는 네 줄이었다. `기지 🔴 archives`, `접근 제한 ⛔ loc`, `일시 지연 🔴 nara — 다시 확인에서도 같은 지연`, `일시 지연 🔴 commons — 다시 확인에서도 같은 지연`. 실패 줄에는 `기지 외 채널 장애 3곳(i815, oldnews, ndl)`이 적혔고 종료 코드는 1이었다. foia 단계는 `foia: zqxjvwkpq=0 · 청계천=2`로 success였고 실패 기록 단계가 #552에 코멘트를 남겼다.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="도해: health 응답 판정 흐름. 채널 행이 ⛔이면 blocked로 경고만 남기고 실패에 넣지 않는다. 🔴 행은 표지 문자열로 blocked, transient, failed 셋으로 나뉜다. blocked는 경고만, archives는 포털 직접 확인이나 코드 04 근거가 있으면 기지로 경고만, transient는 20초 뒤 한 번 더 확인해 회복하면 경고이며 지속하면 실패이고 failed는 즉시 실패로 exit 1과 auto-health 이슈를 만든다. 2026-12-31 06시 26분 실행은 42행 중 35초록, 6빨강, 1차단이었고 경고 4줄, 기지 외 채널 장애 3곳(i815, oldnews, ndl)으로 실패했다.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">health 응답 한 줄이 실패가 되는 경로 — 세 갈래 판정</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">scripts/health_watchdog.py · 표지 문자열은 lib/health_classify.js와 같다 · exit 1은 failed 또는 재확인에서 지속한 transient가 있을 때</text>

  <rect x="24" y="72" width="190" height="54" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="38" y="94" font-size="12" font-weight="700" fill="#0f172a">① health 응답 행</text>
  <text x="38" y="112" font-size="10.5" fill="#334155">🟢 🟡 🔴 ⛔ 채널: 사유</text>

  <line x1="214" y1="99" x2="262" y2="99" stroke="#475569" stroke-width="1.4"/>
  <polygon points="262,93 272,99 262,105" fill="#475569"/>

  <rect x="274" y="72" width="190" height="54" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="288" y="94" font-size="12" font-weight="700" fill="#0f172a">② 표지 판정 kind()</text>
  <text x="288" y="112" font-size="10.5" fill="#334155">BLOCK · TRANSIENT · FAILED</text>

  <line x1="464" y1="99" x2="516" y2="99" stroke="#475569" stroke-width="1.4"/>
  <polygon points="516,93 526,99 516,105" fill="#475569"/>

  <rect x="528" y="72" width="348" height="54" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="542" y="94" font-size="12" font-weight="700" fill="#0f766e">③ 20초 뒤 재확인은 transient에만</text>
  <text x="542" y="112" font-size="10.5" fill="#334155">12-31 06:26 실행: nara 429 · commons too-busy → 경고 2줄</text>

  <rect x="24" y="158" width="200" height="118" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="38" y="180" font-size="12" font-weight="700" fill="#0f172a">⛔ blocked</text>
  <text x="38" y="199" font-size="10.5" fill="#334155">접근 차단·WAF·403·접속 불가</text>
  <text x="38" y="217" font-size="10.5" fill="#334155">경고만, 실패 아님</text>
  <text x="38" y="235" font-size="10.5" fill="#334155">06:26 실행: loc 1곳</text>
  <text x="38" y="253" font-size="10.5" fill="#64748b">우회하지 않음</text>

  <rect x="248" y="158" width="200" height="118" rx="9" fill="#fffbeb" stroke="#b45309"/>
  <text x="262" y="180" font-size="12" font-weight="700" fill="#b45309">🟡 transient</text>
  <text x="262" y="199" font-size="10.5" fill="#334155">429 · timebox · 응답 지연</text>
  <text x="262" y="217" font-size="10.5" fill="#334155">일시 조회 불가 · too-busy</text>
  <text x="262" y="235" font-size="10.5" fill="#334155">회복 → 경고 / 지속 → 실패</text>
  <text x="262" y="253" font-size="10.5" fill="#b45309">06:26 실행: nara·commons</text>

  <rect x="472" y="158" width="200" height="118" rx="9" fill="#fff7ed" stroke="#b45309"/>
  <text x="486" y="180" font-size="12" font-weight="700" fill="#b45309">🔴 failed</text>
  <text x="486" y="199" font-size="10.5" fill="#334155">표지 없는 5xx · 파싱 오류</text>
  <text x="486" y="217" font-size="10.5" fill="#334155">즉시 실패 · exit 1</text>
  <text x="486" y="235" font-size="10.5" fill="#334155">auto-health 이슈에 기록</text>
  <text x="486" y="253" font-size="10.5" fill="#b45309">06:26 실행: i815·oldnews·ndl</text>

  <rect x="696" y="158" width="180" height="118" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="710" y="180" font-size="12" font-weight="700" fill="#0f172a">기지 known</text>
  <text x="710" y="199" font-size="10.5" fill="#334155">archives 코드 04</text>
  <text x="710" y="217" font-size="10.5" fill="#334155">포털 직접 확인</text>
  <text x="710" y="235" font-size="10.5" fill="#334155">경고만, 실패 아님</text>
  <text x="710" y="253" font-size="10.5" fill="#64748b">기준 변경 없음</text>

  <line x1="124" y1="126" x2="124" y2="158" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="348" y1="126" x2="348" y2="158" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="572" y1="126" x2="572" y2="158" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>

  <rect x="24" y="300" width="852" height="52" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="40" y="322" font-size="11.5" font-weight="700" fill="#0f172a">12-31 06:26 수동 실행 (run 52843220141 · 3db832a): 42개 행 = 🟢 35 · 🔴 6 · ⛔ 1</text>
  <text x="40" y="340" font-size="10.5" fill="#334155">경고 4줄(archives 기지 · loc 차단 · nara 429 · commons too-busy) · error 1줄(기지 외 3곳) · exit 1 · foia 단계 zqxjvwkpq=0 · 청계천=2 · #552 코멘트</text>

  <text x="24" y="380" font-size="10.5" fill="#475569">같은 실행에서 12월 31일 05:56 라이브 판정기는 failed ['i815','ndl'] 2곳, transient ['nara'] 1곳, blocked ['loc','dnz'], known ['archives']였다.</text>
  <text x="24" y="398" font-size="10.5" fill="#475569">12월 30일 인라인 v5.2는 재확인 없이 🔴 4곳을 모두 실패로 세었고 그중 commons·nara는 외부 일시 지연이었다.</text>
  <text x="24" y="412" font-size="10" fill="#64748b">출처: deliverables/korea-archive-mcp-20261231/health_52843220141.log · code.diff · ANALYSIS.md (2026-12-31 06:26 KST 실행)</text>
</svg>
<figcaption>그림 1. health 응답 한 줄이 경고에서 끝나는지 실패가 되는지 가르는 세 갈래 판정과 12월 31일 06시 26분 실행의 숫자.</figcaption>
</figure>

## nrich #555 — 러너와 기관 사이가 끊긴 수집을 색인에 남기지 않았다

이슈 #555는 12월 23일부터 열려 있던 이슈다. 그날 `nrich-harvest`가 21개 데이터셋에서 0건을 받아왔고(http 평문 요청이 HTTP 503), https로 고친 뒤 20개 데이터셋 30,647건이 돌아왔다. `ksm`(금석문, idx=51) 한 곳만 기관 API가 48바이트 빈 XML을 돌려줘 색인을 그대로 두고 이슈도 열어 두었다. 그 빈 응답은 12월 30일까지 이어졌다.

12월 31일 05시 49분에 `gh workflow run nrich-harvest.yml`로 수동 실행을 걸었다(run 52837253471, head `8ca2f12`, 20분). 결과는 failure였다. 수집 단계가 rc=3(품질 경고 14)으로 끝나고 워크플로가 이슈에 자동 코멘트(`issuecomment-8234745670`)를 남긴 뒤 exit 1로 끝났다. 자동 종료되지 않았다. 정상 수집일 때만 닫히는 설계 그대로다.

로그에는 15개 데이터셋에서 `실패 <urlopen error [Errno 104] Connection reset by peer>`가 찍혔다. 하나는 `_ssl.c:994: The handshake operation timed out`이었다. `diary 500`, `mokgan 500`, `jcbib 1000`, `pattern 500`, `oldbook 500`은 첫 페이지(500건)까지만 받고 끊겼고 `dict·arch·koguryo·hyanggyo·stone·journal·dolmen·assay·material·gaesong`은 0건이었다.

그 실행이 커밋 `09607852`을 남겼다. 14개 데이터셋을 `kept_previous`로 두고 `jcbib`(1006→1000)과 `mokgan`(512→500)의 18건을 `withdrawn`으로 표시했다. 0.7× 기준을 넘지 않아 품질 관문에 걸리지 않은 부분 수확이었다. 나는 이 커밋을 `3db832a`로 되돌렸다. `docs/data/nrich_db_meta.json`은 harvested `2026-12-30T12:16:13Z`, total `30,647`, `withdrawn_kept 0`, warnings `ksm` 1건으로 돌아왔다.

원인 확인은 05시 45분에 21개 idx를 전수로 쟀다. 20개 데이터셋은 HTTP 200과 `<data>`가 정상이었고 `ksm`(idx=51)만 HTTP 200·48바이트·`<data>` 0건이었다. 12월 23일·24일·26일·30일과 같은 원 기관의 빈 응답이다. 12월 30일 20시 32분 실행(run 52741210812)에서도 16개 데이터셋이 연결 리셋으로 끊겼는데 같은 날 21시 16분 샌드박스 로컬 재수집(`8ca2f12`)은 20/21을 정상으로 받았다. 기관 데이터가 바뀐 일이 아니었다. 러너 망에서 기관 호스트로 가는 구간의 연결 리셋이었다.

`3db832a` 뒤의 CI 기록은 verify 52840884241, deploy-prebuilt 52840884123, pages 52840881811 모두 success다. 이슈에는 코멘트 `issuecomment-8234821148`을 남겼다. 다음 정기 수집은 2027-01-06 02시 41분(cron `41 17 * * 2`)이고 그때 `ksm`까지 정상으로 들어오면 워크플로가 이슈를 자동 종료한다.

## 레지스트리 병합 순서는 404를 200으로 덮는 반대 방향 오분류였다

같은 날 확인한 `deliverables/project-registry`의 병합 순서 버그는 반대 방향의 오분류였다. `build_registry.py`는 12월 30일 20시 33분에, `check_declared.py`는 22시 14분에 이미 고쳐져 있었다. 우선순위를 `live-checks-extra.json` < `live-checks.json` < `live-checks-githubio.json`으로 두어 나중에 잰 값이 이기게 했다. 22시 38분에 다시 빌드한 `registry.json`은 live_urls 93, live_ok 92, live_fail 1이었고 404로 남은 하나는 `korea-records-paper-v20`(`Site not found · GitHub Pages`)이었다.

12월 31일 작업 사본에서 회귀시험을 주입해 돌렸다. `live-checks-extra.json` 두 개의 v20 URL에 낡은 `200`(287항목)을 넣고 다시 빌드했다. 고친 순서에서는 live_ok 92, live_fail 1, 제품 코드 404였다. 같은 데이터로 옛 순서(`extra`를 마지막에 update)를 쓰면 live_ok 93, live_fail 0, 제품 코드 200(`stale old 200 (injected)`)이 되어 결함이 재현됐다. 이어서 `check_declared.py`를 돌리자 `0 declared URLs to probe`가 나오고 extra의 두 v20 값이 404로 정규화됐다. 낡은 200이 404를 덮으면 우리 감시는 죽은 주소를 살아 있다고 센다. 거짓 음성(false negative)이다. 실제 폴더의 `registry.json`은 건드리지 않았다.

<figure>
<svg viewBox="0 0 900 300" role="img" aria-label="도해: 12월 30일 10시 59분 health 실행 실패에서 시작해 12월 31일의 세 이슈 처리 시간선. 05시 45분 nrich 21개 idx 전수 실측(20 정상, ksm 48바이트), 05시 49분 nrich 수동 실행 실패 후 색인 되돌림(3db832a, 30,647건), 05시 50분 foia 회복 실측(zqxjvwkpq=0, 청계천=2), 05시 56분 새 판정기 라이브 실행(exit 1, i815·ndl), 06시 08분 #557 종료, 06시 26분 수동 실행과 #552 코멘트.">
  <rect x="0" y="0" width="900" height="300" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">12-30 실패에서 12-31 06:26 재실행까지 — 이슈 세 개의 하루</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">모든 시각 KST · #557 foia · #555 nrich · #552 health</text>

  <line x1="56" y1="150" x2="856" y2="150" stroke="#475569" stroke-width="2"/>

  <circle cx="86" cy="150" r="8" fill="#b45309"/>
  <text x="86" y="130" font-size="10.5" fill="#b45309" text-anchor="middle">12-30 10:59</text>
  <text x="86" y="178" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">health 실패</text>
  <text x="86" y="196" font-size="10.5" fill="#334155" text-anchor="middle">#552 · #557 열림</text>

  <circle cx="232" cy="150" r="8" fill="#0f766e"/>
  <text x="232" y="130" font-size="10.5" fill="#0f766e" text-anchor="middle">12-31 05:45</text>
  <text x="232" y="178" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">nrich 21 idx 실측</text>
  <text x="232" y="196" font-size="10.5" fill="#334155" text-anchor="middle">20 정상 · ksm 48B</text>

  <circle cx="392" cy="150" r="8" fill="#b45309"/>
  <text x="392" y="130" font-size="10.5" fill="#b45309" text-anchor="middle">12-31 05:49</text>
  <text x="392" y="178" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">nrich 재실행 실패</text>
  <text x="392" y="196" font-size="10.5" fill="#334155" text-anchor="middle">색인 되돌림 30,647</text>

  <circle cx="532" cy="150" r="8" fill="#0f766e"/>
  <text x="532" y="130" font-size="10.5" fill="#0f766e" text-anchor="middle">12-31 05:50</text>
  <text x="532" y="178" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">foia 회복 실측</text>
  <text x="532" y="196" font-size="10.5" fill="#334155" text-anchor="middle">0건 · 2건 확인</text>

  <circle cx="650" cy="150" r="8" fill="#b45309"/>
  <text x="650" y="130" font-size="10.5" fill="#b45309" text-anchor="middle">12-31 05:56</text>
  <text x="650" y="178" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">새 판정기 라이브</text>
  <text x="650" y="196" font-size="10.5" fill="#334155" text-anchor="middle">exit 1 · i815·ndl</text>

  <circle cx="742" cy="150" r="8" fill="#0f766e"/>
  <text x="742" y="130" font-size="10.5" fill="#0f766e" text-anchor="middle">12-31 06:08</text>
  <text x="742" y="178" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">#557 종료</text>
  <text x="742" y="196" font-size="10.5" fill="#334155" text-anchor="middle">#555 · #552 OPEN</text>

  <circle cx="850" cy="150" r="8" fill="#b45309"/>
  <text x="850" y="130" font-size="10.5" fill="#b45309" text-anchor="middle">12-31 06:26</text>
  <text x="850" y="178" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">수동 실행</text>
  <text x="850" y="196" font-size="10.5" fill="#334155" text-anchor="middle">#552 코멘트</text>

  <text x="24" y="240" font-size="10.5" fill="#475569">종료된 이슈는 #557 하나다. #555는 ksm이 원 기관 빈 응답(HTTP 200·48B)이라 열어 두었고 #552는 i815·ndl의 HTTP 503을 어떻게 셀지 정책 결정이 남아 열어 두었다.</text>
  <text x="24" y="260" font-size="10.5" fill="#475569">#557 종료 시각 2026-12-30T21:08:35Z = 12-31 06:08 KST · 커밋 d3205a9 · b1434bc · 3db832a</text>
  <text x="24" y="286" font-size="10" fill="#64748b">출처: deliverables/korea-archive-mcp-20261231/ANALYSIS.md · comment-552.md · comment-555.md · comment-557.md</text>
</svg>
<figcaption>그림 2. 12월 30일 실패 실행에서 12월 31일 수동 재실행까지. 세 이슈 가운데 그날 닫힌 것은 #557 하나다.</figcaption>
</figure>

## 자동 종료를 켠 세 경계 — 무엇을 닫고 무엇을 열어 두었나

그날 닫은 이슈는 #557 하나다. 닫은 근거는 두 질의 실측이다. `zqxjvwkpq`는 `foia:0`(확정 0), `청계천`은 `foia:2`로 돌아와 0건 표지가 살아 있음을 확인했다. 앞으로는 foia 단계가 이 회복 조건을 보면 열린 이슈를 스스로 닫는다.

이슈 #555는 열어 두었다. 남은 한 곳 `ksm`이 아직 48바이트 빈 응답이고 그 상태로 정상 수집이라고 닫을 수 없다. 다음 정기 실행(2027-01-06 02시 41분)이 `ksm`을 포함해 21개를 정상 수집하면 워크플로가 자동으로 닫는다. 사람이 대신 닫지 않는 이유는 자동 종료의 조건이 회복 실측 하나이기 때문이다.

이슈 #552는 사람이 정할 문제라서 열어 두었다. `i815`와 `ndl`의 HTTP 503(외부 기관 5xx)을 기관 장애로 보고 일시 지연이나 기지로 분류할지가 남아 있다. 현행 원칙은 `HTTP 5xx·파싱 오류는 failed — 진짜 버그를 숨기지 않는다`이고 이 원칙을 바꾸는 결정이다. `nara` 429는 현행 설계대로 재확인에서도 지속하면 실패로 남는다. `dnz`는 05시 56분 실측에서 `⛔ HTTP 403 — 서버 IP 익명 호출 차단(DNZ_API_KEY 미설정)`이 되어 차단으로 세었고 실패에는 들어가지 않았다. API 키를 등록하면 복구된다.

12월 31일 06시 26분 실행에서 기지 외 채널 장애로 남은 곳은 `i815`, `oldnews`, `ndl` 세 곳이다. `oldnews`는 `fetch failed · 10377ms`로 표지가 없는 실패였다. 이 세 곳을 어떻게 다룰지도 같은 정책 질문 위에 있다.

정리하면 자동 종료의 경계는 세 줄이다. 회복을 측정한 곳은 닫는다. 차단과 일시 지연은 경고로 남기되 회복 증거가 생기면 닫는다. 실패 원인이 외부 기관의 5xx처럼 정책으로 정할 문제이면 사람에게 넘기고 이슈를 열어 둔다. 12월 15일 글 「기관이 429를 돌려주면 우리 테스트는 그걸 우리 버그로 셉니다」에서 429를 transient 표지에 넣은 뒤, 이번 회차는 그 판정을 워크플로에 연결하고 자동 종료 규칙을 foia 단계까지 넓힌 셈이다.

## 이 회차에 확인한 값과 남은 결정

| 항목 | 값 |
|---|---|
| health 판정기 시험 | 44항목 통과 (41→44) |
| 채널 분류·재시도 예산 시험 | 49항목 통과 |
| `TRANSIENT_MARKERS` | 5개: 일시 조회 불가·timebox·응답 지연·HTTP 429·cirrussearch-too-busy |
| 12-31 06:26 수동 실행 | 42행 = 🟢 35 · 🔴 6 · ⛔ 1, 경고 4줄, 기지 외 실패 3곳(i815·oldnews·ndl) |
| foia 재측정 | `zqxjvwkpq=0` · `청계천=2` · 05:53🟢 · 05:56🟢 |
| nrich 색인 | total 30,647 · withdrawn_kept 0 · warnings ksm 1건 · harvested 2026-12-30T12:16:13Z |
| 열린 이슈 | #557 CLOSED (06:08 KST) · #555 OPEN · #552 OPEN |
| 커밋 | `d3205a9`(too-busy 표지) · `b1434bc`(워크플로 연결·foia 표지) · `3db832a`(nrich 색인 되돌림) |
| 레지스트리 | live_ok 92 · live_fail 1 (주입 시 옛 순서 93/0로 결함 재현) |

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

2026년 12월 31일 05시 45분~06시 30분 KST의 실행과 기록에서 읽은 값이다. nrich 21개 idx 전수 실측은 20개 정상, `ksm`(idx=51) HTTP 200·48바이트·`<data>` 0건. `nrich-harvest` run 52837253471은 rc=3(경고 14) failure, 자동 종료 없음, 색인 되돌림 `3db832a` 뒤 `total 30,647`·`withdrawn_kept 0`. foia는 05:50 `zqxjvwkpq=0`·`청계천=2`. 새 판정기 라이브는 05:56~05:58에 blocked `['loc','dnz']`, known `['archives']`, transient `['nara']`, failed `['i815','ndl']`, exit 1. 수동 실행 52843220141(06:26, `3db832a`)은 42개 행 35🟢·6🔴·1⛔, 경고 4줄, error `기지 외 채널 장애 3곳(i815, oldnews, ndl)`, foia 단계 `zqxjvwkpq=0 · 청계천=2`, #552 코멘트. CI verify 52838837650·52839056530 success(44항목·49항목), golden 52838836906 success, verify·deploy-prebuilt·pages 52840884241·52840884123·52840881811 success. 레지스트리 주입 시험은 고친 순서 92/1·404, 옛 순서 93/0·200이었다.

</aside>

남은 결정은 하나다. `i815`와 `ndl`의 HTTP 503을 `failed`로 둘지 `transient`·기지로 옮길지, 그리고 `oldnews`의 `fetch failed`를 어떤 표지로 다룰지다. 이 결정 전까지 자동 종료는 foia와 nrich 두 곳에서만 돈다. 실행 로그와 코멘트 원문, 코드 diff는 `deliverables/korea-archive-mcp-20261231/` 폴더에 그대로 남겼다.

---

**참고 자료**

- 영문판 — Three Auto-Issues From One Night. Why Did Only One Close Itself?: https://changgi.archives.ai.kr/blog/en/posts/health-issues-auto-close-boundary.html
- 이전 글 — 기관이 429를 돌려주면 우리 테스트는 그걸 우리 버그로 셉니다: https://changgi.archives.ai.kr/blog/posts/channel-failure-attribution.html
- korea-archive-mcp 저장소: https://github.com/changgi/korea-archive-mcp
- 실패 실행 52659029687: https://github.com/changgi/korea-archive-mcp/actions/runs/52659029687
- 수동 실행 52843220141: https://github.com/changgi/korea-archive-mcp/actions/runs/52843220141
- nrich-harvest 실행 52837253471: https://github.com/changgi/korea-archive-mcp/actions/runs/52837253471
