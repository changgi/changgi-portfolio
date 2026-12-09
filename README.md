# 송창기 — 공식 포트폴리오 · 이력서

국가기록원 공업연구사 **송창기**의 공식 이력서·포트폴리오 웹사이트입니다.
강의 · 자문 · 개발 의뢰를 받기 위한 한 페이지 사이트이며, GitHub Pages로 배포됩니다.

- **사이트**: https://changgi.archives.ai.kr/
- **저장소**: https://github.com/changgi/changgi-portfolio
- **문의**: warpies@gmail.com
- **채널**: [GitHub](https://github.com/changgi) · [Instagram @changgisong](https://www.instagram.com/changgisong/) · [Threads @changgisong](https://www.threads.net/@changgisong)

## 구성

```
index.html                 한 페이지 전시회 도록 — 히어로(광고 카피 H1 · 스피커 카드: 올리브 배지·해시태그 필·흑백 프로필 · 실시간 라이브 화면 3점 · 44초 소개 영상 모달) · 실시간 148점 갤러리(핵심 12 + Claude 웹세션 16 + 12.08 미전시 14 + 족보 트리 뷰어 1 + 미분양 분석 스튜디오 1 + 처리방침 대조표 1 + 설문 다지표 스튜디오 1 + 기록물·지식 AI 워크스페이스 1 + 기록물 사무 도구함 1 + 소장현황 대장 진단 1 + Databrief 1 + Reading Card 1 + 모로코 법령 비교 1 + 판독 데스크 1 + 소장처 권리 안내소 1 + Provenance for Jira 1 + 기록지기 1 + CiteReady 1 + Fieldwalk 1 + Proofmark 1 + Rundown 1 + Vaultcheck 1 + Chartcheck 1 + Auditrail 1 + Rightmark 1 + Fixity 1 + Captioncheck 1 + Packcheck 1 + Carryover 1 + TopBox 1 + NoticeWatch 1 + Hygro 1 + Spellbook 1 + Recode 1 + Formatcheck 1 + Metafit 1 + Shelfplan 1 + Colophon 1 + Licensecheck 1 + Termcheck 1 + Exifguard 1 + Quorum 1 + Headroom 1 + Sightline 1 + Casefile 1 + Consentcheck 1 + Custody 1 + Findaid 1 + Approvalcheck 1 + Rota 1 + Recert 1 + Gazette 1 + Onloan 1 + Sealbook 1 + Breachline 1 + Minutebook 1 + Sunlight 1 + Revline 1 + Policyline 1 + Pialine 1 + Accesscheck 1 + Mailstamp 1 + Disposalline 1 + Webline 1 + Impactline 1 + Genmark 1 + Groundcheck 1 + Classmark 1 + Entrustcheck 1 + Oralline 1 + Evalbook 1 + Revoke 1 + Followup 1 + Tally 1 + Replay 1, G1~G5 제품군 배지·제품군/분야 필터·키워드 검색·라이브 상태 확인·실제 화면 썸네일) · 이번 주 신작 24장(A~X: 12.06 아홉 · 12.07 오전·낮 아홉 · 12.07 오후 여섯) · 「2026 회고 티켓 롤」 밴드 · 메이킹 필름 · 의뢰 분야 4 + 맞춤 커리큘럼 제안기 · 경력 소개 판(올리브 배지·흑백 프로필·전문가 3줄 소개)·연도별 성과·상훈·직무경력·학력·논문 · 저서 5종 한·영 10권(서가형 카드, 표지 480×768 WebP) · 저서 특별전 연결 · 공개 저장소 37 · 자료(A4 PDF·요약서 .doc) · AI 자격·수료 06(수료·배지 18건 — OpenAI AI Foundations·Claude AI Fluency 4D·Google Skills 8배지·AWS 수료증 8장, 실제 수료증 화면·이수 내용·역량·공개 검증 링크) · 증빙 18 · 의뢰 폼 + 협업 브리핑(.doc) + 6채널
books.html                 저서 5종·10권 미리보기 — 왼쪽 고정 전체 차례(부·장·부록·쪽수, 조판 PDF 책갈피에서 뽑음) · 책별 표지 2종·소개·지표·본문 차례 · 국·영 각 1장 전문(①1장 ②1장 ③2장 ④4장 ⑤1장) · KO/EN 전환
books-exhibition.html      「송창기 저서 특별전 · 갤러리 아카이브」 — 남보라 게이트 표지 · 저자 선언 패널 · 서가 월(5종 10권 표지)+3D 북타워 · 책별 진열(미리보기·부크크·KDP 상태) · 「서랍 속 애장품」 진열장 4점 · PART 1~4 큐레이션 · 독자 질문 보드(localStorage) · KO/EN 전환
assets/exhibition.css      특별전 전용 스타일 — 전시 아이덴티티 남보라+주황 · 게이트 그라디언트·격자 · 목재 서가 · 3D 북타워(preserve-3d) · 유리 진열장 · PART 판 · 질문 폼
assets/exhibition.js       특별전 언어 전환(?lang=en·song-lang) · 독자 질문 보드(브라우저 저장소에만 저장·삭제·최근 40건)
assets/books.css           미리보기 전용 스타일 — 전시장 토큰 재사용 · 읽기 세리프 17px/1.85(36em) · 표 가로 스크롤 · 실측/확인/가정 상자 · prefers-reduced-motion
assets/books.js            언어 전환(?lang=en·song-lang) · 목차 아코디언(한 번에 한 권) · 넓은 화면에서 첫 권 차례 펼침
public-ax.html             공공AX 언컨퍼런스 UC137 발제 허브 — 다크 네이비 섹션 표지 01~04 + 화이트 본문 슬라이드 6장 · 발표 모드(← →) · 토론 카드 · 현장 메모 · 0바이트 QR · A4 1쪽 핸드아웃 PDF(KO/EN) 내려받기
retro-2026.html            2026 회고 티켓 롤 — 12개월 홀로그램 티켓(끌어서 찢기·← →·01~12 바) · 월별 마일스톤 3~4건 · 실제 화면 갤러리 · localStorage 회고 2칸 · KO/EN 전환 · .md 내보내기 · .json 백업·복원
assets/retro.css            티켓 롤 전용 스타일 — 홀로그램 포일(각도 그라디언트+금속 줄무늬) · 펀치 홀 · prefers-reduced-motion · KO/EN 표시 전환
assets/retro.js             끌어서 찢기(포인터·터치) · 달 이동(키보드·해시 #m07) · 회고 자동 저장(localStorage, 외부 전송 0B) · .md 내보내기 · .json 백업/불러오기(스키마 검증·확인 후 교체) · 한·영 전환(?lang=en·song-lang)
tools/retro-2026/build.py   retro-2026.html 생성기 — 한·영 두 벌 문장 · 월별 기록은 커밋·저장소 메타데이터·공개 행사 안내에서만 채운다(빈 달은 비움)
assets/fonts/fonts.css     글꼴 선언 — Noto Sans KR · Noto Serif KR · JetBrains Mono 세 가족을 저장소 안에서만 씁니다(외부 CDN 요청 0)
assets/fonts/*.woff2       세 가족 가변(wght) 폰트 3파일 552KB — 6면이 실제로 쓰는 1,169자(한글 825자)만 담았습니다
tools/fonts/build_fonts.py 폰트 다시 만들기(글자 모으기 → 서브셋 → woff2) · tools/fonts/check_glyphs.py 빠진 글자 검사
assets/exhibit.css         전시회 도록 스타일 — 다크 전시장 / 한지 라이트 · KO/EN 표시 전환 · 60점 카드 그리드 · G 배지·제품군 필터
assets/app.js              테마 · KO/EN 전환 · 맞춤 커리큘럼 제안기 · 의뢰 초안 생성/복사 · 영상 재생(메이킹 필름·44초 소개 모달: ESC·배경 클릭·포커스 트랩·스크롤 잠금) · 스크롤 등장 · 카탈로그 서비스 분야 칩·키워드 필터(기술 유형과 함께 걸러지고 현재 언어의 글자에서 찾음) · 카탈로그 라이브 상태 확인(방문자 브라우저가 카탈로그 44개 주소에 직접 요청해 HTTP 코드·Last-Modified 배포 시각 확인, GitHub API·서버 미사용) · 제품군(G1~G5) 칩 필터 · 웹세션 아카이브 10선 분야 칩 필터 · 증빙·자격 확대 보기(그리드마다 독립 인스턴스 — 한 창이 열려 있을 때 다른 창이 함께 움직이지 않음)
assets/portfolio-summary.js 「📄 포트폴리오·성과 요약서(.doc)」 생성 — 핵심 12대 + 웹세션 16선(공개 28개)·신간 4종·공모전/KoFIU/공공AX 지표·12.05 밤 기능 4종·12.06 오전 문서·캘린더 4종·오후 3종·저녁 6점·밤 5건(두 서비스의 A4 1장 브리핑 포함)을 A4 Word 호환 HTML(UTF-8 BOM)로 브라우저에서 생성, 화면 언어 KO/EN 대응, 외부 전송 0건
assets/portfolio-package.js 「📦 원클릭 패키지(.zip)」 생성 — 요약서(.doc, UTF-8 BOM)·28개 서비스 카탈로그(CSV, UTF-8 BOM)·연락처(vCard 3.0)·A4 1쪽 이력서(PDF, 같은 출처에서 읽어 담음)·A4 1장 브리핑 안내(고문서·마켓의 받는 곳·파일명·실측·커밋)·안내문을 브라우저 안에서 무압축(store) ZIP으로 묶음(UTF-8 파일명 플래그 0x0800, 외부 전송 0B), 화면 언어에 따라 파일명·안내문 KO/EN 대응
assets/collab-brief.js     「송창기 AI·기록관리 협업 제안 브리핑(.doc)」 생성 — 협업 유형 4종(공공기관·기업·출판·미디어·연구자) × 기관명 × 관심 서비스 12종을 골라 A4 2~3쪽 Word 호환 HTML(UTF-8 BOM)로 생성(프로필·관련 라이브 서비스·실측 성과·12.06 새벽 3건·오전 4건·절차/기간·문의·한계), 화면 언어 KO/EN 대응, 외부 전송 0건
assets/public-ax.css       발제 허브 전용 스타일 (같은 팔레트 · 네이비 표지/화이트 슬라이드 덱 · 발표 모드 · 인쇄)
assets/public-ax.js        발표 모드 · 섹션 이동 · 쟁점 카드 · 현장 메모 · 순수 JS QR · 핸드아웃 PDF 언어 선택
assets/media/making_film_web.mp4   51.6초 메이킹 필름 웹 압축본 (1280×720 H.264 · 4.4MB)
assets/media/song-changgi-intro-2026.mp4   44초 소개 영상 (1280×720 H.264·AAC · 44.0s · 15.7MB · faststart · GitHub Pages Range 206)
assets/송창기_이력서_20261210.pdf   이력서·포트폴리오 A4 1쪽 (내려받기) — 흑백 프로필·직무경력 8자리·상훈 2건·저서 5종 10권·연도별 성과 2020–2025
assets/송창기_포트폴리오_20261204.pdf  2026-12-04에 나눈 옛 주소 — 옛 링크가 끊기지 않도록 같은 최신판을 둡니다
assets/docs/song-changgi-resume-20261210-en.pdf        같은 이력서 영문판 (A4 1쪽)
assets/docs/송창기_경력기술서_20261210.pdf             경력기술서 A4 4쪽 — 인적사항(흑백 프로필)·요약·8자리·상훈·숫자·역량 / 전체 경력 2003~·학력·논문·강연·언론 / 저서 특별전·연도별 성과·지금 만드는 것
assets/docs/song-changgi-career-record-20261210-en.pdf 같은 경력기술서 영문판 (A4 4쪽)
assets/docs/송창기_경력기술서_20261210.doc             경력기술서 .doc (Word HTML · UTF-8 BOM · 글자 편집용, 프로필 사진은 PDF 판에)
assets/docs/song-changgi-career-record-20261210-en.doc 영문 .doc
assets/docs/build-resume.py                            위 여섯 파일을 만드는 빌더 — 만든 뒤 여백·겹침을 스스로 잰다
assets/docs/public-ax-handout-20261218.pdf      UC137 현장 배포용 A4 1쪽 핸드아웃 국문판 (인쇄 여백 반영 · QR 4종 · 벡터 PDF)
assets/docs/public-ax-handout-20261218-en.pdf   같은 핸드아웃 영문판 — 화면 언어가 EN이면 이 파일이 열립니다
tools/ui-craft-harness/    UI 크래프트·안티슬롭 하네스 v1.2.1 — core 6 + extended 9 감사기(audit_ui_craft.py) · 단일/일괄/자기검증(verify_ui_craft.py·verify_all.py·test_rules.py) · 7개 저장소 흡수 기록(RULES.md) · 전시장 148개 주소 목록(urls.txt)
assets/img/                WebP 스크린샷(books/preview/ 에 미리보기 삽화 4점) · profile-bw.jpg(워드 .doc용 같은 흑백 프로필) · OG 카드 · 필름 포스터(poster.webp) · 소개 영상 포스터(intro-poster.webp, 44KB)
assets/img/profile-bw.webp  히어로 스피커 카드용 흑백 프로필 1080×1350 (따뜻한 모노톤·비네트) · assets/img/profile-bw-square.webp 1000×1000 (경력 소개 판·특별전 선언 서명)
hub/hub-nav.js             제품군 공통 내비게이션 — 5대 제품군 148점 목록을 파일 안에 품은 1파일(외부 요청 0) · 44px 터치·ESC/바깥 클릭·다크/라이트·reduced-motion · data-group(현재 군)·data-lang · html[data-lang] 변화 감지
hub/catalog.json           전시 148점 기계용 목록(schema v1.0) — id·제목(ko/en)·group(discovery/public/media/lab/hub)·suite(g1~g5)·kind·status·url·repo·summary·caps
hub/catalog.schema.json    catalog.json 스키마 v1.0 (같은 경로에서 $schema가 실제로 열립니다)
hub/index.html             제품군 지도 페이지(/hub/) — catalog.json 하나를 읽어 G1~G5 148점을 그리고, 군별 개수는 파일에서 셉니다 · KO/EN
hub/README.md              한 줄로 붙이는 법(data-group) · catalog.json 형식 · 검사 명령
robots.txt · sitemap.xml   크롤러용 2파일 — 사이트 6면(/·/hub/·books·books-exhibition·public-ax·retro-2026)
assets/img/shots/          148개 라이브 서비스 실제 화면 썸네일 WebP (960×604, 148장)
assets/img/credentials/    AI 자격·수료 7기관의 실제 수료증·배지 화면 WebP 14장(1600w + 800w) — OpenAI 검증 화면 · Claude 수료 배지 · Google Skills 자격 8배지 · AWS 수료증 두 장 · assets/img/submissions/codegeist-live-* 3장(Jira 라이브 검증)
assets/img/books/          저서 표지 WebP 10장 — 한·영 5종(95/122 · 68/77 · 38/40 · 33/37 · 36/36쪽) 표지 1600×2560을 480×768(1.6:1)로 줄인 것 · 내지 미리보기 6장 560px
CNAME                      changgi.archives.ai.kr
```

## 143~148번째 전시 — 열람 수수료·모델 카드·전시 조도·교육과정 설계·계약 이행·색인 전거 판정 6점 (2026-12-10 낮)

- **143 `feeview` — Feeview, 이 청구서 수수료가 맞나** (`https://changgi.github.io/feeview/`, MIT · G4 · 공공·법령)
  정보공개 청구서의 열람·복사 수수료를 시행규칙 제7조 별표 단가로 다시 계산해 기재액과 견줍니다. 여덟 항목(대상·방법 12 · 수량·규격 12 · 열람 시간 10 · 변환·부분공개 14 · 감면·증빙 14 · 매체·우송 10 · 100원 절사 10 · 기재 일치 18), 계산기 + 청구 대장 두 화면, 표본 **78.6 B**(12청구·지적 10 — 계산 14,700원 대 기재 14,600원) / 갖춘 대장 **100.0 A+**, 단위 시험 **30**.
- **144 `modelcard` — Modelcard, 이 AI 모델 문서만 보고 도입해도 되나** (`https://changgi.github.io/modelcard/`, MIT · G4 · AI·에이전트)
  모델·데이터 카드의 용도·금지 용도·학습데이터·권리·평가·성능·한계·실패·편향·버전·모니터링·문서를 여덟 신호(14/14/14/12/12/12/12/10)로 판정. 근거는 인공지능 기본법 제31~34조·시행령 제27조·EU AI Act 제13조·부속서 IV. 표본 **67.6 C**(10모델·지적 20) / 갖춘 대장 **100.0 A+**, 단위 시험 **21**.
- **145 `luxline` — Luxline, 이 전시품 3개월을 버티는가** (`https://changgi.github.io/luxline/`, MIT · G4 · 기록·고문서)
  전시 대장의 조도·적산조도·온습도·공기질·자외선 차단·진열장·측정 기록을 여덟 신호(8/14/16/14/14/8/12/14)로 판정. 공공기록물법 시행령 제60조·별표 6과 CIE 157:2004 네 무리 가운데 낮은 쪽을 쓰고, 조도×하루시간×전시일수를 1년으로 환산합니다. 표본 **61.1 C**(12전시품·지적 20 — 신문 창간호 연 한도의 9.7배) / 갖춘 표본 **100.0 A+**, 단위 시험 **44**.
- **146 `coursecheck` — Coursecheck, 이 연수 배운 사람이 남는가** (`https://changgi.github.io/coursecheck/`, MIT · G4 · 기록·고문서)
  과정마다 학습목표·시간·실습·활동·평가·수료기준·교재·강사·환류를 여덟 신호(10/18/14/12/16/10/10/10)로 판정하고, “이해한다”로 끝난 목표·실습 0시간·만족도뿐인 평가·숫자 없는 수료기준을 행 번호로 짚습니다. 표본 **61.2 C**(10과정·지적 25) / 갖춘 표본 **100.0 A+**, 단위 시험 **44**.
- **147 `contractcheck` — Contractcheck, 이 계약 검사 없이 돈이 나갔나** (`https://changgi.github.io/contractcheck/`, MIT · G4 · 공공·법령)
  계약 이행 대장의 근거·상대방·기간·변경·검사·지급·지체·하자를 여덟 신호(10/12/14/12/16/16/12/8)로 판정. 검사일 없는 완료 2건·검사 전 지급 1건·지체 3건이 섞인 표본 **70.1 C**(14계약·지적 30) / 갖춘 표본 **100.0 A+**, 단위 시험 **32**.
- **148 `authoritycheck` — Authoritycheck, 한 사람이 두 이름으로 검색된다** (`https://changgi.github.io/authoritycheck/`, MIT · G4 · 기록·고문서)
  색인·전거 대장의 통제어휘·이형·동명이인·기관 변천·참조·표기·색인 범위·갱신을 여덟 신호(14/14/14/10/12/12/12/12)로 판정. 띄어쓰기·가운뎃점·괄호를 걷어 이름을 견주고, 같은 이름·다른 기간은 동명이인으로, 3년 넘은 갱신을 짚습니다. 표본 **68.1 C**(13색인·지적 16) / 갖춘 표본 **100.0 A+**, 단위 시험 **32**.
- **개수 동기화** — 카드 148장(«백마흔여덟 점, 전부 지금 열려 있습니다») · `hub/catalog.json` **148건** · `hub/hub-nav.js` **148항목** · `assets/img/shots/` **148장** ·
  SUITE 148/13/15/13/**105**/2 · FIELD 148/**82**/**18**/8/1/**13**/7/19 · 히어로 «148점» · 허브 지도 제목·설명 · 요약서·이력서·경력기술서 문구까지.
- **이력서·경력기술서** — `assets/docs/build-resume.py`의 작품 수 지표를 142점 → 148점으로 올리고 판정 도구 목록을 121~148로 넓혀 KO/EN PDF·.doc를 다시 만들었습니다(자격 57건은 그대로).
- **검증** — 148/148 HTTP 200 · 6면 × KO/EN 12조합 design-17 100.0 A+ · ui-craft strict 100.0.

## 137~142번째 전시 — 처분·기증·가림·연혁·AI 이용·가명처리 판정 6점 (2026-12-10 새벽)

- **137 `hearing` — Hearing, 이 처분 말할 기회를 줬나** (`https://changgi.github.io/hearing/`, MIT · G4 · 공공·법령)
  행정처분 대장의 처분마다 여덟 신호(처분 식별 8 · 사전통지 16 · 의견청취 14 · 이유 제시 14 · 처분 방식 10 · 불복 안내 12 · 처분기준 10 · 집행·기록 16)로
  통지 없이 내린 처분, 기한을 주고도 그 전에 내린 처분, 이유가 빈 처분서를 행 번호로 짚습니다. 근거는 「행정절차법」 제20~24조·제26조, 「행정기본법」 제36조,
  「행정심판법」 제18조, 「행정소송법」 제20조입니다. 표본은 가상 기관 한빛시청 식품안전과의 대장 — 절차가 빠진 대장 **70.6 C(12건 · 지적 16건 — 높음 7)**, 갖춘 대장 **100.0 A+**.
  단위 시험 **31 passed**, 화면 실조작 **37/37**.
- **138 `deed` — Deed, 이 기증 소유권이 넘어왔나** (`https://changgi.github.io/deed/`, MIT · G4 · 기록·고문서)
  수집·기증 대장의 건마다 여덟 신호(수집 식별 10 · 권리 이전 18 · 저작권·이용 16 · 접근·제한 12 · 목록·기술 12 · 보존·상태 10 · 재이전·해지 10 · 사후 관리 12)로
  협약서 없이 받은 기록물과 소유권이 불명확한 기증을 행 번호로 짚습니다. 근거는 「공공기록물 관리에 관한 법률」 제46조, 「민간기록물 수집 및 관리 등에 관한 규정」 제16조와
  같은 규정 별지 제8호 서식(기증협약서) 제3·4조입니다. 표본은 가상 기관 한빛기록원의 대장 — 권리가 빠진 대장 **72.3 C(지적 18건 — 높음 6·보통 9·낮음 3)**, 갖춘 대장 **100.0 A+**.
  단위 시험 **29 passed**, 화면 실조작 **37/37**.
- **139 `veil` — Veil, 공개 전 무엇을 가릴 것인가** (`https://changgi.github.io/veil/`, MIT · G4 · 공공·법령)
  문서 한 장에서 개인정보 열네 유형(주민·외국인등록·여권·카드·계좌·운전면허·휴대전화·직접 지정·전자우편·주소·유선전화·차량·사업자등록·IP)을 찾아 유형마다 전부·부분·그대로를 골라
  가린 사본과 변경 대장을 만듭니다. 주민·외국인·사업자등록번호는 자체 검증식, 카드번호는 Luhn을 통과해야 세고, 이름·기관명은 정보공개법 제9조제1항제6호 라목 때문에 자동으로 가리지 않습니다.
  표본은 가상 기관 한빛구청 문서 26행·17건·13유형 — 기본 정책 **73.4 C(지적 7 — 보통 2·낮음 5)**, 최대 가림 **100.0 A+**, 최소 가림 **63.1 D**, 이미 가린 문서 **100.0 A+**.
  단위 시험 **28 passed**, 화면 실조작 **41/41**.
- **140 `chronicle` — Chronicle, 이 연혁 끊긴 해는 없는가** (`https://changgi.github.io/chronicle/`, MIT · G4 · 기록·고문서)
  기관 연혁 한 장을 줄마다 사건으로 읽어 여섯 축 100점(연혁 읽기 20 · 시간 순서 15 · 설치·폐지 정합 15 · 명칭 계보 15 · 근거 문구 15 · 시기 공백 20)으로 판정하고,
  명칭 띠 타임라인(SVG) · 연혁 대장 CSV · 기술문 네 문장을 만듭니다. 표본은 가상 기관 한빛문화체육관광부 17행·14사건·명칭 7개 — 10년 기준 **85.0 B(공백 1곳 11년, 지적 6)**,
  5년 기준 **71.8 C**, 정리된 표본 **100.0 A+**. 단위 시험 **23 passed**, 화면 실조작 **34/34**.
- **141 `aigate` — AIGate, 이 AI에 우리 자료를 넣어도 되나** (`https://changgi.github.io/aigate/`, MIT · G4 · AI·에이전트)
  외부 AI 서비스 이용 대장의 서비스마다 여덟 신호(식별·목적 10 · 입력 등급 18 · 약관·보관 16 · 국외 이전 14 · 계정·권한 10 · 승인·재검토 12 · 교육·서약 8 · 검수·기록 12)로
  먼저 멈춰야 할 서비스를 행 번호로 짚습니다. 개인정보를 넣지 않는 서비스에는 국외 이전과 교육을 묻지 않습니다. 근거는 「개인정보 보호법」 제15·17·18·19·23·24·26·28조의8과
  개인정보보호위원회 「생성형 AI 개발·활용을 위한 개인정보 처리 안내서」(2023. 12.)입니다. 표본은 가상 기관 한빛시청 12개 서비스 — 개인 계정으로 개인정보를 넣는 서비스가 섞인 대장
  **65.2 C(지적 13건 — 높음 5)**, 갖춘 대장 **100.0 A+**. 단위 시험 **36 passed**.
- **142 `pseudonym` — Pseudonym, 이 가명정보 사람으로 돌아가나** (`https://changgi.github.io/pseudonym/`, MIT · G4 · 기록·고문서)
  가명정보 처리 대장의 처리마다 여덟 신호(목적·근거 12 · 처리 기록 14 · 결합 경로 14 · 반출 승인 12 · 재식별 정보 배제 12 · 안전조치 14 · 재식별 방지 10 · 파기·기간 12)로
  먼저 멈춰야 할 처리를 행 번호로 짚습니다. 근거는 「개인정보 보호법」 제2·21·28조의2~5입니다. 표본은 가상 기관 한빛보건연구원 12건 — 승인 없이 결합·반출하고 파기가 늦은 대장
  **53.8 D(지적 15건 — 높음 7, 가장 낮은 행 62.0)**, 갖춘 대장 **100.0 A+**. 단위 시험 **35 passed**.
- **개수 동기화** — 카드 142장(«백마흔두 점, 전부 지금 열려 있습니다») · `hub/catalog.json` **142건** · `hub/hub-nav.js` **142항목** · `assets/img/shots/` **142장** ·
  SUITE 142/13/15/13/**99**/2 · FIELD 142/**79**/**16**/8/1/**12**/7/19 · 히어로 «142점» · 허브 지도 제목·설명 · 요약서·이력서·경력기술서 문구까지.
- **이력서·경력기술서** — `assets/docs/build-resume.py`의 작품 수 지표를 136점 → 142점으로 올리고(자격 57건은 그대로) KO/EN PDF·.doc를 다시 만들었습니다.
- **저서 상태** — 아마존 KDP 영문 2종(*The Zero-Leak AI Playbook* `A1LLJR1V05JW14` · *The Secret Diaries of Old Joseon* `A3NYNB5XRTU8XV`)이
  2026-12-09 23:12 KST Kindle 정식 공개(Live)되어, 저서 특별전·책 소개의 상태를 「심사 중」에서 「출간 완료」로 바꾸고 Kindle 스토어 링크를 걸었습니다.
- **검증** — 142/142 HTTP 200 · 6면 × KO/EN 12조합 design-17 100.0 A+ · ui-craft strict 100.0. 기록은 `deliverables/portfolio-142-20261210/VERIFY.md`.

## 133~136번째 전시 — 계정 회수·감사 지적·생산현황·AI 재현성 판정 4점 (2026-12-09 밤)

- **133 `revoke` — Revoke, 떠난 사람의 계정 아직 열려 있나** (`https://changgi.github.io/revoke/`, MIT · G4 · 기록·고문서)
  계정 대장의 사람마다 여덟 신호(계정 식별 8 · 회수 시한 16 · 계정 상태 18 · 권한 등급 14 · 공용 계정 10 · 2단계 인증 10 · 자료 이관 12 · 정기 검토 12)로
  퇴직·전출 뒤에 아직 열려 있는 계정과 늦은 회수를 행 번호로 짚습니다. 근거는 「개인정보 보호법」 제29조, 「개인정보의 안전성 확보조치 기준」 제5조·제16조입니다.
  표본은 가상 기관 한빛구청 정보화담당관의 대장 — 떠난 사람의 계정이 남은 대장 **69.6 C(지적 11건 — 높음 6, 가장 낮은 행 17.0, 90점 미만 4)**, 갖춘 대장 **100.0 A+**. 단위 시험 **34 passed**, 라이브 실조작 **23/23**.
- **134 `followup` — Followup, 지적은 실제로 고쳐졌나** (`https://changgi.github.io/followup/`, MIT · G4 · 공공·법령)
  감사 지적 대장의 지적마다 여덟 신호(지적 식별 8 · 처분 구분 10 · 기한 준수 18 · 담당 지정 10 · 조치 내용 18 · 증빙 16 · 재발 12 · 보고·공개 8)로
  기한을 넘긴 지적과 증빙 없는 완료를 행 번호로 짚습니다. 근거는 「공공감사에 관한 법률」 제23조②·③, 「중앙행정기관 및 지방자치단체 자체감사기준」 제25·28②·29·31조입니다.
  표본은 가상 기관 한빛구청 감사담당관의 대장 — 기한을 넘기고 증빙이 빠진 지적이 남은 대장 **71.5 C(지적 11건 — 높음 7, 가장 낮은 행 60.0, 90점 미만 9, 기한 경과 3)**, 갖춘 대장 **100.0 A+**. 단위 시험 **32 passed**, 라이브 실조작 **23/23**.
- **135 `tally` — Tally, 한 해의 기록 통보할 수 있는 대장인가** (`https://changgi.github.io/tally/`, MIT · G4 · 기록·고문서)
  생산현황 대장의 기록물철마다 여덟 신호(식별·담당 10 · 생산연도 14 · 유형·매체 12 · 등록 시한 16 · 건수·중복 12 · 보존기간 12 · 비밀·공개 12 · 정리·철 12)로
  전년도 밖의 철·등록 지연·건수 누락을 행 번호로 짚습니다. 근거는 「공공기록물 관리에 관한 법률」 제17·18·19조제7항, 같은 법 시행령 제24·33·42조, 시행규칙 제4조입니다.
  표본은 가상 기관 한빛구청의 대장 — 보완할 철이 남은 대장 **80.7 B(지적 14건 — 높음 6·보통 7·낮음 1, 15철 269건, 처리과 7곳)**, 그대로 통보할 대장 **100.0 A+**. 단위 시험 **29 passed**, 라이브 실조작 **24/24**.
- **136 `replay` — Replay, 그 AI 결과 다시 돌려도 같은가** (`https://changgi.github.io/replay/`, MIT · G4 · AI·에이전트)
  AI 실행 기록의 실행마다 여덟 신호(실행 식별 10 · 모델 고정 16 · 프롬프트 16 · 파라미터 12 · 입력 고정 14 · 출력 고정 12 · 재실행 검증 12 · 검토·표시 8)로
  "latest"로 적힌 모델·빈 프롬프트·재검증 없는 결과를 행 번호로 짚습니다. 근거는 「인공지능 발전과 신뢰 기반 조성 등에 관한 기본법」 제31조②·③, 「공공기록물 관리에 관한 법률」 제17·20조와 같은 법 시행령 제34조입니다.
  표본은 가상 기관 한빛구청의 실행 기록 — 재현되지 않는 기록 **67.9 C(지적 17건 — 높음 6·보통 8·낮음 3, 12실행·모델 7가지)**, 다시 돌려도 같은 기록 **100.0 A+**. 단위 시험 **26 passed**, 라이브 실조작 **25/25**.
- **개수 동기화(그날)** — 카드 136장(백서른여섯 점, «백서른여섯 점, 전부 지금 열려 있습니다») · `hub/catalog.json` 136건 · `hub/hub-nav.js` 136항목 · `assets/img/shots/` 136장 · SUITE 136/13/15/13/**93**/2 · FIELD 136/**76**/**14**/8/1/**11**/7/19 · 히어로 «136점» · 허브 지도 제목·설명 · 다운로드 요약서 문구까지.
- **이력서·경력기술서** — `assets/docs/build-resume.py`의 작품 수 지표를 132점 → 136점으로 올리고(자격 57건은 그대로) KO/EN PDF·.doc를 다시 만들었습니다(이력서 A4 1쪽, 경력기술서 A4 4쪽).
- **검증** — 기록은 `deliverables/portfolio-136-20261209/VERIFY.md`.

## 131~132번째 전시 — 구술채록·자체평가 판정 2점 (2026-12-09 밤)

- **131 `oralline` — Oralline, 이 구술 기록으로 남길 수 있나** (`https://changgi.github.io/oralline/`, MIT · G4 · 기록·고문서)
  구술채록 대장의 구술마다 여덟 신호(구술자·채록 정보 10 · 동의·권리 16 · 원본·기술 12 · 전사 16 · 화자·시간 12 · 사실 확인 12 · 이용 조건 12 · 보존·연계 10)로
  동의서 없는 녹음과 끝나지 않은 전사를 행 번호로 짚습니다. 근거는 「민간기록물 수집 및 관리 등에 관한 규정」 제26조, 「대통령기록관 구술채록 관리 지침」 제6·8·10·11·14·15조, 「공공기록물 관리에 관한 법률」 제17·19조입니다.
  표본은 가상 기관 한빛기록문화원의 대장 — 동의·전사가 빠진 대장 **73.6 C(지적 18건 — 높음 5·보통 10·낮음 3, 가장 낮은 행 44.0)**, 갖춘 대장 **100.0 A+**. 단위 시험 **24 passed**, 하네스 H1~H7 **12/12**, 라이브 실조작 **22/22**.
- **132 `evalbook` — Evalbook, 이 자체평가 근거가 있나** (`https://changgi.github.io/evalbook/`, MIT · G4 · 공공·법령)
  기록관리 평가 자체평가표의 지표마다 여덟 신호(지표 구조 12 · 실적값 16 · 근거자료 16 · 자체점수 14 · 목표·전년 12 · 감점·가점 10 · 검토·확인 10 · 공개·환류 10)로
  근거자료 없는 지표와 배점을 넘는 자체점수를 행 번호로 짚습니다. 근거는 「공공기록물 관리에 관한 법률」 제9조, 같은 법 시행령 제63조(기록관리 평가), 국가기록원 기록관리 평가 계획(3개 분야 10~16개 지표·100점·5등급)입니다.
  표본은 가상 기관 한빛부처의 자체평가표 — 근거·점수가 빠진 평가표 **72.0 C(지적 19건 — 높음 7·보통 7·낮음 5, 가장 낮은 행 59.0)**, 갖춘 평가표 **100.0 A+**. 단위 시험 **23 passed**, 하네스 **12/12**, 라이브 실조작 **22/22**.
- **개수 동기화** — 카드 132장(백서른두 점, «백서른두 점, 전부 지금 열려 있습니다») · `hub/catalog.json` 132건 · `hub/hub-nav.js` 132항목 · `assets/img/shots/` 132장 · SUITE 132/13/15/13/**89**/2 · FIELD 132/**74**/**13**/8/1/10/7/19 · 히어로 «132점» · 허브 지도 제목·설명 · 다운로드 요약서 문구까지.
- **이력서·경력기술서** — `assets/docs/build-resume.py`의 작품 수 지표를 130점 → 132점으로 올리고(자격 57건은 그대로) KO/EN PDF·.doc를 다시 만들었습니다(이력서 A4 1쪽, 경력기술서 A4 4쪽).
- **검증** — 기록은 `deliverables/portfolio-132-20261209/VERIFY.md`.

## 129~130번째 전시 — 민원 기한·업무 기록화 판정 2점 (2026-12-09 밤)

- **129 `replyby` — ReplyBy, 이 민원 기한 안에 답했나** (`https://changgi.github.io/replyby/`, MIT · G4 · 공공·법령)
  민원 처리대장의 민원마다 유형별 기한을 다시 세우고 여덟 신호(기한 산정 12 · 연장 요건 16 · 연장 동의·통지 12 · 보완 처리 8 · 기한 준수 24 · 결과 통지 12 · 진행 통지 8 · 접수·배정 8)로
  기한을 넘겼거나 넘길 민원을 행 번호로 짚습니다. 근거는 「민원 처리에 관한 법률」 제18조, 같은 법 시행령 제14~17·19·20·21·23·24조입니다.
  표본은 가상 기관 한빛구청 민원지원과의 대장 — 늦은 대장 **70.7 C(지적 9건, 가장 낮은 행 61.0)**, 지킨 대장 **100.0 A+**. 단위 시험 **30 passed**, 하네스 H1~H7 **12/12**, 라이브 실조작 **23/23**.
- **130 `recordable` — Recordable, 이 업무 기록으로 남겨야 하나** (`https://changgi.github.io/recordable/`, MIT · G4 · 기록·고문서)
  업무 목록의 업무마다 기록물인지 가르고 여덟 신호(업무 기록 8 · 의사결정 흔적 14 · 권리·의무·처분 14 · 예산·계약 12 · 감사·분쟁 대응 14 · 이력·재현 10 · 등록 18 · 보존·보관 10)로
  기록물이어야 하는데 등록되지 않은 업무를 행 번호로 짚습니다. 근거는 「공공기록물 관리에 관한 법률」 제3조제2호·제16~19조입니다.
  표본은 가상 기관 한빛구청 기획조정실의 목록 — 미등록이 남은 목록 **70.3 C(지적 10건, 가장 낮은 행 64.0)**, 갖춘 목록 **100.0 A+**. 단위 시험 **26 passed**, 하네스 **12/12**, 라이브 실조작 **23/23**.
- **개수 동기화** — 카드 130장(백서른 점, «백서른 점, 전부 지금 열려 있습니다») · `hub/catalog.json` 130건 · `hub/hub-nav.js` 130항목 · `assets/img/shots/` 130장 · SUITE 130/13/15/13/**87**/2 · FIELD 130/**73**/**12**/8/1/10/7/19 · 히어로 «130점» · 허브 지도 제목·설명 · 다운로드 요약서 문구까지.
- **AI 자격·수료 55 → 57건** — `#credentials`의 Hugging Face 카드를 4건으로 넓혔습니다(Agents Course Unit 1 · Agents Course **Certificate of Excellence**(최종 프로젝트 75.0% · 15/20 · 리더보드 #2007) · MCP Course Unit 1 · MCP Course **Unit 3 — MCP for Production Automation**(100%)). 증빙 그림도 네 장을 모은 `assets/img/credentials/huggingface-4-certificates.webp`로 교체했습니다.
- **이력서·경력기술서** — `assets/docs/build-resume.py`의 작품 수 지표를 128점 → 130점, 자격을 55 → 57건으로 올리고 KO/EN PDF·.doc를 다시 만들었습니다(이력서 A4 1쪽, 경력기술서 A4 4쪽).
- **검증** — 기록은 `deliverables/portfolio-130-20261209/VERIFY.md`.

## 127~128번째 전시 — 비밀문서 등급·처리 위탁 판정 2점 (2026-12-09 밤)

- **127 `classmark` — Classmark, 이 문서는 지금도 비밀인가** (`https://changgi.github.io/classmark/`, MIT · G4 · 기록·고문서)
  비밀문서 등급 관리 대장을 여덟 신호(등급 근거 14 · 등급 표시 12 · 취급 인가 14 · 보관 용기 12 · 복제·복사 10 · 예고문 14 · 재분류 검토 12 · 반납·파기 12)로 판정하고
  손볼 문서를 행 번호로 짚습니다. 근거는 「보안업무규정」 제15조·제19조, 「보안업무규정 시행규칙」 제23조·제33조·제10조~제12조입니다.
  표본은 가상 기관 한결기록원의 대장 — 손볼 대장 **66.7 C(지적 13건 — 높음 7·보통 6, 최저 행 49.0)**, 지킨 대장 **100.0 A+**. 단위 시험 **25 passed**, 하네스 H1~H7 **12/12**, 라이브 실조작 **23/23**.
- **128 `entrustcheck` — Entrustcheck, 이 위탁은 지금 유효한가** (`https://changgi.github.io/entrustcheck/`, MIT · G4 · 공공·법령)
  개인정보 처리 위탁 대장을 여덟 신호(계약 근거 14 · 위탁 범위 12 · 재위탁 12 · 수탁자 교육 12 · 보호조치 14 · 관리·감독 12 · 목록 공개 12 · 종료·파기 12)로 판정하고
  손볼 위탁을 행 번호로 짚습니다. 근거는 「개인정보 보호법」 제26조·시행령 제28조, 개인정보보호위원회 「개인정보 처리 위·수탁 안내서」입니다.
  표본은 가상 기관 온빛복지재단의 대장 — 손볼 대장 **73.4 C(지적 13건 — 높음 6·보통 7, 최저 행 61.0)**, 지킨 대장 **100.0 A+**. 단위 시험 **22 passed**, 하네스 **12/12**, 라이브 실조작 **23/23**.
- **개수 동기화** — 카드 128 · `hub/catalog.json` 128건 · `hub/hub-nav.js` 128항목 · `assets/img/shots/` 128장 · SUITE 128/13/15/13/**85**/2 · FIELD 128/**72**/11/8/1/10/7/19 · 히어로 «128점» · 허브 지도 제목·설명 · 다운로드 요약서 문구까지.
- **이력서·경력기술서** — `assets/docs/build-resume.py`의 작품 수 지표를 124점 → 128점으로 올리고 KO/EN PDF·.doc를 다시 만들었습니다(이력서 A4 1쪽, 경력기술서 A4 4쪽).
- **검증** — 기록은 `deliverables/portfolio-128-20261209/VERIFY.md`.

## 125~126번째 전시 — AI 표시·근거 판정 2점 (2026-12-09 밤)

- **125 `genmark` — Genmark, 이 결과물은 AI가 만들었다고 밝혔나** (`https://changgi.github.io/genmark/`, MIT · G4 · AI·에이전트)
  AI 생성물 표시·고지 대장을 여덟 신호(사전 고지 12 · 결과물 표시 20 · 표시 문구 14 · 인식 방식 12 · 기계 판독 6 · 실사·딥페이크 14 · 대상·예외 12 · 검수·기록 10)로 판정하고
  표시가 빠진 결과물을 행 번호와 고칠 순서로 짚습니다. 근거는 「인공지능 발전과 신뢰 기반 조성 등에 관한 기본법」 제31조·시행령 제23조·제43조①1(3천만원 이하 과태료)입니다.
  표본은 가상 기관 한빛기록원의 결과물 10건 — 손볼 대장 **62.8 C(지적 16건)**, 갖춘 대장 **100.0 A+**. 단위 시험 **35 passed**, 출시 하네스 H1~H7 **12/12**, `design-17` **100.0 A+(게이트 4/4)**.
- **126 `groundcheck` — Groundcheck, 이 답변은 무엇을 근거로 했나** (`https://changgi.github.io/groundcheck/`, MIT · G4 · AI·에이전트)
  AI 답변을 문장마다 여덟 신호(인용 표시 14 · 근거 원문 14 · 어휘 지지 14 · 수치·날짜 18 · 고유명사 12 · 핵심어 12 · 근거 최신성 10 · 추적 정보 6)로 대조해
  원문에 없는 수치·이름·날짜를 행 번호로 짚습니다. 근거는 인공지능기본법 제31조·제34조①2, NIST AI RMF 1.0 MEASURE, ISO/IEC 42001:2023, ISO 15489-1:2016입니다.
  표본은 가상 기관의 답변 10문장 — 손볼 답변 **71.0 C(지적 12건)**, 갖춘 답변 **100.0 A+**. 단위 시험 **34 passed**, 하네스 **12/12**, `design-17` **100.0 A+(게이트 4/4)**.
- **개수 동기화** — 카드 126 · `hub/catalog.json` 126건 · `hub/hub-nav.js` 126항목 · SUITE 126/13/15/13/**83**/2 · FIELD 126/**71**/10/8/1/**10**/7/19 · 히어로 «126점» · 다운로드 요약서 문구까지.
- **검증** — 기록은 `deliverables/portfolio-126-20261209/VERIFY.md`.

## 제품군 132점에서 출발한 공통 허브 (2026-12-09 · 지금은 148점)

전시장을 **28점 → 44점**으로 늘렸습니다. 새로 건 14점은 저장소에는 있었지만 전시장에 없던 공개 프로젝트이고, 같은 날 족보 트리 뷰어(43)와 미분양 분석 스튜디오(44)를 더했습니다 —
`aic` · `pdf-batch-analyzer` · `regional-balance-finder` · `seoul-subway-live` · `nara-discovery-repro` · `econ-math-atlas` ·
`sms-send-console` · `whisper-subtitle-kit` · `cbi-reel-scanner` · `pptxformoroco` · `powerlingo` · `champion_green` ·
`semi-dashboard` · `archive-tools-next`.

- **다섯 제품군** — G1 발굴(13) · G2 망분리 워크벤치(15) · G3 교육·미디어(13) · G4 개발 유틸(99) · G5 허브(2). 카드마다 G 배지가 붙고,
  `SUITE` 줄에서 군 단위로 거릅니다. 분야 칩·기술 유형·키워드와 **함께** 걸러지고, KO/EN 어느 화면에서도 개수와 문구가 함께 바뀝니다.
- **2차 트랙 4점의 주소** — `cbi-reel-scanner`는 `cbi.archives.ai.kr`(Vercel), `whisper-subtitle-kit`은 `whisper.archives.ai.kr`(Vercel),
  `aic`는 `aic.archives.ai.kr`(Vercel)에서 200을 확인했고, `pptxformoroco`는 도메인 `pptxformoroco.archives.ai.kr`이 TLS에 응답하지 않아
  실제로 열리는 `pptxformoroco.vercel.app`으로 연결했습니다.
- **공통 허브** — `hub/hub-nav.js`(외부 요청 0, 148점 내장)와 `hub/catalog.json`(schema v1.0)을 `https://changgi.archives.ai.kr/hub/`에 배포했고,
  이 사이트의 다섯 페이지(index·books·books-exhibition·public-ax·retro-2026) 모두 우하단 `제품군 · 148` 하나로 같은 목록을 씁니다.
  `/hub/`는 `catalog.json` 하나를 읽어 그리는 제품군 지도입니다.

## 외부 CDN 0 · 43번째 전시 (2026-12-08 오후)

**① 외부 CDN 요청 0** — 6면 가운데 5면이 Google Fonts(`fonts.googleapis.com`·`fonts.gstatic.com`)에서 글꼴을 받아오고 있었습니다.
그 세 가족을 저장소 안으로 옮겨, 이제 여섯 면 모두 **외부 도메인 요청 0건**입니다.

- 세 가족 모두 **가변 폰트 한 파일**입니다 — Noto Sans KR(wght 100–900) · Noto Serif KR(200–900) · JetBrains Mono(100–800).
  쓰던 굵기(300·400·500·700 / 400·600·700 / 400·500)가 한 파일에 다 들어 있어 가족당 요청 1건, 합계 552KB입니다.
- 글자는 이 저장소 6면이 실제로 쓰는 **1,169자(한글 825자 + 한문·라틴·기호)** 만 담았습니다. 없는 글자는 대체 서체로 넘어가므로 빈 네모(□)가 생기지 않습니다.
- Google Fonts로 뜬 화면과 자체 호스팅으로 뜬 화면을 1920×1080으로 겹쳐 재어 보니 **픽셀 0.13%만 8단계 이상** 달랐습니다(안티에일리어싱 차이).
- 다시 만들기 `python3 tools/fonts/build_fonts.py` · 빠진 글자 검사 `python3 tools/fonts/check_glyphs.py --strict`.

**② 43번째 작품 — `jokbo-tree-viewer`** — 2009년 문중 족보 CD의 인물 DB(DBF)와 RTF 메모를 브라우저에서만 읽는 계보 열람기를
G1 발굴에 걸었습니다. 원본 CD는 어디에도 올리지 않고, 구조만 가져와 합성 인물 **3,266명·11세대·5파**로 시연합니다
(`https://changgi.github.io/jokbo-tree-viewer/`, MIT, 단위 테스트 39건, 서버 전송 0).
카드·`hub/catalog.json`·`hub/hub-nav.js` 세 곳에 같은 주소로 넣고, 개수 표기(42 → 43)와 군·분야 칩 개수(G1 9 → 10, 기록·고문서 9 → 10)를 함께 맞췄습니다.

## 44번째 전시 — `unsold-housing-analyzer` (2026-12-08 오후)

국토교통부·KOSIS 형식의 **미분양 주택현황 CSV 한 장**을 올리면 정제·품질 진단·기술통계·EDA·시계열·지역·지도·SQL·인사이트
**열 개 탭**이 브라우저 안에서 열리는 분석 스튜디오를 **G4 개발 유틸**에 걸었습니다
(`https://changgi.github.io/unsold-housing-analyzer/`, MIT, pytest 17건, 실조작 22/22, design-17 100.0 A+).

- 14종 시각화(Plotly) · 규칙 기반 자연어 해설 · 인쇄용 리포트(CSV·Excel·HTML·PDF·PNG).
- 라이브러리 6종과 지도 경계 파일을 `vendor/`에 고정해 **망분리 PC에서도 차트·지도가 그대로** 뜨고, 올린 CSV는 전송되지 않습니다(SQL 탭의 DuckDB-WASM만 그 탭을 처음 열 때 한 번 내려받습니다).
- 합성 샘플 **2,124행 · 17개 시도 · 36개월**로 CSV 없이도 체험할 수 있습니다.
- 카드·`hub/catalog.json`·`hub/hub-nav.js` 세 곳에 같은 주소로 넣고, 개수 표기(43 → 44)와 군·분야 칩 개수(G4 9 → 10, 개발·도구 6 → 7)를 함께 맞췄습니다.

## 45·46번째 전시 — Redline · Metric (2026-12-08 저녁)

같은 날 오후에 배포된 두 정적 도구를 나란히 걸었습니다. 둘 다 외부 CDN 0·서버 0이고, 붙여넣은 문서와 설문지는 브라우저를 떠나지 않습니다.

- **45 `privacy-policy-redline`** — 개인정보 처리방침 개정 전·후를 **조문·문장 단위로** 맞춰 바뀐 어절만 칠하는 신·구 대조표
  (`https://changgi.github.io/privacy-policy-redline/`, MIT, vitest 31건, 실조작 27/27). 조문은 번호·제목 유사도(Dice)로,
  조문 안 문장은 순서 보존 정렬(Needleman–Wunsch)로, 짝지은 문장은 어절 LCS로 좁게 강조합니다.
  법정 필수 기재사항 **15항** 점검, 내보내기 **HTML·CSV·MD·JSON** 4종.
- **46 `survey-metric-studio`** — 만족도 설문 CSV 한 장으로 **5점 환산·Top-2 Box·Top-Box·Bottom-2 Box·NSS·7점 보정**을
  나란히 계산하고, 지표가 갈리는 문항과 개선 순위를 짚는 분석 스튜디오
  (`https://changgi.github.io/survey-metric-studio/`, MIT, vitest 39건, node↔python 교차검증 37항 불일치 0, 실조작 27/27).
- 썸네일은 각 라이브 화면을 **1280×806**으로 실제 캡처해 **960×604 WebP**(30.9KB·22.5KB)로 줄였습니다.
- 카드·`hub/catalog.json`(46건)·`hub/hub-nav.js` 세 곳에 같은 주소로 넣고, 개수 표기(44 → 46)와 군·분야 칩 개수(G4 10 → 12, 개발·도구 7 → 9)를 함께 맞췄습니다.

## 47번째 전시 — `records-ai-workspace` (2026-12-08 저녁)

기록물·지식·분야를 한 화면에 놓는 **기록물·지식 AI 워크스페이스**를 **G2 망분리 워크벤치**에 걸었습니다
(`https://records-ai-workspace.vercel.app/`, MIT, v3.5, Supabase). `/api/stats` 2026-12-08 실측으로
기록물 **1,000건** · 온톨로지 **230건** · 스킬 **21** · 자료원 **23**(자료원 등록부 25)이고, `/api/health`가 밝히는 API 엔드포인트는 **273개**입니다.

- 화면은 기록물·지식 그래프·8개 분야 전환·AI 트렌드·자료원 다섯 갈래이고, 질문은 `Records AI` 채팅과 21개 스킬로 답합니다.
  기록물·지식은 **UTF-8 BOM CSV**로 내려받습니다.
- 썸네일은 라이브 화면을 **1440×906**으로 실제 캡처해 **960×604 WebP**(19.2KB)로 줄였습니다. 캡처 시점에 우하단 `제품군 · 47`과 G2 현재 항목 강조가 함께 찍혀 있습니다.
- 카드·`hub/catalog.json`(47건)·`hub/hub-nav.js` 세 곳에 같은 주소로 넣고, 개수 표기(46 → 47)와 군·분야 칩 개수(G2 10 → 11, AI·에이전트 5 → 6)를 함께 맞췄습니다.
- 저장소가 **비공개**라 카드에 GitHub 단추를 두지 않고, 대신 `API DOCS`(`/api/docs`, 200)를 붙였습니다.
  라이브 확인 줄도 `data-repo`가 없는 카드에는 GitHub Actions 링크를 만들지 않습니다(404 방지).

## 48·49번째 전시 — Records Desk · Inventory Audit (2026-12-08 밤)

기록물 사무실에서 매일 쓰는 두 가지를 브라우저 안에서만 처리하는 정적 도구로 걸었습니다. 둘 다 외부 CDN 0·서버 0이고, 붙여넣은 표와 이름은 브라우저를 떠나지 않습니다.

- **48 `records-office-toolkit` (Records Desk)** — 문서번호 추출·범위 펼치기·명단 대조
  (`https://changgi.github.io/records-office-toolkit/`, MIT, v1.0.0, vitest 44건, 화면 실조작 24/24).
  기록물 목록을 붙여넣으면 문서번호를 철관리번호와 함께 표로 돌려주고, 「기획행정담당관-351-92~94」 같은 범위를
  낱개로 펼칩니다(대시 8종·물결표 4종 흡수, 0을 채운 자릿수 유지, 한 범위 500건 상한). 두 명단은 공백·전각·대소문자·가운뎃점을
  맞춰 겹침·한쪽에만·중복·한 글자 차이(오타 후보)를 셉니다. 내보내기는 **UTF-8 BOM CSV·탭 복사·3줄 요약·인쇄/PDF** 4종.
- **49 `collection-inventory-audit` (Inventory Audit)** — 소장현황 대장 진단
  (`https://changgi.github.io/collection-inventory-audit/`, MIT, v1.0.0, vitest 32건, 화면 실조작 21/21).
  소장현황 구성표를 붙여넣으면 **7종 점검**(결측·중복·표기 편차·오타 후보·기간 이상·수량 표기·합계 재계산)으로 다시 더해
  공표 총계와 대조하고, 확인할 것만 높음/중간/낮음/참고로 돌려줍니다. 공개 55계열 **9,263건**(사진 98,777장, 합계 차이 0) 표로
  바로 체험할 수 있고, 내보내기는 **확인 목록 CSV·진단 조서 Markdown·4줄 요약·인쇄/PDF** 4종.
- 썸네일은 두 라이브 화면을 **960×604**로 실제 캡처해 **960×604 WebP**(28.9KB·27.0KB)로 줄였습니다. 카드 벽의 다른 47장과 같이 공통 내비(우하단 칩)는 걷어내고 작품 화면만 담았습니다.
- 카드·`hub/catalog.json`(49건)·`hub/hub-nav.js` 세 곳에 같은 주소(`#w-records-office-toolkit`, `#w-collection-inventory-audit`)로 넣고,
  개수 표기(47 → 49)와 군·분야 칩 개수(G2 11 → 13, 기록·고문서 10 → 12)를 함께 맞췄습니다.
- 두 도구의 `hub-nav.js` 한 줄은 `data-group="g2"`로 맞췄습니다 — 자기 사이트에서 내비를 열면 G2의 현재 항목이 강조됩니다.

## 50·51번째 전시 — Databrief · Reading Card (2026-12-09 새벽)

분석과 판독, 각각 한 장의 표·한 면의 기록물을 다루는 두 정적 도구를 걸었습니다. 둘 다 외부 CDN 0(허브 내비 1줄 제외)·서버 0이고, 입력은 브라우저를 떠나지 않습니다.

- **50 `databrief` (Databrief)** — 표 한 장에서 분석 보고서까지
  (`https://changgi.github.io/databrief/`, MIT, v1.0.0, vitest 77건, 화면 실조작 32/32).
  사업성과·운영 표를 붙여넣으면 프로파일(행·열·빈 칸·같은 행·형 추론·분포) → 이상치(Z-score·IQR, **지우지 않고 표시만**) →
  집단 통계 → 상관 → **네 회귀모형 비교**(Linear·Ridge·Tree·Forest, 같은 분할·같은 seed) 순으로 브라우저에서 계산하고,
  행 수·학습/시험·seed가 붙은 문장 6~8개로 보고서를 만듭니다. 내보내기는 **Markdown·CSV·복사·인쇄** 4종.
  표본은 280행·14열 합성 표(seed 20260727)이고, 지난 7월 Claude 세션 `f94671a4`의 pandas·sklearn 파이프라인을 의존 0의 JS로 옮긴 것입니다.
- **51 `reading-card-studio` (Reading Card)** — 읽히는 것만 표시하는 판독 카드
  (`https://changgi.github.io/reading-card-studio/`, MIT, v1.0.0, vitest 52건, 화면 실조작 34/34).
  기록물 한 면 위를 끌어 상자를 그리면 읽힘·일부·판독 불가 표시가 생기고, 표시마다 관찰·근거·한계를 적습니다.
  생성 전 **검사 규칙 22종**(추정 어휘·화면 밖 신원 단정·한계 누락·판독 불가 0건·번호 연속/중복·상자 겹침·권리 등급 등)이
  오류는 막고 경고는 남기며, 미리보기는 실제 내려받는 HTML과 같습니다(srcdoc). 내보내기는 **HTML(이미지 내장)·Markdown·JSON·인쇄(PDF)** 4종.
  표본은 합성 도해(표시 10개 — 읽힘 4·일부 5·판독 불가 1)이고, 8월 Claude 세션 `be951d1a`의 `annotation_lint.py`를 옮긴 것입니다.
- 썸네일은 두 라이브 화면을 **960×604**로 실제 캡처해 WebP(25.6KB·24.1KB)로 줄였습니다. 다른 카드와 같이 공통 내비 칩은 걷어냈습니다.
- 카드·`hub/catalog.json`(51건)·`hub/hub-nav.js` 세 곳에 같은 주소(`#w-databrief`, `#w-reading-card-studio`)로 넣고,
  개수 표기(49 → 51)와 군·분야 칩 개수(G4 12 → 14, 기록·고문서 12 → 13, 개발·도구 9 → 10)를 함께 맞췄습니다.
- 두 사이트의 `hub-nav.js` 한 줄은 이미 `data-group="g4"`로 붙어 있어 고칠 것이 없었고, 51점 목록이 배포된 뒤 자기 항목이 강조되는 것을 라이브에서 확인했습니다.

## 소개 영상 (44초)

히어로 CTA 아래 「44초 소개 영상 보기」 버튼과 필름 섹션의 같은 입구에서 `assets/media/song-changgi-intro-2026.mp4`를
모달 플레이어(`role=dialog`, `aria-modal`, `controls playsinline preload=metadata`)로 엽니다.
누를 때만 재생하고, `Esc`·배경 클릭·닫기 버튼으로 닫으면 일시정지하고 누른 버튼으로 포커스를 돌려놓습니다.
영상은 `assets/img/intro-poster.webp`를 포스터로 쓰고, `VideoObject` JSON-LD를 함께 두었습니다.
GitHub Pages가 `Accept-Ranges: bytes`로 **206 Partial Content**를 돌려주므로 15.7MB 파일도 내려받지 않고 구간 재생됩니다.

## 언어

같은 문서 안에 한국어·영어 문장을 함께 두고(`.i-ko` / `.i-en`), `html[data-lang]`에 따라 CSS로 표시만 바꿉니다.
헤더의 `KO | EN` 버튼과 `?lang=en` 딥링크가 같은 상태를 만들며, 전환할 때 네트워크 요청은 없습니다.
세 페이지(`index.html`·`public-ax.html`·`retro-2026.html`)가 같은 저장 키(`song-lang`)를 쓰므로, 한 페이지에서 고른 언어가
다른 페이지로 옮겨가도 따라갑니다. 속성에만 사는 글자(`aria-label`·`placeholder`·`img alt`)는 각 페이지 스크립트가
언어에 맞춰 바꿉니다.

## 2026 회고 티켓 롤 (`retro-2026.html`)

2026년 열두 달을 홀로그램 티켓 12장으로 세운 회고 페이지입니다. 티켓을 아래로 당겨 찢으면 다음 달이 열리고,
`←` `→`·`01~12` 바·`#m07` 해시로도 이동합니다. 기록이 없는 달(1·5월)은 채우지 않고 그대로 둡니다.

- **한·영**: 티켓 문구·월별 마일스톤·회고 질문·내보내기 버튼까지 영문으로 함께 전환됩니다(위 「언어」와 같은 방식).
- **회고 두 칸**: 달마다 「가장 기억에 남는 장면」·「잘한 것 / 이어갈 것」을 `localStorage`(`retro2026.v1`)에만 저장합니다(외부 전송 0B).
- **내보내기 `.md`**: 화면 언어로 제목·월 이름이 붙은 Markdown 한 장.
- **백업 `.json` / 불러오기**: `app`·`version`·`exportedAt`·`entries(1~12: a, b, updatedAt)` 스키마로 내려받고,
  같은 파일을 다른 기기에서 불러오면 그 기기 브라우저에 그대로 복원됩니다. 형식이 다르면 아무것도 바꾸지 않고 오류만 알리며,
  이미 쓴 회고가 있으면 확인을 받은 뒤 교체합니다. 모두 브라우저 안에서 만들어지고 서버로 나가지 않습니다.
- **검증(2026-12-07)**: `ui-craft-harness` v1.2.1 `--strict` 100.0 A+ · 실브라우저 1920/390 콘솔 오류 0 · 가로 넘침 0 ·
  `.md`·`.json` 내려받기와 `.json` 복원 실동작 확인.

## 발제 허브 (`public-ax.html`)

2026-12-18 공공AX 언컨퍼런스(참가번호 UC137, `#t/56`·`#t/58`) 현장 발제용 페이지입니다.
세 기록관리 MCP의 실측 비교표(도구 45개 · 2026-12-07 갱신), 저작권·정확성·망분리 토론 카드(현장 메모는 localStorage에만 저장),
행사장 QR 3종을 담았습니다. 발표 모드에서는 `←` `→`로 섹션을 넘기고 `P`/`Esc`로 켜고 끕니다.
QR은 외부 라이브러리 없이 페이지 안에서 SVG로 그립니다. 수치는 2026-12-04·05·07 실호출 기준입니다.

현장 배포용 **A4 1쪽 핸드아웃 PDF**(`assets/docs/public-ax-handout-20261218.pdf`, 영문판 `-en.pdf`)를
헤더·현장 자료·주소 일람 세 곳에서 바로 내려받을 수 있습니다. 화면 언어가 EN이면 영문판이 열립니다.
두 판 모두 A4 한 장, 인쇄 여백 포함, QR 4종은 벡터입니다.

## 배포

`main` 브랜치 루트를 그대로 GitHub Pages로 올립니다(빌드 없음, 정적 파일).
`CNAME`이 커스텀 도메인을 지정하고, DNS는 `archives.ai.kr`(호스팅케이알)에서
`CNAME changgi → changgi.github.io`로 연결되어 있습니다.

수정은 `index.html`·`assets/styles.css`를 고쳐 `main`에 푸시하면 1분 안에 반영됩니다.

## 접근성 · 디자인 기준 (2026-12-05)

「AI 디자인 · UI/UX 레퍼런스 17선」 자동 감사(`scripts/design_17_audit.py`)로 실측하며,
2026-12-05에 **78.6점(C) → 100점(A+)** 으로 올렸습니다.

- **명도 대비(WCAG AA 4.5:1)** — 보조 텍스트 `--muted-2`를 `#7d7466`(3.83:1) → `#948b7b`(4.98:1), 라이트 테마는 `#7b7161` → `#655c4c`(5.75:1). 라이트 테마 금색 `--gold`도 `#8a6528`(4.34:1) → `#7d5a20`(5.13:1).
  실측: 다크 997/997 · 라이트 997/997 통과(1920), 390도 0건 미달.
- **움직임 최소화** — 모든 리빌을 0.7s → **0.28s**(0.3초 초과 트랜지션 0개)로 줄이고,
  `@media (prefers-reduced-motion:reduce)`에서 애니메이션·트랜지션을 실제로 끕니다(278 → 0개).
- **터치 타겟 44px** — 필터 칩·카드 버튼은 전 화면에서 44px, 모바일(≤767px)은 텍스트 링크·아이콘 버튼까지 44×44. 390px 상호작용 요소 213개 중 미달 0개.
- **본문 가독성** — 본문·카드 설명 15~15.5px(중앙값 15px), 작은 라벨도 12.5px 이상.
- **푸터** — 3열(브랜드 / 링크 / 출처·갱신) 구조, 출처·버전(`v2026.12.06`)·최종 갱신일·© 표기, 모바일 링크 44px.

재측정: `python3 scripts/design_17_audit.py https://changgi.archives.ai.kr/ --shots`

발제 허브(`public-ax.html`)도 같은 기준으로 **79.2점(C) → 100점(A+)** (2026-12-05 밤):
본문 12.5px → 15~16px, 리빌 0.65s → 0.28s, `prefers-reduced-motion`에서 애니메이션·트랜지션 0개,
390px 상호작용 요소 41개 전수 44×44, 3열 푸터(출처·버전 `v1.1.0`·© 2026), 라이트 테마 CTA 글자를 크림색으로(금색 위 6.8:1).

같은 감사기로 2026-12-05 밤 12개 서비스의 공개 페이지 **23쪽**을 다시 재어 **모두 A+(19쪽 100.0 · 4쪽 97.2~99.8)** 로 맞췄습니다 — archive-bm-tools 루트 43.0(F) → 100.0, archive-tools `exhibit` 69.4(D) → 100.0, project-eun 63.9(D) → 100.0, kofiu 67.1(D) → 100.0. 남은 네 쪽은 korea-archive-mcp 채널 97.2(모바일 44px 73%), kofiu 하네스 98.1, archive-tools 발표 허브 99.6, korea-archive-marketplace 99.8입니다.

2026-12-06 밤 재감사: FIU 특강 포털 여덟 쪽(`/`, `/harness/`, `/prompts/`, `/blender/`, `/presenter/`, `/quiz/`, `/practice/`, `/faq/`)이 모두 **100.0 A+**, 저녁에 건 여섯 점의 KO·EN 열두 화면이 모두 **100.0 A+**, korea-archive-mcp 콘솔·랜딩·채널이 **100.0 A+**입니다. 이 사이트 자신도 KO/EN × 다크/라이트 × 1920/390 여덟 조합에서 가로 넘침 0px·콘솔 오류 0건으로 다시 재었습니다(아래 '2026-12-06 밤 감사').

2026-12-06 09:40 재감사에서는 같은 23쪽이 **모두 A+이고 22쪽 100.0**, 남은 한 쪽(archive-tools 발표 허브)이 99.6입니다 — 12.05 밤 미달이던 네 쪽 가운데 korea-archive-mcp 채널·kofiu 하네스·마켓플레이스가 100.0이 됐습니다. 23쪽 전부 가로 넘침 0px·콘솔 오류 0건. 12.06에 새로 열린 KoFIU 프롬프트 페이지(`/prompts/`, 93.0 A)는 이 23쪽 로스터에 넣지 않았습니다. 결과물: `reports/d17-pf-1206-live/`·`reports/d17-roster-1206/`.

### 2026-12-06 밤 감사

| 항목 | 실측 |
|---|---|
| 이 사이트 (`/`) | KO·EN × 다크·라이트 × 1920·390 여덟 조합 **모두 100.0 A+**, 가로 넘침 **0px**, 콘솔 오류 **0** — 44초 소개 영상 모달을 연 상태에서도 넘침 0·`readyState 4`·Range **206** |
| FIU 특강 포털 8쪽 | `/`, `/harness/`, `/prompts/`, `/blender/`, `/presenter/`, `/quiz/`, `/practice/`, `/faq/` 전부 **100.0 A+** |
| 신규 6종 12화면 | 강연·논문·코파일럿·비서·게이트웨이·소셜의 KO·EN 전부 **100.0 A+**, .zip 5~6파일 |
| 기록·공공 5곳 | A4 1장 결재용 브리핑(.doc) 1쪽 · 전 문서 KO/EN |
| korea-archive-mcp | 골든 **180/180**, 오류 0·경고 0, 열린 이슈 0 (#532 종료) — 2026-12-07 |
| 고문서·마켓 A4 1장 브리핑 | `archive-tools` 10,042/9,909B·전시관 10,907/10,599B · `korea-archive-marketplace` 9,573/9,194B — 모두 Chromium A4 **1쪽**·UTF-8 BOM·외부 전송 0B |
| 이 사이트 링크 | 카탈로그 120개 주소 전수 **HTTP 200** — 2026-12-09 20:37 KST 실측 120/120 · 저장소 119/119 (urllib GET·gh) |

결과물: `reports/d17-pf-1206-night/`, 스크린샷 `screenshots/pf-night-1206/`.

## 2026-12-07 최신화

12월 7일 하루 동안 끝난 일을 실제 커밋·라이브 실측으로만 적었습니다.

- **「2026 홀로그램 티켓 롤」** (`retro-2026.html`) — 홀로그램 포일 티켓 12장, 끌어서 찢기·`← →`·`01~12` 바·`#m07` 딥링크, 월별 마일스톤과 실제 화면 갤러리, 회고 두 칸(`localStorage`).
  한국어·영어 전환(메인과 같은 `song-lang`)과 회고 `.json` 백업·복원, `.md` 내보내기. 페이지 생성기는 `tools/retro-2026/build.py`.
  검증: `ui-craft-harness` v1.2.1 strict **100.0 A+**, 1920·390 가로 넘침 0, 콘솔 오류 0.
- **`korea-archive-mcp`** — 이슈 `#532`(서울정보소통광장 0건 표지) 교차 실측 후 종료 (`128a436`·`7b5ab87`), NARA 일시 지연을 「일시 조회 불가」로 분리해
  **골든 180케이스 오류 0·경고 0** (run `47718619556`), `health.yml` v5.2 반영 (`ef74e65`, 실행 `47724541574`) 후 열린 이슈 0.
- **`archives-law-chatbot` v11.1** (`d52d611`) — 국가법령정보센터 현행 **57개 조문(305개 항)** 내장 코퍼스로 키 없이 54~93ms에 조문 답변,
  원클릭 질문 10종, `pytest` **238 통과**, Render 라이브 `/health` `version 11.1`.
- **`nara-ai-project`** (`b9e5fc2` 등) — 관련도 0인 문서까지 채우던 `CPUEmbedder.search()`에 후보 게이트·키워드 가중·`min_score`(0.1)를 넣어
  「국무회의」 1건(0.8559), 「세월호」 0건+안내문. 단위 시험 16/16 통과.
- **KoFIU 특강 포털 12개 화면 100.0 A+** (`be5388f`·`e909fe5`·`51a4a5a`·`779ddc6`), 3기관 프리셋·0바이트 마스킹 49건 실브라우저 28/28, 오프라인 v31 `417/417`.
- **기록관리 데모 4종 라이브 10개 페이지 100.0 A+** (`e68082b`·`ca0dfb9`·`c678b1b`·`f166997`·`aebb5e0`·`aeefbeb`), 390px 가로 넘침 0.
- **마켓플레이스·카드뉴스 7/7 100.0 A+** (`b56bfdc`·`438dbb5`), 데드 버튼(`capCopy` 중복 id) 수정으로 복사 10종 전부 동작.
- **공개 저장소 37곳 가운데 34곳** About(설명·홈페이지·토픽) 정비 — 빈 저장소 3곳은 소개 문구를 지어내지 않으려고 제외.

## UI 크래프트 하네스 (`tools/ui-craft-harness`) — v1.2.1

`usedeft.dev`의 anti-slop·fix-layout-shift·accessibility-audit·browser-verification과 「AI 디자인 17선」에,
2026-12-06 기준 글로벌 7개 스킬 저장소(`vercel-labs/agent-skills`·`cloudflare/skills`·`microsoft/skills`·
`openai/plugins`·`awslabs/cli-agent-orchestrator`·`huggingface/skills`·`NVIDIA/skills`)에서 뽑은 실전 규칙 9개를 더한 하네스입니다.
페이지 원문 HTML과 연결된 CSS(최대 6개)를 읽어 **core 6항목(게이트)** 과 **extended 9항목(점수)** 을 채점합니다.

- core 6: HTTP 200 · `<h1>` 정확히 1개 · `<footer>` · viewport meta · `prefers-reduced-motion` · `alt` 없는 `img` 0개 (60점)
- extended 9: `<html lang>` · 확대 차단 없음 · `img` width/height(CLS) · `font-display` · `:focus-visible` ·
  `transition: all` 없음 · `touch-action` · `theme-color` · 스크립트 `defer`/`async` (40점)

```bash
tools/ui-craft-harness $ python3 tests/verify_ui_craft.py --url https://changgi.archives.ai.kr/
tools/ui-craft-harness $ python3 tests/verify_ui_craft.py --file ../index.html --strict   # 푸시 전 로컬 검사
tools/ui-craft-harness $ python3 tests/verify_all.py --json result.json   # 사이트 자신 + 전시장 28개 = 29쪽
tools/ui-craft-harness $ python3 tests/test_rules.py                       # 규칙 자기검사(네트워크 불필요)
```

- `tools/ui-craft-harness/SKILL.md` — 규칙 5개(제로 레이아웃 시프트 · 안티슬롭 · GPU 전용 60fps · WCAG 2.2 · 실브라우저 검증)
  + v1.2 신규 규칙 9개(E1~E9)와 판정 기준표
- `tools/ui-craft-harness/RULES.md` — 7개 저장소의 HEAD 커밋·확인 내용·반영 위치 기록
- `tools/ui-craft-harness/scripts/audit_ui_craft.py` — 감사 엔진 v1.2.1, `--url` 또는 `--file` 하나로 JSON 출력
- `tools/ui-craft-harness/tests/verify_ui_craft.py` — core 6항목 PASS/FAIL(실패 시 종료코드 1), `--strict`면 extended까지 게이트
- `tools/ui-craft-harness/tests/verify_all.py` — 목록 전체를 순서대로(0.2s 간격) 재고 등급·점수·extended 집계를 표로 남김
- `tools/ui-craft-harness/tests/test_rules.py` — good 100.0 / bad 9규칙 전부 검출을 확인하는 자기검사 37항목
- `tools/ui-craft-harness/urls.txt` — `index.html`의 `data-live` 43개와 1:1 대응. 카탈로그 카드를 고치면 이 파일도 같이 고칩니다

2026-12-06 밤 v1.2 전수 검증: **29쪽 전부 core 6항목 PASS**(실패 0) · craft 평균 92.4(A) · `/`와 `/public-ax.html`은 extended까지 **100.0 A+ (9/9)**. 감사기가 실제로 결함을 잡는지는
`test_rules.py`의 good(100.0)/bad(9규칙 전부 검출) 픽스처로 확인했습니다. 감사기는 원문 HTML 기준이므로
클라이언트 렌더 SPA는 Playwright 기반 `scripts/design_17_audit.py`(17선 · 1920/390 실브라우저)를 함께 돌립니다.

2026-12-07 v1.2.1 재검증: `nomodule` 스크립트를 비블로킹으로 인정하면서, 읽기 전용 `archive-tools` 1쪽을 뺀 **전시장 28곳이 strict(core 6 + extended 9) 100.0 A+ · 28/28 PASS**, 규칙 자기검사 37항목 통과입니다. 회고 페이지(`retro-2026.html`)도 같은 날 100.0 A+입니다.

## 수치 표기 원칙

이 사이트의 모든 수치는 각 저장소의 테스트·측정 결과이며, 다음을 지킵니다.

- 수상·선정은 **확정된 것만** 표기하고, 접수·등록 단계는 "출품/접수"로 적습니다.
- 확인하지 못한 항목(빌더 운영 엔드포인트 발급, 언컨퍼런스 세션 편성 등)은 성과로 쓰지 않습니다.
- 개인 연락처는 이메일만 공개합니다.

## 출처

- 0바이트 하네스: `github.com/changgi/kofiu-ai-lecture-2026` — `run_all_tests.sh --fast` 362 통과/0 실패, 0B 모니터(6파일·52행·외부 전송 0B), v27 스탠드얼론 ZIP 40.9MB·2,107파일, 3기관 프리셋(금융정보분석원 52·23 / 관세청 9·3 / 공정위 10·3)
- 고문서 한 장: `github.com/changgi/archive-tools` — MCP 13도구, 문서 726건·200편·소장처 131곳, 빈칸 후보 373자리(규칙 86종), 라이브 39/39·골든 20/20·엣지 84/84
- 60만 원 크레딧: 2026-12-05 네 차례 실호출 누적 **2,268회·실패 0** — ① 배포 점검 14회·② 편 해설 470회는 10:45 KST 실잔액 실측(118,665원), ③ 도슨트 987회·④ 수업·소장처·어휘 797회는 23:47 KST 실잔액에서 확인한 두 회차 합계 338,869원을 콜 수(987:797)로 배분(건당 평균 약 202원). 집행 **457,534원(76.3%)** · 심사 보존 **142,466원(23.7% · 약 705회분, 12-11 15:00까지)**. 산출물 2,167건·공개 JSON 9종 2,909KB (`presentation/credit-report.html`)
- 저서·출판 원고 5종 한·영 10권(2026-12-05~09, 12-09 개정판 합계 **794쪽**): 『AI, 300년 전의 일기를 펼치다』(5부 20장·116쪽)/*The Secret Diaries of Old Joseon*(140쪽) · 『내 책상 위 조용한 천재 비서』(4부 16장·84쪽)/*The Zero-Leak AI Playbook*(96쪽) · 『혼자서 28개 서비스를 만들었다』(10장·66쪽)/*Solo Ship*(50쪽) · 『108만 건의 의심거래, AI로 30분』(10장·76쪽)/*Air-Gapped Finance*(52쪽) · 『43개 국가 기록을 내 AI 비서에게 연결하는 법』(10장·68쪽)/*MCP in the Real World*(46쪽) — 전 10권 epubcheck 5.4.0 오류·경고 0, 권당 삽화 8점. 원고·조판 파일은 비공개 드라이브 폴더, 인용한 수치는 각 PDF와 기획안
- korea-archive-mcp: 문서고 30곳·9개국(공개 페이지 기준), 도구 20종 — 2026-12-05 밤 `d71d77f`·`bd945c9`: 검색 결과 소장기관(상위 6곳+기타)·자료유형(7종·미상 유지) 100% 분포 막대, 다중 키워드 비교표 CSV(UTF-8 BOM·CRLF·RFC4180), 단위 시험 8건 추가(34건)
- archives-restore-kr: 복원 사례 44건 — 2026-12-05 밤 `20923d5`·`4cf528b`·`70fe5ae`: 시대(일제강점기 17건 38.6%·조선시대 12건 27.3%)·재질(종이 38건 86.4%)·기법(복원 22건 50.0%·복원·복제 15건 34.1%) 3축 분포 요약 바와 사례 요약 보고서(.doc) — 2026-12-06 오후 `360c794`·`28a6704`·`af9d19e`·`decb942`: KO/EN 전환(?lang=en·localStorage 기억, 영어 화면에서도 한·영 검색·영문 CSV)과 발주 준비 대시보드(문서 8종 — 사례 보고서·사례 요약·시방서·예산·공법 Q&A·검수 체크리스트·사후관리 매뉴얼·통합 패키지 요약서 · 준비 상태 · A4 인쇄 미리보기)
- global-archive-research-monitor: 2026-12-05 밤 `e7e5f08`: 비교 요약 7행 + 소장국·언어·연대·유형 4표의 비교표 CSV(UTF-8 BOM·CRLF), 대표 자료 KCI·BibTeX·RIS 1클릭 인용 복사(Europeana 레코드 URL·원제) — 2026-12-06 오전 `9f69707`: 소장처 8곳 열람·복제 가이드(#guides)와 수집·활용 계획서(.doc, 16,616B·A4 2.9쪽·9개 절)
- nara-ai-project: 2026-12-06 오전 `7a7c332`: 이관·평가 일정 12건 캘린더(.ics, VALARM 7일·1일 전 24개)와 처리과 인수인계 매뉴얼(.doc, A4 5쪽·25,419B)
- project-eun: 2026-12-06 오전 `825af30`·`8462bb1`: 5단계 발표 대본(.doc, A4 6쪽·Q&A 10문항·KCI 출처 14건)과 기념일 11건(.ics, RRULE YEARLY) — 회귀 42/42 + 신규 53/53 — 오후 `d7c8268`·`b92bc85`: 2005–2025 연대 슬라이더(두 손잡이·방향키·연대 칩)·일곱 칸 요약 바(기간·건수·단계·주요 주제·최다 유형·최다 연도·최대 공백)·연대 비교표와 비교표 CSV, README·목록 CSV·비교표 CSV·KCI·BibTeX·RIS·발표 대본 7파일 연구 요약 패키지(.zip, UTF-8 BOM)
- kofiu-ai-lecture-2026: 2026-12-06 밤 `9834812`·`c7fbdb1`·`98f67d4`·`2cbdc17`(42초 인트로·25주년 6대 지표·FIU 표기·검색 186항목) + `4d2d262`·`da365ec`·`1b47b66`(서브 4종 100.0 A+) — 여덟 쪽 모두 100.0 A+, QA 119/119·126/126·89/89·185/185, 덱 24장 OUT OF BOUNDS 0
- 신규 6종 KO/EN·패키지: `chosen-joseon-lecture` `d5d8ba8` · `korea-records-paper-v20` `3897b82` · `meeting-copilot` `dcb9931` · `discord-ai-assistant` `0f00450` · `openclaw-framework` `b028192` · `socialos` `1209979` — .zip 8,679/8,574B(6파일)·7,702/7,503B·7,249/7,124B·19,771/19,722B·10,693/9,434B·10,259/8,399B(각 5파일), store·UTF-8 플래그 0x0800·BOM, zipfile.testzip()=None
- 기록·공공 A4 브리핑: `project-eun` `6996cd8`(EUN-BRF) · `archives-restore-kr` `f28fac6`(ARC-BRF) · `global-archive-research-monitor` `03e381e`(GAR-BRF) · `open-go-kr-archive` `72be6ad` · `nara-ai-project` `5d4d514` — 모두 Chromium A4 인쇄 1쪽, UTF-8 BOM, 외부 전송 0B
- korea-archive-mcp: 2026-12-07 `128a436`·`7b5ab87`·`a3ab2b0` — foia 0건 표지 확정·NARA 일시 지연 구분·재시도 예산으로 **골든 180케이스 오류 0·경고 0**, `health.yml` v5.2 `ef74e65`; 2026-12-06 밤 `ef0af43`·`fa1a750` — WAF 판별·캐시 폴백 보강(골든 177 ✅·3 ⚠️·0 ❌·0 ⛔, run 47634553010), NEDB WAF 단위 19단언, 콘솔 43채널 헬스체크 CSV 4,969B·43행과 비교 요약서 .doc 12,072B
- 고문서·마켓 A4 1장 브리핑: `archive-tools` `5f3627a`·`349a97f` — 체험실·전시관 원클릭 「🖨 A4 1장 브리핑」, 체험실 EP.145#1 KO 10,042B·EN 9,909B·두 문서 비교 11,014B·전시관 5건 10,907/10,599B, 모두 1쪽·UTF-8 BOM·내려받는 동안 외부 요청 0건, 계약 검사 166/166 · `korea-archive-marketplace` `9f18741`·`8015609` — `#savings` 「📄 브리핑 내려받기」, 기관 규모·월 건수·담당자 연동 7절 A4 1쪽, KO 9,573B·EN 9,194B, 보안·개인정보 29항목, 6면 24조합 넘침 0·콘솔 0, 45/45 읽기 전용
- kofiu-ai-lecture-2026: 2026-12-06 오전 `9cf8089`: 프롬프트 12종 워크북(#workbook, 부서 6 × 난이도 3)과 Q&A 21문항(.doc, A4 16쪽) — 신규 119/119, 하네스 417/417
- open-go-kr-archive: 2026-12-05 밤 `aacafe3`·`71a5d79`: 「정보공개법」 제18조 이의신청서(.doc, 시행규칙 별지 제9호서식 구성·30일 기한 D-day), 청구서·이의신청서 공용 기관 유형 프리셋(중앙부처·교육청·지자체)
- insta-carousel-skill: 2026-12-06 오후 `3759a7d`(v1.2.0): 실제 프로젝트 7종 프리셋 갤러리(표지는 빌더가 그린 1080×1080 결과), 풀패키지 .zip(PNG 전 장·carousel.json·캡션·출처·복사용 CSV·인스타/링크드인/스레드/블로그 원고 4종·기획안 .doc·발행 일정 .ics·README — 8장 세트 19파일, store·UTF-8 플래그 0x0800), 카드별 실시간 자가진단 배지(대비·여백·글자수·통과 점수)
- 공공AX 언컨퍼런스 2026: 참가번호 UC137, 발제 주제 2건 등록(세션 편성은 12-11 발표 예정)
- Be My Agent Builder v1.0: 2026-12-04 18:05 KST 배포·운영 중 — `archive-tools-7cf830.agent.be-myagent.ai`(`/health` 무인증 200), MCP 도구 13종(읽기 전용), 대표 질의 10건 실호출 모두 성공·평균 16.7초, 공식 시연 영상 4분 14초(Google Drive 공개 링크)
- 바이브 코딩 페스타 2026: 2작품 접수(접수증 16:06·16:10) — ① `fe_1c36641e…` ② `fe_402744d1…`. 2026 비 마이 에이전트 MCP 공모전 접수번호 0381

## 52~56번째 전시 — 오늘 만든 해커톤·글로벌 5점 (2026-12-09 아침)

오늘 새로 만든 다섯 점을 걸었습니다. G1에 셋(법령 비교·판독 데스크·권리 안내소), G2에 둘(Provenance for Jira·기록지기)이고,
셋은 주소가 열리는 웹사이트, 둘은 아직 배포 전이라 **저장소와 검증 기록**으로 겁니다(카드 배지 `REPO`).

- **52 `morocco-records-law-compare` — 모로코 법령 비교 스튜디오** (`https://changgi.github.io/morocco-records-law-compare/`, MIT)
  모로코 「기록물에 관한 법률」 제69-99호 **41조**와 시행령 제2-14-267호 **26조**를 조문 단위로 읽고, 튀니지·알제리·한국·일본·중국과
  **20개 쟁점 × 6개국**으로 대조합니다. 4국 15항목 대조, 프랑스어 원어 기준 용어 24건, 생산연도로 30·60·100년 공개 연도를 계산하는 공개 시계.
  데이터 무결성 **D1~D8 8/8 PASS**, KO/EN 두 벌·조문 딥링크(`#art-16`), 외부 CDN 0·서버 전송 0.
- **53 `reading-desk` — 판독 데스크** (`https://changgi.github.io/reading-desk/`, MIT · Open Agentic Web MVP 0.3)
  726건 공개 고문서 중 한 장을 올려 판독·번역·해제를 나란히 읽고, 빈칸(□) 후보는 공개 MCP(`curation_lacuna`)가 근거·신뢰도와 함께
  **가설로만** 돌려줍니다. 인용을 모아 카드를 조립하고, 소장처 이용 조건은 다른 출처의 짝 사이트 에이전트에 물어 기록하며,
  확정할 때 SHA-256 해시로 앞 봉인에 잇습니다. 사이트 액션 **7종**(확정 1종만 되돌릴 수 없음)·에이전트 **3**·단위 시험 **12/12**.
  커뮤니티 PR은 `cognizant-ai-labs/agentic-web#174`(open)입니다.
- **54 `holding-rights` — 소장처 권리 안내소** (`https://holding-rights.vercel.app/`, MIT)
  소장처 **7곳**의 이용 조건과 출처 표기를 게시하고, 다른 출처의 에이전트가 그 조건을 규칙으로 적용해 답합니다. 텍스트는 출처를 밝히면
  CC BY 4.0, 이미지는 소장처 동의가 필요하다는 판정을 **코드**가 내리고 모델은 이유만 설명합니다. 게시하지 않은 124곳(데이터셋 131곳)도 숨기지 않습니다.
  사이트 액션 3종·단위 시험 **7/7**, 판독 데스크의 교차 출처 피어입니다.
- **55 `provenance-records-for-jira` — Provenance for Jira** (`https://github.com/changgi/provenance-records-for-jira`, MIT · Codegeist 2026)
  Jira 이슈를 보존기간표에 맞춰 분류하고 폐기 가능 여부를 근거 조문과 함께 계산합니다. 법적 보류·기간 전 파기는 거부하고, 결정은 규칙을 인용한
  이슈 댓글과 해시 사슬 감사 원장에 남깁니다. 같은 **9개 작업**을 `rovo:mcp` 도구·에이전트·스킬로도 노출합니다. 테스트 **17/17**, 7건 레코드 프리뷰.
  Forge 배포는 Atlassian 계정 단계로 남아 있어 카드에서 `REPO`로 표시합니다.
- **56 `archive-keeper` — 기록지기** (`https://github.com/changgi/archive-keeper` · 2026 LangChain Personal Agent Hackathon)
  기록관의 하루 **7건**을 대신 읽어 결재 요청서·변경점 ICS·체크리스트·회신 초안을 만들고, 메일 발송과 일정 확정은 사람의 승인 관문을 통과해야 합니다.
  Deep Agents(Python) + LangSmith run tree 형식 trace, 도구 **16**, 규칙 테스트 **11/11**. 코드 라이선스는 저장소 소유자 문의입니다.

- 썸네일은 52~54 라이브 화면을 **960×604**로 캡처(공통 내비 칩 제거), 55는 **설치한 Jira(one-atlas-aoyb)의 실제 패널 화면**(HRM-03 분류·기한 2033-12-08, 1920×945에서 16:10으로 잘라 960×604),
  56은 시연 영상(`docs/기록지기_시연영상.mp4`) 40초 프레임에서 16:10으로 잘라 **960×604 WebP**로 만들었습니다.
- 카드·`hub/catalog.json`(56건)·`hub/hub-nav.js` 세 곳에 같은 주소로 넣고, 개수 표기(51 → 56)와 군·분야 칩 개수
  (G1 10 → 13, G2 13 → 15, 기록·고문서 13 → 15, 공공·법령 7 → 8, 해외·연구 7 → 8, AI·에이전트 6 → 7)를 함께 맞췄습니다.
- `?lang=ko|en#w-<slug>` 원클릭 딥링크·「이 작품 링크 복사」는 카드에 `data-share-slug`만 붙이면 그대로 동작합니다.
- 검증(2026-12-09 09:42~09:46 KST, 라이브): 56개 주소 **HTTP 200 56/56** · 전시장 56장·`catalog.json` 56건·`hub-nav` 56건 1:1 ·
  `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12 OK** · `ui-craft strict` **12/12 PASS 100.0** · 390px 넘침 0px ·
  EN 딥링크 5종 카드 인뷰 + 클립보드 `?lang=en#w-<slug>` · `/hub/` 56점(G1 13·G2 15·G3 12·G4 14·G5 2).
- 검증(2026-12-09 11:28~11:45 KST, 06 자격·수료 반영 후 — `0d21052`): 56개 주소 **HTTP 200 56/56** · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12** ·
  `ui-craft strict` **6면 전부 100.0 A+(core 6/6 · ext 9/9)** · 390px 넘침 0px · 콘솔 오류 0 · 자격 확대 보기 4장(키보드 ← → · ESC) ·
  공개 검증 3주소 라이브 200(OpenAI Accredible·Claude Academy verify·Google Skills 공개 프로필).
- 판독 데스크·소장처 권리 안내소는 Open Agentic Web 규격(외부 요청 0)을 지키려고 공통 내비(`hub-nav.js`)를 넣지 않았습니다 —
  두 사이트에는 우하단 `제품군 · 80`가 없고, 나머지 사이트와 전시장·`/hub/`에서만 같은 목록을 씁니다.

## 57~58번째 전시 — 인용 준비도·답사 동선 2점 (2026-12-09 낮)

F그룹 신규 2종을 G4에 걸었습니다. 둘 다 정적 페이지(GitHub Pages), 서버 없음, KO/EN 전환(`?lang=en`), 외부 CDN 0입니다.

- **57 `citeready` — CiteReady, 인용될 준비가 되었나** (`https://changgi.github.io/citeready/`, MIT)
  문서가 생성형 엔진에 인용될 준비가 됐는지 **여덟 신호**로 채점합니다 — 직접 인용 20 · 수치 16 · 출처 식별자(DOI·ISBN·ISSN·NAID·관리번호) 18 ·
  문단 밀도 12 · 키워드 반복 10(반복은 **감점**) · 질문형 구조 10 · 정의·범위 8 · 저자·기관·날짜 6, 모호한 표현·근거 없는 단정은 감점.
  점수와 함께 **확인하지 못한 것**과 점수를 가장 많이 잃은 세 곳을 돌려주고, 조건이 붙은 문장·Markdown·CSV·인쇄로 내보냅니다.
  단위 테스트 **32**, Playwright **26/26**, 라이브 실조작 **11/11**, 표본 점수 97.0 A+(1,173자) / 7.0 F(999자) — 표본은 전부 가상입니다.
  "GEO는 가시성 최적화이지 진실성 보장이 아니다"를 화면 06 규칙에 그대로 적었습니다.
- **58 `fieldwalk` — Fieldwalk, 답사 하루의 순서** (`https://changgi.github.io/fieldwalk/`, MIT)
  답사 지점(이름·위도·경도·체류분)을 붙여넣으면 최근접 이웃 + **2-opt**(출발점 고정·동점은 입력 순서)로 방문 순서를 정하고,
  haversine 대권거리 · 16방위 · 이동 시간(거리 × 우회계수 **1.35** ÷ 평균 속도) · 하루 한도(기본 420분) 일정 · **1000×620 SVG 도해**를 만듭니다.
  첫 지점까지의 이동은 세지 않고 개관 시간은 모른다고 화면과 보고서에 적습니다. Markdown·CSV·인쇄 내보내기.
  단위 테스트 **41**, Playwright **28/28**, 라이브 실조작 **12/12**, 6곳 표본 17.1km(직선)·23.1km(우회)·79분·2일.

- 썸네일은 두 앱의 라이브 1920px 화면 상단 1,920×1,208을 16:10으로 잘라 **960×604 WebP**로 만들었습니다(25.5KB·19.8KB).
- 카드·`hub/catalog.json`(58건)·`hub/hub-nav.js`(58건) 세 곳에 같은 주소로 넣고, 개수 표기(56 → 58)와 칩 개수(G4 14 → 16, 기록·고문서 15 → 16, 개발·도구 10 → 11)를 함께 맞췄습니다.
- `assets/i18n-en.js`는 속성(aria-label·alt·placeholder·title) 사전이라, 이번 두 카드가 새 속성 문자열을 만들지 않아 고칠 항목이 없습니다(공유 단추 이름표는 `share-link.js`가 언어별로 채웁니다).
- 검증(2026-12-09 12:34~12:41 KST, 라이브 — `6316045`): 58개 주소 **HTTP 200 58/58** · 전시장 58장·`catalog.json` 58건·`hub-nav` 58건 1:1 ·
  `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12 · P0/P1 0건** · `ui-craft strict` **12/12 PASS 100.0**(core 6/6 · ext 9/9) ·
  1920/390 넘침 **0px** · 콘솔 오류 **0** · EN 카드에 보이는 국문 **0**(KO 7 ↔ EN 7) · 딥링크 4종(`?lang=ko|en#w-citeready|fieldwalk`) 카드 인뷰·테두리 표시·썸네일 960px 로드,
  `/hub/?lang=en#w-fieldwalk` 동일. 원본: `verify-1209-58/`(감사 JSON·MD, 스크린샷 12장).

## 59~60번째 전시 — 원고 정합 교정대·연수 시간 설계 2점 (2026-12-09 오후)

G그룹(Claude 백업 미회수 목록) 자산 2종을 제품화해 걸었습니다. 둘 다 정적 페이지(GitHub Pages), 서버 없음, KO/EN 전환(`?lang=en`), 외부 CDN 0입니다.

- **59 `proofmark` — Proofmark, 같은 값이 두 번 다르게 적히지 않았나** (`https://changgi.github.io/proofmark/`, MIT · G4 · 기록·고문서)
  원고를 붙여넣으면 **여덟 신호**로 같은 값이 두 번 다르게 적힌 자리를 찾습니다 — 표 합계 18 · 수치 대조 16 · 용어 표기 14(한글 자모를 풀어
  순서가 뒤바뀐 표기, ‘우너칙’) · 되풀이 12(4-gram Jaccard ≥ 0.82) · 상호참조 12 · 장 번호 10 · 문장부호 10 · 숫자 표기 8.
  등급 A+ ≥90 … F, 200자 미만은 50점 이하로 제한. 고칠 자리는 원문 수치를 그대로 둔 채 빨간 표시(`<mark>`)와 「고침」 문단을 붙인
  수정본으로 돌려주고 Markdown·CSV·인쇄로 내보냅니다. 표본 42.0 F(발견 14건) · 100.0 A+(발견 0건)로 척도를 고정.
  단위 테스트 **23**, Playwright **28/28**, 라이브 실조작 **14/14**, 붙여넣은 원고는 어디로도 가지 않습니다.
- **60 `rundown` — Rundown, 4시간 연수, 시간은 어디로 갔나** (`https://changgi.github.io/rundown/`, MIT · G3 · 개발·도구)
  세션(이름·분·방식·목표)과 시작·종료 시각을 넣으면 세션마다 시작–종료를 누적해 계산하고, **여덟 신호**로 하루가 맞는지 판정합니다 —
  시간 정합 20 · 실습 비율 14 · 연속 강의 14 · 휴식·점심 12 · 목표 커버 14 · 배분 균형 8 · 마무리 8 · 입력 10.
  진행표(시각·방식·목표) · 비례 타임라인 · 다음 세션을 잇는 사회자 대본 · 조건이 붙은 보고서 7문장 · CSV를 만듭니다.
  실습 30%·연속 50분·휴식 90분 기준값은 **이 도구가 정한 실무 기준이며 법정 기준이 아니라고** 화면에 적었습니다.
  표본 넘치는 안 43.0 F(고칠 곳 14건) · 균형이 맞은 안 100.0 A+. 단위 테스트 **32**, Playwright **32/32**, 라이브 실조작 **17/17**.

- 썸네일은 두 앱의 라이브 1920×1208 화면(표본을 넣은 상태)을 16:10으로 잘라 **960×604 WebP**로 만들었습니다(25.7KB·29.0KB).
- 카드·`hub/catalog.json`(60건)·`hub/hub-nav.js`(60건) 세 곳에 같은 주소로 넣고, 개수 표기(58 → 60)와 칩 개수(G3 12 → 13, G4 16 → 17, 기록·고문서 16 → 17, 개발·도구 11 → 12)를 함께 맞췄습니다.
- **저서 794쪽 전면 동기화** — `books.html`의 차례·쪽수를 12.09 개정판 A4 조판 PDF **책갈피에서 다시 뽑아** 목차가 4쪽 어긋나던 것을 없앴습니다(장마다 +1~+9쪽으로 달라 그대로 +4를 더하면 안 됩니다).
  10권 쪽수 116·140·84·96·66·50·76·52·68·46 = **794쪽(한 410 · 영 384)**, JSON-LD `numberOfPages`·사실 띠·권별 지표·ISBN/등록 현황 문구까지 함께 고쳤고,
  `public-ax.html`·`retro-2026.html`·`assets/portfolio-summary.js`·`assets/books.js`·`index.html`의 649 표기도 794로 바꿨습니다.
- 검증(2026-12-09 14:11~14:16 KST, 라이브 — `94883fc`): 카탈로그 **60/60 HTTP 200**(저장소 59/59) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12 · P0/P1 0건** ·
  `ui-craft strict` **6면 전부 100.0(core 6/6 · ext 9/9)** · 1920/390 넘침 **0px** · 콘솔 오류 **0** · EN 카드에 보이는 국문 **0** ·
  딥링크 4종(`?lang=ko|en#w-proofmark|rundown`) 카드 인뷰·`is-share-target` 표시·썸네일 960px 로드, `/hub/?lang=en#w-proofmark|rundown` 동일.
  원본: `deliverables/portfolio-60-20261209/`(감사 JSON·MD, 스크린샷 12장, catalog-http.json).

## 61~62번째 전시 — 노트 연결 지도·표→그래프 적합 2점 (2026-12-09 밤)

H그룹(Claude 백업) 자산 2종을 제품화해 걸었습니다. 둘 다 정적 페이지(GitHub Pages), 서버 없음, KO/EN 전환(`?lang=en`), 외부 CDN 0입니다.

- **61 `vaultcheck` — Vaultcheck, 내 노트는 서로를 찾아갈 수 있나** (`https://changgi.github.io/vaultcheck/`, MIT · G4 · 기록·고문서)
  노트 묶음(옵시디언·노트 앱·마크다운 폴더)을 파일로 고르거나 `=== 노트이름.md ===` 줄로 붙여넣으면 링크를 세어 **여덟 신호**로
  100점을 매깁니다 — 형식 10 · 링크 20 · 고아 16 · 흐름 14 · 밀도 12 · 이름 10 · 태그 10 · 도달 8. 등급 A+ ≥90 … F, 노트가 하나뿐이면 40 이하로 제한.
  끊긴 링크에는 선을 긋지 않는 결정적 방사형 연결 지도, 노트별 들어옴·나감·태그·상태, 오늘 고칠 세 가지, 조건이 붙은 문장 7개·CSV·인쇄를 만들고,
  입구 노트(`00-`·`index`·`home`·MOC)는 허브 독점에서 뺍니다. 표본 21노트 **53.5 D(발견 25건)** · 14노트 **100.0 A+** 로 척도를 고정.
  단위 테스트 **26**, Playwright **30/30**, 라이브 실조작 **19/19**, 붙여넣은 노트는 어디로도 가지 않습니다.
- **62 `chartcheck` — Chartcheck, 이 표에 이 그래프가 맞나** (`https://changgi.github.io/chartcheck/`, MIT · G4 · 개발·도구)
  표를 붙여넣으면 모양을 읽어 **여덟 신호**로 100점을 매기고 권장 유형을 고릅니다 — 해석 16 · 적합 18 · 0 기준 14 · 조각 8 · 간격 12 · 축·단위 12 · 요약 10 · 라벨 10.
  차트 라이브러리 없이 SVG로 직접 그리고(가로 막대는 0 기준·음수 양방향, 선은 실제 시간 간격, 원형은 조각 합이 맞을 때만),
  축을 자를 때 큰 두 값의 차이가 몇 배로 보이는지 이 표의 숫자로 계산해 적습니다. 표본 **58.6 D(발견 6건, 유형 점수 선 28·막대 70·원형 0·점 26)** · **100.0 A+**.
  단위 테스트 **28**, Playwright **32/32**, 라이브 실조작 **19/19**.

- 썸네일은 Vaultcheck 라이브 연결 지도(1920×1155)와 Chartcheck 라이브 첫 화면(1920×1080)을 16:10으로 잘라 **960×604 WebP**(14.1KB·29.2KB)로 만들었습니다.
- 카드·`hub/catalog.json`(62건)·`hub/hub-nav.js`(62건) 세 곳에 같은 주소로 넣고, 개수 표기(60 → 62)와 칩 개수(G4 17 → 19, 기록·고문서 17 → 18, 개발·도구 12 → 13)를 함께 맞췄습니다.
  `catalog.json` 62건은 schema v1.0(jsonschema) 검증을 통과했습니다.
- **CiteReady 태그 정합** — 표시 태그가 `개발·도구`인데 `data-field="doc"`이던 카드를 `기록·고문서`로 바로잡아, 분야 칩(기록·고문서 17 → 18)과 카드 표시가 같아졌습니다.
- **저서 미리보기 5장 동기화** — 12.09 개정판(`work/bookk-revised-20261209`)이 각 장 첫머리에 넣은 실화면·도판 5점
  (1권 채제공 초상 · 4권 무전송 분석기 2장 · 5권 43채널 도식·검색 화면)을 KO/EN 미리보기의 같은 자리에 같은 캡션·출처로 넣었습니다(WebP 6장 신규).
  긴 출처는 `.credit.long`으로 줄바꿈하고, 세로 도판은 `.plate-tall`로 높이를 제한합니다. 2026-12-08 날짜의 이력서·경력기술서 PDF는 건드리지 않았습니다.
- 검증(2026-12-09 14:37~14:40 KST, 라이브 — `1d3abe8`): 카탈로그 **62/62 HTTP 200**(저장소 61/61) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12 · P0/P1 0건** ·
  `ui-craft strict` **6면 × KO/EN 12/12 PASS 100.0**(core 6/6 · ext 9/9) · 1920/390 넘침 **0px** · 콘솔 오류 **0** · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-vaultcheck|chartcheck`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390), `/hub/?lang=ko|en#w-vaultcheck|chartcheck` 동일.
  원본: `deliverables/portfolio-62-20261209/`(감사 JSON·MD, 스크린샷, catalog-http.json, deeplink.json).

## 63~64번째 전시 — 접속기록 월 점검·게재 권리 대장 2점 (2026-12-09)

I그룹(Claude 백업) 자산 2종을 제품화해 걸었습니다. 둘 다 정적 페이지(GitHub Pages), 서버 없음, KO/EN 전환(`?lang=en`), 외부 CDN 0입니다.

- **63 `auditrail` — Auditrail, 한 달 접속기록, 이상한 하루만 남긴다** (`https://changgi.github.io/auditrail/`, MIT · G4 · 개발·도구)
  접속기록(CSV/TSV)을 붙여넣으면 한 달을 **여덟 신호**로 점검합니다 — 대량 내려받기(한 사람 50건 초과) · 심야 관리자 작업(22~06시) · 반복 접근 거부(20건 초과) · 퇴사·휴직 계정 · 야간·주말 편중 · 기록 공백(5일 연속·기간 20일 미만) · 삭제·파기 · 연속 실패 뒤 성공(5회).
  점수보다 먼저 확인할 자리를 **행 번호·사람·건수**로 남기고, 하루 띠·사람별 표·오늘 확인할 세 가지, 결재에 붙일 **월 점검 조서 문장**·CSV를 만듭니다.
  50건·20건·5일·5회 같은 값은 법령이 아니라 이 도구가 정한 실무 기준이라고 화면·README에 적었습니다.
  표본 310건(가상 기관 「한빛시 기록원」) **50.2 F(발견 9건)** · 조용한 달 147건 **100.0 A+** 로 척도를 고정. 단위 테스트 **61**, Playwright **29/29**.
- **64 `rightmark` — Rightmark, 이 기록, 실어도 되는가** (`https://changgi.github.io/rightmark/`, MIT · G4 · 기록·고문서)
  자료 대장(번호·소장처·식별자·제목·취득일·취득경로·권리·인용조건·신뢰도)과 관계 목록을 넣으면 **여덟 신호**로 100점을 매깁니다 — 권리 불명 · 식별자 없음 · 출처 사슬 단절 · 인용 조건 누락 · 취득일 · 신뢰도 부분 · 중복 · 관계 무결성.
  판정은 **공개 가능·조건부·문의 필요·보류** 네 갈래로 나누고, 소장처별로 무엇을 물을지(게재 허락·출처 표기·2차 배포·원본 제공) 묶은 **게재 허락 문의 목록**과 점검 조서·CSV를 만듭니다.
  권리자의 실제 허락과 공표되지 않은 계약 조건은 판정하지 못한다고 화면에 적었습니다.
  표본 14건·소장처 13곳·관계 8건 **53.2 F(발견 8건)** · 정리된 대장 6건 **100.0 A+**. 단위 테스트 **66**, Playwright **31/31**.

- 썸네일은 두 사이트의 라이브 첫 화면(1920×1080)을 16:10으로 잘라 **960×604 WebP**(37.0KB·40.0KB)로 만들었습니다.
- 카드·`hub/catalog.json`(64건)·`hub/hub-nav.js`(64건) 세 곳에 같은 주소로 넣고, 개수 표기(62 → 64)와 칩 개수(G4 19 → 21, 기록·고문서 18 → 19, 개발·도구 13 → 14)를 함께 맞췄습니다.
  `catalog.json` 64건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함).
- 이전 확장에서 남아 있던 표기 4건도 함께 바로잡았습니다 — 히어로 **「쉰여덟 점 → 예순네 점」**(EN "Fifty-eight → Sixty-four"), 히어로 옆 **「47점, 지금 열림 → 64점」**, 사실 띠 **「라이브 서비스 47 → 64」**, A4 요약서 라벨 **「58 works → 64 works」**(국문 62 → 64개 작품).
- 검증(2026-12-09 14:55~14:59 KST, 라이브 — `3306893`): 카탈로그 **64/64 HTTP 200**(저장소 63/63) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12 · P0/P1 0건**(P2 제안 8건 — 4면 × KO/EN) ·
  `ui-craft strict` **6면 × KO/EN 12/12 PASS 100.0**(core 6/6 · ext 9/9) · 1920/390 넘침 **0px** · 콘솔·페이지 오류 **0** · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-auditrail|rightmark`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390), `/hub/?lang=ko|en#w-auditrail|rightmark` 동일.
  원본: `deliverables/portfolio-64-20261209/`(감사 JSON·MD, 스크린샷, catalog-http.json, deeplink.json).

## 65~66번째 전시 — 파일 무결성·자막 읽기 속도 2점 (2026-12-09 밤)

J그룹(Claude 백업) 자산 2종을 제품화해 걸었습니다. 둘 다 정적 페이지(GitHub Pages), 서버 없음, KO/EN 전환(`?lang=en`), 외부 CDN 0입니다.

- **65 `fixity` — Fixity, 받은 파일, 원본 그대로인가** (`https://changgi.github.io/fixity/`, MIT · G4 · 기록·고문서)
  이관받은 폴더를 그대로 끌어놓으면 파일마다 **여덟 신호**를 세고, 확인할 파일을 **번호와 함께** 남깁니다 — 머리 시그니처로 유형·인코딩 판별 · 확장자 위장(선언과 실제 바이트 불일치) · PDF `%%EOF`·PNG `IEND`·JPEG EOI·ZIP 중앙 디렉터리 같은 꼬리 잘림 · 0바이트·형식별 최소 크기 미만 · WebCrypto SHA-256 대장 대조(일치·불일치·폴더에 없음·대장에 없음) · 같은 해시가 두 이름 이상인 중복 · NFD 자모 분리·겹낱자·제어문자 같은 이름 위생 · 실행·이중 확장자·매크로 문서.
  점수·여덟 축 → 발견(파일 번호) → 머리 16바이트 띠 → 파일별 표 → 오늘 확인할 세 가지 → **무결성 점검 조서 문장**·CSV·Markdown으로 이어지고, PDF 페이지 순회·이미지 전체 디코딩 같은 심층 검사는 브라우저에서 하지 않는다고 화면·README에 적었습니다.
  손볼 묶음(10개 파일, 합성 바이트) **45.2 F(발견 13)** · 정리된 묶음 **100.0 A+**. 단위 테스트 **21**, Playwright **32/32**, 라이브 실조작 **18/18**.
- **66 `captioncheck` — Captioncheck, 자막은, 읽히는 속도로** (`https://changgi.github.io/captioncheck/`, MIT · G4 · 개발·도구)
  SRT·WebVTT를 그대로 넣으면 자막마다 **여덟 신호**를 세어 번호와 함께 짚습니다 — 읽기 속도(공백 제외 글자 ÷ 표시 시간, 한국어 8자/초) · 줄 길이 20자 · 두 줄 · 표시 시간 0.8초 이상·1.0초 권장·7초 이하 · 겹침·시간 역순·길이 0 · 자막 사이 0.08초 · 두 줄 균형 35% · 빈 자막·겹공백·말줄임 반복·겹낱자 같은 문장 표기.
  점수·여덟 축 → 발견(자막 번호) → 영상 길이를 가로축으로 삼은 **리듬 띠** → 자막별 표 → 오늘 고칠 세 가지 → **규격 점검 조서**·CSV·Markdown, 그리고 긴 줄을 두 줄로 나누고 1초 미만 자막을 다음 자막을 침범하지 않는 만큼 늘리고 겹친 끝을 당기고 빈 자막을 뺀 **고친 SRT 사본**까지 만듭니다. 말을 줄이거나 번역을 고치지 않는다고 화면에 적었고, `?lang=en`이면 English 기준(15자/초·42자/줄)으로 판정합니다.
  손볼 자막(14개) **29.2 F(발견 19)** · 고친 뒤 **44** · 정리된 자막 **100.0 A+**. 단위 테스트 **17**, Playwright **32/32**, 라이브 실조작 **18/18**.

- 썸네일은 두 사이트의 라이브 첫 화면(1920×1208)을 1/2로 줄인 **960×604 WebP**(30.0KB·22.4KB)입니다.
- 카드·`hub/catalog.json`(66건)·`hub/hub-nav.js`(66건) 세 곳에 같은 주소로 넣고, 개수 표기(64 → 66)와 칩 개수(G4 21 → 23, 기록·고문서 19 → 20, 개발·도구 14 → 15)를 함께 맞췄습니다.
  `catalog.json` 66건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함).
- 이전 확장에서 남아 있던 표기도 함께 바로잡았습니다 — 히어로 **「예순네 점 → 예순여섯 점」**(EN "Sixty-four → Sixty-six works"), 라이브 확인 띠 **「예순네 주소 → 예순여섯 주소」**, 사실 띠·A4 요약서 라벨, `/hub/` G4 칩 정적 값(17 → 23).
- 검증(2026-12-09 15:16~15:21 KST, 라이브 — `7575e39`): 카탈로그 **66/66 HTTP 200**(저장소 65/65) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12 · P0/P1 0건** ·
  `ui-craft strict` **6면 × KO/EN 12/12 PASS 100.0** · 1920/390 넘침 **0px** · 콘솔·페이지 오류 **0** · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-fixity|captioncheck`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390), `/hub/?lang=ko|en#w-fixity|captioncheck` 동일.
  원본: `deliverables/portfolio-66-20261209/`(감사 JSON·MD, 스크린샷 12장, catalog-http.json, deeplink.json).

## 67~68번째 전시 — 패키지 점검·회의 결정 이행 2점 (2026-12-09)

K그룹에서 라이브 배포·100.0 A+ 검증을 마친 2종을 그대로 걸었습니다. 둘 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0입니다.

- **67 `packcheck` — Packcheck, 적어 둔 파일과 실제로 든 파일** (`https://changgi.github.io/packcheck/`, MIT · G4 · 개발·도구)
  `manifest.json`과 파일 목록(`find . -type f`·`git ls-files`)을 붙여넣으면 **여덟 신호**로 대조합니다 — 선언한데 없는 파일(대소문자만 다른 후보까지) · 선언하지 않은 파일 · 제출 메타 요건(이름 형식·버전 x.y.z·설명 30~200자·태그 3~10개·작성자·작성일·라이선스) · 진입점과 형식 · 비밀값·개인정보 흔적(`.env`·`id_rsa`·키 확장자 이름, 키 모양·전화번호·주민번호) · 파일 이름 위생(공백·한글·역슬래시·앞뒤 공백·100자 초과 경로·대소문자만 다른 경로) · 무게와 남은 파일(`node_modules`·`dist`·캐시·OS 찌꺼기·복사본·파일 60개 초과) · 설명·사용 예·라이선스(README·LICENSE·`examples/`·CHANGELOG).
  점수·여덟 축 → 요건표 → 발견 → 폴더별 대조 → 파일 한 줄씩 → **오늘 고칠 세 가지** → CSV·Markdown·인쇄 PDF로 이어집니다. 파일 내용은 열지 않고 이름과 manifest 본문으로만 비밀값을 찾는다고, 이 도구의 기준이 특정 스토어·기관 규정을 대신하지 않는다고 화면에 적었습니다.
  손볼 곳이 많은 패키지 **50.0 F(발견 15묶음·22곳)** · 정리된 패키지 **100.0 A+**. 단위 테스트 **26**(`vitest` 실측), Playwright **31/31**.
- **68 `carryover` — Carryover, 결정은 다음 회의로 이어졌나** (`https://changgi.github.io/carryover/`, MIT · G4 · 기록·고문서)
  회의록의 결정 대장을 붙여넣으면 **여덟 신호**를 셉니다 — 기한이 지난 미이행(30일 초과는 높음) · 담당 없는 결정 · 기한 없는 결정 · 결정 없는 안건(미정·추후) · 세 회의 이상 이월·완료 뒤 되돌아감 · 완료인데 산출물 없음 · 오래된 보류(여러 회의 지속·기한 초과) · 읽지 못한 날짜·모르는 상태·같은 회의의 같은 안건.
  회의·안건·결정·담당·기한·상태·산출물 일곱 열을 머리글 이름으로 찾아 읽고(순서 자유), 점수·여덟 축 → 발견 → **회차별 막대** → 안건 카드 → 이행 점검표 → **다음 회의에 올릴 안건 후보** → CSV·Markdown·인쇄 PDF로 이어집니다. 결정의 내용이 옳았는지·담당이 실제로 일했는지는 판정하지 않고, 회의록 본문(발언·논의)은 읽지 않는다고 화면에 적었습니다.
  손볼 곳이 많은 회의록 **54.2 F(발견 11묶음·26곳)** · 정리된 회의록 **100.0 A+**. 단위 테스트 **32**(`vitest` 실측), Playwright **31/31**.

- 썸네일은 두 사이트의 라이브 첫 화면(1920×1208)을 1/2로 줄인 **960×604 WebP**(29.0KB·32.0KB)입니다. 화면은 G4 · 개발·도구(Packcheck) · G4 · 기록·고문서(Carryover)로 배치했습니다.
- 카드·`hub/catalog.json`(68건)·`hub/hub-nav.js`(68건) 세 곳에 같은 주소로 넣고, 개수 표기(66 → 68)와 칩 개수(G4 23 → 25, 기록·고문서 20 → 21, 개발·도구 15 → 16)를 함께 맞췄습니다. `catalog.json` 68건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함).
- 검증(2026-12-09 15:29~15:33 KST, 라이브 — `a7f34f8`): 카탈로그 **68/68 HTTP 200**(저장소 67/67) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12** ·
  `ui-craft strict` **12/12 PASS 100.0** · 1920/390 넘침 **0px** · 콘솔·페이지 오류 **0** · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-packcheck|carryover`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390), `/hub/?lang=ko|en#w-packcheck|carryover` 동일 · `/hub/` 카드 68장·칩 13/15/13/25/2 일치.
  원본: `deliverables/portfolio-68-20261209/`(감사 JSON·MD 2벌, 스크린샷 18장, catalog-http.json, deeplink.json, uicraft-live.json).
- 히어로 「예순여섯 점」→「예순여덟 점」(EN "Sixty-six → Sixty-eight works"), 갤러리 제목·부제, 라이브 확인 띠 「예순여섯 주소 → 예순여덟 주소」, 사실 띠·A4 요약서 라벨, `/hub/` G4 칩 정적 값(23 → 25)도 함께 동기화했습니다.

## 69~70번째 전시 — 만족도 판정·처리방침 신구대조 2점 (2026-12-09)

L그룹에서 라이브 배포·100.0 A+ 검증을 마친 2종을 그대로 걸었습니다. 둘 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0입니다.

- **69 `topbox` — TopBox, 설문 한 장에서 만족도 판정을 꺼낸다** (`https://changgi.github.io/topbox/`, MIT · G4 · 개발·도구)
  설문 응답 표(CSV·TSV)를 붙여넣으면 문항마다 **Top-2 Box**(만족·매우 만족의 비율) · **Top Box** · **NSS** · **100점 환산**을 세고, 추천 의향 열이 있으면 **NPS**(9~10점 추천자 − 0~6점 비판자)까지 계산합니다. **일렬 응답**(문항 6개 이상에 같은 값) · 같은 응답 · **지나치게 빠른 응답**(소요시간 중앙값의 30% 미만, 최소 5초) · **무응답 과다 행**을 행 번호와 함께 남겨 원자료에서 확인하게 합니다. 점수(문항 충족 40 · 표본 20 · 응답 성실 20 · 완결 20)와 네 축 → 문항표 → 응답 품질 → **오늘 고칠 세 가지** → 보고서 문장 → CSV·Markdown·인쇄 PDF로 이어집니다. 응답자가 모집단을 대표하는지, 만족이 실제 성과로 이어졌는지는 판정하지 않는다고 화면에 적었습니다. 손볼 곳이 많은 과정 **62.2 D(목표 미달 7문항)** · 잘 마련된 과정 **99.2 A+**. 단위 테스트 **33**(`vitest` 실측), Playwright **34/34**.
- **70 `noticewatch` — NoticeWatch, 두 판을 겹쳐 놓으면 빠진 조항이 보인다** (`https://changgi.github.io/noticewatch/`, MIT · G4 · 기록·고문서)
  개인정보처리방침의 개정 전·후 두 판을 붙여넣으면 제목이 같거나 **55% 이상 비슷한 조항**을 짝지어 문장 단위로 맞대고, 바뀐 문장을 **추가(초록)·삭제(빨강)**로 표시합니다. 조항이 통째로 사라지면 삭제, 새로 생기면 신설로 세고(번호만 바뀐 것은 변경으로 세지 않음), 수집·제공·보유가 늘면 **강화**·삭제·중단·축소면 **완화**로 방향을 표시하며, 「개인정보 보호법」 제30조의 **법정 고지 항목 열 가지**(처리 목적·보유 기간·제3자 제공·위탁·정보주체 권리·파기·보호책임자·안전성 확보·방침 변경·쿠키)가 새 판에 남았는지 확인합니다. 점수(법정 항목 25 · 조항 정합 25 · 변경 설명 25 · 고지 품질 25)와 네 축 → **조항별 신구대조표** → 발견 → **공고 전에 할 세 가지** → CSV·Markdown·인쇄 PDF로 이어집니다. 개정 내용이 법령에 맞는지·방침과 실제 처리가 일치하는지는 판정하지 않고, 강화·완화는 실무 표시일 뿐 법 위반 판정이 아니라고 화면에 적었습니다. 빠진 조항이 있는 개정 **68.3 D(빠진 항목 3·삭제 조항 3)** · 잘 정비된 개정 **100.0 A+**. 단위 테스트 **33**(`vitest` 실측), Playwright **30/30**.

- 썸네일은 두 사이트의 라이브 첫 화면(1920×1208)을 1/2로 줄인 **960×604 WebP**(28.7KB·32.1KB)입니다. 화면은 G4 · 개발·도구(TopBox — 설문 다지표 스튜디오 46과 같은 분류) · G4 · 기록·고문서(NoticeWatch)로 배치했습니다.
- 카드·`hub/catalog.json`(70건)·`hub/hub-nav.js`(70건) 세 곳에 같은 주소로 넣고, 개수 표기(68 → 70)와 칩 개수(G4 25 → 27, 기록·고문서 21 → 22, 개발·도구 16 → 17)를 함께 맞췄습니다. `catalog.json` 70건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함).
- 검증(2026-12-09 15:48~15:52 KST, 라이브 — `9343d1c`): 카탈로그 **70/70 HTTP 200**(저장소 69/69) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12** ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · 1920/390 넘침 **0px** · 콘솔·페이지 오류 **0** · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-topbox|noticewatch`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390), `/hub/?lang=ko|en#w-topbox|noticewatch` 동일 ·
  `/hub/` 카드 70장·칩 13/15/13/27/2 일치 · 라이브 띠 실조작 **70/70 응답**(그리드 70칸). 원본: `deliverables/portfolio-70-20261209/`(감사 JSON·MD 2벌, 스크린샷 18장, catalog-http.json, deeplink.json, uicraft-live.json).
- 히어로 「예순여덟 점」→「일흔 점」(EN "Sixty-eight → Seventy works"), 갤러리 제목·부제, 라이브 확인 띠 「예순여덟 주소 → 일흔 주소」, 사실 띠·A4 요약서 라벨, `/hub/` G4 칩 정적 값(25 → 27)도 함께 동기화했습니다.

## 71~74번째 전시 — 공개 재분류·공문서 서식·정수점검 일정·기록관리표 4점 (2026-12-09)

M그룹(`Unseal`·`Formcheck`)과 N그룹(`Cadence`·`Baseline`)에서 라이브 배포·100.0 A+ 검증을 마친 4종을 그대로 걸었습니다. 넷 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 대장·공문·보존목록·기록관리표는 브라우저를 떠나지 않습니다.

- **71 `unseal` — Unseal, 30년이 지난 비공개 기록물, 열 준비가 되었나** (`https://changgi.github.io/unseal/`, MIT · G4 · 기록·고문서)
  비공개 기록물 대장(CSV·TSV)을 붙여넣으면 **생산연도 종료 후 30년 경과**(법 제35조③) · **5년 주기 재분류 도래**(②·단서) · **비공개 사유**·**근거 법령** 누락 · **민감 태그**와 사유 불일치 · **개인정보 예외**(제35조② 단서) · **표시 정합** · **대장 빈칸**을 여덟 신호로 세고, 기록마다 공개로 전환·의견청취 필요(제35조⑤)·재분류 심사·비공개 유지·대장 정리·판단 보류로 판정해 **심사 조서**를 만듭니다. 표본은 손볼 대장 **43.5 F**(발견 12)와 정리된 대장 **100.0 A+**. 단위 테스트 **42**·E2E **37/37**.
- **72 `formcheck` — Formcheck, 공문 한 장, 서식부터 맞춘다** (`https://changgi.github.io/formcheck/`, MIT · G4 · 기록·고문서)
  기안문·시행문 본문에서 **항목 부호 여섯 단계**(1.·가.·1)·가)·(1)·(가)) · **날짜·시각** · **금액 한글 병기** · **제목·두문** · **붙임** · **끝 표시·발신명의** · **긴 문장과 상투어** · **괄호·부호**를 줄 번호로 짚고, **고친 미리보기**(TXT 저장)와 **결재 전 점검표**를 만듭니다. 근거는 행정업무의 운영 및 혁신에 관한 규정 시행규칙 제2조·제4조·제7조⑤. 표본은 손볼 문서 **58.0 F**(발견 12)와 정리된 문서 **100.0 A+**. 단위 테스트 **41**·E2E **40/40**.
- **73 `cadence` — Cadence, 다음 점검은 언제인가** (`https://changgi.github.io/preservation-cadence/`, MIT · G4 · 기록·고문서)
  보존목록에서 **시행규칙 제31조·별표 14**(개정 2025. 5. 20.)의 법정 주기 — 정수점검 2년, 상태검사는 매체·등급별 30·15·10·2·3·10·5년 — 로 기록물마다 **다음 정수점검·상태검사 연도**를 계산하고, 70년 경과 기록물의 2배 주기(제31조① 단서)까지 반영해 **이번 연도 계획**·**서고별 묶음**·**별지 제7호서식 조서 문장**을 만듭니다. 표본은 손볼 목록 **49.1 F**와 정리된 목록 **100.0 A+**. 단위 테스트 **30**·Playwright **29/29**·라이브 실조작 **18/18**.
- **74 `baseline` — Baseline, 빠진 칸과 바뀐 칸** (`https://changgi.github.io/records-baseline/`, MIT · G4 · 기록·고문서)
  올해 **기록관리표**에서 관리항목 여덟 가지(업무설명·보존기간·책정사유·비치기록물·보존장소·보존방법·공개여부·코드)를 채점하고, 작년 표를 함께 넣으면 코드를 열쇠로 맞대어 **신설·보존기간 변경·작년에만 있는 과제**를 가려 **고시 대상 초안**을 만듭니다. 근거는 NAK 4:2025(v2.3) 4.3·5.4. 표본은 손볼 표 **45.2 F**와 정리된 표 **100.0 A+**. 단위 테스트 **30**·Playwright **29/29**·라이브 실조작 **18/18**.

- 네 사이트 모두 배치를 **G4 · 기록·고문서**로 통일했습니다 — 공문서 서식·표기 점검은 같은 성격의 Proofmark(59)·NoticeWatch(70)와 같은 분류입니다.
- 썸네일은 네 사이트의 라이브 첫 화면(1920×1208)을 1/2로 줄인 **960×604 WebP** 4장(43.2KB·29.2KB·38.6KB·42.5KB)입니다.
- 카드·`hub/catalog.json`(74건)·`hub/hub-nav.js`(74건) 세 곳에 같은 주소로 넣고, 개수 표기(70 → 74)와 칩 개수(G4 27 → 31, 기록·고문서 22 → 26)를 함께 맞췄습니다. `catalog.json` 74건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함).
- 검증(2026-12-09 16:11~16:15 KST, 라이브 — `09ed34d`): 카탈로그 **74/74 HTTP 200**(저장소 73/73) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12** ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · 1920/390 넘침 **0px** · 콘솔·페이지 오류 **0** · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-unseal|formcheck|cadence|baseline`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390), `/hub/?lang=ko|en#w-…` 동일 ·
  `/hub/` 카드 74장·칩 13/15/13/31/2 일치 · 라이브 띠 실조작 **74/74 응답**(그리드 74칸). 원본: `deliverables/portfolio-74-20261209/`(감사 JSON·MD 2벌, 스크린샷 29장, catalog-http.json, deeplink.json, uicraft-live.json).
- 히어로 「일흔 점」→「일흔네 점」(EN "Seventy → Seventy-four works"), 갤러리 제목·부제, 라이브 확인 띠 「일흔 주소 → 일흔네 주소」, 사실 띠·A4 요약서 라벨, `/hub/` G4 칩 정적 값(27 → 31)도 함께 동기화했습니다.

## 75~76번째 전시 — 서고 온·습도 판정·해외 기록 표기 탐색 2점 (2026-12-09)

O그룹(`Hygro`·`Spellbook`)에서 라이브 배포·100.0 A+ 검증을 마친 2종을 그대로 걸었습니다. 둘 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 일지·낱말·대장은 브라우저를 떠나지 않습니다.

- **75 `hygro` — Hygro, 서고 온·습도 일지에서 보존 위험을 꺼낸다** (`https://changgi.github.io/hygro/`, MIT · G4 · 기록·고문서)
  서고 일지(CSV·TSV)를 붙여넣으면 측정마다 **시행령 별표 6의 법정 기준**(종이·행정박물 20±2℃·50±5%)과 견주어 **기준 이탈**을 세고, **하루 변동**(3.0℃·10%p) · **곰팡이 위험**(65% 이상 6시간 이상) · **일지가 빠진 날**을 서고별로 가려냅니다. 사진·필름·자기매체는 **국가기록원 연구·NISO TR01의 참고 기준**으로 다시 판정하고 법정과 참고를 화면·보고서에 늘 밝힙니다. 기준 준수 40·변동 관리 20·안정성 20·기록 품질 20의 네 축 100점과 A+~F 등급, **서고별 기준대·한 달 흐름·이번 주에 할 세 가지·조건을 붙인 보고 문장**을 문장 복사·Markdown·CSV·인쇄 PDF로 내보냅니다. 표본은 손볼 곳이 많은 달 **62.1 D**(기준 이탈 25측정·곰팡이 위험 1구간·변동일 9일)와 잘 관리된 달 **99.2 A+**(발견 0건). 단위 테스트 **34**·E2E **36/36**·라이브 실조작 **18/18**.
- **76 `spellbook` — Spellbook, 표기 하나가 백 년의 기록을 가른다** (`https://changgi.github.io/spellbook/`, MIT · G4 · 기록·고문서)
  낱말을 넣으면 시대·근거·등급이 붙은 **표기 후보**(**11낱말 · 46표기** — 조선·한국·서울·부산·인천·평양·제주·독도·한강·고종·대한제국 / A 공식 `Joseon`·`Chosen`, B 관용 `Corea`·`Chosun`, C 검색용 `Tyosen`·`Keijo`)와 **7개 기관 검색 링크**(NARA·LoC·TNA·Europeana·인터넷 아카이브·한국사데이터베이스·국가기록원)를 만들고, 찾은 기록을 **발견 대장**(기관·표기·식별번호·연도·링크·확인/추정/보류)에 남겨 **표기 커버리지 35·기관 커버리지 25·발견 기록 20·기록 품질 20**의 네 축 100점으로 어디까지 뒤졌고 어디가 비었는지 판정합니다. 검색 결과의 내용은 읽지 않고, 기관 목록 밖 소장처와 사전 밖 낱말의 자동 변환은 다루지 않는다고 화면에 적었습니다. 표본 조선(표기 3/7·기관 4/7·대장 3건) **61.9 D**로 척도를 고정했습니다. 단위 테스트 **30**·E2E **37/37**·라이브 실조작 **17/17**.

- 두 사이트 모두 배치를 **G4 · 기록·고문서**로 통일했습니다 — 서고 환경 판정은 Cadence(73)·Baseline(74)와, 표기 탐색은 판독 데스크(53)·소장처 권리 안내소(54)와 같은 분류입니다.
- 썸네일은 두 사이트의 라이브 첫 화면에 표본 판정을 띄운 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 2장(35.7KB·29.3KB)입니다.
- 카드·`hub/catalog.json`(76건)·`hub/hub-nav.js`(76건) 세 곳에 같은 주소로 넣고, 개수 표기(74 → 76)와 칩 개수(G4 31 → 33, 기록·고문서 26 → 28)를 함께 맞췄습니다. `catalog.json` 76건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함).
- 검증(2026-12-09 16:23~16:29 KST, 라이브 — `f5f164c`): 카탈로그 **76/76 HTTP 200**(저장소 75/75) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12** ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · 1920/390 넘침 **0px** · 콘솔·페이지 오류 **0** · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-hygro|spellbook`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390), `/hub/?lang=ko|en#w-…` 동일 ·
  `/hub/` 카드 76장·칩 13/15/13/33/2 일치 · 라이브 띠 실조작 **76/76 응답**(그리드 76칸). 원본: `deliverables/portfolio-76-20261209/`(감사 JSON·MD 2벌, 스크린샷 30장, catalog-http.json, deeplink.json, uicraft-live.json).
- 히어로 「일흔네 점」→「일흔여섯 점」(EN "Seventy-four → Seventy-six works"), 갤러리 제목·부제, 라이브 확인 띠 「일흔네 주소 → 일흔여섯 주소」, 사실 띠·A4 요약서 라벨, `/hub/` G4 칩 정적 값(31 → 33)도 함께 동기화했습니다.

## 77~80번째 전시 — 깨진 한글 복원·이관 포맷 위험·이관 목록 규격·서가 수용 4점 (2026-12-09)

P그룹(`Recode`·`Formatcheck`)과 R그룹(`Metafit`·`Shelfplan`)에서 라이브 배포·100.0 A+ 검증을 마친 4종을 그대로 걸었습니다. 넷 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 글·목록·서가표는 브라우저를 떠나지 않습니다.

- **77 `recode` — Recode, 깨진 한글 어디서 어긋났는지부터** (`https://changgi.github.io/recode/`, MIT · G4 · 기록·고문서)
  깨진 글을 그대로 붙여넣으면 글자 모양이 아니라 **바이트를 되짚어 손상 유형 세 가지** — EUC-KR을 UTF-8로 읽은 글, UTF-8을 서유럽 문자셋으로 읽은 글, 둘이 겹친 이중 손상 — 를 가립니다. 줄마다 읽은 유형과 되살린 결과를 나란히 두고, **버려진 바이트가 대체 문자(U+FFFD)로 남은 줄은 되살렸다고 하지 않고 빈 줄로 두어 원본 파일을 요구**합니다. 복원 가능·한국어다움·손실 없음·줄 정합의 **네 축 100점**과 A+~F 등급, 복원문 편집과 **UTF-8 / UTF-8 BOM 저장**(엑셀에서 바로 열림). 표본 교육 운영 계획(안) 7줄·421자 **87.9 B**(6줄 복원·1줄 손실), 웹에서 복사한 글 **98.5 A+**, 손실된 글 **0.6 F**. 파일은 BOM·UTF-8·EUC-KR 순으로 5MB까지. 단위 테스트 **22**·E2E **38/38**·라이브 실조작 **19/19**.
- **78 `formatcheck` — Formatcheck, 이관 전에 열리는 파일인지부터** (`https://changgi.github.io/formatcheck/`, MIT · G4 · 기록·고문서)
  경로·포맷·크기·비고 네 열이면 충분한 이관 목록에서 **약 50종이 넘는 포맷 지식**으로 폐기 위험·독점 규격·손실 압축·암호·선언과 확장자의 불일치를 파일 번호로 짚고, 공개 규격(**ISO 19005 PDF/A·ISO 26300 ODF·ISO 29500 OOXML·TIFF·FLAC**)과 무손실을 권장으로 두어 **PDF/A·HWPX·TIFF** 같은 대상 포맷으로 옮기는 순서를 묶음으로 세웁니다. 등급은 폐기·위험·조건부·권장·수용 **다섯**, 위험·폐기 비율 **25% 초과**는 ‘먼저 옮길 것’. 보존 준비 점수 **네 축 100점**, 암호 파일·확장자 불일치 별도 집계, 기관 기준이 더 엄하면 그것을 우선하라는 안내. 표본 한빛기록원 이관 목록 14건·9포맷 **69.7 D**(위험 5·조건부 3·암호 1·불일치 1), 정리된 목록 **97.6 A+**, 옛 포맷만 있는 목록 **47.0 F**. 단위 테스트 **24**·E2E **39/39**·라이브 실조작 **18/18**.
- **79 `metafit` — Metafit, 이관 목록이 규격에 맞는가** (`https://changgi.github.io/metafit/`, MIT · G4 · 기록·고문서)
  이관 목록을 그대로 넣으면 레코드마다 **여덟 신호** — 필수 요소, 식별번호 형식과 중복, 생산일자, 제목, 공개여부와 사유, 보존기간, 언어와 문자, 중복 레코드 — 를 견주어 문제 레코드를 **스프레드시트 행 번호**와 함께 가려냅니다. 한 줄이 한 레코드, 한 칸이 한 신호인 **레코드×신호 히트맵**과 행별 수정표로 고칠 자리를 셋으로 줄이고, 접두어-연도-일련번호 꼴(`HB-2026-0102`)·제목 6자 이상·공개 사유 코드 여덟·중복 판정(제목·생산자·날짜·보존기간이 모두 같음)은 **법령이 아니라 이 도구의 실무 기준**이라고 밝힙니다. 여덟 신호 **100점**, 조건을 붙인 보고 문장을 문장 복사·Markdown·CSV·인쇄 PDF로. 표본 한빛기록원 2026 이관 49레코드·필드 9 **61.8 D**(문제 레코드 28·필수 누락 3·중복 번호 1·미래 날짜 1). 단위 테스트 **27**·E2E **41/41**·라이브 실조작 **18/18**.
- **80 `shelfplan` — Shelfplan, 서가가 버티는가** (`https://changgi.github.io/shelfplan/`, MIT · G4 · 기록·고문서)
  서가 목록에서 서가마다 **여덟 신호** — 여유율, 포화 시점, 서고 안 적재 균형, 하중, 번호와 위치, 값 품질, 성장 근거, 재배치 여지 — 를 견주어 어느 서가가 먼저 차는지, 어디로 옮길 수 있는지 가려냅니다. 용량은 **단수 × 선반 길이(선형 미터)**, 사용률은 그 용량에 대한 지금 사용이라 서고별 **사용률 단면도**와 **3·5·8·10년 포화 곡선**을 그리고 포화 연도를 계산하며, 꽉 찬 서가의 초과분을 같은 서고 빈 서가가 받을 수 있는지 **배치 제안**으로 세웁니다. 빠듯 85%·초과 100%·적재 하중 85%·서고 안 사용률 흩어짐 0.12는 이 도구의 실무 기준. 표본 한빛기록원 성남서고 2026 20서가·서고 3 **70.3 C**(꽉 찬 서가 4·용량 110.7m·사용 88.2m·포화 2028). 단위 테스트 **21**·E2E **40/40**·라이브 실조작 **18/18**.

- 네 사이트 모두 배치를 **G4 · 기록·고문서**로 통일했습니다 — 파일 복원은 Fixity(65), 포맷·목록 규격은 Formcheck(72)·Baseline(74), 서가 수용은 Cadence(73)와 같은 분류입니다.
- 썸네일은 네 사이트의 라이브 첫 화면에 표본 판정을 띄운 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 4장(36.7KB·33.6KB·40.1KB·31.7KB)입니다.
- 카드·`hub/catalog.json`(80건)·`hub/hub-nav.js`(80건) 세 곳에 같은 주소로 넣고, 개수 표기(76 → 80)와 칩 개수(G4 33 → 37, 기록·고문서 28 → 32)를 함께 맞췄습니다. `catalog.json` 80건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함).
- 검증(2026-12-09 16:44~16:49 KST, 라이브 — `18c32bc`): 카탈로그 **80/80 HTTP 200**(저장소 79/79) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12** ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · 1920/390 넘침 **0px** · 콘솔·페이지 오류 **0** · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-recode|formatcheck|metafit|shelfplan`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390), `/hub/?lang=ko|en#w-…` 동일 ·
  `/hub/` 카드 80장·칩 13/15/13/37/2 일치 · 라이브 띠 실조작 **80/80 응답**(그리드 80칸, HTTP 코드 확인 78·배포 시각 확인 76). 원본: `deliverables/portfolio-80-20261209/`(감사 JSON·MD 2벌, 스크린샷 35장, catalog-http.json, deeplink.json, uicraft-live.json).
- 히어로 「일흔여섯 점」→「여든 점」(EN "Seventy-six → Eighty works"), 갤러리 제목·부제, 라이브 확인 띠 「일흔여섯 주소 → 여든 주소」, 사실 띠·A4 요약서 라벨, `/hub/` G4 칩 정적 값(33 → 37)도 함께 동기화했습니다.

## 81~84번째 전시 — 정보공개 기한·표본 설계·재해 복구·표본검사 4점 (2026-12-09)

Q그룹(`Openclock`·`Sampler`)과 S그룹(`Lifeboat`·`Sampleplan`)에서 라이브 배포·100.0 A+ 검증을 마친 4종을 그대로 걸었습니다. 넷 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 대장·설계·모집단은 브라우저를 떠나지 않습니다.

- **81 `openclock` — Openclock, 정보공개 청구의 법정 시계** (`https://changgi.github.io/openclock/`, MIT · G4 · 기록·고문서)
  정보공개 청구 대장을 그대로 넣으면 청구마다 결정기한을 다시 셉니다. 정보공개법 **제11조①의 10일**을 같은 법 **제29조②**에 따라 첫날을 넣고 토요일·공휴일을 빼서 세고(금요일 접수는 다음 주 월요일이 둘째 날), 연장은 **사유와 통지일이 모두 있을 때만** 기한이 끝나는 날의 다음 날부터 10일 범위에서 인정하며 제3자 의견청취와 **이의신청 결정기한(7일+7일)** 도 함께 봅니다. 오늘 마감·기한 지남·늦은 결정·빠진 통지를 청구별로 가려 오늘 할 일을 남기고, 앞으로 14일의 기한 분포와 청구별 타임라인, **네 축 100점**·등급, 조건을 붙인 보고 문장을 문장 복사·Markdown·CSV·인쇄 PDF로 내보냅니다. **2026년 공휴일 22일**을 내장하고 다른 해는 직접 더하게 하며, 공개 여부의 적법성과 문서 내용은 판정하지 않는다고 화면에 적었습니다. 표본 한빛기록원 2026-12 12건·7 진행 **92.9 A**(기한 지남 2건). 단위 테스트 **23**·E2E **40/40**·라이브 실조작 **18/18**.
- **82 `sampler` — Sampler, 표본은 대표를 증명한다** (`https://changgi.github.io/sampler/`, MIT · G4 · 기록·고문서)
  기록물 평가·폐기와 공공 조사의 표본 설계를 그대로 넣으면 신뢰수준과 허용오차로 필요한 표본을 다시 세고(**Cochran 1977**의 유한모집단 보정 `n = n₀/(1+(n₀−1)/N)`), 층마다 계획한 표본이 모집단 비중과 맞는지 — **층별 비례** 배분과 표준편차가 큰 층에 더 주는 **최적(Neyman)** 배분 — 뽑힌 번호가 범위 안에서 겹치지 않고 **같은 씨앗으로 다시 재현**되는지 견줍니다. 달성 오차·설계효과, 표본 수와 오차의 **정밀도 곡선**, 층별 모집단·표본 비중 대조, 권장 추출 번호와 CSV, 네 축 100점·등급·조건 붙은 보고 문장. 표본이 5건도 안 되는 층은 그 층을 대표한다고 말하기 어렵다고 적고, 모집단 명부의 정확성·무응답·조사원 편향은 보지 못한다고 밝힙니다. 표본 한빛기록원 2026 평가 표본 5계열·N 3,300 **73.5 C**(계획 250/필요 345). 단위 테스트 **22**·E2E **41/41**·라이브 실조작 **22/22**.
- **83 `lifeboat` — Lifeboat, 재해가 와도 남는 기록** (`https://changgi.github.io/lifeboat/`, MIT · G4 · 기록·고문서)
  기록물 대장을 그대로 넣으면 필수 기록물마다 **여덟 신호** — 필수 지정, 이중 보관, 분리 거리, 복구 목표, 점검 주기, 매체 위험, 담당과 연락, 대장 정합 — 를 견주어 어느 기록이 먼저 사라지는지 가려냅니다. **1등급 24시간·2등급 72시간** 복구 목표와 **1등급 180일·보통 365일** 점검 기준은 법령이 아니라 이 도구의 실무 기준이라고 밝히고 화면에서 바꿀 수 있게 했으며, 원본과 같은 위치의 복제본은 이중 보관으로 세지 않습니다. 보관 지도와 **0~96시간 복구 시간 축**, 1등급이면서 복제본도 복구 목표도 없는 기록부터 세우는 **재해 당일 복구 대기열**, 여덟 신호 100점·등급·조건 붙은 보고 문장(문장 복사·Markdown·CSV·인쇄 PDF). 표본 한빛기록원 성남분원 25건·필수 21건 **66.6 D**(보호 5건). 서고의 소방·배관·전원 설비와 직원의 실제 대응 시간은 보지 못한다고 적었습니다. 단위 테스트 **16**·E2E **37/37**·라이브 실조작 **18/18**.
- **84 `sampleplan` — Sampleplan, 몇 건을 뽑아야 하나** (`https://changgi.github.io/sampleplan/`, MIT · G4 · 기록·고문서)
  층별 모집단과 신뢰수준·허용오차를 넣으면 필요한 표본 크기(`n₀ = z²·p(1−p)/e²`, 유한모집단 보정)와 층마다 나눌 몫, 실제로 뽑을 번호까지 계산합니다. 배분은 **비례·제곱근·네이만·균등** 넷이고 위험도 가중·층당 최소·검사 가능 건수를 반영하며, **층 대표성·허용오차·위험 가중·주기 편향·검사 여력**을 여덟 신호로 가려 이 설계로 검사가 되는지 판정합니다. 간격이 목록 주기와 맞물리는 자리와 검사할 사람이 감당하지 못하는 계획을 지적으로 남기고, 허용오차 곡선·층별 배분 막대·시드로 재현되는 추출 번호와 CSV, 여덟 신호 100점·등급·조건 붙은 보고 문장을 내보냅니다. 표본 한빛기록원 성남분원 6층·모집단 522 **70.8 C**(표본 222·검사 여력 45). 모집단 목록의 실제 순서와 내용은 보지 못한다고 밝혔습니다. 단위 테스트 **17**·E2E **40/40**·라이브 실조작 **19/19**.
- 82 `Sampler`는 정밀도 곡선 중심, 84 `Sampleplan`은 배분 전략·검사 여력 중심으로 갈랐습니다 — 같은 표본 문제를 설계 판정과 검사 설계라는 다른 자리에서 다룹니다.

- 네 사이트 모두 배치를 **G4 · 기록·고문서**로 통일했습니다 — 공문서 기한은 Formcheck(72), 표본·표본검사는 Sampler(82)와 한 쌍, 재해 대비는 Cadence(73)의 정수점검과 같은 기록 보존 계열입니다.
- 썸네일은 네 사이트의 라이브 첫 화면에 표본 판정을 띄운 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 4장(39.1KB·32.5KB·39.5KB·27.5KB)입니다.
- 카드·`hub/catalog.json`(84건)·`hub/hub-nav.js`(84건) 세 곳에 같은 주소로 넣고, 개수 표기(80 → 84)와 칩 개수(G4 37 → 41, 기록·고문서 32 → 36)를 함께 맞췄습니다. `catalog.json` 84건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함, id 중복 0, 카드 앵커 84 = 카탈로그 84).
- 검증(2026-12-09 17:01~17:08 KST, 라이브 — `7142fe0`, `/hub/` 영문 문구 수정 후 `4a212e8`에서 2조합 재감사): 카탈로그 **84/84 HTTP 200**(저장소 83/83, urllib GET) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 모두 0px, 콘솔·페이지 오류 0, 터치 44px 100%, 대비 100%) ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-openclock|sampler|lifeboat|sampleplan`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부), `/hub/?lang=ko|en#w-…` 동일 ·
  `/hub/` 카드 **84장**·칩 13/15/13/**41**/2 일치 · 라이브 띠 실조작 **84/84 응답**(그리드 84칸, HTTP 코드 확인 82·배포 시각 확인 80/84). 원본: `deliverables/portfolio-84-20261209/`(감사 JSON·MD 2벌, 스크린샷 35장, catalog-http.json, deeplink.json, uicraft-live.json).
- 히어로 「여든 점」→「여든넷 점」(EN "Eighty → Eighty-four works"), 갤러리 제목·부제, 라이브 확인 띠 「여든 주소 → 여든넷 주소」, 사실 띠·A4 요약서 라벨(80 → 84개 작품), `/hub/` G4 칩 정적 값(37 → 41)도 함께 동기화했습니다.

## 85~88번째 전시 — 보유기간 파기·공문 문장·촬영 납품·보존 손상 4점 (2026-12-09)

T그룹(`Sunset`·`Plaincheck`)과 U그룹(`Scanproof`·`Mend`)에서 라이브 배포·100.0 A+ 검증을 마친 4종을 그대로 걸었습니다. 넷 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 대장·원고·조사표는 브라우저를 떠나지 않습니다.

- **85 `sunset` — Sunset, 지워야 할 날이 지났는가** (`https://changgi.github.io/sunset/`, MIT · G4 · 기록·고문서)
  개인정보 처리 대장(CSV)을 그대로 넣으면 처리업무마다 **여덟 신호** — 보유기간 명시, 파기 시점, 산정 근거, 파기 방법, 고유식별정보, 제공·위탁, 값 품질, 점검 흔적 — 를 견주어 지워야 할 자료가 아직 남아 있는지 가려냅니다. 끝나는 날은 **수집일 + 보유기간**으로 계산하고, 기준일(화면에서 바꿀 수 있음)보다 앞선 데 파기일이 비어 있으면 **도래**로 세어 90일 전 임박·90일 경과·1년 경과로 나누며, 해마다 도래하는 건수와 **해별 시간축**, 도래가 쌓인 업무의 건수와 가장 오래 지난 날을 남깁니다. 보유기간이 끝나면 지체 없이 파기한다는 원칙은 **개인정보 보호법 제21조**, 파기 방법과 확인은 같은 법 **시행령 제16조**에 두고, 90일·365일 구분과 고유식별정보의 별도 근거 요구는 법령이 아니라 이 도구의 실무 기준이라고 밝혔습니다. 백업 사본·위탁사가 보관하는 사본·종이 출력물은 보지 못한다고 적었습니다. 표본 한빛공단 2026 26업무·24,406건 **68.2 D**(도래 10업무·16,722건·가장 오래 1,314일). 단위 테스트 **19**·E2E **35/35**·라이브 실조작 **19/19**.
- **86 `plaincheck` — Plaincheck, 이 문장은 읽히는가** (`https://changgi.github.io/plaincheck/`, MIT · G4 · 기록·고문서)
  공문·보도자료·안내문을 그대로 넣으면 문장마다 **여덟 신호** — 문장 길이, 한 문장 한 가지, 피동, 번역투·상투어, 어려운 말, 약어, 수치·단위, 문체 — 를 견주어 어느 문장이 한 번에 읽히지 않는지 가려냅니다. 원고의 언어를 스스로 알아보고 **한글 80자·영문 25낱말** 규칙을 따로 적용하며, 날짜 안의 마침표(`2026. 12. 18.`)와 소수점(`3.5%`)은 문장 끝으로 보지 않습니다. 지적한 문장을 표시로 짚고 어려운 낱말은 쉬운 말과 한 줄씩 대조하며, 처음 나온 약어를 괄호로 풀었는지(`개인정보 보호법(PIPA)`)와 `~합니다`·`~한다`·`~함`이 섞였는지도 함께 봅니다. 80자·25낱말·연결말 두 번은 이 도구가 정한 실무 기준이라 기관의 공공언어 지침이 있으면 그쪽을 먼저 보라고 했고, 문장의 **모양**만 보므로 내용의 사실 여부와 인용의 정확성은 판정하지 못한다고 밝혔습니다. 표본 한빛공단 교육 안내문 11문장 **74.1 C**(지적 8문장·가장 긴 110자·어려운 말 5종), 영문 표본 **68.9 D**. 단위 테스트 **17**·E2E **37/37**·라이브 실조작 **18/18**.
- **87 `scanproof` — Scanproof, 찍었다고 끝이 아니다** (`https://changgi.github.io/scanproof/`, MIT · G4 · 기록·고문서)
  디지털화 촬영 납품 대장을 그대로 넣으면 면마다 **네 축** — 해상도 30, 색심도 20, 기하 25, 판독 25 — 을 견주어 100점으로 판정합니다. **문서 300·사진 600·도면 400dpi**의 유형별 기준과 견주고, 픽셀 세로와 원본 높이로 다시 계산한 **유효 해상도**가 적어 둔 dpi와 10% 넘게 어긋나는지, 24비트인지 8비트 회색·1비트 흑백인지, 기울기 0.5°·여백 5mm 안인지, OCR 판독률 95%와 면 번호 누락·같은 파일 이름 중복까지 봅니다. 다시 찍을 면을 **철·건·면 번호와 파일 이름**으로 남기고, 축별 막대와 면 격자, 조건을 붙인 보고 문장을 문장 복사·Markdown·CSV·인쇄 PDF로 내보냅니다. 색 재현·초점·흔들림·원본의 물리적 손상과 OCR이 읽은 내용의 정확성은 보지 못한다고 밝혔습니다. 표본 한빛기록원 촬영 납품 14면 **75.7 C**, 기준을 지킨 11면 **100.0 A+**(KO·EN 동일). 단위 테스트 **23**·E2E **39/39**·라이브 실조작 **23/23**.
- **88 `mend` — Mend, 손상은 등급으로 말한다** (`https://changgi.github.io/mend/`, MIT · G4 · 기록·고문서)
  보존 상태 조사 대장을 그대로 넣으면 건마다 **네 축** — 손상 심도 30, 범위 20, 활성 위험 25, 조치·이용 25 — 을 견주어 100점으로 판정합니다. 심도 0~4(4는 정보가 사라지는 상태)와 면적 %, 아직 진행 중인 곰팡이·충해·수침·산화, 이전 보수 반복과 심도 3 이상에서의 이용 압력을 함께 세어 **긴급도**를 계산하고, **재질 6종 × 손상 7종 격자**와 건별 심도 막대를 그립니다. **격리 → 보수 → 환경·재검사** 세 묶음으로 이번 주에 손댈 순서와 조치 조서를 세우고, 조건을 붙인 보고 문장과 CSV를 문장 복사·Markdown·CSV·인쇄 PDF로 내보냅니다. 서고의 온·습도와 빛, 손상이 번진 경로, 보수 뒤의 상태, 재질의 산성도는 보지 못하고 조사자 사이의 등급 차이는 따로 맞춰야 한다고 적었습니다. 표본 한빛기록원 조사 14건 **69.5 D**, 잘 관리된 10건 **98.0 A+**(KO·EN 동일). 단위 테스트 **18**·E2E **41/41**·라이브 실조작 **22/22**.
- 85 `Sunset`은 보유기간이 끝난 뒤를, 88 `Mend`는 이미 생긴 손상을 다룹니다 — 같은 보존 문제를 시간의 앞뒤에서 나눠 맡고, 87 `Scanproof`는 그 기록이 처음 찍히던 날의 품질을 봅니다.

- 네 사이트 모두 배치를 **G4 · 기록·고문서**로 통일했습니다 — 개인정보 대장은 NoticeWatch(70)·Rightmark(64), 공문 문장은 Formcheck(72)·Plaincheck 자신의 공공언어 계열, 촬영 품질은 Fixity(65)·Formatcheck(78), 보존 상태는 Hygro(75)·Cadence(73)와 같은 기록 보존 계열입니다.
- 썸네일은 네 사이트의 라이브 첫 화면에 표본 판정을 띄운 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 4장(42.3KB·41.3KB·36.5KB·33.2KB)입니다.
- 카드·`hub/catalog.json`(88건)·`hub/hub-nav.js`(88건) 세 곳에 같은 주소로 넣고, 개수 표기(84 → 88)와 칩 개수(G4 41 → 45, 기록·고문서 36 → 40)를 함께 맞췄습니다. `catalog.json` 88건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함, id 중복 0, 카드 앵커 88 = 카탈로그 88).
- 검증(2026-12-09 17:22~17:27 KST, 라이브 — `86e8b93`, Pages 배포 17:22): 카탈로그 **88/88 HTTP 200**(저장소 87/87, urllib GET) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 모두 0px, 콘솔·페이지 오류 0, 타이포·푸터·모션·터치 44px·대비 100%) ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-sunset|plaincheck|scanproof|mend`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부), `/hub/?lang=ko|en#w-…` 동일 ·
  `/hub/` 카드 **88장**·칩 13/15/13/**45**/2 일치 · 라이브 띠 실조작 **88/88 응답**(그리드 88칸, HTTP 코드 확인 86·배포 시각 확인 84/88 — 미확인 2곳은 provenance-records-for-jira·archive-keeper의 배포 시각 비공개). 원본: `deliverables/portfolio-88-20261209/`(감사 JSON·MD 2벌, 스크린샷 40장, catalog-http.json, deeplink-ko/en.json, uicraft-live 12벌, livebar.json).
- 히어로 「여든넷 점」→「여든여덟 점」(EN "Eighty-four → Eighty-eight works"), 갤러리 제목·부제, 라이브 확인 띠 「여든넷 주소 → 여든여덟 주소」, 사실 띠·A4 요약서 라벨(84 → 88개 작품), `/hub/` G4 칩 정적 값(41 → 45)도 함께 동기화했습니다. `/hub/` 리드 문단의 보이는 문구가 `전시장 80점`으로 남아 있던 것을 `88점`으로 바로잡았습니다.

## 89~92번째 전시 — 연대 판독·재식별 진단·판본 계보·성과지표 4점 (2026-12-09)

V그룹(`Eracheck`·`Anoncheck`)과 W그룹(`Lineage`·`Metricfit`)에서 라이브 배포·100.0 A+ 검증을 마친 4종을 그대로 걸었습니다. 넷 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 대장·표·파일 목록은 브라우저를 떠나지 않습니다.

- **89 `eracheck` — Eracheck, 이 날짜는 어느 해인가** (`https://changgi.github.io/eracheck/`, MIT · G4 · 기록·고문서)
  고문서·공문서의 날짜 표기를 그대로 넣으면 **연호와 간지**로 해를 풀고, **음력 표는 한국천문연구원 기준 1,000–2049년 1,050년치 표**와 대조해 양력으로 바꿉니다. **연호 62종**을 읽어 조선 왕은 **즉위년**을 따로 세고(세종 28년 = 1446년), 명·청·일본 연호와 대한제국 연호는 **선포한 해를 원년**으로 셉니다. 그 해에 없는 윤달, 그 달에 없는 날(29일 달의 30일), 연호의 범위를 벗어난 해, 적힌 간지와 그 해 간지가 어긋난 자리를 **행 번호**로 짚고, 간지만 적힌 날짜는 기준 연도 ±59년 안에서 가장 가까운 해를 골라 **후보를 함께** 남깁니다. **해석 확정 35 · 연호·간지 정합 25 · 달력 정합 25 · 표기 완전 15**의 네 축 100점과 등급을 매기고, 확정한 해를 **연표** 위에 세워 어느 시대의 문서인지 보여 주며 **대조표를 CSV**로 내보냅니다. 한자·이두 원문의 글자를 읽지 않고 이미 옮겨 적은 표기만 풀며, 음력 환산은 표 범위 안에서만 한다고 밝혔습니다. 표본 손볼 곳이 많은 대장 14행 **62.0 D**(일 단위 확정 9·간지 불일치 2), 잘 정리된 대장 10행 **98.0 A+**. 단위 테스트 **29**·E2E **39/39**.
- **90 `anoncheck` — Anoncheck, 이 자료에서 누가 드러나는가** (`https://changgi.github.io/anoncheck/`, MIT · G4 · 기록·고문서)
  가명·익명 처리한 표를 그대로 넣으면 **직접식별자**(이름·연락처·주민번호)가 남았는지, **준식별자**(성별·연령·지역·직업)를 묶었을 때 같은 조합이 몇 건씩 남는지 세어 **k-익명성**으로 판정합니다. 기준 k는 **3·5·10** 가운데 고르고(기본 5), 민감한 열을 고르면 묶음 안 민감 값의 가짓수를 보는 **l-다양성**까지 함께 봅니다. 한 행뿐인 조합과 기준에 못 미치는 묶음의 **행 번호**를 남기고, **어떤 열을 빼면 k가 얼마로 회복되는지**, **몇 행을 억제하면 기준을 넘는지**를 계산합니다. 열 칩에서 준식별자를 직접 켜고 끄면 그 자리에서 다시 세며, **직접식별자 30 · k-익명성 35 · 유일·희귀 조합 20 · 자료 품질 15**의 네 축 100점과 등급을 매깁니다. 내려받는 CSV에는 값이 아니라 **묶음 크기와 행 번호**만 담습니다. 이 표 안만 보므로 주민등록·복지 대장·SNS처럼 같은 사람이 든 다른 자료와 맞추는 위험은 세지 못하고, k를 넘겼다고 공개가 끝나지 않는다고 밝혔습니다. 표본 그대로 두면 드러나는 표 48행·8열 **33.0 F**(k=1·유일 조합 48), 충분히 묶은 표 145행·5열 **99.9 A+**(k=6). 단위 테스트 **20**·E2E **45/45**.
- **91 `lineage` — Lineage, 어느 것이 최종본인가** (`https://changgi.github.io/lineage/`, MIT · G4 · 기록·고문서)
  공유 폴더의 파일 목록(문서군·파일명·크기·수정일, 해시가 있으면 더 정확)을 붙여넣으면 문서군마다 **여덟 신호** — 최종본 확정 20, 판본 연속 15, 시간 정합 15, 명명 규칙 15, 크기 이상 10, 동일 내용 10, 형식 정리 10, 보존 정리 5 — 로 판본 계보를 견줍니다. 최종·확정 표시가 둘이거나 최종본이 더 이른 날짜인 문서군, v1·2차 번호가 끊기거나 같은 번호가 둘인 자리, 번호는 커지는데 수정일이 앞서는 파일, **0바이트 파일**과 내용이 같은 사본, 형식이 셋 넘게 섞인 문서군을 파일 이름으로 짚고, 문서군마다 **판본 사다리**와 **최종본 표**를 세워 남길 것과 지울 사본을 가립니다. 수정일은 `2026-12-01`·`2026.12.1.`·`20261201`·`2026-12-01 14:32`를 모두 읽고 크기는 KB·MB를 그대로 계산합니다. 이름과 목록만 보므로 내용이 맞는지·결재를 마쳤는지·기록물철이 제대로 묶였는지는 판정하지 못하고, 최종본 표시가 없으면 가장 늦은 파일을 후보로만 두며, 지우기 전에 최종본을 열어 확인하고 휴지통을 거쳐 되돌릴 수 있게 하라고 적었습니다. 표본 손볼 곳이 많은 폴더 32파일·8문서군 **84.2 B**(지목 21파일·최종본 둘 1군·0바이트 1·중복 6), 정리된 이관 폴더 12파일·4문서군 **100.0 A+**. 단위 테스트 **22**·E2E **40/40**·라이브 실조작 **19/19**.
- **92 `metricfit` — Metricfit, 이 지표는 측정되는가** (`https://changgi.github.io/metricfit/`, MIT · G4 · 기록·고문서)
  성과계획서의 지표 표(지표명·산식·목표·측정주기·자료원, 구분과 기준값이 있으면 함께)를 그대로 넣으면 지표마다 **여덟 신호** — 산식 20, 목표 단위 15, 기준선 15, 방향 10, 측정주기 10, 자료원 10, 중복 10, 지표 구분 10 — 로 견주어 **연말에 채점할 수 없는 지표**와 **빈 칸**을 지표 이름으로 짚습니다. ‘개선·향상’처럼 셈 없이 뜻만 있는 산식, 숫자와 단위가 없는 목표, 현재값이 없어 개선폭을 말할 수 없는 지표, 높을수록 좋은지 낮을수록 좋은지 밝히지 않은 방향, ‘수시’로만 적힌 주기, ‘내부’로만 적은 자료원, 같은 이름·같은 산식의 지표, 결과·산출·과정이 비어 있는 구분을 가리고, **일곱 칸을 모두 채운 지표를 측정 가능**으로 셉니다. 칸이 빈 지표를 **지표별 점수 막대**로 늘어놓고, 고칠 칸을 산식·방향 순서로 세웁니다. 지표의 칸만 보므로 사업 목표와 맞는지, 목표값이 달성 가능한지, 측정 비용이 적절한지는 판정하지 못하며, ‘85% 이상’·‘월·분기·반기’·‘결과·산출·과정’ 같은 표기는 이 도구가 정한 실무 기준이라 기관 지침이 있으면 그쪽을 먼저 보라고 밝혔습니다. 표본 결손이 많은 계획 11지표 **81.7 B**(측정 가능 2·빈 칸 14·방향 없음 7·중복 1), 측정 가능한 계획 8지표 **100.0 A+**. 단위 테스트 **18**·E2E **35/35**·라이브 실조작 **19/19**.
- 89 `Eracheck`는 날짜가 어느 해인지 확정하는 **앞단**을, 91 `Lineage`는 폴더 안에서 어느 파일이 최종인지 가리는 **뒤단**을 맡습니다 — 같은 기록의 시간 축을 양끝에서 다룹니다. 90 `Anoncheck`는 개인정보 표의 **재식별 위험**을, 92 `Metricfit`은 성과계획서 표의 **측정 가능성**을 봅니다.

- 네 사이트 모두 배치를 **G4 · 기록·고문서**로 통일했습니다 — 89는 Unseal(71)·Cadence(73)와 연대·주기 계열, 90은 Sunset(85)·NoticeWatch(70)와 개인정보 계열, 91은 Fixity(65)·Formatcheck(78)·Packcheck(67)와 이관 정리 계열, 92는 Baseline(74)·TopBox(69)와 성과·측정 계열입니다.
- 썸네일은 네 사이트의 라이브 첫 화면에 표본 판정을 띄운 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 4장(31.4KB·34.3KB·36.8KB·35.0KB)입니다.
- 카드·`hub/catalog.json`(92건)·`hub/hub-nav.js`(92건) 세 곳에 같은 주소로 넣고, 개수 표기(88 → 92)와 칩 개수(G4 45 → 49, 기록·고문서 40 → 44)를 함께 맞췄습니다. `catalog.json` 92건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함, id 중복 0, 카드 앵커 92 = 카탈로그 92).
- 배포 전 로컬 실측: `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 0px, 콘솔·페이지 오류 0) · `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · 갤러리 카드 **92장**·칩 13/15/13/**49**/2 일치 · 딥링크 `?lang=ko|en#w-eracheck|anoncheck|lineage|metricfit`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지, EN 카드에 보이는 국문 0.
- 검증(2026-12-09 17:39~17:43 KST, 라이브 — `01715a9`, Pages 배포 17:39): 카탈로그 **92/92 HTTP 200**(저장소 91/91, urllib GET) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 모두 0px, 콘솔·페이지 오류 0, 타이포·푸터·모션·터치 44px·대비 100%) ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-eracheck|anoncheck|lineage|metricfit`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부), `/hub/?lang=ko|en#w-…` 동일 ·
  `/hub/` 카드 **92장**·칩 13/15/13/**49**/2 일치 · 라이브 띠 실조작 **92/92 응답**(그리드 92칸, HTTP 코드 확인 90·배포 시각 확인 88/92 — 미확인 2곳은 provenance-records-for-jira·archive-keeper의 배포 시각 비공개). 원본: `deliverables/portfolio-92-20261209/`(design-17 감사 JSON·MD 2벌, 스크린샷 36장, catalog-http.json, deeplink-ko/en.json, livebar.json).
