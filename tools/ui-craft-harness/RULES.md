# ui-craft-harness v1.1 → v1.2 흡수 기록 (2026-12-06 KST)

글로벌 IT 기업 7곳의 공개 에이전트 스킬 저장소를 **2026-12-06 23:0x KST 기준 HEAD**로 다시 클론해(`git clone --depth 1`) 확인하고,
우리 `ui-craft-harness`에 실제로 채점 가능한 규칙만 추렸다. 클론 위치: `work/repos-1206/`.

| 저장소 | HEAD 커밋 | 최신 커밋 시각 (UTC) | 이번에 확인한 것 | v1.2 반영 |
|---|---|---|---|---|
| `vercel-labs/agent-skills` | `5a37a6329fbad3666c3207392a6a7c0110e92efb` | 2026-11-20 11:19 | `web-design-guidelines` 1.1.0 (rules 191줄, 스냅샷 SHA 고정), `react-best-practices` 1.0.0 (70규칙/8범주), `vercel-optimize` 1.2.0, `writing-guidelines`, `react-view-transitions` | E1~E8 원문, E9(`rendering-script-defer-async`), 지적 형식 `file:line` |
| `cloudflare/skills` | `47dfc2ce969bf62acf8bc231198ade4bb02712e0` | 2026-12-02 14:39 | `web-perf` — Core Web Vitals 임계값 표(TTFB/FCP/LCP/INP/TBT/CLS/SI), 5단계 감사(추적→CWV→네트워크→a11y→코드), "0ms 영향은 권고하지 않는다" | CLS/LCP/INP 임계값 기준, `RenderBlocking`·`CLSCulprits` 인사이트 이름을 점검 절차에 채택 |
| `microsoft/skills` | `47eb3888eb42aef074fcb617931bf6e5934e45d9` | 2026-11-20 09:31 | 215개 SKILL, 그중 UI 관련 `frontend-design-review` (품질 3기둥: Frictionless / Quality is Craft / Trustworthy, WCAG 등급 C→B, "missing focus indicators" 레드플래그) | E5(포커스 표시) 근거, 리뷰 체크리스트 3기둥 |
| `openai/plugins` | `981b02c0c44058b595f3b4180002c3ae3c806d40` | 2026-11-18 11:14 | `product-design` 스킬군 — `audit`(스크린샷 증거 우선, 캡처 검수 후 근거 사용), `design-qa`(P0/P1/P2 0이 될 때까지 반복, 같은 뷰포트·상태로 비교), `build-web-apps`(frontend-testing-debugging) | "증거 없이 통과 선언 금지"·"캡처를 눈으로 확인"·"같은 뷰포트 비교" 운용 규칙 |
| `awslabs/cli-agent-orchestrator` | `d4ed5cb00d5993d03e7f9d0c9cb9da691078c0b9` | 2026-12-03 23:07 | 19개 스킬(`cao-*`: 라우팅·세션·워커 프로토콜·플러그인 감사), `design-tokens/tokens.json`, 자체 `web/` 사이트, `test/test_skill_packaging_parity.py` | 하네스 패키징 규율: 스킬 폴더 + 테스트 동반, 배포 패키지와 저장소 사본의 패리티 유지 |
| `huggingface/skills` | `b76dfd959d2b2efdd4ccd385df702a962b659cf2` | 2026-12-02 11:39 | `skills.sh.json`, `gemini-extension.json`, gradio/spaces 스킬군 | 스킬 메타데이터(진입 JSON)에 버전·출처를 고정하는 방식 |
| `NVIDIA/skills` | `4c28452d0f686e185de5d2fd0d445ab85308a380` | 2026-12-04 16:52 | `metadata.json`·`skills.sh.json`·`benchmarks.json`·`versions.json` 재생성 커밋, `catalog-exceptions.yml` | 스킬 카탈로그 메타데이터 버전 관리 |

## v1.2에서 실제로 바뀐 것

