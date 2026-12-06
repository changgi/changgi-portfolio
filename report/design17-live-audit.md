# 🎨 AI 디자인 17선 자동 감사 리포트

- 실행 시각: **2026-12-06 15:58:00 KST**
- 감사 도구: `design_17_audit.py` v1.0.0 · Playwright Chromium 159.0.8154.6
- 뷰포트: 1920×1080 (데스크톱) · 390×844 (모바일, Mobbin)
- 대상 1곳 · 기준: references/design-17-sites.md

## 종합 요약

| # | 대상 | 점수 | 등급 | 넘침 1920/390 | 오류 | 타이포 | 푸터 | 모션 | 터치 | 대비 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [changgi.archives.ai.kr](https://changgi.archives.ai.kr/) | **100.0**/100 | A+ | 0 / 0 | 0 | 15.0/15 | 15.0/15 | 15.0/15 | 10.0/10 | 10.0/10 |

> 기준 100점 · A+ ≥97 · A ≥90 · B ≥80 · C ≥70 · D ≥60 · F <60

## 1. changgi.archives.ai.kr

`https://changgi.archives.ai.kr/` · HTTP 200 · 문서 제목: “송창기 — 기록관리 × AI · 22개의 라이브 전시”

### 종합 **100.0 / 100 — A+**

| 기준 | 레퍼런스 | 점수 | 판정 | 실측 |
|---|---|---|---|---|
| ① 가로 넘침 0 | Mobbin / BeUI | **20**/20 | ✅ pass | 넘침 0px (390) · 넘침 0px (1920) |
| ② 콘솔·페이지 오류 0 | 안정성 | **15.0**/15 | ✅ pass | 오류 0건 (1920 0 · 390 0) |
| ③ 타이포 위계 | Font in Logo / Recent Design | **15.0**/15 | ✅ pass | H1/본문 4.0:1 · H1 1개 |
| ④ 푸터 구조 | Footer Design | **15.0**/15 | ✅ pass | 푸터 있음 · 링크 6개 |
| ⑤ 60fps·reduced-motion | 60FPS / Motion in Design | **15.0**/15 | ✅ pass | reduced-motion 대응 · 레이아웃 트랜지션 0개 |
| ⑥ 터치 타겟 | BeUI / Mobbin | **10.0**/10 | ✅ pass | 44px 충족률 100.0% (201개) |
| ⑦ 명도 대비 | WCAG AA | **10.0**/10 | ✅ pass | 통과율 100.0% (659/659) |

#### 기준별 근거

**① 가로 넘침 0 — 20/20**
- 1920px — 스크롤 폭 1920px / 뷰포트 1920px · 넘침 0px
- 390px — 스크롤 폭 390px / 뷰포트 390px · 넘침 0px

**② 콘솔·페이지 오류 0 — 15.0/15**
- 콘솔 오류 0 · 페이지 예외 0

**③ 타이포 위계 — 15.0/15**
- 본문 15px · H1 60px → 비율 **4.0:1** (기준 1.6:1)
- H1 1개 · H2 10개 · H3 49개
- 크기: H1 60.0px / H2 50.0px / H3 13.0px
- H1 문구: “기록을 아는 사람이AI를 만듭니다. The person who knows the recordsbuilds the AI.”
- 폰트 계열 3종 사용: Noto Sans KR, JetBrains Mono, Noto Serif KR

**④ 푸터 구조 — 15.0/15**
- 푸터 발견 (`footer`, 높이 269px)
- 링크 6개 · 저작권 표기 있음 · 출처/버전/약관 있음
- 문구: “송 송창기 국가기록원 기록관리교육센터 · 인공지능 담당 warpies@gmail.com GitHub @changgi2021 Threads Blog 이력서 PDF 출처 · 갱신 각 저장소의 시험·측정 결과, 국가기록원 공개 자료 버전 v2026.12.06 · 최종 갱신 2026-12-06”

**⑤ 60fps·reduced-motion — 15.0/15**
- `prefers-reduced-motion` CSS 있음 · 기능 반응 확인 (애니메이션 93개 → 0개)
- 레이아웃 속성 트랜지션 0개 (width·height·top·left 등 → GPU 비친화)
- 0.3초 초과 트랜지션 0개 · 정의된 @keyframes 2개

