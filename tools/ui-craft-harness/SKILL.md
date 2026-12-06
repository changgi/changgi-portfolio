---
name: ui-craft-and-anti-slop
description: "v1.1 — Combines Deft (usedeft.dev) anti-slop-review, fix-layout-shift, accessibility-audit, browser-verification, and 60fps/Footer Design standards into an executable UI skill, Playwright audit script, and verification harness."
---

# UI Craft & Anti-Slop Skill (v1.1)

Eliminates AI-slop templates, layout shifts (CLS), contrast failures, and layout-thrashing animations across web apps and GitHub Pages sites.

## Core Rules (Absorbed from `usedeft.dev` + AI Design 17)
1. **Zero Layout Shift (`fix-layout-shift`)**: Reserve space for images/videos/fonts (`aspect-ratio` / `width` & `height`), never shift buttons on hover or data load.
2. **Anti-Slop Review (`anti-slop-review`)**: No generic filler copy, no orphan `#` anchor links, no clipped cards, single `<h1>` per page with strict `H1 >= H2 >= H3` scale.
3. **60FPS GPU-Only Motion (`60fps.design`)**: Animate only `transform` and `opacity` (never `width`/`height`/`top`/`left`), max `0.3s`, always honor `@media (prefers-reduced-motion: reduce)`.
4. **WCAG 2.2 Touch & Contrast (`accessibility-audit`)**: `>= 44×44px` interactive targets on mobile (`390×844`), `>= 4.5:1` text contrast, structured 3-column `<footer>` (`footer.design`).
5. **Real Browser Verification (`browser-verification`)**: Always verify live DOM at `1920×1080` and `390×844` with 0 console/page errors and 0px horizontal overflow.

## Usage
```bash
# 한 주소
python3 scripts/audit_ui_craft.py --url https://changgi.archives.ai.kr/
python3 tests/verify_ui_craft.py --url https://changgi.archives.ai.kr/   # 6항목 PASS/FAIL, 실패 시 exit 1

# 전시장 전체(사이트 자신 + urls.txt 28개)
python3 tests/verify_all.py --json result.json        # 표 + JSON, 한 곳이라도 실패하면 exit 1
python3 tests/verify_all.py --no-base                 # urls.txt 만
```

`urls.txt`는 `index.html`의 `data-live` 주소와 1:1로 맞춘 목록이며, 카탈로그 카드를 고치면 같이 고칩니다.
상대 경로(`public-ax.html`)는 `--base`(기본 `https://changgi.archives.ai.kr/`)로 풀립니다.

## 판정 기준
| 키 | 통과 조건 |
|---|---|
| `http_200` | 응답 코드 200 |
| `single_h1` | `<h1>` 정확히 1개 |
| `has_footer` | `<footer>` 존재 |
| `has_viewport_meta` | `<meta name=viewport>` 존재 |
| `prefers_reduced_motion_present` | HTML 또는 외부 CSS(최대 6개)에 `prefers-reduced-motion` |
| `no_missing_img_alt` | `alt` 없는 `<img>` 0개 |

감사기는 원문 HTML을 읽습니다(JS 렌더 결과 아님). 클라이언트 렌더 SPA는 `h1`이 0으로 나올 수 있으니,
그런 사이트는 Playwright 기반 `design_17_audit.py`(17선 · 1920/390 실브라우저)를 함께 돌립니다.
