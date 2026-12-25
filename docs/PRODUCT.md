# changgi-portfolio — 제품 원칙 (PRODUCT.md)

> 사람과 AI 가 **무엇을 왜 만드는지** 같은 기준으로 판단하게 하는 문서. 바꾸기 전에 읽는다.
> 최종 갱신: 2026-12-26

## 문제 (Problem)

강의 · 자문 · 개발 의뢰를 받는 송창기(국가기록원 공업연구사)의 이력 · 작품 · 자격 · 저서가 저장소 · 책 · 수료증으로 넓게 흩어져 있어, 방문자가 "이 사람이 무엇을 했고 무엇을 의뢰할 수 있는가"를 한 화면에서 판단하기 어렵다.
같은 수치(전시장 238점 · 자격·수료 3,584건 · 저서 15종 24권 2,446쪽)를 README · 화면 · 발표 자료가 반복해 인용하므로, 한 곳에서 숫자가 오르면 다른 곳은 조용히 옛말이 되어 신뢰가 깎인다.

## 사용자 (Users)

1. **의뢰 담당자** — 공공기관 · 기업에서 강의 · 자문 · 개발을 검토하는 사람. 한 페이지에서 전문 분야 · 실적 · 의뢰 분야를 보고, 요약서(`.doc`) · 원클릭 패키지(`.zip`) · 협업 브리핑을 브라우저에서 바로 내려받는다.
2. **채용 · 협업 검토자** — 리크루터 · 연구자. 국 · 영 이력서와 경력기술서(PDF · `.doc`), 증빙 · 자격의 공개 검증 링크를 확인한다.
3. **AI 에이전트(Claude Code 등)** — `AGENTS.md` 와 이 문서 · `DESIGN.md` · `docs/SECURITY.md` · `.claude/skills/verify/SKILL.md` 를 먼저 읽고, 변경 전에 기준을 확인하며, 끝내기 전에 `verify.recipe.json` 대로 **실제로 실행**해 확인한다.

## 하지 않는 것 (Non-goals)

- **서버 · 백엔드 없음** — `main` 브랜치 루트를 그대로 GitHub Pages 로 올리는 정적 사이트다. 로그인 · 회원가입 · 결제 · 데이터베이스 · 폼 제출 서버는 두지 않는다.
- **방문자 데이터 수집 없음** — 분석 스크립트 · 쿠키 · 추적 픽셀을 넣지 않는다. 회고 · 질문 보드 · 테마 · 언어 설정은 브라우저 `localStorage` 에만 저장하고 외부로 보내지 않는다(외부 전송 0B).
- **외부 CDN 없음** — 글꼴(Noto Sans KR · Noto Serif KR · JetBrains Mono 서브셋 3파일 589KB) · 스크립트 · 스타일 · 영상 · 이미지를 모두 저장소 안에서만 제공한다.
- **다른 저장소의 코드를 넣지 않는다** — 이 저장소에는 사이트 · 생성기 · 게이트 스크립트(`scripts/`, `tools/`)만 둔다. 238점 전시장의 개별 서비스는 각자 저장소에서 배포하고 카탈로그 링크로만 잇는다.
- **확인하지 않은 수치를 적지 않는다** — 못 잰 값은 N/A 로 남기고, 지난 값은 날짜 · 커밋과 함께 기록으로만 남긴다.

## 성공 지표 (Success metrics)

숫자로 잴 수 있는 것만 적는다. 실측 명령은 저장소 루트에서 실행한다.

| 지표 | 목표 | 재는 법 |
|---|---|---|
| 문서–코드 수치 동기화 | 어긋남 **0** (사실 15개 × 스캔 77면) | `python3 scripts/verify_doc_sync.py --gate` |
| 게이트 결함 주입 자기시험 | **4/4** 통과 | `python3 scripts/gate_selftest.py` |
| 게이트 음성 자기시험 | 실패 **0** (건너뜀은 통과로 세지 않음) | `python3 scripts/test_gates_negative.py` |
| 글 관문(문체 · AI 티) | 14장 실패 **0** | `python3 scripts/copy_gate.py --check` (humanizer 필요) |
| UI 크래프트 | CORE **6/6** · EXT **9/9** · **100.0 A+** | `python3 tools/ui-craft-harness/tests/verify_ui_craft.py --file index.html --strict` |
| 활동 보고 타임라인 정합 | 날짜 52 · 항목 156 · 어긋남 **0** | `python3 tools/activity-report/build.py --check` |
| 기술블로그 문체 · 브리핑 | error **0** (60편) | `python3 scripts/blog_style.py --strict …` · `python3 scripts/blog_brief.py --quiet` |
| 에이전틱 저장소 표준 | `lint` **100.0 / 100** · `run` **PASS** | `repo_standard.py lint` · `run` (`.claude/skills/verify/verify.recipe.json`) |
| 배포 | `https://changgi.archives.ai.kr/` HTTP **200** · CI `success` | GitHub Actions `ci` · `pages-build-deployment` |
| 외부 요청 | 외부 CDN · 분석 요청 **0건** | 첫 화면 네트워크 요청에 제3자 도메인 없음 |