**⑥ 터치 타겟 — 10.0/10**
- 390px 상호작용 요소 201개 중 44px 미만 0개 (작은 타겟 0개 · 24~43px 0개) → 충족률 100.0%

**⑦ 명도 대비 — 10.0/10**
- 검사 659개 · 통과 659개 (100.0%) · 미달 0개 · 판정불가(배경 이미지) 0개

#### 개선 액션 (우선순위)

- **[P2] 배경 깊이감 2~3레이어 (Backgrounds Supply)** — 종이/한지 그라디언트 1겹 + 미세 노이즈(SVG turbulence, opacity .04) + 카드 그림자 1단계로 깊이를 만든다.

#### 17선 준수표

| # | 레퍼런스 | 원칙 | 자동 감사 | 결과 |
|---|---|---|---|---|
| 1 | Modulify | 모듈형 섹션 구성 | 보조: section 수·구획 스캔 | 섹션 12개 — 수동 확인 |
| 2 | Landdding | 히어로 H1 + 가치제안 + CTA 계층 | 자동: 확장 신호(히어로) | ✅ H1+CTA |
| 3 | Modulify Templates | 검증된 그리드·여백 리듬 | 수동 체크리스트 | 수동 (그리드·여백) |
| 4 | Motion in Design | 스크롤·전환 절제된 모션 | 자동: ⑤ 모션 | 15.0/15 |
| 5 | Iconly | 일관된 선 굵기·곡률 아이콘 | 보조: SVG stroke-width | SVG 없음/무관 |
| 6 | Font in Logo | 브랜드 타이포 페어링 | 자동: ③ + 폰트 계열 수 | 3종 |
| 7 | On Design | 디테일·시선 유도 | 수동 체크리스트 | 수동 |
| 8 | Recent Design | 수상작 밀도·여백·타이포 위계 | 자동: ③ 타이포 | 15.0/15 |
| 9 | 60FPS | 60fps 상태 전환·마이크로 인터랙션 | 자동: ⑤ 모션 | 15.0/15 |
| 10 | Footer Design | 링크·출처·버전·저작권 푸터 | 자동: ④ 푸터 | 15.0/15 |
| 11 | Backgrounds Supply | 그라디언트·노이즈·깊이감 배경 | 보조: 배경 레이어 수 | 레이어 0 |
| 12 | Posts Design | SNS 카드뉴스 타이포·여백 | 수동 체크리스트 | 수동 |
| 13 | BeUI | 살아 있는 UI 컴포넌트·탭·칩·모달 | 자동: ⑥ 터치 타겟 | 10.0/10 |
| 14 | Wonderlist | 디자인 시스템·컴포넌트 토큰 | 보조: CSS 변수 수 | 토큰 18개 |
| 15 | Mobbin | 390px 흐름·터치 타겟·내비게이션 | 자동: ① 넘침 + ⑥ 터치 | 넘침 0 · 터치 10.0/10 |
| 16 | Logo to Use | 심볼·배지·브랜드 마크 완성도 | 수동 체크리스트 | 수동 |
| 17 | Paper Animation AI | 한지·종이 질감·레이어 모션 | 보조: 종이 질감 신호 + 수동 | 종이 신호 감지 |

#### 확장 신호 (17선 중 자동 판정 보조 항목)

- 히어로 H1 첫 화면 노출: ✅ · 첫 화면 CTA 1개 (22개 전시장 보기)
- 배경 레이어: 본문 배경 이미지 없음 · 레이어 섹션 0개 · 그림자 카드 3개
- 아이콘: SVG 57개 · stroke-width 종류 0종
- 디자인 토큰: CSS 사용자 변수 18개 · 섹션 12개

#### 스크린샷

- `/workspace/work-pf20261206/.shots/d17live/shots/changgi.archives.ai.kr-1920x1080.png`
- `/workspace/work-pf20261206/.shots/d17live/shots/changgi.archives.ai.kr-390x844.png`

---

## 부록 — 재현 방법

```bash
python scripts/design_17_audit.py "https://changgi.archives.ai.kr/" \
  --out-dir reports/design-17 --shots
```

- JSON: `/workspace/work-pf20261206/.shots/d17live/20261206-155752-audit.json`
- Markdown: `/workspace/work-pf20261206/.shots/d17live/20261206-155752-audit.md`