- 히어로 「여든여덟 점」→「아흔두 점」(EN "Eighty-eight → Ninety-two works"), 갤러리 제목·부제, 라이브 확인 띠 「여든여덟 주소 → 아흔두 주소」, 사실 띠·A4 요약서 라벨(88 → 92개 작품), `/hub/` G4 칩 정적 값(45 → 49)도 함께 동기화했습니다.

## 93~96번째 전시 — 간행물 등록·의존성 라이선스·저작권 만료·사진 메타데이터 4점 (2026-12-09)

Y그룹(`Colophon`·`Licensecheck`)과 X그룹(`Termcheck`·`Exifguard`)에서 라이브 배포·100.0 A+ 검증을 마친 4종을 그대로 걸었습니다. 넷 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 대장·목록과 고른 사진은 브라우저를 떠나지 않습니다.

- **93 `colophon` — Colophon, 이 간행물은 등록됐는가** (`https://changgi.github.io/colophon/`, MIT · G4 · 기록·고문서)
  간행물 발간 대장을 그대로 넣으면 간행물마다 **여덟 신호** — 번호 구성 20, 주기 기호 10, 번호 고유·계속 10, 식별번호 15, 송부 기한 15, 기재 항목 10, 표기 명칭 10, 일자 정합 10 — 로 발간등록번호와 송부가 어긋난 자리를 짚습니다. 번호가 **영구기록물관리기관 기호 2자리·발행기관 기관코드 7자리·등록일련번호 6자리·발간주기 구분기호 2자리**의 네 마디인지(옛 행정간행물등록번호 세 마디도 가려냄), 마지막 두 자리가 **01~15**이고 적어 둔 주기와 같은지, 단행본은 간행물마다 새 번호를 쓰고 연속간행물은 최초 번호를 잇는지, 단행본 **ISBN-13**과 연속간행물 **ISSN** 체크섬이 맞는지, 발간일 + **15일** 안에 기록관·영구기록물관리기관·중앙기록물관리기관 **세 곳**에 보냈는지(36칸)를 세고, 늦은 날수와 고칠 순서를 남깁니다. 표지에 쓸 수 없는 표기 명칭(`행정간행물등록번호`·`간행물등록번호`·`정부간행물등록번호`)과 일자 오류도 함께 짚습니다. 「공공기록물 관리에 관한 법률」 제22조·시행령 제55조와 국가기록원 「간행물 발간등록 및 송부지침」을 기준으로 삼았고, 점수·배점은 이 도구의 실무 기준이라고 밝혔습니다. 대장에 적힌 값만 보므로 표지·판권면의 실제 인쇄, 번호를 받은 이력, 송부 공문의 접수는 확인하지 못합니다. 표본 2025년 대장 12건 **66.0 C**(지적 17·높음 9·송부 적시 26/36), 등록 요건을 갖춘 2026년 대장 12건 **100.0 A+**. 단위 테스트 **36**·E2E **36/36**·라이브 실조작 **17/17**.
