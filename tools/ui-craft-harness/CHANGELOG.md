# CHANGELOG — ui-craft-harness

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