- `scripts/audit_ui_craft.py` — v1.0 → **v1.2.0**
  - `--file` 모드 추가(로컬 HTML + 상대 CSS까지 읽음 → 푸시 전 검사)
  - core 6항목은 **그대로**(기존 29쪽 수치와 비교 가능)
  - extended 9항목 신설(E1~E9) + `craft_score`(core 60 + ext 40) + 등급 A+~D
  - CSS 판독 보강: `@font-face` 블록별 `font-display` 검사, `outline:none` 고아 규칙 판정(테두리·그림자·배경 대체 인정), `transition: all` 정규식, Google Fonts `display=swap` 예외
- `tests/verify_ui_craft.py` — `--file`·`--strict`·`--min-score`·`--json`. core 실패만 exit 1(기본), `--strict`면 extended도 게이트
- `tests/verify_all.py` — 주소별 `(등급 · 점수 · ext n/9)` 표시, extended 미통과 항목 집계, `--strict`/`--min-score`
- `tests/test_rules.py` — **신규**. 네트워크 없이 good(100.0) / bad(9규칙 전부 검출) 양방향 자기검사 15항목

## v1.2.1 (2026-12-07) — E9 `nomodule` 판정 정정

- 규칙 출처는 v1.2와 동일(2026-12-06 HEAD). 새 저장소 조사 없이 **판정 오류만** 바로쳤다.
- vercel `react-best-practices` 의 `rendering-script-defer-async` 는 `defer`/`async` 를 말하지만, HTML 표준상 `nomodule` 스크립트는
  실행 자체가 없어 렌더 블로킹이 아니다. Next.js 15.1 폴리필(`noModule=""`)을 비블로킹으로 인정하고, 결과 JSON 에 `nomodule_scripts` 로 남긴다.
- 재실측: 읽기 전용 `archive-tools` 제외 전시장 **28/28 strict 100.0 A+** (2026-12-07).

## 하지 않은 것 (의도)

- React/Next 전용 규칙(async 워터폴·번들 분할·rerender 메모)은 **정적 HTML 포트폴리오에 채점 대상이 아니다.** 문서의 체크리스트로만 남겼다.
- `vercel-optimize`는 Vercel CLI·Observability Plus 전제라 이 저장소에는 이식하지 않았다(측정 우선 원칙만 채택).
- 외부 사이트 28곳은 소유하지 않았으므로 extended 미통과를 게이트로 삼지 않는다(core 29/29 유지).

## v1.4.0 (2026-12-10) — 스크롤리텔링 흡수 출처

| 규칙 | 출처 | 확인 방법 |
|---|---|---|
| S2·S3 스테이지 sticky 100svh | The Straits Times 「What Singapore loses to the light」 `svelte-scroller-background-container{position:sticky!important}` · 1905×945 | Chromium 1440×900에서 computed style + 스크롤 후 `getBoundingClientRect().top` |
| S4 단계 리듬 | `.scrolly-section{margin-bottom:max(50rem,100vh)}` · 카드 3/11/5장, 스크롤러 4,003/13,430/6,394px | 단계 높이 / viewport |
| S5·S6 단계→레이어 | 기사 11단계 안무(2012→2016→2025 → 지도 → 마리나 영상 레이어 → 주석) | 스크롤 위치별 `is-on` 레이어 집합 |
| S7 카드 432px·스크림 .64 | `--scrolly-card-max-width:25rem` · `rgba(0,0,0,0.64)` · 본문 27.52px | computed style + WCAG 대비(흰 바탕 합성) |
| S8·S9 390px | 실측: scrollWidth 390 = clientWidth 390, 카드 전폭·본문 24px | mobile context(390×844, DPR2) |
| S10 reduced-motion | **기사에 없음**(우리 추가) — WCAG 2.3.3 애니메이션 상호작용 | `reduced_motion="reduce"` context에서 transitionDuration |
| S11·S12 라벨·출처 | 기사 주석 4개 전부 라벨(`Street lamp`/`Bench lights`/…) + Methodology 문단 | DOM 검사 |
| S13 opacity/transform | `60fps.design`(v1.2 C3) 유지 | `transitionProperty` |

design-17 확장: **D18** 스테이지 고정 · **D19** 단계 리듬 · **D20** 한 단계 한 변화 · **D21** 주석 라벨·출처 · **D22** reduced-motion.
