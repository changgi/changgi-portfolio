/* i18n-en.js — 화면에 보이는 글자가 아니라 '읽어 주는 글자'를 영어로 바꾼다.
   aria-label·alt·placeholder·title 은 .i-ko/.i-en 짝을 쓸 수 없어(속성이라) 여기 한 표에 모아 둔다.
   - 사전에 있는 국문 문자열만 바꾸고, 원문은 data-i18n-<attr> 에 남겨 두었다가 한국어로 되돌린다.
   - html[data-lang] 이 바뀌면 다시 적용한다(각 페이지의 언어 단추와 같은 신호).
   2026-12-08: 포트폴리오 6면 ?lang=en 마감 — 화면 낭독기·검색·공유 카드가 영어 화면에서 국문을 읽던 것. */
(function () {
  'use strict';

  var EN = {
    /* ── 2026-12-11 상장 실물 두 점 ───────────────────── */
    '서울특별시장상 상장 원본 — 제 1346 호, 2011년 11월 18일, 장려상(앱 개발 부문), 작품 EcoSeed, 팀 6인 가운데 송창기. 동료 다섯 이름은 가렸습니다 — 확대 보기':
      'Certificate of the Seoul Metropolitan City Mayor\'s prize — No. 1346, 18 November 2011, encouragement award in app development, entry EcoSeed, team of six, Song Chang-gi; five teammates\' names are masked — open larger',
    '서울특별시장상 상장 — 제 1346 호, 2011년 11월 18일, 장려상 앱 개발 부문, 작품 EcoSeed, 수상자 송창기, 동료 다섯 이름은 가림':
      'Seoul Mayor\'s prize certificate — No. 1346, 18 November 2011, encouragement award in app development, entry EcoSeed, awarded to Song Chang-gi, five teammates\' names masked',
    '군산대학교 교수·학습지원센터 튜터상 상장 원본 — 제 8 호, 2009년 1월 29일, 2008년 제1회 황룡 튜터링, 팀 Lusia, 컴퓨터정보공학과 송창기 — 확대 보기':
      'Tutoring award certificate, Kunsan National University Center for Teaching and Learning — No. 8, 29 January 2009, first Hwangnyong tutoring programme 2008, team Lusia, Song Chang-gi, computer information engineering — open larger',
    '군산대학교 교수·학습지원센터 튜터상 상장 — 제 8 호, 2009년 1월 29일, 2008년 제1회 황룡 튜터링, 팀 Lusia, 송창기':
      'Tutoring award certificate, Kunsan National University — No. 8, 29 January 2009, first Hwangnyong tutoring programme 2008, team Lusia, Song Chang-gi',
    /* ── 화면 낭독기 · 공통 ───────────────────────────── */
    '카카오톡 채널 archive100 1:1 채팅 QR 코드': 'archive100 KakaoTalk channel — 1:1 chat QR code',
    '송창기 — 처음으로': 'Song Chang-gi — home',
    '발표자 소개 — 송창기': 'About the speaker — Song Chang-gi',
    '흑백 인물 사진 — 국가기록원 공업연구사 송창기': 'Black-and-white portrait — Song Chang-gi, senior researcher at the National Archives of Korea',
    '흑백 인물 사진 — 송창기': 'Black-and-white portrait — Song Chang-gi',
    '송창기 포트폴리오로': 'Song Chang-gi’s portfolio',
    '관련 링크': 'Related links',
    '언어': 'Language',
    '언어 선택': 'Language',
    '제품군 필터': 'Filter by suite',
    '제품군 필터 — G1 발굴 · G2 망분리 워크벤치 · G3 교육·미디어 · G4 개발 유틸 · G5 허브': 'Filter by suite — G1 discovery · G2 air-gapped workbench · G3 teaching & media · G4 utilities · G5 hub',
    '작품 분야 필터와 키워드 검색': 'Filter by field and search by keyword',
    '검색어 지우기': 'Clear the search',
    '행사별 필터': 'Filter by event',
    '지원 현황': 'Applications',
    '주요 섹션': 'Main sections',
    /* ── 2026-12-19 B2B 홍보 허브 부품 ─────────────────── */
    '디지털 명함 — 송창기': 'Digital business card — Song Chang-gi',
    '핵심 수치': 'Key figures',
    '희망 영역': 'Area',
    '기관 유형': 'Institution type',
    '목적': 'Purpose',
    '시간과 규모': 'Time and size',
    '의뢰 분야 선택': 'Choose a field',
    '협업 유형 선택': 'Choose a kind of collaboration',
    '관심 서비스 선택': 'Choose services of interest',
    '본문으로': 'To the content',
    '책 바로가기': 'Jump to a book',
    '밝은 화면으로 전환': 'Switch to the light screen',
    '키워드 — 예: 빈칸, 예산': 'Keyword — e.g. blank, budget',
    '이름·설명 검색': 'Search name or summary',

    /* ── 첫 화면 · 증빙 갤러리 ─────────────────────────── */
    '증빙 이미지 확대 보기': 'Open the evidence image, enlarged',
    '이전 증빙': 'Previous evidence',
    '다음 증빙': 'Next evidence',
    '닫기': 'Close',
    '소개 영상 닫기 · Close': 'Close the introduction film',
    '송창기 소개 영상 · Song Chang-gi introduction, 44 s': 'Song Chang-gi introduction · 44 s',
    '메이킹 필름 「하루의 기록」 51.6초': 'Making film “A Day’s Record”, 51.6 s',
    '메이킹 필름 「하루의 기록」 제작 포스터': 'Production poster for the making film “A Day’s Record”',
    '메이킹 필름 제작 포스터 확대 보기': 'Open the making-film poster, enlarged',
    '「하루의 기록」 제작 포스터': 'Production poster for “A Day’s Record”',
    '2026 회고 티켓 롤 — 7월 홀로그램 티켓과 실제 화면 갤러리': '2026 retrospective ticket roll — the July holographic ticket and a gallery of real screens',
    '203편 3D 전시관 모바일 화면': 'The 203-film 3D gallery on a mobile screen',
    'Be My Agent Builder에 연결된 archive-tools MCP 13개 도구': 'The thirteen archive-tools MCP tools connected to Be My Agent Builder',
    '6개 기관 통합 분석 — 52건 · 23경보 · 위험도 100': 'Six institutions merged in one analysis — 52 cases · 23 alerts · risk 100',
    '기획서 교체 제출 화면 확대 보기': 'Open the resubmitted proposal screen, enlarged',
    '비 마이 에이전트 제출 화면 — 필수 3건 완료, 접수번호 0381': 'The Be My Agent submission screen — three required items complete, receipt 0381',
    '시연 영상 v2 교체 화면 확대 보기': 'Open the screen where demo video v2 replaced the first, enlarged',
    '시연 영상 링크가 12월 4일 19:26 수정으로 등록된 화면': 'The screen recording the demo-video link as edited at 19:26 on 4 December',
    '운영 엔드포인트 등록 화면 확대 보기 — API 키는 가려져 있음': 'Open the live-endpoint registration screen, enlarged — the API key is masked',
    '운영 엔드포인트 주소가 등록된 화면, 키 값은 가림': 'The screen with the live endpoint registered; the key value is masked',
    '빌더 MCP 도구 13종 화면 확대 보기': 'Open the builder’s thirteen MCP tools, enlarged',
    '빌더의 MCP 서버 화면 — 도구 13종이 읽기 권한으로 로드됨': 'The builder’s MCP server screen — thirteen tools loaded with read permission',
    'Playground 실호출 화면 확대 보기': 'Open the live Playground call, enlarged',
    'Playground에서 빈칸 판독 근거를 요청해 17.8초에 후보·신뢰도 표를 받은 화면': 'A Playground call that asked for the evidence behind a blank reading and returned a candidates-and-confidence table in 17.8 s',
    '바이브 코딩 페스타 작품 1 접수증 — 2026년 12월 7일 최종 저장 화면 확대 보기': 'Open work 1 of the Vibe Coding Festa — the receipt as last saved on 7 December 2026, enlarged',
    '바이브 코딩 페스타 작품 1 접수증 — 최초 접수 12월 4일 16:06 · 최종 저장 12월 7일 13:44': 'Work 1 receipt — first filed 4 December 16:06, last saved 7 December 13:44',
    '바이브 코딩 페스타 작품 2 접수증 — 2026년 12월 7일 최종 저장 화면 확대 보기': 'Open work 2 of the Vibe Coding Festa — the receipt as last saved on 7 December 2026, enlarged',
    '바이브 코딩 페스타 작품 2 접수증 — 최초 접수 12월 4일 16:10 · 최종 저장 12월 7일 13:43': 'Work 2 receipt — first filed 4 December 16:10, last saved 7 December 13:43',
    '공공AX 언컨퍼런스 UC137 발제 허브 화면 확대 보기': 'Open the Public AX unconference UC137 talk hub, enlarged',
    '발제 허브 첫 화면 — 12.18 13:00–18:00, 참가번호 UC137': 'The talk hub’s first screen — 18 Dec 13:00–18:00, participant UC137',
    'Open Agentic Web 라이브 화면 확대 보기 — 43개 기록관·2개 에이전트·5개 사이트 도구·10개 MCP 도구': 'Open the Open Agentic Web live screen, enlarged — 43 archives · 2 agents · 5 site tools · 10 MCP tools',
    'Open Agentic Web 라이브 화면 — 43개 기록관·2개 에이전트·5개 사이트 도구·10개 MCP 도구·0 서버 키 저장': 'The Open Agentic Web live screen — 43 archives · 2 agents · 5 site tools · 10 MCP tools · zero server keys stored',
    'Retention Keeper 검증 기록 확대 보기 — 4팩 51규칙·테스트 83건·타입 오류 0': 'Open the Retention Keeper verification record, enlarged — 4 packs · 51 rules · 83 tests · zero type errors',
    'Retention Keeper 검증 기록 — 83 테스트 통과, 타입 오류 0, 매니페스트 0 errors, 삭제 권한 항상 false': 'The Retention Keeper verification record — 83 tests passing, zero type errors, zero manifest errors, delete permission always false',
    /* ── 06 AI 자격·수료 (2026-12-09) ─────────────────── */
    '수료증 이미지 확대 보기': 'Open the credential image, enlarged',
    '이전 수료증': 'Previous credential',
    '다음 수료증': 'Next credential',
    'OpenAI Academy AI Foundations 배지 화면 확대 보기 — Chang-gi Song, 2026년 12월 9일 발급': 'Open the OpenAI Academy AI Foundations badge, enlarged — issued to Chang-gi Song on 9 December 2026',
    'OpenAI Academy 「AI Foundations」 공개 검증 화면 — Chang-gi Song 이름으로 발급된 배지, 2026년 12월 9일': 'The OpenAI Academy “AI Foundations” public verification page — badge issued to Chang-gi Song, 9 December 2026',
    'OpenAI Academy Accredible 지갑 확대 보기 — Chang-gi Song, 자격 11개: 학습 경로 배지 8종과 Pathway 수료증 2종, AI Foundations': 'Open the OpenAI Academy Accredible wallet, enlarged — Chang-gi Song, eleven credentials: eight learning-path badges and two pathway certificates, AI Foundations',
    'OpenAI Academy Accredible 지갑 화면 — Chang-gi Song, 11 Credentials · 1 Issuer. 학습 경로 배지 8종과 Pathway 수료증 2종, AI Foundations (2026년 12월 21일 발급)': 'The OpenAI Academy Accredible wallet — Chang-gi Song, 11 Credentials · 1 Issuer: eight learning-path badges and two pathway certificates, AI Foundations (issued 21 December 2026)',
    'OpenAI Academy 「Build With AI - OpenAI API Pathway Completion」 공개 수료증 화면 확대 보기 — Chang-gi Song, 자격 번호 204871119, 2026년 12월 21일 발급': 'Open the OpenAI Academy “Build With AI - OpenAI API Pathway Completion” certificate, enlarged — Chang-gi Song, credential 204871119, issued 21 December 2026',
    'OpenAI Academy 「Build With AI - OpenAI API Pathway Completion」 공개 수료증 — Awarded to Chang-gi Song, Credential ID 204871119, Issued December 21, 2026, Expires June 21, 2027': 'The OpenAI Academy “Build With AI - OpenAI API Pathway Completion” certificate — awarded to Chang-gi Song, Credential ID 204871119, issued December 21, 2026, expires June 21, 2027',
    'Claude Academy AI Fluency 수료 배지 화면 확대 보기 — Chang-gi Song, 검증 코드 8c99229f': 'Open the Claude Academy AI Fluency completion badge, enlarged — Chang-gi Song, verification code 8c99229f',
    'Claude Academy 「AI Fluency: Framework and foundations」 수료 배지 — Presented to Chang-gi Song, 2026년 12월 9일 발급, 검증 코드 표시': 'The Claude Academy “AI Fluency: Framework and foundations” completion badge — presented to Chang-gi Song, issued 9 December 2026, verification code shown',
    'Google Skills 자격 화면 확대 보기 — Completions 8개, 798 XP': 'Open the Google Skills credentials page, enlarged — eight completions, 798 XP',
    'Google Skills 자격 화면 — Completions 8개, 누적 798 XP, 이미지 캡셔닝·이미지 생성·인코더-디코더 아키텍처 배지': 'The Google Skills credentials page — eight completions, 798 XP in all, with image captioning, image generation and encoder–decoder badges',
    'AWS Skill Builder 수료증 확대 보기 — Song Chang-gi 이름으로 발급된 수료증 두 장': 'Open the AWS Skill Builder certificates, enlarged — two certificates issued to Song Chang-gi',
    'AWS Skill Builder 수료증 두 장 — 프롬프트 엔지니어링 기초와 AWS AI 비즈니스 전략가, 모두 Awarded to Song Chang-gi, 2026년 12월 9일': 'Two AWS Skill Builder certificates — Essentials of Prompt Engineering and AWS AI Business Strategist, both awarded to Song Chang-gi on 9 December 2026',
    'Provenance 패널 라이브 화면 확대 보기 — HRM-03 분류, 기한 2033-12-08': 'Open the live Provenance panel, enlarged — classified HRM-03, due 2033-12-08',
    'Jira 이슈 화면의 Provenance 패널 — Workplace grievance case file, HRM-03, 7년 보존, 기한 2033-12-08, 2,556일 남음, 분류 기록됨': 'The Provenance panel in a Jira issue — Workplace grievance case file, HRM-03, seven-year retention, due 2033-12-08, 2,556 days left, classification recorded',
    '기간 전 파기 거부 라이브 화면 확대 보기 — EARLY_DESTRUCTION, 기록되지 않음': 'Open the live early-destruction refusal, enlarged — EARLY_DESTRUCTION, not recorded',
    'Jira 이슈 화면 — 기간 전 파기 요청이 EARLY_DESTRUCTION 사유와 함께 거부되어 기록되지 않음, 감사 사슬 3항목 검증': 'A Jira issue — an early destruction was refused with the reason EARLY_DESTRUCTION and left unrecorded; the three-entry audit chain verifies',
    '기록 대장 라이브 화면 확대 보기 — 2건 추적, 분류율 50%, 감사 깨짐 0': 'Open the live records register, enlarged — two records tracked, 50% classified, zero audit breaks',
    'Jira 기록 대장 화면 — 추적 2건, 분류 50%, 기한 도래 0, 보류 0, 감사 깨짐 0, CLSD-6 HRM-03 Active': 'The Jira records register — two tracked, 50% classified, none due, none on hold, zero audit breaks, CLSD-6 HRM-03 Active',
    'Cloudflare Project Alexandria 제출 완료 화면 확대 보기': 'Open the Cloudflare Project Alexandria submission screen, enlarged',
    'Cloudflare Project Alexandria 제출 완료 화면 — Thank You, someone from Cloudflare will be in touch': 'The Cloudflare Project Alexandria submission screen — “Thank You, someone from Cloudflare will be in touch”',
    'OMNI TOKYO 2027 프레스킷 영문·국문 1쪽 나란히 확대 보기': 'Open the English and Korean first pages of the OMNI TOKYO 2027 press kit side by side, enlarged',
    'OMNI TOKYO 2027 《마지막 음이 오기 전에》 프레스킷 영문판과 국문판 1쪽': 'The OMNI TOKYO 2027 press kit for “Before the Last Note” — first pages of the English and Korean editions',
    '《그 빛나는 기록》 9분 53초 출품판 프레임 확대 보기 — 영어 자막이 화면에 새겨진 장면': 'Open a frame from the 9 min 53 s festival cut of “That Shining Record”, enlarged — English subtitles burned in',
    '《그 빛나는 기록》 9분 53초 출품판 — 영어 자막이 새겨진 1080p 프레임': 'The 9 min 53 s festival cut of “That Shining Record” — a 1080p frame with English subtitles burned in',
    'AI 불씨 트랙2 완성판 오프닝 프레임 확대 보기': 'Open the opening frame of the AI Ember track 2 final cut, enlarged',
    'AI 불씨 트랙2 완성판 오프닝 — 빈칸 하나에 반나절': 'The AI Ember track 2 final cut, opening — half a day for one blank',

    /* ── 책 표지·모티프 ───────────────────────────────── */
    '『AI, 300년 전의 일기를 펼치다』 한국어판 표지 — 어두운 청록 배경에 펼쳐진 고문서': 'Cover of The Secret Diaries of Old Joseon — an old document spread on a dark teal ground',
    '『내 책상 위 조용한 천재 비서』 한국어판 표지 — 주황 배경에 그래프 종이 셔츠': 'Cover of The Zero-Leak AI Playbook — a graph-paper shirt on an orange ground',
    '『혼자서 28개 서비스를 만들었다』 한국어판 표지 — 남색 배경에 종이배 한 척': 'Cover of Solo Ship — a paper boat on a navy ground',
    '『108만 건의 의심거래, AI로 30분』 한국어판 표지 — 버건디 배경에 붉은 도장이 찍힌 장부': 'Cover of Air-Gapped Finance — a ledger with a red seal on a burgundy ground',
    '『43개 국가 기록을 내 AI 비서에게 연결하는 법』 한국어판 표지 — 짙은 초록 배경에 고문서 카드': 'Cover of MCP in the Real World — an old-document card on a deep green ground',
    '『AI, 300년 전의 일기를 펼치다』 표지': 'Cover of The Secret Diaries of Old Joseon',
    '『내 책상 위 조용한 천재 비서』 표지': 'Cover of The Zero-Leak AI Playbook',
    '『혼자서 28개 서비스를 만들었다』 표지': 'Cover of Solo Ship',
    '『108만 건의 의심거래, AI로 30분』 표지': 'Cover of Air-Gapped Finance',
    '『43개 국가 기록을 내 AI 비서에게 연결하는 법』 표지': 'Cover of MCP in the Real World',
    '조선 고문서 1장 판독면 — 1895년 유원성 임명장 네 장': 'A reading spread of one Joseon document — the four 1895 appointments of Yu Wonseong',
    '노트 네 권과 금속 클립 — 표지 모티프': 'Four notebooks and a metal clip — cover motif',
    '도장과 잉크패드, 자 — 표지 모티프': 'A seal, an ink pad and a ruler — cover motif',
    '태그 색인 카드 묶음과 실 — 표지 모티프': 'A bundle of tag index cards and thread — cover motif',
    '결재함에 올라간 초안. 판단은 사람이 한다.': 'A draft on the approval desk. The judgement stays with a person.',
    '역할 카드는 네 장이면 충분하다. 기획·개발·품질·기록.': 'Four role cards are enough — planning, development, quality, records.',
    '규칙은 사람이 정하고, 계산은 기계가 한다.': 'People set the rules; machines do the arithmetic.',
    '43개 채널을 잇는 일은 카드를 펼쳐 놓는 일과 비슷하다.': 'Connecting forty-three channels is a little like laying cards out on a table.',

    /* ── 입력 예시 ───────────────────────────────────── */
    '예: ○○구청 기록관': 'e.g. records officer, district office',
    '예: 기록 담당 김OO': 'e.g. Kim, records officer',
    '예: AI가 만든 색인을 공식 기록으로 인정할 수 있을까요?': 'e.g. Can an AI-made index be accepted as an official record?',
    '예: AI 초안은 참고, 결재문은 담당자 재작성': 'e.g. AI drafts for reference; the approver rewrites the final',
    '예: 개인정보 포함 시 외부 MCP 금지, 비식별 후 허용': 'e.g. no external MCP with personal data; allowed after de-identification',
    '예: 요약은 허용, 이미지 재배포는 소장처 동의 후': 'e.g. summaries allowed; image reuse only with the holder’s consent',

    /* ── 공공AX 발제 허브 ─────────────────────────────── */
    '송창기 · 공공AX UC137 발제 허브 — 맨 위로 / Back to top': 'Song Chang-gi · Public AX UC137 talk hub — back to top',
    '발제 허브 섹션': 'Talk hub sections',
    '행사 명패': 'Event badge',
    '세 서버 실제 화면': 'Real screens of the three servers',
    'archive-tools 실제 화면 — 고문서 브라우저와 판독 패널': 'archive-tools in use — the document browser and reading panel',
    'korea-archive-mcp 실제 화면 — 43채널 통합검색': 'korea-archive-mcp in use — the 43-channel unified search',
    'archive-bm-tools 실제 화면 — 보존기간 판정 12도구': 'archive-bm-tools in use — twelve retention-decision tools',
    '공공AX 6계층 에이전트 아키텍처': 'The six-layer Public AX agent architecture',
    '발제 ② 토론 쟁점': 'Talk ② discussion points',
    '발표 섹션 이동': 'Move between talk sections',
    '발표 모드 켜기 — 키보드 좌우 화살표로 섹션 이동': 'Turn on presentation mode — move between sections with the arrow keys',
    '「비 마이 에이전트」 빌더 v1.0 운영 중 — 13개 도구 연결, 대표 질의 10종 평균 16.7초 · archive-tools-7cf830.agent.be-myagent.ai/health': 'The 「Be My Agent」 builder v1.0, live — 13 tools connected, ten representative queries averaging 16.7 s · archive-tools-7cf830.agent.be-myagent.ai/health',

    /* ── 회고 페이지(티켓 12장) ───────────────────────── */
    '티켓 롤 — 좌우 화살표로 달을 바꿀 수 있습니다': 'Ticket roll — change the month with the left and right arrow keys',
    '월 선택': 'Choose a month',
    '월별 회고': 'Month by month',
    '이전 달': 'Previous month',
    '다음 달': 'Next month',
    '이어갈 것 하나, 접을 것 하나.': 'One thing to carry on, one to fold away.',
    '한 줄이면 충분합니다.': 'One line is enough.',
    'archive-tools — 11월에 시작한 고문서 MCP. 화면은 12.06 촬영.': 'archive-tools — the old-document MCP started in November. Screen captured 6 Dec.',
    'archive-bm-tools — 보존기간 10,084행. 화면은 12.06 촬영.': 'archive-bm-tools — 10,084 retention rows. Screen captured 6 Dec.',
    'archives-restore-kr — 복원 45사례. 화면은 12.06 촬영.': 'archives-restore-kr — 45 restoration cases. Screen captured 6 Dec.',
    'global-archive-research-monitor — 3월에 시작한 모니터. 화면은 12.06 촬영.': 'global-archive-research-monitor — the monitor started in March. Screen captured 6 Dec.',
    'insta-carousel-skill — 8월에 시작. 화면은 12.06 촬영.': 'insta-carousel-skill — started in August. Screen captured 6 Dec.',
    'korea-archive-marketplace — 7월에 시작. 화면은 12.06 촬영.': 'korea-archive-marketplace — started in July. Screen captured 6 Dec.',
    'korea-archive-mcp — 43채널 원격 MCP. 화면은 12.06 촬영.': 'korea-archive-mcp — the 43-channel remote MCP. Screen captured 6 Dec.',
    'nara-ai-project — 11단계 파이프라인. 화면은 12.06 촬영.': 'nara-ai-project — an eleven-stage pipeline. Screen captured 6 Dec.',
    'open-go-kr-archive — 4월에 시작. 화면은 12.06 촬영.': 'open-go-kr-archive — started in April. Screen captured 6 Dec.',
    'project-eun — 은평 기관변천사. 화면은 12.06 촬영.': 'project-eun — the Eunpyeong institutional history. Screen captured 6 Dec.',
    '203편 3D 전시관 — 모바일. 11.30 촬영.': 'The 203-film 3D gallery on mobile. Captured 30 Nov.',
    'Open Agentic Web — 43개 기록관·2개 에이전트, 12.07 라이브.': 'Open Agentic Web — 43 archives and 2 agents, live on 7 Dec.',
    '공공AX UC137 발제 허브 — 12.04 실측.': 'The Public AX UC137 talk hub — measured 4 Dec.',
    '그 발표 자료 — 12.06에 488장 덱으로 공개. 화면은 12.06 촬영.': 'That deck — released as 488 slides on 6 Dec. Screen captured 6 Dec.',
    '비 마이 에이전트 ①기획서 — 12.04 제출본.': 'Be My Agent ① proposal — the version submitted 4 Dec.',
    '『고문서 한 장으로 읽는 조선의 일상』 표지 — 12.05 완고.': 'Cover of 『고문서 한 장으로 읽는 조선의 일상』 — final proof, 5 Dec.',
    '『공무원을 위한 망분리·0바이트 AI 업무 하네스』 표지 — 12.05 완고.': 'Cover of 『공무원을 위한 망분리·0바이트 AI 업무 하네스』 — final proof, 5 Dec.',
    /* ── 눌러 둔 것들 · 압화 표본 특별전 (2026-12-11) ───────── */
    '느티나무(추정) 압화 앞면 — 톱니 잎 두 장이 붙은 잔가지, 짙은 갈색': 'Pressed Zelkova (probable), face — two toothed leaves on a twig, dark brown',
    '느티나무(추정) 압화 뒷면 — 같은 잎의 잎맥이 도드라진 연한 회록색': 'Pressed Zelkova (probable), reverse — the same leaves, pale grey-green with standing veins',
    '느릅나무류(추정) 압화 앞면 — 길쭉한 잎 세 장, 붉은 기운이 도는 갈색': 'Pressed elm group (probable), face — three long leaves, red-tinged brown',
    '느릅나무류(추정) 압화 뒷면 — 같은 잎 세 장의 누런 황갈색 뒷면': 'Pressed elm group (probable), reverse — the same three leaves, yellow-tan',
    '단풍나무(추정) 압화 앞면 — 가지째 눌러 붙인 잎 다섯 장, 황금빛에서 진홍까지': 'Pressed Japanese maple (probable), face — five leaves pressed with the branch, gold to scarlet',
    '단풍나무(추정) 압화 뒷면 — 같은 가지의 잎맥과 옅은 살구빛 뒷면': 'Pressed Japanese maple (probable), reverse — the same shoot, veins and pale apricot',
    '홍단풍(추정) 압화 앞면 — 긴 잎자루 끝의 진홍 잎 두 장': 'Pressed red Japanese maple (probable), face — two scarlet leaves on long petioles',
    '홍단풍(추정) 압화 뒷면 — 붉은 기운이 조금 옅어진 잎 두 장': 'Pressed red Japanese maple (probable), reverse — two leaves, the red a little faded',
    '정리 전 원본 스캔 — 종이의 조명 얼룩과 가장자리 스캔 선이 보이는 A4 한 장': 'The raw scan before cleaning — one A4 sheet with lighting gradients and an edge scan line',
    '정리 전 원본 스캔 — A3로 넓게 받은 단풍 가지 한 장': 'The raw scan before cleaning — one wide A3 sheet of a maple branch',
    '북마크 네 점 목업 — 리넨 위에 부채꼴로 놓인 압화 북마크': 'A mock-up of four bookmarks — pressed leaves fanned out on linen',
    '엽서 네 장 목업 — 앞면 세 장과 주소를 적는 뒷면 한 장이 겹쳐 놓여 있다': 'A mock-up of four postcards — three fronts and one address side, overlapping',
    '북마크 인쇄 도면 A4 앞면 — 네 점과 재단 표시, 콜로폰': 'The bookmark print sheet, A4 front — four designs with trim marks and a colophon',
    '엽서 인쇄 도면 — 단풍나무 표본 앞면, 재단 표시': 'The postcard print sheet — a maple specimen front, with trim marks',
    '표본 뒤집기': 'Turn the specimen over'

  };

  var MONTHS = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
  var MONTH_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  MONTHS.forEach(function (ko, i) {
    EN[ko + ' 티켓 — 아래로 당겨 찢으면 다음 달로 넘어갑니다'] =
      MONTH_EN[i] + ' ticket — drag it down to tear it and the next month opens';
    EN[ko + ' 회고로 이동'] = 'Go to the ' + MONTH_EN[i] + ' note';
  });

  var ATTRS = ['aria-label', 'alt', 'placeholder', 'title'];
  var root = document.documentElement;

  function lang() {
    return (root.getAttribute('data-lang') || 'ko') === 'en' ? 'en' : 'ko';
  }

  function swap(el, attr, want) {
    var keep = 'data-i18n-' + attr;
    if (want === 'en') {
      var cur = el.getAttribute(attr);
      if (cur === null) return;
      var hit = EN[cur.trim()];
      if (!hit) return;
      if (el.getAttribute(keep) === null) el.setAttribute(keep, cur);
      if (cur !== hit) el.setAttribute(attr, hit);
    } else {
      var orig = el.getAttribute(keep);
      if (orig === null) return;
      el.setAttribute(attr, orig);
      el.removeAttribute(keep);
    }
  }

  function apply() {
    var want = lang();
    var nodes = document.querySelectorAll('[aria-label],[alt],[placeholder],[title]');
    for (var i = 0; i < nodes.length; i++) {
      for (var j = 0; j < ATTRS.length; j++) swap(nodes[i], ATTRS[j], want);
    }
  }

  function boot() {
    apply();
    if (window.MutationObserver) {
      new MutationObserver(function (list) {
        for (var i = 0; i < list.length; i++) {
          if (list[i].attributeName === 'data-lang' || list[i].attributeName === 'lang') { apply(); return; }
        }
      }).observe(root, { attributes: true, attributeFilter: ['data-lang', 'lang'] });
    }
    /* 페이지 스크립트가 늦게 채우는 단추(라이트박스 등)를 한 번 더 훑는다 */
    window.setTimeout(apply, 600);
    window.setTimeout(apply, 2000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