- **94 `licensecheck` — Licensecheck, 이 저장소는 의무를 지켰는가** (`https://changgi.github.io/licensecheck/`, MIT · G4 · 개발·도구)
  의존성 대장(패키지·버전·라이선스·용도·저작권자·출처)을 넣으면 패키지마다 **여덟 신호** — 식별자 인식 15, 라이선스 누락 15, 카피레프트 노출 20, 알려진 충돌 10, 용도 구분 10, 버전·출처 고정 10, 저작권자·고지 10, 중복·버전 분열 10 — 로 라이선스 의무를 견줍니다. SPDX 식별자를 가장 정확히 읽고 `Apache 2.0`·`GPLv3` 같은 흔한 표기도 알아보며, 비어 있거나 `none`·`UNLICENSED`인 패키지를 가려냅니다. 배포 형태를 **설치형·온라인 서비스·사내 전용** 가운데 고르면 GPL·AGPL·LGPL·SSPL의 무게가 달라져(설치형 1.0/0.5, 온라인 AGPL 1.0, 사내 AGPL 0.5) 같은 대장의 노출이 다시 계산되고, 런타임 안의 **GPL-2.0 + Apache-2.0·GPL-3.0·EPL-2.0** 충돌, `^`·`latest`·`*`로 고정하지 않은 버전, 고지문에 넣을 저작권자 표기가 빠진 패키지, 같은 패키지의 중복을 짚습니다. 지적은 심각도로 무겁게 세고(높음 1.5·보통 1·낮음 0.5), 확인이 필요한 패키지 목록과 **`THIRD-PARTY-NOTICES.txt` 초안**까지 만들어 줍니다. 라이선스 원문의 예외·특허 조항, 링크 방식, 실제 배포 경로는 대장으로 알 수 없으므로 **법률 자문이 아니며** 배포 전에 법무·계약 담당과 원문을 함께 보라고 밝혔습니다. 표본 16건 **72.5 C**(지적 11), 의무를 갖춘 14건 **100.0 A+**, 같은 손볼 대장을 온라인 서비스로 바꾸면 **76.4 B**. 단위 테스트 **30**·E2E **39/39**·라이브 실조작 **17/17**.
