# CHANGELOG — ui-craft-harness

## v1.4.0 — 2026-12-10

The Straits Times 「What Singapore loses to the light」(2026-12-07)를 **실측**해 데이터 저널리즘 스크롤리텔링을 흡수했다.
기사는 Svelte 커스텀 엘리먼트(`svelte-scroller-*`)로 sticky 스테이지를 만들고, 카드 11장짜리 스테이지 하나에
지구본→위성지도→현장 파노라마→4개 주석까지를 한 화면에서 갈아 끼운다. 그 구조를 의존성 0의 HTML로 재현하고,
우리가 지키지 못했던 것(reduced-motion 대응)을 게이트로 강제했다.

### 추가
- `SCROLLYTELLING.md` — 규격 본문. 실측 대조표(스테이지 100vh · 카드 400~432px · 스크림 .60~.64 · 카드 간격 `max(50rem,100vh)` ·
  연도 라벨 `clamp(2rem,4.5vw,3.25rem)`/weight 200/tabular-nums · 390px 카드 전폭·본문 24px), 11단계 안무표
  (2012→2016→2025 → 지도 → 마스크 110×79→1240×709 → 주석 4개), 구성 요소 4종, design-17 확장 D18~D22.
- `scripts/make_scrollytelling.py` — 스펙 JSON → **단일 HTML**(CSS·런타임 인라인). 스펙 검사기 포함
  (`--check`): 레이어 id·stage 참조·주석 좌표 0~100%·compare 라벨 강제, 420자 초과·출처 누락 경고.
- `scripts/scrolly_stage.js` — 런타임 3.4KB. `IntersectionObserver(rootMargin:-40%)` 하나로 단계 판정,
  `data-active`/`data-step`/`data-motion`만 갱신. JS 없이도 카드가 읽히는 progressive enhancement.
- `scripts/verify_scrollytelling.py` — 실브라우저 게이트 **S1~S13** (1440×900 · 390×844 · reduced-motion).
  카드 대비는 밝은 사진 위를 가정해 흰 바탕 합성으로 보수 판정. `--min-score`·`--json`.
- `tests/test_scrollytelling.py` — 자기검증 **25항목**: 좋은 예 13/13 + 규칙 6개를 하나씩 망가뜨린 사본에서
  해당 항목만 FAIL(과잉 판정 방지 동시 확인) + 스펙 검사기 거부 4건. 네트워크 불필요.
- `examples/scrollytelling/` — 합성 이미지(밤하늘·위성지도·지상 관측)로 만든 6단계 예제.
  기사 사진은 쓰지 않았다(저작권). `ui-craft` strict **100.0 A+**, 게이트 **13/13**.
- `scripts/sandbox_browser.py` — `web-release-gate`와 **같은 사본**(CHROME_LIB_PATH·3회 재시도·lib 경로).
- design-17 확장 **D18~D22**: 스테이지 고정 · 단계 리듬 · 한 단계 한 변화 · 주석 라벨/출처 · reduced-motion 폴백.

### 실측에서 배운 것(규칙으로 고정)
- 기사 원본 CSS에는 스크롤리텔링용 `prefers-reduced-motion` 대응이 **없다**(전체 1건은 비디오 플레이어).
  스크롤 카메라 이동은 멀미·전정기관 장애에 직접 걸리므로 우리 규격은 S10으로 **필수**로 둔다.
- 390px에서 `documentElement.scrollWidth`는 390=390(넘침 0)인데 뷰포트를 벗어난 요소는 47개였다
  (조상 `overflow:hidden`이 자르는 중). 넘침 판정은 **문서 폭**으로 하고, 요소 단위 위반은 별도 조사로 남긴다.
- 카드 간격은 `margin-bottom:max(50rem,100vh)` — 화면 높이가 커지면 간격도 같이 커진다(고정 px 금지).
- 지도→사진 전환은 페이드가 아니라 **마스크 상자 확대**(110×79 → 1240×709). 시선이 같은 지점에 머문다.


## v1.2.1 — 2026-12-07

E9(`non_blocking_scripts`)의 거짓 양성 1건을 정정하고, 읽기 전용 `archive-tools`를 뺀 전시장 28쪽 전부를 extended 포함 100.0 A+로 재검증했다.

