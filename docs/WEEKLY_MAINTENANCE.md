# 주간 유지보수 (WEEKLY_MAINTENANCE.md)

> 매주 한 번, 사람이 아니라 **에이전트가 돌려도 되는** 점검 목록. 결과는 숫자로 적는다(예: "159 → 158 MB").
> 규칙: 읽고 재는 것만 자동으로 한다. **커밋 · 푸시 · 배포 · 삭제는 사람의 승인 뒤에** 한다.
> 최종 갱신: 2026-12-26 (첫 기준선: 추적 파일 1,211개 · 작업 트리 159MB · `.git` 194MB · 최대 파일 `calendar-2027/assets/zip/2027-calendar-theme2-png.zip` 44.9MB)

## 체크리스트

- [ ] **죽은 코드(dead code)** — 아무 페이지도 부르지 않는 `assets/*.css` · `assets/*.js` · `tools/` 스크립트 목록과 줄 수(`index.html`·`gallery.html`·`books.html`·`books-exhibition.html`·`public-ax.html`·`architecture.html`·`report.html`·`retro-2026.html`·`nature-archive.html`·`hub/index.html`·`toolkit/index.html` 에서 참조 0인 파일)
- [ ] **안 쓰는 의존성** — `package.json` · `requirements.txt` 는 없다(외부 패키지 0). 대신 `tools/*/build.py` 가 부르는 외부 라이브러리(Pillow · ReportLab · Playwright 등)를 나열하고, 쓰지 않는 import 가 있나
- [ ] **불안정 테스트(flaky)** — `scripts/gate_selftest.py`(4케이스) · `scripts/test_gates_negative.py`(통과 10 · 건너뜀 5) · `tools/ui-craft-harness/tests/test_rules.py` 를 같은 조건에서 3번 돌려 결과가 바뀌는 케이스와 원인 한 줄
- [ ] **CI 시간** — GitHub Actions `ci` · `pages-build-deployment` 최근 실행의 소요 시간과 지난주 대비 증감(`gh run list -R changgi/changgi-portfolio --limit 10`) — 기준선 2026-12-25: `ci` 약 30초 · Pages 약 65초
- [ ] **번들 · 저장소 용량** — 작업 트리 MB 와 큰 파일 TOP 5(기준선: 달력 zip 44.9MB · 소개 영상 15.3MB · showcase 영상 2편 13.4MB · 메이킹 필름 4.3MB) · 1MB 넘는 HTML(`index.html` 1.8MB · `report.html` 0.6MB · `README.md` 0.4MB)의 증감
- [ ] **문서 최신화** — `python3 scripts/verify_doc_sync.py --gate` 어긋남 0 인지, README · `docs/PRODUCT.md` · `DESIGN.md` · `docs/SECURITY.md` · `docs/WEEKLY_MAINTENANCE.md` 의 숫자와 명령이 코드와 맞나
- [ ] **의존성 · 보안** — Actions 태그(`actions/checkout@v7` · `actions/setup-python@v7` · `gitleaks/gitleaks-action@v2`)의 최신 판, gitleaks 최근 실행 결과, 새 파일에 비밀 키 · 주민등록번호 · 휴대전화 번호가 섞였나(`repo_standard.py lint` RS-10)
- [ ] **남겨 둔 표시** — `TODO` · `FIXME` · 임시 주석 · 주석 처리한 코드의 개수와 지난주 대비 증감(새 파일 `docs/` · `.claude/` · `AGENTS.md` 는 0)
- [ ] **깨진 링크 · 라이브 상태** — `hub/catalog.json` 238점의 주소와 `sitemap.xml` 의 URL 중 HTTP 200 이 아닌 것(외부 사이트 사정으로 바뀌면 카탈로그 `status` 를 갱신)
- [ ] **게이트 재측정** — `repo_standard.py lint` 100.0 / 100 인지, `python3 <툴킷>/skills/agentic-repo-standard/scripts/repo_standard.py run --project . --out .verify` 가 PASS 인지(건너뜀 · 못 잰 예산은 통과로 세지 않음)
- [ ] **문체 · UI 재측정** — `scripts/copy_gate.py --check` 14장 실패 0(humanizer 있는 환경) · `tools/ui-craft-harness/tests/verify_ui_craft.py --file index.html --strict` CORE 6/6 · EXT 9/9 · 100.0 A+

## 보고 형식

| 항목 | 지난주 | 이번 주 | 조치(했나 / 사람이 정할 것) |
|---|---|---|---|
| 예: 번들 MB | 95 | 88 | 정리함 |
