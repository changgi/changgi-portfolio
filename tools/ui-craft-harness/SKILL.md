---
name: ui-craft-and-anti-slop
description: "v1.4.1 (2026-12-15) — 제목·리드 카피 게이트(한글 숫자 풀어쓰기·「~를 세웠습니다」·수사 의문형 금지, 34자 WARN·46자 BLOCK)를 추가하고, v1.4.0 (2026-12-10) — 스크롤리텔링(데이터 저널리즘) 규격·생성기·실브라우저 게이트 13항목을 흡수하고, v1.2.1 (2026-12-07) — E9 `nomodule` 거짓 양성을 정정하고, 전시장 29쪽 중 읽기 전용 archive-tools 1쪽을 제외한 28쪽을 extended 포함 100.0 A+로 실측. Deft(usedeft.dev) anti-slop-review·fix-layout-shift·accessibility-audit·browser-verification·60fps/Footer Design에, 2026-12-06 기준 글로벌 7개 스킬 저장소(vercel-labs/agent-skills·cloudflare/skills·microsoft/skills·openai/plugins·awslabs/cli-agent-orchestrator·huggingface/skills·NVIDIA/skills)의 web-design-guidelines·web-perf·frontend-design-review 규칙을 흡수한 정적 감사기(core 6 + extended 9, 100점 채점)와 검증 하네스."
---

# UI Craft & Anti-Slop Skill (v1.4.1)

AI-slop 템플릿, 레이아웃 시프트(CLS), 대비 실패, 리플로우 애니메이션을 웹 앱·GitHub Pages 사이트에서 제거한다.
v1.2는 **"측정 가능한 규칙만 채점한다"**는 원칙을 지키면서, 2026-12-06 HEAD의 글로벌 스킬 7곳에서 뽑은 규칙 9개를 추가했다.
v1.2.1(2026-12-07)은 E9 판정 하나를 바로잡았다 — `nomodule` 스크립트는 브라우저가 실행하지 않으므로 비블로킹이다.
v1.4.0(2026-12-10)은 The Straits Times 「What Singapore loses to the light」를 실측해 **스크롤리텔링 규격**을 더했다
(Sticky Visual Stage + Step Cards · 사진 주석 콜아웃 · 두 출처 비교 · 390px 폴백 · reduced-motion 강제).

## Core Rules (usedeft.dev + AI Design 17)
1. **Zero Layout Shift (`fix-layout-shift`)**: 이미지·영상·폰트 자리를 미리 잡는다(`aspect-ratio` / `width`·`height`). 버튼은 hover·데이터 로드로 위치가 바뀌면 안 된다.
2. **Anti-Slop Review (`anti-slop-review`)**: 상투적 채움 문구·`#`만 걸린 링크·잘린 카드 금지. `<h1>`은 페이지당 1개, `H1 >= H2 >= H3` 위계.
3. **60FPS GPU-Only Motion (`60fps.design`)**: `transform`·`opacity`만 애니메이션(never `width`/`height`/`top`/`left`), 최대 `0.3s`, `@media (prefers-reduced-motion: reduce)` 필수.
4. **WCAG 2.2 Touch & Contrast (`accessibility-audit`)**: 모바일(`390×844`) 터치 타겟 `>= 44×44px`, 텍스트 대비 `>= 4.5:1`, 3열 `<footer>`.
5. **Real Browser Verification (`browser-verification`)**: `1920×1080`·`390×844` 실브라우저에서 콘솔·페이지 오류 0, 가로 넘침 0px 확인.

## v1.2 신규 규칙 (2026-12-06 저장소 반영분)

| # | 규칙 | 왜 | 출처(2026-12-06 HEAD) |
|---|---|---|---|
| E1 | `<html lang="ko">` — 문서 언어 선언 | 스크린리더 발음·번역 정확도 | vercel `web-design-guidelines` 1.1.0 |
| E2 | 확대 차단 금지 (`user-scalable=no`·`maximum-scale<2` 없음) | WCAG 1.4.4 저시력 사용자 | vercel `web-design-guidelines` anti-pattern |
| E3 | 모든 `<img>`에 `width`·`height`(또는 `aspect-ratio`) | CLS 0.1 미만 — 이미지가 가장 큰 원인 | vercel `web-design-guidelines` + cloudflare `web-perf` CLS |
| E4 | `@font-face`마다 `font-display: swap\|optional\|fallback` | 폰트 스왑 지연·FOIT 제거 | vercel `web-design-guidelines` Performance |
| E5 | `:focus-visible` 존재 + `outline:none`만 두고 대체 표시 없음 금지 | 키보드 사용자 포커스 가시성 | vercel `web-design-guidelines` Focus States, microsoft `frontend-design-review` (missing focus indicators) |
| E6 | `transition: all` 금지 (속성 명시) | 의도치 않은 리플로우·페인트 | vercel `web-design-guidelines` anti-pattern |
| E7 | `touch-action: manipulation` | 모바일 더블탭 확대 300ms 지연 제거 | vercel `web-design-guidelines` Touch |
| E8 | `<meta name="theme-color">` | 브라우저 크롬·PWA 배경 일치 | vercel `web-design-guidelines` Dark Mode |
| E9 | 외부 `<script>`는 `defer`/`async`/`type=module`, 또는 `nomodule` 속성 | 렌더 블로킹 제거 — LCP·FCP | vercel `react-best-practices` `rendering-script-defer-async`, cloudflare `web-perf` Render Blocking |