### 수정
- `audit_ui_craft.py` v1.2.1 — E9 판정에서 **`nomodule` 속성이 있는 `<script>`를 비블로킹으로 인정**.
  `nomodule` 은 불리언 속성이라 브라우저가 스크립트를 실행하지 않는다(HTML 표준). Next.js 15.1은
  `<script src="/_next/static/chunks/polyfills-….js" noModule="">` 를 끄는 옵션이 없어(업스트림 #64330·#20354)
  프레임워크 산출물을 고치는 대신 규칙을 바로졌다 — 페이지가 아니라 규칙이 틀린 경우다.
  - 결과 JSON에 `nomodule_scripts` 필드를 추가해 인정 근거를 함께 기록한다(`blocking_scripts` 는 종전 그대로).
- `tests/test_rules.py` — `nomodule` 통과 단위 테스트 5항목 추가(통과·blocking 0·기록·점수 100.0·맨 스크립트는 계속 검출).
  전체 **37항목 ALL PASS** (good 100.0 / bad 20.0).

### 실측 (2026-12-07, `reports/ui-craft-1207-nomodule-28.json`)
| 범위 | 결과 |
|---|---|
| `korea-archive-mcp` `/channels` | 95.6 → **100.0 A+ (ext 9/9)** · blocking 0 · nomodule 1(polyfills) |
| 전시장 29쪽 (core) | **29/29** |
| 읽기 전용 `archive-tools` 제외 28쪽 (strict) | **28/28 PASS · 평균 100.0 A+** |
| 기록용 `archive-tools` 1쪽 | 91.1 A (touch_action·non_blocking_scripts 미달, 수정 금지) |

### 문서
- `SKILL.md` — E9 표에 `nomodule` 조건 + 근거 각주, 실측 문단을 2026-12-07 수치로 교체, 테스트 항목 수 37로 갱신
- `README.md` — v1.2.1·감사기 버전 표기, `nomodule` 한 줄 설명
- `downloads/ui-craft-harness-20261206.zip` 패키지를 v1.2.1 내용으로 재생성(같은 파일명 유지)

## v1.2 — 2026-12-06

글로벌 7개 스킬 저장소를 2026-12-06 HEAD로 다시 확인해(`work/repos-1206/`) 실전 규칙을 흡수했다.
출처·커밋은 `RULES.md` 에 있다.

### 추가
- `audit_ui_craft.py` v1.2.0 — extended 9항목 + `craft_score`(core 60 + ext 40) + 등급 A+~D
  - `<html lang>` · 확대 차단 없음(`user-scalable=no`·`maximum-scale<2`) · `img` width/height(CLS) ·
    `@font-face` 별 `font-display`(Google Fonts `display=swap` 예외) · `:focus-visible`(+고아 `outline:none` 판정) ·
    `transition: all` 금지 · `touch-action: manipulation` · `theme-color` · 외부 스크립트 `defer`/`async`/`module`
- `--file` 모드 — 로컬 HTML + 상대 CSS 판독(푸시 전 검사). Windows 경로·`file://` 없이 동작
- `tests/test_rules.py` — 네트워크 없이 good(100.0)/bad(9규칙 전부 검출) 양방향 자기검사 15항목
- `README.md`(OS별 실행법·UTF-8 주의) · `RULES.md`(출처 기록) · 이 `CHANGELOG.md`

### 변경
- `verify_ui_craft.py` — `--file` · `--strict` · `--min-score` · `--json` 추가, 판정 출력에 core/extended 구분
- `verify_all.py` — 주소별 `(등급 · 점수 · ext n/9)` 표시, extended 미통과 항목 집계, `--strict` 게이트

### 유지
- core 6항목과 판정 기준은 v1.1과 동일 — 기존 29쪽 수치(2026-12-06)와 그대로 비교된다.
- 외부 사이트의 extended 미달은 기본적으로 게이트가 아니다(소유하지 않은 페이지를 실패로 만들지 않기 위해).

## v1.1 — 2026-12-06 (앞선 커밋)
- `audit_ui_craft.py` core 6항목 · `verify_ui_craft.py` · `verify_all.py` · `urls.txt`(28개) · 전시장 29쪽 PASS

## v1.0 — 이전
- core 6항목 감사기 최초 버전
