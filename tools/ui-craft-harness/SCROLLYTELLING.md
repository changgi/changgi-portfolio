# SCROLLYTELLING — 데이터 저널리즘 스크롤 스테이지 규격 (v1.4.0)

> 근거: The Straits Times, 「What Singapore loses to the light」 (2026-12-07)
> `https://www.straitstimes.com/multimedia/graphics/2026/12/light-pollution-singapore/index.html`
> 2026-12-10 실측 (1440×900 · 1920×945 · 390×844 + `prefers-reduced-motion`) — 원자료 `deliverables/straitstimes-scrollytelling-absorption-20261210/`

스크롤리텔링은 "스크롤하면 그림이 바뀌는 페이지"가 아니다. **한 화면에 고정된 시각 스테이지(sticky stage)** 위로
**문장 카드(step)** 가 한 장씩 지나가고, 카드가 지나갈 때 스테이지의 레이어·연도·주석·비교가 함께 바뀌는 구조다.
이 문서는 그 구조를 우리가 재현·검증할 수 있는 수치로 고정한 규격이다.

---

## 1. 구조 (실측 대조)

| 요소 | Straits Times 실측 | 우리 규격 (`scrolly_stage.js` + `make_scrollytelling.py`) |
|---|---|---|
| 스테이지 | `<svelte-scroller-background-container>` `position:sticky!important; top:0`, 1905×945 (=100vh) | `.sx-stage{position:sticky;top:0;height:100svh}` |
| 본문 높이 | 32,775px · 스크롤러 3개(4,003 / 13,430 / 6,394px) | 단계 수 × 100svh (6단계 ≈ 6화면) |
| 카드 간격 | `.scrolly-section{margin-bottom:max(50rem,100vh)}` → 카드당 800~945px | `.sx-step{min-height:100svh}` |
| 카드 폭 | 400px(기본 25rem) / 432px(도입부) | `--sx-max:432px` |
| 카드 배경 | `rgba(0,0,0,0.60~0.64)` | `rgba(0,0,0,0.66)` |
| 카드 본문 | 27.52px / 33.28px(1.21) · Selane ST MinTen(serif) · letter-spacing .5px · `#F7F7F7` | `clamp(1.15rem,1.7vw,1.4rem)` · serif · 1.43 |
| 연도 라벨 | `clamp(2rem,4.5vw,3.25rem)` · weight 200 · letter-spacing .12em · tabular-nums · `#ffffffe6` · 상단 `clamp(3.5rem,6vh,5rem)` | 동일 규칙(스테이지 상단 라벨) |
| 범례 | `width:min(50vw,20rem)` · 하단 2.5rem · opacity .35s | 비교 태그·범례 동일 위치 규칙 |
| 레이어 전환 | opacity .25~.45s, `pointer-events:none` | `.sx-layer{transition:opacity .35s}`, `.sx-anno{.45s}` |
| 도입 | 924×924 원형 타임랩스 비디오 + 796×796 원형 도시 사진 | hero + 첫 레이어 |
| 모바일 390 | 카드 폭 100%-1rem · 본문 24px/33.28px · 카드 하단 여백 844px(100vh) · **가로 넘침 0**(scrollWidth 390 = clientWidth 390) | `@media (max-width:640px)`에서 카드 전폭·본문 ≥16px |
| reduced-motion | 스크롤리텔링 자체 대응 없음(CSS 전체 1건, 비디오 플레이어) | **S10 게이트로 강제** — 전환 0s·카메라 고정 |

> 실측 JSON: `deliverables/straitstimes-scrollytelling-absorption-20261210/analysis/measure.json`
> (스테이지 3개, 카드 3/11/5장, 단계별 레이어 상태, 390px 넘침, reduced-motion 재측정 포함)

## 2. 전환 안무(choreography) — 실측 시퀀스

기사 2번째 스크롤러(카드 11장)에서 관찰된 실제 상태 변화다. "무엇이 언제 바뀌는가"를 표로 고정해 두면
새 기사·발표 페이지를 만들 때 애니메이션을 감으로 정하지 않아도 된다.

