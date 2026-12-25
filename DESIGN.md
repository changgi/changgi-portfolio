# changgi-portfolio — 디자인 규칙 (DESIGN.md)

> 화면의 색 · 글꼴 · 간격 · 컴포넌트를 이 문서의 토큰만으로 정한다. 값은 `assets/exhibit.css` 의 `:root` 와 `html[data-theme="light"]` 에서 그대로 옮겼다.
> 최종 갱신: 2026-12-26

## 색 (Color)

기본은 **다크 전시장**(`<html data-theme="dark">`), `data-theme="light"` 는 **한지 라이트**다. 두 테마 모두 같은 토큰 이름을 쓴다.

| 토큰 | 다크 | 라이트 | 쓰임 |
|---|---|---|---|
| `--bg` / `--bg2` | `#14110f` / `#191512` | `#f6f1e7` / `#efe8da` | 바탕 · 띠 배경 |
| `--card` / `--card2` | `#1d1916` / `#231e19` | `#fffdf8` / `#f8f2e6` | 카드 · 안쪽 판 |
| `--ink` / `--ink2` / `--muted` | `#f2ecdf` / `#d8cebd` / `#aa9f8c` | `#1c1813` / `#3a342b` / `#5d5548` | 본문 · 보조 · 작은 라벨 |
| `--gold` / `--gold2` | `#e6bd72` / `#c99b4f` | `#7d5a20` / `#8a6528` | 강조 · 링크 · 초점 테두리 |
| `--line` / `--line2` | `rgba(230,189,114,.22)` / `rgba(242,236,223,.11)` | `rgba(125,90,32,.28)` / `rgba(28,24,19,.12)` | 1px 테두리 · 칸막이 |
| `--olive` / `--olive-ink` | `#a8ae5a` / `#c3c97e` | `#6f7526` / `#4f5416` | 제품군(G1~G5) · 자격 배지 |
| `--live` / `--live-ink` | `#8fd9b0` / `#0e1a13` | `#1f6b46` / `#f2fbf6` | 라이브 상태 |

- 새 색을 만들지 않는다. 상태는 기존 토큰(금 · 올리브 · 라이브)으로만 구분하고, 그라디언트 · 유리(blur) · 발광은 쓰지 않는다.
- 강조색은 한 화면에 하나만 둔다. 버튼은 `--gold` 채움(`.btn-gold`) 또는 `--line` 테두리(`.btn-line`) 둘 중 하나다.

## 글꼴 (Font)

세 가족을 **자체 호스팅**(`assets/fonts/fonts.css`, 가변 woff2 3파일 589KB · 서브셋 1,290자 · 외부 CDN 요청 0)한다.

- `--serif`: **Noto Serif KR** — 제목(h1 · h2) · 숫자 지표 · 이름. 400 · 600 · 700.
- `--sans`: **Noto Sans KR** — 본문 · 카드 설명. 기본 `16px / 1.65`, `word-break: keep-all`, `letter-spacing: -.003em`. 본문 · 카드 설명은 15~15.5px, 작은 라벨도 12.5px 이상.
- `--mono`: **JetBrains Mono** — 아이브로 · 라벨 · 언어 전환. 10.5~11.5px · `letter-spacing: .16em` · 대문자.
- 크기는 `clamp()` 로 흐르게 한다(예: 히어로 제목 `clamp(36px,4.5vw,60px)/1.16`, 히어로 리드 `clamp(15.5px,1.25vw,17.5px)`). 새 글자체가 생기면 `python3 tools/fonts/build_fonts.py` 로 다시 서브셋하고 `python3 tools/fonts/check_glyphs.py --strict` 로 빠진 글자 0을 확인한다.

## 간격 (Spacing)