- **95 `termcheck` — Termcheck, 이 작품, 언제 공유저작물이 되는가** (`https://changgi.github.io/termcheck/`, MIT · G4 · 기록·고문서)
  작품 목록(작품명·저작자·유형·사망연도·공표연도·판본·출처)을 넣으면 작품마다 **보호기간이 끝나는 해**와 **공유 전환일**을 계산합니다. 개인저작물은 사망한 해의 다음 해부터 70년이라 만료 연도 12월 31일까지 보호되고 **다음 해 1월 1일**에 공유가 되며, **2013년 7월 1일 이전에 종전 50년이 끝난 작품**은 다시 보호되지 않고, 단체명의·업무상·무명은 공표 후 70년, 방송 50년, 음반·실연 70년으로 저작인접권을 따로 셉니다. 미국은 1930년 이전 발행 공유, 1931~1977년 발행 95년, 1978년 이후 사후 70년·발행 95년을 간이로 나란히 보여 주며, 사망연도가 없는 개인저작물은 공표연도로 대신하지 않고 **미상**으로 남깁니다. **기초 정보 25·산정 확정 25·공개 준비 30·근거 기록 20**의 네 축으로 “이 목록으로 공개를 진행해도 되는가”의 준비도를 매기고, 지금 공유로 둘 수 있는 작품·권리자를 찾아야 하는 작품·몇 년 뒤에 열리는 작품을 가려 **연표와 표**로 세우며 보고서 문장·Markdown·CSV로 내보냅니다. 공동저작·2차적저작물·출판권·초상권·소장처 이용 조건과 외국 법 적용은 계산하지 않고, 공유라도 출처 표기와 이용 조건은 지켜야 한다고 밝혔습니다. 표본 14작품 **69.4 D**(공유 5·보호 8·미상 1). 단위 테스트 **26**·E2E **41/41**·라이브 실조작 **18/18**.
