/* 송창기 포트폴리오 — 「📄 포트폴리오·성과 요약서(.doc)」
   A4 공문서형 .doc(Word 호환 HTML · WordprocessingML 설정)을 브라우저 안에서만 만듭니다.
   UTF-8 BOM · 외부 전송 0건 · 한국어/영어 화면 언어에 맞춰 생성. 2026.12.07 */
(function () {
  'use strict';

  var STAMP = '20261215';
  var DOC_NO = 'PORT-2026-1209-01';
  var SITE = 'https://changgi.archives.ai.kr/';
  var MAIL = 'warpies@gmail.com';

  var SERVICES = [
    {
      n: 'archive-tools',
      ko: '고문서 한 장 — 판독·빈칸 추정',
      en: '"One Old Document" — reading and gap inference',
      kf: '726건(200편) · MCP 13도구 · 빈칸 373자리 후보',
      ef: '726 documents (200 vols) · 13 MCP tools · 373 gap candidates',
      u: 'https://archive-tools-web.archives.ai.kr/presentation/studio.html?tour=1'
    },
    {
      n: 'kofiu-harness',
      ko: '0바이트 업무 하네스 — 망분리 금융 분석',
      en: 'Zero-byte work harness — air-gapped analysis',
      kf: 'R1~R13 · 회귀 417/417 · 프롬프트 12종 워크북(.doc)',
      ef: 'R1–R13 · 417/417 tests · 12-prompt workbook (.doc)',
      u: 'https://kofiu.archives.ai.kr/harness/'
    },
    {
      n: 'archive-bm-tools',
      ko: '기록물관리기준표 · 보존기간 MCP',
      en: 'Retention schedules — records MCP',
      kf: '10,084행 · 176/176 시험 · 심의 의결서(.doc)',
      ef: '10,084 rows · 176/176 tests · resolution form (.doc)',
      u: 'https://archive-bm-tools-web.archives.ai.kr/promo/'
    },
    {
      n: 'korea-archive-mcp',
      ko: '8개국 43채널 통합검색 원격 MCP',
      en: '43-channel archive search MCP',
      kf: '43채널 · 20도구 · 소장기관·유형 분포·비교 CSV',
      ef: '43 channels · 20 tools · holder/type bars, comparison CSV',
      u: 'https://korea-archive-mcp.vercel.app/channels'
    },
    {
      n: 'UC137 — public-ax',
      ko: '공공AX 언컨퍼런스 발제 제안 허브',
      en: 'Public AX Unconference talk hub',
      kf: '기록관리 MCP 3종 · 45도구 · 발제 제안(미선정)',
      ef: '3 records MCPs · 45 tools · talk on 18 Dec',
      u: 'https://changgi.archives.ai.kr/public-ax.html'
    },
    {
      n: 'global-archive-research-monitor',
      ko: 'Europeana 47개국 연구 동향 모니터',
      en: 'Europeana research monitor, 47 countries',
      kf: '6,336만 건 · 71회 API · 소장처 8곳 가이드·수집 계획서(.doc)',
      ef: '63.4M records · 71 API calls · 8 holding guides, collection plan (.doc)',
      u: 'https://global-archive.archives.ai.kr/'
    },
    {
      n: 'open-go-kr-archive',
      ko: 'open.go.kr 원문정보 수집·판정',
      en: 'open.go.kr collection and disclosure review',
      kf: '112만 건 · 판정 5프리셋 · 청구서·이의신청서(.doc)',
      ef: '1.12M documents · 5 presets · request and objection (.doc)',
      u: 'https://open-go-kr-archive.archives.ai.kr/'
    },
    {
      n: 'project-eun',
      ko: '은평구시설관리공단 20년 기관변천사',
      en: 'Eunpyeong facilities corporation — 20 years',
      kf: '연혁 24건 · 2005–2025 연대 슬라이더 · 7파일 연구 패키지(.zip)',
      ef: '24 milestones · 2005–2025 year slider · seven-file research pack (.zip)',
      u: 'https://project-eun.archives.ai.kr/'
    },
    {
      n: 'nara-ai-project',
      ko: '국가기록물 AI 11단계 파이프라인',
      en: 'National records AI — eleven-stage pipeline',
      kf: '11단계 · MCP 47도구 · 일정 12건(.ics)·인수인계 매뉴얼(.doc)',
      ef: '11 stages · 47 MCP tools · 12 events (.ics), handover manual (.doc)',
      u: 'https://nara-ai-project.archives.ai.kr/'
    },
    {
      n: 'archives-restore-kr',
      ko: '기록유산 복원 아카이브 — 전후 비교·예산',
      en: 'Archives restoration — before/after and budget',
      kf: '45사례 · KO/EN 전환 · 발주 문서 8종 대시보드',
      ef: '45 cases · KO/EN switch · eight-document dashboard',
      u: 'https://archives-restore-kr.archives.ai.kr/'
    },
    {
      n: 'korea-archive-marketplace',
      ko: '기록관리 AI 마켓플레이스',
      en: 'Records AI marketplace',
      kf: '플러그인 1 · 원격 MCP 3 · 스킬 11 · 도입 검토서(.doc)',
      ef: '1 plugin · 3 remote MCPs · 11 skills · review (.doc)',
      u: 'https://korea-archive-marketplace.archives.ai.kr/'
    },
    {
      n: 'insta-carousel-skill',
      ko: '발굴조사 → 인스타 카드뉴스 스킬',
      en: 'From research to Instagram card news',
      kf: 'v1.2.0 · 실전 7세트 · 19파일 풀패키지(.zip) · 자가진단 3배지',
      ef: 'v1.2.0 · seven real sets · 19-file package (.zip) · three self-checks',
      u: 'https://insta-carousel-skill.archives.ai.kr/'
    }
  ];

  /* 2026-12-06 — Claude 웹세션에서 꺼내 공개로 전환한 열여섯 저장소 (10선 + 저녁에 더한 6점) */
  var WEBSESSIONS = [
    {
      n: 'kara-project',
      ko: '미국 NARA 한국 기록 500만 페이지 사업 설계',
      en: 'Five million Korean pages held by the US National Archives',
      kf: '500만 페이지 상정 · 15차원 메타데이터 · 6년 로드맵',
      ef: '5M pages · 15 metadata dimensions · 6-year roadmap',
      u: 'https://kara-project.archives.ai.kr/',
      r: 'https://github.com/changgi/kara-project'
    },
    {
      n: 'kamp-records-collab',
      ko: '전국 공공기록관리 50개 기관 통합 대시보드',
      en: 'Dashboard for 50 public records institutions',
      kf: '50기관 · 36탭 · AI 27곳 · 법령 47건 122조문',
      ef: '50 institutions · 36 tabs · 27 AI points · 47 statutes',
      u: 'https://kamp-records-collab.archives.ai.kr/',
      r: 'https://github.com/changgi/kamp-records-collab'
    },
    {
      n: 'council-hub',
      ko: '41명 에이전트 멀티에이전트 토론 플랫폼',
      en: 'Forty-one-agent debate platform',
      kf: '41에이전트 · 4토론 모드 · REST API 100 · 멀티 LLM 라우팅',
      ef: '41 agents · 4 debate modes · 100 REST APIs · multi-LLM routing',
      u: 'https://council-hub.archives.ai.kr/',
      r: 'https://github.com/changgi/council-hub'
    },
    {
      n: 'openclaw-serverless',
      ko: 'AWS 서버리스 챗봇 14단계 배포 키트',
      en: 'Fourteen-step AWS serverless chatbot kit',
      kf: '14단계 · CDK·Lambda·DynamoDB·S3 · 시크릿은 Secrets Manager에만',
      ef: '14 steps · CDK, Lambda, DynamoDB, S3 · keys only in Secrets Manager',
      u: 'https://openclaw-serverless.archives.ai.kr/',
      r: 'https://github.com/changgi/openclaw-serverless'
    },
    {
      n: 'cardnews-studio',
      ko: '카드뉴스 기획·렌더·인스타그램/스레드 게시',
      en: 'Card news from plan to render to Instagram/Threads',
      kf: '1080×1080 PNG · 5탭 · 에이전트 3종 · 브랜드 프로필',
      ef: '1080×1080 PNG · 5 tabs · 3 agents · brand profiles',
      u: 'https://cardnews-studio.archives.ai.kr/',
      r: 'https://github.com/changgi/cardnews-studio'
    },
    {
      n: 'schedule-video-maker',
      ko: '일정 JSON → 카라오케 자막 영상 자동 제작',
      en: 'Schedule JSON to karaoke-caption video',
      kf: '12개월 일정 · CLI 11옵션 · 전환 5종 · Pillow+FFmpeg',
      ef: '12 months · 11 CLI flags · 5 transitions · Pillow + FFmpeg',
      u: 'https://schedule-video-maker.archives.ai.kr/',
      r: 'https://github.com/changgi/schedule-video-maker'
    },
    {
      n: 'design-studio',
      ko: 'PDF → 편집 가능한 디자인 → HTML/React export',
      en: 'PDF to an editable design, exported as HTML or React',
      kf: '1,871줄 단일 HTML · 검증 29/29 · PDF 20MB 제한',
      ef: '1,871-line single HTML file · 29/29 checks · 20MB PDF limit',
      u: 'https://design-studio.archives.ai.kr/',
      r: 'https://github.com/changgi/design-studio'
    },
    {
      n: 'telegram-hwp-bot',
      ko: '텔레그램 대화를 HWPX 공문서 초안으로',
      en: 'Telegram threads turned into HWPX drafts',
      kf: '봇 명령 7종 · HWPX 출력 · python-hwpx 기반',
      ef: '7 bot commands · HWPX output · built on python-hwpx',
      u: 'https://telegram-hwp-bot.archives.ai.kr/',
      r: 'https://github.com/changgi/telegram-hwp-bot'
    },
    {
      n: 'nextsast',
      ko: '소스코드 보안 — SAST·ISMS-P·포렌식',
      en: 'Source security — SAST, ISMS-P and forensics',
      kf: '룰 154 · API 213 · AI 에이전트 21 · pytest 1,031 통과 · ISMS-P 99통제',
      ef: '154 rules · 213 APIs · 21 AI agents · 1,031 pytest cases · 99 ISMS-P controls',
      u: 'https://nextsast.archives.ai.kr/',
      r: 'https://github.com/changgi/nextsast'
    },
    {
      n: 'eduzoom',
      ko: '강의·발표용 화면 확대·주석 오버레이',
      en: 'Zoom and annotation overlay for lectures',
      kf: 'v3.1.1 · 단축키 27종 · PyQt6 단일 파일 1,356줄 · 최대 10배 확대 · 검사 16 통과',
      ef: 'v3.1.1 · 27 shortcuts · one 1,356-line PyQt6 file · 10× zoom · 16 checks pass',
      u: 'https://eduzoom.archives.ai.kr/',
      r: 'https://github.com/changgi/eduzoom'
    },
    {
      n: 'chosen-joseon-lecture',
      ko: 'Chosen과 Joseon 사이 — 해외 소장 한국 기록 강연 패키지',
      en: 'Between Chosen and Joseon — a lecture package on records abroad',
      kf: '488장 전체 덱 · 106장 실연본 · 유인물 103장 · 조사 스킬 v2.4.1',
      ef: '488-slide deck · 106-slide live cut · 103-slide handout · research skill v2.4.1',
      u: 'https://chosen-joseon-lecture.archives.ai.kr/',
      r: 'https://github.com/changgi/chosen-joseon-lecture'
    },
    {
      n: 'korea-records-paper-v20',
      ko: '해외 기록 발굴 방법론 SCI 논문 v20 — 정본 수치 재현 저장소 (2026-12-28 비공개 전환 · 사이트 내림)',
      en: 'SCI paper v20 on finding records abroad, with a reproduction repository (made private, site unpublished 28 Dec 2026)',
      kf: '103쪽 · 투고 부속 8종 · 쿼리 1,943 · 재현 검증 15/15',
      ef: '103 pages · 8 submission supplements · 1,943 queries · 15/15 reproduced',
      offKo: '비공개 전환 · 사이트 내림 (2026-12-28)',
      offEn: 'Made private · site unpublished (28 Dec 2026)'
    },
    {
      n: 'meeting-copilot',
      ko: '실시간 회의 전사·번역·답변 코파일럿',
      en: 'Real-time meeting transcription, translation and answer copilot',
      kf: '테스트 689 · 질문 감지 100% · 첫 답변 21ms · 문서 6종',
      ef: '689 tests · 100% question detection · 21 ms first token · six documents',
      u: 'https://meeting-copilot.archives.ai.kr/',
      r: 'https://github.com/changgi/meeting-copilot'
    },
    {
      n: 'discord-ai-assistant',
      ko: '기록관리교육센터 AI 비서 — Discord·웹·카카오·슬랙',
      en: 'Records education centre AI assistant — Discord, web, Kakao, Slack',
      kf: 'v14.0 · MCP 도구 102 · TS 170파일 · 테스트 585 · 법령 8종 170+조항',
      ef: 'v14.0 · 102 MCP tools · 170 TS files · 585 tests · 8 statutes, 170+ articles',
      u: 'https://discord-ai-assistant.archives.ai.kr/',
      r: 'https://github.com/changgi/discord-ai-assistant'
    },
    {
      n: 'openclaw-framework',
      ko: '내 PC에서 도는 에이전트 게이트웨이 — OpenClaw',
      en: 'An agent gateway that runs on your own PC — OpenClaw',
      kf: '게이트웨이 :18789 · MCP 서버 5 · 단위 71+스모크 29 · 핵심 라이브러리 11',
      ef: 'gateway :18789 · 5 MCP servers · 71 unit + 29 smoke tests · 11 libraries',
      u: 'https://openclaw.archives.ai.kr/',
      r: 'https://github.com/changgi/openclaw-framework'
    },
    {
      n: 'socialos',
      ko: 'AI 소셜 미디어 운영 작업대 SocialOS v11',
      en: 'SocialOS v11 — an AI desk for running social media',
      kf: '14,331줄 TypeScript · 전략 도구 7 · 업적 18 · FastAPI 223줄',
      ef: '14,331 lines of TypeScript · 7 strategy tools · 18 badges · 223-line FastAPI server',
      u: 'https://socialos.archives.ai.kr/',
      r: 'https://github.com/changgi/socialos'
    }
  ];

  /* 2026-12-05 밤 20:10–20:29 — 네 서비스에 추가된 기능 */
  var NIGHT = [
    {
      n: 'korea-archive-mcp',
      at: '20:10–20:14',
      c: 'd71d77f · bd945c9',
      ko: '검색 결과에 소장기관·자료유형 100% 분포 요약 바, 다중 키워드 비교표 CSV',
      en: 'Holding-institution and material-type 100% bars, multi-keyword comparison CSV',
      ko2: '소장기관 상위 6곳+기타, 자료유형 7종(근거 없으면 ‘미상’ 유지), 상위 칩과 판정 근거 문구. 비교표는 화면 정렬 그대로 UTF-8 BOM·CRLF·RFC4180, 키워드별 병합·실호출·응답 상태 머리. 단위 시험 8건 추가(ci-web-exports-unit 34건).',
      en2: 'Top six holders plus the rest; seven material types with “unknown” kept where there is no evidence; leader chips and the rule on screen. The comparison follows the screen order as UTF-8 BOM, CRLF, RFC4180, with each keyword\u2019s merge, live-call and response state in the header. Eight unit tests added (34 in ci-web-exports-unit).',
      u: 'https://korea-archive-mcp.vercel.app/channels#search'
    },
    {
      n: 'archives-restore-kr',
      at: '20:23–20:26',
      c: '20923d5 · 4cf528b · 70fe5ae',
      ko: '상세 공개 복원 사례 44건 시대·재질·기법 3축 분포 요약 바와 사례 요약 보고서(.doc)',
      en: 'Period, material and treatment bars for the 44 detailed restoration cases, plus a case summary report (.doc)',
      ko2: '일제강점기 17건(38.6%)·조선시대 12건(27.3%)·연대 미상 5건, 종이(지류) 38건(86.4%)·시청각 6건, 복원 22건(50.0%)·복원·복제 15건(34.1%) 등 7종. 검색·필터·연도 변경 시 분포와 보고서가 즉시 재계산되어 목록 건수와 일치. A4 .doc은 사례 목록·분포·핵심 기법·보존 의의, UTF-8 BOM, 브라우저 로컬 생성.',
      en2: 'Japanese colonial period 17 (38.6%), Joseon 12 (27.3%), five undated; paper 38 (86.4%), six audiovisual; seven treatments led by restoration 22 (50.0%) and restoration with duplication 15 (34.1%). Search, filters and year recalculate the bars and the report at once, matching the list. The A4 .doc carries the case list, the distribution, key treatments and preservation significance — UTF-8 BOM, made in the browser.',
      u: 'https://archives-restore-kr.archives.ai.kr/#timeline'
    },
    {
      n: 'global-archive-research-monitor',
      at: '20:26',
      c: 'e7e5f08',
      ko: '두 검색어 비교표 CSV(UTF-8 BOM)와 대표 자료 KCI·BibTeX·RIS 1클릭 인용 복사',
      en: 'Two-query comparison CSV (UTF-8 BOM), one-click KCI, BibTeX and RIS citation on each record',
      ko2: '비교 요약 7행(총 건수·이미지 보유·소장국 수·최대 소장국·주 언어·핵심 연대·주 자료유형, 배수 포함)과 소장국·언어·연대·유형 네 표를 1~5구역 CSV로. 인용은 소장국·연도·데이터 제공기관·Europeana 레코드 URL을 담고, 카드의 120자 제목 대신 원제를 쓰며, 복사 시 버튼이 ✓로 바뀐다(클립보드 차단 시 폴백).',
      en2: 'A seven-row summary (total, records with images, number of holders, largest holder, main language, core period, main type, ratios included) and four tables for holders, languages, periods and types, as a five-section CSV. Citations carry the holder, year, data provider and Europeana record URL, use the full original title rather than the 120-character card title, and turn the button to ✓ on copy (with a fallback when the clipboard is blocked).',
      u: 'https://global-archive.archives.ai.kr/#live'
    },
    {
      n: 'open-go-kr-archive',
      at: '20:25–20:29',
      c: 'aacafe3 · 71a5d79',
      ko: '법 제18조 정보공개 이의신청서(.doc) 생성기와 기관 유형 빠른 프리셋',
      en: 'An Article 18 objection generator (.doc) and quick institution presets',
      ko2: '판정 목록의 부분공개·비공개·열람제한 문서를 골라 제9조 제1항 각 호 불복 사유와 제14조 분리공개, 제18조 제2항 심의회 요지를 자동 작성. 결정 통지일로부터 제18조 제1항 30일 기한을 D-day로 계산하고 경과 시 경고. 시행규칙 별지 제9호서식 구성의 A4 .doc(처리기간 7일·연장 규정 포함). 중앙부처·교육청·지자체 프리셋은 누를 때마다 다른 기관 예시를 채운다.',
      en2: 'Choose a partial, closed or access-restricted document from the review list and the objection fills in the ground for that Article 9(1) exemption, the Article 14 severability wording and the Article 18(2) committee request. The notification date is counted against the 30-day limit in Article 18(1) as a D-day, with a warning once passed, and the A4 .doc follows the form in the enforcement rules (seven-day decision period and its extension). Ministry, education office and local government presets each fill a different example.',
      u: 'https://open-go-kr-archive.archives.ai.kr/#verdict'
    }
  ];

  /* 2026-12-06 오전 08:44–09:32 — 네 서비스에 더해진 문서·캘린더 */
  var MORNING = [
    {
      n: 'global-archive-research-monitor',
      at: '08:44–09:00',
      c: '9f69707',
      ko: '소장처 8곳 열람·복제 가이드와 수집·활용 계획서(.doc)',
      en: 'Access and reproduction guides for eight holding institutions, and a collection and use plan (.doc)',
      ko2: 'Europeana·Gallica/BnF·Deutsche Fotothek·BSB·영국도서관·미의회도서관·스웨덴 세계문화박물관·덴마크 왕립도서관. 원문 열람 경로, 복제 상품·요금·소요·연락처, 권리 표기(open·cc0·cc-by·cc-by-nc·restricted) 판독표. 계획서는 9개 절·결재란·16,616B·UTF-8 BOM·A4 2.9쪽, 대상 건수·무료 복제·추정 비용 미리보기, 생성 중 네트워크 요청 0건. CI 6/6 · 17선 100.0 A+ · 링크 26개 점검.',
      en2: 'Europeana, Gallica/BnF, Deutsche Fotothek, BSB, the British Library, the Library of Congress, the Swedish museums of world culture and the Royal Danish Library. Each card gives the route to the original, reproduction products, prices, lead times and contacts, with a quick rights key (open, CC0, CC BY, CC BY-NC, restricted, unmarked). The plan has nine sections and a sign-off block, 16,616 bytes, UTF-8 BOM, 2.9 A4 pages, with a preview of case count, free reproductions and estimated cost and no network request while it is made. CI 6/6, design audit 100.0 A+, 26 links checked.',
      u: 'https://global-archive.archives.ai.kr/#guides'
    },
    {
      n: 'nara-ai-project',
      at: '09:00–09:02',
      c: '7a7c332',
      ko: '이관·평가 일정 12건 캘린더(.ics)와 처리과 인수인계 매뉴얼(.doc)',
      en: 'A twelve-event transfer and appraisal calendar (.ics) and a handover manual (.doc)',
      ko2: '일정 12건에 7일 전·1일 전 알림 2종(VALARM 24개), UTF-8·CRLF 406줄·최장 73옥텟, icalendar 파싱 성공, 15,910B. 매뉴얼은 인계 목록·G1~G4 미확정 대기·법정 기한 12건(D-day)·6단계 절차·서명·결재란을 A4 5쪽에 담고, HITL에서 G1~G4 승인 시 미확정 20→16건·이관 가능 0→1건으로 갱신. 25,419B·UTF-8 BOM. 17선 라이브 100.0 A+.',
      en2: 'Twelve events each carry two alerts, seven days and one day before (24 VALARMs), UTF-8 with 406 CRLF lines, the longest 73 octets, parsed successfully by icalendar, 15,910 bytes. The manual carries the handover list, the G1–G4 items still open, twelve statutory deadlines as D-days, the six-step procedure and signature and sign-off blocks on five A4 pages; approving G1–G4 in the gate updates it from 20 to 16 open items and from 0 to 1 transferable. 25,419 bytes, UTF-8 BOM. Live design audit 100.0 A+.',
      u: 'https://nara-ai-project.archives.ai.kr/#batch'
    },
    {
      n: 'project-eun',
      at: '09:09–09:12',
      c: '825af30 · 8462bb1',
      ko: '연혁 5단계 발표 대본(.doc, A4 6쪽)과 기념일 11건 캘린더(.ics)',
      en: 'A five-stage speaking script (.doc, six A4 pages) and eleven anniversary events (.ics)',
      ko2: '단계마다 핵심 포인트 3개·발표 멘트·화면 한 줄, 예상 질문 10문항, KCI 출처 14건, 문서번호 EUN-ONB. 화면의 검색·필터를 그대로 따라 수록 건수·파일명이 바뀌고 KO/EN 모두 발급. 기념일 11건은 RRULE YEARLY·75옥텟 폴딩·UID 고정, icalendar·dateutil로 2026·2027 발생 확인. 회귀 42/42 + 신규 53/53, 17선 100.0 A+.',
      en2: 'Every phase has three key points, a spoken script and one line for the screen, plus ten anticipated questions and fourteen KCI sources under document number EUN-ONB. Counts and file names follow the screen’s search and filters, and both Korean and English versions issue. The eleven anniversaries use RRULE YEARLY, 75-octet folding and fixed UIDs, checked with icalendar and dateutil for 2026 and 2027. Regression 42/42 plus 53 new checks, design audit 100.0 A+.',
      u: 'https://project-eun.archives.ai.kr/#timeline'
    },
    {
      n: 'kofiu-ai-lecture-2026',
      at: '09:28–09:32',
      c: '9cf8089',
      ko: '프롬프트 12종 워크북과 Q&A 모범답안집(.doc, A4 16쪽)',
      en: 'A twelve-prompt workbook with 21 model answers (.doc, 16 A4 pages)',
      ko2: '부서·업무 6갈래 × 난이도 3(입문 5분·실무 10~15분·심화 20분) 필터, 카드마다 전문 복사. 문서는 데이터 등급·망분리 주의 6·12종 전문·Q&A 21문항·체크리스트 8·부록, 한글용 .doc과 인쇄 미리보기 동시 제공, 외부 전송 0B. 신규 119/119 · 하네스 417/417 · 포털과 하네스 17선 100.0 A+.',
      en2: 'Filtered by six fields and three levels (5-minute intro, 10–15-minute practice, 20-minute deep dive), each card with a full-text copy. The document covers data grades, six air-gap cautions, all twelve prompts, 21 questions, eight checks and an appendix, with a Hangul-specific .doc and a print preview, 0 B outbound. New checks 119/119, harness 417/417, portal and harness at 100.0 A+.',
      u: 'https://kofiu.archives.ai.kr/prompts/#workbook'
    }
  ];

  /* 2026-12-06 오후 14:02–14:43 — 결과물을 한 번에 받는 세 가지 */
  var AFTERNOON = [
    {
      n: 'insta-carousel-skill',
      at: '14:19',
      c: '3759a7d · v1.2.0',
      ko: '실전 7세트 프리셋 갤러리 · 19파일 풀패키지 .zip · 실시간 자가진단 배지',
      en: 'A gallery of seven real-project presets, a 19-file package (.zip) and live self-check badges',
      ko2: '실제 프로젝트 7종(고문서 · KoFIU · 복원 · 수업 · 빈칸 추정 · MCP 3종 · 8장 표본)의 표지를 1080×1080으로 그려 갤러리로 세우고, 한 세트를 불러 문구·수치·출처를 고쳐 쓰게 했다. 풀패키지 .zip은 PNG 전 장 + carousel.json·캡션·출처·복사용 CSV + 인스타·링크드인·스레드·블로그 원고 4종 + 기획안(.doc) + 발행 일정(.ics) + README로, 8장 세트면 19파일이다. 미리보기 옆에는 대비·여백·글자수 세 배지와 통과 점수가 붙어 고칠 때마다 다시 잰다. ZIP은 store 방식·UTF-8 파일명 플래그(0x0800), 생성 중 외부 전송 0B.',
      en2: 'Seven real projects — old documents, KoFIU, restoration, a class set, gap inference, three MCPs and an eight-card sample — now stand as a gallery whose covers are drawn at 1080×1080; load a set and edit its copy, figures and sources. The full-package .zip carries every PNG plus carousel.json, caption, sources and a copy CSV, four channel drafts (Instagram, LinkedIn, Threads, blog), a plan (.doc), a publishing schedule (.ics) and a README — 19 files for an eight-card set. Beside the preview, three badges (contrast, margin, text length) and a pass count re-measure on every edit. The ZIP is stored uncompressed with UTF-8 name flags (0x0800), with nothing sent out while it is built.',
      u: 'https://insta-carousel-skill.archives.ai.kr/#gallery'
    },
    {
      n: 'archives-restore-kr',
      at: '14:02–14:30',
      c: '360c794 · 28a6704 · af9d19e · decb942',
      ko: 'KO/EN 전환과 발주 준비 대시보드 — 문서 8종',
      en: 'A Korean/English switch and a procurement dashboard of eight documents',
      ko2: 'KO/EN 버튼 하나로 사례 설명·진단 항목·프리셋·문서 이름까지 바뀌고, 고른 언어는 ?lang=en 주소와 localStorage에 남는다. 영어 화면에서도 한·영 검색이 되고 CSV는 영문으로 내려받는다. 발주 준비 대시보드는 지금 필터·사전 진단 입력·선택 재질을 기준으로 01 사례 보고서 · 02 사례 요약 보고서 · 03 시방서·사전 진단서 · 04 예산 산출 내역서 · 05 공법 비교·발주 Q&A · 06 착수·준공 체크리스트 · 07 사후 보존관리 매뉴얼 · 08 통합 패키지 요약서의 준비 상태와 생성 순서를 한 화면에 세우고, A4 인쇄 미리보기로 한 부에 묶는다. 진단 전에는 해당 문서가 “진단 입력 필요”로 잠긴다.',
      en2: 'One KO/EN button changes case notes, diagnosis fields, presets and document names, and the choice stays in the ?lang=en address and in localStorage. English screens still search Korean and English, and the CSV downloads in English. The procurement dashboard sets the readiness and order of eight documents — 01 case report, 02 case summary, 03 specification and diagnosis, 04 procurement budget, 05 method comparison and Q&A, 06 start and completion checklist, 07 aftercare manual, 08 package summary — from the current filter, the diagnosis input and the chosen material, and an A4 print preview binds them into one set. Before a diagnosis the dependent documents stay locked as “needs diagnosis”.',
      u: 'https://archives-restore-kr.archives.ai.kr/#package'
    },
    {
      n: 'project-eun',
      at: '14:34–14:43',
      c: 'd7c8268 · b92bc85',
      ko: '2005–2025 연대 슬라이더 · 일곱 칸 요약 바 · 7파일 연구 요약 패키지(.zip)',
      en: 'A 2005–2025 year slider, a seven-cell summary and a seven-file research pack (.zip)',
      ko2: '20년 축에 손잡이 두 개를 놓고 방향키·연대 칩으로 좁히면 목록·연대 분포·비교표·내보내기가 함께 따라온다. 일곱 칸 요약 바는 기간·건수·단계·주요 주제·최다 유형·최다 연도·가장 긴 공백을 다시 세고, 연대 비교표는 화면 그대로 CSV가 된다. 연구 요약 패키지(.zip)는 README·연혁 목록 CSV·연대 비교표 CSV·KCI 인용·BibTeX·RIS·온보딩 발표 대본(.doc) 7파일을 담는다. 모두 UTF-8 BOM이며 생성 중 외부 요청은 없다.',
      en2: 'Two handles on the twenty-year axis, arrow keys and era chips narrow the list, the era distribution, the comparison table and every export together. The seven-cell summary recounts the period, count, phases, leading topic, top type, busiest year and longest gap, and the era comparison becomes CSV exactly as shown. The research pack (.zip) holds seven files — README, records CSV, comparison CSV, KCI citation, BibTeX, RIS and the onboarding talk script (.doc). All are UTF-8 BOM, and nothing leaves the page while they are made.',
      u: 'https://project-eun.archives.ai.kr/#timeline'
    }
  ];

  /* 2026-12-06 밤 — 포털 여덟 쪽·여섯 짝의 KO/EN 패키지·다섯 곳의 결재 한 장·43채널 콘솔 */
  var LATE = [
    {
      n: 'kofiu-ai-lecture-2026',
      at: '18:45–19:13',
      c: '9834812 · c7fbdb1 · 98f67d4 · 2cbdc17 · 4d2d262 · da365ec · 1b47b66',
      ko: 'FIU 특강 포털 — 42초 인트로 영상, 설립 25주년 6대 지표, 서브 4종까지 여덟 쪽 100.0 A+',
      en: 'FIU lecture portal — a 42-second intro film, six figures for the 25th year, and four sub-pages; all eight pages at 100.0 A+',
      ko2: '인트로 영상은 실제 파일 42.458초·1280×720·13.6MB로, 발표자 콘솔의 「🎞️ 오프닝 인트로 영상 바로 재생」 버튼에서 전체 화면·처음부터·720p 내려받기까지 1클릭으로 열립니다(I 단축키, preload=none). 6대 지표는 설립 25주년(2026.11.23)·가상자산 STR 312배(2021년 199건→2025년 62,055건)·2025년 전체 STR 1,333,391건·심사분석 43명(80명 중, 평균 5개월)·2027년 AI·추적 예산 100억 원·2028년 FATF 제5차 상호평가입니다. 여덟 쪽(/, /harness/, /prompts/, /blender/, /presenter/, /quiz/, /practice/, /faq/) 모두 100.0 A+이고 1920/390 가로 넘침 0px·콘솔 오류 0건, 통합검색 인덱스 186항목, 기존 QA 119/119·126/126·89/89·185/185와 덱 24장(OUT OF BOUNDS 0)이 그대로 통과했습니다.',
      en2: 'The intro file measures 42.458 seconds at 1280×720 (13.6 MB) and opens from the presenter console’s one-click “opening intro” button with full screen, restart and a 720p download (shortcut I, preload none). The six figures are the 25th anniversary (23 Nov 2026), a 312-fold rise in crypto STRs (199 in 2021 to 62,055 in 2025), 1,333,391 STRs in 2025, 43 analysts out of 80 (five months on average), KRW 10bn for AI and tracing in 2027, and the FATF fifth mutual evaluation in 2028. All eight pages (/, /harness/, /prompts/, /blender/, /presenter/, /quiz/, /practice/, /faq/) score 100.0 A+ with 0 px overflow at 1920 and 390 and no console error; the search index holds 186 entries, and the earlier QA suites (119/119, 126/126, 89/89, 185/185) and the 24-slide deck (no out-of-bounds text) still pass.',
      u: 'https://kofiu.archives.ai.kr/presenter/'
    },
    {
      n: 'six new works',
      at: '18:53–19:07',
      c: 'chosen d5d8ba8 · paper 3897b82 · copilot dcb9931 · discord 0f00450 · openclaw b028192 · socialos 1209979',
      ko: '신규 6종 — KO/EN 전환과 원클릭 .zip(5~6파일), 열두 화면 100.0 A+',
      en: 'Six new works — a Korean/English switch and a one-click .zip (five or six files), twelve screens at 100.0 A+',
      ko2: '강연(CHOSEN-JOSEON 8,679/8,574B·6파일)·논문(7,702/7,503B·5파일)·코파일럿(7,249/7,124B·5파일)·기록이 AI 비서(19,771/19,722B·5파일)·OpenClaw(10,693/9,434B·5파일)·SocialOS(10,259/8,399B·5파일)가 한국어·영어 두 벌의 .zip을 브라우저에서 만듭니다. 모두 무압축(store)·UTF-8 파일명 플래그(0x0800)·UTF-8 BOM이고, 내려받아 zipfile.testzip()=None과 항목·CRC를 확인했습니다. 토글은 ?lang= → localStorage → 한국어 순으로 기억하고, 영문 화면 본문의 한글은 0건입니다(원문 고유명사 제외). 여섯 점의 KO·EN 열두 화면이 모두 100.0 A+이고 가로 넘침 0px·콘솔 오류 0건입니다.',
      en2: 'The lecture (CHOSEN-JOSEON, 8,679/8,574 B, six files), paper (7,702/7,503 B, five), copilot (7,249/7,124 B, five), records assistant (19,771/19,722 B, five), OpenClaw (10,693/9,434 B, five) and SocialOS (10,259/8,399 B, five) each build a Korean and an English .zip in the browser. All are stored uncompressed with UTF-8 name flags (0x0800) and a UTF-8 BOM; each was downloaded and passed zipfile.testzip() with its entries and CRCs checked. The toggle remembers ?lang=, then localStorage, then Korean, and the English screens carry no Korean body text beyond original proper names. All twelve Korean and English screens score 100.0 A+ with 0 px overflow and no console error.',
      u: 'https://chosen-joseon-lecture.archives.ai.kr/'
    },
    {
      n: 'five archive services',
      at: '18:46–19:40',
      c: 'project-eun 6996cd8 · restore f28fac6 · global-archive 03e381e · open-go 72be6ad · nara 5d4d514',
      ko: '기록·공공 다섯 곳 — A4 1장 결재용 요약 브리핑(.doc)과 전 문서 KO/EN 정합',
      en: 'Five records and public services — a one-page briefing for approval (.doc) and every document aligned in Korean and English',
      ko2: '은평 연혁(연구 브리핑, 문서번호 EUN-BRF)·복원 아카이브(보존처치 브리핑, ARC-BRF)·해외 기록(요약 브리핑, GAR-BRF)·open.go.kr(A4 1장 요약 브리핑, 결재란)·국가기록물 AI(이관·공개 심의 요약 브리핑, 결재란)가 지금 화면의 필터·진단·선택을 그대로 반영해 A4 1장을 만듭니다. Chromium A4 인쇄로 쪽수를 재어 다섯 곳 모두 1쪽(최악 조건 포함)임을 확인했고, 모든 .doc은 UTF-8 BOM·Word/한글 호환 HTML이며 생성 중 외부 전송은 0바이트입니다. 생성 문서·CSV·일정(.ics)도 화면 언어를 따라 한국어·영어로 나오고, 영문 화면의 UI 한글은 0건입니다.',
      en2: 'Eunpyeong history (research brief, EUN-BRF), the restoration archive (preservation brief, ARC-BRF), overseas records (summary brief, GAR-BRF), open.go.kr (one-page summary with a sign-off block) and the national-records pipeline (transfer and disclosure review brief with a sign-off block) each build one A4 page from the filter, diagnosis and selection on screen. Chromium A4 printing confirmed a single page in all five, worst cases included; every .doc is Word- and Hangul-compatible HTML with a UTF-8 BOM, and nothing leaves the page while it is made. Generated documents, CSVs and calendars follow the screen language, and English screens carry no Korean UI text.',
      u: 'https://archives-restore-kr.archives.ai.kr/'
    },
    {
      n: 'archive-tools · korea-archive-marketplace',
      at: '19:55–20:18',
      c: 'archive-tools 349a97f · marketplace 8015609',
      ko: '두 서비스 — A4 1장 고문서 연구·체험 브리핑(.doc)과 도입·절감 브리핑(.doc)',
      en: 'Two services — a one-page research brief (.doc) and a one-page adoption and savings brief (.doc)',
      ko2: '고문서 체험실·전시관은 지금 읽는 문서(비교 중이면 두 문서)와 전시관 5건 표를 A4 1장으로 만들고, 기록관리 AI 마켓은 기관 규모·월 건수·기관명·담당자를 넣으면 7절(결론 KPI 4칸·절감 산출·도입 구성 3서버 45도구·보안 6묶음 29항목·한계와 전제·다음 조치·결재란) 1쪽을 만듭니다. 라이브에서 내려받은 파일은 고문서 KO 10,042B·EN 9,909B(두 문서 비교 11,014B·전시관 10,907/10,599B), 마켓 KO 9,573B·EN 9,194B로 모두 UTF-8 BOM이고 Chromium A4 인쇄 1쪽(본문 830~964px/가용 1,050px)이며 내려받는 동안 외부 전송 0B입니다. 고문서 계약 검사 166/166, 마켓 6면 × KO/EN × 1920/390 24조합 넘침 0px·콘솔 오류 0, 45/45 읽기 전용 도구를 확인했고 두 사이트의 화면은 모두 100.0 A+입니다.',
      en2: 'The old-document studio and gallery turn the document on screen (two when comparing) and a five-record gallery table into one A4 page, while the records AI marketplace builds a seven-section page from institution size, monthly volume, name and owner: four KPI cells, the savings calculation, the install (three servers, 45 tools), the security review (six groups, 29 items), limits, four next steps and a sign-off block. The files downloaded live measure 10,042 B (KO) and 9,909 B (EN) for the old document — 11,014 B for the two-document view and 10,907/10,599 B for the gallery — and 9,573 B (KO) and 9,194 B (EN) for the marketplace; all carry a UTF-8 BOM, print as one A4 page in Chromium (body 830–964 px of 1,050) and send nothing out while they are made. The old-document contract test passes 166/166, the marketplace’s six pages show 0 px overflow and no console error across Korean/English at 1920 and 390, all 45 tools are read-only, and both sites’ screens score 100.0 A+.',
      u: 'https://korea-archive-marketplace.archives.ai.kr/#savings'
    },
    {
      n: 'korea-archive-mcp',
      at: '18:00–19:00',
      c: 'ef0af43 · fa1a750',
      ko: 'korea-archive-mcp — 기관 차단과 결함을 구분한 골든 177/177, 43채널 헬스체크 .csv·비교 .doc 콘솔',
      en: 'korea-archive-mcp — golden set held at 177/177 with agency blocks told apart from faults, and a console for a 43-channel health .csv and a comparison .doc',
      ko2: 'WAF 차단을 코드 회귀와 분리해 세도록 golden.py를 보강하고(차단 표지가 있을 때만 ⛔, 금지 패턴·크기·JSON 절단은 차단 중에도 실패), 쿨다운 중에도 캐시 폴백이 살도록 고쳤습니다. 골든 전량 177 ✅·3 ⚠️·0 ❌·0 ⛔로 CI success(run 47634553010), NEDB WAF 판별 단위 시험 19개 단언을 verify CI에 연결했습니다. 웹 콘솔에는 43채널 실측 헬스체크 .csv(4,969B·43행·정상 40·실패 1·차단 1·미점검 1)와 교차 검색 비교 요약서 .doc(12,072B·A4 결재란)을 더했고, 두 파일 모두 브라우저에서만 만들어져 업로드 0바이트입니다. 콘솔·랜딩·채널 페이지가 100.0 A+입니다.',
      en2: 'golden.py now separates a WAF block from a code regression (⛔ only when the honest fallback marker is present; forbidden patterns, size and JSON truncation still fail during a block), and the cache fallback survives a cooldown. The golden set reports 177 pass, 3 warnings, 0 failures and 0 blocked with CI success (run 47634553010), and 19 assertions for NEDB WAF detection joined the verify CI. The web console adds a measured 43-channel health .csv (4,969 B, 43 rows: 40 normal, 1 failure, 1 blocked, 1 unchecked) and a cross-search comparison .doc (12,072 B, with an A4 sign-off block); both are made only in the browser, with 0 bytes uploaded. The console, landing page and channel page score 100.0 A+.',
      u: 'https://korea-archive-mcp-web.archives.ai.kr/console.html'
    }
  ];

  var TODAY = [
    {
      n: '2026 회고 티켓 롤',
      c: '345309f · e8e55d9',
      ko: '홀로그램 티켓 12장 — 끌어서 찢기·← →·01~12 바·#m07, KO/EN 전환, 회고 .json 백업·복원·.md 내보내기',
      en: 'Twelve holographic tickets — drag-to-tear, ← →, the 01–12 bar, #m07, a Korean/English switch and .json backup and restore plus .md export',
      ko2: '기록이 있는 달만 채웠고(1·5월 빈 티켓) 월별 마일스톤은 저장소·커밋·공개 행사 안내에서만 가져왔습니다. 회고는 localStorage(retro2026.v1)에만 남아 외부 전송 0B이고, .json은 스키마를 검증해 확인 없이는 기존 회고를 바꾸지 않습니다. ui-craft v1.2.1 strict 100.0 A+, 1920·390 가로 넘침 0, 콘솔 오류 0.',
      en2: 'Only months with records are filled (January and May stay blank), and each milestone was taken from repositories, commits or public event notices. Notes live only in localStorage (retro2026.v1) with 0 B sent out, and the .json import validates its schema and never overwrites existing notes without confirmation. ui-craft v1.2.1 strict 100.0 A+, zero overflow at 1920 and 390, no console error.',
    },
    {
      n: 'korea-archive-mcp',
      c: '128a436 · 7b5ab87 · a3ab2b0',
      ko: '이슈 #532 종료, NARA 일시 지연 구분 — 골든 180케이스 오류 0·경고 0',
      en: 'Issue #532 closed and a temporary NARA outage told apart — 180 golden cases, zero errors and warnings',
      ko2: '서울정보소통광장의 「등록된 문서가 없습니다」 표지를 두 독립 경로로 교차 실측해 foia 0건을 확정하고, 0건 검증을 error 수준으로 올렸습니다. NARA가 응답하지 않은 순간은 「일시 조회 불가」로 밝히고 구조가 틀린 경우만 실패로 남겼습니다. golden run 47718619556 success, 열린 이슈 0. health.yml v5.2(ef74e65)는 실행 47724541574에서 foia zqxjvwkpq=0·청계천=2로 통과했습니다.',
      en2: 'The Seoul information plaza’s “no documents registered” marker was confirmed through two independent routes, fixing foia at zero, and the zero-result check was raised to error level. A moment when NARA does not answer is reported as “temporarily unavailable”, and only a structurally wrong response fails. Golden run 47718619556 succeeded with no open issue; health.yml v5.2 (ef74e65) passed run 47724541574 with foia zqxjvwkpq=0 and 청계천=2.',
    },
    {
      n: 'archives-law-chatbot',
      c: 'd52d611',
      ko: 'v11.1 — 키 없이 내장 조문 57개(305개 항)로 답하는 시연 모드',
      en: 'v11.1 — a demo mode that answers from 57 built-in articles (305 paragraphs) with no key',
      ko2: '국가법령정보센터 현행 시행본을 그대로 옮긴 5개 법령 57개 조문, 원클릭 질문 10종, 17개 실무 의도별 검증 답변. 표준 라이브러리만 쓰는 검색(한글 단어·음절 2-gram·BM25 가중·조문번호 부스트)으로 54~93ms에 인용 조문을 붙입니다. pytest 238 통과, Render /health version 11.1·corpus_articles 57. 못 찾으면 추측하지 않고 「내장 조문에 없음」을 밝힙니다.',
      en2: 'Five statutes and 57 articles copied from the current editions on the national law portal, ten one-click questions and verified answers for 17 practical intents. A standard-library search (Korean words, syllable 2-grams, BM25 weighting, article-number boost) returns the cited article in 54–93 ms. 238 pytest cases pass; Render /health reports version 11.1 and corpus_articles 57. When the corpus has no answer it says so rather than guessing.',
    },
    {
      n: 'nara-ai-project',
      c: 'ffabe29 · 5aeb1b6 · b9e5fc2',
      ko: '검색 API 근본 수정 — 질의와 무관한 문서를 채우지 않는다',
      en: 'Search fixed at the root — unrelated documents are no longer used to fill the list',
      ko2: 'CPU 임베더가 순위 융합만 해 관련도 0인 문서까지 top_k를 채우던 것을, 후보 게이트(질의 토큰 절반 이상 일치)·키워드 가중·min_score(0.1)로 바꿨습니다. 라이브에서 「국무회의」는 A-006 1건(0.8559), 「세월호」는 0건과 안내문을 돌려줍니다(이전에는 어떤 질의든 A-001~A-010). 단위 시험 16/16 통과.',
      en2: 'The CPU embedder used to fill top_k through rank fusion alone, even with zero relevance; it now applies a candidate gate (at least half the query tokens), keyword weighting and min_score (0.1). Live, 국무회의 returns one record (A-006, 0.8559) and 세월호 returns nothing but an explanation (previously every query returned A-001–A-010). Unit tests pass 16/16.',
    },
    {
      n: 'kofiu-ai-lecture-2026',
      c: 'be5388f · e909fe5 · 51a4a5a · 779ddc6',
      ko: '특강 포털 12개 화면 100.0 A+ · 오프라인 v31 417/417',
      en: 'Twelve lecture-portal screens at 100.0 A+ · offline v31 at 417/417',
      ko2: '포털·하네스·발표자 콘솔·퀴즈·프롬프트·실습·소문기·FAQ·브라우저 에이전트·덱·시각 가이드·기관 확장 가이드가 모두 100.0 A+입니다. 3기관 프리셋(금융정보분석원 52→23경보·관세청 9→3·공정위 10→3)과 0바이트 마스킹 49건을 실브라우저에서 28/28 클릭 검증했고, 끊긴 상대링크 12건을 0으로 만든 오프라인 ZIP v31(2,131파일·60.7MB)은 통합 417/417·망분리 QA 159/159를 통과했습니다.',
      en2: 'The portal, harness, presenter console, quiz, prompts, practice, case notes, FAQ, browser agents, deck, visual guide and agency-extension guide all score 100.0 A+. The three agency presets (FIU 52→23 alerts, Customs 9→3, FTC 10→3) and zero-byte masking of 49 items were clicked through 28/28 in a real browser, and the offline ZIP v31 with 12 broken relative links fixed (2,131 files, 60.7 MB) passed 417/417 integration tests and 159/159 air-gap QA.',
    },
    {
      n: '기록관리 데모 4종',
      c: 'e68082b · ca0dfb9 · c678b1b · f166997 · aebb5e0 · aeefbeb',
      ko: '라이브 10개 페이지 100.0 A+ — 검색 하이라이트·빈 상태·390px 표 카드화',
      en: 'Ten live pages at 100.0 A+ — search highlight, empty states and tables as cards at 390 px',
      ko2: 'nara-ai·open-go-kr·archives-restore-kr·global-archive의 메인 4쪽과 서브 6쪽이 모두 100.0 A+입니다. 질의어 <mark> 하이라이트, 범위 밖 검색어의 0건 빈 상태와 예시 원클릭, 390px에서 잘리던 표를 라벨 카드로 바꿔 넘침 0을 만들었고, 내보내기 .csv·.doc은 UTF-8 BOM으로 내려받아 확인했습니다.',
      en2: 'The four main pages and six sub-pages of nara-ai, open-go-kr, archives-restore-kr and global-archive all score 100.0 A+. Query terms are marked, a query outside the sample now shows an empty state with one-click examples, and tables that were cut off at 390 px became labelled cards with zero overflow; the .csv and .doc exports were downloaded and confirmed with a UTF-8 BOM.',
    },
    {
      n: 'korea-archive-marketplace · insta-carousel-skill',
      c: 'b56bfdc · 438dbb5',
      ko: '마켓·카드뉴스 7/7 100.0 A+ — 데드 버튼(capCopy 중복 id) 수정',
      en: 'Marketplace and card news at 7/7 100.0 A+ — a dead button fixed (duplicate capCopy id)',
      ko2: '하위 5쪽이 86.7·82.2이던 것을 :focus-visible·touch-action·theme-color·이미지 크기 보강으로 6쪽 모두 100.0 A+로 올렸고, 1920에서 nav가 넘쳐 잘리던 GitHub 링크를 전 폭(1920~720) 넘침 0으로 고쳤습니다. 카드뉴스의 「현재 보기 복사」는 id가 두 곳에 있어 토스트만 뜨고 클립보드가 비던 결함이었으며, 복사 10종 전부 클립보드에 들어가는 것을 확인했습니다.',
      en2: 'Five sub-pages at 86.7 and 82.2 were raised to 100.0 A+ with focus-visible, touch-action, theme-color and image dimensions, and the GitHub link that was cut off at 1920 now fits with zero overflow from 1920 down to 720. The card-news “copy current view” had a duplicate id, so only a toast appeared and the clipboard stayed empty; all ten copy buttons now reach the clipboard.',
    },
    {
      n: '공개 저장소 34/37',
      c: '(브라우저 적용 · gh repo view 확인)',
      ko: '공개 37곳 가운데 34곳의 설명·공식 주소·토픽을 실제 값으로 정비',
      en: 'Description, official address and topics brought in line for 34 of the 37 public repositories',
      ko2: '죽은 홈페이지 주소 3곳(champion_green·prayer-checklist-app 등)을 200이 나는 곳으로 바꾸고, 토픽이 없던 저장소에 실제 기능에 맞는 토픽을 붙였습니다. 빈 저장소 3곳(archive-news·pptxformoroco·Email-Fillter)은 소개 문구를 지어내지 않으려고 제외했고, 비공개 9곳은 대외 소개 대상이 아니라 뺐습니다.',
      en2: 'Three dead home-page addresses (champion_green, prayer-checklist-app and one more) now point at pages that answer 200, and repositories without topics gained ones that match what they actually do. The three empty repositories (archive-news, pptxformoroco, Email-Fillter) were left out rather than given invented descriptions, and the nine private ones are not public-facing.',
    }
  ];

  var MIDDAY = [
    {
      n: 'kofiu-ai-lecture-2026',
      c: '5166894',
      at: '12:00',
      ko: '「화룡진군」 개조식 브리핑 영상 1분 54초 — 포털 #intro 세 번째 탭',
      en: 'A 1 min 54 s “Huolong Jinjun” briefing cut — the third tab of the portal’s #intro',
      ko2: '삼국지 V 「화룡진군」 102 BPM 실측 음원의 3마디(7.06초) 다운비트마다 카드가 넘어가고 8분음표(0.588초) 간격으로 불릿이 뜨는 1920×1080·114.0초 영상입니다. 긴 문장을 걷어낸 개조식 14장, 자막 .srt 16큐, 포스터를 함께 올렸고, 42초·51초 영상은 그대로 두었습니다. 포털은 ui-craft v1.2.1 strict 100.0 A+이고, 1080p 파일 27.7MB·원본 마스터 56.6MB·자막·포스터를 구글 드라이브 「06_영상_화룡진군_개조식」에 보관했습니다.',
      en2: 'A 1920×1080, 114.0-second film in which a card turns on every three bars (7.06 s) of the measured 102 BPM Three Kingdoms V theme and each bullet appears on an eighth note (0.588 s). Fourteen cards of short lines, a 16-cue .srt and a poster went up beside the existing 42- and 51-second films. The portal scores 100.0 A+ under ui-craft v1.2.1 strict; the 27.7 MB 1080p file, the 56.6 MB master, the captions and the poster are kept in the Drive folder 06_영상_화룡진군_개조식.',
    },
    {
      n: 'nextsast',
      c: '2856a11',
      at: '12:19',
      ko: 'serve·오케스트레이터 TypeError·KISA DB 500 수정 — pytest 1,031 통과',
      en: 'serve, an orchestrator TypeError and a KISA database 500 fixed — 1,031 pytest cases pass',
      ko2: '치명 크래시 세 갈래를 고친 뒤 pytest 1,036케이스 가운데 1,031 passed·5 skipped·0 failed를 확인했습니다(2026-12-07 실측). 구성은 Ultra 룰 154개·API 213개·AI 에이전트 21개이고, 저장소 전 파일의 시크릿 노출 0건과 ui-craft v1.2.1 100.0 A+를 함께 확인했습니다.',
      en2: 'With the three crashes fixed, pytest reports 1,031 passed, 5 skipped and 0 failed out of 1,036 cases (measured 7 December 2026). The build keeps 154 Ultra rules, 213 APIs and 21 AI agents; the repository holds no exposed secret and scores 100.0 A+ under ui-craft v1.2.1.',
    },
    {
      n: 'eduzoom',
      c: 'd652af9',
      at: '11:29',
      ko: 'v3.1.1 — QStandardPaths 사진 폴더·UTF-8 원자적 설정·run.bat · 검사 16 통과',
      en: 'v3.1.1 — QStandardPaths Pictures folder, atomic UTF-8 settings, run.bat · 16 checks pass',
      ko2: 'Windows 한글 사용자명·OneDrive 경로에서 설정(settings.json)이나 캡처가 어긋나던 문제를, 실제 사진 폴더를 QStandardPaths에 묻고 설정을 UTF-8로 .tmp에 쓴 뒤 replace()로 교체하는 방식으로 고쳤습니다. 저장 중 앱이 죽어도 반쯤 잘린 설정이 남지 않고, 읽기 실패한 설정은 지우지 않고 .bak으로 남깁니다. 한글·공백 경로를 검사하는 테스트 16개가 16 PASS / 0 FAIL이고, 단일 파일 1,356줄·단축키 27종은 그대로입니다.',
      en2: 'Settings and captures drifted on Windows with a Korean user name or an OneDrive path. v3.1.1 asks QStandardPaths for the real Pictures folder and writes settings as UTF-8 to .tmp before replace(), so a crash mid-save cannot leave half a file and an unreadable file is kept as .bak rather than deleted. Sixteen checks covering Korean and spaced paths pass 16/16; the app stays one 1,356-line file with 27 shortcuts.',
    },
    {
      n: 'korea-records-paper-v20',
      c: '9d75f50',
      at: '11:29',
      ko: './verify.sh 15 PASS / 0 FAIL — 투고 부속 8종 링크·.zenodo.json·파일 수 14 정정',
      en: './verify.sh 15 passed, 0 failed — eight submission links, .zenodo.json and the file count corrected to fourteen',
      ko2: '정본 수치 15항·TNA 1,222·패키지 임포트 스모크·구수치 스캔·문서 정합성 6항이 모두 통과했습니다. 투고 부속 8종이 실제 파일로 연결되는지 검사하고, 사이트·CSV가 적은 「재현 저장소 22파일」을 실제 14개로 바로잡았으며, validation_43.json·로그를 .gitignore로 보호하고 .zenodo.json과 check_docs.py(키·링크·파일 수·검증 표기 자동 대조)를 더했습니다.',
      en2: 'All fifteen canonical figures, the 1,222 TNA queries, the package import smoke test, the stale-figure scan and six document-consistency checks pass. The eight submission supplements are checked against real files, the “22-file” claim on the site and in the CSV was corrected to the actual fourteen, validation_43.json and its logs are now git-ignored, and a .zenodo.json plus check_docs.py (keys, links, file count and verification wording) were added.',
    },
    {
      n: 'semi-dashboard',
      c: '56c1196 · 466e5ed',
      at: '12:03',
      ko: 'CBOE 옵션 API 3종 200 복구 — lint 게이트·React #418·390px 넘침 수정',
      en: 'Three CBOE option APIs back at 200 — lint gate, React #418 and 390 px overflow fixed',
      ko2: 'CBOE CDN이 Referer 없는 요청을 403으로 거부해 죽어 있던 stock-options·gamma-profile·options-impact에 브라우저와 같은 Referer 헤더를 붙여 실제 데이터를 받도록 복구했고, 2026-12-07 라이브에서 세 갈래 모두 200(95,457B·4,693B·2,708B)을 확인했습니다. 같은 손질에서 next lint 대화형 프롬프트를 eslint.config.mjs(ESLint 9 flat config)로 바꿔 CI lint를 되살리고, React #418 하이드레이션 경고와 모바일 드로어의 446→390px 넘침·dim 텍스트 대비를 고쳤습니다. ui-craft v1.2.1 100.0 A+.',
      en2: 'The CBOE CDN answers 403 to a request without a Referer, which had left stock-options, gamma-profile and options-impact failing; sending the same Referer a browser sends restored real data, and all three answered 200 live on 7 December 2026 (95,457 B, 4,693 B and 2,708 B). The same pass replaced the interactive `next lint` prompt with eslint.config.mjs (ESLint 9 flat config) to bring CI lint back, and fixed a React #418 hydration warning, a 446→390 px mobile drawer overflow and dim-text contrast. ui-craft v1.2.1 100.0 A+.',
    }
  ];

  var AFTERNOON2 = [
    {
      n: 'korea-archive-mcp',
      c: 'f65996c1 · b557e532 · 48050ab6',
      at: '15:09',
      ko: 'Open Agentic Web 계층 — librarian 43채널·8개국 + registrar judge_rights, 라이브 35/35',
      en: 'An Open Agentic Web layer — librarian over 43 channels in 8 countries plus registrar on judge_rights, live at 35/35',
      ko2: '같은 배포 안에 네트워크 archive_agent(2에이전트: librarian·registrar), 사이트 도구 5종(get_archive_state·search_records·show_results·add_to_basket·check_reuse_rights), MCP 브리지(JSON-RPC 2.0·프로토콜 2025-06-18·CORS *)로 서버 도구 20종 중 읽기 10종을 중계, 공개 규격 17경로를 올렸습니다. 라이브 35/35 — 17경로 HTTP·JSON·CORS, MCP 핸드셰이크·도구 호출·미지 도구 거절(-32602), 런타임의 사이트 도구 실행, 페이지 자체 폼의 실검색, 연구 바구니, 1920·390 콘솔 오류 0·가로 넘침 0, 브리지 프레임입니다. 골든 181케이스, ui-craft v1.2.1 100.0 A+, 방문자 키는 localStorage에만 남고 서버는 받지 않습니다.',
      en2: 'Inside the same deployment: the network archive_agent (librarian and registrar), five site tools (get_archive_state, search_records, show_results, add_to_basket, check_reuse_rights), an MCP bridge (JSON-RPC 2.0, protocol 2025-06-18, CORS *) relaying ten read tools of the server’s twenty, and seventeen public spec paths. Live 35/35 — seventeen paths answering 200 with JSON and CORS, an MCP handshake, tool call and an unknown-tool refusal (−32602), the runtime executing a site tool, the page’s own form hitting the live API, the research basket, zero console errors and zero overflow at 1920 and 390, and the partner bridge frame. Golden set 181 cases, ui-craft v1.2.1 100.0 A+, and the visitor’s key stays in localStorage — the server never receives it.',
    },
    {
      n: 'codegeist-retention-keeper',
      c: '작업 폴더 · 저장소 푸시 전',
      at: '15:36',
      ko: 'Retention Keeper — 4팩 51규칙·테스트 83·타입 오류 0, 레코드 단위 MCP 도구 3종',
      en: 'Retention Keeper — four packs, 51 rules, 83 tests, zero type errors, three single-record MCP tools',
      ko2: '한국 공공기록물 25·Jira/Confluence 업무기록 12·금융 10·법적 보류 4로 이루어진 4팩 51규칙, 테스트 83 passed(0 failed)·타입 오류 0·시크릿 0건, 매니페스트 0 errors(경고 2=자리표시자 app.id)·Forge 스텁 리졸버 스모크 4 resolvers/3 actions를 기록으로 남겼습니다. 감사 원장은 @forge/kvs append-only, 브리프는 정본 사실·규칙 id·팩 버전의 SHA-256으로 재도출되며 승인란은 사람이 채우기 전까지 pending, deletion_authorized는 항상 false입니다. forge deploy·install·영상·Devpost 제출은 Atlassian 계정 단계로 남았습니다.',
      en2: 'Four packs and 51 rules (Korean public records 25, Jira/Confluence work records 12, financial 10, legal hold 4), 83 tests passing with none failing, zero type errors and no secret, a manifest at 0 errors (two warnings for the placeholder app.id) and a stubbed-Forge resolver smoke test over four resolvers and three actions. The audit ledger is append-only in @forge/kvs, each brief re-derives from a SHA-256 over its canonical facts, rule id and pack version, the approval line stays pending until a human signs, and deletion_authorized is always false. Deployment, the film and the Devpost entry remain with the Atlassian account.',
    },
    {
      n: 'Cloudflare Project Alexandria',
      c: '제출 15:39 · 완료 화면',
      at: '15:39',
      ko: 'korea-archive-mcp(MIT)로 오픈소스 크레딧 신청 제출 완료 — 카드 등록 없음',
      en: 'Open-source credit application filed with korea-archive-mcp (MIT) — no card required',
      ko2: '이름·이메일·국가·프로젝트명·URL(https://korea.archives.ai.kr)·저장소(https://github.com/changgi/korea-archive-mcp)·비영리 여부·소개·지원 사유에 Account ID를 더해 제출하고, 「Thank You — Someone from Cloudflare will be in touch with you shortly.」 화면을 받았습니다. 결제수단·추가 입력은 요구되지 않았고, 확인 메일은 15:41 기준 도착하지 않았습니다(Marketo 계열 폼은 화면이 1차 증빙).',
      en2: 'Name, e-mail, country, project name, URL (https://korea.archives.ai.kr), repository (https://github.com/changgi/korea-archive-mcp), non-profit status, description and sponsorship reason were submitted with the Account ID, and the page returned “Thank You — Someone from Cloudflare will be in touch with you shortly.” No payment method or further input was required, and no confirmation mail had arrived by 15:41 (Market-type forms often rely on the screen itself).',
    },
    {
      n: 'OMNI TOKYO 2027 출품 패키지',
      c: '렌더 15:41 · 프레스킷 15:47',
      at: '15:41',
      ko: '《그 빛나는 기록》 9분 53초 1080p 출품판 + 《마지막 음이 오기 전에》 영·국문 프레스킷 6쪽',
      en: 'A 9 min 53 s 1080p festival cut of The Shining Record, and a six-page English/Korean press kit for Before the Last Note',
      ko2: '18분 30초 마스터의 자막 큐 사이에서만 12구간을 잘라 593.04초·1920×1080·24fps·426MB로 렌더했고(영어 자막 21큐 번인, -18.0 LUFS·True Peak -1.7 dBTP, 720p 프리뷰 57.6MB), OMNI 규정(1~10분·Full HD·영어 자막) 네 항목을 채웠습니다. 프레스킷은 EN·KO A4 6쪽이고, 기존 접수작 《마지막 음이 오기 전에》(3분 22초·TYO2048)는 심사 중입니다. 9분판의 FilmFreeway 별도 접수는 아직 하지 않았습니다.',
      en2: 'Twelve segments were cut only between subtitle cues of the 18 min 30 s master and rendered at 593.04 s, 1920×1080, 24 fps and 426 MB, with 21 English cues burned in, −18.0 LUFS and a −1.7 dBTP true peak (57.6 MB 720p preview) — meeting all four festival rules (1–10 minutes, Full HD, English subtitles). The press kit is six A4 pages in English and Korean; the already accepted Before the Last Note (3 min 22 s, TYO2048) is in consideration. The 9-minute cut has not yet been entered on FilmFreeway.',
    },
    {
      n: '「AI 불씨」 트랙 2 완성판',
      c: '렌더 15:47 · 검수 완료',
      at: '15:47',
      ko: '2분 52초 완성판 — 실제 운영 화면 재캡처·자막 37큐·-16.0 LUFS',
      en: 'A 2 min 52 s final cut — live screen recaptured, 37 cues, −16.0 LUFS',
      ko2: '172.418초·1920×1080 30fps·49.3MB·H.264 High+AAC 48kHz, 프레임 5,169장 전 구간 디코드 오류 0, 음량 -16.0 LUFS·True Peak -2.5 dBTP. 라이브 화면은 같은 날 14:24 운영 서버 응답을 2배 해상도로 새로 캡처했고, 자막 37큐를 화면에 태웠습니다. 폼 제출·서약은 하지 않았습니다.',
      en2: '172.418 seconds at 1920×1080 and 30 fps, 49.3 MB, H.264 High with 48 kHz AAC, 5,169 frames decoded with no error, −16.0 LUFS and a −2.5 dBTP true peak. The live screen was captured anew at twice the resolution from the production server at 14:24 that day, and 37 subtitle cues are burned in. Nothing was submitted or pledged.',
    }
  ];

  var BOOKS = [
    {
      ko: '『AI, 300년 전의 일기를 펼치다』',
      en: '"The Secret Diaries of Old Joseon"',
      ko2: '한국어판',
      en2: 'Korean edition',
      ko3: 'A4 132쪽 · EPUB 3.0 · 5부 20장 · 삽화 8점 · epubcheck 0',
      en3: 'A4 132 pp. · EPUB 3.0 · 5 parts, 20 chapters · 8 plates · epubcheck 0'
    },
    {
      ko: 'The Secret Diaries of Old Joseon',
      en: 'The Secret Diaries of Old Joseon',
      ko2: '영문판',
      en2: 'English edition',
      ko3: 'A4 144쪽 · EPUB 3.0 · 8 삽화 · epubcheck 0',
      en3: 'A4 144 pp. · EPUB 3.0 · 8 plates · epubcheck 0'
    },
    {
      ko: '『내 책상 위 조용한 천재 비서』',
      en: '"The Zero-Leak AI Playbook"',
      ko2: '한국어판',
      en2: 'Korean edition',
      ko3: 'A4 96쪽 · EPUB 3.0 · 4부 16장 · 삽화 8점 · epubcheck 0',
      en3: 'A4 96 pp. · EPUB 3.0 · 4 parts, 16 chapters · 8 plates · epubcheck 0'
    },
    {
      ko: 'The Zero-Leak AI Playbook',
      en: 'The Zero-Leak AI Playbook',
      ko2: '영문판',
      en2: 'English edition',
      ko3: 'A4 110쪽 · EPUB 3.0 · 8 삽화 · epubcheck 0',
      en3: 'A4 110 pp. · EPUB 3.0 · 8 plates · epubcheck 0'
    },
    {
      ko: '『혼자서 28개 서비스를 만들었다』',
      en: '"Solo Ship"',
      ko2: '한국어판',
      en2: 'Korean edition',
      ko3: 'A4 76쪽 · EPUB 3.0 · 10장 · 부록 A~H · 삽화 8점 · epubcheck 0',
      en3: 'A4 76 pp. · EPUB 3.0 · 10 chapters, app. A–H · 8 plates · epubcheck 0'
    },
    {
      ko: 'Solo Ship',
      en: 'Solo Ship',
      ko2: '영문판',
      en2: 'English edition',
      ko3: 'A4 58쪽 · EPUB 3.0 · 8 삽화 · epubcheck 0',
      en3: 'A4 58 pp. · EPUB 3.0 · 8 plates · epubcheck 0'
    },
    {
      ko: '『108만 건의 의심거래, AI로 30분』',
      en: '"Air-Gapped Finance"',
      ko2: '한국어판',
      en2: 'Korean edition',
      ko3: 'A4 84쪽 · EPUB 3.0 · 10장 · 부록 A~H · 삽화 8점 · epubcheck 0',
      en3: 'A4 84 pp. · EPUB 3.0 · 10 chapters, app. A–H · 8 plates · epubcheck 0'
    },
    {
      ko: 'Air-Gapped Finance',
      en: 'Air-Gapped Finance',
      ko2: '영문판',
      en2: 'English edition',
      ko3: 'A4 56쪽 · EPUB 3.0 · 8 삽화 · epubcheck 0',
      en3: 'A4 56 pp. · EPUB 3.0 · 8 plates · epubcheck 0'
    },
    {
      ko: '『43개 국가 기록을 내 AI 비서에게 연결하는 법』',
      en: '"MCP in the Real World"',
      ko2: '한국어판',
      en2: 'Korean edition',
      ko3: 'A4 74쪽 · EPUB 3.0 · 10장 · 부록 A~H · 삽화 8점 · epubcheck 0',
      en3: 'A4 74 pp. · EPUB 3.0 · 10 chapters, app. A–H · 8 plates · epubcheck 0'
    },
    {
      ko: 'MCP in the Real World',
      en: 'MCP in the Real World',
      ko2: '영문판',
      en2: 'English edition',
      ko3: 'A4 54쪽 · EPUB 3.0 · 8 삽화 · epubcheck 0',
      en3: 'A4 54 pp. · EPUB 3.0 · 8 plates · epubcheck 0'
    }
  ];

  var TALKS = [
    {
      d: '2026-12-18',
      ko: '공공AX 언컨퍼런스 2026 · UC137 발제 제안',
      en: 'Public AX Unconference 2026 · UC137 proposal',
      ko2: '「고문서부터 기록물관리기준표까지 — 공무원이 만든 기록관리 MCP 3종 실전 운영기」와 고민 상담 제안 — 2026.12.11 예선 결과 미선정',
      en2: 'Proposed “From old documents to retention schedules — three records MCPs built by a civil servant” and a clinic — not selected, result 11 December 2026',
      ko3: 'MCP 3종 · 45도구 · 제안 자료 공개',
      en3: '3 MCPs · 45 tools · proposal public'
    },
    {
      d: '2026-12-21',
      ko: '금융정보분석원(KoFIU) 전 직원 특강 (완료)',
      en: 'Korea Financial Intelligence Unit — all-staff lecture (held)',
      ko2: '「FIU 맞춤형 생성형 인공지능(AI) 활용 역량 강화」 · 120분 · 상시학습 2시간 · 2026.12.21 14:00–15:07 완료 · 채팅 로그 기준 고유 참석 50명(청중 49명)',
      en2: '“FIU generative AI capability” · 120 min · 2 in-service hours · held 21 Dec 2026, 14:00–15:07 · 50 unique attendees in the chat log (49 in the audience)',
      ko3: '송출 PPTX 51장 · 오프라인 완결판 53장(영상 6편) · 퀴즈 당첨 정진구(제도운영과)·이현기(심사분석1과)',
      en3: '51-slide send deck · 53-slide offline deck (6 videos) · quiz winners Jeong Jin-gu and Lee Hyeon-gi'
    },
    {
      d: '2026-12-11',
      ko: '2026 비 마이 에이전트 MCP 공모전',
      en: '2026 Be My Agent MCP competition',
      ko2: '과학기술정보통신부·NIA 주최, 카카오 주관 · 팀 창기창기 · archive-tools 출품 · 12-11 15:00 마감, 필수 3/3 제출 완료(기획서 25쪽 · 시연 4분 14초)',
      en2: 'Ministry of Science and ICT / NIA, hosted by Kakao · Team Changgi-Changgi · archive-tools entry · deadline 11 Dec 15:00, 3/3 required items (25-page proposal, 4 min 14 s demo)',
      ko3: '접수 0381 · 2,268회 실호출·실패 0 · /health 200(12.07)',
      en3: 'Entry 0381 · 2,268 live calls, no failures · /health 200 (7 Dec)'
    },
    {
      d: '2026-12-14',
      ko: '바이브 코딩 페스타 2026 — 본선 경연 심사 참여',
      en: 'Vibe Coding Festa 2026 — final-round judging',
      ko2: '예선 아차상으로 본선 진출자에 들지 않아 회원 심사 자격 보유 · 본선 6작품 전원 심사(「평가 6 / 6건 완료」) · 문제 인식 40·기능 구현 30·완성도 20·확산 가능성 10 항목별 배점',
      en2: 'Outside the finalists after the runner-up prize, so eligible to score as a member · all six final works judged (“6 of 6 scored”) · points on the four axes 40/30/20/10',
      ko3: '6/6 완료 · 라이브 3건 직접 조작, 로컬 3건 저장소·릴리스·시연영상으로 검증',
      en3: '6 of 6 · three live services driven by hand, three local builds checked through repositories, releases and demo films'
    },
    {
      d: '2026-12-11',
      ko: '바이브 코딩 페스타 2026 — 예선 아차상(행안부 60건 중 5~8위)',
      en: 'Vibe Coding Festa 2026 — runner-up (5th-8th of the ministry\'s 60)',
      ko2: '2작품 접수 — 「0바이트 AI 업무 하네스」·「고문서 한 장」 · 대상자 245명·총 75건 가운데 본선 6명·아차상 6명 · 행안부 60건 중 5~8위, 전체 상위 12명 이내 · 상품 10만 원 상당',
      en2: 'Two works — the zero-byte AI harness and “One Old Document” · out of 245 eligible people and 75 entries: six finalists and six runner-up places · 5th to 8th of the ministry\'s 60 entries, inside the top twelve overall · prize worth KRW 100,000',
      ko3: '아차상 · 결과 통보 2026.12.11',
      en3: 'Runner-up · result 11 December 2026'
    },
    {
      d: '2026-10-09',
      ko: '한강버스 AI 영상 공모전 출품',
      en: 'Hangang Bus AI Film Competition',
      ko2: '한강버스 1주년 기념 공모전 AI영상 부문 주제 2 「AI로 상상하는 한강버스의 10년 뒤 모습」 · 개인 참가 · 이메일 접수 (결과 미발표)',
      en2: 'The operator’s first-anniversary competition, AI film category, topic 2 — a Hangang Bus ten years from now · solo entry filed by email (result not announced)',
      ko3: '《강 위의 하루》 · 59.5초 · 9:16(1080×1920) · 전 시각 장면 생성형 AI',
      en3: '“A Day on the River” · 59.5 s · 9:16 (1080×1920) · every scene generated'
    }
  ];

  var CSS = [
    '@page WordSection1{size:595.3pt 841.9pt;margin:52pt 44pt 52pt 44pt;}',
    'div.WordSection1{page:WordSection1;}',
    "body{margin:0;font-family:'맑은 고딕','Malgun Gothic','Apple SD Gothic Neo',sans-serif;font-size:9.5pt;color:#141210;line-height:1.6;word-break:keep-all;}",
    'p{margin:0;}',
    '.doc-top{border-bottom:2.25pt solid #14110d;padding-bottom:10pt;margin-bottom:14pt;}',
    '.agency{font-size:7.5pt;letter-spacing:.22em;color:#6f6555;}',
    ".doc-title{font-family:'바탕','Batang',serif;font-size:21pt;font-weight:700;margin-top:8pt;line-height:1.3;}",
    '.doc-sub{font-size:8.8pt;color:#5b5245;margin-top:5pt;}',
    "h2.sec{font-family:'바탕','Batang',serif;font-size:12.5pt;font-weight:700;margin:12pt 0 4.5pt;padding-bottom:2.5pt;border-bottom:.75pt solid #9a9081;}",
    'p.body{font-size:8.8pt;line-height:1.72;color:#332c23;margin:0 0 5pt;}',
    'table.t{border-collapse:collapse;width:100%;font-size:7.5pt;margin:3pt 0 8pt;page-break-inside:auto;}',
    'table.t tr{page-break-inside:avoid;}',
    'table.t th,table.t td{border:.5pt solid #999;padding:2.2pt 3.6pt;vertical-align:top;line-height:1.4;}',
    'table.t th{background:#f1ebe0;font-weight:700;font-size:7.6pt;text-align:left;}',
    'table.t td.c,table.t th.c{text-align:center;}',
    'table.info th{width:17%;background:#f7f2e7;}',
    'table.kpi td{text-align:center;padding:6pt 3pt;}',
    'table.kpi b{font-family:\'바탕\',\'Batang\',serif;font-size:13pt;color:#8a6528;}',
    'table.kpi span{display:block;font-size:7.2pt;color:#6f6555;margin-top:1pt;}',
    '.svc{font-weight:700;color:#241f18;}',
    '.url{font-size:6.9pt;color:#5b5245;word-break:break-all;}',
    'ul.lim{margin:2pt 0 0 12pt;padding:0;font-size:8pt;line-height:1.7;color:#332c23;}',
    'ul.lim li{margin:0 0 2.5pt;}',
    '.sig{margin-top:12pt;text-align:right;font-size:9pt;color:#241f18;}',
    ".sig b{font-family:'바탕','Batang',serif;font-size:11pt;}",
    '.stamp{font-size:7.2pt;color:#6f6555;margin-top:3pt;}',
    'a{color:#8f2c22;text-decoration:underline;}'
  ].join('\n');

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* 공개 주소 칸 — 비공개 전환 등으로 공개 링크가 없는 항목은 링크 대신 상태를 적는다 */
  function wsAddr(s, en) {
    if (!s.u) return esc(en ? (s.offEn || 'not public') : (s.offKo || '비공개'));
    return '<a href="' + esc(s.u) + '">' + esc(s.u.replace(/^https:\/\//, '')) + '</a>'
      + (s.r ? '<br><a href="' + esc(s.r) + '">github.com/changgi/' + esc(s.n) + '</a>' : '');
  }

  function nowParts() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return {
      date: d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()),
      time: p(d.getHours()) + ':' + p(d.getMinutes())
    };
  }

  function isEn() {
    return document.documentElement.getAttribute('data-lang') === 'en';
  }

  function build(lang) {
    var en = lang === 'en';
    var t = nowParts();
    var g = [];
    var L = function (ko, eng) { return en ? eng : ko; };

    g.push('<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">');
    g.push('<head><meta http-equiv="Content-Type" content="text/html; charset=utf-8">');
    g.push('<title>' + esc(en ? 'Song Chang-gi — Portfolio Summary' : '송창기 — 포트폴리오·성과 요약서') + '</title>');
    g.push('<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->');
    g.push('<style>' + CSS + '</style></head><body lang="' + (en ? 'EN' : 'KO') + '">');
    g.push('<div class="WordSection1">');

    /* 머리 */
    g.push('<div class="doc-top">');
    g.push('<p class="agency">SONG CHANGGI · PORTFOLIO SUMMARY · ' + STAMP + '</p>');
    g.push('<p class="doc-title">' + esc(L('송창기 — 포트폴리오·성과 요약서', 'Song Chang-gi — Portfolio and Results Summary')) + '</p>');
    g.push('<p class="doc-sub">' + esc(L('국가기록원 기록관리교육센터 · 공업연구사 | 전시장 226점 · 핵심 12대 + 웹세션 16선 · 저서 11종 17권 1,866쪽 · AI 자격·수료 3,034건 · 공모전·특강·발제 · 12.06 새벽 3건·오전 4건·오후 3건·저녁 6점·밤 5건 · 12.07 오전 네 가지·낮 다섯 가지·오후 다섯 가지 · 12.09 밤 판정 도구 네 점, AI 표시·근거 판정 두 점, 비밀문서·위탁 판정 두 점, 민원·기록화 판정 두 점, 구술채록·자체평가 판정 두 점, 계정 회수·감사 지적·생산현황·AI 재현성 판정 네 점, 처분·기증·가림·연혁·AI 이용·가명처리 판정 여섯 점, 열람 수수료·모델 카드·전시 조도·교육과정·계약 이행·색인 전거 판정 여섯 점, 연간 계획·업무 대화·데이터세트·단위과제·용역 산출물·보존정지 판정 여섯 점, 전문요원 배치·디지털 저장소·마이크로필름·서고 방제 판정 네 점, 이용 요청 로그·규제영향분석서·행정박물·소방설비·사전정보공표·재난대비 계획 판정 여섯 점, 서고 출입·열쇠·순찰, 공공 물품·자산, 서고·서가 배치·이동, 기록물 활용 실적 판정 네 점, 공공 입찰·세출예산·공유재산·기록물 사본 발급 판정 네 점, 수해 기록물 응급구조·강사료·원고료 지급 검산 판정 두 점, 청탁금지법 금품 수수·업무추진비 집행 판정 두 점, 정책실명제 대장·세외수입 부과·징수 판정 두 점, 재산등록·안전보건·의회 요구·정부포상 판정 네 점, 소송 사건대장·인사 발령대장 판정 두 점, 차량 운행일지·초과근무 인정시간·근무성적평정 분포·시설물 안전점검 기한 판정 네 점, 공개채용 절차·퇴직공직자 취업심사 판정 두 점',
      'National Archives of Korea · Records Management Education Center · Senior Researcher | 226 works · 12 core services plus 16 from web sessions · 11 titles in 17 volumes, 1,866 pages · 3,034 credentials · competition, lectures and talks · three small-hours, four morning, three afternoon, six evening and five late-night additions on 6 Dec · four in the morning, five at midday and five in the afternoon on 7 Dec · four judging tools, two AI disclosure and grounding checks, two document-classification and entrustment checks, two petition and record-duty checks, two oral-history and self-evaluation checks, four account-revocation, audit-follow-up, production-tally and AI-replay checks on the night of 9 Dec, six that judge a decision’s hearing, an acquisition’s title, a release’s masking, a history’s gaps, an AI gate and a pseudonym’s way back, and six more that judge a disclosure fee, a model card, a display’s light, a course design, a contract’s execution and an index’s authorities, and six more that judge a year’s plan, a chat room’s preservation, a dataset’s selection, a unit task’s retention, a contractor’s handover, a legal hold, and four more that judge a staffing register, a digital repository, a microfilm reel and a stack treatment, and six more that judge a reading-room request log, a regulatory impact analysis, an object register, a fire-inspection register, a prior-disclosure register and a disaster-response plan, and four more that judge a storage-room access log, a public asset register, a shelf movement ledger and an outreach record, and four more that judge a public tender, an expenditure budget, a public-property register and a records copy desk, and two more that judge a flooded record’s first forty-eight hours and a lecturer’s fee ledger, two that judge a gift received under the Improper Solicitation Act and a corporate card ledger, and two that judge a policy file and a levy ledger, and four more that judge a public servant’s property filing, a workplace’s safety year, a house’s document requests and an award recommendation, and two that judge a litigation case register and an appointments register, and four that judge a month of official car logs, the counted hours of overtime, a performance-rating distribution and a facilities inspection calendar, and two that judge a public recruitment register and a post-retirement employment review register, and eight more that weigh a resident register, a family register, a passport register, a buried-heritage register, a brokerage register, a vehicle register, an appeal register and a farmland register')) + '</p>');
    g.push('</div>');

    g.push('<table class="t info">');
    g.push('<tr><th>' + esc(L('문서번호', 'Document no.')) + '</th><td class="c">' + DOC_NO + '</td><th>' + esc(L('작성일시', 'Issued')) + '</th><td class="c">' + t.date + ' ' + t.time + ' (KST)</td></tr>');
    g.push('<tr><th>' + esc(L('기준일', 'As of')) + '</th><td class="c">2026-12-07 16:00</td><th>' + esc(L('확인 방법', 'Checked by')) + '</th><td class="c">' + esc(L('라이브 화면 · 저장소 커밋', 'live pages and repository commits')) + '</td></tr>');
    g.push('<tr><th>' + esc(L('작성', 'Made by')) + '</th><td colspan="3">' + esc(L('브라우저에서 생성 · 외부 전송 0건 · UTF-8 BOM', 'Generated in the browser · 0 bytes sent out · UTF-8 BOM')) + '</td></tr>');
    g.push('</table>');

    /* 1. 인적 사항 */
    g.push('<h2 class="sec">1. ' + esc(L('인적 사항', 'Profile')) + '</h2>');
    g.push('<table class="t info">');
    g.push('<tr><th>' + esc(L('성명', 'Name')) + '</th><td>송창기 (Song Chang-gi, @songchanggi9)</td></tr>');
    g.push('<tr><th>' + esc(L('소속·직위', 'Position')) + '</th><td>' + esc(L('국가기록원 기록관리교육센터 · 인공지능 담당 · 공업연구사 · 경기 성남(성남분원)',
      'National Archives of Korea, Records Management Education Center — AI · Senior Researcher · Seongnam, Gyeonggi')) + '</td></tr>');
    g.push('<tr><th>' + esc(L('경력', 'Career')) + '</th><td>' + esc(L('전 한국저작권위원회 5급', 'Former Korea Copyright Commission, Grade 5')) + '</td></tr>');
    g.push('<tr><th>' + esc(L('학력', 'Education')) + '</th><td>' + esc(L('고려대학교 임베디드소프트웨어 석사 · 군산대학교 컴퓨터정보공학·영어영문학',
      'M.S. Embedded Software, Korea University · B.S. Computer Information Engineering & English Language, Kunsan National University')) + '</td></tr>');
    g.push('<tr><th>' + esc(L('연락', 'Contact')) + '</th><td><a href="mailto:' + MAIL + '">' + MAIL + '</a> · <a href="' + SITE + '">' + SITE + '</a></td></tr>');
    g.push('</table>');

    /* 2. 공직 경력 · 상훈 */
    g.push('<h2 class="sec">2. ' + esc(L('공직 경력 · 상훈 · 연도별 성과 (국가기록원 공식 기록)', 'Public service, awards and results by year (official National Archives records)')) + '</h2>');
    var CVROWS = [
      ['2023.05.22 — ' + L('현재', 'now'), L('기록서비스부 기록관리교육센터 — 기록관리 전문교육 기획·운영 · 인공지능 담당', 'Records Service Bureau, Records Management Education Center — professional training, AI')],
      ['2021.12.14 — 2023.05.21', L('기록관리부 특수기록과 — 해외기록 수집 · 특수유형 기록물 정리', 'Records Management Bureau, Special Records Division — overseas acquisition, special-format arrangement')],
      ['2020.08.05 — 2021.12.13', L('기록관리지원부 특수기록지원과 — 전자기록물 이관 · 폐쇄망 포렌식 기술지원', 'Records Support Bureau, Special Records Support Division — electronic records transfer, air-gapped forensics')],
      ['2019.01.01 — 2020.08.04', L('기록관리지원부 지원기준과 — 기록관리 기준·지침', 'Records Support Bureau, Standards Division — records management standards')],
      ['2018.10.25 — 2018.12.31', L('기록관리부 전자기록관리과', 'Records Management Bureau, Electronic Records Division')],
      ['2018.09.17 — 2018.10.24', L('감사관실 조사담당관실', 'Audit Office, Investigation Division')],
      ['2017.07.26 — 2018.09.16', L('기록관리부 전자기록관리과', 'Records Management Bureau, Electronic Records Division')],
      ['2017.03.06 — 2017.07.25', L('행정자치부 국가기록원 기록관리부 전자기록관리과 — 공업연구사 임용', 'Ministry of Government Administration, Electronic Records Division — appointed senior researcher')]
    ];
    g.push('<table class="t"><tr><th style="width:26%">' + esc(L('기간', 'Period')) + '</th><th>' + esc(L('부서 · 담당', 'Office and responsibility')) + '</th></tr>');
    CVROWS.forEach(function (r) { g.push('<tr><td class="c">' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'); });
    g.push('</table>');
    g.push('<table class="t"><tr><th style="width:14%">' + esc(L('포상일', 'Date')) + '</th><th style="width:30%">' + esc(L('포상', 'Award')) + '</th><th>' + esc(L('내용', 'Citation')) + '</th></tr>');
    g.push('<tr><td class="c">2022-12-30</td><td>' + esc(L('행정안전부 장관표창', "Minister's commendation, Ministry of the Interior and Safety")) + '</td><td>' + esc(L('혁신행정 유공 · 국가기록원 기록관리부 특수기록과 재직 중', 'For innovation in administration, while at the special records division')) + '</td></tr>');
    g.push('<tr><td class="c">2021-10-15</td><td>' + esc(L('한국지능정보사회진흥원(NIA) 우수상', 'Excellence award, NIA')) + '</td><td>' + esc(L('2021년 공공 빅데이터 분석·시각화 교육과정 우수상 · 2조 5인 팀 수상 · 상장 제2021-D1015002호', '2021 public big-data analysis and visualisation course · team of five, team 2 · certificate No. 2021-D1015002')) + '</td></tr>');
    g.push('<tr><td class="c">2026-12-11</td><td>' + esc(L('아차상(행안부 60건 중 5~8위) — 행안부 「2026 말하는대로, 바이브 코딩 페스타」', 'Runner-up (5th-8th of the ministry\'s 60), MOIS Vibe Coding Festa 2026')) + '</td><td>' + esc(L('행안부 60건 중 5~8위(본선 진출 4명 다음 고득점 4명) · 전체 75건 중 상위 12명 이내 · 상품 10만 원 상당', 'Fifth to eighth of the ministry\'s 60 entries — after its four finalists — and inside the top twelve of 75 entries overall; prize worth KRW 100,000')) + '</td></tr>');
    g.push('<tr><td class="c">2013-06-27</td><td>' + esc(L('한국정보과학회 우수논문상', 'Outstanding paper award, KIISE')) + '</td><td>' + esc(L('Xen 가상화 I/O 전달 개선을 통한 SSD 성능향상(석사학위논문, 최대 40.45% 향상)', 'Improving SSD performance under Xen virtualisation — master\'s thesis, up to 40.45% faster')) + '</td></tr>');
    g.push('<tr><td class="c">2011-11-18</td><td>' + esc(L('서울특별시장상 장려상 (앱 개발)', 'Seoul Mayor\'s prize — encouragement award')) + '</td><td>' + esc(L('제2회 서울시 공공앱 개발 및 아이디어 공모전 · 작품 EcoSeed · 팀 6인 · 상장 제1346호', 'Second Seoul public-app competition · entry EcoSeed · team of six · certificate No. 1346')) + '</td></tr>');
    g.push('<tr><td class="c">2009-01-29</td><td>' + esc(L('군산대학교 튜터상', 'Kunsan National University tutoring award')) + '</td><td>' + esc(L('2008년 제1회 황룡 튜터링 · 팀 Lusia · 상장 제8호', 'First Hwangnyong tutoring programme, 2008 · team Lusia · certificate No. 8')) + '</td></tr>');
    g.push('</table>');
    var CYY = en ? [
      ['2026', 'Three of nineteen professional courses rebuilt as AI-only courses (six sessions, 190 completions, satisfaction 92.0/91.4/90.3); AI modules in four courses, 135 completions; AI policy hackathon, 18 — 11 sessions, 94.5 hours, 325 trained (343 with the hackathon); 15 cohorts and 468 people since 2024 (154 / 124 / 190); students built tools for their own offices'],
      ['2025', 'Restored the training system stopped by the data-centre fire in two days, though it was third-grade in the recovery queue; built e-learning captions and query tuning in-house; 231 tickets; 8 courses, 295 completions, satisfaction 93.5'],
      ['2024', 'Completion-hours script and a new Q&A screen: 301 tickets in H1 fell to 96 in H2; student practicum across three cohorts, 54 people (8 / 32 / 14), cohort 1 rated 100 (content efficacy 97.5), cohorts 2-3 efficacy 92.1; 205 completions in convergence lectures (1.7x plan); equipment shared with six institutions; training for four countries'],
      ['2023', 'Analysed 2,785,544 records collected abroad since 2000 and checked recovery of 203 damaged media; answered 34 FOI requests; 177 maintenance items, 85 security patches; 61 graduate interns (88.3 to 90.4)'],
      ['2022', '116,078 items acquired (NARA Korean War film and photographs, Oriental Development Company papers, Hungarian diplomatic documents); 144,054 special-format items arranged; Minister\'s commendation'],
      ['2021', 'Analysed 6,272 audiovisual series from 26 ministries; format conversion for 40 institutions; forensic transfer tooling for air-gapped bodies; 1,025 volumes from seven institutions; NIA award'],
      ['2020', 'Technical support for transferring 2.7 million electronic records from 101 institutions; forensic transfer for air-gapped bodies']
    ] : [
      ['2026', '전문교육 19개 가운데 3개를 AI 단독 과정으로 기획·구성 — 인공지능 기술의 이해·생성형 인공지능 역량 강화·인공지능 기록관리 역량 강화, 6회 190명·만족도 92.0·91.4·90.3점 · AI 교과목 4과정 135명 · AI 정책해커톤 18명 = AI 교육 11회·94.5시간·325명(해커톤 포함 343명) · 2024년부터 공공AI 과정 누적 15개 기수 468명(154·124·190) · 수강생이 임실교육지원청 학교앨범 수집도구·국가유산진흥원 국회 요구자료 프로그램·태백시 기록물 안내 챗봇을 직접 개발'],
      ['2025', '국정자원 화재로 멈춘 교육훈련시스템(복구 3등급)을 2일 만에 자체 복구 — 외부 연계 기능까지 자체 구현 · 이러닝 자막·DB 쿼리 튜닝 자체 개발, Q&A 231건 · 전문교육 8개 과정 295명 수료, 평균 만족도 93.5점'],
      ['2024', '관리자 이수시간 자동화 스크립트·Q&A 화면 자체 개발 — 상반기 301건 → 하반기 96건 · 대학(원)생 복원·보존 실습 3기 54명(1기 8·2기 32·3기 14) — 1기 만족도 100점·효과 97.5점, 2·3기 효과 92.1점 · 기록융합강연회 205명(계획 대비 1.7배) · 실습교구·실습장 6개 기관 공동활용 · 4개국 국제연수'],
      ['2023', '2000~2023년 해외수집기록물 2,785,544점 수집 내역·연혁 분석, 손상매체 203개 복구 점검 · 정보공개청구 34건 대응 · 교육훈련시스템 유지보수 177건·SW 보안약점 85개 패치 · 대학원 실습 61명(만족도 88.3→90.4점)'],
      ['2022', '해외기록물 116,078매·점 수집(미국 NARA 6·25 영상·사진, 일본 동양척식주식회사 문서, 헝가리 외교문서 등) · 특수유형 기록물 정리사업 144,054매 완수 · 행정안전부 장관표창'],
      ['2021', '26개 중앙행정기관 6,272철 시청각기록물 분석 · 40개 기관 전자기록물 포맷변환 관리 · 폐쇄망 기관 포렌식 이관도구 기술지원, 7개 기관 1,025권 이관 · NIA 우수상'],
      ['2020', '101개 기관 270만 건 전자기록물 이관 기술지원 · 폐쇄망 기관 포렌식 이관 지원']
    ];
    g.push('<table class="t"><tr><th style="width:9%">' + esc(L('연도', 'Year')) + '</th><th>' + esc(L('정량 성과', 'Measured results')) + '</th></tr>');
    CYY.forEach(function (r) { g.push('<tr><td class="c">' + r[0] + '</td><td>' + esc(r[1]) + '</td></tr>'); });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('내부 공문서 번호·민원인 실명·시스템 접속정보는 싣지 않았습니다. 전체 작품과 증빙: ', 'Internal document numbers, personal names and access details are left out. Works and evidence: ')) + '<a href="' + SITE + '">' + SITE + '</a></p>');

    /* 3. 핵심 지표 */
    g.push('<h2 class="sec">3. ' + esc(L('핵심 지표', 'Key figures')) + '</h2>');
    var kpi = en ? [
      ['28', 'public services (12 core + 16)'], ['2,268', 'live agent calls, 0 failures'], ['417/417', 'regression tests'],
      ['0 B', 'data sent out'], ['10', 'books (5 titles)'], ['0381', 'competition entry, 3/3 required']
    ] : [
      ['28', '공개 서비스 (핵심 12 + 웹세션 16)'], ['2,268', '라이브 에이전트 호출 · 실패 0'], ['417/417', '회귀 시험'],
      ['0 B', '외부 전송'], ['10', '저서 (5종)'], ['0381', '공모전 접수 · 필수 3/3']
    ];
    g.push('<table class="t kpi"><tr>' + kpi.slice(0, 3).map(function (k) {
      return '<td><b>' + esc(k[0]) + '</b><span>' + esc(k[1]) + '</span></td>';
    }).join('') + '</tr><tr>' + kpi.slice(3).map(function (k) {
      return '<td><b>' + esc(k[0]) + '</b><span>' + esc(k[1]) + '</span></td>';
    }).join('') + '</tr></table>');
    g.push('<p class="body">' + esc(L('2,268회는 2026-12-05 08:24–12:38 KST에 archive-tools 라이브 에이전트를 네 차례로 나눠 호출한 누적이며 실패는 0건입니다. 417/417은 kofiu-harness의 회귀 시험이고, 외부 전송 0 B는 망분리·개인정보 0바이트 설계의 실측입니다. 공개 28개는 핵심 12개와 2026-12-06에 공개로 전환한 웹세션 16선을 합한 수입니다.',
      'The 2,268 calls are the four rounds made to the archive-tools live agent between 08:24 and 12:38 KST on 5 December 2026, with no failures. 417/417 are the kofiu-harness regression tests, and 0 B is the measured outbound traffic of the air-gapped, zero-byte design. The 28 public services are the twelve core ones plus the sixteen web-session projects published on 6 December 2026.')) + '</p>');
    g.push('<p class="body">' + esc(L('같은 감사기(2026-12-06 09:40 KST)로 12개 서비스의 공개 23쪽을 다시 재었습니다. 23쪽 모두 A+이고 그중 22쪽이 100.0점, 남은 한 쪽(archive-tools 발표 허브)은 99.6점이며, 23쪽 전부 가로 넘침 0px·콘솔 오류 0건입니다. 12.05 밤 97.2~99.8이던 네 쪽 가운데 korea-archive-mcp 채널·kofiu 하네스·마켓플레이스가 100.0이 되었습니다. 저녁에 새로 건 여섯 점(23~28)은 같은 감사기로 2026-12-06 16:56 KST에 각 라이브 주소를 다시 재어 여섯 곳 모두 100.0 A+였습니다. 같은 날 밤에는 FIU 특강 포털 여덟 쪽, 여섯 점의 한국어·영어 열두 화면, korea-archive-mcp 콘솔·랜딩·채널이 다시 100.0 A+로 재어졌습니다.',
      'The same auditor was run again on 6 December 2026 at 09:40 KST over 23 public pages across twelve services: all 23 grade A+, 22 of them at 100.0 and one (the archive-tools talk hub) at 99.6, with zero horizontal overflow and zero console errors on every page. Of the four pages between 97.2 and 99.8 last night, the korea-archive-mcp channels, the kofiu harness and the marketplace reached 100.0. The six works hung this evening (23–28) were re-measured at their live addresses with the same auditor at 16:56 KST on 6 December: all six scored 100.0 A+. Later that night the eight FIU portal pages, the twelve Korean and English screens of the six works, and the korea-archive-mcp console, landing and channel pages were measured again at 100.0 A+.')) + '</p>');

    /* 4. 12대 핵심 라이브 서비스 */
    g.push('<h2 class="sec">4. ' + esc(L('12대 핵심 라이브 서비스', 'Twelve core live services')) + '</h2>');
    g.push('<p class="body">' + esc(L('아래 주소는 2026-12-06에 모두 HTTP 200으로 응답한 공개 화면입니다. 서비스별 수치는 각 저장소의 시험과 공개 화면에 적힌 값입니다.',
      'Every address below answered HTTP 200 on 6 December 2026. Each figure is the one written in that repository’s tests and public screen.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:22%"><col style="width:30%"><col style="width:25%"><col style="width:19%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('서비스', 'Service')) + '</th><th>' + esc(L('내용', 'What it is')) + '</th><th>' + esc(L('핵심 수치', 'Key figures')) + '</th><th>' + esc(L('주소', 'Address')) + '</th></tr>');
    SERVICES.forEach(function (s, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(s.n) + '</td><td>' + esc(en ? s.en : s.ko) + '</td><td>' + esc(en ? s.ef : s.kf) + '</td><td class="url"><a href="' + esc(s.u) + '">' + esc(s.u.replace(/^https:\/\//, '')) + '</a></td></tr>');
    });
    g.push('</table>');

    /* 5. Claude 웹세션 아카이브 — 오늘 공개한 10선 */
    g.push('<h2 class="sec">5. ' + esc(L('Claude 웹세션 아카이브 — 2026-12-06 공개한 16선', 'Claude web-session archive — sixteen published on 6 December')) + '</h2>');
    g.push('<p class="body">' + esc(L('Claude 웹세션 안에만 남아 있던 작업을 훑어(대화 344건 · 아티팩트 47 · Code 세션 5) 저장소로 되살린 열여섯 개입니다. 2026-12-06에 각각 새 GitHub 저장소로 옮겨 비밀키·토큰을 걷어내고, GitHub Pages와 archives.ai.kr 하위 도메인을 붙여 공개로 전환했습니다. 앞의 열 곳은 같은 날 11:20 KST에, 저녁에 더한 여섯 곳은 16:46 KST에 모두 HTTPS 200으로 응답했고, 저장소도 모두 공개입니다.',
      'Sixteen projects that existed only inside Claude web sessions (344 conversations, 47 artifacts, 5 Code sessions) and were brought back as repositories. On 6 December 2026 each moved into a new GitHub repository with secrets and tokens stripped, then went public with GitHub Pages and an archives.ai.kr subdomain. The first ten answered HTTPS 200 at 11:20 KST that day and the six added in the evening at 16:46 KST; all sixteen repositories are public.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:18%"><col style="width:28%"><col style="width:29%"><col style="width:21%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('저장소', 'Repository')) + '</th><th>' + esc(L('내용', 'What it is')) + '</th><th>' + esc(L('핵심 수치', 'Key figures')) + '</th><th>' + esc(L('공개 주소', 'Address')) + '</th></tr>');
    WEBSESSIONS.forEach(function (s, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(s.n) + '</td><td>' + esc(en ? s.en : s.ko) + '</td><td>' + esc(en ? s.ef : s.kf) + '</td><td class="url">' + wsAddr(s, en) + '</td></tr>');
    });
    g.push('</table>');

    /* 6. 저서 4종 */
    g.push('<h2 class="sec">6. ' + esc(L('저서·출판 원고 5종 한·영 10권', 'Books and manuscripts — five titles, ten editions')) + '</h2>');
    g.push('<p class="body">' + esc(L('2026-12-05~06 이틀에 걸쳐 다섯 종을 한국어로 완고하고 영문판까지 갖춰 10권을 만들었고, 12-07에는 국문판 세 종(③④⑤)을 부록 E~H로 증보해 56·60·58쪽이 되었습니다. 12월 9일 개정판에서 합계 794쪽(국문 410·영문 384), 전 10권 epubcheck 5.4.0 오류·경고 0, 권당 삽화 8점. 아마존 KDP·애플 북스 규격(표지 1600×2560)이며 ISBN은 아직 발급 전으로 어느 스토어에도 등록하지 않았습니다.',
      'Five titles were finished in Korean over 5–6 December 2026, with English editions alongside — ten volumes, and on 7 December the three Korean editions ③–⑤ gained appendices E–H (56, 60 and 58 pages). The 9 December edition makes 794 pages in all (410 Korean, 384 English). Every volume passes epubcheck 5.4.0 with zero errors and warnings and carries eight plates. All are built to Amazon KDP and Apple Books spec (cover 1600×2560); no ISBN has been issued and none is registered in a store yet.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:46%"><col style="width:14%"><col style="width:36%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('제목', 'Title')) + '</th><th>' + esc(L('판', 'Edition')) + '</th><th>' + esc(L('규격', 'Specification')) + '</th></tr>');
    BOOKS.forEach(function (b, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td><b>' + esc(en ? b.en : b.ko) + '</b></td><td class="c">' + esc(en ? b.en2 : b.ko2) + '</td><td>' + esc(en ? b.en3 : b.ko3) + '</td></tr>');
    });
    g.push('</table>');

    /* 7. 공모전·특강·발제 */
    g.push('<h2 class="sec">7. ' + esc(L('공모전 · 특강 · 발제', 'Competition, lectures and talks')) + '</h2>');
    g.push('<table class="t"><colgroup><col style="width:12%"><col style="width:22%"><col style="width:43%"><col style="width:23%"></colgroup>');
    g.push('<tr><th>' + esc(L('일정', 'Date')) + '</th><th>' + esc(L('사업', 'Event')) + '</th><th>' + esc(L('내용', 'Details')) + '</th><th>' + esc(L('핵심 지표', 'Key figures')) + '</th></tr>');
    TALKS.forEach(function (k) {
      g.push('<tr><td class="c">' + esc(k.d) + '</td><td><b>' + esc(en ? k.en : k.ko) + '</b></td><td>' + esc(en ? k.en2 : k.ko2) + '</td><td>' + esc(en ? k.en3 : k.ko3) + '</td></tr>');
    });
    g.push('</table>');

    /* 8. 12.05 밤 — 네 서비스의 마지막 네 가지 */
    g.push('<h2 class="sec">8. ' + esc(L('2026-12-05 밤 — 네 서비스의 마지막 네 가지', 'Night of 5 December — four last additions')) + '</h2>');
    g.push('<p class="body">' + esc(L('같은 날 20:10–20:29 KST에 네 서비스가 화면에서 세고, 내보내고, 인용하고, 다투는 기능을 하나씩 더했습니다. 분포와 비교표·인용은 라이브 화면에서 확인한 값이고, 문서와 CSV는 모두 브라우저 안에서 계산·생성되어 문서 생성 순간 외부 전송은 0건입니다.',
      'Between 20:10 and 20:29 KST the same day, four services gained one ability each: to count, to export, to cite and to contest. The distributions and comparison figures are those on the live screens, and every document and CSV is computed and generated in the browser, with nothing leaving the page as it is made.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:17%"><col style="width:29%"><col style="width:40%"><col style="width:10%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('서비스', 'Service')) + '</th><th>' + esc(L('추가한 기능', 'Added')) + '</th><th>' + esc(L('실측·기준', 'Measured / basis')) + '</th><th>' + esc(L('커밋', 'Commit')) + '</th></tr>');
    NIGHT.forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k.n) + '<div class="url">' + esc(k.at) + ' KST</div></td><td><b>' + esc(en ? k.en : k.ko) + '</b></td><td>' + esc(en ? k.en2 : k.ko2) + '</td><td class="url">' + esc(k.c) + '</td></tr>');
    });
    g.push('</table>');

    /* 9. 12.06 오전 — 문서와 캘린더 네 가지 */
    g.push('<h2 class="sec">9. ' + esc(L('2026-12-06 오전 — 문서와 캘린더 네 가지', 'Morning of 6 December — four documents and calendars')) + '</h2>');
    g.push('<p class="body">' + esc(L('08:44–09:32 KST에 네 서비스가 화면의 값을 결재용 문서(.doc)와 캘린더(.ics)로 닫았습니다. 네 파일 모두 브라우저 안에서만 만들어져 생성 순간 외부 전송은 0건이고, .doc은 UTF-8 BOM을 붙였습니다. .ics는 icalendar 7.3.2·dateutil로 파싱해 일정과 반복·알림을 확인했습니다.',
      'Between 08:44 and 09:32 KST four services closed their screens into documents for approval (.doc) and calendars (.ics). Each file is made only in the browser with nothing sent out as it is made, and every .doc carries a UTF-8 BOM. The .ics files were parsed with icalendar 7.3.2 and dateutil to check events, recurrence and alerts.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:18%"><col style="width:27%"><col style="width:41%"><col style="width:10%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('서비스', 'Service')) + '</th><th>' + esc(L('추가한 기능', 'Added')) + '</th><th>' + esc(L('실측·기준', 'Measured / basis')) + '</th><th>' + esc(L('커밋', 'Commit')) + '</th></tr>');
    MORNING.forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k.n) + '<div class="url">' + esc(k.at) + ' KST</div></td><td><b>' + esc(en ? k.en : k.ko) + '</b></td><td>' + esc(en ? k.en2 : k.ko2) + '</td><td class="url">' + esc(k.c) + '</td></tr>');
    });
    g.push('</table>');

    /* 10. 12.06 오후 — 세 서비스가 묶은 실전 세트 */
    g.push('<h2 class="sec">10. ' + esc(L('2026-12-06 오후 — 세 서비스가 묶은 실전 세트', 'Afternoon of 6 December — three services bundled their output')) + '</h2>');
    g.push('<p class="body">' + esc(L('14:02–14:43 KST에 세 서비스가 화면의 결과물을 한 번에 받아 쓸 수 있게 묶었습니다. 카드뉴스 스킬은 실전 7세트 갤러리와 19파일 풀패키지 .zip을, 복원 아카이브는 KO/EN 전환과 문서 8종 발주 준비 대시보드를, 은평 연혁은 2005–2025 연대 슬라이더와 7파일 연구 요약 패키지 .zip을 더했습니다. .zip과 .doc은 모두 브라우저 안에서만 만들어지고, 만드는 동안 외부로 나가는 값은 0바이트입니다.',
      'Between 14:02 and 14:43 KST three services bundled their screen output so it can be taken in one download. The card-news skill added a seven-set gallery and a 19-file package (.zip); the restoration archive added a Korean/English switch and an eight-document procurement dashboard; and the Eunpyeong history added a 2005–2025 year slider with a seven-file research pack (.zip). Every .zip and .doc is made only in the browser, with nothing sent out while it is built.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:18%"><col style="width:27%"><col style="width:41%"><col style="width:10%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('서비스', 'Service')) + '</th><th>' + esc(L('추가한 기능', 'Added')) + '</th><th>' + esc(L('실측·기준', 'Measured / basis')) + '</th><th>' + esc(L('커밋', 'Commit')) + '</th></tr>');
    AFTERNOON.forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k.n) + '<div class="url">' + esc(k.at) + ' KST</div></td><td><b>' + esc(en ? k.en : k.ko) + '</b></td><td>' + esc(en ? k.en2 : k.ko2) + '</td><td class="url">' + esc(k.c) + '</td></tr>');
    });
    g.push('</table>');

    /* 11. 확인 기준과 한계 */
    /* 11. 2026-12-06 저녁 — 클로드 이관 여섯 점 */
    g.push('<h2 class="sec">11. ' + esc(L('2026-12-06 저녁 — 클로드 이관 여섯 점', 'Evening of 6 December — six works carried over from Claude')) + '</h2>');
    g.push('<p class="body">' + esc(L('같은 날 저녁에 공개 벽에 더한 여섯 점입니다. 모두 Claude 세션 산출물을 저장소로 옮겨 비밀키를 걷어낸 뒤 archives.ai.kr 하위 도메인에 올렸고, 수치는 각 사이트가 자기 패키지에서 직접 센 실측값입니다. 여섯 주소는 16:46 KST에 모두 HTTPS 200, 같은 감사기로 16:56 KST에 여섯 곳 모두 100.0 A+였습니다.',
      'Six works hung on the public wall that evening. Each moved a Claude session output into a repository with secrets stripped, then onto an archives.ai.kr subdomain; every figure is one the site measures from its own package. All six addresses answered HTTPS 200 at 16:46 KST and all six scored 100.0 A+ with the same auditor at 16:56 KST.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:20%"><col style="width:29%"><col style="width:31%"><col style="width:16%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('저장소', 'Repository')) + '</th><th>' + esc(L('내용', 'What it is')) + '</th><th>' + esc(L('핵심 수치', 'Key figures')) + '</th><th>' + esc(L('공개 주소', 'Address')) + '</th></tr>');
    WEBSESSIONS.slice(10).forEach(function (s, i) {
      g.push('<tr><td class="c">' + (23 + i) + '</td><td class="svc">' + esc(s.n) + '</td><td>' + esc(en ? s.en : s.ko) + '</td><td>' + esc(en ? s.ef : s.kf) + '</td><td class="url">' + wsAddr(s, en) + '</td></tr>');
    });
    g.push('</table>');

    /* 12. 2026-12-06 밤 — 포털 여덟 쪽·여섯 짝의 KO/EN·일곱 곳의 결재 한 장 */
    g.push('<h2 class="sec">12. ' + esc(L('2026-12-06 밤 — 포털 여덟 쪽, 여섯 짝의 KO/EN, 일곱 곳의 결재 한 장', 'Night of 6 December — eight portal pages, six Korean/English pairs, one page to approve in seven services')) + '</h2>');
    g.push('<p class="body">' + esc(L('18:45–20:18 KST에 다섯 갈래 작업이 끝났습니다. FIU 특강 포털이 42초 인트로 영상과 설립 25주년 6대 지표를 얻고 서브 4종까지 여덟 쪽 전부 100.0 A+가 되었고, 저녁에 건 여섯 점이 KO/EN 전환과 원클릭 .zip을 갖추어 열두 화면이 100.0 A+가 되었습니다. 기록·공공 다섯 서비스는 A4 1장 결재용 요약 브리핑(.doc)과 전 문서 KO/EN을 맞췄고, 같은 밤 고문서 체험실·전시관과 기록관리 AI 마켓이 1쪽 브리핑을 더해 한 장으로 결재할 화면이 일곱 곳이 되었습니다. korea-archive-mcp는 기관 차단을 결함과 구분한 골든 177/177과 43채널 헬스체크 .csv·교차 비교 .doc 콘솔을 더했습니다.',
      'Between 18:45 and 20:18 KST five lines of work closed. The FIU lecture portal gained a 42-second intro film and six figures for its 25th year, and with its four sub-pages all eight pages reached 100.0 A+. The six works hung that evening gained a Korean/English switch and a one-click .zip, bringing twelve screens to 100.0 A+. Five records and public services aligned a one-page briefing for approval (.doc) and every document in Korean and English; the old-document studio and gallery and the records AI marketplace added their own one-page briefs that night, making seven screens that produce a page to approve. korea-archive-mcp held its golden set at 177/177 with agency blocks told apart from faults, adding a console for a 43-channel health .csv and a comparison .doc.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:17%"><col style="width:28%"><col style="width:41%"><col style="width:10%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('서비스', 'Service')) + '</th><th>' + esc(L('추가한 것', 'Added')) + '</th><th>' + esc(L('실측·기준', 'Measured / basis')) + '</th><th>' + esc(L('커밋', 'Commit')) + '</th></tr>');
    LATE.forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k.n) + '<div class="url">' + esc(k.at) + ' KST</div></td><td><b>' + esc(en ? k.en : k.ko) + '</b></td><td>' + esc(en ? k.en2 : k.ko2) + '</td><td class="url">' + esc(k.c) + '</td></tr>');
    });
    g.push('</table>');

    /* 13. 2026-12-07 오전 — 회고 티켓·골든 180·키 없는 조문 답변·열두 화면 */
    g.push('<h2 class="sec">13. ' + esc(L('2026-12-07 오전 — 회고 티켓·골든 180·키 없는 조문 답변·열두 화면', 'Morning of 7 December 2026 — the ticket roll, golden 180, keyless article answers and twelve screens')) + '</h2>');
    g.push('<p class="body">' + esc(L('12월 7일 하루에 끝난 갈래입니다. 회고 페이지는 홀로그램 티켓 12장과 끌어서 찢기·한·영 전환·.json 백업까지 갖추고, korea-archive-mcp는 마지막 열린 이슈를 닫으며 골든을 180케이스로 늘렸습니다. 법령 챗봇은 외부 API 키 없이 내장 조문으로 답하고, nara-ai-project는 무관한 문서를 채우던 검색을 고쳤습니다. KoFIU 12개 화면·기록관리 데모 10개 페이지·마켓과 카드뉴스 7개 페이지가 같은 감사기로 100.0 A+를 받았습니다.',
      'The lines that closed on 7 December. The retrospective page stands on twelve holographic tickets with drag-to-tear, a Korean/English switch and .json backup; korea-archive-mcp closed its last open issue and widened its golden set to 180 cases. The law chatbot answers from built-in articles with no external API key, and nara-ai-project stopped padding its results with unrelated documents. Twelve KoFIU screens, ten records-demo pages and seven marketplace and card-news pages scored 100.0 A+ with the same auditor.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:19%"><col style="width:29%"><col style="width:36%"><col style="width:12%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('대상', 'Subject')) + '</th><th>' + esc(L('한 일', 'What was done')) + '</th><th>' + esc(L('실측·기준', 'Measured / basis')) + '</th><th>' + esc(L('커밋', 'Commit')) + '</th></tr>');
    TODAY.forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k.n) + '</td><td><b>' + esc(en ? k.en : k.ko) + '</b></td><td>' + esc(en ? k.en2 : k.ko2) + '</td><td class="url">' + esc(k.c) + '</td></tr>');
    });
    g.push('</table>');

    /* 14. 2026-12-07 낮 — 화룡진군·1,031 테스트·UTF-8 설정·15/15 재현·옵션 200 */
    g.push('<h2 class="sec">14. ' + esc(L('2026-12-07 낮 — 화룡진군 1분 54초·1,031 테스트·UTF-8 설정·15/15 재현·옵션 200', 'Midday of 7 December — a 1 min 54 s film, 1,031 tests, UTF-8 settings, 15/15 reproduced and three option feeds back')) + '</h2>');
    g.push('<p class="body">' + esc(L('11:29–12:19 KST에 다섯 갈래가 끝났습니다. KoFIU 특강 포털은 「화룡진군」 102 BPM 다운비트에 맞춘 1분 54초 개조식 영상을 #intro 세 번째 탭으로 얻었고(기존 42초·51초 영상 유지), nextsast는 치명 크래시 세 갈래를 고친 뒤 pytest 1,031개가 통과했습니다. EduZoom v3.1.1은 한글 사용자명·OneDrive 경로에서 어긋나던 설정과 캡처를 QStandardPaths와 UTF-8 원자적 저장으로 바로잡았고, 논문 v20은 재현 저장소의 ./verify.sh로 정본 15항을 15 PASS / 0 FAIL로 확인하면서 투고 부속 8종 링크와 파일 수 표기를 실제 값에 맞췄습니다. semi-dashboard는 CBOE CDN의 Referer 요구를 맞춰 죽어 있던 옵션 API 3종을 200으로 되살렸습니다.',
      'Between 11:29 and 12:19 KST five lines closed. The KoFIU lecture portal gained a 1 min 54 s briefing cut for the “Huolong Jinjun” theme at 102 BPM as the third tab of #intro, keeping the 42- and 51-second films; nextsast fixed three fatal crashes and reports 1,031 pytest cases passing. EduZoom v3.1.1 corrected settings and captures that drifted on Korean user names and OneDrive paths with QStandardPaths and atomic UTF-8 saves, and paper v20 confirmed its fifteen canonical figures through ./verify.sh at 15 passed, 0 failed while bringing the eight submission links and the stated file count in line with reality. semi-dashboard met the CBOE CDN’s Referer requirement and brought three dead option APIs back to 200.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:18%"><col style="width:27%"><col style="width:41%"><col style="width:10%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('대상', 'Subject')) + '</th><th>' + esc(L('한 일', 'What was done')) + '</th><th>' + esc(L('실측·기준', 'Measured / basis')) + '</th><th>' + esc(L('커밋', 'Commit')) + '</th></tr>');
    MIDDAY.forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k.n) + '<div class="url">' + esc(k.at) + ' KST</div></td><td><b>' + esc(en ? k.en : k.ko) + '</b></td><td>' + esc(en ? k.en2 : k.ko2) + '</td><td class="url">' + esc(k.c) + '</td></tr>');
    });
    g.push('</table>');

    /* 15. 2026-12-07 오후 — 에이전트 웹·Retention Keeper·크레딧·출품판 */
    g.push('<h2 class="sec">15. ' + esc(L('2026-12-07 오후 — 에이전트 웹·Retention Keeper·오픈소스 크레딧·출품판', 'Afternoon of 7 December — the agentic web, Retention Keeper, open-source credits and festival cuts')) + '</h2>');
    g.push('<p class="body">' + esc(L('14:55–15:47 KST에 다섯 갈래가 끝났습니다. korea-archive-mcp에 Open Agentic Web MVP 0.3 계층을 같은 배포 안에 올려 43채널·8개국을 에이전트가 묻는 사이트로 만들었고(라이브 35/35·골든 181), Jira·Confluence용 Forge 앱 Retention Keeper를 4팩 51규칙·테스트 83건으로 구축했습니다. korea-archive-mcp(MIT)로 Cloudflare Project Alexandria 크레딧을 신청해 15:39 제출 완료 화면을 받았고, OMNI TOKYO 프레스킷과 《그 빛나는 기록》 9분 53초 1080p 출품판, 「AI 불씨」 2분 52초 완성판을 렌더했습니다. 코드·문서·영상 모두 이 환경에서 실측한 값만 적었습니다.',
      'Between 14:55 and 15:47 KST five lines closed. korea-archive-mcp gained the Open Agentic Web MVP 0.3 layer inside the same deployment, making 43 channels in eight countries a site agents can ask (live 35/35, golden 181), and the Jira/Confluence Forge app Retention Keeper was built with four packs, 51 rules and 83 tests. The Cloudflare Project Alexandria credit application was filed with korea-archive-mcp (MIT) and returned its completion screen at 15:39, and the OMNI TOKYO press kit, a 9 min 53 s 1080p festival cut of The Shining Record and a 2 min 52 s final cut for AI Spark were rendered. Every figure here was measured in this environment; none is a plan.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:18%"><col style="width:27%"><col style="width:41%"><col style="width:10%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('대상', 'Subject')) + '</th><th>' + esc(L('한 일', 'What was done')) + '</th><th>' + esc(L('실측·기준', 'Measured / basis')) + '</th><th>' + esc(L('커밋', 'Commit')) + '</th></tr>');
    AFTERNOON2.forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k.n) + '<div class="url">' + esc(k.at) + ' KST</div></td><td><b>' + esc(en ? k.en : k.ko) + '</b></td><td>' + esc(en ? k.en2 : k.ko2) + '</td><td class="url">' + esc(k.c) + '</td></tr>');
    });
    g.push('</table>');

        /* 16. 2026-12-09 밤 — 판정 도구 16점과 쉰일곱 건의 자격 */
    g.push('<h2 class="sec">16. ' + esc(L('2026-12-09 밤 — 판정 도구 열여섯 점과 쉰일곱 건의 자격', 'The night of 9 December 2026 — sixteen judging tools and fifty-seven credentials')) + '</h2>');
    g.push('<p class="body">' + esc(L('12.09 21시에 전시장에 네 점을 더 걸었습니다 — Grantcheck(121)·Datafit(122)·Scopecheck(123)·Attest(124). 넷 다 여덟 신호로 대장을 판정하는 정적 페이지이고, 라이브에서 표본을 직접 눌러 손볼 곳이 많은 대장이 73.1·71.3·71.6·68.0 C, 요건을 갖춘 대장이 모두 100.0 A+임을 확인했습니다. 저장소의 단위 시험은 35·31·29·32개가 전부 통과했고 출시 하네스 H1~H7도 각 12/12입니다. 같은 날 밤에는 AI가 만든 것과 AI가 말한 것을 검사하는 두 점을 더 걸었습니다 — 결과물이 AI로 만들어졌다고 밝혔는지 보는 Genmark(125)와 답변의 문장마다 근거를 대조해 원문에 없는 수치·이름·날짜를 짚는 Groundcheck(126)로, 라이브에서 표본을 눌러 62.8 C(지적 16건)·71.0 C(지적 12건), 요건을 갖춘 표본은 둘 다 100.0 A+임을 확인했고 단위 시험은 35·34개가 전부 통과, 하네스 H1~H7은 각 12/12입니다. 그 밤에는 비밀문서의 등급 관리와 개인정보 처리 위탁의 유효성을 판정하는 두 점도 더 걸었습니다 — Classmark(127)는 등급 근거·표시·취급 인가·보관 용기·복제·예고문·재분류 검토·반납·파기 여덟 신호로, 라이브 표본이 66.7 C(지적 13건), 지킨 대장이 100.0 A+이고 단위 시험 25개가 통과했습니다. Entrustcheck(128)는 계약 근거·범위·재위탁·교육·보호조치·감독·공개·파기 여덟 신호로, 라이브 표본이 73.4 C(지적 13건), 지킨 대장이 100.0 A+이고 단위 시험 22개가 통과했으며 두 점 모두 하네스 H1~H7이 12/12입니다. 그 밤에는 민원 처리기한과 업무 기록화 대상을 판정하는 두 점도 더 걸었습니다 — ReplyBy(129)는 민원마다 유형별 기한을 다시 세워 연장·보완·통지·준수를 여덟 신호로 보고, 라이브 표본이 70.7 C(지적 9건), 지킨 대장이 100.0 A+이며 단위 시험 30개가 통과했습니다. Recordable(130)은 업무마다 기록물인지 갈라 미등록 업무를 행 번호로 짚고, 라이브 표본이 70.3 C(지적 10건), 갖춘 목록이 100.0 A+이며 단위 시험 26개가 통과했고 두 점 모두 하네스 H1~H7이 12/12입니다. 그 밤에는 구술채록과 기록관리 자체평가를 판정하는 두 점도 더 걸었습니다 — Oralline(131)은 구술마다 구술자·채록 정보, 동의·권리, 원본·기술, 전사, 화자·시간, 사실 확인, 이용 조건, 보존·연계 여덟 신호를 견주어 동의서 없는 녹음과 끝나지 않은 전사를 짚고, 라이브 표본이 73.6 C(지적 18건, 가장 낮은 행 44.0), 갖춘 대장이 100.0 A+이며 단위 시험 24개가 통과했습니다. Evalbook(132)은 자체평가표의 지표마다 구조·실적값·근거자료·자체점수·목표·감점·검토·공개 여덟 신호를 견주어 근거 없는 지표와 배점을 넘는 점수를 짚고, 라이브 표본이 72.0 C(지적 19건, 가장 낮은 행 59.0), 갖춘 평가표가 100.0 A+이며 단위 시험 23개가 통과했고 두 점 모두 하네스 H1~H7이 12/12입니다. 그 밤에는 계정 회수·감사 지적·생산현황·AI 재현성을 판정하는 네 점을 더 걸었습니다 — 퇴직·전출자의 계정과 권한이 회수됐는지 여덟 신호로 보는 Revoke(133)는 라이브 표본이 69.6 C(지적 11건, 가장 낮은 행 17.0, 90점 미만 4), 갖춘 대장이 100.0 A+이고 단위 시험 34개가 통과했습니다. 감사 지적이 기한 안에 증빙과 함께 고쳐졌는지 보는 Followup(134)은 라이브 표본이 71.5 C(지적 11건, 가장 낮은 행 60.0, 90점 미만 9, 기한 경과 3), 갖춘 대장이 100.0 A+이고 단위 시험 32개가 통과했습니다. 기록물 생산현황 대장이 5월 31일 통보에 쓸 수 있는지 보는 Tally(135)는 라이브 표본이 80.7 B(지적 14건, 15철 269건, 처리과 7곳), 그대로 통보할 대장이 100.0 A+이고 단위 시험 29개가 통과했습니다. AI 실행 기록이 1년 뒤에도 다시 만들어지는지 보는 Replay(136)는 라이브 표본이 67.9 C(지적 17건, 12실행·모델 7가지, 재실행 일치 4, 표시 누락 3), 다시 돌려도 같은 기록이 100.0 A+이고 단위 시험 26개가 통과했으며, 네 점 모두 라이브 실조작 23·23·24·25항목을 전부 통과했습니다. 같은 날 받은 AI 자격·수료는 밤에 쉰일곱 건으로 늘었습니다 — OpenAI Academy 1 · Claude Academy 1 · Google Skills 8 · AWS Skill Builder 10(수료증 9장) · Kaggle Learn 3 · Hugging Face 4(Agents Course Unit 1 · Agents Course Certificate of Excellence 75.0% · MCP Course Unit 1 · MCP Course Unit 3 100%) · Microsoft Learn 배지 30(트로피 17 · 41,150 XP · 수준 7). 공개 검증 주소가 있는 곳은 OpenAI·Anthropic·Google·Kaggle 네 곳입니다.', 'At 21:00 on 9 December four works joined the gallery — Grantcheck (121), Datafit (122), Scopecheck (123) and Attest (124). All four are static pages that judge a ledger on eight signals; operated live, their flawed samples score 73.1, 71.3, 71.6 and 68.0 (C) and every complete sample 100.0 A+. Their unit tests — 35, 31, 29 and 32 — all pass, and the release harness H1–H7 passes 12/12 in each. That night two more went up, checking what AI makes and what AI says: Genmark (125), whether a work discloses that AI made it, and Groundcheck (126), which sets each answer sentence against its source and marks the numbers, names and dates the source never held; operated live they score 62.8 C (16 findings) and 71.0 C (12 findings) on their flawed samples and 100.0 A+ on complete ones, with 35 and 34 unit tests passing and the harness at 12/12 each. Two more went up that night, judging how a secret document is graded and whether a processing entrustment holds: Classmark (127) weighs grade basis, marking, clearance, container, copying, review date, reclassification and disposal — its live sample scores 66.7 C (13 findings) against 100.0 A+ for a kept ledger, with 25 unit tests passing — and Entrustcheck (128) weighs contract, scope, re-entrustment, training, safeguards, supervision, public listing and destruction, with a live sample of 73.4 C (13 findings) against 100.0 A+, 22 unit tests passing and the harness at 12/12 for both. Two more went up that night, judging a petition’s statutory clock and whether a task must become a record: ReplyBy (129) reckons each petition’s period by type and weighs extension, correction, notice and compliance — its live sample scores 70.7 C (9 findings) against 100.0 A+, with 30 unit tests passing — and Recordable (130) decides which tasks must become records and marks the unregistered ones, scoring 70.3 C (10 findings) against 100.0 A+, with 26 unit tests passing and the harness at 12/12 for both. Two more went up that night, judging an oral history and a records self-evaluation: Oralline (131) weighs each interview’s data, consent and rights, master and backup, transcript, speaker and timecodes, verification, reuse terms and retention — its live sample scores 73.6 C (18 findings, lowest row 44.0) against 100.0 A+, with 24 unit tests passing — and Evalbook (132) weighs each indicator’s structure, results, evidence, self-score, target, deductions, review and disclosure, scoring 72.0 C (19 findings, lowest row 59.0) against 100.0 A+, with 23 unit tests passing and the harness at 12/12 for both. That night four more went up, judging an account revocation, an audit follow-up, a production tally and an AI replay: Revoke (133) asks whether a leaver’s accounts and rights were withdrawn — its live sample scores 69.6 C (11 findings, lowest row 17.0, four under 90) against 100.0 A+, with 34 unit tests passing — Followup (134) asks whether an audit finding was fixed with evidence inside its deadline, scoring 71.5 C (11 findings, lowest row 60.0, nine under 90, three past deadline) against 100.0 A+, with 32 unit tests passing — Tally (135) asks whether a year’s production ledger can go out on 31 May, scoring 80.7 B (14 findings, 15 files, 269 items, seven divisions) against 100.0 A+, with 29 unit tests passing — and Replay (136) asks whether an AI run can be made again a year later, scoring 67.9 C (17 findings, 12 runs, seven models, four matching re-runs, three missing disclosures) against 100.0 A+, with 26 unit tests passing; all four pass their live checks, 23, 23, 24 and 25 items. AI credentials rose to fifty-seven that night: OpenAI Academy 1, Claude Academy 1, Google Skills 8, AWS Skill Builder 10 (nine certificates), Kaggle Learn 3, Hugging Face 4 (Agents Course Unit 1, the Agents Course Certificate of Excellence at 75.0%, MCP Course Unit 1 and MCP Course Unit 3 at 100%) and Microsoft Learn 30 badges (17 trophies, 41,150 XP, level 7). Four publish a public verification address: OpenAI, Anthropic, Google and Kaggle.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Grantcheck', L('보조금이 정산될 수 있는가', 'Can the grant be settled?'), L('교부 결정·용도와 변경·증빙·집행기한·자부담·이자·정산 2개월·기본 정보 여덟 신호 · 단위 시험 35 · 하네스 12/12', 'The award, purpose and change, evidence, deadline, own share, interest, the two-month settlement and identity — 35 unit tests, harness 12/12')],
      ['Datafit', L('데이터셋이 공개 요건을 갖췄는가', 'Is the dataset fit to publish?'), L('형식·인코딩·결측·키 고유·메타데이터·갱신·이용허락·개인정보 여덟 신호 · 단위 시험 31 · 하네스 12/12', 'Format, encoding, completeness, key uniqueness, metadata, freshness, licence and personal data — 31 unit tests, harness 12/12')],
      ['Scopecheck', L('에이전트 도구 권한이 어디까지 닿는가', 'How far do the agent’s tool rights reach?'), L('최소 권한·파괴적 동작·외부 전송·비밀 접근·승인 관문·범위·기록·선언 여덟 신호 · 단위 시험 29 · 하네스 12/12', 'Least privilege, destructive action, egress, secrets, human approval, scope, logging and declared behaviour — 29 unit tests, harness 12/12')],
      ['Attest', L('전자기록이 지금도 진본인가', 'Is the record still authentic?'), L('전자서명·검증·해시·시점확인·변환·매체·통제·재검증 여덟 신호 · 단위 시험 32 · 하네스 12/12', 'Signature, verification, hash, timestamp, conversion, storage, control and re-verification — 32 unit tests, harness 12/12')],
      ['Genmark', L('결과물이 AI로 만들어졌다고 밝혔는가', 'Does the work disclose AI made it?'), L('사전 고지·결과물 표시·표시 문구·인식 방식·기계 판독·실사 구분·대상과 예외·검수 기록 여덟 신호 · 단위 시험 35 · 하네스 12/12', 'Prior notice, marking, wording, recognition, machine readability, realistic media, scope and exemptions, review — 35 unit tests, harness 12/12')],
      ['Groundcheck', L('답변이 무엇을 근거로 했는가', 'What is the answer grounded in?'), L('인용 표시·근거 원문·어휘 지지·수치와 날짜·고유명사·핵심어·근거 최신성·추적 정보 여덟 신호 · 단위 시험 34 · 하네스 12/12', 'Citation, source text, lexical support, numbers and dates, proper nouns, key terms, freshness and traceability — 34 unit tests, harness 12/12')],
      ['Classmark', L('문서가 지금도 비밀인가', 'Is the document still secret?'), L('등급 근거·표시·취급 인가·보관 용기·복제·예고문·재분류 검토·반납과 파기 여덟 신호 · 단위 시험 25 · 하네스 12/12', 'Grade basis, marking, clearance, container, copying, review date, reclassification, return and disposal — 25 unit tests, harness 12/12')],
      ['Entrustcheck', L('이 위탁이 지금 유효한가', 'Is the entrustment still valid?'), L('계약 근거·범위·재위탁·수탁자 교육·보호조치·관리 감독·목록 공개·종료와 파기 여덟 신호 · 단위 시험 22 · 하네스 12/12', 'Contract, scope, re-entrustment, training, safeguards, supervision, public listing, closure and destruction — 22 unit tests, harness 12/12')],
      ['Replyby', L('민원이 기한 안에 답해졌는가', 'Was the petition answered in time?'), L('기한 산정·연장 요건·연장 동의와 통지·보완·기한 준수·결과 통지·진행 통지·접수와 배정 여덟 신호 · 단위 시험 30 · 하네스 12/12', 'Period, extension grounds, extension consent and notice, correction, compliance, outcome notice, progress notice, intake and assignment — 30 unit tests, harness 12/12')],
      ['Recordable', L('이 업무가 기록으로 남아야 하는가', 'Should this task become a record?'), L('업무 기록·의사결정 흔적·권리와 처분·예산과 계약·감사와 분쟁·이력과 재현·등록·보존과 보관 여덟 신호 · 단위 시험 26 · 하네스 12/12', 'Task data, decision trail, rights and dispositions, budget and contracts, audit risk, history, registration, retention — 26 unit tests, harness 12/12')],
      ['Oralline', L('이 구술이 기록으로 남을 수 있는가', 'Can this oral history be kept?'), L('구술자와 채록 정보·동의와 권리·원본과 기술·전사·화자와 시간·사실 확인·이용 조건·보존과 연계 여덟 신호 · 단위 시험 24 · 하네스 12/12', 'Interviewer data, consent and rights, master and backup, transcript, speaker and timecodes, verification, reuse terms, retention — 24 unit tests, harness 12/12')],
      ['Evalbook', L('이 자체평가에 근거가 있는가', 'Does this self-evaluation hold evidence?'), L('지표 구조·실적값·근거자료·자체점수·목표와 전년·감점과 가점·검토와 확인·공개와 환류 여덟 신호 · 단위 시험 23 · 하네스 12/12', 'Indicator structure, results, evidence, self-score, target and last year, deductions, review, disclosure — 23 unit tests, harness 12/12')],
      ['Revoke', L('떠난 사람의 계정이 회수됐는가', 'Were the leaver’s accounts withdrawn?'), L('계정 식별·회수 시한·계정 상태·권한 등급·공용 계정·2단계 인증·자료 이관·정기 검토 여덟 신호 · 단위 시험 34 · 라이브 23/23', 'Identity, revocation deadline, account state, privilege, shared accounts, two-factor, data handover, periodic review — 34 unit tests, live 23/23')],
      ['Followup', L('지적이 실제로 고쳐졌는가', 'Was the finding actually fixed?'), L('지적 식별·처분 구분·기한 준수·담당 지정·조치 내용·증빙·재발·보고와 공개 여덟 신호 · 단위 시험 32 · 라이브 23/23', 'Finding identity, disposition, deadline, owner, corrective action, evidence, recurrence, reporting — 32 unit tests, live 23/23')],
      ['Tally', L('생산현황 대장을 통보할 수 있는가', 'Can the production ledger be reported?'), L('식별과 담당·생산연도·유형과 매체·등록 시한·건수와 중복·보존기간·비밀과 공개·정리와 철 여덟 신호 · 단위 시험 29 · 라이브 24/24', 'Identity and owner, year, type and medium, registration deadline, counts, retention, secrecy, arrangement — 29 unit tests, live 24/24')],
      ['Replay', L('AI 결과를 다시 만들 수 있는가', 'Can the AI result be reproduced?'), L('실행 식별·모델 고정·프롬프트·파라미터·입력 고정·출력 고정·재실행 검증·검토와 표시 여덟 신호 · 단위 시험 26 · 라이브 25/25', 'Run identity, model pinned, prompt, parameters, input and output pinned, re-run verification, review and disclosure — 26 unit tests, live 25/25')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('대회·오픈소스도 같은 날 마무리됐습니다. Codegeist 2026(Atlassian)의 Provenance for Jira는 v2.1.0을 Jira에 실제로 설치해 검증하고 3분 07초 데모로 Devpost에 최종 제출했으며, Open Agentic Web은 cognizant-ai-labs/agentic-web의 PR #174가 2026-12-09 02:28 UTC에 main으로 머지됐습니다. LinkedIn 프로필(linkedin.com/in/changgi-song-b2914466)도 영문 경력·자격으로 갱신했고, 이 요약서와 함께 사이트의 이력서(A4 1쪽)와 경력기술서(A4 4쪽, KO/EN PDF·.doc)를 164점·쉰일곱 건 기준으로 다시 만들었습니다.', 'The competition and open-source lines closed the same day. Provenance for Jira (Codegeist 2026, Atlassian) was installed on a real Jira instance at v2.1.0, shown in a 3 min 07 s demo and submitted to Devpost, and PR #174 of cognizant-ai-labs/agentic-web was merged to main on 9 December 2026 at 02:28 UTC. The LinkedIn profile (linkedin.com/in/changgi-song-b2914466) now carries the English career and credentials, and the one-page résumé and four-page career record (KO/EN, PDF and .doc) were rebuilt to the 164-work, fifty-seven-credential figures.')) + '</p>');

    /* 17. 2026-12-10 — 전시장 142점, 처분·기증·가림·연혁·AI 이용·가명처리 판정 여섯 점 */
    g.push('<h2 class="sec">17. ' + esc(L('2026-12-10 — 전시장 백마흔두 점, 처분·기증·가림·연혁·AI 이용·가명처리 판정 여섯 점', '10 December 2026 — 142 works, and six registers now judged')) + '</h2>');
    g.push('<p class="body">' + esc(L('12.10 새벽에 전시장에 여섯 점을 더 걸어 백마흔두 점이 됐습니다. 여섯 다 대장 한 장을 붙여넣으면 여덟 신호(연혁은 여섯 축)로 판정하는 정적 페이지이고, 요건을 갖춘 표본은 모두 100.0 A+, 요건이 빠진 표본은 53.8~85.0으로 갈립니다. 카드 썸네일은 라이브 화면을 그대로 찍었고, 여섯 주소 모두 HTTP 200을 확인했습니다.', 'Six works joined the wall before dawn on 10 December, making one hundred and forty-two. Each is a static page that weighs a pasted register on eight signals (six axes for the history), with the complete sample at 100.0 A+ and the incomplete ones falling between 53.8 and 85.0. Every thumbnail is the live screen itself, and all six addresses answered HTTP 200.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Hearing', L('이 처분이 말할 기회를 줬는가', 'Did the decision give them a hearing?'), L('처분 식별·사전통지·의견청취·이유 제시·처분 방식·불복 안내·처분기준·집행과 기록 여덟 신호 · 단위 시험 31 · 표본 70.6 C(지적 16) · 100.0 A+', 'Identity, prior notice, consultation, reasons, manner, remedy notice, published standards, execution and record — 31 unit tests, sample 70.6 C (16 findings) against 100.0 A+')],
      ['Deed', L('이 기증이 소유권을 넘겨받았는가', 'Did the title come across?'), L('수집 식별·권리 이전·저작권과 이용·접근 제한·목록과 기술·보존과 상태·재이전과 해지·사후 관리 여덟 신호 · 단위 시험 29 · 표본 72.3 C(지적 18) · 100.0 A+', 'Identity, transfer of title, copyright and use, access restrictions, listing, condition, re-transfer, donor care — 29 unit tests, sample 72.3 C (18 findings) against 100.0 A+')],
      ['Veil', L('공개 전에 무엇을 가려야 하는가', 'What must be masked before release?'), L('개인정보 열네 유형 탐지·가림·변경 대장 · 단위 시험 28 · 표본 73.4 C(지적 7) · 최대 가림 100.0 A+ · 최소 63.1 D', 'Fourteen kinds of personal data found and masked, with a change ledger — 28 unit tests, sample 73.4 C (7 findings), maximum masking 100.0 A+, minimum 63.1 D')],
      ['Chronicle', L('이 연혁에 끊긴 해가 없는가', 'Is any year missing?'), L('연혁 읽기·시간 순서·설치와 폐지·명칭 계보·근거 문구·시기 공백 여섯 축 100점 · 단위 시험 23 · 표본 85.0 B(지적 6) · 정리된 표본 100.0 A+', 'Reading, order, establishment and abolition, name lineage, grounds, gaps — six axes out of 100 · 23 unit tests, sample 85.0 B (6 findings) against 100.0 A+')],
      ['AIGate', L('이 AI에 우리 자료를 넣어도 되는가', 'May our data go into this AI?'), L('식별과 목적·입력 등급·약관과 보관·국외 이전·계정과 권한·승인과 재검토·교육과 서약·검수와 기록 여덟 신호 · 단위 시험 36 · 표본 65.2 C(지적 13) · 100.0 A+', 'Identity, input grade, terms, cross-border transfer, account, approval, training, review — 36 unit tests, sample 65.2 C (13 findings) against 100.0 A+')],
      ['Pseudonym', L('이 가명정보가 사람으로 돌아가는가', 'Can the pseudonym walk back?'), L('목적과 근거·처리 기록·결합 경로·반출 승인·재식별 정보 배제·안전조치·재식별 방지·파기와 기간 여덟 신호 · 단위 시험 35 · 표본 53.8 D(지적 15) · 100.0 A+', 'Purpose, processing record, combination, export approval, identifying data removed, safeguards, re-identification, destruction — 35 unit tests, sample 53.8 D (15 findings) against 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('같은 날 아마존 KDP 영문 두 권(『The Zero-Leak AI Playbook』 · 『The Secret Diaries of Old Joseon』)이 12.09 23:12 KST에 Kindle에서 정식 공개(Live)되어, 저서 특별전과 책 소개의 상태를 “심사 중”에서 “출간 완료”로 바꾸고 Kindle 스토어 링크를 걸었습니다. ISBN은 여전히 발급 전이며 부크크 국문 6건은 심사 중입니다.', 'The same day the two English Amazon KDP titles (“The Zero-Leak AI Playbook” and “The Secret Diaries of Old Joseon”) went live on Kindle at 23:12 KST on 9 December, so the book exhibition and the book page now read “live” instead of “in review”, with Kindle store links. No ISBN has been issued yet, and the six Korean Bookkku submissions remain under review.')) + '</p>');

    /* 18. 2026-12-10 오후 — 전시장 148점, 수수료·모델 카드·전시 조도·교육과정·계약·색인 전거 판정 여섯 점 */
    g.push('<h2 class="sec">18. ' + esc(L('2026-12-10 오후 — 전시장 백마흔여덟 점, 수수료·모델 카드·전시 조도·교육과정·계약·색인 전거 판정 여섯 점', 'The afternoon of 10 December 2026 — 148 works, and six registers more')) + '</h2>');
    g.push('<p class="body">' + esc(L('12.10 낮에 여섯 점을 더 걸어 전시장이 백마흔여덟 점이 됐습니다. 여섯 다 청구서·모델 목록·전시 대장·교육과정 대장·계약 이행 대장·색인 대장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건을 갖춘 표본은 모두 100.0 A+, 요건이 빠진 표본은 61.1~78.6으로 갈립니다. 카드 썸네일은 라이브 화면을 그대로 찍었고, 여섯 주소 모두 HTTP 200을 확인했습니다.', 'Six works joined the wall in the afternoon of 10 December, taking the gallery to one hundred and forty-eight. Each is a static page that weighs a pasted invoice, model list, display register, course register, contract register or index on eight signals and leaves a fix order: every complete sample scores 100.0 A+, and the incomplete ones fall between 61.1 and 78.6. Each thumbnail is the live screen itself, and all six addresses answered HTTP 200.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Feeview', L('이 청구서의 수수료가 맞는가', 'Is this invoice’s fee right?'), L('대상·방법·수량·규격·열람 시간·변환·감면·매체·100원 절사·기재 일치 여덟 항목 · 단위 시험 30 · 표본 78.6 B(지적 10) · 100.0 A+', 'Subject, quantity, reading time, conversion, reduction, medium, 100-won rounding, match with the invoice — 30 unit tests, sample 78.6 B (10 findings) against 100.0 A+')],
      ['Modelcard', L('이 모델을 문서만 보고 도입해도 되는가', 'Can the model be adopted on its card alone?'), L('용도·금지 용도·학습데이터·권리·평가·성능·한계·실패·편향·버전·모니터링·문서 여덟 신호 · 단위 시험 21 · 표본 67.6 C(지적 20) · 100.0 A+', 'Purpose, training data and rights, evaluation, limits, bias, version, monitoring, accountability — 21 unit tests, sample 67.6 C (20 findings) against 100.0 A+')],
      ['Luxline', L('이 전시품이 석 달을 버티는가', 'Will the exhibit last three months?'), L('식별·재질·조도·적산조도·온습도·공기질·차단·측정 여덟 신호 · 단위 시험 44 · 표본 61.1 C(지적 20) · 100.0 A+', 'Identity, material, illuminance, cumulative exposure, climate, air, UV and case, measurement — 44 unit tests, sample 61.1 C (20 findings) against 100.0 A+')],
      ['Coursecheck', L('이 연수에서 배운 사람이 남는가', 'Does anyone leave the course able?'), L('학습목표·시간·실습·활동·평가·수료기준·교재·강사·환류 여덟 신호 · 단위 시험 44 · 표본 61.2 C(지적 25) · 100.0 A+', 'Objectives, hours and practice, activities, assessment, completion, materials, instructor, feedback — 44 unit tests, sample 61.2 C (25 findings) against 100.0 A+')],
      ['Contractcheck', L('이 계약에서 검사 없이 돈이 나갔는가', 'Did money leave without inspection?'), L('근거·상대방·기간·변경·검사·지급·지체·하자 여덟 신호 · 단위 시험 32 · 표본 70.1 C(지적 30) · 100.0 A+', 'Ground, counterparty, period, change, inspection, payment, delay, defects — 32 unit tests, sample 70.1 C (30 findings) against 100.0 A+')],
      ['Authoritycheck', L('한 사람이 두 이름으로 검색되는가', 'Is one person found under two names?'), L('통제어휘·이형·동명이인·기관 변천·참조·표기·색인 범위·갱신 여덟 신호 · 단위 시험 32 · 표본 68.1 C(지적 16) · 100.0 A+', 'Controlled vocabulary, variants, namesakes, body succession, references, spelling, scope, currency — 32 unit tests, sample 68.1 C (16 findings) against 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 「공공기관의 정보공개에 관한 법률 시행규칙」 제7조·별표(2025. 9. 19.), 「인공지능 발전과 신뢰 기반 조성 등에 관한 기본법」 제31~34조와 시행령 제27조, 「공공기록물 관리에 관한 법률 시행령」 제60조·[별표 6]과 CIE 157:2004, 같은 법 제30조의 기록관리 교육, 계약 실무 관행(지체상금률 공사 0.1·물품·용역 0.05, 청구 뒤 14일, 하자담보 1년), 전거 통제 관행(3년 갱신, see-also)입니다. 여섯 다 붙여넣은 표가 브라우저를 떠나지 않고, 감사나 징계의 근거가 아니라고 화면에 적습니다.', 'The basis is what each tool states on its screen: Article 7 and the schedule of the Official Information Disclosure Enforcement Rule (in force 19 September 2025); Articles 31 to 34 of Korea’s AI Framework Act and Article 27 of its Enforcement Decree; Article 60 and Schedule 6 of the Public Records Management Enforcement Decree with CIE 157:2004; Article 30 of the same Act for records training; contract practice (delay rates of 0.1 for construction and 0.05 for goods and services, payment within 14 days of the claim, a one-year defect period); and authority-control practice (a three-year review, see-also links). None of the six lets a pasted register leave the browser, and each states on screen that it is not a ground for an audit or a disciplinary finding.')) + '</p>');


    /* 19. 2026-12-10 오전 — 전시장 154점, 연간 계획·대화·데이터세트·단위과제·용역·보존정지 판정 여섯 점 */
    g.push('<h2 class="sec">19. ' + esc(L('2026-12-10 오전 — 전시장 백마흔네 점, 연간 계획·업무 대화·데이터세트·단위과제·용역 산출물·보존정지 판정 여섯 점', 'The morning of 10 December 2026 — 154 works, and six more registers')) + '</h2>');
    g.push('<p class="body">' + esc(L('12.10 오전에 여섯 점을 더 걸어 전시장이 백마흔네 점이 됐습니다. 여섯 다 계획서·대화 대장·데이터세트 대장·단위과제 기준표·용역 인수 대장·보존정지 대장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건을 갖춘 표본은 모두 100.0 A+, 요건이 빠진 표본은 45.0~78.1로 갈립니다. 카드 썸네일은 1920×1208 라이브 화면을 그대로 찍었고, 전시장 154개 주소 모두 HTTP 200을 확인했습니다.', 'Six works joined the wall in the morning of 10 December, taking the gallery to one hundred and fifty-four. Each is a static page that weighs a pasted plan, chat register, dataset register, unit-task schedule, handover register or legal-hold register on eight signals and leaves a fix order: every complete sample scores 100.0 A+, and the incomplete ones fall between 45.0 and 78.1. Each thumbnail is the live 1920×1208 screen itself, and all 154 gallery addresses answered HTTP 200.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Yearplan', L('올해 기록관리, 빠진 업무는 없는가', 'Is a duty missing from this year’s plan?'), L('포괄·시기·근거·담당·산출물·예산·점검·위험 여덟 신호, 표준 업무 24(법정 18) 대조 · 단위 시험 47 · 표본 52.8 D(지적 12) · 100.0 A+', 'Coverage, timing, ground, owner, output, budget, checking, risk against twenty-four standard duties — 47 unit tests, sample 52.8 D (12 findings) against 100.0 A+')],
      ['Chatkeep', L('그 결정, 대화방에만 남아 있는가', 'Is that decision only in the chat room?'), L('식별·업무성·수집·기간·메타데이터·무결성·개인정보·보존·등록·접근 여덟 신호 · 단위 시험 41 · 표본 45.0 D(지적 16) · 100.0 A+', 'Identity, collection, metadata, integrity, personal data, retention, registration, access — 41 unit tests, sample 45.0 D (16 findings) against 100.0 A+')],
      ['Datasetcheck', L('그 데이터세트, 기록으로 남길 것을 골랐는가', 'Has this dataset chosen what to keep?'), L('등록·식별·메타데이터·정의·선별·보존·갱신·연계·보호·점검 여덟 신호, 18개월 갱신 기준 · 단위 시험 45 · 표본 56.9 D(지적 24) · 100.0 A+', 'Registration, metadata, definition, retention, disposition, updates, links, protection — 45 unit tests, sample 56.9 D (24 findings) against 100.0 A+')],
      ['Brmcheck', L('이 단위과제, 보존기간을 걸 수 있는가', 'Can this unit task carry a retention period?'), L('구조·보존기간·정의·명명·유사 중복·근거·처분·검토 여덟 신호, 이름 70% 겹침·2년 검토 · 단위 시험 46 · 표본 59.4 D(지적 13) · 100.0 A+', 'Structure, retention, definition, naming, near-duplicates, ground, disposition, review — 46 unit tests, sample 59.4 D (13 findings) against 100.0 A+')],
      ['Vendorpack', L('그 용역, 끝났다고 말할 수 있는가', 'Can you call this contract finished?'), L('목록·과업 연계·검수·원천·소스·권리·보호·등록·매체·재현 여덟 신호 · 단위 시험 55 · 표본 66.5 C(지적 21) · 100.0 A+', 'List, contract link, inspection, source data and code, rights, protection, registration, medium — 55 unit tests, sample 66.5 C (21 findings) against 100.0 A+')],
      ['Holdcheck', L('그 기록, 지금 지워도 되는가', 'May this record be destroyed today?'), L('계기·근거·범위·시점·통지·확인·차단·해제·점검 여덟 신호, 3일 통지·6개월 점검 · 단위 시험 52 · 표본 78.1 B(지적 21) · 100.0 A+', 'Cause, scope, timing, notice, acknowledgement, blocking, release, review — 52 unit tests, sample 78.1 B (21 findings) against 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 「공공기록물 관리에 관한 법률」 제3조제2호·제16조·제19조①⑦·제27조와 시행령 제16조·제20조·제21조, 국가기록원 「행정정보 데이터세트 기록관리 기준」, 「지방자치단체를 당사자로 하는 계약에 관한 법률」의 검사·검수·지체상금·권리 귀속, 개인정보 처리 위탁의 파기·반납 확인입니다. 여섯 다 붙여넣은 표가 브라우저를 떠나지 않고, 감사나 인사 평가의 근거가 아니라고 화면에 적습니다.', 'The basis is what each tool states on its screen: Articles 3(2), 16, 19(1) and (7) and 27 of the Public Records Act with Enforcement Decree Articles 16, 20 and 21; the National Archives’ standard for administrative datasets; the inspection, late-penalty and rights clauses of the local government contract act; and the duty to confirm destruction and return of entrusted personal data. All six keep the pasted register in the browser and state on screen that they are not a ground for an audit or a personnel review.')) + '</p>');


    /* 20. 2026-12-10 오전 이어서 — 전시장 158점, 전문요원 배치·디지털 저장소·마이크로필름·서고 방제 판정 네 점 */
    g.push('<h2 class="sec">20. ' + esc(L('2026-12-10 오전 이어서 — 전시장 백쉰여덟 점, 전문요원 배치·디지털 저장소·마이크로필름·서고 방제 판정 네 점', 'Later the same morning — 158 works, and four registers of staffing, storage, film and treatment')) + '</h2>');
    g.push('<p class="body">' + esc(L('같은 날 오전에 네 점을 더 걸어 전시장이 백쉰여덟 점이 됐습니다. 넷 다 배치 대장·저장소 자가진단 대장·마이크로필름 검수 대장·서고 방제 일지를 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건을 갖춘 표본은 모두 100.0 A+, 요건이 빠진 표본은 52.6~68.9로 갈립니다. 카드 썸네일은 1920×1208 라이브 화면을 그대로 찍었고, 단위 시험 38·31·55·57건은 각 저장소에서 실제로 돌려 통과를 확인했으며, 전시장 158개 주소 모두 HTTP 200을 확인했습니다.', 'Four works joined the wall later the same morning, taking the gallery to one hundred and fifty-eight. Each is a static page that weighs a pasted staffing register, repository self-assessment, microfilm inspection ledger or stack treatment log on eight signals and leaves a fix order: every complete sample scores 100.0 A+, and the incomplete ones fall between 52.6 and 68.9. Each thumbnail is the live 1920×1208 screen itself, the unit suites of 38, 31, 55 and 57 were run here and passed, and all 158 gallery addresses answered HTTP 200.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Staffcheck', L('그 기록관, 사람이 있는가', 'Is anyone staffing that records office?'), L('기관·기록관 식별 10·배치·자격 16·정원·공석 14·업무분장 14·겸직·순환 12·대행·위임 10·교육·역량 12·등록·보고 12, 공공기록물법 제41조 · 단위 시험 38 · 표본 53.4 D(10행·18열·지적 18) · 100.0 A+', 'Institution 10, posting 16, establishment 14, duties 14, continuity 12, deputising 10, training 12, register 12, Article 41 of the Public Records Act — 38 unit tests, sample 53.4 D (10 rows, 18 findings) against 100.0 A+')],
      ['TDRcheck', L('그 저장소, 30년 뒤에도 열리는가', 'Will that repository still open in thirty years?'), L('OAIS(ISO 14721)·ISO 16363을 수집·SIP 14·보존·AIP 16·접근·DIP 12·공동체 10·무결성 14·계획 12·거버넌스 12·감사 10과 점검 항목 23개로 · 단위 시험 31 · 표본 52.6 D(8행·13열·지적 23) · 100.0 A+', 'OAIS (ISO 14721) and ISO 16363 in eight signals and 23 check items — 31 unit tests, sample 52.6 D (8 rows, 23 findings) against 100.0 A+')],
      ['Microcheck', L('이 필름, 다시 찍어야 하는가', 'Must this film be shot again?'), L('대장·식별 14·세대·감축 12·해상도 16·농도 14·프레임 10·접합 10·판독·누락 12·보관·검사 12, 세대별 90·80·71 lp/mm · 단위 시험 55 · 표본 68.9 C(12행·19열·지적 20) · 100.0 A+', 'Register 14, generation 12, resolution 16, density 14, frames 10, splices 10, legibility 12, storage 12; 90, 80 and 71 lp/mm by generation — 55 unit tests, sample 68.9 C (12 rows, 20 findings) against 100.0 A+')],
      ['Fumeline', L('이 방제, 안전하게 끝났는가', 'Did that treatment end safely?'), L('대상·식별 12·방법·약제 14·농도·시간 16·밀폐·환경 12·안전·통제 14·환기·재입고 12·잔류·확인 10·기록·주기 10, 포스핀·CO₂·질소·냉동 기준값 · 단위 시험 57 · 표본 67.6 C(12행·18열·지적 19) · 100.0 A+', 'Target 12, method 14, dose 16, seal 12, safety 14, ventilation 12, residue 10, record 10 with phosphine, CO₂, nitrogen and freezing thresholds — 57 unit tests, sample 67.6 C (12 rows, 19 findings) against 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 「공공기록물 관리에 관한 법률」 제41조(전문요원 배치)와 제3조제2호·보존 시설·환경 의무, OAIS 참조모형(ISO 14721)과 ISO 16363, 국가기록원의 마이크로필름 제작·검수 지침과 「기록물 보존·복원 지침」입니다. 넷 다 붙여넣은 대장이 브라우저를 떠나지 않고, 감사나 인사 평가의 근거가 아니라고 화면에 적습니다.', 'The basis is what each tool states on its screen: Article 41 of the Public Records Act on professional posts, Article 3(2) and the duties on preservation facilities and environment, the OAIS reference model (ISO 14721) and ISO 16363, and the National Archives’ microfilm and preservation guidance. All four keep the pasted register in the browser and state on screen that they are not a ground for an audit or a personnel review.')) + '</p>');


    /* 21. 2026-12-10 오전 다시 이어서 — 전시장 164점, 이용 요청 로그·규제영향분석서·행정박물·소방설비·사전정보공표·재난대비 계획 판정 여섯 점 */
    g.push('<h2 class="sec">21. ' + esc(L('2026-12-10 오전 다시 이어서 — 전시장 백예순네 점, 이용 요청 로그·규제영향분석서·행정박물·소방설비·사전정보공표·재난대비 계획 판정 여섯 점', 'Later again the same morning — 164 works, and six registers of requests, rules, objects, fire, disclosure and response')) + '</h2>');
    g.push('<p class="body">' + esc(L('같은 날 오전에 여섯 점을 더 걸어 전시장이 백예순네 점이 됐습니다. 여섯 다 이용 요청 로그·규제 대장·행정박물 등록 대장·소방설비 점검 대장·사전정보공표 대장·재난대비 계획을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건을 갖춘 표본은 모두 100.0 A+, 요건이 빠진 표본은 60.2~80.5로 갈립니다. 카드 썸네일은 1920×1208 라이브 화면을 그대로 찍었고, 단위 시험 34·32·58·64·58·62건은 각 저장소에서 실제로 돌려 통과를 확인했으며, 전시장 164개 주소 모두 HTTP 200을 확인했습니다.', 'Six works joined the wall later the same morning, taking the gallery to one hundred and sixty-four. Each is a static page that weighs a pasted request log, rule register, object register, fire-inspection register, prior-disclosure register or disaster-response plan on eight signals and leaves a fix order: every complete sample scores 100.0 A+, and the incomplete ones fall between 60.2 and 80.5. Each thumbnail is the live 1920×1208 screen itself, the unit suites of 34, 32, 58, 64, 58 and 62 were run here and passed, and all 164 gallery addresses answered HTTP 200.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Querygap', L('0건, 정말 없는 기록인가', 'Is an empty result really nothing?'), L('기록·식별 12·적중·결과 14·반복·수요 14·표기·분산 12·소장·색인 14·시의성 10·처리·회신 12·근거·담당 12, 공공기록물법 활용현황 · 단위 시험 34 · 표본 71.6 C(24행·12열·지적 15가지) · 100.0 A+', 'Identity 12, hits 14, repeat demand 14, spelling spread 12, holdings and index 14, recency 10, handling 12, ground 12 — 34 unit tests, sample 71.6 C (24 rows, 15 kinds of finding) against 100.0 A+')],
      ['Regcheck', L('이 규제, 근거부터 갖췄는가', 'Does this rule carry its evidence?'), L('근거·목적 12·대상·범위 12·비용·편익 14·대안·중복 14·영향 분석 12·의견수렴 14·시행·일몰 12·문서·심사 10, 행정규제기본법 제7조·제8조② · 단위 시험 32 · 표본 60.2 D(16행·지적 21가지) · 100.0 A+', 'Ground 12, target 12, cost and benefit 14, alternatives 14, impact 12, consultation 14, sunset 12, document 10 — 32 unit tests, sample 60.2 D (16 rows, 21 kinds of finding) against 100.0 A+')],
      ['Relicbook', L('이 실물, 기록물로 남는가', 'Does this object survive as a record?'), L('등록·식별 14·소유·출처 12·재질·규격 12·상태·손상 14·보존환경 12·전시·대여 10·사진·기술 12·점검·평가 14, 공공기록물법 제24조·시행령 제57조 · 단위 시험 58 · 표본 70.5 C(12행·25열·지적 21) · 100.0 A+', 'Registration 14, provenance 12, material 12, condition 14, climate 12, display 10, photograph 12, inspection 14 — 58 unit tests, sample 70.5 C (12 rows, 21 findings) against 100.0 A+')],
      ['Firecheck', L('이 서고, 불이 나면 지킬 수 있나', 'Could this stack survive a fire?'), L('설비·식별 12·점검 구분·시기 16·작동·성능 16·감지·경보 12·소화·진압 12·피난·비상 12·점검자·자격 10·기록·조치 10, 소방시설법 제22조·시행규칙 별표 3 · 단위 시험 64 · 표본 73.3 C(12행·지적 23) · 100.0 A+', 'Installation 12, timing 16, operation 16, detection 12, extinguishing 12, escape 12, inspector 10, record 10 — 64 unit tests, sample 73.3 C (12 rows, 23 findings) against 100.0 A+')],
      ['Proclaim', L('공표했는데, 찾을 수 있나', 'Published, but can anyone find it?'), L('항목·식별 12·주기·시기 16·갱신·이력 12·담당·연락 14·내용·기준일 14·매체·형태 12·경로·검색 10·제한·검토 10, 정보공개법 제7조①·시행령 제4조 · 단위 시험 58 · 표본 79.5 B(12행·지적 23) · 100.0 A+', 'Item 12, cycle 16, refresh 12, owner 14, content 14, medium 12, path 10, restriction 10 — 58 unit tests, sample 79.5 B (12 rows, 23 findings) against 100.0 A+')],
      ['Evacbook', L('물이 들면, 무엇부터 꺼내나', 'When water comes in, what comes out first?'), L('재난·대상 12·담당·연락 14·단계·절차 16·자원·장비 12·구난 순위 12·훈련·모의 14·복구 목표 12·검토·보고 8, 공공기록물법 시행령 제38조①·제38조의② · 단위 시험 62 · 표본 80.5 B(12행·지적 20) · 100.0 A+', 'Disaster 12, owner 14, phase 16, resources 12, rescue order 12, drills 14, recovery 12, review 8 — 62 unit tests, sample 80.5 B (12 rows, 20 findings) against 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 「공공기록물 관리에 관한 법률」의 공개·활용 노력과 시행령의 활용현황 제출·공개, 제24조와 시행령 제57조(행정박물 등록정보)와 시행령 제38조①·제38조의②(재난대비 계획·정수점검), 「행정규제기본법」 제7조①·②와 제8조②(규제영향분석서·존속기한 5년), 「소방시설 설치 및 관리에 관한 법률」 제22조와 시행규칙 별표 3(작동·종합점검·외관점검), 「공공기관의 정보공개에 관한 법률」 제7조①과 시행령 제4조(사전정보공표)입니다. 여섯 다 붙여넣은 대장이 브라우저를 떠나지 않고, 감사나 인사 평가의 근거가 아니라고 화면에 적습니다.', 'The basis is what each tool states on its screen: the Public Records Act’s direction to open and use records with the Enforcement Decree’s use reporting, Article 24 and Enforcement Decree Article 57 on administrative artefacts, Decree Articles 38(1) and 38-2 on disaster-response plans and item checks, Articles 7(1), 7(2) and 8(2) of the Framework Act on Administrative Regulations, Article 22 and Schedule 3 of the Fire-Facilities Act, and Article 7(1) of the Official Information Disclosure Act with Decree Article 4. All six keep the pasted register in the browser and state on screen that they are not a ground for an audit or a personnel review.')) + '</p>');

    /* 22. 2026-12-10 오전 마지막 — 서고 출입·물품·서가·활용 실적 판정 네 점 */
    g.push('<h2 class="sec">22. ' + esc(L('2026-12-10 오전 마지막 — 서고 출입·물품·서가·활용 실적 판정 네 점', 'The end of that morning — four registers of doors, assets, shelves and outreach')) + '</h2>');
    g.push('<p class="body">' + esc(L('같은 날 오전 마지막으로 네 점을 더 걸었습니다. 넷 다 서고·수장고 출입·열쇠·순찰 대장, 공공 물품·자산 대장, 서고·서가 배치·이동 대장, 기록물 활용 실적 대장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건을 갖춘 표본은 모두 100.0 A+, 요건이 빠진 표본은 77.8~79.8로 갈립니다. 카드 썸네일은 1920×1208 라이브 화면을 그대로 찍었고, 단위 시험 52·48·54·50건은 각 저장소가 밝힌 실행 기록의 값이며, 전시장 176개 주소 모두 HTTP 200을 확인했습니다.', 'Four more works joined the wall at the end of that morning, Each is a static page that weighs a pasted access, key and patrol register, a public asset register, a shelf placement and movement ledger or an outreach record on eight signals and leaves a fix order: every complete sample scores 100.0 A+, and the incomplete ones fall between 77.8 and 79.8. Each thumbnail is the live 1920×1208 screen itself, the unit suites of 52, 48, 54 and 50 are the run records each repository reports, and all 176 gallery addresses answered HTTP 200.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Keycheck', L('그 문, 누가 열고 누가 잠갔나', 'Who opened that door, and who locked it?'), L('기록·식별 12·출입자·소속 13·목적·승인 12·입실·퇴실 13·열쇠·반납 14·순찰·주기 12·잠금·봉인 12·이상·조치 12, 공공기록물법 제34조 · 단위 시험 52 · 표본 78.2 B(12행·22열·지적 15) · 100.0 A+', 'Identity 12, entrant 13, purpose 12, entry 13, keys 14, patrols 12, locking 12, incidents 12 — 52 unit tests, sample 78.2 B (12 rows, 15 findings) against 100.0 A+')],
      ['Assetcheck', L('이 물품, 아직 있는가', 'Is this item still there?'), L('식별·번호 12·취득·가액 14·부서·소재·관리자 14·내용연수·경과 12·라벨·표시 10·실사·확인 14·불용·처분 12·감가·이력 12, 물품관리법 제8조·제12조·제25조 이하 · 단위 시험 48 · 표본 79.8 B(12행·19열·지적 16) · 100.0 A+', 'Identity 12, cost 14, keeper 14, service life 12, label 10, count 14, disposal 12, depreciation 12 — 48 unit tests, sample 79.8 B (12 rows, 16 findings) against 100.0 A+')],
      ['Shelfmark', L('그 기록물, 지금 어느 서가에 있나', 'Which shelf holds that record now?'), L('기록물·식별 12·서가·위치 12·사유·승인 12·일시·작업자 10·수량·대조 14·상태·손상 12·대장·위치 갱신 14·확인·보고 14, 공공기록물법 시행령 제38조·별표 6 · 단위 시험 54 · 표본 77.8 B(12행·24열·지적 21) · 100.0 A+', 'Identity 12, shelf 12, reason 12, operator 10, recount 14, condition 12, update 14, report 14 — 54 unit tests, sample 77.8 B (12 rows, 21 findings) against 100.0 A+')],
      ['Reachline', L('그 기록, 몇 사람에게 닿았나', 'How many people did that record reach?'), L('사업·식별 12·일시·장소 10·활용 기록물 14·권리·공개 16·참여·접근 14·해설·자료 10·평가·만족 12·확산·환류 12, 공공기록물법 제9조·시행령 제63조·제35조 · 단위 시험 50 · 표본 78.5 B(12행·28열·지적 20) · 100.0 A+', 'Project 12, time and place 10, records 14, rights 16, reach 14, guides 10, evaluation 12, spread 12 — 50 unit tests, sample 78.5 B (12 rows, 20 findings) against 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 「공공기록물 관리에 관한 법률」 제34조와 시행령의 보존시설 출입 통제·출입·열쇠·경비 기록, 「공공기관의 기록물 관리에 관한 규정」과 보존시설 운영 지침, 「물품관리법」 제8조(물품대장)·제12조(정수 조사 연 1회 이상)·제25조 이하(불용품 결정·처분)와 「공유재산 및 물품 관리법」, 시행령 제38조와 별표 6(서고 배치·기준)과 국가기록원 기록관 업무 절차(서가배치·반출입 통제·정수점검), 같은 법 제9조와 시행령 제63조(기록관리 평가의 기록정보서비스 지표)·제35조와 시행령 제72조(공개 분류)와 공공누리 출처 표기입니다. 넷 다 붙여넣은 대장이 브라우저를 떠나지 않고, 감사나 인사 평가의 근거가 아니라고 화면에 적습니다.', 'The basis is what each tool states on its screen: Articles 34 and the Enforcement Decree on access control and records of entry, keys and guard duty at preservation facilities; the regulation on records management in public institutions and the storage-facility guidance; Articles 8, 12 and 25 of the Public Property Act with the Act on Public Property and Asset Management; Decree Article 38 and Schedule 6 on shelf arrangement and standards with the National Archives’ records-centre procedure; and Article 9 with Decree Article 63 on the service indicators of a records management evaluation, Article 35 with Decree Article 72 on release classification, and the Korea Open Government Licence attribution. All four keep the pasted register in the browser and state on screen that they are not a ground for an audit or a personnel review.')) + '</p>');

    /* 23. 2026-12-10 오전 이어서 — 세계기록유산 등재·디지털화 OCR·비상연락망·여비 정산 판정 네 점 */
    g.push('<h2 class="sec">23. ' + esc(L('2026-12-10 오전, 이어서 — 세계기록유산 등재·디지털화 OCR·비상연락망·여비 정산 판정 네 점', 'Continuing the same morning — a nomination, an OCR delivery, a call chain and a travel claim')) + '</h2>');
    g.push('<p class="body">' + esc(L('같은 날 오전에 네 점을 더 걸었습니다. 넷 다 대장이나 명단 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건이 빠진 표본은 65.7~81.0, 여덟 신호를 채운 표본은 넷 다 100.0 A+입니다. 부적격 사유가 한 행이라도 있으면 점수와 별개로 신청 게이트를 닫는 도구, 문자오류율을 직접 계산하는 도구처럼 판정의 근거를 화면의 RULE 카드에 적어 두었습니다. 카드 썸네일은 1920×1208 라이브 화면을 그대로 찍었고, 단위 시험 51·55·57·53건은 각 저장소가 밝힌 실행 기록의 값이며, 전시장 176개 주소 모두 HTTP 200을 확인했습니다.', 'Four more works joined the wall that morning. Each is a static page that weighs one pasted ledger or roster on eight signals and leaves the order to fix; the incomplete samples read 65.7 to 81.0 and all four complete samples 100.0 A+. One closes the nomination gate on a single exclusion ground and another computes the character error rate itself, and each states its basis in a RULE card on screen. Each thumbnail is the live 1920×1208 screen itself, the unit suites of 51, 55, 57 and 53 are the run records each repository reports, and all 176 gallery addresses answered HTTP 200.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Memorymark', L('그 유산, 왜 세계의 기억인가', 'Why is that heritage the world’s memory?'), L('후보·식별 10·진정성·출처 14·완전성·상태 12·세계적 중요성 16·희소성·비교 12·보존·위험·관리 14·접근·활용 12·신청·동의·심의 10, 유네스코 일반지침(2021) 8.3·8.3.7·8.4·10.0 · 단위 시험 51 · 표본 76.1 B(12행·28열·지적 21) · 100.0 A+', 'Identity 10, authenticity 14, integrity 12, significance 16, rarity 12, plan 14, access 12, consent 10 — UNESCO guidelines 8.3, 8.3.7, 8.4 and 10.0, 51 unit tests, sample 76.1 B (12 rows, 28 columns, 21 findings), 100.0 A+')],
      ['Ocrproof', L('글자는 읽혔는데, 그대로 쓸 수 있나', 'Read is not the same as ready'), L('대상·식별 10·언어·엔진 12·정확도 18·줄·문단 14·표·각주 12·신뢰도·후보정 12·검수·재작업 12·보존·공개 10, 문자오류율(CER)·PDF/A(ISO 19005)·ALTO · 단위 시험 55 · 표본 75.2 B(12행·24열·지적 20, 산출 CER 평균 2.89%) · 100.0 A+', 'Identity 10, engine 12, accuracy 18, lines 14, tables 12, confidence 12, rework 12, release 10 — CER, PDF/A (ISO 19005) and ALTO, 55 unit tests, sample 75.2 B (12 rows, 24 columns, 20 findings, computed CER averaging 2.89%), 100.0 A+')],
      ['Cascade', L('이 연락이, 닿는가', 'Will this call reach anyone?'), L('번호·성명 10·연락처 14·보조·대체 12·연락 사슬 18·역할·시간대 12·최신성 12·동의·개인정보 10·모의훈련 12, 재난안전법·국가기록원 재난대응 지침·개인정보보호법 · 단위 시험 57 · 표본 65.7 C(12명·14열·지적 20) · 100.0 A+', 'Name 10, contact 14, backup 12, chain 18, roles 12, currency 12, consent 10, drills 12 — disaster law, the archives’ response guidance and privacy law, 57 unit tests, sample 65.7 C (12 people, 14 columns, 20 findings), 100.0 A+')],
      ['Perdiem', L('이 여비, 맞는가', 'Does this travel claim add up?'), L('근거·기록 12·기간·시간 14·운임 12·숙박 12·일비·식비 16·겹침·중복 12·정산 기한 10·증빙·서식 12, 공무원 여비 규정 · 단위 시험 53 · 표본 81.0 B(12건·16열·지적 15, 초과 135,000원) · 100.0 A+', 'Ground 12, dates 14, fare 12, lodging 12, per diem 16, overlap 12, deadline 10, evidence 12 — the travel allowance regulations, 53 unit tests, sample 81.0 B (12 trips, 16 columns, 15 findings, 135,000 KRW over), 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 유네스코 「세계의 기억 프로그램 일반지침」(2021) 8.3(진정성·완전성, 중요성의 주요·비교 기준)·8.3.7(중요성 진술)·8.4(간결·객관·약 15쪽)·10.0(보존·접근 관리계획), 국가기록원 기록물 디지털화의 문자 인식·검수 관행과 문자오류율(CER)의 정의·PDF/A(ISO 19005)·ALTO XML, 「재난 및 안전관리 기본법」과 시행령·「국가기록원 기록물 재난대응 지침」·「개인정보 보호법」, 「공무원 여비 규정」의 운임·일비·숙박비·식비와 4시간·8시간 구간·숙박 상한·감액·정산 기한입니다. 넷 다 정적 페이지이고, 붙여넣은 대장과 명단은 어디로도 가지 않습니다.', 'The basis is what each tool states on screen — sections 8.3, 8.3.7, 8.4 and 10.0 of the 2021 UNESCO Memory of the World General Guidelines; the National Archives of Korea’s practice for character recognition and inspection in digitisation, the definition of the character error rate, PDF/A (ISO 19005) and ALTO XML; the Framework Act on Disaster and Safety Management with its decree, the National Archives’ disaster response guidance and the Personal Information Protection Act; and the Public Officials’ Travel Allowance Regulations on fare, per diem, lodging and meals, the four- and eight-hour bands, the lodging ceiling, reductions and the settlement period. All four are static pages, and the ledgers and lists you paste go nowhere.')) + '</p>');

    /* 24. 2026-12-10 오전, 이어서 — 공공 입찰·세출예산·공유재산·기록물 사본 발급 판정 네 점 */
    g.push('<h2 class="sec">24. ' + esc(L('2026-12-10 오전, 이어서 — 공공 입찰·세출예산·공유재산·기록물 사본 발급 판정 네 점', 'Continuing the same morning — a tender, a budget, a public-property register and a copy desk')) + '</h2>');
    g.push('<p class="body">' + esc(L('같은 날 오전, 기록관리 밖 공공 실무로 넓혀 네 점을 더 걸었습니다. 넷 다 대장 한 장을 붙여넣으면 여덟 신호로 판정하는 정적 페이지이고, 요건이 빠진 표본은 60.0~81.2, 여덟 신호를 채운 표본은 넷 다 100.0 A+입니다. 공공 입찰(Tenderline)과 세출예산(Budgetline)은 지방계약법 시행령과 지방재정법의 조문을, 공유재산(Propline)과 사본 발급(Certline)은 공유재산 및 물품 관리법과 공공기록물법의 조문을 화면의 RULE 카드에 적었습니다. Tenderline과 Propline은 조문이 정한 계산을 직접 합니다 — 투찰률과 낙찰하한, 공고기간 일수, 대부료(평정가격 × 요율 ÷ 1,000)와 변상금(연 대부료 × 1.2 × 점유일수 ÷ 365)입니다. 카드 썸네일은 1920×1208 라이브 화면을 그대로 찍었고, 단위 시험 30·31·33·35건은 각 저장소가 밝힌 실행 기록의 값이며, 전시장 176개 주소 모두 HTTP 200을 확인했습니다.', 'Four more works widened the wall that morning from records into public administration. Each is a static page that weighs one pasted ledger on eight signals; the incomplete samples read 60.0 to 81.2 and all four complete samples 100.0 A+. The tender and budget tools state the articles of the local contract decree and the Local Finance Act in their RULE cards, and the property and copy tools those of the public property act and the Public Records Act. Tenderline and Propline do the arithmetic the articles set — the bid rate against the award floor, days of notice, rent as appraised value × rate ÷ 1,000 and the indemnity as annual rent × 1.2 × days ÷ 365. Each thumbnail is the live 1920×1208 screen itself, the unit suites of 30, 31, 33 and 35 are the run records each repository reports, and all 176 gallery addresses answered HTTP 200.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Tenderline', L('그 입찰, 어디서 선을 넘었나', 'Where did this tender cross the line?'), L('공고·식별 12·공고기간 14·예정가격 14·입찰 성립 14·낙찰 결정 16·계약 체결 12·변경·정산 10·기록·공개 8, 지방계약법 시행령 제7·8·9·10·12·35조와 행안부 예규 · 단위 시험 30 · 표본 76.5 B(12건·28열·지적 31, 입찰 불성립 3) · 100.0 A+', 'Notice 12, notice period 14, ceiling 14, validity 14, award 16, contract 12, settlement 10, record 8 — decree Articles 7, 8, 9, 10, 12 and 35 with the ministry standards, 30 unit tests, sample 76.5 B (12 tenders, 28 columns, 31 findings, 3 failed tenders), 100.0 A+')],
      ['Budgetline', L('그 예산, 어디서 새고 있나', 'Where is the budget leaking?'), L('편성·식별 10·편성 근거 12·집행 계획 12·집행 16·이월 16·이용·전용 12·불용·결산 12·공개·점검 10, 지방재정법 제47·47의2·49·50조 · 단위 시험 31 · 표본 77.4 B(12건·24열·지적 25, 예산 30.85억·집행 22.35억·이월 5.9억) · 100.0 A+', 'Line 10, basis 12, plan 12, execution 16, carry-over 16, transfer 12, unused 12, disclosure 10 — Local Finance Act Articles 47, 47-2, 49 and 50, 31 unit tests, sample 77.4 B (12 programmes, 24 columns, 25 findings; 3.085 billion budgeted, 2.235 spent, 590 million carried), 100.0 A+')],
      ['Propline', L('그 필지, 누구의 손에 있는가', 'Whose hands is this parcel in?'), L('대장·식별 12·실태조사 14·사용허가·대부 14·사용료·대부료 14·무단점유·변상금 16·원상복구·반환 10·관리계획·의회 10·공개·기록 10, 공유재산 및 물품 관리법 제31·44·81·83조와 시행령 제31·81조 · 단위 시험 33 · 표본 60.0 C(12건·31열·지적 18, 무단점유 2) · 100.0 A+', 'Register 12, survey 14, permit 14, rent 14, indemnity 16, restoration 10, plan 10, disclosure 10 — property act Articles 31, 44, 81 and 83 with decree Articles 31 and 81, 33 unit tests, sample 60.0 C (12 parcels, 31 columns, 18 findings, 2 untitled), 100.0 A+')],
      ['Certline', L('그 사본, 무엇을 증명하는가', 'What does that copy prove?'), L('접수·식별 12·청구 사유·동의 14·대상 특정 12·공개 여부·근거 16·결정·기한 12·수수료 10·인증·표시 14·대장·기록 10, 공공기록물법 제35·37·38·51조와 시행령 제72·73조·NAK/S 25:2015 · 단위 시험 35 · 표본 81.2 B(12건·32열·지적 23, 비공개 6) · 100.0 A+', 'Case 12, ground 14, record 12, access 16, decision 12, fee 10, attestation 14, register 10 — records act Articles 35, 37, 38 and 51 with decree Articles 72 and 73, 35 unit tests, sample 81.2 B (12 requests, 32 columns, 23 findings, 6 closed), 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 「지방자치단체를 당사자로 하는 계약에 관한 법률 시행령」 제7조(추정가격)·제8조(예정가격 작성·비치)·제9조·제10조(예정가격 결정)·제12조(2인 이상 유효 입찰로 성립)·제35조(입찰공고)와 행정안전부 예규 「지방자치단체 입찰 및 계약집행기준」, 「지방재정법」 제47조(목적 외 사용 금지)·제47조의2(정책사업 간 이용과 의회 의결)·제49조(정책사업 내 전용)·제50조(명시이월·사고이월·계속비), 「공유재산 및 물품 관리법」 제44조(대장·매년 실태조사)·제31조(대부기간)·제81조(변상금 100분의 120)·제83조(원상복구)와 시행령 제31조(대부료율)·제81조(납부기한 60일), 「공공기록물 관리에 관한 법률」 제35조(공개 분류·30년 원칙)·제37조(비공개 열람 네 사유·목적 외 사용 금지)·제38조(기록물공개심의회)·제51조(3년 이하 징역·2천만원 이하 벌금)와 시행령 제72조·제73조(10일 결정·10일 연장·7일 재심의), 국가기록원 NAK/S 25:2015입니다. 넷 다 정적 페이지이고, 붙여넣은 대장은 어디로도 가지 않습니다.', 'The basis is what each tool states on screen — Articles 7, 8, 9, 10, 12 and 35 of the Enforcement Decree of the Act on Contracts to Which a Local Government Is a Party with the Ministry of the Interior and Safety’s tender and contract execution standards; Articles 47, 47-2, 49 and 50 of the Local Finance Act; Articles 44, 31, 81 and 83 of the Act on Public Property and Goods Management with Decree Articles 31 and 81; Articles 35, 37, 38 and 51 of the Public Records Management Act with Decree Articles 72 and 73, ten days to decide, a ten-day extension and a seven-day re-review, and National Archives standard NAK/S 25:2015. All four are static pages, and the ledgers you paste go nowhere.')) + '</p>');

    /* 25. 2026-12-10 낮 — 원가계산서·이해충돌·복무·징계 판정 네 점 */
    g.push('<h2 class="sec">25. ' + esc(L('2026-12-10 낮 — 원가계산서·이해충돌·복무·징계 판정 네 점', 'The noon of 10 December — an estimate, a conflict, a service register and a sanction file')) + '</h2>');
    g.push('<p class="body">' + esc(L('같은 날 낮에 네 점을 더 걸어 전시장이 백여든 점이 됐습니다. 넷 다 대장 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건이 빠진 표본은 76.2~83.8, 여덟 신호를 채운 표본은 넷 다 100.0 A+입니다. 원가계산서(Costline)는 비목 산술을 직접 다시 계산하고, 이해충돌(Untangle)은 인지일에서 신고일까지를 세어 14일·30일을 판정하며, 복무(Leaveline)는 재직기간에서 연가 일수를 만들고, 징계(Reprimand)는 사유발생일에서 시효 연수를 더해 만료일을 만듭니다. 넷 다 붙여넣은 대장을 어디로도 보내지 않습니다.', 'Four more works at noon the same day brought the gallery to one hundred and eighty. All four are static pages that judge a ledger on eight signals and leave the order of repair; the incomplete samples read 76.2 to 83.8 and every complete sample 100.0 A+. Costline recomputes the arithmetic of each cost item itself, Untangle counts the days from awareness to report against the fourteen- and thirty-day clocks, Leaveline builds the leave days from the service period, and Reprimand adds the limitation years to the date of the breach to find the day it closes. None of them sends the ledger anywhere.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Costline', L('그 원가계산서, 숫자가 맞나', 'Does that estimate add up?'), L('계산서·식별 12·원가 구성 14·일반관리비 16·이윤 16·보험료 10·안전관리비 10·부가세·총액 14·검토·근거 8, 지방계약법 시행규칙 제6조·제8조와 계약예규 「예정가격 작성기준」 제20조 · 단위 시험 36 · 표본 82.3 B(12장·21열·지적 17, 높음 14·보통 3) · 100.0 A+', 'Sheet 12, structure 14, overhead 16, profit 16, insurance 10, safety cost 10, VAT and total 14, review 8; Local Contracts Enforcement Rule Articles 6 and 8 · 36 unit tests · sample 82.3 B (12 sheets, 21 columns, 17 findings) · 100.0 A+')],
      ['Untangle', L('그 이해충돌, 어디서 얽혔나', 'Where did that conflict tangle?'), L('신고·식별 12·신고 기한 18·회피·기피 신청 14·기관장 조치 18·직무·이해관계 10·확인·점검 10·외부활동·재취업 8·기록·공개 10, 이해충돌방지법 제5~10조·제29·30조 · 단위 시험 30 · 표본 78.9 B(12건·18열·지적 14, 높음 7·보통 6·낮음 1) · 100.0 A+', 'Report 12, clock 18, recusal 14, agency measure 18, duty and interest 10, review 10, outside activity 8, record 10; Conflict of Interest Act Articles 5–10, 29–30 · 30 unit tests · sample 78.9 B (12 cases, 18 columns, 14 findings) · 100.0 A+')],
      ['Leaveline', L('그 사람, 연가가 남아 있나', 'Does that person still have leave?'), L('직원·식별 12·연가 부여 16·사용·잔여 18·병가 한도 14·특별휴가 12·증빙 8·승인·신청 10·이월·기록 10, 국가공무원 복무규정 제15~24조와 별표 2 · 단위 시험 22 · 표본 76.2 B(12명·20열·지적 16, 높음 8·보통 6·낮음 2) · 100.0 A+', 'Staff 12, granted 16, used and remaining 18, sick limit 14, special leave 12, certificates 8, approval 10, carry-over 10; State Public Officials Service Regulations Articles 15–24 · 22 unit tests · sample 76.2 B (12 staff, 20 columns, 16 findings) · 100.0 A+')],
      ['Reprimand', L('그 징계, 절차가 서 있나', 'Does that sanction stand?'), L('사건·식별 10·징계사유·비위 12·징계시효 16·위원회 절차 16·징계 종류·부가금 14·의결·처분 기한 14·설명서·소청 10·증빙·기록 8, 국가공무원법 제76·78·78의2·79·83의2조와 공무원 징계령 제9·10·12·19조 · 단위 시험 23 · 표본 83.8 B(12건·23열·지적 14, 높음 9·보통 4·낮음 1) · 100.0 A+', 'Case 10, ground 12, limitation 16, procedure 16, sanction and surcharge 14, clocks 14, statement and appeal 10, evidence 8; State Public Officials Act Articles 76, 78, 78-2, 79, 83-2 and Disciplinary Decree 9, 10, 12, 19 · 23 unit tests · sample 83.8 B (12 cases, 23 columns, 14 findings) · 100.0 A+')],
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 「지방자치단체를 당사자로 하는 계약에 관한 법률 시행규칙」 제6조(일반관리비 = (재료비 + 노무비 + 경비) × 율, 이윤 = (노무비 + 경비 + 일반관리비) × 율 — 재료비 제외)·제8조(일반관리비 상한 공사 8%·용역 5~10%·제조·구매 6~14%, 이윤 상한 공사 15%·제조·구매 25%·수입 10%·용역 10%)와 계약예규 「예정가격 작성기준」 제20조(규모별 체감)·산업안전보건법령의 안전관리비 요율, 「공직자의 이해충돌 방지법」 제5조①(14일 신고·회피 신청, 대상 직무 15호)·제6조(부동산 14일)·제7조(기관장 조치·확인점검·통보)·제8조(고위공직자 30일)·제9조(거래 14일)·제10조(외부활동 허가), 「국가공무원 복무규정」 제15조(재직기간별 연가 11·15·16·17·20·21일)·제16조의3(이월·저축)·제17조(결근·지각·병가 6일 초과분 공제)·제18조(병가 60·180일·진단서)·제20조와 별표 2(특별휴가), 「국가공무원법」 제78조·제78조의2(부가금 5배)·제79조·제83조의2(시효 10·5·3년, 조사·수사 종료 통보 뒤 1개월)·제76조①(소청 30일)와 「공무원 징계령」 제9조①(의결 30·60일)·제10조①(출석통지 3일 전)·제12조①(5인 이상·과반수)·제19조①(처분 15일·설명서 교부)입니다. 이 도구들은 대장에 적힌 수치와 날짜만 세며, 위반 여부의 확정·징계·감사·원가심사를 대신하지 않습니다.', 'The basis is what each tool states on screen — Articles 6 and 8 of the Local Contracts Enforcement Rule, where overhead is the direct cost times a rate and profit is labour, expenses and overhead times a rate with materials left out, alongside the estimated-price standard on the scale taper and the statutory safety-cost rates; Articles 5 to 10 of the Conflict of Interest Prevention Act on fourteen days to report and request recusal across fifteen listed duties, real estate, the head of agency’s measures, a senior official’s thirty days, dealings and outside activity; Articles 15 to 24 of the Service Regulations on eleven to twenty-one days of leave by service period, carry-over and savings, deductions for absence and sick leave, the sixty- and one-hundred-eighty-day limits with a certificate, and special leave; and Articles 76, 78, 78-2, 79 and 83-2 of the State Public Officials Act with Articles 9, 10, 12 and 19 of the Disciplinary Decree on the ten, five and three year limitations, the thirty and sixty day decision, three-day notice, five-member quorum and fifteen-day execution. The tools count only what the ledger states and do not determine a breach or stand in for discipline, an audit or a cost review.')) + '</p>');

    /* 26. 2026-12-10 낮 이어서 — 수해 기록물 응급구조·강사료 지급 검산 두 점 */
    g.push('<h2 class="sec">26. ' + esc(L('2026-12-10 낮 이어서 — 수해 기록물 응급구조·강사료·원고료 지급 검산 두 점', 'Later the same noon — a flooded record in its first 48 hours and a lecture fee ledger')) + '</h2>');
    g.push('<p class="body">' + esc(L('같은 날 낮에 두 점을 더 걸어 전시장이 백여든두 점이 됐습니다. 둘 다 대장 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건이 빠진 표본은 82.2 B와 84.3 B, 여덟 신호를 채운 표본은 둘 다 100.0 A+입니다. 수해·누수로 젖은 기록물(Salvage)은 발견일시에서 포장·동결 가운데 이른 시각까지를 직접 세어 48시간을 넘긴 사건과 기록이 없는 사건을 나누고, 자기·광매체를 동결한 자리와 동결이 원칙인데 동결일시가 없는 자리를 함께 짚습니다. 강사료·원고료(Honorline)는 등급별 단가와 30분 규칙으로 강사료를 1원까지 다시 계산하고, 원고료 한도·수정비율·같은 날 중복 지급·원천징수 8.8%를 견줍니다. 둘 다 붙여넣은 대장을 어디로도 보내지 않습니다.', 'Two more works at noon the same day brought the gallery to one hundred and eighty-two. Both are static pages that judge a ledger on eight signals and leave the order of repair; the incomplete samples read 82.2 B and 84.3 B, and both complete samples 100.0 A+. Salvage counts the hours from discovery to the earlier of packing and freezing, separates the cases past forty-eight hours from those with no record at all, and marks a frozen tape beside a record that should have been frozen and carries no freezing time. Honorline recomputes the fee from the grade rates and the thirty-minute rule to the won and weighs the manuscript limit, the revision shares, a duplicate payment on one day and 8.8 per cent withholding. Neither sends the ledger anywhere.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Salvage', L('물에 젖은 기록물, 48시간', 'Wet records, and the first 48 hours'), L('사건·위치 12·신고·초동 12·재질 분류 12·48시간 18·동결·건조 14·곰팡이 12·기록·안전 10·검토·보고 10, 국가기록원 「기록물 재난 대응 매뉴얼」·수해 기록물 응급처리 지침 · 단위 시험 23 · 표본 82.2 B(12건·17열·지적 15, 높음 6·보통 9·낮음 0) · 100.0 A+', 'Case 12, report 12, material 12, the 48 hours 18, freezing 14, mould 12, record 10, review 10; National Archives disaster response manual and flooded-records guidance · 23 unit tests · sample 82.2 B (12 cases, 17 columns, 15 findings) · 100.0 A+')],
      ['Honorline', L('이 강사료, 기준 안인가', 'Is that fee inside the rules?'), L('지급·식별 12·등급·근거 12·시간 산정 12·단가 상한 14·강사료 산정 16·원고료 14·중복·수정 10·지급·검토 10, 인사혁신처 예규 「강사수당 및 원고료 등 지급기준」 · 단위 시험 22 · 표본 84.3 B(12건·21열·지적 14, 높음 7·보통 5·낮음 2) · 100.0 A+', 'Payment 12, grade 12, hours 12, rate ceiling 14, fee 16, manuscript 14, duplicate 10, review 10; Ministry of Personnel Management fee rule · 22 unit tests · sample 84.3 B (12 payments, 21 columns, 14 findings) · 100.0 A+')],
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 국가기록원 「기록물 재난 대응 매뉴얼」과 수해 기록물 응급처리 지침이 정한 48시간·72시간과 재질별 처리(종이·사진·필름·가죽·직물·양피지는 동결 보관, 자기매체·광매체는 48시간 안 상온 건조, 사진은 동결 전 분리·완충 포장, 곰팡이는 격리·보호구), 그리고 인사혁신처 예규 「강사수당 및 원고료 등 지급기준」의 등급별 최초 1시간액·초과 매시간액(특별 30·20만, 1급 23·12만, 2급 12·10만, 3급 10·8만, 보조 4만), 1시간 초과 30분 이상=1시간, A4 1매 13,000원·시간당 6매·20% 가감, 수정원고 80% 이상 전액·50~80% 절반·50% 미만 없음, 원천징수 8.8%입니다. 이 도구들은 대장에 적힌 시각·재질·단가·매수만 세며, 기록물의 복원 가능성이나 강사의 자격·지급의 적법성, 세무 처리를 판정하지 않고 재난 조사·감사·세무 검토를 대신하지 않습니다. 기관 매뉴얼이나 자체 단가 기준이 다른 값을 두면 그 값이 우선입니다.', 'The basis is what each tool states on screen — the forty-eight and seventy-two hours and the treatment by material in the National Archives’ disaster response manual and its flooded-records guidance (paper, photographs, film, leather, textiles and parchment frozen; magnetic and optical media air-dried within the same hours; photographs separated and cushioned before freezing; mould isolated with protective gear), and the Ministry of Personnel Management’s fee rule with each grade’s first-hour and hourly rates (special 300,000 and 200,000 won; grade 1, 230,000 and 120,000; grade 2, 120,000 and 100,000; grade 3, 100,000 and 80,000; assistant 40,000), thirty minutes or more past the first hour counting as another hour, 13,000 won a page and six pages an hour with a twenty per cent margin, 80 per cent revision paid in full and 50 to 80 half, and 8.8 per cent withheld. The tools count only the times, materials, rates and pages the ledger states; they do not judge whether a record can be recovered, whether a lecturer is qualified, whether a payment was lawful or how it is taxed, and do not stand in for a disaster inquiry, an audit or a tax review. An institution’s own manual or rate table prevails where it differs.')) + '</p>');

    /* 27. 2026-12-10 낮 마지막 — 청탁금지법 금품 수수·업무추진비 집행 판정 두 점 */
    g.push('<h2 class="sec">27. ' + esc(L('2026-12-10 낮 마지막 — 청탁금지법 금품 수수·업무추진비 집행 판정 두 점', 'Closing that noon — a gift received and a corporate card ledger')) + '</h2>');
    g.push('<p class="body">' + esc(L('그날 낮의 마지막 두 점을 더 걸어 전시장이 백여든네 점이 됐습니다. 둘 다 대장 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건이 빠진 표본은 78.8 B와 73.1 C, 여덟 신호를 채운 표본은 둘 다 100.0 A+입니다. 청탁금지법 금품등 수수(Giftgate)는 직무와 직접 이해관계·같은 사람에게서 1회 100만원·회계연도 300만원을 보되, 품목별 가액을 시행령 별표 1(음식 5만·선물 5만·농수산물 15만, 설·추석 앞 24일~뒤 5일 30만·축의금 5만·화환 10만)과 견주고, 금액상품권·현금은 액수와 관계없이 받을 수 없으며, 같은 날 같은 사람의 음식·선물·경조사는 가장 높은 한도까지 합산하고, 명절 기간을 받은 날로 자동 판정하고, 금지인데 신고·반환이 없는 행을 따로 셉니다. 업무추진비·법인카드(Cardline)는 건당·1인당 한도와 월 예산을 기관 지침 값으로 받아, 심야(22~06시)·주말·휴일, 유흥·골프·사행성 업종, 참석 인원과 명단, 같은 날 같은 가맹점의 분할 결제를 함께 보고 월·업종 화면에서 예산 대비 집행률과 업종·가맹점 분포를 막대로 보여 줍니다. 둘 다 붙여넣은 대장을 어디로도 보내지 않습니다.', 'Two more works closed the noon of that day and brought the gallery to one hundred and eighty-four. Both are static pages that judge a ledger on eight signals and leave the order of repair; the incomplete samples read 78.8 B and 73.1 C, and both complete samples 100.0 A+. Giftgate reads a gift ledger under the Improper Solicitation and Graft Act — a direct interest in one’s duties, a million won at once and three million a year from one person, the ceilings of the Enforcement Decree’s Table 1 (food 50,000 won, gifts 50,000, produce 150,000 and 300,000 around Seollal and Chuseok, congratulations 50,000, wreaths 100,000), gift cards and cash refused at any amount, food, gifts and congratulations from one person on one day summed to the highest ceiling, the holiday window read from the date, and a prohibited receipt without a report or return counted apart. Cardline takes the per-transaction and per-head ceilings and the monthly budget from institutional guidance and reads late nights (22:00–06:00), weekends and holidays, bars, golf and gambling, headcount and name lists and split payments at one merchant on one day, showing the budget share and the industry and merchant spread as bars. Neither sends the ledger anywhere.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Giftgate', L('이 선물, 받아도 되나', 'May this gift be taken?'), L('관계·직무 15·1회 100만원 15·연간 300만원 10·유형별 가액 20·합산 10·신고·반환 10·명절·시기 10·기록 10, 청탁금지법 제8조·제9조와 시행령 제17조·별표 1(2025.4.9. 개정) · 단위 시험 29 · 표본 78.8 B(13건·11열·지적 28, 높음 25·보통 1·낮음 2) · 100.0 A+', 'Relation and duty 15, one million at once 15, three million a year 10, ceilings by type 20, sums 10, report and return 10, holiday season 10, record 10; Articles 8 and 9 of the Act and Article 17 and Table 1 of the Decree (amended 9 April 2025) · 29 unit tests · sample 78.8 B (13 rows, 11 columns, 28 findings) · 100.0 A+')],
      ['Cardline', L('이 카드값, 설명되나', 'Can this spend be explained?'), L('목적·대상 15·건당·1인당 한도 20·시기 15·업종 15·인원·단가 10·증빙 10·분할·중복 10·예산 5, 기관 내부 지침·예산 편성 기준·공무원 행동강령(법정 기준 아님, 화면에서 변경) · 단위 시험 20 · 표본 73.1 C(16건·12열·지적 33, 높음 13·보통 9·낮음 11) · 100.0 A+', 'Purpose and guest 15, ceilings 20, timing 15, industry 15, headcount 10, evidence 10, splitting 10, budget 5; institutional guidance, budget rules and the public service code of conduct, not a statute, editable on screen · 20 unit tests · sample 73.1 C (16 rows, 12 columns, 33 findings) · 100.0 A+')],
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 청탁금지법(부정청탁 및 금품등 수수의 금지에 관한 법률) 제8조(금품등 수수 금지)·제9조(신고·처리)와 시행령 제17조·별표 1(2025.4.9. 개정)의 품목별 가액, 1회 100만원·회계연도 300만원, 설·추석 앞 24일부터 뒤 5일까지의 농수산물 30만원(2026년 설 1.24~2.22·추석 9.1~9.30, 2027년 설 1.14~2.12·추석 8.22~9.20), 그리고 기관 내부 지침·예산 편성 기준과 공무원 행동강령이 정하는 업무추진비 한도·심야·주말·유흥·골프·사행성·증빙·분할 기준입니다. Giftgate 표본은 13건 가운데 허용 4·금지 6·형사 위험 2·신고로 제외 1이고 가액 초과 3·직무 직접 이해관계 5·미신고 8이 섞였으며 가장 낮은 행은 G-13 40점, Cardline 표본은 16건 2,258,000원 가운데 정상 2·참고 5·확인 2·문제 2·부적정 5이고 6월 집행 1,768,000원이 예산 700,000원의 253%였으며 가장 낮은 행은 K-03 56점입니다. 두 도구 모두 수수·결제의 적법성이나 회계·세무 처리, 형사책임을 최종 판단하지 않고 감사·수사·징계를 대신하지 않으며, 기관 기준이 더 엄격하면 그 기준이 우선합니다.', 'The basis is what each tool states on screen — Articles 8 and 9 of the Improper Solicitation and Graft Act and Article 17 and Table 1 of its Enforcement Decree (amended 9 April 2025) with each type’s ceiling, one million won at once and three million a year, produce at 300,000 from twenty-four days before Seollal or Chuseok to five days after (2026: 24 Jan–22 Feb and 1–30 Sep; 2027: 14 Jan–12 Feb and 22 Aug–20 Sep), and the institutional guidance, budget rules and public service code of conduct that set spending ceilings, late hours, weekends, bars, golf, gambling, evidence and splitting. Giftgate’s sample of thirteen rows holds 4 allowed, 6 prohibited, 2 criminal risk and 1 excluded by report, with 3 over a ceiling, 5 direct interests and 8 unreported, its weakest row G-13 at 40; Cardline’s sample of sixteen payments (2,258,000 won) holds 2 normal, 5 note, 2 check, 2 problem and 5 improper, June’s 1,768,000 won at 253 per cent of a 700,000 budget, its weakest row K-03 at 56. Neither tool decides whether a receipt or a payment was lawful, how it is accounted or taxed, or who is criminally liable, neither stands in for an audit, an investigation or discipline, and an institution’s stricter rule prevails.')) + '</p>');

    /* 28. 2026-12-10 오후 — 정책실명제 대장·세외수입 부과·징수 판정 두 점 */
    g.push('<h2 class="sec">28. ' + esc(L('2026-12-10 오후 — 정책실명제 대장·세외수입 부과·징수 판정 두 점', 'That afternoon — a policy file and a levy ledger')) + '</h2>');
    g.push('<p class="body">' + esc(L('그날 오후의 두 점을 더 걸어 전시장이 백여든여섯 점이 됐습니다. 둘 다 대장 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건이 빠진 표본은 79.6 B와 80.8 B, 여덟 신호를 채운 표본은 둘 다 100.0 A+입니다. 정책실명제 대장(Policyfile)은 책임관·담당자의 실명과 연락처, 추진 근거, 대상 선정, 결정 기록, 추진 일지, 중간 점검, 성과지표·실적, 공개와 마스킹을 견주어 어느 정책이 기록으로 설명되지 않는지 행 번호로 짚고, 부서별 예산·공개율·일지 신선도와 정책별 완성도를 막대로 보여 줍니다. 세외수입 부과·징수 대장(Dueline)은 부과 근거 조문, 수량×단가 산정, 고지일과 송달, 납기와 납부일, 체납 뒤의 독촉, 분납·유예 사유, 결손 요건, 영수번호와 수납 방법을 견주어 어느 고지서가 설명되지 않는지 짚고, 징수율·체납액·결손액과 수입과목별 분포를 보여 줍니다. 둘 다 붙여넣은 대장을 어디로도 보내지 않습니다.', 'Two works that afternoon brought the gallery to one hundred and eighty-six. Both are static pages that judge a ledger on eight signals and leave the order of repair; the incomplete samples read 79.6 B and 80.8 B, and both complete samples 100.0 A+. Policyfile weighs the responsible officers’ real names and contacts, the basis, target selection, the decision record, the progress journal, the interim check, the performance indicators and results and disclosure with masking, marking by row which policy its record fails to explain, and shows the budget, disclosure rate and journal freshness by department and each policy’s completeness as bars. Dueline weighs the basis article, the quantity-times-price arithmetic, notice and service, the due date and payment date, demands after arrears, the reason for a deferral, the write-off requirements and the receipt number and method, marking which notice is not explained and showing the collection rate, arrears, write-offs and the split by revenue item. Neither sends the ledger anywhere.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Policyfile', L('이 정책, 기록으로 설명되나', 'Is this policy explained by its record?'), L('실명 14·추진 근거 12·대상 선정 10·결정 기록 14·추진 일지 14·중간 점검 12·성과 기록 12·공개 12, 기준액·일지 90·180일·점검 180일은 기관 지침 값(법정 기준 아님, 화면에서 변경) · 단위 시험 33 · 표본 79.6 B(15건·22열·지적 25, 높음 10·보통 11·낮음 4) · 100.0 A+', 'Names 14, basis 12, target selection 10, decision record 14, journal 14, interim check 12, performance 12, disclosure 12; the 10-billion threshold, 90/180-day journal and 180-day cadence are institutional values, not statute, editable on screen · 33 unit tests · sample 79.6 B (15 rows, 22 columns, 25 findings) · 100.0 A+')],
      ['Dueline', L('이 고지서, 납기 안인가', 'Is this notice inside its due date?'), L('부과 근거 13·산정 15·고지·송달 12·납기 15·체납·독촉 12·분납·유예 8·결손 10·수납 대사 15, 기준일·독촉 30일·3회·소멸시효 5년(지방세기본법 준용, 화면에서 변경) · 단위 시험 33 · 표본 80.8 B(17건·19열·지적 26, 높음 12·보통 9·낮음 5, 징수율 70.5%) · 100.0 A+', 'Basis 13, arithmetic 15, notice 12, due date 15, arrears 12, deferral 8, write-off 10, reconciliation 15; the reference date, 30-day and three-demand arrears rule and five-year limitation follow the Framework Act on Local Taxes and are editable on screen · 33 unit tests · sample 80.8 B (17 rows, 19 columns, 26 findings, 70.5 per cent collected) · 100.0 A+')],
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — 정책실명제 대장은 법령이 아니라 기관 지침이 정한 관리 대상 기준액(기본 10억원)·일지 경과 90일·끊김 180일·중간 점검 주기 180일·기준일로 재고, 세외수입 대장은 부과 근거 조문과 수량×단가, 납기 전 고지, 체납 30일 뒤 독촉·90일 초과 시 3회, 소멸시효 5년(지방세기본법 준용)을 기준으로 삼되 이 값들 모두 화면에서 바꾸면 다시 계산합니다. Policyfile 표본은 15건 156억원 가운데 정상 3·참고 1·확인 4·문제 1·부적정 6이고 지적 25건(높음 10·보통 11·낮음 4), 가장 낮은 정책은 P-04 36점이며 여덟 신호를 채운 9건 60.7억원이 100.0 A+입니다. Dueline 표본은 17건 16,701,000원 가운데 정상 2·참고 1·확인 3·문제 4·부적정 7이고 지적 26건(높음 12·보통 9·낮음 5), 징수율 70.5%·체납 354만원·결손 130만원, 가장 낮은 건은 R-03 76점이며 여덟 신호를 채운 9건 1,004만원이 100.0 A+입니다. 두 도구 모두 정책의 적법성·성과나 부과의 적법성·회계 처리를 판정하지 않고 감사·평가·징계를 대신하지 않으며, 원문의 진본성과 수납 증거는 원 시스템에서 확인해야 합니다.', 'The basis is what each tool states on screen — the policy file against institutional guidance rather than a statute (a 10-billion-won target threshold, a 90-day journal and 180-day break, a 180-day check cadence, all recalculated when changed), and the levy ledger against the basis article and quantity-times-price, notice before the due date, a demand 30 days after arrears and three demands past 90 days, and a five-year limitation following the Framework Act on Local Taxes, again editable on screen. Policyfile’s sample of fifteen policies (15.6 billion won) holds 3 normal, 1 note, 4 check, 1 problem and 6 improper with 25 findings (10 high, 11 medium, 4 low), its weakest policy P-04 at 36, and nine complete rows (6.07 billion won) at 100.0 A+. Dueline’s sample of seventeen notices (16,701,000 won) holds 2 normal, 1 note, 3 check, 4 problem and 7 improper with 26 findings (12, 9, 5), a 70.5 per cent collection rate, 3.54 million won in arrears and 1.3 million written off, its weakest row R-03 at 76, and nine complete rows (10.04 million won) at 100.0 A+. Neither tool judges a policy’s legality or merit, whether a levy was lawful or how it is accounted, neither stands in for an audit, an evaluation or discipline, and the authenticity of the original record and the receipt must be confirmed in the source system.')) + '</p>');

    /* 29. 2026-12-10 오후 이어서 — 재산등록·안전보건·의회 요구·정부포상 판정 네 점 */
    g.push('<h2 class="sec">29. ' + esc(L('2026-12-10 오후 이어서 — 재산등록·안전보건·의회 요구·정부포상 판정 네 점', 'Later the same afternoon — a property file, a safety year, a house request desk and an award list')) + '</h2>');
    g.push('<p class="body">' + esc(L('그날 오후에 이어 네 점을 더 걸어 전시장이 백아흔 점이 됐습니다. 넷 다 대장 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건이 섞인 표본은 61.3 C·71.8 C·72.1 C·84.2 B, 여덟 신호를 채운 표본은 네 도구 모두 100.0 A+입니다. 공직자 재산등록 대장(Declarline)은 최초·변동·퇴직의 세 기한과 재산 항목·증감 사유·심사·보완·공개·고지거부를 견주어 늦은 신고와 빈 자리를 행 번호로 짚고, 대상자별 완성도와 기한 여유를 막대로 보여 줍니다. 사업장 안전보건 대장(Safehold)은 위험성평가 365일·교육 12시간·위원회 4회·도급 180일·보호구 1년·사고 재발방지·기록 3년을 견주고 교육 네 칸과 위원회 네 칸을 놓은 분기 판을 그립니다. 의회 요구 대응(Floorbook)은 요구 한 건의 기한을 국회법 제128조의 열흘로 계산하고, 대장에서는 기한·담당·회신·근거·공개·연장·접수를 견주어 오늘 회신할 건과 연장 사유를 보고할 건을 가릅니다. 정부포상 추천(Laurel)은 훈격별 수공기간과 재포상 금지기간, 같은 공적, 징계, 심사, 증빙을 견주어 추천할 후보와 뺄 후보를 나눕니다. 넷 다 붙여넣은 대장을 어디로도 보내지 않습니다.', 'Four more that afternoon brought the gallery to one hundred and ninety. All four are static pages that judge a pasted ledger on eight signals and leave the order of repair: the mixed samples read 61.3 C, 71.8 C, 72.1 C and 84.2 B, and every complete sample 100.0 A+. Declarline weighs the three filing deadlines of a public servant’s property register with the items, reasons, review, correction, disclosure and refusal to notify, marking a late filing or a blank by row and drawing each person’s completeness and margin to the deadline. Safehold weighs a 365-day risk assessment, twelve hours of training, four committee meetings, a 180-day contractor check, yearly equipment inspection, prevention after every incident and three-year records, and draws a quarter board of four training and four committee cells. Floorbook times one request by the ten days of Article 128 of the National Assembly Act, and on a ledger weighs the deadline, owner, reply, basis, disclosure, extension and register to separate today’s replies from the extension to report. Laurel weighs years of service and the re-award interval by honour class with the same merit, discipline, review and evidence, and sorts the candidates to recommend from those to drop. None of them sends the pasted ledger anywhere.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Declarline', L('이 재산 신고, 기한 안인가', 'Is this declaration inside its deadline?'), L('등록대상 12·최초 등록 14·변동신고 16·퇴직자 신고 12·재산 항목 12·심사 12·보완·연장 10·공개·고지거부 12, 최초·변동·퇴직 세 기한과 공개 3월 말일은 공직자윤리법 기본값(기관 기준 우선) · 단위 시험 26 · 표본 61.3 C(12명·19열·지적 16, 높음 7·보통 8·낮음 1) · 기준안 12명 100.0 A+', 'Registrant 12, first registration 14, change 16, retirement 12, items 12, review 12, correction 10, disclosure 12; the three deadlines and the March disclosure date are Public Service Ethics Act defaults with institutional rules prevailing · 26 unit tests · sample 61.3 C (12 rows, 19 columns, 16 findings) · complete sample 100.0 A+')],
      ['Safehold', L('이 사업장, 네 번의 분기를 채웠나', 'Did this workplace fill four quarters?'), L('관리체계 12·위험성평가 16·안전보건교육 16·위원회 12·도급·용역 12·보호구·시설 10·사고·재발방지 12·기록·검토 10, 주기는 산업안전보건법 제24조·제29조·제36조와 중대재해처벌법 시행령 제4조 · 단위 시험 24 · 표본 71.8 C(12곳·20열·지적 16, 높음 5·보통 8·낮음 3, 309명) · 기준안 12곳 100.0 A+', 'Management 12, assessment 16, training 16, committee 12, contractors 12, equipment 10, incidents 12, records 10; cycles from Articles 24, 29 and 36 of the Occupational Safety and Health Act and Article 4 of the Serious Accidents decree · 24 unit tests · sample 71.8 C (12 sites, 20 columns, 16 findings) · complete sample 100.0 A+')],
      ['Floorbook', L('이 자료 요구, 열흘 안에', 'Is this request answered within ten days?'), L('요구 출처 10·기한 15·담당·협조 15·회신 20·근거 자료 10·공개·비공개 10·연장 10·접수 기록 10, 기한은 국회법 제128조제5항 10일과 지방자치법 제48조·제49조(과태료 500만원 이하) · 단위 시험 29 · 표본 72.1 C(12건·14열·지적 22, 높음 11·보통 7·낮음 4) · 기준안 6건 100.0 A+', 'Source 10, deadline 15, owner 15, reply 20, basis 10, disclosure 10, extension 10, register 10; deadlines from Article 128(5) of the National Assembly Act and Articles 48 and 49 of the Local Autonomy Act · 29 unit tests · sample 72.1 C (12 requests, 14 columns, 22 findings) · complete sample 100.0 A+')],
      ['Laurel', L('이 포상, 추천해도 되나', 'Should this award be recommended?'), L('대상·훈격 10·수공기간 20·재포상 기간 15·같은 공적 15·징계·결격 15·공적심사 10·추천서·증빙 10·접수 기록 5, 기준은 2026년도 정부포상업무지침·상훈법 제8조·정부표창 규정 제19조 · 단위 시험 27 · 표본 84.2 B(12명·16열·지적 17, 높음 10·보통 6·낮음 1) · 기준안 6명 100.0 A+', 'Candidate 10, service 20, re-award 15, same merit 15, discipline 15, review 10, evidence 10, register 5; the 2026 awards guidance, Article 8 of the Awards and Decorations Act and Article 19 of the Government Commendation Rules · 27 unit tests · sample 84.2 B (12 candidates, 16 columns, 17 findings) · complete sample 100.0 A+')],
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 각 도구가 화면에 적은 그대로입니다 — Declarline의 표본은 12명(최초·면제 4·변동 7·퇴직 1)에서 늦은 신고 5·기한 초과 0·보완 대기 1이고, 지적 16건(높음 7·보통 8·낮음 1)에 행 점수 평균 91.8·가장 낮은 행 5번 79.0점, 기한을 지킨 12명이 100.0 A+입니다. Safehold의 표본은 12곳 309명에서 평가 초과 3·교육 부족 4·위원회 0회 1·사고 5건 중 조치 없음 1이고, 지적 16건(높음 5·보통 8·낮음 3)에 행 점수 평균 89.9·가장 낮은 3번 74.0점, 주기를 지킨 12곳이 100.0 A+입니다. Floorbook의 표본은 12건에서 완료 2·진행 2·임박 2·지연 6이고, 지적 22건(높음 11·보통 7·낮음 4)에 가장 낮은 건 72점, 기한 안 6건이 100.0 A+입니다. Laurel의 표본은 12명에서 적합 2·보완 5·추천 제한 2·재포상 제한 2·심사 전 1이고, 지적 17건(높음 10·보통 6·낮음 1)에 가장 낮은 후보 60점, 기준을 갖춘 6명이 100.0 A+입니다. 네 도구 모두 기한·주기·기준의 적법성이나 포상 여부, 담당자의 책임을 판정하지 않고 감사·심사·징계를 대신하지 않으며, 원본 대장과 증거는 원 시스템에서 확인해야 합니다.', 'The basis is what each tool states on screen — Declarline’s twelve people (4 first or exempt, 7 changed, 1 retired) hold 5 late filings, none overdue and 1 awaiting correction with 16 findings (7 high, 8 medium, 1 low), an average row of 91.8 and its weakest row 5 at 79.0, while the twelve who kept their deadlines read 100.0 A+. Safehold’s twelve sites (309 people) hold 3 assessments overdue, 4 short of training, 1 with no committee and 1 of 5 incidents without a measure, 16 findings (5, 8, 3), an average row of 89.9 and its weakest site 3 at 74.0, with the twelve that kept their cycles at 100.0 A+. Floorbook’s twelve requests hold 2 complete, 2 in progress, 2 imminent and 6 late, 22 findings (11, 7, 4), its weakest request 72, and the six inside their deadline at 100.0 A+. Laurel’s twelve candidates hold 2 suitable, 5 to complete, 2 restricted, 2 re-award restricted and 1 pre-review, 17 findings (10, 6, 1), its weakest candidate 60, and the six meeting the conditions at 100.0 A+. None of the four decides whether a deadline, cycle or condition was lawful, whether an award should be made or who is responsible, none stands in for an audit, a review or discipline, and the original ledger and evidence must be confirmed in the source system.')) + '</p>');

    /* 30. 2026-12-10 저녁 — 소송 사건대장·인사 발령대장 판정 두 점 */
    g.push('<h2 class="sec">30. ' + esc(L('2026-12-10 저녁 — 소송 사건대장·인사 발령대장 판정 두 점', 'That evening — a litigation register and an appointments register')) + '</h2>');
    g.push('<p class="body">' + esc(L('그날 저녁 두 점을 더 걸어 전시장이 백아흔두 점이 됐습니다. 두 점은 기관이 이미 쓰고 있는 대장 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이고, 요건이 어긋난 표본은 71.9 C·77.0 B, 여덟 신호를 채운 표본은 둘 다 100.0 A+입니다. 소송·심판 사건대장 점검(Docket)은 사건 등록·답변 기한·기일 진행·증거·판결·상소·확정·이행·종결·기록을 견주어, 답변서 기한이 지난 사건, 기일 뒤 스물여드레 날이 지나도록 진행이 멈춘 사건, 상소 여부가 비어 있는 사건, 확정됐는데 판결금을 받지 못한 사건을 행 번호로 짚고 접수·송달·답변·기일·증거·판결·상소·종결 여덟 칸의 단계 판을 그립니다. 인사·발령 대장 점검(Orderline)은 신규 채용자의 시보 1년·6개월에 시보 중 걸친 휴직일수를 더해 종료일을 검산하고, 정규임용·승진·전보·복직·인계의 순서가 어긋난 사람을 행 번호로 짚어 임용·시보·정규·승진·전보·휴직·퇴직 일곱 칸의 단계 판을 그립니다. 둘 다 붙여넣은 대장을 어디로도 보내지 않습니다.', 'Two more that evening brought the gallery to one hundred and ninety-two. Both are static pages that judge a pasted register on eight signals and leave the order of repair: the mixed samples read 71.9 C and 77.0 B, and both complete samples 100.0 A+. Docket weighs a litigation register on registration, the thirty-day answer, hearings, evidence, judgment, the fortnight to appeal, finality and performance, closure and records, marks by row the case whose answer is late, the case stopped twenty-eight days after a hearing, the case whose appeal position is blank and the case confirmed but never paid, and draws a stage board of filed, served, answered, hearing, evidence, judgment, appeal and closure. Orderline adds the days of leave that fall inside probation to its one year or six months, checks the end date, marks by row the person whose regular appointment, promotion, transfer, return or handover is out of order, and draws a stage board of hired, probation, regular, promotion, transfer, leave and retirement. Neither sends the pasted register anywhere.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:17%"><col style="width:30%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Docket', L('이 소송, 기한을 넘겼나', 'Did this case pass its deadline?'), L('사건 등록 12·답변 기한 16·기일 진행 12·증거 10·판결 14·상소 14·확정·이행 12·종결·기록 10, 기한은 민사소송법 제256조 30일·제396조·제425조 2주·제444조 1주·제470조 2주(민법 제157조·제161조) · 단위 시험 21 · 표본 71.9 C(12건·22열·지적 17, 높음 5·보통 8·낮음 4) · 기준안 12건 100.0 A+', 'Registration 12, answer 16, hearings 12, evidence 10, judgment 14, appeal 14, finality 12, closure 10; the periods are Articles 256 (thirty days), 396 and 425 (two weeks), 444 (one week) and 470 (two weeks) of the Civil Procedure Act with Articles 157 and 161 of the Civil Act · 21 unit tests · sample 71.9 C (12 cases, 22 columns, 17 findings) · complete sample 100.0 A+')],
      ['Orderline', L('이 발령, 순서가 맞나', 'Is this appointment in order?'), L('기재 12·시보 16·정규임용 10·승진 14·전보·겸직 12·휴직·복직 14·퇴직·인계 14·기록·보존 8, 시보는 국가공무원법 제29조(5급 1년·6급 이하 6개월, 휴직·직위해제·정직·감봉 기간 제외) · 단위 시험 22 · 표본 77.0 B(12명·22열·지적 17, 높음 9·보통 6·낮음 2) · 기준안 12명 100.0 A+', 'Identity 12, probation 16, regular appointment 10, promotion 14, transfer 12, leave and return 14, retirement 14, records 8; probation from Article 29 of the State Public Officials Act (a year at grade 5, six months at grade 6 and below, excluding leave, suspension and disciplinary periods) · 22 unit tests · sample 77.0 B (12 people, 22 columns, 17 findings) · complete sample 100.0 A+')],
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 두 도구가 화면에 적은 그대로입니다 — Docket의 표본은 12건(청구금액 합계 2억 8,700만원)에서 답변 기한 초과 1·상소 미기재 1·판결금 미회수 3이고, 지적 17건(높음 5·보통 8·낮음 4)에 행 점수 평균 91.3·가장 낮은 행 2번 87.0점, 기한과 진행을 지킨 12건이 100.0 A+입니다. Orderline의 표본은 12명(신규 채용 11명·퇴직 3명)에서 시보 미달 4·정규임용 없음 2·복직 없음 1·인계 미비 2이고, 지적 17건(높음 9·보통 6·낮음 2)에 평균 시보 189일·행 점수 평균 90.1·가장 낮은 6번 78.0점, 순서를 지킨 12명이 100.0 A+입니다. 둘 다 승패·법률 판단이나 임용의 적법성·징계와 승진의 타당성·담당자의 책임을 판정하지 않고 법률 자문·인사위원회 심의·감사를 대신하지 않으며, 원본 대장과 증빙은 원 시스템에서 확인해야 합니다.', 'The basis is what each tool states on screen — Docket’s twelve cases (claims of 287 million won) hold one answer overdue, one appeal unrecorded and three payments outstanding with 17 findings (5 high, 8 medium, 4 low), an average row of 91.3 and its weakest case 2 at 87.0, while the twelve that kept their deadlines and hearings read 100.0 A+. Orderline’s twelve people (11 new recruits, 3 retirements) hold four short of probation, two with no regular appointment, one with no return and two without handover, 17 findings (9, 6, 2), average probation 189 days, an average row of 90.1 and its weakest person 6 at 78.0, with the twelve in order at 100.0 A+. Neither predicts a win, judges the law, the lawfulness of an appointment, the justification of discipline or promotion or an officer’s responsibility, nor stands in for legal advice, a personnel committee or an audit, and the original register and evidence must be confirmed in the source system.')) + '</p>');


    /* 31. 2026-12-10 밤 — 차량 운행일지·초과근무·근무성적평정·시설물 안전점검 판정 네 점 */
    g.push('<h2 class="sec">31. ' + esc(L('2026-12-10 밤 — 차량 운행일지·초과근무·근무성적평정·시설물 안전점검 판정 네 점', 'That night — a car log, overtime hours, a rating register and a facility register')) + '</h2>');
    g.push('<p class="body">' + esc(L('그날 밤 네 점을 더 걸어 전시장이 백아흔여섯 점이 됐습니다. 넷 다 기관이 이미 쓰고 있는 대장 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이며, 요건이 어긋난 표본은 71.5 C·71.1 C·78.4 B·72.0 C, 여덟 신호를 채운 표본은 넷 다 100.0 A+입니다. 공무용 차량 운행일지 점검(Fleetbook)은 계기판의 전일·금일 누계 차이를 적어 넣은 운행거리와 견주고 같은 차의 시간 겹침·도착이 앞선 시각·휴일 무용무·사적 표기·사고 미정비·월 마감 지연을 행 번호로 짚습니다. 초과근무 인정시간 검산(Afterhours)은 평일 1시간 공제·토요일과 공휴일 전액·1시간 미만 제외로 다시 세어 신고값과 1시간 넘게 벌어지면 지적하고, 그 달 57시간을 넘은 사람·달을 막대 위에 표시합니다. 근무성적평정 분포 점검(Ratingline)은 평가단위마다 최상위 20퍼센트·최하위 10퍼센트를 넘었는지와 평가자·공개·이의·위원회 확정의 빈 자리를 함께 봅니다. 시설물 안전점검 기한 점검(Structcheck)은 등급과 종류로 정기·정밀·진단·성능평가의 다음 기한을 계산해 오늘을 넘긴 칸을 붉게 표시합니다. 넷 다 붙여넣은 대장을 어디로도 보내지 않습니다.', 'Four more that night brought the gallery to one hundred and ninety-six. Each is a static page that judges one pasted register on eight signals and leaves the order of repair: the mixed samples read 71.5 C, 71.1 C, 78.4 B and 72.0 C, and all four complete samples 100.0 A+. Fleetbook sets the odometer difference against the distance written in the log and marks by row the same car in two places at once, an arrival before its departure, a holiday trip with no purpose, a private note, an unrepaired incident and a late monthly close. Afterhours recounts the hours by the rule — an hour off a weekday, the whole of a Saturday or holiday, nothing under an hour — flags a gap of more than an hour, and marks on the bar each person-month past 57 hours. Ratingline reads each unit against the top 20 per cent and bottom 10 per cent together with the blanks in rater, disclosure, objection and committee confirmation. Structcheck computes the next periodic, detailed, diagnosis and evaluation deadline from each facility’s grade and kind and paints in red every cell past today. None sends the pasted register anywhere.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:16%"><col style="width:31%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Fleetbook', L('이 운행일지, 끝까지 맞나', 'Does this month of driving add up?'), L('차량·일자 12·배차·확인 12·운행시간 14·거리·누계 16·유류 10·용무·공용성 14·월 마감 12·정비·사고 10, 근거는 「공무용 차량 관리 규정」 제10조·제11조(사적 사용 금지·매년 1월 31일 정수와 운영 현황 공개)와 기관 예규 서식, 마감 기본값 다음 달 5일 · 단위 시험 26 · 표본 71.5 C(12행·23열·지적 17, 높음 9·보통 6·낮음 2, 행 평균 92.1·최저 88.0) · 기준안 12행 100.0 A+', 'Vehicle and date 12, dispatch and sign-off 12, running time 14, distance 16, fuel 10, purpose 14, monthly close 12, maintenance 10; Article 10 and 11 of the Official Vehicle Management Regulation (no private use; the fleet reported and published by 31 January) with the agency form and the fifth of the next month as the closing date · 26 unit tests · sample 71.5 C (12 rows, 23 columns, 17 findings) · complete sample 100.0 A+')],
      ['Afterhours', L('이 한 달, 57시간을 넘었나', 'Did this month pass 57 hours?'), L('대상·일자 10·근무명령 14·실근무 12·인정 산식 16·하루 합계 12·월 57시간 16·평일·휴일 8·마감·정산 12, 근거는 「공무원수당 등에 관한 규정」 제15조제1항·제5항제2호·제4항·제7항(평일 1시간 공제·휴일 전액·월 57시간, 2026-10-01 하루 4시간 상한 폐지) · 단위 시험 26 · 표본 71.1 C(17행·3명·지적 12, 높음 5·보통 5·낮음 2, 신고 105.5 vs 산식 91.5시간, 57시간 초과 1건 68.5시간) · 기준안 100.0 A+', 'Subject 10, work order 14, hours worked 12, the counting rule 16, daily total 12, the 57-hour month 16, weekday and holiday 8, close 12; Article 15(1), 15(5)(2), 15(4) and 15(7) of the Public Officials’ Allowances Regulation (an hour off a weekday, the whole of a holiday, 57 hours a month, the four-hour daily ceiling abolished on 1 October 2026) · 26 unit tests · sample 71.1 C (17 rows, 3 people, 12 findings; 105.5 declared against 91.5 recounted; one month at 68.5 hours) · complete sample 100.0 A+')],
      ['Ratingline', L('이 근평, 분포를 넘었나', 'Did this rating break its distribution?'), L('대상·평가단위 12·평가자·확인자 12·성과목표·면담 10·평정 시기 12·등급 분포 18·평정점수 12·공개·이의 12·위원회·확정 12, 근거는 「공무원 성과평가 등에 관한 규정」 제16조제3항·제18조제5항(20/10 분포)·제14조제3항·제18조제4항(70점 만점)·제13조·제17조제1항·제21조·제18조제2항·제15조 · 단위 시험 25 · 표본 78.4 B(16명·단위 3곳·지적 16, 높음 10·보통 5·낮음 1, 최상위 초과 1개 단위·최하위 초과 1개 단위·이의 미결 1, 평정점수 평균 59.8/70) · 기준안 16명 100.0 A+', 'Subject 12, rater 12, goals 10, period 12, distribution 18, score 12, disclosure 12, committee 12; Articles 16(3) and 18(5) (the 20/10 spread), 14(3), 18(4) (70 points), 13, 17(1), 21, 18(2) and 15 of the Regulation on Public Officials’ Performance Evaluation · 25 unit tests · sample 78.4 B (16 people, 3 units, 16 findings; one unit over the top ratio, one over the bottom, one objection undecided; average rating 59.8 of 70) · complete sample 100.0 A+')],
      ['Structcheck', L('이 시설, 기한이 지났나', 'Is this facility past its inspection date?'), L('시설 등록 14·정기안전점검 16·정밀안전점검 18·정밀안전진단 12·성능평가 10·결과·등급 12·조치 12·기록·공개 6, 근거는 「시설물의 안전 및 유지관리에 관한 특별법 시행령」 별표 3(정기 반기 1회·D·E 연 3회, 정밀 4·3·2년과 3·2·1년, 진단 6·5·4년, 성능평가 5년)와 법 제67조 과태료 · 단위 시험 24 · 표본 72.0 C(14곳·1종 3곳·지적 16, 높음 8·보통 4·낮음 4, 정밀점검 경과 6곳·성능평가 3곳·보수 기록 없음 3곳) · 기준안 14곳 100.0 A+', 'Registration 14, periodic 16, detailed 18, diagnosis 12, evaluation 10, findings 12, remedy 12, records 6; Table 3 of the Enforcement Decree of the Special Act on Facility Safety (a periodic inspection each half year, three a year at D or E; detailed 4·3·2 and 3·2·1 years; diagnosis 6·5·4 years; evaluation every 5 years) and Article 67’s fines · 24 unit tests · sample 72.0 C (14 facilities, 16 findings; 6 detailed inspections overdue, 3 evaluations, 3 without a repair record) · complete sample 100.0 A+')],
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 네 도구가 화면에 적은 그대로입니다 — Fleetbook의 표본은 12행(차량 2대, 운행거리 합 592km)에서 시간 겹침 2·용무 빈 2·거리 불일치 2·운전자 없음 1·사고 미정비 1, 마감일 없음 3·마감 5일 초과 3이고, 지적 17건(높음 9·보통 6·낮음 2)에 행 평균 92.1·가장 낮은 12가3456 2026-11-03 88.0점, 끝까지 맞는 12행이 100.0 A+입니다. Afterhours의 표본은 17행(3명)에서 시간 겹침 2·명령 지연 1·57시간 초과 1건(68.5시간)·산식과 다른 14행이고, 지적 12건(높음 5·보통 5·낮음 2)에 행 평균 92.6·가장 낮은 김민지 2026-11-07 88.0점, 산식대로 센 표본이 100.0 A+입니다. Ratingline의 표본은 16명·단위 3곳에서 최상위 초과 1개 단위(6명 중 2명, 허용 1명)·최하위 초과 1개 단위(5명 중 2명)·이의 미결 1·최종등급 미확정 1이고, 지적 16건(높음 10·보통 5·낮음 1)에 행 평균 91.8·가장 낮은 13번 85.0점, 바로 선 16명이 100.0 A+입니다. Structcheck의 표본은 14곳(1종 3곳·건축물 7곳)에서 정밀점검 기한 경과 6곳·성능평가 3곳·보수 기록 없음 3곳·진단 경과 2곳·안전등급 없음 1곳이고, 지적 16건(높음 8·보통 4·낮음 4)에 시설 평균 90.6·가장 낮은 8번 저수지 77.0점, 기한을 지킨 14곳이 100.0 A+입니다. 넷 다 사적 사용·부정 수령·개인의 근무성적·시설의 안전을 새로 판정하지 않고 담당자의 책임을 묻지 않으며 감사·징계·인사위원회·점검기관의 판정을 대신하지 않습니다. 단위 시험 26·26·25·24는 네 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 모두 통과한 기록이고, 원본 대장과 증빙은 원 시스템에서 확인해야 합니다.', 'The basis is what each tool states on screen — Fleetbook’s twelve rows (two cars, 592 km) hold 2 overlapping trips, 2 blank purposes, 2 distance mismatches, 1 without a driver, 1 unrepaired incident, 3 with no close and 3 closed late, 17 findings (9 high, 6 medium, 2 low), an average row of 92.1 and its weakest 12가3456 on 3 November at 88.0, with the twelve rows that add up at 100.0 A+. Afterhours’ seventeen rows (three people) hold 2 overlapping shifts, 1 late order, one month at 68.5 hours and 14 rows off the rule, 12 findings (5, 5, 2), an average row of 92.6 and its weakest 김민지 on 7 November at 88.0, with the sample counted by the rule at 100.0 A+. Ratingline’s sixteen people in three units hold one unit over the top ratio (two of six, one allowed), one over the bottom (two of five), one objection undecided and one final grade unconfirmed, 16 findings (10, 5, 1), an average row of 91.8 and its weakest row 13 at 85.0, with the sixteen in order at 100.0 A+. Structcheck’s fourteen facilities (three class-1 works, seven buildings) hold 6 detailed inspections overdue, 3 evaluations, 3 without a repair record, 2 diagnoses overdue and 1 with no grade, 16 findings (8, 4, 4), an average facility of 90.6 and its weakest No. 8 at 77.0, with the fourteen that keep their dates at 100.0 A+. None judges private use, a false claim, a person’s performance or a facility’s safety anew, none assigns responsibility, and none stands in for an audit, discipline, a personnel committee or the inspector. The unit suites of 26, 26, 25 and 24 were run here on Node 22 with vitest from the four repositories and all passed, and the original registers and evidence must be confirmed in the source system.')) + '</p>');


    /* 32. 2026-12-10 밤 이어서 — 공개채용 절차·퇴직공직자 취업심사 판정 두 점 */
    g.push('<h2 class="sec">32. ' + esc(L('2026-12-10 밤 이어서 — 공개채용 절차·퇴직공직자 취업심사 판정 두 점', 'Later that night — a recruitment register and a post-retirement employment register')) + '</h2>');
    g.push('<p class="body">' + esc(L('같은 밤에 두 점을 더 걸어 전시장이 백아흔여덟 점이 됐습니다. 두 점 모두 사람이 사람을 뽑고 내보낸 뒤에 남는 대장을 여덟 신호로 판정하는 정적 페이지이며, 요건이 어긋난 표본은 75.7 B·75.0 B, 여덟 신호를 채운 표본은 둘 다 100.0 A+입니다. 공개채용 절차 점검(Hireline)은 시험일 20일 전(경력경쟁은 접수 마감 10일 전) 공고, 매체와 시험과목·배점·발표 시기·접수 기한, 임용 전 결격 확인, 직급별 응시수수료, 접수·시험·발표·면접의 순서, 면접위원 2명(5급은 3명) 이상과 외부위원 절반, 선발·응시·합격 인원, 합격 발표 뒤의 임용과 2년 안의 유예, 시험위원 서약을 봅니다. 퇴직공직자 취업심사 점검(Revolvingline)은 퇴직일부터 3년의 취업제한과 퇴직 전 5년 부서 업무, 취업개시 30일 전 확인·승인, 2급 이상의 기관 단위 판단, 심사 결정과 결정일, 제한·불승인 뒤의 취업, 기관업무기준 대상자의 2년 업무취급과 업무내역서, 취업일부터 1개월 안의 신고를 봅니다. 둘 다 붙여넣은 대장을 어디로도 보내지 않고, 누구를 뽑을지·취업을 승인할지를 정하지 않습니다.', 'Two more that same night brought the gallery to one hundred and ninety-eight. Both are static pages that judge, on eight signals, the register left behind when one person hires another and when a public servant leaves; the mixed samples read 75.7 B and 75.0 B, and both complete samples 100.0 A+. Hireline reads the posting twenty days before the test (ten before the closing date for experience-based recruitment), the medium, subjects, marks, result date and application window, the disqualification check before appointment, the fee by grade, the order of application, test, result and interview, a panel of two (three for grade 5 and above) with half from outside, the places, applicants and passes, an appointment after the result and a deferral within two years, and the examiners’ pledge. Revolvingline reads the three-year restriction and the previous five years’ division work, the review or approval thirty days before starting, the institution-level basis for grade 2 and above, the decision and its date, employment after a restriction or refusal, two years of restricted duties and a duty log for institutional-work subjects, and a report within one month of starting. Neither sends the pasted register anywhere, and neither decides whom to hire or whether to approve a job.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:16%"><col style="width:31%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Hireline', L('이 채용, 순서를 지켰나', 'Was this hire run in order?'), L('공고 시기 16·공고 내용 10·응시자격·수수료 12·접수·전형 순서 12·면접위원 16·선발·합격 14·임용·유예 12·기록·서약 8, 근거는 「공무원임용시험령」 제47조(20일·10일)·제13조제1항·제2항(위원 2명·5급 3명·절반 외부·서약)·제35조제1항(수수료), 국가공무원법 제33조·제34조(결격), 공무원임용령 제13조의2제1항(유예 2년) · 단위 시험 30 · 표본 75.7 B(12건·24항목·지적 17, 높음 6·보통 7·낮음 4, 행 평균 93.1·최저 2번 86.0) · 기준안 12건 100.0 A+', 'Posting date 16, content 10, eligibility and fee 12, stage order 12, panel 16, selection 14, appointment 12, records 8; Article 47 (twenty and ten days), 13(1) and 13(2) (two examiners, three at grade 5, half from outside, the pledge) and 35(1) (fees) of the Public Officials Appointment Test Act, Articles 33 and 34 of the State Public Officials Act (disqualifications) and Article 13-2(1) of the Appointment Decree (a two-year deferral) · 30 unit tests · sample 75.7 B (12 rows, 24 columns, 17 findings, 6 high, 7 medium, 4 low) · complete sample 100.0 A+')],
      ['Revolvingline', L('이 취업, 심사를 거쳤나', 'Did this job pass review?'), L('대상·기록 12·취업제한 기간 16·사전 심사 16·업무 관련성 14·심사 결정 14·업무취급 제한 10·신고·공시 10·기록·공개 8, 근거는 「공직자윤리법」 제17조제1항~제3항(퇴직 후 3년·퇴직 전 5년·2급 이상 기관 기준)·제18조(30일 전 확인·승인)·제18조의2제2항(2년 업무취급)·제18조의3(업무내역서)·제19조의4제2항(1개월 신고)·제19조(해임 요구)·제29조(2년 이하 징역·2천만원 이하 벌금) · 단위 시험 30 · 표본 75.0 B(12명·18열·지적 16, 높음 6·보통 9·낮음 1, 신청 여유 최솟값 -21일, 행 평균 91.6·최저 12번 77.0) · 기준안 12명 100.0 A+', 'Subject and record 12, restriction 16, prior review 16, relevance 14, decision 14, restricted duties 10, reporting 10, records 8; Article 17(1)–(3) of the Public Service Ethics Act (three years, the previous five, the institution for grade 2), 18 (review thirty days ahead), 18-2(2) (two years of restricted duties), 18-3 (duty log), 19-4(2) (a report within a month), 19 (dismissal) and 29 (up to two years or twenty million won) · 30 unit tests · sample 75.0 B (12 people, 18 columns, 16 findings, 6 high, 9 medium, 1 low) · complete sample 100.0 A+')],
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 두 도구가 화면에 적은 그대로입니다 — Hireline의 표본은 12건(채용구분 2갈래, 선발 26명·응시 421명·합격 26명)에서 공고 미달 1·위원 미달 1·수수료 불일치 1·결격 미확인 1·합격 초과 1·임용 순서 1·유예 초과 1이고, 지적 17건(높음 6·보통 7·낮음 4)에 공고 시기 13.3/16·공고 내용 5.8/10·기록·서약 5.3/8, 행 평균 93.1·가장 낮은 2번 “행정” 86.0점, 공고와 전형 순서를 지킨 12건이 100.0 A+입니다. Revolvingline의 표본은 12명(판단기준 2갈래, 심사대상기관 취업 11명·신청 10명)에서 신청 누락 1·제한 뒤 취업 1·퇴직 전 취업 2·취업 뒤 결정 2·신고 누락 2이고, 지적 16건(높음 6·보통 9·낮음 1)에 사전 심사 6.7/16·심사 결정 8.2/14·취업제한 기간 13.3/16, 신청 여유 최솟값 -21일, 행 평균 91.6·가장 낮은 12번 “임수빈” 77.0점, 심사와 기간을 지킨 12명이 100.0 A+입니다. 둘 다 누구를 뽑을지, 응시자 개인의 자격을 어떻게 볼지, 취업 승인·불승인의 당부와 개인의 책임을 정하지 않고 감사·인사 처분·공직자윤리위원회 심사를 대신하지 않습니다. 단위 시험 30·30은 두 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 모두 통과한 기록이고, 원본 대장과 증빙은 원 시스템에서 확인해야 합니다.', 'The basis is what each tool states on screen — Hireline’s twelve rows (two recruitment types, 26 places, 421 applicants, 26 passes) hold one late posting, one short panel, one wrong fee, one missing disqualification check, one pass over the places, one appointment out of order and one deferral past its term: 17 findings (6 high, 7 medium, 4 low), with the posting date at 13.3 of 16, content 5.8 of 10 and records 5.3 of 8, an average row of 93.1 and its weakest row 2 at 86.0, while the twelve in order read 100.0 A+. Revolvingline’s twelve people (two bases, eleven employed at restricted bodies, ten applications) hold one missing application, one job taken after a restriction, two taken before retirement, two decisions dated after the start and two missing reports: 16 findings (6, 9, 1), with prior review at 6.7 of 16, the decision at 8.2 of 14 and the restriction at 13.3 of 16, a shortest lead of −21 days, an average row of 91.6 and its weakest row 12 at 77.0, while the twelve in order read 100.0 A+. Neither decides whom to hire, how to judge an applicant, whether a job should be approved or who is responsible, and neither stands in for an audit, a personnel action or the ethics committee. The unit suites of 30 and 30 were cloned and run here on Node 22 with vitest and all passed, and the original registers must be confirmed in the source system.')) + '</p>');


    /* 33. 2026-12-10 밤 마지막 — 청사 에너지·온실가스 대장과 보수 지급 대장 판정 두 점 */
    g.push('<h2 class="sec">33. ' + esc(L('2026-12-10 밤 마지막 — 청사 에너지·온실가스와 보수 지급 대장 판정 두 점', 'Closing the night — a building energy register and a payroll register')) + '</h2>');
    g.push('<p class="body">' + esc(L('그 밤의 마지막 두 점을 더 걸어 전시장이 이백 점이 됐습니다. 둘 다 기관이 매달 쓰는 대장 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이며, 요건이 어긋난 표본은 75.2 B·80.3 B, 여덟 신호를 채운 표본은 둘 다 100.0 A+입니다. 청사 에너지·온실가스 대장 판정(Carbonline)은 전력·도시가스·유류를 tCO2e와 원단위로 환산해 전년 대비 감축률을 목표와 견주고, 2026년 11월 30일 시행된 개정 기준(난방 평균 20℃ 이하·냉방 평균 26℃ 이상)으로 동·하절기 실내온도를 봅니다. 추진계획 1월 31일·추진실적 3월 31일·자체위원회 2회·에너지지킴이·AMI·옥외광고 소등·승강기 운행까지 여덟 신호에 나눠, 보고가 밀린 건물과 기준을 벗어난 건물을 행 번호로 짚습니다. 보수 지급 대장 검산(Payline)은 정근수당이 1·7월에만 나가는지, 명절휴가비가 월봉급액의 60%인지, 시간외근무가 월 57시간을 넘지 않고 봉급기준액의 209분의 1의 150%로 계산됐는지, 연금 9%·건강보험 3.595%·장기요양 13.14%·지방소득세 10%가 공제합계와 맞는지, 실지급액이 지급합계에서 공제합계를 뺀 값인지, 토·공휴일을 피했는지, 명세를 교부하고 다음 달 10일까지 신고했는지를 셉니다. 둘 다 붙여넣은 대장을 어디로도 보내지 않습니다.', 'Two more that night brought the gallery to two hundred. Each is a static page that judges one monthly register on eight signals and leaves the order of repair: the mixed samples read 75.2 B and 80.3 B, and both complete samples 100.0 A+. Carbonline converts electricity, city gas and oil into tCO2e and intensity, sets the year-on-year cut against the target, and reads winter and summer room temperatures against the amendment in force on 30 November 2026 — heating at 20 °C or below, cooling at 26 °C or above — splitting the plan by 31 January, the report by 31 March, two committee meetings, an energy keeper, an AMI meter, outdoor advertising switched off and the lift rule across eight signals so that a late report or a building off its limits is marked by row. Payline checks whether the long-service allowance left only in January and July, whether the holiday bonus is 60 per cent of the monthly salary, whether overtime stays within 57 hours a month at 150 per cent of one two-hundred-and-ninth of the salary base, whether pension at 9 per cent, health insurance at 3.595 per cent, long-term care at 13.14 per cent of that and local income tax at 10 per cent add to the deduction total, whether net pay is the total less deductions, whether Saturdays and holidays were avoided, and whether the statement was issued and the withholding filed by the tenth of the next month. Neither sends the pasted register anywhere.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:16%"><col style="width:31%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Carbonline', L('이 대장, 목표와 기준 안에 있나', 'Does this register hold its target and its thermostat?'), L('건물 등록 12·사용량 기록 14·배출량·원단위 14·감축 목표 16·적정 실내온도 14·개인난방기 8·조명·승강기 10·추진체계·보고 12, 근거는 「공공기관 에너지이용 합리화 추진에 관한 규정」 제14조(난방 20℃ 이하·냉방 26℃ 이상, 2026-11-30 개정)·제21조(계획 1.31·실적 3.31)·제4조(위원회·지킴이)·제12조(옥외광고 소등)·제15조(승강기)·제15조의2(AMI), 계수 0.433·2.176·2.582kgCO2e · 단위 시험 20 · 표본 75.2 B(12동·24열·지적 20, 높음 8·보통 9·낮음 3, 총배출 5,347.9 tCO2e·연면적 102,600㎡·건물 평균 94.2) · 기준안 12동 100.0 A+', 'Registration 12, consumption 14, emissions and intensity 14, target 16, indoor temperature 14, personal heaters 8, lighting and lifts 10, governance and reporting 12; Articles 14 (20 °C heating, 26 °C cooling, amended on 30 November 2026), 21 (plan by 31 January, report by 31 March), 4, 12, 15 and 15-2 of the Regulation on the Rational Use of Energy in Public Institutions, with factors of 0.433, 2.176 and 2.582 kgCO2e · 20 unit tests · sample 75.2 B (12 buildings, 24 columns, 20 findings; 5,347.9 tCO2e over 102,600 m²; average building 94.2) · complete sample 100.0 A+')],
      ['Payline', L('이 급여대장, 산식과 합계가 맞나', 'Do the formula and the totals add up?'), L('명세 등록 12·봉급·호봉 12·수당 산식 18·초과근무 16·공제 산식 16·실지급액 12·지급일 8·명세·신고 6, 근거는 「공무원수당 등에 관한 규정」 제7조(정근수당 1·7월 10~50%)·제18조의3(명절휴가비 60%·식비 14만·가족수당)·제15조(209분의 1의 150%·월 57시간)·「공무원보수규정」 제20조(토·공휴일 전일 지급)·「소득세법」(다음 달 10일 원천징수), 요율 연금 9%·건강보험 3.595%·장기요양 13.14%·지방소득세 10% · 단위 시험 21 · 표본 80.3 B(9명·28열·지적 12, 높음 6·보통 6·낮음 0, 지급 32,065,500원·공제율 12.2%·행 평균 96.0) · 기준안 9명 100.0 A+', 'Statement 12, salary and step 12, allowances 18, overtime 16, deductions 16, net pay 12, pay date 8, filing 6; Articles 7 (a January and July allowance of 10 to 50 per cent), 18-3 (a 60 per cent holiday bonus, 140,000 won of meals, family allowances) and 15 (150 per cent of a two-hundred-and-ninth, 57 hours a month) of the Public Officials’ Allowances Regulation, Article 20 of the Remuneration Regulation and the Income Tax Act, at 9, 3.595, 13.14 and 10 per cent · 21 unit tests · sample 80.3 B (9 people, 28 columns, 12 findings; 32,065,500 won paid; 12.2 per cent deducted; average row 96.0) · complete sample 100.0 A+')],
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 두 도구가 화면에 적은 그대로입니다 — Carbonline의 표본은 12동(연면적 합 102,600㎡)에서 배출 증가 3동·감축목표 미달 2동·동절기 초과 1동·하절기 미달 1동·개인난방기 1동·연면적 빔 1동·원단위 초과 2동·위원회 미달 1동·계획 지연 2동·실적 지연 1동·온도 기록 빔 4동·옥외광고 1동·AMI 없음 2동·지킴이 없음 1동·승강기 1동이고, 지적 20건(높음 8·보통 9·낮음 3)에 건물 평균 94.2·가장 낮은 6번 별관 89.0점, 기준을 지킨 12동이 100.0 A+입니다. Payline의 표본은 9명에서 실지급 어긋남 2건·1·7월 아님 정근수당 1건·57시간 초과 1건(62.0시간)·공제합계 불일치 1건·신고 기한 초과 2건·연금 9% 어긋남 1건·토요일 지급 2건·수당 산식 어긋남 1건·신고일 빔 2건·명절 아닌 달 휴가비 1건·명세 미교부 1건·호봉 범위 밖 1건이고, 지적 12건(높음 6·보통 6·낮음 0)에 행 평균 96.0, 산식과 합계를 지킨 9명이 100.0 A+입니다. 둘 다 건물의 에너지 효율이나 실제 지급액을 새로 확정하지 않고, 감사·평가를 대신하지 않으며, 원본 대장과 증빙은 원 시스템에서 확인해야 합니다. 단위 시험 20·21은 두 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 41건 모두 통과한 기록입니다.', 'The basis is what each tool states on screen — Carbonline’s twelve buildings (102,600 m² in all) hold 3 with rising emissions, 2 short of target, 1 past the winter limit, 1 short of the summer one, 1 with a personal heater, 1 with no floor area, 2 over the intensity limit, 1 short of its committee, 2 with a late plan, 1 with a late report, 4 with no temperature reading, 1 with advertising lit, 2 without an AMI meter, 1 without a keeper and 1 off the lift rule: 20 findings (8 high, 9 medium, 3 low), an average building of 94.2 and its weakest No. 6 at 89.0, with the twelve in order at 100.0 A+. Payline’s nine people hold 2 net pays that do not add, 1 long-service allowance outside January and July, 1 month at 62.0 hours, 1 deduction total that does not add, 2 late filings, 1 pension off 9 per cent, 2 Saturday payments, 1 allowance off its formula, 2 with no filing date, 1 holiday bonus in the wrong month, 1 with no statement and 1 step outside the range: 12 findings (6, 6, none), an average row of 96.0, and the nine in order at 100.0 A+. Neither tool fixes a building’s efficiency or what should have been paid, neither stands in for an audit or an evaluation, and the original registers and evidence must be confirmed in the source system. The unit suites of 20 and 21 were run here on Node 22 with vitest from the two repositories, all 41 passing.')) + '</p>');


    /* 34. 2026-12-10 밤을 닫으며 — 우편·등기 발송 대장과 행정정보 공동이용 대장 판정 두 점 */
    g.push('<h2 class="sec">34. ' + esc(L('2026-12-10 밤을 닫으며 — 우편·등기와 공동이용 대장 판정 두 점', 'Closing the night — a mailing register and a shared-data register')) + '</h2>');
    g.push('<p class="body">' + esc(L('밤을 닫는 두 점을 더 걸어 전시장이 이백두 점이 됐습니다. 둘 다 기관이 매일 쓰는 대장 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이며, 요건이 어긋난 표본은 81.3 B·84.0 B, 여덟 신호를 채운 표본은 둘 다 100.0 A+입니다. 우편·등기 발송 대장 판정(Postline)은 등기계열 우편물의 13자리 접수번호와 중복, 발송 전 배달일·7일 초과·30일 미확인, 반송 사유와 7일 안 재발송, 수령증번호·배달증명서·보관 표시, 비밀·대외비 봉인과 대리 수령의 관계, 보존연한(등기 3년·일반 1년)과 배달증명 1년·내용증명 3년 청구기한, 0원·기준 단가 ±30% 이탈 요금을 행 번호로 짚습니다 — 요금 기준표는 일반 430원·등기 2,030원·준등기 1,630원·배달증명 2,430원·내용증명 2,930원·특급 5,000원이고 기관 계약 단가로 바꿔 쓸 수 있습니다. 행정정보 공동이용 대장 판정(Infogate)은 승인번호와 유효기간, 60일 안 만료, 법령명만 있고 조문이 없는 근거, 개인정보의 사전동의와 불필요 사유(공시성 정보는 예외), 사무 목적 밖 이용, 시행령 제51조의 네 항목과 이용자·대상자, 심야(22~06시)·휴일·50건 이상·같은 대상 3회 반복, 보존 5년과 보안조치·접근권한, 갱신 예고와 연 1회 점검을 셉니다. 둘 다 붙여넣은 대장을 어디로도 보내지 않습니다.', 'Two more that close the night brought the gallery to two hundred and two. Each is a static page that judges one daily register on eight signals and leaves the order of repair: the mixed samples read 81.3 B and 84.0 B, and both complete samples 100.0 A+. Postline reads a mailing register — the thirteen-digit acceptance number of registered items and its duplicates, a delivery date before posting, a delivery past seven days or unconfirmed after thirty, a return without its reason or a resend inside seven days, the receipt number, delivery certificate and storage mark, a seal on restricted mail and the relationship on a proxy receipt, retention of three years for registered and one for ordinary mail with the one-year and three-year claim periods, and postage at zero or thirty per cent off the reference rate (430 won ordinary, 2,030 registered, 1,630 semi-registered, 2,430 delivery proof, 2,930 content-certified, 5,000 express, replaceable by an agency’s contract rate). Infogate reads a shared-data access register — the approval number and its validity, an approval ending within sixty days, a legal basis named without its article, prior consent or a stated exemption for personal information with publicly disclosable information as the exception, use outside the stated purpose, the four record items of Article 51 with the operator and the subject, lookups late at night, on holidays, of fifty or more items or of the same person three times, a five-year retention with security measures and access rights, and the renewal notice with a yearly review. Neither sends the pasted register anywhere.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:16%"><col style="width:31%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Postline', L('이 등기, 닿았다는 증거가 있나', 'Does this item prove it arrived?'), L('발송 등록 12·종류·요금 14·등기번호 12·배달 확인 14·반송·재발송 12·증빙 보관 12·보안 12·보존·청구기한 12, 근거는 「우편법」 제15조·시행규칙 제25조제1항(등기·배달증명·내용증명)·제27조제2항(수령증)·제28조(수령인·대리 관계)·제48조제3항(내용증명 3년)·제58조·제59조(배달증명 1년·내용증명 3년 청구), 요금표 일반 430·등기 2,030·준등기 1,630·배달증명 2,430·내용증명 2,930·특급 5,000원 · 단위 시험 22 · 표본 81.3 B(14건·22열·요금 24,560원·등기 12건, 배달 완료 11·대기 1·반송 2, 지적 16 — 높음 6·보통 7·낮음 3, 우편물 평균 95.9·최저 5번 93.0) · 기준안 14건 100.0 A+', 'Registration 12, type and postage 14, registration number 12, delivery 14, return and resend 12, evidence 12, security 12, retention and claim deadline 12; Article 15 of the Postal Service Act and Articles 25(1), 27(2), 28, 48(3), 58 and 59 of its Enforcement Rule; rates of 430, 2,030, 1,630, 2,430, 2,930 and 5,000 won · 22 unit tests · sample 81.3 B (14 items, 22 columns, 24,560 won, 12 registered, 11 delivered, 1 pending, 2 returned, 16 findings — 6 high, 7 medium, 3 low; items average 95.9, weakest row 5 at 93.0) · complete sample 100.0 A+')],
      ['Infogate', L('이 조회, 꺼낸 이유가 남았나', 'Does this lookup keep its reason?'), L('사무 승인 12·근거 법령 14·사전동의 14·이용 범위 12·이용 기록 14·이상 이용 12·보안·보존 12·갱신·점검 10, 근거는 「전자정부법」 제36조(승인·목적 범위)·제42조(사전동의, 제2항 예외)·시행령 제49조제2항·제51조(기록 네 항목), 「행정정보 공동이용 지침」 제9조·제10조·제12조·제28조(공시성 정보 예외)·제36조(5년 보존), 「개인정보 보호법」 제18조(목적 외 이용), 「공공기록물 관리에 관한 법률 시행령」 별표 1 · 단위 시험 22 · 표본 84.0 B(14건·22열·조회 141건·개인정보 10건 가운데 동의 9건, 지적 15 — 높음 4·보통 10·낮음 1, 기록 평균 95.3·최저 3번 91.0) · 기준안 14건 100.0 A+', 'Approval 12, legal basis 14, prior consent 14, scope 12, record 14, unusual use 12, security and retention 12, renewal and review 10; Articles 36 and 42 (with its second paragraph) and Articles 49(2) and 51 of the Enforcement Decree of the Electronic Government Act, Articles 9, 10, 12, 28 and 36 of the Shared Administrative Information Guidelines, Article 18 of the Personal Information Protection Act and Schedule 1 of the Public Records Act decree · 22 unit tests · sample 84.0 B (14 records, 22 columns, 141 lookups, 10 personal-information records with 9 consents, 15 findings — 4 high, 10 medium, 1 low; records average 95.3, weakest record 3 at 91.0) · complete sample 100.0 A+')],
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 두 도구가 화면에 적은 그대로입니다 — Postline의 14건 표본은 요금 합계 24,560원에 건당 평균 1,754원, 등기계열 12건 가운데 배달이 끝난 11건·확인 대기 1건·반송 2건이고, 지적 16건(높음 6·보통 7·낮음 3)에 우편물 평균 95.9·가장 낮은 5번 성남시 중원구청 93.0점, 기준을 갖춘 14건이 100.0 A+입니다. Infogate의 14건 표본은 조회 141건 가운데 개인정보 10건이고 그중 사전동의가 확인된 것이 9건·동의 없이 꺼낸 기록이 1건, 심야 조회 1건·승인·갱신이 걸린 기록 5건·보안·보존이 걸린 기록 2건이며, 지적 15건(높음 4·보통 10·낮음 1)에 기록 평균 95.3·가장 낮은 3번 지방세 감면 확인 91.0점, 요건을 갖춘 14건이 100.0 A+입니다. 둘 다 우편물이 실제로 닿았는지, 공동이용이 적법했는지를 새로 판정하지 않고, 감사·평가를 대신하지 않으며, 원본 대장과 수령증·사전동의서는 원 시스템에서 확인해야 합니다. 단위 시험 22·22는 두 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 44건 모두 통과한 기록입니다.', 'The basis is what each tool states on screen — Postline’s fourteen items carry 24,560 won of postage, an average of 1,754 won an item, twelve registered items of which eleven were delivered, one awaits confirmation and two were returned, with 16 findings (6 high, 7 medium, 3 low), an average item of 95.9, its weakest No. 5 at 93.0 and the fourteen complete items at 100.0 A+. Infogate’s fourteen records carry 141 lookups, ten of them personal information with nine consents and one opened without consent, one lookup after dark, five records caught on approval or renewal and two on security or retention, with 15 findings (4, 10 and 1), an average record of 95.3, its weakest No. 3 at 91.0 and the fourteen complete records at 100.0 A+. Neither tool judges whether an item truly arrived or whether an access was lawful, neither stands in for an audit or an evaluation, and the original registers, receipts and consent forms must be confirmed in the source system. The unit suites of 22 and 22 were run here on Node 22 with vitest from the two repositories, all 44 passing.')) + '</p>');


    /* 35. 2026-12-10 밤의 마지막 — 자치법규 입안·공포와 사업장 폐기물 대장 판정 두 점 */
    g.push('<h2 class="sec">35. ' + esc(L('2026-12-10 밤의 마지막 — 자치법규와 폐기물 대장 판정 두 점', 'The last two of the night — a charter register and a workplace waste register')) + '</h2>');
    g.push('<p class="body">' + esc(L('밤의 마지막 두 점을 더 걸어 전시장이 이백네 점이 됐습니다. 둘 다 기관이 늘 곁에 두는 대장 한 장을 붙여넣으면 여덟 신호로 판정하고 고칠 순서를 남기는 정적 페이지이며, 요건이 어긋난 표본은 80.9 B·77.8 B, 여덟 신호를 채운 표본은 둘 다 100.0 A+입니다. 자치법규 입안·공포 대장 판정(Charterline)은 입법예고 20일, 조례·규칙심의회와 지방의회의 정족수, 의결일부터 5일 이내 이송, 이송 뒤 20일 이내 공포, 공포한 날부터 20일이 지나면 효력, 조례는 이송 뒤 5일·규칙은 공포 예정일 15일 전 보고를 견주어 어긋난 법규를 행 번호로 짚습니다. 사업장 폐기물 배출·인계·처리 대장 판정(Wastebook)은 지정 45일·그 밖의 지정 60일·일반·건설 90일의 보관 기한, 인계 전·인수 뒤 2일·처리 뒤 2일의 전자인계 입력, 인계번호, 처리업 허가번호, 인계량과 처리량의 일치(2% 오차), 관리대장 3년 보존, 지정폐기물 황색 표지를 견주어 어긋난 건을 행 번호로 짚습니다.', 'Two more works closed the night, taking the gallery to two hundred and four. Each is a static page that weighs a ledger an institution keeps beside it on eight signals and leaves a fix order: the incomplete samples read 80.9 B and 77.8 B, and both complete samples read 100.0 A+. Charterline weighs a charter register — twenty days of public notice, the quorum of the review council and the local assembly, transfer within five days of the vote, promulgation within twenty days of transfer, effect twenty days after promulgation, and a report within five days of transfer for an ordinance or fifteen days before promulgation for a rule — and marks by row the ordinance that misses one; Wastebook weighs a workplace waste register — the 45, 60 and 90 storage days, the manifest entered before handover and within two days of acceptance and treatment, the manifest number, the handler permit, the treated quantity against the handed-over one (two per cent), the ledger kept three years, the yellow label on a designated-waste store — and marks by row the load that misses one.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:16%"><col style="width:31%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Charterline', L('이 조례, 예고 스무 날을 채웠나', 'Did this ordinance get its twenty days?'), L('대장 등록 10·입법예고 16·심의회 14·제출·의결 16·이송 12·공포 16·효력 8·보고·기재 8, 근거는 「행정절차법」 제41조(입법예고)·제42조(공보 공고)·제43조(자치법규 20일 이상), 「지방자치법」 제32조(의결·이송 5일·공포 20일·효력 20일)·제33조(공보 게재)·제35조(보고), 「지방자치법 시행령」 제28조③(재적위원 과반수) · 단위 시험 35 · 표본 80.9 B(9건·20열·조례 8·규칙 1, 지적 12 — 높음 5·보통 4·낮음 3, 법규 평균 81.8·최저 4번 60.0) · 기준안 9건 100.0 A+', 'Registration 10, notice 16, council 14, submission and vote 16, transfer 12, promulgation 16, effect 8, report 8 — Articles 41, 42 and 43 of the Administrative Procedures Act, Articles 32, 33 and 35 of the Local Autonomy Act and Article 28(3) of its Decree · 35 unit tests · sample 80.9 B (9 ordinances, 12 findings, 5 high) · complete sample 100.0 A+')],
      ['Wastebook', L('이 폐기물, 기한 안에 넘겼나', 'Was this waste handed over in time?'), L('배출자 등록 10·구분·성상 14·보관 기한 18·전자인계 18·수탁처리 12·처리·입력 14·관리대장 8·표지 6, 근거는 「폐기물관리법」 제13조(처리 기준)·제17조(처리)·제18조(전자인계)·제25조(처리업 허가)·제36조(장부 3년), 시행규칙 별표 5(보관 기한·황색 표지)·별표 6(인계·인수·처리 입력)·제58조 · 단위 시험 34 · 표본 77.8 B(10건·21열·지정 5·일반 4·건설 1, 인계 57.5톤, 지적 9 — 높음 5·보통 3·낮음 1, 건 평균 77.8) · 기준안 10건 100.0 A+', 'Generator 10, classification 14, storage 18, manifest 18, handler 12, treatment and entry 14, ledger 8, labels 6 — Articles 13, 17, 18, 25 and 36 of the Wastes Control Act, Schedules 5 and 6 and Article 58 of its Enforcement Rule · 34 unit tests · sample 77.8 B (10 loads, 9 findings, 5 high) · complete sample 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('근거는 두 도구가 화면에 적은 그대로입니다 — Charterline의 9건 표본은 조례 8·규칙 1이고, 지적 12건(높음 5·보통 4·낮음 3)에 법규 평균 81.8·가장 낮은 4번 옥상 녹화 조례 60.0점, 예고부터 보고까지 여덟 단계를 갖춘 9건이 100.0 A+입니다. Wastebook의 10건 표본은 지정 5·일반 4·건설 1에 인계량 합계 57.5톤이고, 지적 9건(높음 5·보통 3·낮음 1)에 건 평균 77.8·가장 낮은 68.0점이 네 건, 등록부터 표지까지 여덟 단계를 갖춘 10건이 100.0 A+입니다. 둘 다 조례가 법령에 맞는지, 폐기물이 유해한지, 처리업체가 적법한지를 새로 판정하지 않고 감사·평가를 대신하지 않으며, 법제 담당자·공보 게재본·회의록과 관할 지자체·계량대 기록·전자 인계 원본이 대장보다 앞섭니다. 대장은 브라우저를 떠나지 않습니다.', 'The figures are those the two tools print on screen. Charterline’s nine-ordinance sample holds eight ordinances and one rule; with 12 findings (5 high, 4 medium, 3 low) it reads 80.9 B, ordinances average 81.8, the weakest — row 4, the rooftop greening ordinance — sits at 60.0, and the nine that carry notice through report read 100.0 A+. Wastebook’s ten-load sample holds five designated, four general and one construction load, 57.5 tonnes handed over; with 9 findings (5 high, 3 medium, 1 low) it reads 77.8 B, loads average 77.8 with four at 68.0, and the ten that carry registration through labels read 100.0 A+. Neither judges whether an ordinance accords with higher law, whether a waste is hazardous or whether a handler is lawful, and neither stands in for an audit; the legislative counsel, the gazette and the minutes, and the local government, the weighbridge record and the original manifest, outrank the register. The register never leaves the browser.')) + '</p>');


    /* 36. 2026-12-10 밤 늦게 — 대지 규모·연구비 정산·행정조사·감염병 신고 대장 판정 네 점 */
    g.push('<h2 class="sec">36. ' + esc(L('2026-12-10 밤 늦게 — 대지 규모·연구비 정산·행정조사·감염병 신고 판정 네 점', 'Late that night — a site plan, a grant settlement, an inspection register and a disease register')) + '</h2>');
    g.push('<p class="body">' + esc(L('밤 늦게 네 점을 더 걸어 전시장이 이백여덟 점이 됐습니다. 넷 다 정적 페이지이고, 붙여넣은 표와 대장은 어디로도 가지 않습니다. 대지 규모 검산(Siteplan)은 대지 표 한 장에서 조례 상한을 넘은 건폐율·용적률, 제외면적의 사유, 완화 사유와 유형별 상한, 두 상한으로 나올 수 있는 층수를 견줍니다. 연구비 정산 검산(Rndsettle)은 국가연구개발 과제 표에서 연구수당 20%·한 사람 70%, 외부 전문기술 활용비 40%, 연구혁신비 10%·연차 평균 5천만 원, 3개월 안의 사용실적보고, 잔액과 반납의 일치를 견줍니다. 행정조사 대장 점검(Inspectline)은 발송확인대장과 함께 사전통지 7일, 요구서 항목, 연기 결정 7일, 결과 통지 7일을 견줍니다. 감염병 신고 대장 점검(Vigilbook)은 급별 신고 기한(1급 즉시·2·3급 24시간·4급 7일)과 1급 선구두신고, 보고 사슬, 역학조사, 격리 해제를 견줍니다.', 'Four more went up late that night, taking the gallery to two hundred and eight. All four are static pages, and the tables and registers you paste go nowhere. Siteplan weighs a site table — coverage and floor-area ratio past the ordinance limit, the ground for an excluded area, a relief and its type cap, and the floor count the two limits allow; Rndsettle weighs a national R&D project table — the 20 per cent research allowance and 70 per cent for one person, 40 per cent for external expert services, 10 per cent and 50 million won a year for innovation costs, a use report within three months, and a balance that matches its return; Inspectline weighs an inspection register with its dispatch ledger — seven days of notice, the request-sheet items, a postponement decided within seven days and a result reported within seven; Vigilbook weighs a notifiable-disease register — the class deadlines (immediately for first class, twenty-four hours for second and third, seven days for fourth), the first-class advance call, the reporting chain, the investigation and the release from isolation.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:16%"><col style="width:31%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Siteplan', L('이 땅에, 몇 층까지 오르나', 'How high will this lot carry?'), L('대지 기준 12·건폐율 14·용적률 14·법정 상한 14·지을 수 있는 규모 12·완화·특례 12·근거·기록 11·변경·증축 11, 근거는 「국토의 계획 및 이용에 관한 법률」 제77조(건폐율)·제78조(용적률), 시행령 제84조·제85조(21개 용도지역의 법정 상한과 완화 상한), 「건축법」 제55조·제56조, 「건축법 시행령」 제119조제1항(대지면적·건축면적과 연면적 제외 네 가지) · 단위 시험 25 · 표본 81.1 B(12필지·20열·대지 10,800㎡·건축 4,940㎡, 지적 18 — 높음 11·보통 4·낮음 3, 1번 정자동 100 건폐율 70%·상한 60%·용적률 260%·상한 250%·5층인데 4층까지, 5번 위례동 11 조례 건폐율 70%가 법정 60%를 넘음, 6번 은행동 33 `준농림지역`은 21개 용도지역에 없음, 8번 태평동 44 제외 300㎡가 연면적 250㎡보다 큼) · 기준안 12필지 100.0 A+', 'Site basis 12, coverage 14, ratio 14, statutory ceiling 14, capacity 12, reliefs 12, basis 11, change 11 — Articles 77 and 78 of the National Land Planning Act, Articles 84 and 85 of its Decree, Articles 55 and 56 of the Building Act and Article 119(1) of its Decree · 25 unit tests · sample 81.1 B (12 parcels, 18 findings, 11 high) · complete sample 100.0 A+')],
      ['Rndsettle', L('남은 연구비, 돌려줬나', 'Did the leftover grant go back?'), L('협약·과제 12·비목 구성 13·인건비 14·연구수당 14·활동비·혁신비 12·사용·증빙 12·정산·보고 12·반납·회수 11, 근거는 「국가연구개발혁신법」 제13조, 시행령 제25조(연도별 사용내역 보고)·제26조(단계 종료 후 3개월 정산·잔액 회수), 고시 제2026-38호 제5조·제21조·제22조·제25조·제25조의2·제26조·제79조~제84조 · 단위 시험 24 · 표본 66.7 C(10과제·27열·총 11억 7,000만 원·집행 90.6%·잔액 1억 1,000만 원, 지적 20 — 높음 13·보통 6·낮음 1, 1번 AI 기반 기록물 자동분류 계상률 110%·수당 3,000만 원인데 상한 2,000만 원·혁신비 1,000만 원인데 상한 550만 원·비목 1억 9,500만 원이 직접비 1억 7,000만 원을 넘음·보고 130일 지연, 5번 감염병 역학조사 지원 주류 접대비·보고일 빔, 8번 종료일이 시작일보다 앞섬) · 기준안 10과제 100.0 A+', 'Agreement 12, costs 13, personnel 14, allowance 14, activity and innovation 12, use and evidence 12, settlement 12, return 11 — Article 13 of the R&D Innovation Act, Articles 25 and 26 of its Decree and Notice 2026-38 · 24 unit tests · sample 66.7 C (10 projects, 20 findings, 13 high) · complete sample 100.0 A+')],
      ['Inspectline', L('통지는 칠 일 전에 했나', 'Was notice served seven days ahead?'), L('근거·조사계획 12·사전통지 7일 16·요구서 기재 12·발송확인대장 12·연기 결정 7일 10·실시·조사권 12·결과 통지 7일 14·중복·보존 12, 근거는 「행정조사기본법」 제5조·제9조~제11조·제13조③·제15조·제16조·제17조·제18조③·제23조·제24조·제25조·제4조⑤⑥, 시행령 제6조⑤(별지 제9호서식 발송확인대장)·제10조~제12조 · 단위 시험 50 · 표본 82.7 B(12건·30열, 지적 17 — 높음 6·보통 9·낮음 2, 2번 폐기물 처리업 통지 3일·결과 10일, 5번 연기 결정 없음, 6번 영치조서 없음, 11번 결과 확정 22일 뒤 미통지·보존기간 빔) · 기준안 12건 100.0 A+', 'Basis and plan 12, notice 16, request sheet 12, dispatch ledger 12, postponement 10, conduct 12, result notice 14, duplication 12 — Articles 5, 9–11, 13(3), 15–18, 23–25 of the Administrative Investigation Act and Articles 6(5)–12 of its Decree · 50 unit tests · sample 82.7 B (12 inspections, 17 findings, 6 high) · complete sample 100.0 A+')],
      ['Vigilbook', L('신고가 하루를 넘겼나', 'Did the report miss its day?'), L('환자·진단 기록 12·급·병원체 12·급별 신고 기한 18·1급 선구두신고 10·접수·상급 보고·명부 12·역학조사 14·격리·입원 12·표본감시·보존 10, 근거는 「감염병의 예방 및 관리에 관한 법률」 제11조①·②·③·⑤·⑥·제13조①·제15조·제16조·제18조①②·제42조⑤⑧ · 단위 시험 58 · 표본 75.7 B(12건·27열, 지적 19 — 높음 6·보통 9·낮음 4, 2번 중동호흡기증후군 1급인데 다음 날 신고·선구두신고 없음, 4번 홍역 3일 뒤 신고, 3번 결핵 격리 52일 미해제, 9번 급 미상·신고일 빔) · 기준안 12건 100.0 A+', 'Record 12, class 12, deadline 18, advance call 10, receipt and report 12, investigation 14, isolation 12, surveillance 10 — Articles 11, 13, 15, 16, 18 and 42 of the Infectious Disease Control Act · 58 unit tests · sample 75.7 B (12 cases, 19 findings, 6 high) · complete sample 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('수치는 네 도구가 라이브 화면에 적은 그대로입니다 — Siteplan은 12필지·20열 표본에서 81.1 B(지적 18 — 높음 11·보통 4·낮음 3), Rndsettle은 10과제·27열에서 66.7 C(지적 20 — 높음 13·보통 6·낮음 1), Inspectline은 12건·30열에서 82.7 B(지적 17 — 높음 6·보통 9·낮음 2), Vigilbook은 12건·27열에서 75.7 B(지적 19 — 높음 6·보통 9·낮음 4)였고, 각 도구의 기준안 표본은 12필지·10과제·12건·12건 모두 100.0 A+가 됩니다. 단위 시험 25·24·50·58은 네 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 157건 모두 통과했습니다. 넷 다 인허가·정산의 적정성, 조사의 적법성, 진단의 정확성을 판정하지 않고 감사·평가를 대신하지 않으며, 토지이용계획 확인서와 조례 원문, 연구비통합관리시스템의 증빙 원본, 발송확인대장·통지서 원본, 신고 의료기관·방역 당국의 판단이 표보다 앞섭니다.', 'The figures are those the four tools print on their live screens. Siteplan reads 81.1 B on twelve parcels across twenty columns with 18 findings (11 high, 4 medium, 3 low); Rndsettle 66.7 C on ten projects across twenty-seven with 20 findings (13, 6, 1); Inspectline 82.7 B on twelve inspections across thirty with 17 findings (6, 9, 2); Vigilbook 75.7 B on twelve cases across twenty-seven with 19 findings (6, 9, 4). Each tool’s complete sample — twelve parcels, ten projects, twelve inspections, twelve cases — reads 100.0 A+. The unit suites of 25, 24, 50 and 58 were cloned and run here on Node 22 with vitest, all 157 passing. None of the four judges whether a permit or a settlement is sound, an inspection lawful or a diagnosis correct, and none stands in for an audit; the land-use confirmation and the ordinance, the original evidence in the R&D finance system, the dispatch ledger and the notices, and the reporting institution and the disease-control authority outrank the table.')) + '</p>');


    /* 37. 2026-12-10 저녁 — 도로점용 대장·옥외광고물 대장 판정 두 점 */
    g.push('<h2 class="sec">37. ' + esc(L('2026-12-10 저녁 — 도로점용 대장과 옥외광고물 대장 판정 두 점', 'That evening — a road-occupation register and an outdoor-advertising register')) + '</h2>');
    g.push('<p class="body">' + esc(L('저녁에 두 점을 더 걸어 전시장이 이백열 점이 됐습니다. 둘 다 정적 페이지이고, 붙여넣은 대장은 어디로도 가지 않습니다. 도로점용허가·굴착복구 대장 점검(Roadhold)은 신청서 일곱 항목과 허가번호·허가증, 점용기간과 연장, 점용료 부과·납부와 전년 대비 10% 상한·세 번의 촉구, 굴착에 따르는 지하매설물 협의와 안전대책·경찰통지·신호원, 준공확인과 준공도면, 기간이 끝난 뒤의 원상회복과 무허가 점용의 120% 변상금을 견줍니다. 옥외광고물 표시·안전점검·정비 대장 점검(Signbook)은 허가·신고번호와 실명제, 표시기간과 만료 전후 30일의 연장, 설치높이·가로·면적·층수로 다시 계산한 안전점검 대상, 최초 15일·연장 전후 30일의 점검 기한, 점검 결과와 증명서, 불합격 뒤의 제거 명령과 1년 2회 이내의 이행강제금, 기간이 끝난 광고물의 철거를 견줍니다.', 'Two more went up that evening, taking the gallery to two hundred and ten. Both are static pages, and the registers you paste go nowhere. Roadhold weighs a road-occupation and excavation-restoration register — the seven application items with the permit number and certificate, the term and its extension, the fee billed and paid against the 10 per cent ceiling and three dunnings, the utility consent, safety measures, police notice and flaggers an excavation needs, the completion check and as-built drawings, the restoration after a term ends and the 120 per cent charge for occupying without a permit; Signbook weighs an outdoor-advertising register — the permit number and named-party rule, the display period and an extension within thirty days of expiry, the inspection target recomputed from height, width, area and floor count, the fifteen-day and thirty-day inspection deadlines, the result and certificate, the removal order after a failure and an enforcement fine no more than twice a year, and the removal of a sign whose period has ended.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:16%"><col style="width:31%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Roadhold', L('빌린 도로, 제대로 돌려줬나', 'Was the road handed back?'), L('허가·신청 기재 12·점용기간·연장 12·점용료·납부 14·굴착·지하매설물 12·안전대책 14·허가증·표지 8·준공확인·도면 14·원상회복·변상금 14, 근거는 「도로법」 제61조(점용허가)·제62조(안전조치·준공확인)·제66조(점용료)·제69조(독촉)·제72조①(120% 변상금)·제73조(원상회복), 시행령 제54조(신청서 일곱 항목·허가증·표지·지하매설물)·제58조②(경찰통지·안전표지·신호원)·제69조③(전년 대비 10% 상한), 시행규칙 제26조·제30조(별지 제32호서식)·제32조(준공도면 A3 3부)·제33조①(3회 촉구) · 단위 시험 66 · 표본 76.2 B(12건·32열·굴착 5건·기간 만료 4건, 지적 25 — 높음 9·보통 13·낮음 3, 1번 상수도관 부설공사 신청서 6개 항목·표지·경찰통지·신호원 빔, 2번 도시가스관 매설공사 지하매설물 협의·안전대책 빔, 4번 전기차 충전시설 설치 420만 원 중 200만 원만 납부, 6번 도로 무단 적치물 점용 허가번호·변상금 빔, 7번 하수도관 교체공사 종료일이 시작일보다 32일 앞섬·132일 지나도록 연장·원상회복 없음, 8번 지하보도 연결통로 굴착 준공확인일이 신청일보다 앞섬, 보존기간 빈 점용 2건) · 기준안 12건 100.0 A+', 'Permit 12, term 12, fee 14, excavation 12, safety 14, certificate 8, completion 14, restoration 14 — Articles 61, 62, 66, 69, 72(1) and 73 of the Road Act and Articles 54, 58(2) and 69(3) of its Decree · 66 unit tests · sample 76.2 B (12 permits, 32 columns, 25 findings, 9 high) · complete sample 100.0 A+')],
      ['Signbook', L('간판에, 번호는 붙어 있나', 'Is the number on the sign?'), L('허가·신고 12·표시기간·연장 12·실명제·제작자 12·점검 대상 판정 10·안전점검 기일 14·점검 결과·증명서 10·위반 조치·강제금 16·철거·기록 14, 근거는 「옥외광고물 등의 관리와 옥외광고산업 진흥에 관한 법률」 제3조①(허가)·제8조①(신고)·제10조①(제거 명령)·제10조의3①④(500만 원 이하·1년 2회)·제16조①(실명제), 시행령 제10조①(연장 전후 30일)·제36조(점검 대상)·제37조②③④(최초 15일·연장 30일·공공목적 3년, 별지 제6호서식) · 단위 시험 73 · 표본 75.3 B(12건·29열, 지적 21 — 높음 9·보통 9·낮음 3, 1번 한솔의원 벽면간판 5층인데 점검대상란 `아니오`·점검 기록 없음, 2번 북부상가 옥상간판 불합격인데 제거 명령 없음, 4번 중앙약국 입간판 강제금 1년 3회, 5번 대양빌딩 옥상간판 명령 없이 강제금, 6번 서부시장 현수막 224일 지나도록 연장·철거 없음, 8번 동부상가 벽면간판 연장신청이 종료일과 52일 떨어짐, 10번 남부주유소 지주간판 최초 점검 26일 만에 신청, 11번 청우빌딩 돌출간판 점검 결과 빔, 12번 북부공원 안내간판 표시기간 빔) · 기준안 12건 100.0 A+(점검 대상 9건·점검 기록 없는 1건·기간 만료 2건·위반명령 2건·강제금 2건)', 'Permit 12, period 12, named party 12, target 10, deadline 14, result 10, enforcement 16, removal 14 — Articles 3(1), 8(1), 10(1), 10-3(1)(4) and 16(1) of the Outdoor Advertising Act and Articles 10(1), 36 and 37 of its Decree · 73 unit tests · sample 75.3 B (12 signs, 29 columns, 21 findings, 9 high) · complete sample 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('수치는 두 도구가 라이브 화면에 적은 그대로입니다 — Roadhold는 12건·32열 표본에서 76.2 B(지적 25 — 높음 9·보통 13·낮음 3, 허가·신청 기재 8.0/12·점용기간·연장 9.0/12·점용료·납부 10.5/14·굴착·지하매설물 11.0/12·안전대책 11.7/14·허가증·표지 7.3/8·준공확인·도면 10.5/14·원상회복·변상금 8.2/14), Signbook은 12건·29열 표본에서 75.3 B(지적 21 — 높음 9·보통 9·낮음 3, 허가·신고 10.0/12·표시기간·연장 9.0/12·실명제·제작자 10.0/12·점검 대상 판정 7.5/10·안전점검 기일 10.5/14·점검 결과·증명서 8.3/10·위반 조치·강제금 10.7/16·철거·기록 9.3/14)였고, 두 도구의 기준안 표본은 12건·12건 모두 100.0 A+가 됩니다. 단위 시험 66·73은 두 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 139건 모두 통과했습니다. 둘 다 점용허가·광고물 허가가 적법했는지, 점용료·변상금·이행강제금이 정당한지를 판정하지 않고 감사·평가를 대신하지 않으며, 도로관리청·시장등의 판단과 허가증·준공확인서·준공도면·안전점검증명서 원본이 대장보다 앞섭니다.', 'The figures are those the two tools print on their live screens. Roadhold reads 76.2 B on twelve permits across thirty-two columns with 25 findings (9 high, 13 medium, 3 low; permit 8.0/12, term 9.0/12, fee 10.5/14, excavation 11.0/12, safety 11.7/14, certificate 7.3/8, completion 10.5/14, restoration 8.2/14), and Signbook 75.3 B on twelve signs across twenty-nine columns with 21 findings (9, 9 and 3; permit 10.0/12, period 9.0/12, named party 10.0/12, target 7.5/10, deadline 10.5/14, result 8.3/10, enforcement 10.7/16, removal 9.3/14). Each tool’s complete sample — twelve permits and twelve signs — reads 100.0 A+. The unit suites of 66 and 73 were cloned and run here on Node 22 with vitest, all 139 passing. Neither judges whether a permit was lawful or a fee, charge or fine justified, and neither stands in for an audit; the road authority and the market authority, and the original permit, completion check, as-built drawings and inspection certificate, outrank the register.')) + '</p>');


    /* 38. 2026-12-10 저녁 — 기관이 매일 쓰는 대장 여덟 점 */
    g.push('<h2 class="sec">38. ' + esc(L('2026-12-10 저녁에 이어 — 기관이 매일 쓰는 대장 여덟 점', 'That evening — eight registers an institution writes every day')) + '</h2>');
    g.push('<p class="body">' + esc(L('저녁에 이어 여덟 점을 더 걸어 전시장이 이백열여덟 점이 됐습니다. 여덟 다 정적 페이지이고, 붙여넣은 표와 대장은 어디로도 가지 않습니다. 주민등록 신고·직권조치 대장(Domicile)은 14일 신고·15일 사후확인·7일 최고·14일 통지·30일 이의를, 가족관계등록 신고 대장(Kinship)은 신고 기한·신고지·법정 신고인·성년 증인 2인·첨부서류·신분 확인·등록부 기재·과태료를, 여권 발급·수령 대장(Passline)은 대리 요건·사진 규격·별표 수수료·유효기간·결격 확인·6개월 수령·분실 재발급·반납을, 매장유산 발견신고·보존조치 대장(Strata)은 발견신고와 중지·10일 허가 통지·1년 착수·20일 완료신고·보존조치·2년 보고서·90일 귀속을, 부동산 중개·거래신고 대장(Brokerline)은 30일 신고·필증·상한요율·확인설명·계약서·손해배상 보증·5년 보존을, 자동차 등록·검사·의무보험 대장(Wheelline)은 등록 기한·번호판·검사 유효기간과 검사기간·검사 결과·의무보험·증빙·보관을, 행정심판 청구·재결 대장(Appealbook)은 90·180일 청구·청구서 6항목·피청구인 10일·보정·60일 재결·7일 송달·불복 고지를, 농지전용·농지보전부담금 대장(Furrow)은 자격증명 7·4·14일·부담금 산정·허가 전 납부·10일 독촉·원상회복·60일 지목변경을 견줍니다.', 'Eight more followed that evening, taking the gallery to two hundred and eighteen. All eight are static pages, and the tables and registers you paste go nowhere. Domicile weighs a resident register — the fourteen-day report, the fifteen-day follow-up, the seven-day notice, the fourteen-day notification and the thirty-day objection; Kinship a family register — deadlines, place, statutory reporter, two adult witnesses, attachments, identity, the register entry and fines; Passline a passport register — proxy requirements, photo spec, scheduled fees, validity, screening, collection within six months, reissue after loss and return; Strata a buried-heritage register — discovery and stop, a permit notice in ten days, a start within a year, completion within twenty days, preservation, a report within two years and attribution within ninety days; Brokerline a brokerage register — the thirty-day report and certificate, the ceiling rate, confirmation and explanation, the contract, indemnity cover and five-year retention; Wheelline a vehicle register — registration deadlines, plates, inspection validity and window, results, compulsory insurance, evidence and retention; Appealbook an appeal register — ninety and 180 days to claim, six claim particulars, the respondent\'s ten days, correction, a sixty-day decision, service within seven and the appeal notice; and Furrow a farmland register — the 7-, 4- and 14-day certificate, the charge computation, payment before the permit, a demand within ten days, restoration and a land-class change within sixty.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:16%"><col style="width:31%"><col style="width:48%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('작품', 'Work')) + '</th><th>' + esc(L('무엇을 보는가', 'What it judges')) + '</th><th>' + esc(L('실측', 'Measured')) + '</th></tr>');
    [
      ['Domicile', L('신고는 열나흘 안에, 통지는 조치한 날부터', 'Fourteen days to report, fourteen to tell'), L('접수·신고인 12·14일 신고 16·사후확인 15일 12·사실조사 10·최고·공고 7일 14·직권조치 12·통지 14일 14·이의·보존 10, 근거는 「주민등록법」 제11조·제12조①·제13조①·제16조①·제20조①~⑧·제21조, 시행령 제15조·제16조·제28조⑤·제31조·제60조 · 단위 시험 18 · 표본 10건·32열 74.4 C(지적 19 — 높음 8·보통 8·낮음 3, 3·4·9번 통지 없음(3·4번 61일), 3·9번 최고·공고 없이 직권조치, 1번 19일 만의 신고, 2번 유예 3일, 5번 신고인·접수증 빔, 6번 이의 결정 없음, 9번 근거 없음, 10번 신고일이 사유일보다 앞섬) · 기준안 8건 100.0 A+', 'Receipt 12, fourteen-day report 16, follow-up 12, inquiry 10, notice and public notice 14, action 12, notification 14, objection 10 — the Resident Registration Act and its Decree · 18 unit tests · sample 74.4 C (10 entries, 32 columns, 19 findings, 8 high) · complete sample 100.0 A+')],
      ['Kinship', L('신고는 한 달 안에, 등록부는 그날 바로', 'A month to report, the register that day'), L('신고 기한 16·신고지 8·신고인 14·증인 2인 12·첨부서류 14·신분 확인 12·등록부 기재·정정 12·지연·과태료 12, 근거는 「가족관계의 등록 등에 관한 법률」 제44조①④·제84조①·제75조②·제20조①·제46조①·제85조①·제23조②·제18조·제121조·제122조·제124조②, 민법 제812조② · 단위 시험 15 · 표본 10건·26열 80.2 B(지적 11 — 높음 6·보통 4·낮음 1, 1·4·9번 기한 초과, 1번 출생 30일 늦음, 1·5·6번 첨부 빔, 3번 증인 1명·성년 1명, 4번 과태료 70,000원, 8번 미출석 신분 확인 없음, 10번 신고일이 사건일보다 앞섬) · 기준안 8건 100.0 A+', 'Deadline 16, place 8, reporter 14, two witnesses 12, attachments 14, identity 12, register 12, delay and fine 12 — the Family Relations Registration Act and the Civil Act · 15 unit tests · sample 80.2 B (10 reports, 26 columns, 11 findings, 6 high) · complete sample 100.0 A+')],
      ['Passline', L('사진은 신청 전 여섯 달, 여권은 교부 뒤 여섯 달', 'A photo within six months, a passport within six'), L('신청·대리 12·사진 규격 10·수수료 14·유효기간 14·심사·결격 10·교부·수령 14·분실·재발급 12·반납·보존 14, 근거는 「여권법」 제9조③④·제5조①·제6조①·제12조·제12조의2·제13조①2·제22조·제11조②·제19조②③, 시행령 제5조①·제6조②·제15조·별표·제20조, 시행규칙 제6조①~③·제6조의2·제7조·제11조 · 단위 시험 24 · 표본 10건·27열 73.0 C(지적 17 — 높음 12·보통 4·낮음 1, 1·5·7번 결격 확인 없음, 1·5번 사진 204일, 2·3번 법정대리인 동의 없음, 2·5번 유효기간 10년, 6·10번 수수료 32,000원, 3번 위임장 없음, 4번 기존 여권 미반납, 5번 수수료 빔·교부 204일 미수령, 10번 거부 사유 있는데 교부) · 기준안 8건 100.0 A+', 'Application 12, photo 10, fee 14, validity 14, screening 10, issue 14, loss 12, return 14 — the Passport Act, Decree and Rule · 24 unit tests · sample 73.0 C (10 applications, 27 columns, 17 findings, 12 high) · complete sample 100.0 A+')],
      ['Strata', L('멈추는 데는 날짜가 없고, 답하는 데는 열흘이 있다', 'No date to stop, ten days to answer'), L('발견신고·중지 16·허가·통지 10일 14·착수·완료신고 14·보존조치 12·보고서 2년 10·유물·귀속 90일 12·조사기관·기록 12·인골·보존기간 10, 근거는 「매장유산 보호 및 조사에 관한 법률」 제5조②·제17조·제31조⑥⑧·제12조①②·제12조의2·제14조①③·제15조①②·제19조·제20조①·제21조·제24조·제25조·제28조·제14조의2① · 단위 시험 28 · 표본 10건·33열 74.6 C(지적 21 — 높음 12·보통 6·낮음 3, 2·5·7번 현상변경, 1·6번 통지 29일, 2·5번 조사기관 없음, 5·7번 유물 인계 없음, 3번 완료신고서 없음, 4번 완료 25일·보존 결과 없음, 5번 허가 통지·보존조치 없음, 8번 허가 409일 뒤 착수, 9번 보고서 1,127일, 10번 인골 신고일 없음) · 기준안 8건 100.0 A+', 'Discovery 16, notice ten days 14, start and completion 14, preservation 12, report 10, finds 12, institution 12, remains 10 — the Buried Heritage Act · 28 unit tests · sample 74.6 C (10 investigations, 33 columns, 21 findings, 12 high) · complete sample 100.0 A+')],
      ['Brokerline', L('신고는 서른 날 안에, 보수는 상한 안에서', 'Thirty days to report, the fee within its cap'), L('계약·당사자 10·30일 신고 16·신고 기재·필증 12·중개보수 상한 16·확인·설명 12·거래계약서 10·손해배상 보증 12·보존·증빙 12, 근거는 「부동산 거래신고 등에 관한 법률」 제3조①·제3조의2①·제3조⑤·제4조, 「공인중개사법」 제32조·시행규칙 제20조·별표 1·제25조①·제26조①·제30조③⑤·시행령 제24조①·제22조②·제21조④·시행규칙 제14조② · 단위 시험 21 · 표본 10건·33열 77.2 B(지적 18 — 높음 11·보통 5·낮음 2, 2·4·6·7번 요율 1.10%, 2·4·6번 상한 초과 수령, 위례대로 8은 900만 원 대 상한 720만 원, 4·8번 확인·설명일 없음, 1번 45일 만의 신고, 3번 한도 26만 원, 5번 계약서 미작성, 7번 주택 외 550만 원, 9번 보증 1억 원, 10번 보증 없음) · 기준안 8건 100.0 A+', 'Contract 10, thirty-day report 16, certificate 12, fee ceiling 16, explanation 12, contract 10, indemnity 12, retention 12 — the Transaction Report Act and the Licensed Agents Act · 21 unit tests · sample 77.2 B (10 brokerages, 33 columns, 18 findings, 11 high) · complete sample 100.0 A+')],
      ['Wheelline', L('검사는 유효기간 안에, 보험은 끊김 없이', 'Inspection within its term, insurance without a gap'), L('차량·소유자 14·등록 기한 18·번호판·봉인 10·정기검사 20·검사 결과 10·의무보험 14·증빙 8·보관·이력 6, 근거는 「자동차관리법」 제5조·제22조·제11조·제13조①⑥⑨, 「자동차등록령」 제26조①, 시행규칙 제74조·제77조②(별표 15의2)·제81조, 「자동차손해배상 보장법」 제5조①·②·⑤ · 단위 시험 21 · 표본 10대·27열 77.4 B(지적 19 — 높음 9·보통 7·낮음 3, 12가3456 45일 만의 등록, 34나5678 만료 81일 뒤 검사, 78라1234 보험 101일 공백, 90마2345 폐차 뒤 말소·반납 없음, 11바3456 검사 기록 없음, 22사4567 재검사·검사증 없음, 44자6789 소유자 없음, 8번 보험증권 없음) · 기준안 8대 100.0 A+', 'Vehicle 14, registration 18, plates 10, inspection 20, result 10, insurance 14, evidence 8, retention 6 — the Motor Vehicle Act, Registration Decree and Liability Security Act · 21 unit tests · sample 77.4 B (10 vehicles, 27 columns, 19 findings, 9 high) · complete sample 100.0 A+')],
      ['Appealbook', L('청구는 구십 일 안에, 재결은 육십 일 안에', 'Ninety days to claim, sixty to decide'), L('접수·당사자 12·청구기간 90·180일 18·청구서 6항목 12·피청구인 10일 12·보정·심리 12·재결 60일 16·재결서·송달 10·고지·기록 8, 근거는 「행정심판법」(2023. 3. 21. 시행) 제17조·제28조·제27조·제24조·제30조·제32조·제45조·제46조·제48조·제58조 · 단위 시험 19 · 표본 10건·28열 69.4 C(지적 24 — 높음 8·보통 11·낮음 5, 90일을 넘긴 186일 두 행, 180일을 넘긴 202일 한 행, 60일을 넘긴 81일 세 행, 재결서 미송달 한 행, 12일 늦은 송달 두 행, 5번 청구인·취지·알게 된 날 빔, 3번 답변서·재결서 항목 부족, 8번 보정서 미제출, 3·9번 불복 안내 없음, 9번 위원회 없음) · 기준안 8건 100.0 A+', 'Receipt 12, period 18, claim 12, respondent 12, hearing 12, decision 16, service 10, notice 8 — the Administrative Appeals Act · 19 unit tests · sample 69.4 C (10 cases, 28 columns, 24 findings, 8 high) · complete sample 100.0 A+')],
      ['Furrow', L('부담금은 허가 전에, 지목은 준공 예순 날 안에', 'The charge before the permit, the land class in sixty days'), L('근거·구분 12·자격증명 7·4·14일 12·면적·지역 12·부담금 산정 18·납부 시기 12·독촉·가산금 12·복구·원상회복 12·지목·기록 10, 근거는 「농지법」·시행령(2026. 9. 18. 시행) 제8조④·제34조~제36조·제38조·시행령 제53조①·제38조⑧~⑩·제36조③·제42조①·제41조②·제8조의2① · 단위 시험 20 · 표본 10건·30열 83.0 B(지적 13 — 높음 8·보통 4·낮음 1, 1번 고지 1,200만 원 대 산정 1,500만 원, 2번 납부일 없이 독촉 21일, 4번 복구계획 없음, 5번 부담금·공시지가 빔, 6번 자격증명 12일 늦음, 7번 신청인 없음, 8번 지목변경 미신청, 9번 원상회복 미완·허가번호 없음, 고지 합계 51,850,000원) · 기준안 8건 100.0 A+', 'Basis 12, certificate 12, area 12, charge 18, payment 12, demand 12, restoration 12, land class 10 — the Farmland Act and its Decree · 20 unit tests · sample 83.0 B (10 parcels, 30 columns, 13 findings, 8 high) · complete sample 100.0 A+')]
    ].forEach(function (k, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(k[0]) + '</td><td><b>' + esc(k[1]) + '</b></td><td>' + esc(k[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('수치는 여덟 도구가 라이브 화면에 적은 그대로입니다 — Domicile 10건·32열 74.4 C(지적 19 — 높음 8·보통 8·낮음 3, 접수·신고인 10.8/12·14일 신고 11.2/16·사후확인 8.4/12·사실조사 7.0/10·최고·공고 9.8/14·직권조치 10.8/12·통지 8.4/14·이의·보존 8.0/10), Kinship 10건·26열 80.2 B(11 — 6·4·1, 9.6/16·7.2/8·14.0/14·10.8/12·9.8/14·10.8/12·9.6/12·8.4/12), Passline 10건·27열 73.0 C(17 — 12·4·1, 9.6/12·6.0/10·8.4/14·11.2/14·6.0/10·11.2/14·10.8/12·9.8/14), Strata 10건·33열 74.6 C(21 — 12·6·3, 11.2/16·9.8/14·9.8/14·9.6/12·7.0/10·9.6/12·9.6/12·8.0/10), Brokerline 10건·33열 77.2 B(18 — 11·5·2, 10.0/10·12.8/16·9.6/12·8.0/16·9.6/12·8.0/10·8.4/12·10.8/12), Wheelline 10대·27열 77.4 B(19 — 9·7·3, 12.6/14·12.6/18·8.0/10·12.0/20·9.0/10·11.2/14·7.2/8·4.8/6), Appealbook 10건·28열 69.4 C(24 — 8·11·5, 7.2/12·12.6/18·10.8/12·9.6/12·9.6/12·9.6/16·6.0/10·4.0/8), Furrow 10건·30열 83.0 B(13 — 8·4·1, 9.6/12·10.8/12·10.8/12·12.6/18·10.8/12·10.8/12·9.6/12·8.0/10)였고, 여덟 도구의 기준안 표본은 8건·8건 모두 100.0 A+가 됩니다. 단위 시험 18·15·24·28·21·21·19·20은 여덟 저장소를 받아 이 환경의 Node 22에서 node --test로 실제 실행해 166건 모두 통과했습니다. 여덟 다 신고·허가·등록이 적법했는지와 부과·보수가 정당한지를 판정하지 않고 감사·평가를 대신하지 않으며, 담당 기관의 판단과 원본 대장·증명서가 표보다 앞섭니다.', 'The figures are those the eight tools print on their live screens: Domicile reads 74.4 C on ten entries across thirty-two columns with 19 findings (8, 8 and 3; receipt 10.8/12, report 11.2/16, follow-up 8.4/12, inquiry 7.0/10, notice 9.8/14, action 10.8/12, notification 8.4/14, objection 8.0/10); Kinship 80.2 B on ten reports across twenty-six with 11 findings (6, 4, 1); Passline 73.0 C on ten applications across twenty-seven with 17 (12, 4, 1); Strata 74.6 C on ten investigations across thirty-three with 21 (12, 6, 3); Brokerline 77.2 B on ten brokerages across thirty-three with 18 (11, 5, 2); Wheelline 77.4 B on ten vehicles across twenty-seven with 19 (9, 7, 3); Appealbook 69.4 C on ten cases across twenty-eight with 24 (8, 11, 5); and Furrow 83.0 B on ten parcels across thirty with 13 (8, 4, 1). Each tool\'s complete sample reads 100.0 A+. The unit suites of 18, 15, 24, 28, 21, 21, 19 and 20 were cloned and run here on Node 22 with node --test, all 166 passing. None judges whether a report, permit or registration was lawful or a charge or fee justified, and none stands in for an audit; the institution\'s judgment and the original registers and certificates outrank the table.')) + '</p>');

    g.push('<h2 class="sec">39. ' + esc(L('확인 기준과 한계', 'Basis and limitations')) + '</h2>');
    g.push('<ul class="lim">');
    if (en) {
      g.push('<li>The eight works that followed that evening (211–218) were measured the same day from their live screens: Domicile read 74.4 C with 19 findings (8 high, 8 medium, 3 low) on ten entries across thirty-two columns, Kinship 80.2 B with 11 (6, 4, 1) on ten across twenty-six, Passline 73.0 C with 17 (12, 4, 1) on ten across twenty-seven, Strata 74.6 C with 21 (12, 6, 3) on ten across thirty-three, Brokerline 77.2 B with 18 (11, 5, 2) on ten across thirty-three, Wheelline 77.4 B with 19 (9, 7, 3) on ten across twenty-seven, Appealbook 69.4 C with 24 (8, 11, 5) on ten across twenty-eight and Furrow 83.0 B with 13 (8, 4, 1) on ten across thirty; each complete sample read 100.0 A+ when its preset was pressed. Their unit suites of 18, 15, 24, 28, 21, 21, 19 and 20 were cloned and run here on Node 22 with node --test, all 166 passing. All 218 gallery entries were confirmed with HTTP 200 on 10 December.</li>');
      g.push('<li>The two works that went up that evening (209–210) were measured the same day from their live screens: Roadhold read 76.2 B with 25 findings (9 high, 13 medium, 3 low) on twelve permits across thirty-two columns and Signbook 75.3 B with 21 findings (9, 9, 3) on twelve signs across twenty-nine; each complete sample — twelve permits and twelve signs — read 100.0 A+ when its preset was pressed. Their unit suites of 66 and 73 were cloned and run here on Node 22 with vitest, all 139 passing. All 210 gallery entries were confirmed with HTTP 200 on 10 December.</li>');
      g.push('<li>The four works that closed the night (205–208) were measured the same day from their live screens: Siteplan read 81.1 B with 18 findings (11 high, 4 medium, 3 low) on twelve parcels across twenty columns, Rndsettle 66.7 C with 20 findings (13, 6, 1) on ten projects across twenty-seven, Inspectline 82.7 B with 17 findings (6, 9, 2) on twelve inspections across thirty and Vigilbook 75.7 B with 19 findings (6, 9, 4) on twelve cases across twenty-seven; each complete sample — twelve parcels, ten projects, twelve inspections, twelve cases — read 100.0 A+ when its preset was pressed. Their unit suites of 25, 24, 50 and 58 were cloned and run here on Node 22 with vitest, all 157 passing. All 208 gallery entries were confirmed with HTTP 200 on 10 December.</li>');
      g.push('<li>The two works that closed the night (203–204) were measured the same day from their live screens: Charterline read 80.9 B with 12 findings (5 high, 4 medium, 3 low) on nine ordinances across twenty columns, ordinances averaging 81.8 with the weakest at 60.0, and Wastebook 77.8 B with 9 findings (5, 3 and 1) on ten loads across twenty-one columns, loads averaging 77.8 with four at 68.0; both complete samples read 100.0 A+ when their preset was pressed. Their unit suites of 35 and 34 were cloned and run here on Node 22 with vitest, all 69 passing. All 204 gallery entries were confirmed with HTTP 200 on 10 December.</li>');
      g.push('<li>The two works that closed the night (201–202) were measured the same day from their live screens: Postline read 81.3 B with 16 findings (6 high, 7 medium, 3 low) on fourteen items across twenty-two columns and Infogate 84.0 B with 15 findings (4, 10 and 1) on fourteen records across twenty-two columns; both complete samples read 100.0 A+ when their preset was pressed. Their unit suites of 22 and 22 were cloned and run here on Node 22 with vitest, all 44 passing. All 202 gallery entries were confirmed with HTTP 200 on 10 December.</li>');
      g.push('<li>The two works that closed the night (199–200) were measured the same day from their live screens: Carbonline read 75.2 B with 20 findings (8 high, 9 medium, 3 low) on twelve buildings across twenty-four columns and Payline 80.3 B with 12 findings (6, 6, none) on nine people across twenty-eight columns; both complete samples — twelve buildings and nine people — read 100.0 A+ when the preset was applied. Their unit suites of 20 and 21 were cloned and run here on Node 22 with vitest, all 41 passing. All 200 gallery entries were confirmed with HTTP 200 on 10 December.</li>');
      g.push('<li>The two works added later that night (197–198) were measured the same day from their live screens: Hireline read 75.7 B with 17 findings (6 high, 7 medium, 4 low) on twelve rows across twenty-four columns and Revolvingline 75.0 B with 16 findings (6, 9, 1) on twelve people across eighteen columns; both complete samples — twelve rows and twelve people — read 100.0 A+ when their presets were applied. Their unit suites of 30 and 30 were cloned and run here on Node 22 with vitest, all 60 passing. All 198 gallery entries were confirmed with HTTP 200 on 10 December.</li>');
      g.push('<li>The four works added at night (193–196) were measured the same day from their live screens: Fleetbook read 71.5 C with 17 findings (9 high, 6 medium, 2 low) on twelve rows across twenty-three columns, Afterhours 71.1 C with 12 findings (5, 5, 2) on seventeen rows for three people, Ratingline 78.4 B with 16 findings (10, 5, 1) on sixteen people in three units and Structcheck 72.0 C with 16 findings (8, 4, 4) on fourteen facilities; each complete sample — twelve rows, the rule-counted rows, sixteen people and fourteen facilities — read 100.0 A+ when its preset was applied. Their unit suites of 26, 26, 25 and 24 were cloned and run here on Node 22 with vitest, all 101 passing. All 196 gallery entries were confirmed with HTTP 200 on 10 December.</li>');
      g.push('<li>The two works added that evening (191–192) were measured the same day from their live screens: Docket read 71.9 C with 17 findings (5 high, 8 medium, 4 low) on twelve cases across twenty-two columns with claims of 287 million won, and Orderline 77.0 B with 17 findings (9, 6, 2) on twelve people across twenty-two columns, average probation 189 days; each complete sample — twelve cases and twelve people — read 100.0 A+ when its preset was applied. Their unit suites of 21 and 22 were cloned and run here with vitest, all 43 passing. All 192 gallery addresses answered HTTP 200.</li>');
      g.push('<li>The four works added later that afternoon (187–190) were measured the same day from their live screens: Declarline read 61.3 C with 16 findings (7 high, 8 medium, 1 low) on twelve people across nineteen columns, Safehold 71.8 C with 16 findings (5, 8, 3) on twelve sites, Floorbook 72.1 C with 22 findings (11, 7, 4) on twelve requests and Laurel 84.2 B with 17 findings (10, 6, 1) on twelve candidates, with every complete sample — twelve people, twelve sites, six requests and six candidates — at 100.0 A+. Their unit suites of 26, 24, 29 and 27 were cloned and run here with vitest, all 106 passing. All 190 gallery addresses answered HTTP 200.</li>');
      g.push('<li>The two works added in the afternoon of 10 December (185–186) were measured the same day from their live screens: Policyfile read 79.6 B with 25 findings (10 high, 11 medium, 4 low) on a fifteen-row, twenty-two-column sample, and Dueline 80.8 B with 26 findings (12, 9, 5) on seventeen notices across nineteen columns, with both complete samples — nine rows each — at 100.0 A+. Their unit suites of 33 and 33 were cloned and run here with vitest, all 66 passing. All 186 gallery addresses answered HTTP 200.</li>');
      g.push('<li>The two works added at the end of that noon (183–184) were measured the same day from their live screens: Giftgate read 78.8 B with 28 findings (25 high, 1 medium, 2 low) on a thirteen-row, eleven-column sample, and Cardline 73.1 C with 33 findings (13, 9, 11) on sixteen payments across twelve columns, with both complete samples at 100.0 A+. Their unit suites of 29 and 20 are the run records each repository reports and were not re-run here for the same environment reason. All 184 gallery addresses answered HTTP 200.</li>');
      g.push('<li>The two works added later that noon (181–182) were measured the same day from their live screens: Salvage read 82.2 B with 15 findings (6 high, 9 medium, none low) on a twelve-case, seventeen-column sample, and Honorline 84.3 B with 14 findings (7, 5, 2) on twelve payments across twenty-one columns, with both complete samples at 100.0 A+. Their unit suites of 23 and 22 are the run records each repository reports and were not re-run here for the same environment reason. All 182 gallery addresses answered HTTP 200.</li>');
      g.push('<li>The four works added at noon on 10 December (177–180) were measured the same day from their live screens: each tool’s own sample was read at 82.3 B with 17 findings, 78.9 B with 14, 76.2 B with 16 and 83.8 B with 14, against 100.0 A+ for the complete sample; their unit suites of 36, 30, 22 and 23 are the run records each repository reports and were not re-run here for the same environment reason. All 180 gallery addresses answered HTTP 200.</li>');
      g.push('<li>The four works added later that morning (173–176) were measured the same day from their live screens: each tool’s own sample button was pressed and read at 76.5 B, 77.4 B, 60.0 C and 81.2 B with 31, 25, 18 and 23 findings, and each complete sample at 100.0 A+; the unit suites of 30, 31, 33 and 35 are the run records each repository reports, not re-run here because this environment has no Node runtime. All 176 gallery addresses answered HTTP 200, and the 1920×1208 live screens were captured as 960×604 thumbnails.</li>');
      g.push('<li>The four works added last that morning (169–172) were measured the same day: Cascade 65.7 C and Perdiem 81.0 B, with the complete samples of both reading 100.0 A+, were pressed live here; Memorymark’s 76.1 B and Ocrproof’s 75.2 B with their complete 100.0 A+ samples come from the group’s live records of the same day. The unit suites of 51, 55, 57 and 53 are the run records each repository reports, not re-run here because this environment has no Node runtime. All 176 gallery addresses answered HTTP 200, and the 1920×1208 live screens were captured as 960×604 thumbnails.</li>');
      g.push('<li>The four works added at the end of that morning, just before these, were measured the same day from their live screens: the incomplete and complete samples were pressed on each tool and read at 78.2, 79.8, 77.8 and 78.5 against 100.0 A+, and the unit-test counts (52, 48, 54, 50) are those each repository reports, not re-run here. All 176 gallery addresses answered HTTP 200, and the 1920×1208 live screens were captured as 960×604 thumbnails.</li>');
      g.push('<li>The six works added later again on the morning of 10 December (159–164) were measured the same day from their live screens: the incomplete and complete samples were pressed on each tool and read at 60.2 to 80.5 and 100.0 A+, and the unit suites of 34, 32, 58, 64, 58 and 62 were cloned and run here with vitest, all passing. All 164 gallery addresses answered HTTP 200, and the 1920px representative screens were captured as 960×604 thumbnails.</li>');
      g.push('<li>The four works added later on the morning of 10 December were measured the same day from their live screens: the incomplete and complete samples were pressed on each tool and read at 52.6 to 68.9 and 100.0 A+, and the unit suites of 38, 31, 55 and 57 were cloned and run here with vitest, all passing. All 158 gallery addresses answered HTTP 200, and the 1920px representative screens were captured as 960×604 thumbnails.</li>');
      g.push('<li>The six works added on the morning of 10 December were measured on the same day from their live screens: the incomplete and complete samples were pressed on each tool and read at 45.0 to 78.1 and 100.0 A+, the unit-test counts are those each repository reports, and the suites were not re-run here. All 154 gallery addresses answered HTTP 200, and the 1920px representative screens were captured as 960×604 thumbnails.</li>');
      g.push('<li>All earlier figures were checked on 6 December 2026 against each service’s live screen and public repository; no figure was copied from a plan. The 7 December figures were checked the same day — golden 180/180 (run 47718619556), the law chatbot /health (version 11.1, 57 articles, 305 paragraphs) and the ui-craft v1.2.1 strict audits of the ticket roll, this portfolio and the public-ax hub.</li>');
      g.push('<li>“Live” means the public address answered and the described screen was present at that time. Availability can change without notice.</li>');
      g.push('<li>The 2,268 calls and 457,534 KRW spent are the builder’s measured balance and call logs at 23:47 KST on 5 December 2026; the remaining 142,466 KRW (23.7%, about 705 calls) is held for review calls until 11 December 15:00 KST.</li>');
      g.push('<li>This summary is generated in the browser from the data above. It sends nothing to a server, and the .doc is Word-compatible HTML with a UTF-8 BOM, the same form used by the other documents on the site.</li>');
      g.push('<li>The four night features (20:10–20:29 KST) are in commits d71d77f/bd945c9, 20923d5/4cf528b/70fe5ae, e7e5f08 and aacafe3/71a5d79; the distributions quoted are those the live panels drew for the unfiltered case list.</li>');
      g.push('<li>The morning files are in commits 9f69707, 7a7c332, 825af30/8462bb1 and 9cf8089. The .ics files parsed under icalendar and dateutil; the .doc files were checked for UTF-8 BOM and WordprocessingML structure, but opening them in Microsoft Word or Hangul was not tested here.</li>');
      g.push('<li>The afternoon additions are in commits 3759a7d (insta-carousel-skill v1.2.0), 360c794/28a6704/af9d19e/decb942 (archives-restore-kr) and d7c8268/b92bc85 (project-eun). Both .zip generators store files uncompressed with UTF-8 name flags (0x0800); the portfolio’s own one-click package was downloaded and tested for integrity, and the two project ZIPs were checked in code, not by downloading them here.</li>');
      g.push('<li>The design audit (09:40 KST) covers the 23-page roster of public pages; the KoFIU prompt page opened on 6 December is not in that count and currently sits at 93.0 A.</li>');
      g.push('<li>Ten of the sixteen web-session repositories were verified at HTTPS 200 on 6 December 2026 at 11:20 KST and the six added in the evening at 16:46 KST; every file and commit was scanned for secrets and tokens before they went public. The site’s status button now checks all twenty-eight addresses.</li>');
      g.push('<li>The competition result has not been announced; the English editions carry a placeholder ISBN and are not yet on sale.</li>');
      g.push('<li>The night’s four lines are in commits 9834812/c7fbdb1/98f67d4/2cbdc17/4d2d262/da365ec/1b47b66 (FIU portal), d5d8ba8/3897b82/dcb9931/0f00450/b028192/1209979 (six new works), 6996cd8/f28fac6/03e381e/72be6ad/5d4d514 (five services) and ef0af43/fa1a750 (korea-archive-mcp). The six .zip files were downloaded live and passed zipfile.testzip() with their entries and CRCs checked; the five .doc briefings were confirmed as one page by Chromium A4 printing, but setting them in Microsoft Word or Hangul was not tested here.</li>');
      g.push('<li>For the FIU intro film only its length, codec and full-length decode were checked; the audio itself was not listened through. Its file length is 42.458 seconds, not the 41.40 seconds of the earlier cut.</li>');
      g.push('<li>The two one-page briefs are in commits 5f3627a/349a97f (archive-tools) and 9f18741/8015609 (korea-archive-marketplace). Both were downloaded from their live sites and printed to A4 in Chromium: one page each, UTF-8 BOM, 0 bytes sent out while they were made. Setting them in Microsoft Word or Hangul was not tested here.</li>');
      g.push('<li>The midday figures of 7 December were measured the same day: paper v20’s ./verify.sh was run here (15 PASS / 0 FAIL; eight submission links present; reproduction file count 14), EduZoom’s static checks ran 16/16, the three semi-dashboard option endpoints answered 200 live with 95,457 B, 4,693 B and 2,708 B, and nextsast’s 1,031 passed / 5 skipped figure is the repository’s own pytest record. The 1 min 54 s film’s length (114.0 s) was read from the file with ffprobe; its audio was not listened through here.</li>');
      g.push('<li>The afternoon figures of 7 December were measured the same day. The agentic layer was checked against the deployed base https://korea-archive-mcp.vercel.app at 15:09 KST — 35 of 35 checks passed across seventeen spec paths, an MCP handshake and tool call, the runtime, both viewports and the bridge frame — and the golden set of 181 is the case count in tests/golden.json. Retention Keeper’s 83 passed, zero type errors, zero secret findings and the manifest’s zero errors are the repository’s recorded verification (its devDependencies are not installed here, so the suite was not re-run). The Cloudflare application is evidenced by its completion screen; no confirmation mail had arrived. Both films’ length, resolution and loudness were read with ffprobe and loudnorm, but their audio was not listened through, and the press kit’s six pages were confirmed from its page previews. The four new works’ unit tests ran through each repository’s own harness (35/31/29/32 passed, H1–H7 12/12 each); Microsoft Learn’s public profile shows zero badges when signed out, so its figures come from the signed-in screen of 9 December 21:27.</li>');

    } else {
      g.push('<li>12.10 저녁에 이어 더한 여덟 점(211~218)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Domicile 10건·32열 74.4 C(지적 19 — 높음 8·보통 8·낮음 3), Kinship 10건·26열 80.2 B(11 — 6·4·1), Passline 10건·27열 73.0 C(17 — 12·4·1), Strata 10건·33열 74.6 C(21 — 12·6·3), Brokerline 10건·33열 77.2 B(18 — 11·5·2), Wheelline 10대·27열 77.4 B(19 — 9·7·3), Appealbook 10건·28열 69.4 C(24 — 8·11·5), Furrow 10건·30열 83.0 B(13 — 8·4·1)였고, 여덟 도구의 기준안 표본은 모두 100.0 A+가 됩니다. 단위 시험 18·15·24·28·21·21·19·20은 여덟 저장소를 받아 이 환경의 Node 22에서 node --test로 실제 실행해 166건 모두 통과했습니다. 전시장 218점 전 주소는 2026-12-10에 HTTP 200을 확인했습니다.</li>');
      g.push('<li>12.10 저녁에 더한 두 점(209~210)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Roadhold는 12건·32열 표본에서 76.2 B(지적 25 — 높음 9·보통 13·낮음 3), Signbook은 12건·29열 표본에서 75.3 B(지적 21 — 높음 9·보통 9·낮음 3)였고, 두 도구의 기준안 표본은 12건·12건 모두 100.0 A+가 됩니다. 단위 시험 66·73은 두 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 139건 모두 통과했습니다. 전시장 210점 전 주소는 2026-12-10에 HTTP 200을 확인했습니다.</li>');
      g.push('<li>12.10 밤 늦게 더한 네 점(205~208)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Siteplan은 12필지·20열 표본에서 81.1 B(지적 18 — 높음 11·보통 4·낮음 3), Rndsettle은 10과제·27열에서 66.7 C(지적 20 — 높음 13·보통 6·낮음 1), Inspectline은 12건·30열에서 82.7 B(지적 17 — 높음 6·보통 9·낮음 2), Vigilbook은 12건·27열에서 75.7 B(지적 19 — 높음 6·보통 9·낮음 4)였고, 네 도구의 기준안 표본은 12필지·10과제·12건·12건 모두 100.0 A+가 됩니다. 단위 시험 25·24·50·58은 네 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 157건 모두 통과했습니다. 전시장 208점 전 주소는 2026-12-10에 HTTP 200을 확인했습니다.</li>');
      g.push('<li>12.10 밤의 마지막에 더한 두 점(203~204)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Charterline은 9건·20열 표본에서 80.9 B(지적 12 — 높음 5·보통 4·낮음 3, 법규 평균 81.8·최저 4번 60.0), Wastebook은 10건·21열 표본에서 77.8 B(지적 9 — 높음 5·보통 3·낮음 1, 건 평균 77.8·최저 68.0이 네 건)였고, 두 도구 모두 화면의 기준안 표본을 적용하면 9건·10건이 100.0 A+가 됩니다. 단위 시험 35·34는 두 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 69건 모두 통과했습니다. 전시장 204점 전 주소는 2026-12-10에 HTTP 200을 확인했습니다.</li>');
      g.push('<li>12.10 밤을 닫으며 더한 두 점(201~202)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Postline은 14건·22열 표본에서 81.3 B(지적 16 — 높음 6·보통 7·낮음 3, 요금 24,560원·우편물 평균 95.9), Infogate는 14건·22열 표본에서 84.0 B(지적 15 — 높음 4·보통 10·낮음 1, 조회 141건·기록 평균 95.3)였고, 두 도구 모두 화면의 기준안 표본을 적용하면 14건이 100.0 A+가 됩니다. 단위 시험 22·22는 두 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 44건 모두 통과했습니다. 전시장 전 주소는 2026-12-10에 HTTP 200을 확인했습니다.</li>');
      g.push('<li>12.10 밤의 마지막에 더한 두 점(199~200)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Carbonline은 12동·24열 표본에서 75.2 B(지적 20 — 높음 8·보통 9·낮음 3, 총배출 5,347.9 tCO2e·건물 평균 94.2), Payline은 9명·28열 표본에서 80.3 B(지적 12 — 높음 6·보통 6·낮음 0, 지급 32,065,500원·행 평균 96.0)였고, 두 도구 모두 화면의 기준안 표본을 적용하면 12동·9명이 100.0 A+가 됩니다. 단위 시험 20·21은 두 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 41건 모두 통과했습니다. 전시장 전 주소는 2026-12-10에 HTTP 200을 확인했습니다.</li>');
      g.push('<li>12.10 밤에 이어 더한 두 점(197~198)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Hireline은 12건·24항목 표본에서 75.7 B(지적 17 — 높음 6·보통 7·낮음 4), Revolvingline은 12명·18열 표본에서 75.0 B(지적 16 — 높음 6·보통 9·낮음 1)였고, 두 도구 모두 화면의 기준안 표본을 적용하면 12건·12명이 100.0 A+가 됩니다. 단위 시험 30·30은 두 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 60건 모두 통과했습니다. 전시장 198점 전 주소는 2026-12-10에 HTTP 200을 확인했습니다.</li>');
      g.push('<li>12.10 밤에 더한 네 점(193~196)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Fleetbook은 12행·23열 표본에서 71.5 C(지적 17 — 높음 9·보통 6·낮음 2), Afterhours는 17행·3명 표본에서 71.1 C(지적 12 — 높음 5·보통 5·낮음 2, 57시간 초과 1건 68.5시간), Ratingline은 16명·단위 3곳 표본에서 78.4 B(지적 16 — 높음 10·보통 5·낮음 1), Structcheck는 14곳 표본에서 72.0 C(지적 16 — 높음 8·보통 4·낮음 4)였고, 네 도구 모두 화면의 기준안 표본을 적용하면 12행·17행·16명·14곳이 100.0 A+가 됩니다. 단위 시험 26·26·25·24는 네 저장소를 받아 이 환경의 Node 22에서 vitest로 실제 실행해 101건 모두 통과했습니다. 전시장 196점 전 주소는 2026-12-10에 HTTP 200을 확인했습니다.</li>');
      g.push('<li>12.10 저녁에 더한 두 점(191~192)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Docket은 12건·22열 표본(청구금액 합계 2억 8,700만원)에서 71.9 C(지적 17 — 높음 5·보통 8·낮음 4), Orderline은 12명·22열 표본(평균 시보 189일)에서 77.0 B(지적 17 — 높음 9·보통 6·낮음 2)였고, 두 도구 모두 화면의 기준안 표본을 적용하면 12건·12명이 100.0 A+가 됩니다. 단위 시험 21·22는 두 저장소를 받아 vitest로 이 환경에서 실제 실행해 43건 모두 통과를 확인했습니다. 전시장 192개 주소는 모두 HTTP 200으로 응답했습니다.</li>');
      g.push('<li>12.10 오후에 이어 더한 네 점(187~190)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Declarline은 12명·19열 표본에서 61.3 C(지적 16 — 높음 7·보통 8·낮음 1), Safehold는 12곳 표본에서 71.8 C(지적 16 — 높음 5·보통 8·낮음 3), Floorbook은 12건 표본에서 72.1 C(지적 22 — 높음 11·보통 7·낮음 4), Laurel은 12명 표본에서 84.2 B(지적 17 — 높음 10·보통 6·낮음 1)였고, 네 도구의 갖춘 표본(12명·12곳·6건·6명)은 모두 100.0 A+였습니다. 단위 시험 26·24·29·27은 네 저장소를 받아 vitest로 이 환경에서 실제 실행해 106건 모두 통과를 확인했습니다. 전시장 190개 주소는 모두 HTTP 200으로 응답했습니다.</li>');
      g.push('<li>12.10 오후에 더한 두 점(185~186)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Policyfile은 15건·22열 표본에서 79.6 B(지적 25 — 높음 10·보통 11·낮음 4), Dueline은 17건·19열 표본에서 80.8 B(지적 26 — 높음 12·보통 9·낮음 5, 징수율 70.5%)로, 두 도구의 갖춘 표본 9건은 모두 100.0 A+였습니다. 단위 시험 33·33은 두 저장소를 받아 vitest로 이 환경에서 실제 실행해 66건 모두 통과를 확인했습니다. 전시장 186개 주소는 모두 HTTP 200으로 응답했습니다.</li>');
      g.push('<li>12.10 낮 마지막에 더한 두 점(183~184)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Giftgate는 13건·11열 표본에서 78.8 B(지적 28 — 높음 25·보통 1·낮음 2), Cardline은 16건·12열 표본에서 73.1 C(지적 33 — 높음 13·보통 9·낮음 11)로, 두 도구의 갖춘 표본은 모두 100.0 A+였습니다. 단위 시험 29·20은 각 저장소가 보고한 실행 기록으로 이 환경에 Node 런타임이 없어 다시 돌리지 못했습니다. 전시장 184개 주소는 모두 HTTP 200으로 응답했습니다.</li>');
      g.push('<li>12.10 낮에 이어 더한 두 점(181~182)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. Salvage는 12건·17열 표본에서 82.2 B(지적 15 — 높음 6·보통 9·낮음 0), Honorline은 12건·21열 표본에서 84.3 B(지적 14 — 높음 7·보통 5·낮음 2)로, 두 도구의 갖춘 표본은 모두 100.0 A+였습니다. 단위 시험 23·22는 각 저장소가 보고한 실행 기록으로 이 환경에 Node 런타임이 없어 다시 돌리지 못했습니다. 전시장 182개 주소는 모두 HTTP 200으로 응답했습니다.</li>');
      g.push('<li>12.10 낮에 더한 네 점(177~180)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. 각 도구의 표본을 눌러 Costline 82.3 B(지적 17)·Untangle 78.9 B(14)·Leaveline 76.2 B(16)·Reprimand 83.8 B(14), 갖춘 표본은 넷 다 100.0 A+임을 확인했고, 단위 시험 36·30·22·23은 각 저장소가 보고한 실행 기록으로 이 환경에 Node 런타임이 없어 다시 돌리지 못했습니다. 전시장 180개 주소는 모두 HTTP 200으로 응답했습니다.</li>');
      g.push('<li>12.10 오전에 이어 더한 네 점(173~176)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. 각 도구의 표본 단추를 눌러 76.5 B·77.4 B·60.0 C·81.2 B와 지적 31·25·18·23건, 갖춘 표본 100.0 A+를 확인했고, 단위 시험 30·31·33·35건은 각 저장소가 밝힌 실행 기록의 값이며 이 환경에 Node 런타임이 없어 다시 돌리지는 않았습니다. 전시장 176개 주소는 HTTP 200을 확인했고, 1920×1208 라이브 화면을 찍어 960×604 썸네일로 썼습니다.</li>');
      g.push('<li>12.10 오전에 이어 마지막으로 더한 네 점(169~172)의 수치도 같은 날 확인했습니다. Cascade 65.7 C와 Perdiem 81.0 B, 두 도구의 갖춘 표본 100.0 A+는 이번에 라이브에서 표본 단추를 직접 눌러 읽었고, Memorymark의 76.1 B와 Ocrproof의 75.2 B, 두 도구의 갖춘 표본 100.0 A+는 같은 날 BJ그룹의 라이브 실측 기록에서 옮겼습니다. 단위 시험 51·55·57·53건은 각 저장소가 밝힌 실행 기록의 값이며 이 환경에 Node 런타임이 없어 다시 돌리지는 않았습니다. 전시장 176개 주소는 HTTP 200을 확인했고, 1920×1208 라이브 화면을 찍어 960×604 썸네일로 썼습니다.</li>');
      g.push('<li>12.10 오전 마지막에 더한 네 점의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. 요건이 빠진 표본과 갖춘 표본을 각 도구의 표본 단추로 눌러 78.2·79.8·77.8·78.5와 100.0 A+를 확인했고, 단위 시험 52·48·54·50건은 각 저장소가 밝힌 실행 기록의 값이며 이 환경에서 다시 돌리지는 않았습니다. 전시장 176개 주소는 HTTP 200을 확인했고, 1920×1208 라이브 화면을 찍어 960×604 썸네일로 썼습니다.</li>');
      g.push('<li>12.10 오전에 다시 이어 더한 여섯 점(159~164)의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. 요건이 빠진 표본과 갖춘 표본을 각 도구의 표본 단추로 눌러 60.2~80.5와 100.0 A+를 확인했고, 단위 시험 34·32·58·64·58·62건은 저장소를 받아 vitest로 실제 실행해 전부 통과를 확인했습니다. 전시장 164개 주소는 HTTP 200을 확인했고, 1920px 대표 화면을 찍어 960×604 썸네일로 썼습니다.</li>');
      g.push('<li>12.10 오전에 이어 더한 네 점의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. 요건이 빠진 표본과 갖춘 표본을 각 도구의 표본 단추로 눌러 52.6~68.9와 100.0 A+를 확인했고, 단위 시험 38·31·55·57건은 저장소를 받아 vitest로 실제 실행해 전부 통과를 확인했습니다. 전시장 158개 주소는 HTTP 200을 확인했고, 1920px 대표 화면을 찍어 960×604 썸네일로 썼습니다.</li>');
      g.push('<li>12.10 오전에 더한 여섯 점의 수치는 같은 날 라이브 화면에서 직접 읽었습니다. 요건이 빠진 표본과 갖춘 표본을 각 도구의 표본 단추로 눌러 45.0~78.1과 100.0 A+를 확인했고, 단위 시험 수는 각 저장소가 밝힌 실행 기록의 값이며 여기서 다시 돌리지는 않았습니다. 전시장 154개 주소는 HTTP 200을 확인했고, 1920px 대표 화면을 찍어 960×604 썸네일로 썼습니다.</li>');
      g.push('<li>2026-12-06 이전의 모든 수치는 그날 각 서비스의 라이브 화면과 공개 저장소에서 확인한 값이며, 기획서의 예정치를 옮기지 않았습니다.</li>');
      g.push('<li>‘라이브’는 확인 시점에 공개 주소가 응답하고 설명한 화면이 실제로 있었음을 뜻합니다. 이후 가용성은 달라질 수 있습니다.</li>');
      g.push('<li>2,268회와 집행 457,534원은 2026-12-05 23:47 KST 빌더 실잔액·호출 기록 기준이고, 남은 142,466원(23.7%·약 705회분)은 12-11 15:00까지 심사용 호출로 남겨 두었습니다.</li>');
      g.push('<li>이 요약서는 위 데이터로 브라우저 안에서만 생성하며 서버로 보내는 값이 없습니다. .doc은 UTF-8 BOM을 붙인 Word 호환 HTML로, 사이트의 다른 문서와 같은 방식입니다.</li>');
      g.push('<li>밤의 네 기능(20:10–20:29 KST)은 커밋 d71d77f·bd945c9, 20923d5·4cf528b·70fe5ae, e7e5f08, aacafe3·71a5d79에 있으며, 적은 분포는 라이브 패널이 필터 없는 사례 전체로 그린 값입니다.</li>');
      g.push('<li>오전의 네 기능은 커밋 9f69707, 7a7c332, 825af30·8462bb1, 9cf8089에 있습니다. .ics는 icalendar·dateutil로 파싱했고, .doc은 UTF-8 BOM과 WordprocessingML 구성을 확인했지만 워드·한글 프로그램에서 여는 시험은 이 환경에서 하지 못했습니다.</li>');
      g.push('<li>오후의 세 기능은 커밋 3759a7d(insta-carousel-skill v1.2.0), 360c794·28a6704·af9d19e·decb942(archives-restore-kr), d7c8268·b92bc85(project-eun)에 있습니다. 두 사이트의 .zip 생성기는 무압축(store)과 UTF-8 파일명 플래그(0x0800)를 코드에서 확인했고, 이 사이트의 원클릭 패키지는 실제로 내려받아 무결성을 시험했습니다.</li>');
      g.push('<li>디자인 17선 감사(09:40 KST)는 공개 23쪽 로스터 기준이고, 12.06에 새로 열린 KoFIU 프롬프트 페이지는 그 집계에 넣지 않았습니다(현재 93.0 A).</li>');
      g.push('<li>웹세션 16선 가운데 열 점은 2026-12-06 11:20 KST에, 저녁에 더한 여섯 점은 같은 날 16:46 KST에 주소를 직접 열어 HTTPS 200을 확인했고, 공개 전에 전 파일·커밋 이력을 비밀키·토큰 패턴으로 스캔해 지웠습니다. 사이트의 상태 확인 버튼은 28개 주소를 모두 조회합니다.</li>');
      g.push('<li>공모전 결과는 아직 발표되지 않았고, 영문판은 ISBN 자리표시자 상태로 아직 판매하지 않습니다.</li>');
      g.push('<li>밤의 네 갈래는 커밋 9834812·c7fbdb1·98f67d4·2cbdc17·4d2d262·da365ec·1b47b66(kofiu 포털), d5d8ba8·3897b82·dcb9931·0f00450·b028192·1209979(신규 6종), 6996cd8·f28fac6·03e381e·72be6ad·5d4d514(다섯 서비스), ef0af43·fa1a750(korea-archive-mcp)에 있습니다. 여섯 점의 .zip은 라이브에서 실제로 내려받아 zipfile.testzip()=None과 항목·CRC를 확인했고, 다섯 서비스의 .doc은 Chromium A4 인쇄로 1쪽을 확인했지만 워드·한글 실기 조판은 이 환경에서 열어 보지 못했습니다.</li>');
      g.push('<li>FIU 포털의 인트로 영상은 길이·코덱·전 구간 디코드만 확인했고 오디오 내용 자체를 들어 보지는 않았습니다. 파일 길이는 41.40초가 아니라 실제 파일 기준 42.458초입니다.</li>');
      g.push('<li>두 1장 브리핑은 커밋 5f3627a·349a97f(archive-tools), 9f18741·8015609(korea-archive-marketplace)에 있습니다. 둘 다 라이브에서 실제로 내려받아 Chromium A4 인쇄로 각 1쪽, UTF-8 BOM, 생성 중 외부 전송 0B를 확인했으며, 워드·한글 실기 조판은 이 환경에서 열어 보지 못했습니다.</li>');
      g.push('<li>12-07 수치는 같은 날 라이브 화면·워크플로 실행·커밋으로 확인했습니다 — 골든 180/180(run 47718619556), health.yml v5.2(run 47724541574), 법령 챗봇 /health(version 11.1·57조문·305항), 회고 페이지·이 사이트·발제 허브의 ui-craft v1.2.1 strict 감사입니다. 회고 메모는 이 브라우저의 localStorage에만 남고, .json 복원은 스키마 검증 후 확인을 거칩니다.</li>');
      g.push('<li>12-07 낮의 수치는 같은 날 실측했습니다 — 논문 v20의 ./verify.sh를 이 환경에서 직접 돌려 15 PASS / 0 FAIL과 투고 부속 8종 링크·재현 저장소 14파일을 확인했고, EduZoom 정적 검사 16/16, semi-dashboard 옵션 3종의 라이브 200(95,457B·4,693B·2,708B)을 직접 호출해 확인했습니다. nextsast의 1,031 passed·5 skipped는 저장소가 기록한 pytest 결과이며, 1분 54초 영상의 길이는 ffprobe로 114.0초를 읽어 확인했을 뿐 오디오 내용을 들어 보지는 않았습니다.</li>');
      g.push('<li>12-07 오후의 수치도 같은 날 실측했습니다 — 에이전트 웹은 배포 주소(https://korea-archive-mcp.vercel.app)를 기준으로 15:09 KST에 35/35를 통과했고(17경로·MCP 핸드셰이크·런타임·1920/390·브리지), 골든 181은 tests/golden.json의 케이스 수입니다. Retention Keeper의 83 passed·타입 오류 0·시크릿 0·매니페스트 오류 0은 저장소가 기록한 검증 결과이며(이 환경에는 devDependencies가 없어 재실행하지 않았습니다), Cloudflare 접수는 완료 화면으로만 확인했고 확인 메일은 받지 못했습니다. 두 영상의 길이·해상도·음량은 ffprobe·loudnorm으로 읽었을 뿐 오디오 내용을 들어 보지는 않았고, 프레스킷 6쪽은 페이지 미리보기로 확인했습니다. 새 네 점의 단위 시험은 각 저장소 하네스로 직접 돌려 35·31·29·32개 전부 통과(H1~H7 12/12)를 확인했고, Microsoft Learn 공개 프로필은 로그인하지 않으면 배지가 0으로 보여 수치는 12-09 21:27 로그인 화면에서 확인한 값입니다.</li>');

    }
    g.push('</ul>');

    g.push('<p class="sig"><b>송창기</b><br>2026-12-09<br><span class="stamp">' + esc(L('위와 같이 포트폴리오·성과를 정리합니다. · 국가기록원 기록관리교육센터', 'The portfolio and results above are submitted as summarised. · National Archives of Korea, Records Management Education Center')) + '</span></p>');

    g.push('</div></body></html>');
    return g.join('\n');
  }

  function fileName(lang) {
    return lang === 'en'
      ? 'SongChanggi_Portfolio_Summary_' + STAMP + '.doc'
      : '송창기_포트폴리오_성과요약서_' + STAMP + '.doc';
  }

  function download(lang) {
    var html = build(lang);
    var blob = new Blob(['\ufeff' + html], { type: 'application/msword;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = fileName(lang);
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    return { name: a.download, bytes: blob.size };
  }

  function status(el, lang, res) {
    if (!el) return;
    var kb = Math.max(1, Math.round(res.bytes / 1024));
    el.textContent = lang === 'en'
      ? 'Generated ' + res.name + ' · ' + kb + ' KB · nothing sent out'
      : res.name + ' · ' + kb + 'KB 생성 완료 · 외부 전송 0건';
    el.hidden = false;
  }

  function bind() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-summary-doc]'));
    if (!btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-summary-doc') === 'en' ? 'en' : (btn.getAttribute('data-summary-doc') === 'ko' ? 'ko' : (isEn() ? 'en' : 'ko'));
        var res = download(lang);
        var target = document.getElementById(btn.getAttribute('data-status-target') || '');
        status(target || btn.parentNode.querySelector('.sumdoc-status'), lang, res);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }

  /* 검증용(읽기 전용) */
  window.__pfSummary = { build: build, fileName: fileName, data: { services: SERVICES, websessions: WEBSESSIONS, books: BOOKS, talks: TALKS, night: NIGHT, morning: MORNING, afternoon: AFTERNOON, today: TODAY, midday: MIDDAY, afternoon2: AFTERNOON2 } };
})();