| 단계 | 스테이지 | 바뀌는 것 |
|---|---|---|
| 1~3 | 지구본(WebGL canvas) | 연도 라벨 2012 → 2016 → 2025 (`tabular-nums`, 52px) |
| 4~5 | 지구본 | 라벨·범례 사라짐 (2012/2016/2025 시리즈 종료) |
| 6~9 | 싱가포르 위성 지도(SDGSAT-1 · UAL 격자) | 지도 확대, 범례 'Darker—Brighter from space' 유지 |
| 10 | 현장 파노라마 | `marina-video-layer` opacity 0→1, 마스크 상자 110×79 → **1240×709** (사진으로 줌인) |
| 11 | 현장 파노라마 | `marina-annos` opacity 0→1 — 가로등·벤치등·공사등·건물등 **4개 콜아웃** |

**규칙**
1. 한 단계에서 **바뀌는 것은 하나** — 레이어·라벨·주석을 동시에 갈아치우지 않는다.
2. 숫자 라벨은 `font-variant-numeric: tabular-nums` — 2012→2016→2025가 흔들리지 않는다.
3. 지도→사진 전환은 **마스크 상자 확대**로 한다(페이드 아웃/인 금지). 시선이 "같은 지점"에 머문다.
4. 주석은 전부 켜지 않고 **단계에 맞춰** 켠다(`data-step`).
5. 스테이지 레이어는 `pointer-events:none` — 스크롤·선택을 가로채지 않는다.

## 3. 구성 요소 4종

### 3-1. Sticky Visual Stage + Step Narrative Cards
- 스테이지 1개, 카드 N장, 카드 1장 = 1화면.
- 판정: `S2`(sticky·100svh) · `S3`(스크롤 중 top≈0) · `S4`(단계 ≥ 70svh) · `S5`(스크롤→단계 동기) · `S6`(레이어 전환 ≥2 상태)
- 카드 순서 표시(`03 / 11`)는 선택. 없으면 독자가 어디쯤인지 모른다(모바일에서 특히).

### 3-2. Photo Annotation Callout (핀·리더선·인셋 크롭)
기사는 같은 파노라마 위에 **노란 2px 상자 + 상자 위 라벨 + 상자 안 확대 크롭**을 4개 얹었다.
- 좌표는 **% 단위**(`x,y,w,h` 0~100)로 스펙에 적는다 — 화면·기기·리사이즈에 흔들리지 않는다.
- 라벨은 상자 **위**, 리더선은 6px 수직선(라벨과 상자를 잇는다).
- 상자 안에는 확대 크롭 이미지(`src`)를 넣는다 — "여기"만 보여 주면 독자는 무엇인지 모른다.
- 판정: `S12`(모든 상자에 라벨) · 라벨 없으면 배포하지 않는다.

### 3-3. Dual-Source Comparison (두 출처 비교)
위성(탑다운) vs 현장 계측(바텀업)을 **같은 프레임**에 겹치고 슬라이더로 가른다.
- `input[type=range]` 기본 요소를 쓴다 — 키보드(←→)·스크린리더·모바일 제스처가 공짜다.
- `aria-label` + `aria-valuetext`("50%는 A자료, 50%는 B자료").
- 두 출처의 **이름과 단위를 화면에 남긴다**(A · 위성 / B · 현장 계측). 이름 없는 비교는 비교가 아니다.
- 판정: `S11`(슬라이더 라벨) · `S12`(출처 표기)

### 3-4. 390px 폴백
- 카드 전폭(좌우 1rem), 배경 알파 .7로 올려 가독 확보, 본문 ≥16px.
- 스테이지는 그대로 sticky — 모바일에서 스테이지를 없애면 스토리가 사라진다.
- 비교 슬라이더는 화면 하단(썸 44px)으로 내리고 태그는 좌우 하단에 붙인다.
- 판정: `S8`(scrollWidth == clientWidth) · `S9`(본문 ≥16px · 카드 ≤88svh)
- ⚠️ 390px에서 `documentElement.scrollWidth`가 맞아도 개별 요소가 뷰포트 밖에 있을 수 있다(기사: 47개).
  그런 요소는 조상이 `overflow:hidden`으로 자르고 있으면 넘침이 아니다. **판정은 문서 폭으로** 한다.