- 콘텐츠 폭은 `--wrap: 1280px`, 좌우 여백은 `.wrap { padding: 0 clamp(20px, 4vw, 48px) }`. 섹션 세로 여백은 `clamp(40px, 6vw, 86px)` 처럼 화면 폭에 따라 늘린다.
- 고정 간격은 **4px 배수**를 쓴다: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 44 · 48. 카드 안쪽은 18~28px, 카드 사이는 `clamp(16px, 2.4vw, 32px)`.
- 헤더 높이는 `min-height: 72px`, 헤더 요소 사이 `gap: clamp(14px, 2vw, 34px)`. 터치 요소는 어디서나 최소 44×44px, 기본 버튼은 `min-height: 48px`(`.btn-sm` 만 44px).
- 반응형 경계는 1024px(2단 → 1단) · 767px(모바일). 390px 폭에서 문서 가로 넘침 0px을 유지한다.

## 컴포넌트 (Component)

- **버튼** `.btn` — 각진 모서리 `border-radius: 2px`, 1px 테두리, 600굵기 14.5px. `.btn-gold`(금 채움 · 글자 `#171208`) · `.btn-line`(테두리만). 마우스 올림: 금 `--gold2` 또는 테두리 `--gold`, `translateY(-2px)`. 전환은 0.28s `cubic-bezier(.22,.61,.36,1)`(0.3초 초과 트랜지션 금지).
- **카드** `.ex-card`(전시 카드 · 238개) · `.sg-card` · `.tcard`(타임라인) — `background: var(--card)`, 1px `--line2`, 모서리 2px. 올림: 테두리 `--line` · `translateY(-4px)` · 그림자. 썸네일은 hover 에서 `scale(1.035)`.
- **칩 · 배지** — 알약(둥근 pill) 대신 각진 칩. 제품군 G1~G5 는 올리브 계열, 분야 · 키워드 칩은 테두리 + `--ink2`. 필터 칩은 최소 44px 높이.
- **토글** — `.lang-toggle`(KO/EN) · `.theme-toggle`(다크/라이트)는 44×44px, 1px `--line2`, 모서리 2px. `html[data-theme]` · `html[data-lang]` 속성만 바꾸고 문구는 `.i-ko` / `.i-en` 으로 전환한다.
- **먼저 읽기 링크** `.skip` — 평소엔 `top: -60px`, `:focus` 때 `top: 12px` 로 드러난다. 모달은 `ESC` · 배경 클릭 · 포커스 트랩 · 스크롤 잠금을 갖춘다.
- **금지** — 이모지 표식(🏛️ 등), 글래스(backdrop blur), 상태등 글로우 · 펄스, 보라 격자 · 초록 워시. 아이콘은 1.7px 선 SVG.

## 접근성 (Accessibility)

- **명도 대비 WCAG AA 4.5:1** — 2026-12-05 실측: 다크 997/997 · 라이트 997/997 통과(1920px), 390px 미달 0건. `--muted` 계열과 라이트 `--gold` 를 낮춰 맞춘 값이므로 이 토큰을 더 밝거나 어둡게 바꾸지 않는다.
- **초점 표시** — `:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; border-radius: 2px }`. 포커스 표시를 지우지 않는다.
- **움직임 최소화** — 모든 전환 0.28s 이하, `@media (prefers-reduced-motion: reduce)` 에서 애니메이션 · 전환 · 부드러운 스크롤을 끈다. `transition: all` 금지.
- **터치 · 읽기** — 모든 터치 요소 44×44px 이상, 390px 상호작용 요소 미달 0건. `viewport` 에 `user-scalable=no` 를 넣지 않는다(확대 차단 금지).
- **대체 텍스트 · 언어** — 모든 `<img>` 에 `alt` 와 `width`/`height`, 영상에 `aria-label` · `poster`, `<html lang="ko">`(영문 전환 시 `lang` 도 바꾼다). h1 은 화면에 하나, 제목 단계를 건너뛰지 않는다.
- 검사: `python3 tools/ui-craft-harness/tests/verify_ui_craft.py --file <페이지> --strict` 가 CORE 6/6 · EXT 9/9 · 100.0 A+ 를 내야 한다. 실브라우저 감사는 Playwright Chromium 이 있는 환경에서 한다.