- **96 `exifguard` — Exifguard, 이 사진, 어디까지 말하는가** (`https://changgi.github.io/exifguard/`, MIT · G4 · 개발·도구)
  공개할 사진을 넣으면 파일 안에 남은 값을 **직접 파싱**합니다 — GPS 좌표와 XMP·IPTC의 도시·장소, 촬영시각과 편집 프로그램, 기기 제조사·모델과 **일련번호**, 작성자·저작권, 내장 미리보기, PNG 텍스트 조각. **JPEG**는 APP1 Exif(TIFF IFD0·Exif·GPS)·XMP·IPTC·COM을, **PNG**는 eXIf와 tEXt·iTXt·zTXt를, **WebP**는 VP8X·VP8·VP8L과 EXIF·XMP 청크를, **TIFF**는 IFD0·Exif·GPS를 읽고 **위치 30·신원 25·시각 20·정리 25**의 네 축으로 “이 사진 묶음을 그대로 올려도 되는가”의 준비도를 매깁니다. 사진마다 남은 항목을 짚고 값 가리기로 화면을 가린 뒤, **화소를 다시 압축하지 않아 해상도·화질이 그대로이고 ICC 색 프로필도 남는** 정리본을 내려받게 합니다(원본은 그대로). HEIC·AVIF는 읽지 못하므로 JPEG로 내보낸 뒤 다시 넣으라고 밝혔고, 화면에 찍힌 얼굴·간판·번호판은 메타데이터를 지워도 남는다고 적었습니다. 표본 사진 4장 **60.8 D**(위치 1장·신원 2장·깨끗 1장). 단위 테스트 **19**·E2E **40/40**·라이브 실조작 **20/20**.