> **E9 · `nomodule` (v1.2.1)** — `nomodule` 은 불리언 속성이다. 이 속성이 붙은 스크립트는 모던 브라우저가 실행하지 않고
> (ESM 지원 브라우저는 legacy 폴리필을 건너뜀), 렌더를 막지 않는다. Next.js 15.1이 무조건 내보내는
> `<script src="/_next/static/chunks/polyfills-….js" noModule="">` 는 끌 수 있는 옵션이 없어(업스트림 논의 #64330·#20354),
> 속성 판정으로 인정한다. 근거는 결과 JSON `nomodule_scripts` 에 남긴다.

부가로 흡수한 운용 규칙(채점 대상 아님, 리뷰 체크리스트로 사용):
- **증거 우선**(openai `product-design/audit`): 스크린샷·실측 없이 "통과"를 말하지 않는다. 저장한 캡처를 눈으로 확인한 뒤 근거로 쓴다.
- **임계값 고정**(cloudflare `web-perf`): LCP < 2.5s · INP < 200ms · CLS < 0.1 · TTFB < 800ms.
- **지적은 파일:줄 + 수치**(vercel `web-design-guidelines` 출력 형식).
- **품질 3기둥**(microsoft `frontend-design-review`): 마찰 없는 행동 · 크래프트 · 신뢰(오류 문구·AI 고지).
- **스킬은 버전·출처를 고정**(vercel 스킬 메타데이터, NVIDIA `metadata.json`, huggingface `skills.sh.json`): 규칙 스냅샷의 커밋을 문서에 남긴다.

## v1.4.0 스크롤리텔링 (2026-12-10)

데이터 저널리즘형 스크롤 페이지를 **만드는 생성기**와 **실브라우저 게이트 13항목**을 함께 넣었다.
규격의 근거·실측 수치는 [SCROLLYTELLING.md](SCROLLYTELLING.md)에 있다.

```bash
# 스펙 → 단일 HTML (의존성 0)
python3 scripts/make_scrollytelling.py --spec examples/scrollytelling/spec.json --check
python3 scripts/make_scrollytelling.py --spec examples/scrollytelling/spec.json --out story.html

# 게이트 S1~S13 (1440×900 · 390×844 · reduced-motion)
python3 scripts/verify_scrollytelling.py --file story.html --json report.json

# 규칙 자기검증 25항목 (Chromium 필요, 네트워크 불필요)
python3 tests/test_scrollytelling.py
```

| 키 | 통과 조건 |
|---|---|
| S1 | 문서 로드 · 콘솔 오류 0 · 제목 |
| S2 | 스테이지 `position:sticky` · 높이 90~110svh |
| S3 | 스크롤 중 스테이지 top ≈ 0 |
| S4 | 단계 ≥ 2 · 단계 높이 ≥ 70svh |
| S5 | 스크롤 위치에 `data-active` 단계가 동기 |
| S6 | 단계에 따라 스테이지 레이어가 실제로 바뀜(≥2 상태) |
| S7 | 카드 ≤ 432px · 스크림 α ≥ .5 · 텍스트 대비 ≥ 4.5:1 |
| S8 | 390px 가로 넘침 0 (`scrollWidth == clientWidth`) |
| S9 | 390px 본문 ≥ 16px · 카드 높이 ≤ 88svh |
| S10 | `prefers-reduced-motion:reduce` → 전환 0s · `data-motion=reduce` |
| S11 | 스테이지 그림 라벨 · 단계 live 지역 · 비교 슬라이더 라벨 |
| S12 | 주석 상자 라벨 · 데이터 출처 표기 |
| S13 | 전환은 opacity/transform만 (`transition: all` 금지) |

예제: `examples/scrollytelling/` — `ui-craft` strict **100.0 A+**, 스크롤리텔링 **13/13**.
design-17 확장 항목은 **D18~D22** (스테이지 고정 · 단계 리듬 · 한 단계 한 변화 · 주석 라벨/출처 · reduced-motion).

## Usage
```bash
# 한 주소
python3 scripts/audit_ui_craft.py --url https://changgi.archives.ai.kr/      # JSON 전체
python3 tests/verify_ui_craft.py --url https://changgi.archives.ai.kr/      # core 6 게이트
python3 tests/verify_ui_craft.py --url URL --strict                          # core + extended 9 게이트
python3 tests/verify_ui_craft.py --file ../index.html --strict               # 로컬 파일(상대 CSS도 읽음)

# 전시장 전체(사이트 자신 + urls.txt 28개)
python3 tests/verify_all.py --json result.json        # core 게이트, craft 점수·extended 집계 표
python3 tests/verify_all.py --no-base                 # urls.txt 만
python3 tests/verify_all.py --strict                  # 우리가 소유한 페이지만 strict 로 돌릴 때

# 규칙 자체 검사(네트워크 불필요)
python3 tests/test_rules.py                           # good=100.0 / bad=규칙 9개 전부 검출 / nomodule 예외 통과
```

`urls.txt`는 `index.html`의 `data-live` 주소와 1:1로 맞춘 목록이며, 카탈로그 카드를 고치면 같이 고칩니다.
상대 경로(`public-ax.html`)는 `--base`(기본 `https://changgi.archives.ai.kr/`)로 풀립니다.

## 판정 기준 — core (게이트, 60점)
| 키 | 통과 조건 | 점 |
|---|---|---|
| `http_200` | 응답 코드 200 | 10 |
| `single_h1` | `<h1>` 정확히 1개 | 10 |
| `has_footer` | `<footer>` 존재 | 10 |
| `has_viewport_meta` | `<meta name=viewport>` 존재 | 10 |
| `prefers_reduced_motion_present` | HTML 또는 외부 CSS(최대 6개)에 `prefers-reduced-motion` | 10 |
| `no_missing_img_alt` | `alt` 없는 `<img>` 0개 | 10 |

## 판정 기준 — extended (점수, 40점 · `--strict`에서 게이트)
E1~E9 각 `40/9 ≈ 4.44점`. 등급: `A+ ≥95` · `A ≥85` · `B ≥75` · `C ≥60` · `D <60`.

2026-12-07 실측(v1.2.1, `reports/ui-craft-1207-nomodule-28.json`): 전시장 **29쪽 중 읽기 전용 `archive-tools` 1쪽을 제외한 28쪽이
strict(core 6 + extended 9) 100.0 A+ · 28/28 PASS · 평균 100.0** 이다. core는 29/29, `archive-tools`(91.1)는 수정 금지라 채점만 기록했다.
`korea-archive-mcp` `/channels` 는 nomodule 폴리필 때문에 95.6이던 것이 v1.2.1에서 **100.0 A+ (9/9)** 로 바로잡혔다.

감사기는 원문 HTML과 연결된 CSS를 읽습니다(JS 렌더 결과 아님). 클라이언트 렌더 SPA는 `h1`이 0으로 나올 수 있으니,
그런 사이트는 Playwright 기반 `design_17_audit.py`(17선 · 1920/390 실브라우저)를 함께 돌립니다.


## 카피 게이트 — 제목·리드 (v1.4.1, 2026-12-15)

2026-12-15 창기님이 포트폴리오 상단 제목 `12.09-14, 삼천삼십사. 무엇을 들었고, 무엇이 가능해졌는지`,
`아홉 기관, 3,034건을 한 줄에 하나씩`, `다섯 종, 열 권을 세웠습니다` 를 보고
**"사람들은 쓰지 않는 내용과 말투(AI 말투)"** 라고 지적했다. UI 점수보다 **카피를 먼저** 확정한다.

- **제목은 숫자·단위·명사로 끝낸다.** 감성 서사·수사 의문·한글 숫자 풀어쓰기를 쓰지 않는다.
- 금지: `삼천삼십사`(한글 숫자), `아홉 기관·다섯 종`(고유어 수사+단위), `~를 세웠습니다`, `무엇을 … 무엇이 …해졌는지`,
  `~해졌습니다`, `~에 대한/를 통해/를 향한`, 끝의 `이야기·여정`.
- 길이: 제목 34자 초과 WARN · 46자 초과 BLOCK, 리드 140자 초과 WARN.
- 쓰는 예: `9개 기관 수료·자격 3,034건` · `실무서 5종·시집 1종 출간` · `43개 기록 채널 통합 검색`.

```bash
# ai-dev-toolkit 의 humanizer 카피 게이트(규칙 rules/ko-headlines.json)
python3 <ai-dev-toolkit>/skills/humanizer/scripts/headline_audit.py docs/index.html --gate \
  --json out/headlines.json --md out/headlines.md
```

전문·표본은 `references/headline-ko.md`. 카피 게이트를 통과한 뒤 `audit_ui_craft.py` 로 화면 점수를 낸다.

## 하네스 원칙
1. **규칙을 늘리면 테스트를 같이 늘린다** — `tests/test_rules.py`가 good/bad 양방향으로 규칙을 검증한다(현재 37항목).
   거짓 양성이 확인되면 페이지가 아니라 규칙을 고치고, 그 예외도 테스트로 고정한다(`nomodule` 이 그 예).
2. **게이트를 조용히 조이지 않는다** — 새 규칙은 extended로 들어가고, `--strict`를 명시할 때만 실패로 계산한다.
3. **점수를 깎는 원인만 제거한다** — 새 라이브러리·폰트를 추가해 점수를 사지 않는다.
4. **점수가 오르지 않은 변경은 되돌린다.**