## 4. 모션·접근성·성능 규칙

1. **opacity/transform만** — width·height·top·left 전환 금지(`S13`). 리플로우가 60fps를 깎는다.
2. **`prefers-reduced-motion: reduce`에서 전환 0s + 고정**(`S10`). 기사 원본은 이 대응이 없었다 — 우리 규격은 필수다.
   - 전정기관 장애·멀미·저사양 기기에서 스크롤 카메라 이동은 그 자체로 접근성 장벽이다.
3. 단계 판정은 **IntersectionObserver 하나**(`rootMargin:-40% 0px -40% 0px`). scroll 핸들러로 매 프레임 계산하지 않는다.
4. 스테이지 그림은 `role="img"` + `aria-label`(또는 `alt`), 단계 상태는 `aria-live="polite"`로 알린다(`S11`).
5. 카드 텍스트 대비 ≥ 4.5:1 — 스크림 알파 .5 이상 + 밝은 사진 위에서도 견디는지 본다(`S7`, 보수적으로 흰 바탕 합성).
6. JS 없이도 읽힌다 — 카드가 그대로 쌓여 읽히고 스테이지는 첫 레이어만 보인다(progressive enhancement).

## 5. 실행

```bash
# 1) 스펙 작성 → 검사 → 생성 (의존성 0, 단일 HTML)
python3 scripts/make_scrollytelling.py --spec spec.json --check
python3 scripts/make_scrollytelling.py --spec spec.json --out story.html

# 2) 실브라우저 게이트 13항목 (1440·390·reduced-motion)
CHROME_LIB_PATH=/workspace/.libs/chromerun \
  python3 scripts/verify_scrollytelling.py --file story.html --json report.json

# 3) 규칙 자기검증 25항목 (좋은 예 13/13 + 규칙별 고장 검출, 네트워크 불필요)
CHROME_LIB_PATH=/workspace/.libs/chromerun python3 tests/test_scrollytelling.py
```

예제(합성 이미지, 저작권 안전): `examples/scrollytelling/spec.json` → `light-pollution.html`
자체 채점 `ui-craft` strict **100.0 A+**, 스크롤리텔링 게이트 **13/13**.

## 6. design-17 확장 (D18~D22)

기존 17선 감사(`design_17_audit.py`)에 스크롤리텔링 전용 항목 5개를 더한다. `verify_scrollytelling.py`가 같은 이름으로 판정한다.

| # | 항목 | 판정 |
|---|---|---|
| D18 | 스테이지 고정(sticky 100svh) | `S2`·`S3` |
| D19 | 단계 리듬(카드 1장 = 1화면) | `S4`·`S5` |
| D20 | 스테이지 전환의 단일성(한 단계 한 변화) | `S6` + 안무표 대조 |
| D21 | 주석 라벨·출처 표기(증거 우선) | `S12` |
| D22 | reduced-motion 정적 폴백 | `S10` |

## 7. 하지 말 것

- 카드 없이 영상만 자동 재생(스크롤과 무관한 재생은 읽는 사람을 배제한다).
- 한 단계에서 레이어 3개를 동시에 페이드(무엇이 바뀐지 못 읽는다).
- 주석 상자에 라벨 없이 화살표만(무엇을 보라는 것인지 모른다).
- 비교 슬라이더에 출처 이름 없이 두 사진만(비교가 아니라 콜라주다).
- 390px에서 스테이지를 `display:none`으로 끄기(모바일 독자에게 스토리를 주지 않는 것).
- 카드 본문 420자 초과(`make_scrollytelling.py`가 경고한다).
