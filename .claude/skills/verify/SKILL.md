---
name: verify
description: "changgi-portfolio 변경이 실제로 동작하는지 E2E로 확인한다 — 문서 수치 동기화 · 게이트 자기시험 · 활동 보고 정합 · UI 크래프트 → 정적 서버 실행 → 실제 HTTP 200 확인까지 실제로 실행해 확인한다. 단위 시험만으로 통과라고 말하지 않는다."
---

# verify — 실제로 돌려서 확인한다

변경을 끝냈다고 말하기 전에 이 스킬을 쓴다. 절차와 수치는 같은 폴더의 `verify.recipe.json` 에 있다.
이 저장소는 빌드가 없는 정적 GitHub Pages 사이트다 — `main` 브랜치 루트가 곧 배포본이다.

## 규칙

1. 레시피의 `build` → `launch` → `checks` 순서대로 **실제로 실행**한다. 파일을 읽거나 테스트만 돌리고 "됐다"고 하지 않는다.
2. 한 번에 돌리려면: `python3 <툴킷>/skills/agentic-repo-standard/scripts/repo_standard.py run --project . --out .verify`
   (툴킷 예: `work/ai-dev-toolkit/skills/agentic-repo-standard/scripts/repo_standard.py`)
3. **건너뜀(skip)은 통과가 아니다.** 서버가 안 떴거나 확인을 못 했으면 FAIL 로 보고한다. 못 잰 목표는 `unmeasured_budgets` 에 남고 통과로 세지 않는다.
4. `budgets` 의 숫자 목표를 넘으면 FAIL 이다 — `ready_ms` 는 정적 서버 실행 → `http://127.0.0.1:8097/index.html` 200 준비까지 잰 ms. `ci_p90_minutes` 처럼 직접 재지 못하는 목표는 «못 쟀다(N/A)» 고 적는다.
5. 실패하면 고치고 `checks` 를 다시 돌린다. 결과는 `verify-report.json` · `verify-report.md` 에 남는다.
6. `git push` 뒤에는 GitHub Actions `ci` 와 `pages-build-deployment` 가 `success` 인지 확인한다(`gh run list -R changgi/changgi-portfolio`).

## 이 저장소의 레시피가 하는 일

| 단계 | 명령 | 무엇을 확인하나 |
|---|---|---|
| build | `python3 scripts/verify_doc_sync.py --gate` | 문서–코드 수치 동기화 — 사실 15개 × 스캔 77면, 지난 값이 현재 주장으로 남으면 FAIL |
| build | `python3 scripts/gate_selftest.py` | 결함 주입 자기시험 — 수치 동기화 게이트가 실제로 멈추는지 4/4 |
| build | `python3 scripts/test_gates_negative.py` | 게이트 음성 자기시험 — 블로그 문체 · 수치 동기화 · 글 관문에 결함을 넣은 표본이 빨간불이 되는지 (감사기 · humanizer 가 없는 환경의 항목은 건너뜀으로 남음) |
| build | `python3 tools/activity-report/build.py --check` | 활동 보고 타임라인 — `data.json` ↔ `report.html` ↔ 업무보고 PDF(날짜 52 · 항목 156)가 어긋나지 않나 |
| build | `python3 tools/ui-craft-harness/tests/verify_ui_craft.py --file index.html --strict` | 첫 화면 UI 크래프트 CORE 6/6 · EXT 9/9 · 100.0 A+ |
| build | `python3 scripts/blog_style.py --strict --quiet $(find blog/content -name '*.md')` | 기술블로그 문체(AI 티) 게이트 — 60편 error 0 |
| build | `python3 scripts/blog_brief.py --quiet` | 블로그 상단 3단 브리핑 게이트 — 60편 error 0 |
| launch | `python3 -m http.server 8097 --bind 127.0.0.1 --directory .` → `http://127.0.0.1:8097/index.html` | 정적 서버가 실제로 떠서 첫 화면이 200 응답하나 (`ready_ms` 측정) |
| check | `index-200` | 첫 화면 HTTP 200 |
| check | `pages-200` | 주요 페이지 15면 HTTP 200 (index · gallery · books · books-exhibition · public-ax · architecture · report · retro-2026 · nature-archive · hub · toolkit · services · zero-leak · blog · blog/en) |
| check | `ui-craft-strict-4` | index · gallery · books · books-exhibition `--strict` VERDICT PASS 4/4 |
| check | `catalog-238` | `hub/catalog.json` 항목 238점 |
| check | `no-external-cdn` | 주요 페이지에 외부 CDN(Google Fonts · jsDelivr · unpkg · cdnjs) 참조 0파일 |

## 이 환경에서 못 재는 것 (정직 표기)

- **`ci_p90_minutes`** — CI 실행 시간은 워크플로가 잰다. 레시피는 이 값을 못 잰 목표(`unmeasured_budgets`)로 남긴다. 기준선(2026-12-25): `ci` 약 30초 · `pages-build-deployment` 약 65초.
- **글 관문 `scripts/copy_gate.py --check`** — `ai-dev-toolkit` 의 humanizer 스크립트가 있어야 돈다(`HUMANIZER=<경로> python3 scripts/copy_gate.py --check`). 없으면 레시피에 넣지 않고 이 문서에 수동 명령으로 남긴다 — 14장 실패 0이 기준이다.
- **기술블로그 시각 · 조판 게이트**(`check_blog_visual.py` · `check_blog_typeset.py`) — Playwright Chromium 이 필요한 브라우저 검사라 이 실행기에는 넣지 않는다.
- **배포본 왕복** — `https://changgi.archives.ai.kr/` 200 은 네트워크가 있어야 한다. push 뒤 Pages 배포 완료 후 `curl -sI` 로 확인한다.
- **GitHub Actions 전체** — push 뒤 `gh run list` · `gh run watch` 로 확인한다.

## 수치 목표

`budgets` 는 레시피를 고칠 때만 바꾼다. 바꾸면 이유를 한 줄 적는다.
- `ready_ms` 3000 — 정적 서버(`http.server`) 기동 → `index.html` 200 까지. 로컬 실측 1,000ms 안쪽, GitHub Pages 가 아니라 루프백이라 3초면 충분하다.
- `ci_p90_minutes` 3 — 최근 `ci` 실행이 30초 안팎이므로 3분이면 충분하다. 이 값은 `run` 이 재지 못한다(N/A).
