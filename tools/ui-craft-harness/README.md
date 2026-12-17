# ui-craft-harness v1.4.0

UI/웹 페이지를 **정적 HTML·CSS만 읽어** 채점하는 감사기와 검증 하네스입니다. Playwright 없이 표준 라이브러리만으로 돌고,
같은 규칙을 실브라우저(17선 감사)와 함께 쓰면 화면 품질까지 확인할 수 있습니다.

- 게이트(core 6) — 아래 6가지는 실패하면 종료코드 1
  `HTTP 200` · `<h1>` 정확히 1개 · `<footer>` · viewport meta · `prefers-reduced-motion` · `alt` 없는 `<img>` 0개
- 점수(extended 9) — 2026-12-06 글로벌 7개 스킬 저장소에서 흡수한 규칙
  `<html lang>` · 확대 차단 없음 · `img` width/height(CLS) · `font-display` · `:focus-visible` ·
  `transition: all` 없음 · `touch-action` · `theme-color` · 스크립트 `defer`/`async`/`module`/`nomodule`
- 스크롤리텔링(v1.4.0) — 스펙 JSON → 단일 HTML 생성기 + 실브라우저 게이트 13항목(S1~S13) · 규격 [SCROLLYTELLING.md](SCROLLYTELLING.md)
- `craft_score` = core 60 + extended 40 = 100점 · 등급 `A+ ≥95` `A ≥85` `B ≥75` `C ≥60` `D <60`

## 폴더

```
ui-craft-harness/
├── SKILL.md                  규칙 본문(core 5원칙 + v1.2 규칙 E1~E9)과 판정 기준표
├── RULES.md                  저장소별 HEAD 커밋·확인 내용·반영 위치 기록
├── README.md                 이 문서
├── CHANGELOG.md              v1.1 → v1.2 변경점
├── SCROLLYTELLING.md         스크롤리텔링 규격(실측 근거·안무표·390 폴백·design-17 D18~D22)
├── urls.txt                  감사 대상 목록(전시장 28개, `#` 주석·`01 ` 번호 허용)
├── scripts/audit_ui_craft.py 감사 엔진 v1.2.1 (`--url` 또는 `--file`, `--json`)
├── scripts/make_scrollytelling.py  스크롤리텔링 생성기 (스펙 JSON → 단일 HTML)
├── scripts/verify_scrollytelling.py 실브라우저 게이트 S1~S13
├── scripts/scrolly_stage.js  스크롤리텔링 런타임(의존성 0, IntersectionObserver)
├── scripts/sandbox_browser.py Chromium 안정 실행(web-release-gate와 같은 사본)
├── examples/scrollytelling/  합성 이미지 예제(100.0 A+ · 13/13)
└── tests/
    ├── verify_ui_craft.py    한 주소 판정(core 게이트, `--strict`, `--min-score`)
    ├── verify_all.py         목록 전체 판정(등급·점수·extended 집계 표)
    ├── test_scrollytelling.py 스크롤리텔링 규칙 자기검사 25항목
    └── test_rules.py         규칙 자기검사(네트워크 불필요, good 100.0 / bad 9규칙 검출 / nomodule 예외)
```

## 실행 — macOS / Linux
```bash
python3 tests/test_rules.py                                  # 설치 확인(외부 패키지 0)
python3 tests/verify_ui_craft.py --url https://example.com/
python3 tests/verify_ui_craft.py --file ../index.html --strict
python3 tests/verify_all.py --json result.json               # urls.txt + --base 사이트 자신
python3 tests/verify_all.py --base https://example.com/ --no-base my-list.txt
```

## 실행 — Windows (PowerShell 5.1 / 7)
```powershell
py -3 tests\test_rules.py
py -3 tests\verify_ui_craft.py --url https://example.com/
py -3 tests\verify_ui_craft.py --file ..\index.html --strict
py -3 tests\verify_all.py --json result.json
```
- 소스·출력은 모두 **UTF-8(BOM 없음)** 입니다. PowerShell 5.1 콘솔에서 한글이 깨지면 먼저 실행:
  `chcp 65001` · `$OutputEncoding=[Console]::OutputEncoding=[Text.Encoding]::UTF8`
- 파일을 열어 고칠 때는 BOM 없는 UTF-8로 저장하세요(메모장은 "UTF-8" 선택, "UTF-8 BOM" 아님).

## 종료 코드
`0` 게이트 통과 · `1` 게이트 실패(또는 `--min-score` 미달) · `2` 사용법 오류(주소·파일 없음)

## 알려진 한계
- 원문 HTML을 읽습니다(JS 렌더 결과 아님) → 클라이언트 렌더 SPA는 `h1`이 0으로 나올 수 있습니다.
  그런 사이트는 Playwright 기반 17선 감사(`design_17_audit.py`, 1920/390 실브라우저)를 함께 쓰세요.
- 외부 CSS는 최대 6개까지 따라갑니다. 그 뒤의 규칙은 판정하지 않습니다.
- extended는 소유하지 않은 사이트에서 실패해도 게이트가 아닙니다(기본값). `--strict`는 우리 페이지에만 쓰세요.
- `nomodule` 스크립트는 실행되지 않으므로 E9 통과로 봅니다(v1.2.1). 레거시 브라우저용 폴리필을 렌더 블로킹으로 오판하지 않기 위함입니다.

## 이 검사기 자체가 가짜 통과하지 않는지 (2026-12-17)

감사기가 늘 통과하면 감사기가 아니라 장식입니다. 포트폴리오 쪽 `scripts/test_gates_negative.py` 가
일부러 결함을 넣은 표본을 먹여 이 감사기(그리고 블로그 문체·수치 동기화·글 관문)가 실제로 멈추는지 확인합니다.

```bash
python3 scripts/test_gates_negative.py
# 깨진 HTML → 24.4 D(항목 8개 실패) · 정상 HTML → 100.0 A+ ·
# 변이(img alt·footer·transition:all·focus-visible 삭제) → 그 항목에서만 감점
```

감사기 본체는 `ai-dev-toolkit` `skills/web-release-gate/scripts/audit_ui_craft.py` 에 있고,
경로는 `AI_DEV_TOOLKIT` 환경변수로 바꿉니다(기본: 포트폴리오 옆 `ai-dev-toolkit`).