- 93 `Colophon`과 95 `Termcheck`는 **G4 · 기록·고문서**(doc)로, 94 `Licensecheck`와 96 `Exifguard`는 **G4 · 개발·도구**(tools)로 배치했습니다 — 앞의 둘은 발간 대장과 저작권 연표를 다루는 기록 업무 도구이고, 뒤의 둘은 의존성 목록과 사진 파일을 다루는 파일·개발 도구라서입니다. 93은 72 `Formcheck`·74 `Baseline`과 공문·발간 계열, 95는 64 `Rightmark`·71 `Unseal`과 권리·공개 계열, 94는 78 `Formatcheck`·79 `Metafit`과 이관·규격 계열, 96은 87 `Scanproof`·65 `Fixity`와 촬영·파일 계열로 이어집니다.
- 썸네일은 네 사이트의 라이브 첫 화면에 표본 판정(66.0 C / 72.5 C / 69.4 D / 60.8 D)이 뜬 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 4장(39,508B·30,800B·30,502B·28,762B)입니다.
- 카드·`hub/catalog.json`(96건)·`hub/hub-nav.js`(96항목) 세 곳에 같은 주소로 넣고, 개수 표기(92 → 96)와 칩 개수(G4 49 → 53, 기록·고문서 44 → 46, 개발·도구 17 → 19)를 함께 맞췄습니다. `catalog.json` 96건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함, id 중복 0, 카드 앵커 96 = 카탈로그 96).
- 배포 전 로컬 실측: `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 0px, 콘솔·페이지 오류 0) · `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · 갤러리 카드 **96장**·칩 96/13/15/13/**53**/2 일치 · 딥링크 `?lang=ko|en#w-colophon|licensecheck|termcheck|exifguard`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지, EN 카드에 보이는 국문 0.
- 검증(2026-12-09 17:55~18:00 KST, 라이브 — `c891a7a`, Pages 배포 17:55:43): 카탈로그 **96/96 HTTP 200**(저장소 95/95 — 카탈로그 항목 1건은 저장소 없이 주소만 등재, urllib GET) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 모두 0px, 콘솔·페이지 오류 0) ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-colophon|licensecheck|termcheck|exifguard`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부), `/hub/?lang=ko|en#w-…` 동일 ·
  `/hub/` 카드 **96장**·칩 96/13/15/13/**53**/2 일치 · 라이브 띠 실조작 **96/96 응답**(그리드 96칸, HTTP 코드 확인 94·배포 시각 확인 92/96 — 미확인 2곳은 provenance-records-for-jira·archive-keeper의 배포 시각 비공개). 원본: `deliverables/portfolio-96-20261209/`(design-17 감사 JSON·MD 4벌, 스크린샷, catalog-http.json, deeplink-live.json, uicraft-live 12벌, livebar.json).
- 히어로 「아흔두 점」→「아흔여섯 점」(EN \"Ninety-two → Ninety-six works\"), 갤러리 제목·부제, 라이브 확인 띠 「아흔두 주소 → 아흔여섯 주소」, 사실 띠·A4 요약서 라벨(92 → 96개 작품), `/hub/` G4 칩 정적 값(49 → 53)·기록·고문서(44 → 46)·개발·도구(17 → 19)도 함께 동기화했습니다.

## 97~100번째 전시 — 위원회 의결·보존 용량·CCTV 설치·기록물철 편철 4점 (2026-12-09)

AA그룹(`Quorum`·`Headroom`)과 Z그룹(`Sightline`·`Casefile`)에서 라이브 배포·100.0 A+ 검증을 마친 4종을 그대로 걸었습니다. 넷 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 대장은 브라우저를 떠나지 않습니다.

- **97 `quorum` — Quorum, 이 안건은 적법하게 의결됐는가** (`https://changgi.github.io/quorum/`, MIT · G4 · 기록·고문서)
  위원회 의결 대장을 그대로 넣으면 안건마다 **여덟 신호** — 성립 정족수 18, 가결 정족수 20, 표 산술 12, 회피·제척 10, 공고 기한 12, 결과 기재 10, 회의록 공개 8, 식별·일자 10 — 로 견주어 의결이 성립하지 않은 안건과 늦은 공고·공개를 짚습니다. 출석이 재적의 과반수인지(정족수 열이 없으면 재적 과반수 출석), 유효표(찬성+반대)의 과반수 찬성인지(기권·회피는 유효표에서 빼고 **3분의2** 기준도 읽음), 찬성+반대+기권이 출석−회피와 같은지, 회피자에게 사유가 적혔는지, 회의일에서 공고일까지가 **7일** 이상인지, 결과가 가결·부결·보류로 적히고 표 계산과 같은지, 의결일부터 **14일** 안에 회의록이 공개됐는지, 위원회·안건번호·안건명이 있고 회의일이 미래가 아니며 같은 회의에서 안건번호가 겹치지 않는지를 행 번호와 늦은 날수로 남깁니다. `회의일/개최일`·`재적/재적위원`처럼 열 이름이 달라도 알아봅니다. 표본은 가상 기관(한빛공원관리공단)의 가상 위원회로, 12건·9회 **80.8 B**(지적 11·높음 6·가장 낮은 안건 62.0), 정족수를 갖춘 10건 **100.0 A+**. 적힌 숫자·날짜의 정합만 보므로 회의록 원본·서명·실제 출석·회피 사유의 타당성·위원 자격은 확인하지 못하고, 법률 자문이 아니며 의결의 효력을 판정하지 않습니다. 단위 테스트 **30**·E2E **37/37**·라이브 실조작 **19/19**.
- **98 `headroom` — Headroom, 5년 뒤 이 저장소는 버티는가** (`https://changgi.github.io/headroom/`, MIT · G4 · 기록·고문서)
  디지털 보존 용량 계획을 넣으면 컬렉션마다 **여덟 신호** — 용량 여유 20, 복제 3-2-1 15, 매체 수명 12, 이전 계획 10, 무결성 검증 12, 비용 근거 11, 필수 기록 보호 10, 식별·단위 10 — 로 견주어 먼저 포화되는 컬렉션과 위험한 사본을 짚습니다. 현재량×사본 수×(1+증가율)^5를 5년 뒤 필요량으로 잡고 할당량이 그 **115%** 이상인지, 사본 3개·매체 2종·기관 밖 사본이 있는지, 매체 연식÷수명과 최근 이전 뒤 경과÷수명이 60%·80%·100% 선을 넘었는지, 영구·30년은 **6개월**, 그 밖은 **12개월** 안에 무결성 검증을 했는지, 원/TB/년 단가와 연예산으로 계산한 **5년 누적 비용**이 5년 예산 안인지, 필수 기록이 사본 3·오프사이트·6개월 검증을 갖췄는지를 가립니다. `8,000GB`는 TB로 환산하고 `0.12`와 `12%`를 같이 읽으며, 어느 해에 어느 컬렉션이 먼저 차는지 **포화 연도**를 남깁니다. 표본은 가상 컬렉션 8개(현재 232TB·5년 뒤 1,395.6TB·할당 1,221TB) **66.7 C**(지적 11·높음 6, 첫 포화 2027년 행정 박물, 5년 비용 약 691,740,895원), 5년을 버티는 대장 **100.0 A+**. 실제 디스크·테이프의 건강, 계약서 단가 조항, 재해 복구 훈련 결과, 매체의 실제 오류율은 확인하지 못하고 5년 비용은 계약 금액이 아닌 추정치입니다. 단위 테스트 **25**·E2E **39/39**·라이브 실조작 **19/19**.
- **99 `sightline` — Sightline, 이 카메라는 적법하게 설치됐는가** (`https://changgi.github.io/sightline/`, MIT · G4 · 기록·고문서)
  영상정보처리기기(CCTV) 설치·운영 대장을 넣으면 카메라마다 **여덟 신호** — 설치 근거·목적 15, 안내판 15, 보관기간 15, 파기 10, 접근권한·기록 15, 위탁 10, 열람 처리 10, 관리·점검 10 — 로 견줍니다. 개인정보보호법 **제25조**가 정한 허용 목적인지와 화장실·탈의실·목욕실처럼 사생활을 현저히 침해하는 곳을 찍는지, 안내판에 설치 목적·촬영 범위·관리책임자 연락처·보관기간·열람 방법 **다섯 항목**이 다 적혔는지, 공공기관 기준 **30일**(90일 초과는 높음)을 넘겼는지, 복원할 수 없는 방법으로 파기하는지, 접근권한자가 **3명 이하**이고 접근기록을 보관하는지, 위탁에 계약 문서와 공개가 따랐는지, 정보주체의 열람 요구를 **10일** 안에 처리했는지, 설치번호가 고유하고 관리책임자가 있으며 **1년** 안에 점검했는지를 행 번호와 함께 짚습니다. `30일`·`1개월`·`1년`을 일수로 바꾸고 `무제한`은 기간을 정하지 않은 것으로 봅니다. 표본은 가상 기관의 가상 카메라로 **72.0 C**(높음 8·보통 9 — 촬영 금지 장소 2대, 안내판 누락, 보관 365일, 열람 12일), 요건을 갖춘 대장 **100.0 A+**. 안내판이 실제로 걸렸는지, 촬영 화면과 각도, 저장장치의 암호화와 망 분리, 위탁 계약의 내용, 열람 요구에 대한 실제 답변은 확인하지 못하며 법률 자문이 아닙니다. 단위 테스트 **30**·E2E **36/36**·라이브 실조작 **17/17**.
- **100 `casefile` — Casefile, 이 철은 제대로 묶였는가** (`https://changgi.github.io/casefile/`, MIT · G4 · 기록·고문서)
  기록물철(철·건) 대장을 넣으면 철마다 **여덟 신호** — 철번호·철명 15, 편철 원칙 15, 건번호 연속 15, 건명 규칙 15, 보존기간 10, 접근권한·사유 10, 색인어 10, 매체 10 — 로 정리·편철 지침을 지켰는지 견줍니다. 철번호가 `2025-기록-001` 형식인지, 한 철에 철명이 하나이고 나열·표지어가 없는지, 한 철의 **보존기간·접근권한·생산연도·생산부서**가 한 값인지, 건번호가 `0001`부터 빠짐없이 이어지고 자릿수가 맞는지, 건명이 비지 않고 같은 건명과 `최종`·`복사본` 표지어가 없는지, 보존기간이 1년·3년·5년·10년·30년·준영구·영구 가운데 하나인지, 비공개·부분공개에 사유가 적혔는지, 색인어가 두세 개인지, 한 철에 매체가 섞였는지를 행 번호와 함께 짚고, 철별 점수에 철명 불일치·편철 원칙 위반·매체 혼재 같은 **철 단위 감점(최대 35점)**을 더해 어느 철을 다시 묶어야 하는지 남깁니다. 표본은 가상 기관 기록관의 가상 기록물로 **63.4 C**(높음 4·보통 8·낮음 3 — 한 철에 철명·보존기간·접근권한이 섞임), 편철 원칙을 지킨 대장 **100.0 A+**. 실제 편철 순서와 철 못, 종이 문서의 물리적 상태, 이관 목록과 실물의 일치, 비공개 사유의 타당성은 확인하지 못합니다. 단위 테스트 **25**·E2E **36/36**·라이브 실조작 **17/17**.

- 넷 다 **G4 · 기록·고문서**(doc)로 배치했습니다 — Quorum은 55 `Provenance`·68 `Carryover`와 회의·의결 계열, Headroom은 83 `Lifeboat`·80 `Shelfplan`과 보존·용량 계열, Sightline은 45 처리방침 대조표·90 `Anoncheck`와 개인정보 계열, Casefile은 67 `Packcheck`·79 `Metafit`과 편철·이관 계열로 이어집니다. 그래서 칩은 G4 53 → **57**, 기록·고문서 46 → **50**, 개발·도구는 19 그대로입니다.
- 썸네일은 네 사이트의 라이브 첫 화면에 표본 판정(**80.8 B / 66.7 C / 72.0 C / 63.4 C**)이 뜬 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 4장(38,260B·34,538B·40,852B·37,702B)입니다.
- 카드·`hub/catalog.json`(100건)·`hub/hub-nav.js`(100항목) 세 곳에 같은 주소로 넣고, 개수 표기(96 → 100)와 히어로·사실 띠·라이브 띠·A4 요약서 라벨·`/hub/` 정적 칩까지 함께 맞췄습니다. `catalog.json` 100건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함, id 중복 0, 카드 앵커 100 = 카탈로그 100).
- 배포 전 로컬 실측: `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 0px, 콘솔·페이지 오류 0) · `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · 갤러리 카드 **100장**·칩 100/13/15/13/**57**/2 일치 · 딥링크 `?lang=ko|en#w-quorum|headroom|sightline|casefile`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지, EN 카드에 보이는 국문 0.
- 검증(2026-12-09 18:13~18:19 KST, 라이브 — `f7a7f03`, Pages 배포 18:13:44): 카탈로그 **100/100 HTTP 200**(저장소 **99/99** — 카탈로그 항목 1건은 저장소 없이 주소만 등재, urllib GET·gh) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 모두 0px, 콘솔·페이지 오류 0) ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-quorum|headroom|sightline|casefile`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부), `/hub/?lang=ko|en#w-…` 동일 · `/hub/` 카드 **100장**·칩 100/13/15/13/**57**/2 일치 · 라이브 띠 실조작 **100/100 응답**(그리드 100칸, HTTP 코드 확인 98·배포 시각 확인 96/100 — 미확인 2곳은 provenance-records-for-jira·archive-keeper의 배포 시각 비공개, 둘 다 연결됨). 원본: `deliverables/portfolio-100-20261209/`(design-17 감사 JSON·MD 4벌, 스크린샷, catalog-http.json, deeplink-live.json, uicraft-live 12벌, livebar.json, VERIFY.md).
- 히어로 「아흔여섯 점」→「**백 점**」(EN "Ninety-six → One hundred works"), 갤러리 제목·부제, 라이브 확인 띠 「아흔여섯 주소」→「백 주소」, 사실 띠·A4 요약서 라벨(96 → 100개 작품), `/hub/` G4 칩 정적 값(53 → 57)·기록·고문서(46 → 50)도 함께 동기화했습니다.

