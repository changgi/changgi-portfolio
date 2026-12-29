/* 송창기 포트폴리오 — 「송창기 AI·기록관리 협업 제안 브리핑(.doc)」
   협업 유형·기관명·관심 서비스를 고르면, 브라우저 안에서만 A4 공문서형 .doc
   (Word 호환 HTML · UTF-8 BOM)을 만들어 내려받습니다. 외부 전송 0건. 2026.12.06 */
(function () {
  'use strict';

  var SITE = 'https://changgi.archives.ai.kr/';
  var MAIL = 'warpies@gmail.com';

  /* ── 12대 라이브 서비스 (portfolio-summary.js와 같은 실측값, 2026-12-06 기준) ── */
  var SERVICES = [
    {
      k: 'archive-tools',
      ko: '고문서 한 장 — 판독·빈칸 추정', en: '"One Old Document" — reading and gap inference',
      kf: '726건(200편) · MCP 13도구 · 빈칸 373자리 후보',
      ef: '726 documents (200 vols) · 13 MCP tools · 373 gap candidates',
      u: 'https://archive-tools-web.archives.ai.kr/presentation/studio.html?tour=1'
    },
    {
      k: 'kofiu-harness',
      ko: '0바이트 업무 하네스 — 망분리 금융 분석', en: 'Zero-byte work harness — air-gapped analysis',
      kf: 'R1~R13 · 회귀 417/417 · 프롬프트 12종 워크북(.doc)',
      ef: 'R1–R13 · 417/417 tests · 12-prompt workbook (.doc)',
      u: 'https://kofiu.archives.ai.kr/harness/'
    },
    {
      k: 'archive-bm-tools',
      ko: '기록물관리기준표 · 보존기간 MCP', en: 'Retention schedules — records MCP',
      kf: '10,084행 · 176/176 시험 · 심의 의결서(.doc)',
      ef: '10,084 rows · 176/176 tests · resolution form (.doc)',
      u: 'https://archive-bm-tools-web.archives.ai.kr/promo/'
    },
    {
      k: 'korea-archive-mcp',
      ko: '8개국 43채널 통합검색 원격 MCP', en: '43-channel archive search MCP',
      kf: '43채널 · 20도구 · 소장기관·유형 분포·비교 CSV',
      ef: '43 channels · 20 tools · holder/type bars, comparison CSV',
      u: 'https://korea-archive-mcp.vercel.app/channels'
    },
    {
      k: 'public-ax',
      ko: '공공AX 언컨퍼런스 발제 제안 허브', en: 'Public AX Unconference talk proposal',
      kf: '기록관리 MCP 3종 · 45도구 · 발제 제안',
      ef: '3 records MCPs · 45 tools · talk on 18 Dec',
      u: 'https://changgi.archives.ai.kr/public-ax.html'
    },
    {
      k: 'global-archive',
      ko: 'Europeana 47개국 연구 동향 모니터', en: 'Europeana research monitor, 47 countries',
      kf: '6,336만 건 · 71회 API · 소장처 8곳 가이드·수집 계획서(.doc)',
      ef: '63.4M records · 71 API calls · 8 holding guides, collection plan (.doc)',
      u: 'https://changgi.github.io/global-archive-research-monitor/'
    },
    {
      k: 'open-go-kr',
      ko: 'open.go.kr 원문정보 수집·판정', en: 'open.go.kr collection and disclosure review',
      kf: '112만 건 · 판정 5프리셋 · 청구서·이의신청서(.doc)',
      ef: '1.12M documents · 5 presets · request and objection (.doc)',
      u: 'https://changgi.github.io/open-go-kr-archive/'
    },
    {
      k: 'project-eun',
      ko: '은평구시설관리공단 20년 기관변천사', en: 'Eunpyeong facilities corporation — 20 years',
      kf: '연혁 24건 · 5단계 · 발표 대본(.doc)·기념일 11건(.ics)',
      ef: '24 milestones · 5 phases · speaking script (.doc), 11 anniversaries (.ics)',
      u: 'https://changgi.github.io/project-eun/'
    },
    {
      k: 'nara-ai-project',
      ko: '국가기록물 AI 11단계 파이프라인', en: 'National records AI — eleven-stage pipeline',
      kf: '11단계 · MCP 47도구 · 일정 12건(.ics)·인수인계 매뉴얼(.doc)',
      ef: '11 stages · 47 MCP tools · 12 events (.ics), handover manual (.doc)',
      u: 'https://changgi.github.io/nara-ai-project/'
    },
    {
      k: 'archives-restore-kr',
      ko: '기록유산 복원 아카이브 — 전후 비교·예산', en: 'Archives restoration — before/after and budget',
      kf: '45사례 · 13개 언어 · 3축 분포·사례 보고서(.doc)',
      ef: '45 cases · 13 languages · three-axis bars, case report (.doc)',
      u: 'https://changgi.github.io/archives-restore-kr/'
    },
    {
      k: 'korea-archive-marketplace',
      ko: '기록관리 AI 마켓플레이스', en: 'Records AI marketplace',
      kf: '플러그인 1 · 원격 MCP 3 · 스킬 11 · 도입 검토서(.doc)',
      ef: '1 plugin · 3 remote MCPs · 11 skills · review (.doc)',
      u: 'https://changgi.github.io/korea-archive-marketplace/'
    },
    {
      k: 'insta-carousel-skill',
      ko: '발굴조사 → 인스타 카드뉴스 스킬', en: 'From research to Instagram card news',
      kf: '1080px 정사각 카드 · 6–10장 · MIT',
      ef: '1080 px square cards · 6–10 cards · MIT',
      u: 'https://changgi.github.io/insta-carousel-skill/'
    }
  ];

  /* ── 협업 유형 4종 ───────────────────────────────────── */
  var TYPES = {
    public: {
      ko: '공공기관·지자체', en: 'Public agency',
      ko2: '중앙부처 · 지자체 · 교육청 · 공공기관 · 박물관', en2: 'Ministry, local government, education office, public institution, museum',
      leadKo: '망분리된 사무실 PC에서도 파일이 밖으로 나가지 않는 업무 하네스와 기록관리 MCP를, 기관이 이미 쓰는 기록과 업무 흐름에 맞춰 붙입니다. 교육과 도입 검토를 한 줄기로 묶어, 결재에 올릴 문서까지 함께 드립니다.',
      leadEn: 'A work harness whose files never leave an air-gapped office PC, and records MCP servers fitted to the records and workflows the institution already uses. Training and adoption review run as one line, and the documents that go up for approval come with them.',
      scopeKo: [
        ['전 직원 생성형 AI 특강', '120분 · 상시학습 2시간 · 기관 업무 문서로 실습, 망분리 환경 기준 포함'],
        ['0바이트 업무 하네스 진단·설치', '외부 전송 0 B 설계, 회귀 417/417, Windows·macOS·Linux 배포 패키지(UTF-8)'],
        ['기록관리 MCP 3종 연동', '43채널 통합검색 20도구 · 보존기간 판정 12도구 · 고문서 큐레이션 13도구'],
        ['도입 문서 세트', '도입 검토서·보안 점검표·심의 의결서·정보공개 청구서(.doc, 브라우저 로컬 생성)']
      ],
      scopeEn: [
        ['All-staff generative AI lecture', '120 min · 2 in-service hours · practice on the institution\'s own documents, air-gap rules included'],
        ['Zero-byte harness diagnosis and install', '0 B outbound by design, 417/417 tests, Windows/macOS/Linux packages (UTF-8)'],
        ['Three records-management MCPs', '43-channel search (20 tools) · retention decisions (12 tools) · old-document curation (13 tools)'],
        ['Adoption document set', 'review, security checklist, resolution and disclosure request (.doc, generated in the browser)']
      ],
      stepsKo: [
        ['사전 협의', '1주', '업무·기록 현황과 망분리 조건 확인, 교육 대상과 범위 합의'],
        ['요구 정리', '1~2주', '쓸 기록·문서 표본 확인, 화면·문서 서식 확정'],
        ['시범 적용·교육', '2~4주', '한 부서 시범 운영과 전 직원 특강, 피드백 반영'],
        ['결과 보고·인계', '1주', '실측 결과 보고서, 운영 지침, 담당자 인계']
      ],
      stepsEn: [
        ['Scoping', '1 wk', 'Review the work and records at hand and the air-gap rules; agree the audience and scope'],
        ['Requirements', '1–2 wks', 'Check sample records and documents; fix the screens and document formats'],
        ['Pilot and training', '2–4 wks', 'Run one division in pilot and the all-staff lecture; fold in feedback'],
        ['Report and handover', '1 wk', 'Measured results report, operating guide and handover to the officer']
      ],
      rec: ['kofiu-harness', 'korea-archive-mcp', 'archive-bm-tools', 'archive-tools']
    },
    corp: {
      ko: '기업', en: 'Company',
      ko2: 'IT 서비스 · 데이터 · 금융 · 콘텐츠 기업', en2: 'IT services, data, finance, content',
      leadKo: '공공·금융의 망분리와 개인정보 조건을 통과한 구현을 민간 업무에 그대로 옮깁니다. 화면 데모가 아니라, 주소가 열리고 시험이 돌아가는 시스템으로 납품합니다.',
      leadEn: 'Implementations that already pass public-sector and financial air-gap and privacy rules, moved into private operations. Delivered not as a screen demo but as a system whose address opens and whose tests run.',
      scopeKo: [
        ['MCP 서버 설계·구현', '원격 MCP·에이전트 연동, 도구 정의와 권한 경계, 읽기 전용 원칙'],
        ['데이터 파이프라인', '수집 → 정규화 → 적재 → 집계, 재현 가능한 스크립트와 회귀 시험'],
        ['사내 문서 지식 검색', '온프레미스·망분리 환경 문서 검색과 근거 표시'],
        ['검증·이관', '시험 세트, API 문서, 배포 패키지, 운영 런북']
      ],
      scopeEn: [
        ['MCP server design and build', 'Remote MCP and agent integration, tool definitions, permission boundaries, read-only rules'],
        ['Data pipeline', 'Collect → normalise → load → aggregate, with reproducible scripts and regression tests'],
        ['Internal document search', 'On-premises, air-gapped document search with citations'],
        ['Verification and handover', 'Test set, API documentation, deployment packages, runbook']
      ],
      stepsKo: [
        ['기술 협의', '1주', '데이터·시스템 제약 확인, 성공 기준과 범위 합의'],
        ['PoC', '2~4주', '한 업무에 붙여 실측, 수치로 판단'],
        ['본 구축', '4~8주', '도구·화면·문서 완성, 회귀 시험 통과'],
        ['이관·운영 인계', '1~2주', '배포·모니터링·런북 인계']
      ],
      stepsEn: [
        ['Technical scoping', '1 wk', 'Confirm data and system limits; agree success criteria and scope'],
        ['PoC', '2–4 wks', 'Attach to one workflow and measure it'],
        ['Build', '4–8 wks', 'Finish tools, screens and documents; pass regression tests'],
        ['Handover', '1–2 wks', 'Deployment, monitoring and runbook handover']
      ],
      rec: ['korea-archive-mcp', 'korea-archive-marketplace', 'kofiu-harness', 'global-archive']
    },
    media: {
      ko: '출판·미디어', en: 'Publishing & media',
      ko2: '출판사 · 신문·방송 · 전시·문화기획', en2: 'Publishers, newspapers and broadcasters, exhibitions and cultural planning',
      leadKo: '기록과 원고를, 인용할 수 있는 원천과 함께 넘깁니다. 사진·문서마다 출처와 라이선스를 적어 두고, 한글과 영문을 같은 구조로 조판합니다.',
      leadEn: 'Records and manuscripts handed over together with sources that can be cited. Every photograph and document carries its source and licence, and Korean and English are typeset to the same structure.',
      scopeKo: [
        ['저서 원고·감수', '『AI, 300년 전의 일기를 펼치다』 A4 132쪽(영문 144쪽), 『내 책상 위 조용한 천재 비서』 A4 96쪽(영문 110쪽) — 2026.12 압화 장식 개정판'],
        ['기록 기반 콘텐츠', '고문서·사진·복원 사례를 카드뉴스·릴스·전시 화면으로'],
        ['해설·인터뷰', '기록관리·AI 실무 해설, 사진과 함께 쓰는 짧은 글'],
        ['데이터 시각화', '분포·연표·비교표를 편집 가능한 형태로']
      ],
      scopeEn: [
        ['Manuscripts and editorial review', '"The Secret Diaries of Old Joseon" (A4 132 pp., EN 144 pp.) and "The Zero-Leak AI Playbook" (A4 96 pp., EN 110 pp.) — December 2026 pressed-leaf edition'],
        ['Records-based content', 'Old documents, photographs and restoration cases as card news, reels and exhibition screens'],
        ['Commentary and interviews', 'Plain-language notes on records management and AI, and short essays beside photographs'],
        ['Data visualisation', 'Distributions, timelines and comparison tables in editable form']
      ],
      stepsKo: [
        ['기획 협의', '1주', '독자·매체·분량과 일정 합의'],
        ['소재·원고 확정', '2~3주', '원천 목록과 인용 범위, 출처 표기 방식 확정'],
        ['제작', '3~6주', '원고·이미지·화면 제작, 한·영 조판'],
        ['검수·인계', '1주', '교정, 라이선스 확인, 원본 파일 인계']
      ],
      stepsEn: [
        ['Planning', '1 wk', 'Agree the reader, medium, length and schedule'],
        ['Sources and manuscript', '2–3 wks', 'Fix the source list, quotation scope and citation style'],
        ['Production', '3–6 wks', 'Write, make images and screens, typeset Korean and English'],
        ['Review and handover', '1 wk', 'Proof, check licences, hand over the source files']
      ],
      rec: ['archive-tools', 'archives-restore-kr', 'insta-carousel-skill', 'project-eun']
    },
    research: {
      ko: '연구자·학계', en: 'Researcher & academia',
      ko2: '대학 · 연구소 · 기록학·정보학 연구자', en2: 'Universities, institutes, archival and information studies',
      leadKo: '수치마다 재현 경로와 커밋을 붙여 넘깁니다. 수집 스크립트, 집계 표, 인용 파일까지 같은 조건에서 다시 돌릴 수 있게 정리합니다.',
      leadEn: 'Every figure arrives with the path to reproduce it and the commit behind it: collection scripts, aggregate tables and citation files that rerun under the same conditions.',
      scopeKo: [
        ['데이터 수집·집계 재현', 'Europeana 47개국 6,336만 건(71회 API), open.go.kr 112만 건, 기록물관리기준표 10,084행'],
        ['인용 형식 제공', 'KCI·BibTeX·RIS 1클릭 복사와 .bib/.ris 일괄 내려받기, 레코드 단위 앵커'],
        ['공동 연구·검증', '분포·교차표 설계, 판정 규칙의 근거 정리, 제3자 재현 점검'],
        ['세미나·특강', '기록관리 AI 파이프라인과 MCP 구조 해설']
      ],
      scopeEn: [
        ['Reproducible collection and aggregation', '63.4M Europeana records in 47 countries (71 API calls), 1.12M open.go.kr documents, 10,084 retention-schedule rows'],
        ['Citation formats', 'One-click KCI, BibTeX and RIS with .bib/.ris bulk download and per-record anchors'],
        ['Joint research and validation', 'Distribution and cross-table design, grounds for decision rules, third-party reproduction checks'],
        ['Seminars and lectures', 'Records-management AI pipelines and MCP architecture explained']
      ],
      stepsKo: [
        ['연구 질문 정리', '1주', '무엇을 세고 무엇을 남길지 합의'],
        ['데이터·방법 합의', '1~2주', '수집 범위, 판정 규칙, 표기 기준 확정'],
        ['수집·분석', '2~4주', '스크립트 실행, 집계표·시각화 작성'],
        ['재현 패키지 인계', '1주', '데이터·스크립트·인용 파일·절차서 인계']
      ],
      stepsEn: [
        ['Research question', '1 wk', 'Agree what is counted and what is kept'],
        ['Data and method', '1–2 wks', 'Fix collection scope, decision rules and notation'],
        ['Collection and analysis', '2–4 wks', 'Run the scripts, build the tables and visuals'],
        ['Reproduction package', '1 wk', 'Hand over data, scripts, citation files and a procedure note']
      ],
      rec: ['global-archive', 'open-go-kr', 'archive-bm-tools', 'nara-ai-project']
    }
  };

  /* 2026-12-06 새벽 완료 3건 */
  var NEW = [
    {
      n: 'project-eun', at: '02:13–02:22',
      ko: 'KCI·BibTeX·RIS 3형식 1클릭 인용과 .bib/.ris 일괄 내려받기, 기관·인물·법령 키워드 칩 30개',
      en: 'One-click KCI, BibTeX and RIS citations, .bib/.ris bulk download, and 30 institution, person and statute keyword chips',
      ko2: '연혁 24건에 레코드번호(EUN-REC-…)와 앵커를 붙이고, 조건에 따라 0건인 키워드는 숨기며 숫자를 다시 계산. 회귀 42/42 PASS, 디자인 17선 100.0 A+.',
      en2: 'All 24 milestones carry a record number (EUN-REC-…) and anchor; keyword chips hide when empty under the current filters and recount. 42/42 regression tests, design audit 100.0 A+.',
      c: '42aa21d · 1a3f84a'
    },
    {
      n: 'nara-ai-project', at: '02:23–02:36',
      ko: '정보공개법 제9조 제1항 8개 사유 × 보존기간 7구간 교차 요약과 공개·이관 통합 브리핑(.doc)',
      en: 'A cross table of eight Article 9(1) exemptions against seven retention bands, and an integrated disclosure and transfer briefing (.doc)',
      ko2: '비공개·부분공개 건만 집계, 사유 미확인 건은 G3 재검토로 분리. 브리핑은 A4 3쪽·문서번호·결재란 포함, UTF-8 BOM·외부 전송 0 B.',
      en2: 'Counts closed and partial decisions only and separates unverified grounds for gate G3. The briefing is three A4 pages with a document number and sign-off block, UTF-8 BOM, 0 B outbound.',
      c: 'a52d58b · b1f956e'
    },
    {
      n: 'global-archive', at: '02:20',
      ko: '「해외 기록 연구 바구니」 — 담기·전체 선택·BibTeX/RIS/서지 보고서(.doc) 일괄 내보내기',
      en: 'An overseas-records research basket — collect, select all, and export BibTeX, RIS or a bibliography report (.doc)',
      ko2: 'localStorage 200건까지 누적, GUID 중복 차단, 바구니 조작 중 외부 요청 0건. CI 6/6·디자인 17선 100.0 A+.',
      en2: 'Holds up to 200 records in localStorage, blocks duplicate GUIDs, and makes no outbound request while in use. CI 6/6, design audit 100.0 A+.',
      c: '75a670b'
    },
    {
      n: 'global-archive', at: '08:44–09:00',
      ko: '소장처 8곳 열람·복제 가이드와 「수집·활용 계획서(.doc)」',
      en: 'Access and reproduction guides for eight holding institutions and a collection and use plan (.doc)',
      ko2: '소장기관 자동 판별·권리 판독표, 계획서 9개 절·결재란·A4 2.9쪽·16,616B. CI 6/6·링크 26개 점검·100.0 A+.',
      en2: 'Holders recognised automatically with a rights key; the plan has nine sections, a sign-off block, 2.9 A4 pages, 16,616 bytes. CI 6/6, 26 links checked, 100.0 A+.',
      c: '9f69707'
    },
    {
      n: 'nara-ai-project', at: '09:00–09:02',
      ko: '이관·평가 일정 12건 캘린더(.ics)와 처리과 인수인계 매뉴얼(.doc)',
      en: 'A twelve-event transfer and appraisal calendar (.ics) and a handover manual (.doc)',
      ko2: '7일·1일 전 알림 24개, CRLF 406줄·최장 73옥텟, icalendar 파싱. 매뉴얼 A4 5쪽·25,419B, HITL 승인 시 미확정 20→16건·이관 가능 0→1건으로 갱신.',
      en2: '24 alerts at seven and one day before, 406 CRLF lines, longest 73 octets, parsed by icalendar. The manual runs five A4 pages, 25,419 bytes, and updates from 20 to 16 open items and 0 to 1 transferable on approval.',
      c: '7a7c332'
    },
    {
      n: 'project-eun', at: '09:09–09:12',
      ko: '5단계 발표 대본(.doc, A4 6쪽)과 기념일 11건 캘린더(.ics)',
      en: 'A five-stage speaking script (.doc, six A4 pages) and eleven anniversary events (.ics)',
      ko2: 'Q&A 10문항·KCI 출처 14건, 검색·필터 연동·KO/EN. 기념일은 RRULE YEARLY·75옥텟 폴딩·UID 고정. 회귀 42/42 + 신규 53/53.',
      en2: 'Ten anticipated questions and fourteen KCI sources, tied to search and filters, in Korean and English. Anniversaries use RRULE YEARLY, 75-octet folding and fixed UIDs. Regression 42/42 plus 53 new checks.',
      c: '825af30 · 8462bb1'
    },
    {
      n: 'kofiu-ai-lecture-2026', at: '09:28–09:32',
      ko: '프롬프트 12종 워크북과 Q&A 모범답안집(.doc, A4 16쪽)',
      en: 'A twelve-prompt workbook with 21 model answers (.doc, 16 A4 pages)',
      ko2: '부서 6 × 난이도 3 필터·전문 복사, 데이터 등급·망분리 주의 6·Q&A 21·체크 8, 한글용 .doc·인쇄 미리보기, 0 B. 신규 119/119·하네스 417/417.',
      en2: 'Six fields × three levels with full-text copy; data grades, six air-gap cautions, 21 questions and eight checks, a Hangul-specific .doc and print preview, 0 B. New checks 119/119, harness 417/417.',
      c: '9cf8089'
    }
  ];

  var CSS = [
    '@page WordSection1{size:595.3pt 841.9pt;margin:50pt 44pt 50pt 44pt;}',
    'div.WordSection1{page:WordSection1;}',
    "body{margin:0;font-family:'맑은 고딕','Malgun Gothic','Apple SD Gothic Neo',sans-serif;font-size:9.2pt;color:#141210;line-height:1.6;word-break:keep-all;}",
    'p{margin:0;}',
    '.doc-top{border-bottom:2.25pt solid #14110d;padding-bottom:9pt;margin-bottom:12pt;}',
    '.agency{font-size:7.5pt;letter-spacing:.22em;color:#6f6555;}',
    ".doc-title{font-family:'바탕','Batang',serif;font-size:20pt;font-weight:700;margin-top:7pt;line-height:1.32;}",
    '.doc-sub{font-size:8.8pt;color:#5b5245;margin-top:5pt;}',
    "h2.sec{font-family:'바탕','Batang',serif;font-size:12pt;font-weight:700;margin:11pt 0 4pt;padding-bottom:2.5pt;border-bottom:.75pt solid #9a9081;}",
    'p.body{font-size:8.7pt;line-height:1.72;color:#332c23;margin:0 0 5pt;}',
    'table.t{border-collapse:collapse;width:100%;font-size:7.5pt;margin:3pt 0 7pt;page-break-inside:auto;}',
    'table.t tr{page-break-inside:avoid;}',
    'table.keep{page-break-inside:avoid;}',
    'table.t th,table.t td{border:.5pt solid #999;padding:2.2pt 3.6pt;vertical-align:top;line-height:1.42;}',
    'table.t th{background:#f1ebe0;font-weight:700;font-size:7.6pt;text-align:left;}',
    'table.t td.c,table.t th.c{text-align:center;}',
    'table.info th{width:16%;background:#f7f2e7;}',
    'table.kpi td{text-align:center;padding:6pt 3pt;}',
    "table.kpi b{font-family:'바탕','Batang',serif;font-size:12.5pt;color:#8a6528;}",
    'table.kpi span{display:block;font-size:7.1pt;color:#6f6555;margin-top:1pt;}',
    '.svc{font-weight:700;color:#241f18;}',
    '.url{font-size:6.8pt;color:#5b5245;word-break:break-all;}',
    'ul.scope{margin:2pt 0 4pt 12pt;padding:0;font-size:8.4pt;line-height:1.7;color:#332c23;}',
    'ul.scope li{margin:0 0 3pt;}',
    'ul.scope b{color:#241f18;}',
    'ul.lim{margin:2pt 0 0 12pt;padding:0;font-size:7.9pt;line-height:1.68;color:#332c23;}',
    'ul.lim li{margin:0 0 2.5pt;}',
    '.sig{margin-top:11pt;text-align:right;font-size:9pt;color:#241f18;}',
    ".sig b{font-family:'바탕','Batang',serif;font-size:11pt;}",
    '.stamp{font-size:7.1pt;color:#6f6555;margin-top:3pt;}',
    'a{color:#8f2c22;text-decoration:underline;}'
  ].join('\n');

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function nowParts() {
    var d = new Date();
    return {
      ymd: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()),
      stamp: '' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()),
      time: pad(d.getHours()) + ':' + pad(d.getMinutes())
    };
  }

  function isEn() { return document.documentElement.getAttribute('data-lang') === 'en'; }

  function svcByKey(k) {
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].k === k) return SERVICES[i];
    return null;
  }

  /* 선택 서비스 → 실제 문서에 실릴 목록 (없으면 유형 추천) */
  function resolved(type, picked) {
    var out = SERVICES.filter(function (s) { return picked[s.k]; });
    if (!out.length) {
      out = TYPES[type].rec.map(svcByKey).filter(Boolean);
    }
    return out;
  }

  /* ── 문서 작성 ───────────────────────────────────────── */
  function build(opts) {
    var en = !!opts.en;
    var T = TYPES[opts.type] || TYPES.public;
    var list = resolved(opts.type, opts.picked || {});
    var t = nowParts();
    var docNo = 'CBP-' + t.stamp + '-01';
    var org = (opts.org || '').trim();
    var g = [];
    var L = function (ko, eng) { return en ? eng : ko; };

    g.push('<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">');
    g.push('<head><meta http-equiv="Content-Type" content="text/html; charset=utf-8">');
    g.push('<title>' + esc(L('송창기 AI·기록관리 협업 제안 브리핑', 'Song Chang-gi — AI and Records Collaboration Briefing')) + '</title>');
    g.push('<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->');
    g.push('<style>' + CSS + '</style></head><body lang="' + (en ? 'EN' : 'KO') + '">');
    g.push('<div class="WordSection1">');

    /* 머리 */
    g.push('<div class="doc-top">');
    g.push('<p class="agency">SONG CHANGGI · COLLABORATION BRIEFING · ' + t.stamp + '</p>');
    g.push('<p class="doc-title">' + esc(L('송창기 AI·기록관리 협업 제안 브리핑', 'Song Chang-gi — AI and Records Collaboration Briefing')) + '</p>');
    g.push('<p class="doc-sub">' + esc(L('국가기록원 기록관리교육센터 · 공업연구사 (인공지능 담당) | ' + (org || '기관·회사명 미기재') + ' · ' + (en ? T.en : T.ko),
      'National Archives of Korea, Records Management Education Center · Senior Researcher (AI) | ' + (org || 'institution not stated') + ' · ' + T.en)) + '</p>');
    g.push('</div>');

    g.push('<table class="t info">');
    g.push('<tr><th>' + esc(L('문서번호', 'Document no.')) + '</th><td class="c">' + docNo + '</td><th>' + esc(L('작성일시', 'Issued')) + '</th><td class="c">' + t.ymd + ' ' + t.time + ' (KST)</td></tr>');
    g.push('<tr><th>' + esc(L('대상 유형', 'Audience')) + '</th><td>' + esc(en ? T.en2 : T.ko2) + '</td><th>' + esc(L('관심 서비스', 'Services of interest')) + '</th><td class="c">' + list.length + ' / ' + SERVICES.length + '</td></tr>');
    g.push('<tr><th>' + esc(L('작성', 'Made by')) + '</th><td colspan="3">' + esc(L('브라우저에서 생성 · 외부 전송 0건 · UTF-8 BOM · Word 호환(.doc)', 'Generated in the browser · 0 bytes sent out · UTF-8 BOM · Word-compatible (.doc)')) + '</td></tr>');
    g.push('</table>');

    /* 1. 제안 요약 */
    g.push('<h2 class="sec">1. ' + esc(L('제안 요약', 'Summary of the proposal')) + '</h2>');
    g.push('<p class="body">' + esc(en ? T.leadEn : T.leadKo) + '</p>');
    g.push('<ul class="scope">');
    (en ? T.scopeEn : T.scopeKo).forEach(function (s) {
      g.push('<li><b>' + esc(s[0]) + '</b> — ' + esc(s[1]) + '</li>');
    });
    g.push('</ul>');

    /* 2. 제안자 */
    g.push('<h2 class="sec">2. ' + esc(L('제안자', 'Who proposes')) + '</h2>');
    g.push('<table class="t info">');
    g.push('<tr><th>' + esc(L('성명', 'Name')) + '</th><td>송창기 (Song Chang-gi)</td></tr>');
    g.push('<tr><th>' + esc(L('소속·직위', 'Position')) + '</th><td>' + esc(L('국가기록원 기록관리교육센터 · 인공지능 담당 · 공업연구사 · 경기 성남(성남분원)',
      'National Archives of Korea, Records Management Education Center — AI · Senior Researcher · Seongnam, Gyeonggi')) + '</td></tr>');
    g.push('<tr><th>' + esc(L('경력', 'Career')) + '</th><td>' + esc(L('전 한국저작권위원회 5급', 'Former Korea Copyright Commission, Grade 5')) + '</td></tr>');
    g.push('<tr><th>' + esc(L('학력', 'Education')) + '</th><td>' + esc(L('고려대학교 임베디드소프트웨어 석사 · 군산대학교 컴퓨터정보공학·영어영문학',
      'M.S. Embedded Software, Korea University · B.S. Computer Information Engineering & English Language, Kunsan National University')) + '</td></tr>');
    g.push('<tr><th>' + esc(L('연락', 'Contact')) + '</th><td><a href="mailto:' + MAIL + '">' + MAIL + '</a> · <a href="' + SITE + '">' + SITE + '</a></td></tr>');
    g.push('</table>');

    /* 3. 관련 라이브 서비스 */
    g.push('<h2 class="sec">3. ' + esc(L('관련 라이브 서비스', 'Related live services')) + '</h2>');
    g.push('<p class="body">' + esc(L('아래 주소는 모두 지금 열리는 공개 화면이고, 수치는 각 저장소의 시험과 화면에 적힌 실측값입니다. 이 가운데 관심 있는 것만 골라 시연과 적용 범위를 정하면 됩니다.',
      'Every address below opens now, and each figure is the one measured in that repository\'s tests and written on its screen. We can pick only the ones that matter and set the demonstration and scope from there.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:21%"><col style="width:28%"><col style="width:26%"><col style="width:21%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('서비스', 'Service')) + '</th><th>' + esc(L('내용', 'What it is')) + '</th><th>' + esc(L('실측 수치', 'Measured')) + '</th><th>' + esc(L('주소', 'Address')) + '</th></tr>');
    list.forEach(function (s, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(s.k) + '</td><td>' + esc(en ? s.en : s.ko) + '</td><td>' + esc(en ? s.ef : s.kf) + '</td><td class="url"><a href="' + esc(s.u) + '">' + esc(s.u.replace(/^https:\/\//, '')) + '</a></td></tr>');
    });
    g.push('</table>');

    /* 4. 실측 성과 */
    g.push('<h2 class="sec">4. ' + esc(L('실측 성과', 'Measured results')) + '</h2>');
    var kpi = en ? [
      ['12', 'live services'], ['2,268', 'live agent calls, 0 failures'], ['417/417', 'regression tests'],
      ['0 B', 'data sent out'], ['4', 'books (KO 2 · EN 2)'], ['0381', 'competition entry']
    ] : [
      ['12', '라이브 서비스'], ['2,268', '라이브 에이전트 호출 · 실패 0'], ['417/417', '회귀 시험'],
      ['0 B', '외부 전송'], ['4', '신간 (한 2 · 영 2)'], ['0381', '공모전 접수']
    ];
    g.push('<table class="t kpi"><tr>' + kpi.slice(0, 3).map(function (k) {
      return '<td><b>' + esc(k[0]) + '</b><span>' + esc(k[1]) + '</span></td>';
    }).join('') + '</tr><tr>' + kpi.slice(3).map(function (k) {
      return '<td><b>' + esc(k[0]) + '</b><span>' + esc(k[1]) + '</span></td>';
    }).join('') + '</tr></table>');
    g.push('<p class="body">' + esc(L('2026-12-06 새벽(02:13–02:36 KST)과 오전(08:44–09:32 KST)에 일곱 서비스가 인용·교차·바구니와 문서·캘린더를 더했습니다. 아래 일곱 줄이 이 브리핑을 만든 날의 마지막 작업입니다.',
      'In the small hours (02:13–02:36 KST) and the morning (08:44–09:32 KST) of 6 December 2026 seven services gained citation, cross-tabulation and a research basket, then documents and calendars — the last work done on the day this briefing was made.')) + '</p>');
    g.push('<table class="t keep"><colgroup><col style="width:18%"><col style="width:34%"><col style="width:36%"><col style="width:12%"></colgroup>');
    g.push('<tr><th>' + esc(L('서비스 · 시각', 'Service · time')) + '</th><th>' + esc(L('추가한 기능', 'Added')) + '</th><th>' + esc(L('검증', 'Checked')) + '</th><th>' + esc(L('커밋', 'Commit')) + '</th></tr>');
    NEW.forEach(function (k) {
      g.push('<tr><td class="svc">' + esc(k.n) + '<div class="url">' + esc(k.at) + ' KST</div></td><td><b>' + esc(en ? k.en : k.ko) + '</b></td><td>' + esc(en ? k.en2 : k.ko2) + '</td><td class="url">' + esc(k.c) + '</td></tr>');
    });
    g.push('</table>');

    /* 5. 협업 절차·일정 */
    g.push('<h2 class="sec">5. ' + esc(L('협업 절차와 기간', 'Process and duration')) + '</h2>');
    g.push('<table class="t"><colgroup><col style="width:5%"><col style="width:22%"><col style="width:11%"><col style="width:62%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('단계', 'Stage')) + '</th><th class="c">' + esc(L('기간', 'Duration')) + '</th><th>' + esc(L('내용', 'What happens')) + '</th></tr>');
    (en ? T.stepsEn : T.stepsKo).forEach(function (s, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(s[0]) + '</td><td class="c">' + esc(s[1]) + '</td><td>' + esc(s[2]) + '</td></tr>');
    });
    g.push('</table>');
    g.push('<p class="body">' + esc(L('기간은 협의를 포함한 표준 일정이며, 자료 준비와 결재 일정에 따라 조정합니다. 비용은 범위를 확인한 뒤 항목별로 나눈 제안서로 제시하며, 이 브리핑에는 금액을 적지 않습니다.',
      'Durations are the standard plan including scoping and are adjusted for record preparation and approval schedules. Cost is presented item by item in a proposal once the scope is confirmed; no amount is stated in this briefing.')) + '</p>');

    /* 6. 문의 */
    g.push('<h2 class="sec">6. ' + esc(L('문의와 다음 단계', 'Enquiry and next step')) + '</h2>');
    g.push('<ul class="scope">');
    if (en) {
      g.push('<li><b>Email</b> — <a href="mailto:' + MAIL + '">' + MAIL + '</a> (reply within two business days)</li>');
      g.push('<li><b>Site</b> — <a href="' + SITE + '">' + SITE + '</a> · the enquiry form builds a draft you can edit before sending</li>');
      g.push('<li><b>What to send</b> — the institution, the work you want to move, the records or documents involved, the date you need it by</li>');
      g.push('<li><b>What is checked first</b> — privacy and air-gap requirements; these are confirmed before any scope is proposed</li>');
    } else {
      g.push('<li><b>메일</b> — <a href="mailto:' + MAIL + '">' + MAIL + '</a> (영업일 기준 2일 안에 회신)</li>');
      g.push('<li><b>사이트</b> — <a href="' + SITE + '">' + SITE + '</a> · 의뢰 화면에서 초안을 만들어 고쳐 보낼 수 있습니다</li>');
      g.push('<li><b>보내주실 것</b> — 기관명, 옮기려는 업무, 관련 기록·문서, 필요한 시점</li>');
      g.push('<li><b>먼저 확인하는 것</b> — 개인정보·망분리 요건. 범위를 제안하기 전에 이 조건부터 확인합니다</li>');
    }
    g.push('</ul>');

    /* 7. 확인 기준과 한계 */
    g.push('<h2 class="sec">7. ' + esc(L('확인 기준과 한계', 'Basis and limitations')) + '</h2>');
    g.push('<ul class="lim">');
    if (en) {
      g.push('<li>The figures are those measured and published on each service\'s live screen and repository tests; nothing here is a planned value.</li>');
      g.push('<li>“Live” means the address answered and the described screen existed when checked. Availability may change without notice.</li>');
      g.push('<li>This briefing is generated in the browser from the data on the site. It sends nothing to a server, and the .doc is Word-compatible HTML with a UTF-8 BOM.</li>');
      g.push('<li>Collaboration types and stages are examples; the actual scope is fixed in the proposal after the scoping stage.</li>');
      g.push('<li>nara-ai-project is a prototype, not an operating system. Competition results have not been announced, and the English editions carry a placeholder ISBN.</li>');
    } else {
      g.push('<li>수치는 각 서비스의 라이브 화면과 저장소 시험에서 측정해 공개한 값이며, 기획서의 예정치를 옮기지 않았습니다.</li>');
      g.push('<li>‘라이브’는 확인 시점에 공개 주소가 응답하고 설명한 화면이 실제로 있었음을 뜻합니다. 이후 가용성은 달라질 수 있습니다.</li>');
      g.push('<li>이 브리핑은 사이트의 데이터로 브라우저 안에서만 생성하며 서버로 보내는 값이 없습니다. .doc은 UTF-8 BOM을 붙인 Word 호환 HTML입니다.</li>');
      g.push('<li>협업 유형과 단계는 예시이며, 실제 범위는 사전 협의 뒤 제안서에서 확정합니다.</li>');
      g.push('<li>nara-ai-project는 운영 시스템이 아니라 프로토타입입니다. 공모전 결과는 아직 발표되지 않았고, 영문판은 ISBN 자리표시자 상태입니다.</li>');
    }
    g.push('</ul>');

    g.push('<p class="sig"><b>송창기</b><br>' + t.ymd + '<br><span class="stamp">' + esc(L('위와 같이 협업 제안을 정리해 드립니다. · 국가기록원 기록관리교육센터', 'The collaboration proposal above is submitted as summarised. · National Archives of Korea, Records Management Education Center')) + '</span></p>');

    g.push('</div></body></html>');
    return g.join('\n');
  }

  var TYPE_FILE = { public: '공공기관', corp: '기업', media: '출판미디어', research: '연구자' };
  var TYPE_FILE_EN = { public: 'PublicAgency', corp: 'Company', media: 'Publishing', research: 'Research' };

  function fileName(type, lang, org) {
    var t = nowParts();
    if (lang === 'en') {
      return 'SongChanggi_Collaboration_Briefing_' + (TYPE_FILE_EN[type] || 'PublicAgency') + '_' + t.stamp + '.doc';
    }
    return '송창기_협업제안브리핑_' + (TYPE_FILE[type] || '공공기관') + '_' + t.stamp + '.doc';
  }

  function download(opts) {
    var html = build(opts);
    var blob = new Blob(['\ufeff' + html], { type: 'application/msword;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = fileName(opts.type, opts.en ? 'en' : 'ko', opts.org);
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    return { name: a.download, bytes: blob.size };
  }

  /* ── 화면 ────────────────────────────────────────────── */
  var state = { type: 'public', org: '', picked: {} };

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — el() 헬퍼의 innerHTML 인자 — 호출부는 innerHTML 없이 버튼만 생성(정적)
    return n;
  }

  function paintCount() {
    var box = document.getElementById('collabCount');
    if (!box || !box.parentNode) return;
    var n = SERVICES.filter(function (s) { return state.picked[s.k]; }).length;
    box.innerHTML = '<span class="i-ko">선택 <b>' + n + '</b> / ' + SERVICES.length + ' · 고르지 않으면 이 유형의 추천 4종으로 만듭니다</span>' +  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — esc() 이스케이프된 정적 카탈로그 문구(SERVICES)
      '<span class="i-en"><b>' + n + '</b> of ' + SERVICES.length + ' selected · if none, the four recommended for this type are used</span>';
  }

  function syncTypes() {
    Array.prototype.slice.call(document.querySelectorAll('[data-collab-type]')).forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-collab-type') === state.type));
    });
  }

  function renderServices() {
    var box = document.getElementById('collabSvcs');
    if (!box) return;
    box.innerHTML = '';
    SERVICES.forEach(function (s) {
      var lab = el('button', 'csvc');
      lab.type = 'button';
      lab.value = s.k;
      lab.setAttribute('aria-pressed', state.picked[s.k] ? 'true' : 'false');
      lab.innerHTML = '<span class="csvc-box" aria-hidden="true"></span><span class="csvc-name">' +  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — esc() 이스케이프된 정적 카탈로그 문구(SERVICES)
        '<span class="i-ko">' + esc(s.ko) + '</span><span class="i-en">' + esc(s.en) + '</span></span>';
      if (state.picked[s.k]) lab.classList.add('is-on');
      lab.addEventListener('click', function () {
        var on = !state.picked[s.k];
        state.picked[s.k] = on;
        lab.setAttribute('aria-pressed', on ? 'true' : 'false');
        lab.classList.toggle('is-on', on);
        paintCount();
      });
      box.appendChild(lab);
    });
    paintCount();
  }

  function setType(type) {
    state.type = type;
    state.picked = {};
    (TYPES[type].rec || []).forEach(function (k) { state.picked[k] = true; });
    syncTypes();
    renderServices();
  }

  function status(res) {
    var box = document.getElementById('collabStatus');
    if (!box) return;
    var kb = Math.max(1, Math.round(res.bytes / 1024));
    box.textContent = isEn()
      ? 'Generated ' + res.name + ' · ' + kb + ' KB · nothing sent out'
      : res.name + ' · ' + kb + 'KB 생성 완료 · 외부 전송 0건';
    box.hidden = false;
  }

  function bind() {
    var root = document.getElementById('collab');
    if (!root) return;

    Array.prototype.slice.call(root.querySelectorAll('[data-collab-type]')).forEach(function (b) {
      b.addEventListener('click', function () {
        setType(b.getAttribute('data-collab-type'));
      });
    });

    var orgInp = document.getElementById('collabOrg');
    if (orgInp) {
      orgInp.addEventListener('input', function () { state.org = orgInp.value; });
    }

    var btn = document.getElementById('collabDoc');
    if (btn) {
      btn.addEventListener('click', function () {
        var res = download({
          type: state.type,
          org: (document.getElementById('collabOrg') || {}).value || '',
          picked: state.picked,
          en: isEn()
        });
        status(res);
      });
    }

    setType('public');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }

  /* 검증용(읽기 전용) */
  window.__collabBrief = {
    build: build, fileName: fileName, data: { services: SERVICES, types: TYPES, latest: NEW },
    setState: function (s) { state.type = s.type || state.type; state.org = s.org || ''; state.picked = s.picked || {}; syncTypes(); renderServices(); }
  };
})();