## 101~102번째 전시 — 동의서 효력·인수인계 사슬 2점 (2026-12-09)

AB그룹(`Consentcheck`·`Custody`)에서 라이브 배포·100.0 A+ 검증을 마친 2종을 그대로 걸었습니다. 둘 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 동의서와 대장은 브라우저를 떠나지 않습니다.

- **101 `consentcheck` — Consentcheck, 이 동의서는 효력이 있는가** (`https://changgi.github.io/consentcheck/`, MIT · G4 · 기록·고문서)
  개인정보 수집·이용 동의서 한 장을 서식 그대로 넣으면 **여덟 신호** — 수집 목적 15, 수집 항목 15, 보유·파기 12, 거부·철회 13, 선택 동의 10, 별도 동의 15, 아동 보호 10, 제3자·위탁 10 — 로 견주어 **빠진 문장을 행 번호**로 짚고, 그 자리에 바로 붙일 **초안**을 내려 줍니다. 목적이 처리 행위로 특정됐는지, `[필수]`·`[선택]`이 나뉘었는지, 보유기간이 숫자이고 파기 방법이 있는지, 거부 권리·불이익·철회 방법을 알렸는지, 선택 항목 거절에 불이익이 없다고 했는지, 고유식별·민감정보에 별도 동의가 있는지, 만 14세 미만 법정대리인 동의·본인 확인이 있는지, 제3자 제공 4요소와 수탁자·위탁 업무가 적혔는지를 봅니다. 근거는 「개인정보 보호법」 제15조·제17조·제22조·제22조의2·제23조·제24조·제24조의2·제26조. 표본은 가상 교육원의 가상 동의서로, 손볼 곳이 많은 동의서 **42.0 F**(지적 12건 — 높음 5·보통 6·낮음 1, 일괄 동의·주민등록번호 근거 없음), 요건을 갖춘 동의서 **100.0 A**. 초안 복사·CSV·Markdown 내려받기. 적힌 문장만 보므로 실제 수집 관행·동의 방식·화면 표시·법령상 근거는 확인하지 못하고 법률 검토를 대신하지 않습니다. 단위 테스트 **12**, Playwright **33/33**, 출시 전 하네스 H1~H7 **13/13**.
- **102 `custody` — Custody, 이 인수인계는 끊기지 않았는가** (`https://changgi.github.io/custody/`, MIT · G4 · 기록·고문서)
  기록물 이관·인수인계 대장을 넣으면 기록물마다 **여덟 신호** — 연번 연속 12, 일시 순서 12, 당사자 연속 20, 서명 15, 보관 장소 10, 상태 12, 봉인 9, 종결·소재 10 — 로 견주어 **끊긴 사슬과 책임 공백**을 행 번호로 짚습니다. 기록물번호가 같은 줄끼리 한 건의 사슬로 묶고, `인계/인계자`·`보관처/장소`처럼 열 이름이 달라도 알아보며 없는 열은 건너뜁니다. 신호별 점수는 충족 비율의 평균이고, 여기에 **높은 지적이 있는 기록물의 비율 × 55점**을 빼므로 사슬 하나가 끊긴 대장은 평균이 높아도 넘길 수 없습니다. 근거는 「공공기록물 관리에 관한 법률」 제19조·시행령 제32조·제35조. 표본은 가상 기록관의 가상 기록물로, 사슬이 끊긴 대장(기록물 12·인수인계 29·양쪽 서명 27/29·미종결 1) **57.5 F**(지적 13건 — 높음 11·보통 2), 사슬이 이어진 대장 **100.0 A**. 적힌 값만 보므로 서명의 진위·실제 보관 장소·봉인 상태·인수인계서 원본은 확인하지 못합니다. 단위 테스트 **11**, Playwright **33/33**, 출시 전 하네스 H1~H7 **13/13**.

- 둘 다 **G4 · 기록·고문서**(doc)로 배치했습니다 — Consentcheck는 45 처리방침 대조표·70 `NoticeWatch`·85 `Sunset`·90 `Anoncheck`와 개인정보 동의 계열, Custody는 68 `Carryover`·79 `Metafit`·97 `Quorum`·100 `Casefile`과 기록 이관·책임 계열로 이어집니다. 그래서 칩은 G4 57 → **59**, 기록·고문서 50 → **52**, 개발·도구는 19 그대로입니다.
- 썸네일은 두 사이트의 라이브 첫 화면에 표본 판정(**42.0 F / 57.5 F**)이 뜬 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 2장(29,218B·35,076B)입니다.
- 카드·`hub/catalog.json`(102건)·`hub/hub-nav.js`(102항목) 세 곳에 같은 주소로 넣고, 개수 표기(100 → 102)와 히어로·사실 띠·라이브 띠·갤러리 제목(「백 점」→「**백둘 점**」, EN "One hundred → One hundred and two works")·A4 요약서 라벨·`/hub/` 정적 칩까지 함께 맞췄습니다. `catalog.json` 102건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함, id 중복 0, 카드 앵커 102 = 카탈로그 102 = 내비 102).
- 배포 전 로컬 실측: `design-17` `/`·`/?lang=en` **100.0 A+ · P0 게이트 2/2** · `ui-craft strict` `index.html`·`hub/index.html` **100.0 A+**(CORE 6/6 · EXT 9/9).
- 검증(2026-12-09 18:28~18:36 KST, 라이브 — `bde3602`, Pages 배포 18:28:19): 카탈로그 **102/102 HTTP 200**(저장소 **101/101** — 카탈로그 항목 1건은 저장소 없이 주소만 등재, urllib GET·gh) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 모두 0px, 콘솔·페이지 오류 0) ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-consentcheck|custody`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부), `/hub/?lang=ko|en#w-…` 동일 · `/hub/` 카드 **102장**·칩 102/13/15/13/**59**/2 일치 · 라이브 띠 실조작 **102/102 응답**(그리드 102칸, HTTP 코드 확인 100·배포 시각 확인 98/102 — 미확인 2곳 provenance-records-for-jira·archive-keeper는 GitHub 저장소 페이지라 CORS로 직접 확인 불가, 둘 다 연결됨) · 새 두 작품의 라이브 주소도 KO/EN **100.0 A+ · P0 게이트 4/4**.
  원본: `deliverables/portfolio-102-20261209/`(design-17 감사 JSON·MD 2벌(12조합·4조합)과 24장 감사 스크린샷, 썸네일·카드·딥링크·라이브 띠 캡처 15장, catalog-http.json, repos.json, deeplink-live.json, uicraft-live.json, livebar.json).

## 103~106번째 전시 — 목록·결재선·당직표·이수 대장 4점 (2026-12-09)

AD그룹(`Findaid`·`Approvalcheck`)과 AE그룹(`Rota`·`Recert`)에서 라이브 배포·100.0 A+ 검증을 마친 4종을 그대로 걸었습니다. 넷 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 목록·대장·근무표·이수 기록은 브라우저를 떠나지 않습니다.

- **103 `findaid` — Findaid, 이 목록은 기록을 찾아갈 수 있게 하는가** (`https://changgi.github.io/findaid/`, MIT · G4 · 기록·고문서)
  다계층 기록물 기술(목록)을 그대로 넣으면 기록마다 **여덟 신호** — 계층 18, 식별자 14, 제목 13, 연도 범위 14, 생산자 12, 범위와 내용 14, 접근조건 9, 수량·완결 6 — 로 견주어 **찾아갈 수 없는 자리를 행 번호**로 짚습니다. 계층이 총류→계열→철→건으로 이어지는지(영문 fonds·series·file·item, 숫자 0~3도 받음), 부모가 한 단계 위에 있고 최상위까지 닿으며 순환하지 않는지, 식별자가 비지 않고 겹치지 않으며 부모 식별자로 시작하는지, 제목이 비지 않고 ‘미정’이 아니며 형제끼리 겹치지 않는지, 연도를 읽을 수 있고 시작 ≤ 종료이며 미래가 아니고 부모 범위 안인지, 생산자가 자기 값이거나 조상에게서 상속되고 ‘미상’이 아니며 다르면 사유가 있는지, 범위와 내용이 20자 이상이고 형제 문장을 복사하지 않았는지, 접근조건이 아는 값이고 비공개면 사유·공개예정이 있으며 부모보다 열려 있지 않은지, 철·계열에 수량이 있고 실제 하위 수와 맞는지를 봅니다. 점수는 신호별 충족 비율의 평균에서 **높은 지적이 있는 기록의 비율 × 72점**을 뺀 값입니다 — 한 행이라도 부모가 사라지거나 제목이 비면 그 목록으로는 기록을 찾아갈 수 없기 때문입니다. 근거는 「공공기록물 관리에 관한 법률」 제18조·제38조의2와 시행령 제22조·제23조·제24조, 국가기록원 「기록물 기술 규칙」입니다. 표본은 가상 기관 한빛기록관의 가상 기록물 **29행**으로, 길이 끊긴 목록 **58.6 F**(높음 17·보통 10·낮음 2), 찾아갈 수 있는 목록 **100.0 A**. 단위 테스트 **21**, Playwright **33/33**, 출시 전 하네스 H1~H7 **13/13**.
- **104 `approvalcheck` — Approvalcheck, 이 결재는 순서대로 갔나** (`https://changgi.github.io/approvalcheck/`, MIT · G4 · 기록·고문서)
  기안·검토·협조·결재의 결재 대장을 넣으면 문서마다 **여덟 신호** — 단계 순서 16, 직급 상향 16, 일시 순서 14, 결재 완결 14, 대결·후결 12, 협조 12, 등록·시행 8, 반려·재기안 8 — 로 **결재선이 끊긴 자리를 행 번호**로 짚습니다. 문서번호가 같은 줄끼리 한 문서의 결재선으로 묶고, 기안이 첫 단계이며 기안·결재가 하나씩이고 결재 뒤에 단계가 없는지, 직위가 적혔고 결재선이 내려가지 않는지(대결·후결은 예외), 일시를 읽을 수 있고 순번을 따라가며 미래가 아닌지, 결재가 있고 서명·담당자·승인 결과가 있는지, 대결에 사유와 대결자가 있고 후결 뒤 사후 기록이 있는지, 협조에 응답이 있고 반려한 협조를 지나 결재하지 않았는지, 문서번호 형식과 시행번호가 맞고 시행일이 결재 뒤이며 시행번호가 겹치지 않는지, 반려에 사유가 있고 재기안 없이 결재하지 않았는지를 봅니다. 근거는 「행정업무의 운영 및 혁신에 관한 규정」 제8조·제9조·제10조와 「공공기록물 관리에 관한 법률」 제19조. 표본은 가상 기관 한빛공단의 가상 문서 **13건**으로, 선이 끊긴 대장 **32.6 F**(높음 18·보통 3 — 결재 없는 문서, 시행일이 결재일보다 앞선 문서, 같은 시행번호 두 건, 반려된 협조를 지나간 결재), 순서대로 간 대장 **100.0 A**. 단위 테스트 **21**, Playwright **34/34**, H1~H7 **13/13**.
- **105 `rota` — Rota, 이 당직표는 지켜질 수 있는가** (`https://changgi.github.io/rota/`, MIT · G4 · 기록·고문서)
  당직·교대 근무표를 넣으면 사람마다 **여덟 신호** — 휴식 간격 16, 연속 근무 14, 야간 연속 12, 주당 시간 14, 하루 인원 16, 책임자 10, 배분 균형 10, 휴가 반영 8 — 로 **지켜지지 않을 자리를 행 번호**로 짚습니다. 교대 사이 **11시간** 휴식, 쉬지 않고 이어진 날 **6일** 초과, 야간 **사흘** 연속, 한 주 **52시간**·한 교대 **12시간**, 날짜·교대마다 필요 인원, 날마다 책임자 한 명, 1인당 편성 수와 야간·주말 부담 편차, 휴가로 적은 날의 근무 겹침을 봅니다. 점수는 신호별 충족 비율의 합에서 **높은 지적이 붙은 사람의 비율 × 45점**을 뺀 값입니다. 근거는 「근로기준법」 제50조·제53조와 시행령 제28조, 「산업안전보건법」 제128조와 고용노동부 교대제 지침. 표본은 가상 기관 한빛기록관의 가상 편성 **47건**으로, 지켜지지 않는 표 **52.6 F**(높음 8·보통 3 — 나흘 밤 연속, 쉬지 못한 채 다시 선 사람, 빈자리), 지켜지는 표 **100.0 A**. 단위 테스트 **21**, Playwright **33/33**, H1~H7 **13/13**.
- **106 `recert` — Recert, 이 이수는 아직 유효한가** (`https://changgi.github.io/recert/`, MIT · G4 · 기록·고문서)
  법정교육·자격 이수 대장을 넣으면 사람마다 **여덟 신호** — 필수 이수 20, 유효기간 18, 재이수 시점 12, 증빙 10, 이수시간 8, 대상자 12, 이수일 12, 필수 구분 8 — 로 **만료된 자격과 비어 있는 과정을 행 번호**로 짚습니다. 유효기간은 `12개월`·`2년`·`36`·`2028-06-30`을 모두 읽고, 과정 이름은 표기가 달라도 묶어 같은 과목으로 세며, 만료 **90일 안**은 ‘도래’로 따로 세어 아직 실패로 치지 않습니다. 점수는 신호별 충족 비율의 합에서 **높은 지적이 붙은 사람의 비율 × 45점**을 뺀 값입니다. 근거는 「개인정보 보호법」 제29조, 「공공기록물 관리에 관한 법률」 시행령 제85조(전문요원 보수교육), 「부패방지 및 국민권익위원회의 설치와 운영에 관한 법률」. 표본은 가상 기관 한빛기록관의 가상 인물 **8명**·이수 기록 33건으로, 만료가 섞인 대장 **59.7 F**(높음 6·보통 6·낮음 1), 모두 유효한 대장 **100.0 A**. 단위 테스트 **22**, Playwright **33/33**, H1~H7 **13/13**.

- 넷 다 **G4 · 기록·고문서**(doc)로 배치했습니다 — Findaid는 79 `Metafit`·100 `Casefile`과 기술·편철 계열, Approvalcheck는 68 `Carryover`·97 `Quorum`과 의결·책임 계열, Rota는 같은 기록관의 당직·복무 계열, Recert는 93 `Colophon`·98 `Headroom`과 법정 의무 이행 계열로 이어집니다. 그래서 칩은 G4 59 → **63**, 기록·고문서 52 → **56**, 개발·도구는 19 그대로입니다.
- 썸네일은 네 사이트의 라이브 첫 화면에 표본 판정(**58.6 F / 32.6 F / 52.6 F / 59.7 F**)이 뜬 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 4장(38,564B·33,240B·30,812B·32,734B)입니다.
- 카드·`hub/catalog.json`(106건)·`hub/hub-nav.js`(106항목) 세 곳에 같은 주소로 넣고, 개수 표기(102 → 106)와 히어로·사실 띠·라이브 띠·갤러리 제목(「백둘 점」→「**백여섯 점**」, EN "One hundred and two → One hundred and six works")·A4 요약서 라벨·`/hub/` 정적 칩까지 함께 맞췄습니다. `catalog.json` 106건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함, id 중복 0, 카드 앵커 106 = 카탈로그 106 = 내비 106).
- 배포 전 로컬 실측: `design-17` **8면(6면 + KO/EN) 100.0 A+ · P0 게이트 8/8** · `ui-craft strict` **8/8 PASS 100.0**(CORE 6/6 · EXT 9/9) · 갤러리 카드 **106장**·칩 106/13/15/13/**63**/2 일치 · 딥링크 `?lang=ko|en#w-findaid|approvalcheck|rota|recert`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부) · EN 카드에 보이는 국문 **0**.
- 검증(2026-12-09 18:53~18:59 KST, 라이브 — `53d2111`, Pages 배포 18:55:11): 카탈로그 **106/106 HTTP 200**(저장소 **105/105** — 카탈로그 항목 1건은 저장소 없이 주소만 등재, urllib GET·gh) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 모두 0px, 콘솔·페이지 오류 0) ·
  `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · EN 카드에 보이는 국문 **0** ·
  딥링크 `?lang=ko|en#w-findaid|approvalcheck|rota|recert`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부), `/hub/?lang=ko|en#w-…` 동일 · `/hub/` 카드 **106장**·칩 106/13/15/13/**63**/2 일치 · 라이브 띠 실조작 **106/106 응답**(그리드 106칸, HTTP 코드 확인 104·배포 시각 확인 102/106 — 미확인 2곳 provenance-records-for-jira·archive-keeper는 GitHub 저장소 페이지라 CORS로 직접 확인 불가, 둘 다 연결됨) · 새 네 작품의 라이브 주소도 KO/EN **100.0 A+ · P0 게이트 4/4**(8조합).
  원본: `deliverables/portfolio-106-20261209/`(design-17 감사 JSON·MD 2벌(12조합·8조합)과 24장 감사 스크린샷, 카드·딥링크·라이브 띠 캡처 17장, catalog-http.json, repos.json, deeplink-live.json, uicraft-live.json, uicraft-apps.json, livebar.json).

## 107~112번째 전시 — 공고·대여·관인·유출·회의록·정보공개 6점 (2026-12-09)

AC그룹(`Gazette`·`Onloan`)·AF그룹(`Sealbook`·`Breachline`)·AG그룹(`Minutebook`·`Sunlight`)에서 라이브 배포·100.0 A+ 검증을 마친 6종을 그대로 걸었습니다. 여섯 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 대장·공고·회의록·청구 기록은 브라우저를 떠나지 않습니다.

- **107 `gazette` — Gazette, 이 공고는 기간을 채웠나** (`https://changgi.github.io/gazette/`, MIT · G4 · 기록·고문서)
  공고·예고 대장을 넣으면 공고마다 **여덟 신호** — 법정 기간 24, 게시 매체 14, 의견 창구 14, 마감일 12, 근거 명시 10, 결과 공개 12, 대장 정합 8, 식별 6 — 로 견주어 **기간이 짧은 공고·매체가 빠진 공고·마감 뒤 결과가 없는 공고를 행 번호**로 짚습니다. 유형을 읽어 입법예고(법령) **40일**·입법예고(자치법규) 20일·행정예고 20일(긴급 10일)·일반공고 7일과 견주고 게시일을 첫날로 셉니다. 매체는 법령이면 **관보+국민참여입법센터**, 자치법규는 공보, 행정예고는 관보·공보·홈페이지 가운데 하나를 봅니다(「행정절차법」 제42조). 의견 창구·담당부서·연락처, 마감일이 토·일·**2026년 관공서 공휴일**이면 다음 근무일을 함께 적었는지(한국천문연구원 특일정보 기준), 근거 법령·조항, 마감 뒤 결과 공개, 공고번호 중복·빈 제목을 봅니다. 점수는 여덟 신호 합 100점(95 A+ · 85 A · 75 B · 60 C · 아래 D). 근거는 「행정절차법」 제42조·제43조·제44조·제46조. 표본은 가상 기관 한빛부의 가상 공고 8건으로, 기간을 놓친 대장 **76.6 B**(지적 11건), 기간을 채운 대장 **100.0 A+**. 단위 테스트 **27**, Playwright E2E **41/41**.
- **108 `onloan` — Onloan, 이 기록물은 지금 어디에 있나** (`https://changgi.github.io/onloan/`, MIT · G4 · 기록·고문서)
  기록물 대여·반출 대장을 넣으면 건마다 **여덟 신호** — 승인·대장 14, 대여 적격 14, 대여 기간 14, 반납 18, 보증 10, 소재 10, 서명 10, 상태 점검 10 — 로 견주어 **아직 밖에 있는 기록물·1주일 넘게 늦은 건·비공개·비밀 등급으로 나간 건을 행 번호**로 짚습니다. 신청일 → 승인일 → 반출일 순서와 신청 한 달 전, 비공개·비밀 대여 제한(0점)·부분공개 8점·훼손 4점, 반납기한 365일(1년) 이내, 반납 **기한 안 18·지연 11·7일 미만 8·7일 이상 2**, 보증서·보험증서, 현재 소재, 인계·인수 양쪽 서명, 대여 전·반납 후 상태 점검을 봅니다. 점수는 여덟 신호 합 100점(95 A+ · 85 A · 75 B · 60 C · 아래 D). 근거는 「공공기록물 관리에 관한 법률」 제34조·시행령 제74조의3과 국가기록원 「기록물 대여 관리 지침」 제5·6·7·10·18·20조(최장 1년·신청 한 달 전·보험·전후 상태검사·비공개 제한·1주일 초과 시 반납 촉구). 표본은 가상 기록원의 가상 기록물로, 아직 돌아오지 않은 대장 **75.8 B**(지적 11건), 모두 제자리로 돌아온 대장 **100.0 A+**. 단위 테스트 **21**, Playwright E2E **40/40**.
- **109 `sealbook` — Sealbook, 관인은 사용보다 기록이 먼저다** (`https://changgi.github.io/sealbook/`, MIT · G4 · 기록·고문서)
  관인대장과 날인대장을 **한 표로 붙이면** 날인 한 번마다 **여덟 신호** — 등록, 공고, 결재, 야간, 연속번호, 문서 반복, 폐기 뒤 사용, 보관 — 을 네 축(등록·공고 25 · 결재·절차 25 · 대장 기재 25 · 폐기·관리 25)으로 견주어 **등록되지 않은 인영·결재 전 날인·폐기한 관인으로 찍은 문서·번호가 겹치거나 뛴 대장을 행 번호**로 짚습니다. 야간은 기본 **22:00~06:00**(조정 가능), 연속번호는 관인별/전체 기준을 고를 수 있고, 공고 유예일도 옵션입니다. 점수는 네 축 100점(95 A+ · 85 A · 75 B · 60 C · 아래 D)이고 표본 두 벌로 재현됩니다 — 손볼 곳이 많은 달 **60.5 C**(발견 8건: 높음 4·보통 3·낮음 1), 잘 관리된 달 **100.0 A+**. 근거는 「행정업무의 운영 및 혁신에 관한 규정」 시행규칙 제4절(관인의 관리)·관인대장 별지 제7호서식·제32조(관인 공고). 판정이 끝나면 이번 주에 고칠 셋과 보고 문장을 만듭니다. 단위 테스트 **48**, Playwright E2E **45/45**, H1~H7 **15/15**.
- **110 `breachline` — Breachline, 유출은 알게 된 때부터 72시간** (`https://changgi.github.io/breachline/`, MIT · G4 · 기록·고문서)
  개인정보 유출 사고 대장을 넣으면 사고마다 **여덟 자리** — 인지일시, 72시간 안의 통지, 통지의 여섯 항목, 통지 방법과 공고, 신고 대상, 신고 기한·기관, 사고 기록, 담당·조치 — 를 네 축(시한 30 · 통지 내용 25 · 신고 25 · 기록 20)으로 견주어 **늦은 통지와 빠진 신고를 사고번호**로 짚습니다. 시계는 **알게 된 때**에 시작하고, 통지 6항목(유출 항목·시점과 경위·정보주체가 할 수 있는 조치·피해 구제 방법·담당부서와 연락처), 개별 통지가 어려울 때 **30일 이상 공고**, **1천명 이상·민감정보·고유식별정보·불법 접근**이면 신고 대상과 기한, 신고 기관을 봅니다. 점수는 네 축 100점(95 A+ · 85 A · 75 B · 60 C · 아래 D). 근거는 「개인정보 보호법」 제34조와 시행령 제39조·제40조. 표본은 손볼 곳이 많은 달 **62.0 C**(발견 9건: 높음 6·보통 3), 잘 관리된 달 **100.0 A+**. 단위 테스트 **39**, Playwright E2E **50/50**, H1~H7 **15/15**.
- **111 `minutebook` — Minutebook, 이 회의록은 결정을 남겼는가** (`https://changgi.github.io/minutebook/`, MIT · G4 · 기록·고문서)
  회의록 대장을 넣으면 회의마다 **여덟 신호** — 개최 정보, 참석·의장, 상정 안건, 발언 요지, 결정 사항, 표결 내용, 할 일, 공개·등록 — 로 판정하고 **비어 있는 자리를 회의 번호**로 짚습니다. 회의번호 형식·연속, 회의명·개최기관·일시·장소, 참석·의장·배석, 안건 번호, 발언의 충분함, 결과 낱말(가결·부결·보류·승인·확정), 찬성·반대·기권과 사유, 조치의 담당·기한과 기한 경과, 비공개 시 **정보공개법 제9조 제1항의 호**와 등록번호를 봅니다. 점수는 신호별 충족 비율의 합 100점에서 **높은 지적이 붙은 회의의 비율(최대 35점)**을 뺀 값이고 90 A · 80 B · 70 C · 60 D · 아래 F입니다. 근거는 「공공기록물 관리에 관한 법률」 제17조와 시행령 제18조 제2항(명칭·개최기관·일시·장소·참석자·배석자 명단·진행 순서·상정 안건·발언 요지·결정 사항·표결 내용), 정보공개법 제9조. 표본은 가상 기록원의 가상 회의 8건으로, 결정을 남기지 못한 대장 **59.5 F**(안건 11·결정 11·할 일 7·기한 경과 4·지적 38건: 높음 6·보통 22·낮음 10), 결정을 남긴 대장 **100.0 A**. 단위 테스트 **13**, Playwright E2E **33/33**, H1~H7 **12/12**.
- **112 `sunlight` — Sunlight, 이 청구는 제때 답해졌는가** (`https://changgi.github.io/sunlight/`, MIT · G4 · 기록·고문서)
  정보공개 청구 처리 대장을 넣으면 청구마다 **여덟 신호** — 접수 등록, 결정 기한, 연장 통지, 제3자 절차, 비공개 근거, 수수료, 결정 통지, 불복 처리 — 를 견주어 **늦은 청구와 근거 없는 비공개를 접수번호**로 짚습니다. 접수일부터 **10일(연장 시 20일)** 결정, 10일을 넘길 때 연장 사유와 통지일, 제3자 통지일이 결정 전인지와 의견 기록, 비공개·부분공개에 **정보공개법 제9조 제1항의 호**, 수수료(0 포함), 결정일부터 10일 안의 통지, 이의신청 **7일** 결정과 결과를 봅니다. 점수는 신호별 충족 비율의 합 100점에서 **높은 지적이 붙은 청구의 비율(최대 35점)**을 뺀 값이고 90 A · 80 B · 70 C · 60 D · 아래 F입니다. 근거는 정보공개법 제11조·제9조·제17조·제18조. 날짜는 표에 적힌 달력일로 세고 토·공휴일을 빼지 않으므로 10일을 넘긴 청구는 연장 통지와 함께 다시 확인하라고 화면에 적었습니다. 표본은 가상 기록원의 가상 청구 8건으로, 늦고 비어 있는 대장 **56.5 F**(지연 2·결정 없음 1·평균 13.9일·지적 13건: 높음 7·보통 4·낮음 2), 기한을 지킨 대장 **100.0 A**. 단위 테스트 **13**, Playwright E2E **33/33**, H1~H7 **12/12**.

- 여섯 다 **G4 · 기록·고문서**(doc)로 배치했습니다 — Gazette는 72 `Formcheck`·104 `Approvalcheck`와 공고·공문 계열, Onloan은 63 `Auditrail`·102 `Custody`와 대여·인수인계 계열, Sealbook은 104 `Approvalcheck`·97 `Quorum`과 관인·결재 계열, Breachline은 45 처리방침 대조표·70 `NoticeWatch`·101 `Consentcheck`와 개인정보 의무 계열, Minutebook은 68 `Carryover`·97 `Quorum`과 회의·의결 계열, Sunlight는 81 `Openclock`·71 `Unseal`과 정보공개 계열로 이어집니다. 그래서 칩은 G4 63 → **69**, 기록·고문서 56 → **62**, 개발·도구는 19 그대로입니다.
- 썸네일은 여섯 사이트의 라이브 첫 화면에 표본 판정(**76.6 B / 75.8 B / 60.5 C / 62.0 C / 59.5 F / 56.5 F**)이 뜬 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 6장(37,412B·40,498B·37,142B·38,570B·36,798B·34,848B)입니다.
- 카드·`hub/catalog.json`(112건)·`hub/hub-nav.js`(112항목) 세 곳에 같은 주소로 넣고, 개수 표기(106 → 112)와 히어로·사실 띠·라이브 띠·갤러리 제목(「백여섯 점」→「**백열두 점**」, EN "One hundred and six → One hundred and twelve works")·A4 요약서 라벨·`/hub/` 정적 칩까지 함께 맞췄습니다. `catalog.json` 112건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함, id 중복 0, 카드 앵커 112 = 카탈로그 112 = 내비 112).
- 배포 전 로컬 실측: `design-17` **4면(`/`·`/hub/` × KO/EN) 100.0 A+ · P0 게이트 4/4** · `ui-craft strict` `index.html`·`hub/index.html` **2/2 PASS 100.0**(CORE 6/6 · EXT 9/9) · 갤러리 카드 **112장**·칩 112/13/15/13/**69**/2 일치 · 딥링크 `?lang=ko|en#w-gazette|onloan|sealbook|breachline|minutebook|sunlight`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부) · EN 카드에 보이는 국문 **0** · 넘침 0px · 콘솔 오류 0.
- 검증(2026-12-09 19:17~19:22 KST, 라이브 — `24b0e64`, Pages 배포 19:16 KST): 카탈로그 **112/112 HTTP 200**(저장소 **111/111**, urllib GET·gh) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 모두 0px, 콘솔·페이지 오류 0 — 첫 측정에서 홈 KO 1곳이 외부 리소스 503으로 94.0 A가 나와 재측정해 100.0 A+·오류 0으로 확인) · `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · EN 카드에 보이는 국문 **0** · 딥링크 여섯 개가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부) · `/hub/` 카드 **112장**·칩 112/13/15/13/**69**/2 일치 · 라이브 띠 실조작 **112/112 응답** · 여섯 작품의 라이브 주소도 KO/EN **12조합 design-17 100.0 A+ · P0 게이트 12/12**·`ui-craft strict` **12/12 PASS 100.0**, 넘침 0px·콘솔 오류 0(표본 점수 76.6/75.8/60.5/62.0/59.5/56.5 재현, 단위 테스트 27/21/48/39/13/13 PASS).
  원본: `deliverables/portfolio-112-20261209/`(design-17 감사 JSON·MD 2벌(전시장 12조합·여섯 작품 12조합)과 감사 스크린샷, 카드·딥링크·라이브 띠 캡처 10장, catalog-http.json, repos.json, uicraft-live.json).

## 113~116번째 전시 — 문서 판본·처리방침·영향평가·웹 접근성 4점 (2026-12-09)

AH그룹(`Revline`·`Policyline`)과 AI그룹(`Pialine`·`Accesscheck`)에서 라이브 배포·검증을 마친 4종을 그대로 걸었습니다. 넷 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 대장·방침·화면은 브라우저를 떠나지 않습니다.

- **113 `revline` — Revline, 이 문서는 어느 판이 유효한가** (`https://changgi.github.io/revline/`, MIT · G4 · 기록·고문서)
  문서 개정·배포 대장을 그대로 넣으면 문서마다 **여덟 신호** — 등록·번호 12, 개정 번호 12, 개정일 정합 12, 승인 14, 시행 14, 배포 통제 14, 폐지·회수 12, 검토 주기 10 — 을 견주어 **유효한 판을 말할 수 없는 문서를 문서번호**로 짚습니다. 개정번호는 `Rev.2`·`제2차`·`2.0`·`B`를 모두 읽고 상태는 시행·폐지·예고·초안(영문 In force·Withdrawn·Announced·Draft), 검토 주기는 미기재 시 2년을 적용하며, 쉼표·탭·엑셀 복사 표를 그대로 받습니다. 점수는 신호별 충족 비율의 합에서 **높은 지적이 붙은 문서의 비율**만큼 뺀 값(A+ 95 · A 90 · B 80 · C 70 · D 60 · 아래 F). 근거는 「행정업무의 운영 및 혁신에 관한 규정」 제6조·제10조·제11조·제17조, 「공공기록물 관리에 관한 법률 시행령」 제20조(생산등록번호), ISO 9001:2015 7.5.3. 표본은 가상 기관 한빛기록원의 가상 문서 13종·개정 24건으로, 통제가 서지 않은 대장 **61.0 D**(지적 16건: 높음 9·보통 6·낮음 1), 잘 관리된 대장 **100.0 A+**. 판정이 끝나면 이번 달에 고칠 셋과 보고 문장을 만들고 문장 복사·Markdown·CSV·인쇄로 내보냅니다. 단위 테스트 **17**, Playwright E2E **33/33**.
- **114 `policyline` — Policyline, 이 방침은 법이 정한 것을 말하는가** (`https://changgi.github.io/policyline/`, MIT · G4 · 기록·고문서)
  게시한 개인정보 처리방침을 그대로 붙여넣으면 **법정 기재 항목 16개**를 네 축 — 목적·항목·보유 28, 제공·위탁·국외 26, 권리·책임·안전 24, 공개·운영 22 — 으로 나누어 세고, 조항은 있는데 안이 빈 자리를 **줄 번호**로 짚습니다. 항목마다 요건을 나누어 세므로(제3자 제공 = 받는 자 + 목적 + 항목 + 보유 기간) “제공하고 있습니다” 한 줄로는 통과하지 못하고, 갖춤 1·부실 절반·누락 0으로 가중하며 해당 없음은 분모에서 뺍니다. 번호·마크다운 제목으로 나뉘면 요건을 그 절 안에서, 아니면 글 전체에서 찾고, 표로 붙인 제공·위탁 내역과 `.txt`·`.md`·`.html`(2MB까지)도 읽습니다. 감점은 빠진 필수 항목의 비율(A+ 95 · A 90 · B 80 · C 70 · D 60 · 아래 F). 근거는 「개인정보 보호법」 제30조 제1항 각 호, 같은 법 시행령 제31조 제1항 각 호·제2항·제3항. 표본은 가상 방침 25줄로, 빠진 곳이 많은 방침 **61.2 D**(항목 16: 갖춤 5·부실 5·누락 1·해당 없음 5, 지적 7건: 높음 1·보통 5·낮음 1), 갖춘 방침 **100.0 A+**. 단위 테스트 **11**, Playwright E2E **33/33**.
- **115 `pialine` — Pialine, 이 시스템은 영향평가를 받았는가** (`https://changgi.github.io/pialine/`, MIT · G4 · 기록·고문서)
  개인정보 영향평가 대장을 한 표로 붙이면 시스템마다 **여덟 신호** — 대상 판정 20, 실시 시점 14, 평가서 항목 16, 위험요인·개선 14, 고려사항 12, 평가기관 8, 제출 10, 규모 산정 6 — 을 견주어 **평가가 빠졌거나 늦은 시스템을 행 번호**로 짚습니다. 시행령 제35조의 네 갈래(민감·고유식별 5만 / 연계 50만 / 100만 / 평가 뒤 운용체계 변경), 설계·분석 단계 실시와 제출일 ≤ 운용시작일, 평가서 여섯 항목, 위험요인·개선조치, 고려사항(보유기간·민감정보·제3자 제공), 지정 평가기관 의뢰(‘자체’는 확인 대상), 제출일, ‘약’이 아닌 인원 수치를 봅니다. 감점은 **높은 지적이 붙은 시스템의 비율 × 40점**(최대 40)이고, 공개(영 제38조③)는 재량이라 점수에서 빼고 그 이유를 화면에 적었습니다. 근거는 「개인정보 보호법」 제33조와 시행령 제35조·제37조·제38조. 표본은 가상 대장으로, 평가가 빠진 대장 **61.1 D**(시스템 11·대상 7·평가 실시 6·평가 없음 3, 지적 18건: 높음 6·보통 7·낮음 5), 갖춘 대장 **100.0 A+**. 이름·연락처·주민등록번호 없이 규모만으로 판정합니다. 단위 테스트 **15**, Playwright E2E **33/33**, H1~H7 **12/12**.
- **116 `accesscheck` — Accesscheck, 이 화면은 누구에게나 닿는가** (`https://changgi.github.io/accesscheck/`, MIT · G4 · 기록·고문서)
  공공 웹 화면의 HTML을 그대로 붙이면 **여덟 신호** — 문서 기반 10, 제목 구조 12, 대체 텍스트 16, 표 구성 12, 입력 레이블 14, 링크·버튼 이름 12, 키보드·건너뛰기 12, 변화·알림 12 — 을 세어 **보조기술이 닿지 않는 자리를 줄 번호**로 짚습니다. `html[lang]`·title·viewport, h1 하나와 제목 단계, `img[alt]`(장식용 빈 alt 인정)·svg 이름, `th`·`caption`·`th[scope]`, `label[for]`·`aria-label`·`aria-labelledby`와 `fieldset`·`legend`, 모호한 링크 이름, 양수 `tabindex`·클릭만 붙은 div·건너뛰기 링크, `meta refresh`·`marquee`·표시 없는 `target="_blank"`를 봅니다. HTML 문자열로 기계 확인이 되는 항목만 세고(명도 대비 실측·스크린리더 낭독·동작 검사 제외), 붙여넣은 HTML을 실행하지도 전송하지도 않습니다. 감점은 높은 지적 하나에 2점(최대 16점). 근거는 「한국형 웹 콘텐츠 접근성 지침 2.2」(KWCAG 2.2, KS X OT0003:2022) 4원칙·14지침·33검사항목. 표본은 가상 기관 한빛기록원의 가상 화면으로, 흔한 결함이 있는 화면 **68.6 D**(요소 43·검사 48·통과율 83.3%, 지적 8건: 높음 3·보통 3·낮음 2), 갖춘 화면 **100.0 A+**. 단위 테스트 **19**, Playwright E2E **33/33**, H1~H7 **12/12**.

- 넷 다 **G4 · 기록·고문서**(doc)로 배치했습니다 — Revline은 72 `Formcheck`·104 `Approvalcheck`와 문서 판본·결재 계열, Policyline은 70 `NoticeWatch`·101 `Consentcheck`와 처리방침·개인정보 의무 계열, Pialine은 85 `Sunset`·110 `Breachline`과 개인정보 의무 계열, Accesscheck는 116번째로 공공 화면·접근성 계열을 엽니다. 그래서 칩은 G4 69 → **73**, 기록·고문서 62 → **66**, 개발·도구 19 그대로입니다.
- 썸네일은 네 사이트의 라이브 첫 화면에 표본 판정(**61.0 D / 61.2 D / 61.1 D / 68.6 D**)이 뜬 1920×1208 화면을 1/2로 줄인 **960×604 WebP** 4장(37,106B·33,076B·38,532B·30,284B)입니다.
- 카드·`hub/catalog.json`(116건)·`hub/hub-nav.js`(116항목) 세 곳에 같은 주소로 넣고, 개수 표기(112 → 116)와 히어로·사실 띠·라이브 띠·갤러리 제목(「백열두 점」→「**백열여섯 점**」, EN "One hundred and twelve → One hundred and sixteen works")·A4 요약서 라벨·`/hub/` 정적 칩까지 함께 맞췄습니다. `catalog.json` 116건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함, id 중복 0, 카드 앵커 116 = 카탈로그 116 = 내비 116).
- 배포 전 로컬 실측: `design-17` **4면(`/`·`/hub/` × KO/EN) 100.0 A+ · P0 게이트 4/4** · `ui-craft strict` `index.html`·`hub/index.html` **2/2 PASS 100.0**(CORE 6/6 · EXT 9/9) · 갤러리 카드 **116장**·칩 116/13/15/13/**73**/2·분야 116/66/8/8/1/7/7/19 일치 · 딥링크 `?lang=ko|en#w-revline|policyline|pialine|accesscheck`가 카드 인뷰·`is-share-target`·썸네일 960px로 착지(1920·390 전부) · EN 카드에 보이는 국문 **0** · 넘침 0px · 콘솔 오류 0.
- 검증(2026-12-09 19:54~20:00 KST, 라이브 — `c54d0ab`, Pages 배포 19:52 KST): 카탈로그 **116/116 HTTP 200**(저장소 **115/115**, urllib GET·gh) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 모두 0px, 콘솔·페이지 오류 0) · `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · EN 카드에 보이는 국문 **0** · 딥링크 네 개(8조합)가 카드 인뷰(top 342~357px)·`is-share-target`·썸네일 376px로 착지(390에서는 top 176px) · `/hub/` 카드 **116장** · 라이브 띠 실조작 **116/116 응답**(HTTP 코드 직접 확인 114 — 미확인 2곳 provenance-records-for-jira·archive-keeper는 GitHub 저장소 페이지라 CORS로 직접 확인 불가, 둘 다 연결됨) · 네 작품의 라이브 주소도 KO/EN **8조합 design-17 100.0 A+ · P0 게이트 8/8**·`ui-craft strict` **8/8 PASS 100.0**, 넘침 0px·콘솔 오류 0(표본 점수 61.0/61.2/61.1/68.6 재현, 단위 테스트 17/11/15/19 PASS).
  EN 카드의 신호 배점 표기를 `in scope 20` → `in scope (20 points)`로 다듬은 `64691b1` 배포 뒤(20:04 KST) 같은 12조합을 다시 재어 `design-17` **12/12 100.0 A+ · 게이트 12/12**·`ui-craft strict` **12/12 PASS 100.0**(넘침 0px·오류 0)을 확인했고, 산출물 스크린샷도 최종 상태에서 다시 떴습니다.
  원본: `deliverables/portfolio-116-20261209/`(design-17 감사 JSON·MD 2벌(전시장 12조합·네 작품 8조합)과 감사 스크린샷, `hero-ko-1920.png`·`gallery-113-116-ko-1920.png`·카드·딥링크·라이브 띠 캡처 13장, catalog-http.json, repos.json, deeplink.json, dom.json, uicraft-live.json, uicraft-apps.json).


## 117~120번째 전시 — 업무 메일·폐기 절차·웹기록물·고영향 AI 4점 (2026-12-09)

AJ그룹(`Mailstamp`·`Disposalline`)과 AK그룹(`Webline`·`Impactline`)에서 라이브 배포·검증을 마친 4종을 그대로 걸었습니다. 넷 다 정적 페이지(GitHub Pages), 서버 없음, MIT, KO/EN 전환(`?lang=en`), 외부 CDN 0이고, 붙여넣은 대장은 브라우저를 떠나지 않습니다.

- **117 `mailstamp` — Mailstamp, 이 메일은 기록으로 남았는가** (`https://changgi.github.io/mailstamp/`, MIT · G4 · 기록·고문서)
  업무용 전자우편 대장을 한 표로 붙이면 계정마다 **여덟 신호** — 계정 파악 12, 수집 방식 14, 등록·식별자 16, 보존기간 12, 본문·첨부 12, 개인정보 10, 퇴직·인계 12, 점검·보관 12 — 을 견주어 **기록이라고 부를 수 없는 메일함을 한 줄씩** 짚습니다. 계정 유형(업무·공용·시스템·개인)과 개인 메일 업무 처리, 자동 수집(아카이빙·저널링)·수동·미수집, 기록시스템 등록과 등록번호 고유성, 보존기간 책정(영 제26조), 첨부의 본문 포함·링크만·누락, 개인정보 포함 표기, 퇴직자 계정 인계, 1년 안 점검과 기록시스템 보관을 봅니다. 수집과 등록은 다른 일로 셉니다. 감점은 **높은 지적이 붙은 계정의 비율 × 40점**(최대 40, A+ 95 · A 90 · B 80 · C 70 · D 60 · 아래 F). 근거는 「공공기록물 관리에 관한 법률」 제18조, 같은 법 시행령 제20조(생산·접수 시 등록번호·첨부물 분리 등록)·제26조·제27조·제28조, 「행정업무의 운영 및 혁신에 관한 규정」 제18조 제6항(전자우편으로 받은 문서의 등록). 표본은 가상 기관 한빛기록원의 가상 대장으로, 기록 밖의 메일함 **57.7 F**(계정 11·자동 수집 7·등록 7·미수집 4, 지적 34건: 높음 11·보통 21·낮음 2), 갖춘 대장 **100.0 A+**. 메일 본문·주소 없이 판정하고 표본 주소는 전부 `example` 도메인. 단위 테스트 **15**, Playwright E2E **33/33**, 라이브 실조작 **18/18**, H1~H7 **14/14**.
- **118 `disposalline` — Disposalline, 이 기록물은 폐기해도 되는가** (`https://changgi.github.io/disposalline/`, MIT · G4 · 기록·고문서)
  기록물 평가·폐기 대장을 한 표로 붙이면 철마다 **여덟 신호** — 대상 선정 14, 생산부서 의견 14, 전문요원 심사 16, 심의회 심의 16, 집행 시점 10, 폐기 방법·감독 12, 증명·대장 10, 금지·보류 준수 8 — 을 견주어 **순서가 끊긴 폐기를 철 한 줄씩** 짚습니다. 기산일(완결 다음 연도 1/1)과 만료일 계산, 기한 경과 철의 대상 표기(영구 기록물 포함), 생산부서 의견조회 회신(영 제43조①), 전문요원 심사 없는 심의(법 제27조①), 평가심의회의 재책정·보류·폐기 의결과 심의일, 의결 전 집행 여부(집행일 ≥ 심의일), 파쇄·용해·삭제·위탁과 위탁 시 입회·감독(법 제27조③), 폐기 대장·폐기증명서, 폐기 금지 통보 기록물의 존치(법 제27조의3)를 봅니다. 폐기는 되돌릴 수 없고 순서를 건너뛴 폐기는 처벌 대상입니다(법 제50조). 감점은 **높은 지적이 붙은 철의 비율 × 40점**(최대 40). 근거는 같은 법 제27조·제27조의2·제27조의3·제50조, 시행령 제26조 제5항(기산일)·제43조(의견조회 → 심사 → 심의, 심의회 5명 이내·민간전문가 2명 이상·위탁 감독). 표본은 가상 대장으로, 절차가 끊긴 대장 **53.6 F**(철 12·기한 경과 9·폐기 집행 5·미처리 2·기록물 5,180건, 지적 20건: 높음 13·보통 5·낮음 2), 갖춘 대장 **100.0 A+**. 단위 테스트 **15**(기산일 경계 2019/5년=2024-12-31 경과 · 2021/5년=2026-12-31 미도래 포함), E2E **33/33**, 라이브 **18/18**, H1~H7 **14/14**.
- **119 `webline` — Webline, 이 웹사이트는 기록으로 남는가** (`https://changgi.github.io/webline/`, MIT · G4 · 기록·고문서)
  공공 웹사이트·블로그·SNS 대장을 한 표로 붙이면 사이트마다 **여덟 신호** — 대상 파악 12, 수집 주기 14, 수집 방식 12, 수집 범위 14, 보존 포맷 14, 재현 환경 12, 메타데이터 10, 검수·보관 12 — 을 견주어 **개편마다 지워진 화면이 기록으로 남았는지** 판정합니다. 사이트 유형(웹사이트·블로그·SNS·포털)과 상태(운영·폐지예정), 수집 주기와 최근 1년 수집, 크롤러·수동·미수집, URL 이하 전체·일부·첫 페이지만, WARC(ISO 28500)/K-WARC·PDF·스크린샷·없음, 캡처 재현 가능·불가·미확인, 메타데이터 완비·일부·없음, 국가기록원·기관서버·공유드라이브·개인PC 보관을 봅니다. 수집과 보존은 다른 일로 셉니다. 감점은 **높은 지적이 붙은 사이트의 비율 × 40점**(최대 40). 근거는 「공공기록물 관리에 관한 법률 시행령」 제2조 제10호(웹기록물의 정의 — 사이트 운영·구축 관리정보 포함)·제46조의2(영구기록물관리기관의 수집·관리, 보호조치 해제 협조, 중복·손상 시 심의 후 폐기)·제46조 제2항(진본성·무결성·신뢰성·이용가능성과 표준보존패키지). 표본은 가상 사이트 대장으로, 기록 밖의 웹사이트 **53.6 F**(사이트 12, 지적 45건: 높음 14·보통 23·낮음 8), 갖춘 대장 **100.0 A+**(6곳). 열 이름이 달라도 알아보고 없는 열은 건너뜁니다. 단위 **15**, E2E **33/33**, 라이브 **18/18**, H1~H7 **14/14**.
- **120 `impactline` — Impactline, 이 AI는 고영향인가** (`https://changgi.github.io/impactline/`, MIT · G4 · 기록·고문서)
  고영향 AI 대장을 한 표로 붙이면 시스템마다 **여덟 신호** — 고영향 판단 12, 영향평가 14, 영향 대상 14, 기본권·범위 12, 지표·사용행태 12, 위험 조치 12, 인간 감독 12, 문서·공개 12 — 을 견주어 **법이 고영향으로 드는 영역인데 ‘아니오’로 적어 둔 시스템**을 짚습니다. 활용 영역과 고영향 판단, 영향평가 실시와 1년 안 점검, 영향 대상·취약계층 반영(영 제28조 제1호), 기본권 유형과 사회·경제적 영향 범위(2·3호), 정량·정성 지표와 산출방식·사용 행태(5·4호), 위험의 예방·완화·손실 복구(6호, 법 제34조), 사람의 관리·감독 지정과 기록(법 제34조 제1항 제4호), 문서 작성·보관과 게시(영 제27조)를 봅니다. 고영향 판단과 평가는 다른 일로 셉니다. 감점은 **높은 지적이 붙은 시스템의 비율 × 40점**(최대 40). 근거는 「인공지능 발전과 신뢰 기반 조성 등에 관한 기본법」 제2조 제4호·제33조·제34조·제35조, 같은 법 시행령 제27조·제28조. 개인정보 영향평가를 보는 115 `Pialine`과는 **법률·축·표본이 다릅니다**. 표본은 가상 대장으로, 평가 밖의 시스템 **50.1 F**(시스템 11, 지적 55건: 높음 12·보통 24·낮음 19), 갖춘 대장 **100.0 A+**(6건). 단위 **15**, E2E **33/33**, 라이브 **18/18**, H1~H7 **14/14**.

- 넷 다 **G4 · 기록·고문서**(doc)로 배치했습니다 — Mailstamp은 109 `Formatcheck`·113 `Revline`과 기록 등록·대장 계열, Disposalline은 85 `Sunset`(개인정보 파기)·63 `Auditrail`과 폐기·감사 계열, Webline은 110 `Breachline`·119번째로 웹 수집·보존 계열을 열고, Impactline은 115 `Pialine`(개인정보 영향평가)과 나란히 AI 법령 계열을 잇습니다. 그래서 칩은 G4 73 → **77**, 기록·고문서 66 → **70**, 개발·도구 19 그대로입니다.
- 썸네일은 네 사이트의 라이브 첫 화면(표본 판정 **57.7 F / 53.6 F / 53.6 F / 50.1 F**가 뜨는 1920×1208)을 1/2로 줄인 **960×604 WebP** 4장(45,656B·44,358B·46,420B·51,656B)입니다.
- 카드·`hub/catalog.json`(120건)·`hub/hub-nav.js`(120항목) 세 곳에 같은 주소로 넣고, 개수 표기(116 → 120)와 히어로·사실 띠·라이브 띠·갤러리 제목(「백열여섯 점」→「**백스물 점**」, EN "One hundred and sixteen → One hundred and twenty works")·A4 요약서 라벨(KO/EN)·`/hub/` 정적 칩까지 함께 맞췄습니다. `catalog.json` 120건은 schema v1.0(jsonschema) 검증을 통과했습니다(요약 120자 제한 포함, id 중복 0, 카드 앵커 120 = 카탈로그 120 = 내비 120).
- 배포 전 로컬 실측: `design-17` **4면(`/`·`/hub/` × KO/EN) 100.0 A+ · P0 게이트 4/4** · `ui-craft strict` `index.html`·`hub/index.html` **2/2 PASS 100.0**(CORE 6/6 · EXT 9/9) · 갤러리 카드 **120장**·칩 120/13/15/13/**77**/2·분야 120/70/8/8/1/7/7/19 일치 · 딥링크 `?lang=ko|en#w-mailstamp|disposalline|webline|impactline`가 카드 인뷰·`is-share-target`·썸네일 376px로 착지(1920·390 전부) · EN 카드에 보이는 국문 **0** · 넘침 0px · 콘솔 오류 0.
- 검증(2026-12-09 20:36~20:47 KST, 라이브 — `03676a3`, Pages 배포 20:34 KST): 카탈로그 **120/120 HTTP 200**(저장소 **119/119**, urllib GET·gh) · `design-17` **12조합(6면 × KO/EN) 100.0 A+ · P0 게이트 12/12**(넘침 1920/390 모두 0px, 콘솔·페이지 오류 0) · `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · EN 카드에 보이는 국문 **0** · 딥링크 네 개(8조합)가 `is-share-target`으로 표시되고 썸네일 376px(390에서는 350px)로 착지 · `/hub/` 카드 **120장**·칩 120 · 라이브 띠 실조작 **120/120 응답**(`#liveCheckBadge` "120/120 응답", 셀 120칸) · 네 작품의 라이브 주소도 KO/EN **8조합 design-17 100.0 A+ · P0 게이트 8/8**·`ui-craft strict` **8/8 PASS 100.0**, 넘침 0px·콘솔 오류 0(표본 점수 57.7/53.6/53.6/50.1 재현, 단위 테스트 15/15/15/15 PASS).
  원본: `deliverables/portfolio-120-20261209/`(design-17 감사 JSON·MD 2벌(전시장 12조합·네 작품 8조합)과 감사 스크린샷, `hero-ko-1920.png`·`gallery-117-120-ko-1920.png`·카드·딥링크·라이브 띠 캡처 20장, catalog-http.json, repos.json, dom.json, livebar.json, uicraft-live.json, uicraft-apps.json).

## 121~124번째 전시 — 보조금·데이터·권한·진본성 4점 + AI 자격 55건 (2026-12-09 밤)

같은 날 밤에 라이브로 올린 판정 도구 네 점을 걸고, `#credentials`를 마흔 건에서 **쉰다섯 건**으로 넓혔습니다. 이력서·경력기술서·요약서도 이 수치로 다시 만들었습니다.

- **121 `grantcheck` — Grantcheck, 이 보조금은 정산될 수 있는가** (`https://changgi.github.io/grantcheck/`, MIT · G4 · 공공·법령)
  보조금 집행·정산 대장을 **여덟 신호** — 교부 결정 12, 용도·변경 16, 증빙 14, 집행·기한 12, 자부담 10, 이자·잔액 12, 정산 14, 기본·종료 10 — 으로 견주고, 교부일과 집행기한의 앞뒤·용도 외 사용·변경 승인·증빙·초과 집행·기한 후 집행·자부담·미처리 이자·2개월 정산·1억원 이상 검증을 봅니다. 근거는 「보조금 관리에 관한 법률」과 같은 법 시행령 제12조·제12조의2.
- **122 `datafit` — Datafit, 이 데이터는 쓸 수 있게 공개됐는가** (`https://changgi.github.io/datafit/`, MIT · G4 · 공공·법령)
  공공데이터 개방 대장을 **형식 12 · 인코딩 10 · 결측 16 · 키 고유 12 · 메타데이터 16 · 갱신 14 · 이용허락 12 · 개인정보 8**로 판정합니다. 근거는 「공공데이터의 제공 및 이용 활성화에 관한 법률」 제22조·제23조·제24조.
- **123 `scopecheck` — Scopecheck, 이 에이전트는 무엇까지 할 수 있는가** (`https://changgi.github.io/scopecheck/`, MIT · G4 · AI·에이전트)
  MCP 도구 권한 대장을 **최소 권한 14 · 파괴적 동작 14 · 외부 전송 14 · 비밀 접근 12 · 승인 관문 14 · 범위 한정 12 · 기록·감사 10 · 선언 정합 10**으로 판정합니다. 근거는 MCP 사양(2025-11-25) 보안·신뢰 절, OWASP MCP Security Cheat Sheet, OWASP LLM06.
- **124 `attest` — Attest, 이 전자기록은 지금도 진본인가** (`https://changgi.github.io/attest/`, MIT · G4 · 기록·고문서)
  전자기록 진본성 대장을 **전자서명 14 · 서명 검증 14 · 해시·무결성 14 · 시점확인 10 · 변환·이관 14 · 보관 매체 12 · 통제·기록 12 · 재검증 10**으로 판정합니다. 근거는 「전자문서 및 전자거래 기본법」 제5조·제6조, 「전자서명법」 제3조, ISO 15489-1:2016.

- **자체 검증(2026-12-09)** — 각 저장소의 출시 하네스(`python3 harness/check.py`)가 **12/12 통과**, 단위 시험은 **35 · 31 · 29 · 32개 전부 passed**(H4). 라이브 화면에서 표본을 직접 눌러 손볼 곳이 많은 대장 **73.1 · 71.3 · 71.6 · 68.0 C**, 요건을 갖춘 대장 **모두 100.0 A+**를 확인했습니다. 네 사이트 × KO/EN **8조합 design-17 100.0 A+ · 게이트 8/8**(`deliverables/portfolio-124-20261209/d17-apps/`).
- **#credentials — 마흔 → 쉰다섯 건, 7기관.** Microsoft Learn을 **배지 30 · 트로피 17 · 41,150 XP · 수준 7**(2차 스윕에서 트로피 8개 추가: GitHub Copilot 에이전트 · Azure 네트워크 보안 · Copilot Studio 연결 에이전트 · Azure Cosmos DB · VPN·ExpressRoute · AI 인증·RBAC · AI 거버넌스·DLP · Azure ML 생성 AI)로, Hugging Face를 **Agents Course Unit 1 + The MCP Course Unit 1 두 인증서**로 갱신했습니다. MS Learn 공개 프로필은 로그아웃 상태에서 0으로 보이므로 카드에 그 사실과 확인 시각(21:27)을 적었습니다.
- **문서** — 이력서(A4 1쪽, KO/EN)는 지표 띠 **794쪽 · 124점**과 `AI 자격 · 수료 55건` 띠를 넣어 재생성했고, 경력기술서(A4 **4쪽**, KO/EN PDF·.doc)에는 **12. AI 자격·수료** 절을 새로 넣었습니다. 렌더 검증(여백·상자 겹침) 문제 0.
- **개수 동기화** — 카드 124 · `hub/catalog.json` 124건 · `hub/hub-nav.js` 124항목 · SUITE 124/13/15/13/**81**/2 · FIELD 124/**71**/**10**/8/1/**8**/7/19 · 히어로 «124점» · 갤러리 제목 «백스물네 점».
- **검증(2026-12-09 21:27~21:38 KST, 라이브 — `3a9e92f`, Pages 배포 21:37 KST)**: 카탈로그 **124/124 HTTP 200**(저장소 **123/123** — 저장소 없이 주소만 있는 `records-ai-workspace` 1건 제외) · `design-17` **12조합 100.0 A+ · P0 게이트 12/12**(1920/390 넘침 0px, 콘솔·페이지 오류 0) · `ui-craft strict` **12/12 PASS 100.0**(CORE 6/6 · EXT 9/9) · 390px 가로 넘침 0px.
  원본: `deliverables/portfolio-124-20261209/` — `hero-ko-1920.png` · `gallery-121-124-ko.png`(네 카드 2×2) · `credentials-ko-1920.png`/`credentials-en-1920.png` · `resume-20261209-ko-preview.png`·`-en-preview.png` · `career-20261209-ko-p3-credentials.png` · `d17-final/`·`d17-apps/` 감사 JSON·MD · `catalog-http.json` · `repos.json` · `uicraft-final.json`.
