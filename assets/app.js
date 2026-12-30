/* 송창기 포트폴리오 — 한영 전환 · 맞춤 커리큘럼 제안기 · 메이킹 필름 · 의뢰 초안
   네트워크 요청 없이 화면 안에서만 바뀝니다. 2026.12.04 */
(function () {
  'use strict';

  var root = document.documentElement;
  var MAIL = 'warpies@gmail.com';
  var lang = root.getAttribute('data-lang') === 'en' ? 'en' : 'ko';

  /* ── 언어별 문자열 ─────────────────────── */
  var TEXT = {
    ko: {
      title: '송창기 — 기록관리 × AI · 241개의 라이브 전시',
      desc: '기록을 아는 사람이 만드는 AI. 국가기록원 공업연구사 송창기가 운영하는 241개 라이브 서비스 — 0바이트 업무 하네스, 고문서 MCP, 공공 기록 AI. 지금 열리는 주소로 증명합니다.',
      nav: '주요 섹션',
      langLabel: '언어 선택 — 한국어',
      theme: '밝은 화면으로 전환',
      themeDark: '어두운 화면으로 전환',
      topicOther: '그 밖의 문의',
      topics: {
        lect: '전 직원 생성형 AI 실무 특강',
        harness: '망분리·개인정보 0바이트 업무 하네스 구축',
        mcp: 'MCP 서버·기관 데이터 AI 에이전트 연동 자문',
        curation: '기록관리·고문서 디지털 큐레이션'
      },
      boKicker: '맞춤 제안',
      boSub: '기관 유형 · 목적 · 시간에 맞춘 구성입니다. 견적은 인원과 자료 상태를 확인한 뒤 문서로 드립니다.',
      stepsLabel: '목차',
      prepLabel: '준비물',
      outLabel: '예상 산출물',
      fill: '이 구성으로 의뢰 메일 채우기',
      reset: '처음부터',
      boNote: '표시된 시간은 강의 기준입니다. 대상 인원과 자료 상태에 따라 조정합니다.',
      filled: '구성을 의뢰 초안에 반영했습니다',
      draftHint: '(분야를 고르거나 직접 적어 주세요)',
      draftOrg: '기관/회사',
      draftName: '성함 / 연락처',
      draftField: '의뢰 분야',
      draftOrgType: '기관 유형',
      draftPurpose: '목적',
      draftFormat: '시간·규모',
      draftPeople: '대상 / 인원',
      draftWhen: '희망 일정',
      draftBudget: '예산 범위',
      draftPlan: '제안받은 구성',
      draftPrep: '준비물',
      draftOut: '기대 산출물',
      draftNow: '지금 상황',
      draftWant: '기대하는 결과',
      draftClose: '위 내용으로 상담 가능할지 회신 부탁드립니다.',
      thanks: '감사합니다.',
      sign: '드림',
      subjectDefault: '강의·자문 문의',
      subjectSuffix: ' — 송창기 연구사님께',
      sent: '메일 앱을 엽니다',
      copied: '초안을 복사했습니다',
      copyManual: '직접 복사해 주세요',
      mute: '소리 끄기',
      unmute: '소리 켜기',
      play: '51.6초 재생',
      replay: '다시 보기'
    },
    en: {
      title: 'Song Chang-gi — Records × AI · lectures, advisory, systems',
      desc: 'Song Chang-gi, senior researcher at the National Archives of Korea, turns air-gapped, records-heavy public work into AI systems that actually run: generative-AI lectures, a zero-byte work harness, MCP servers and old-document curation.',
      nav: 'Main sections',
      langLabel: 'Language — English',
      theme: 'Switch to light mode',
      themeDark: 'Switch to dark mode',
      topicOther: 'Something else',
      topics: {
        lect: 'Generative AI lecture for all staff',
        harness: 'Air-gapped, zero-byte work harness',
        mcp: 'MCP server and institutional data advisory',
        curation: 'Records and old-document curation'
      },
      boKicker: 'Tailored proposal',
      boSub: 'Built around your organisation, goal and time. A written quote follows a short check of audience size and source material.',
      stepsLabel: 'Outline',
      prepLabel: 'What to prepare',
      outLabel: 'What you get',
      fill: 'Fill the enquiry email with this',
      reset: 'Reset',
      boNote: 'Times shown are for a lecture. They are adjusted to the audience and the material.',
      filled: 'Added to your enquiry draft',
      draftHint: '(pick a field or write your own)',
      draftOrg: 'Organisation',
      draftName: 'Name / contact',
      draftField: 'Field',
      draftOrgType: 'Organisation type',
      draftPurpose: 'Goal',
      draftFormat: 'Time and scale',
      draftPeople: 'Audience / size',
      draftWhen: 'Preferred dates',
      draftBudget: 'Budget range',
      draftPlan: 'Proposed outline',
      draftPrep: 'To prepare',
      draftOut: 'Expected outputs',
      draftNow: 'Where we are now',
      draftWant: 'What we need',
      draftClose: 'Please let me know whether a consultation is possible.',
      thanks: 'Thank you.',
      sign: 'Best regards',
      subjectDefault: 'Lecture / advisory enquiry',
      subjectSuffix: ' — to Song Chang-gi',
      sent: 'Opening your mail app',
      copied: 'Draft copied',
      copyManual: 'Please copy the draft manually',
      mute: 'Mute',
      unmute: 'Unmute',
      play: 'Play · 51.6 s',
      replay: 'Play again'
    }
  };
  var S = TEXT[lang];

  /* ── 테마 ────────────────────────────── */
  var toggle = document.getElementById('themeToggle');
  try {
    var saved = localStorage.getItem('song-theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백

  function currentLang() { return lang; }

  function syncTheme() {
    var light = root.getAttribute('data-theme') === 'light';
    toggle.setAttribute('aria-pressed', String(light));
    toggle.setAttribute('aria-label', light ? TEXT[lang].themeDark : TEXT[lang].theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#f4efe5' : '#14110f');
  }
  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('song-theme', next); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    syncTheme();
  });

  /* ── 한/영 전환 ──────────────────────── */
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-set]'));
  var applyCatFilter = null; /* 카탈로그 필터 — 아래에서 정의하고 언어 전환 때 다시 그린다 */

  function setLang(next, opts) {
    lang = next === 'en' ? 'en' : 'ko';
    S = TEXT[lang];
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.title = S.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', S.desc);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', lang === 'en'
      ? 'Song Chang-gi — public records and regulations as AI systems that actually run'
      : '송창기 — 공공의 기록과 규정을, 실제로 돌아가는 AI 시스템으로');
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', S.desc);
    var ogl = document.querySelector('meta[property="og:locale"]');
    if (ogl) ogl.setAttribute('content', lang === 'en' ? 'en_US' : 'ko_KR');
    var nav = document.getElementById('siteNav');
    if (nav) nav.setAttribute('aria-label', S.nav);
    var lt = document.getElementById('langToggle');
    if (lt) lt.setAttribute('aria-label', S.langLabel);
    langButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-set') === lang));
    });
    try { localStorage.setItem('song-lang', lang); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    if (opts && opts.history !== false && window.history && history.replaceState) {
      try {
        var url = location.pathname + '?lang=' + lang + location.hash;
        history.replaceState(null, '', url);
      } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    }
    syncTheme();
    renderBuilder();
    renderMute();
    syncFilmLabel();
    renderLive();
    if (applyCatFilter) applyCatFilter();
    if (!dirty) renderDraft();
  }

  langButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-lang-set');
      if (next !== lang) setLang(next);
    });
  });

  /* ── 맞춤 커리큘럼 · 범위 제안기 ───────── */
  var ORG = {
    centr: {
      name: { ko: '중앙부처·공공기관', en: 'Ministry / public agency' },
      note: {
        ko: '온나라 PC와 망분리 환경, 기관 보안규정을 기준으로 진행합니다.',
        en: 'Runs against the onnara PC and air-gapped environment, and your institution\'s own security rules.'
      }
    },
    local: {
      name: { ko: '지자체·기록관', en: 'Local government / archive' },
      note: {
        ko: '기록관·민원 서식과 지자체 사례를 기준으로 진행합니다.',
        en: 'Built on archive and civil-service forms, with local-government cases.'
      }
    },
    univ: {
      name: { ko: '대학·연구소', en: 'University / institute' },
      note: {
        ko: '연구·교육 데이터와 저작권 기준을 함께 다룹니다.',
        en: 'Handles research and teaching data, together with copyright rules.'
      }
    },
    corp: {
      name: { ko: '기업·미디어', en: 'Company / media' },
      note: {
        ko: '사내 반출 규정과 콘텐츠 제작 사례를 기준으로 진행합니다.',
        en: 'Built on internal data-export rules, with content production cases.'
      }
    }
  };

  var FORMATS = {
    talk: { name: { ko: '2시간 특강', en: '2-hour session' }, mode: 'talk' },
    half: { name: { ko: '반일 실습', en: 'Half-day workshop' }, mode: 'half' },
    proj: { name: { ko: '프로젝트 자문', en: 'Project advisory' }, mode: 'proj' }
  };

  var PURPOSE = {
    lect: {
      name: { ko: '전 직원 AI 특강', en: 'All-staff AI lecture' },
      chip: 'lect',
      steps: [
        {
          t: { ko: '왜 지금 공공의 AI인가', en: 'Why public-sector AI, and why now' },
          d: { ko: '망분리·개인정보·규정 세 가지 제약을 지도로 그리고, 우리 기관이 쓸 수 있는 것과 쓸 수 없는 것을 가릅니다.', en: 'Map the three constraints — air gap, privacy, regulation — and separate what your institution can use from what it cannot.' },
          min: { talk: '50분', half: '60분' }
        },
        {
          t: { ko: '실무 화면으로 배우는 프롬프트', en: 'Prompts taught on real work screens' },
          d: { ko: '개발자 용어 없이, 실제 업무 화면으로 프롬프트 5단 구조와 12종 빌더를 따라 만듭니다.', en: 'No developer jargon: a five-part prompt structure and twelve builders, assembled on the screens people actually use.' },
          min: { talk: '45분', half: '90분' }
        },
        {
          t: { ko: '파일이 PC를 떠나지 않는 AI', en: 'AI that never sends the file out' },
          d: { ko: '6개 기관 엑셀 통합 분석과 0바이트 무전송 모니터를 라이브로 시연합니다.', en: 'Live: six institutions\' spreadsheets merged in the browser, with the zero-byte monitor on screen.' },
          min: { talk: '25분', half: '60분' }
        },
        {
          t: { ko: '우리 부서 첫 과제 정하기', en: 'Each team picks its first task' },
          d: { ko: '부서별로 30분 안에 끝나는 첫 과제 1건을 정하고, 하네스 배포본을 받아 갑니다.', en: 'Every team leaves with one task finishable in 30 minutes and a copy of the harness.' },
          min: { talk: '', half: '30분' }
        }
      ],
      phases: [
        { t: { ko: '진단 — 쓸 수 있는 AI의 범위', en: 'Diagnose — what AI you may use' }, d: { ko: '보안규정·망분리·데이터 목록을 확인해 도구와 금지선을 문서로 만듭니다.', en: 'Security rules, air gap and data inventory become a written map of permitted tools and hard lines.' }, wk: '1주' },
        { t: { ko: '설계 — 교육·도구 로드맵', en: 'Design — training and tool roadmap' }, d: { ko: '직무별 교육 과정과 업무 도구 후보를 묶어 6개월 로드맵을 만듭니다.', en: 'Role-by-role courses and candidate tools become a six-month roadmap.' }, wk: '2~3주' },
        { t: { ko: '파일럿 — 한 부서 30일', en: 'Pilot — one team, thirty days' }, d: { ko: '한 부서에서 도구 1종을 실제 업무에 붙이고 시간 절감을 측정합니다.', en: 'One tool goes into one team\'s real work, and the time saved is measured.' }, wk: '4~6주' },
        { t: { ko: '이관 — 운영 문서와 교육', en: 'Hand over — docs and training' }, d: { ko: '운영 문서와 교육 자료를 넘기고, 담당자가 스스로 운영하게 합니다.', en: 'Operating documents and training are handed over so the team runs it alone.' }, wk: '7~8주' }
      ],
      prepExtra: { ko: '상시학습 인정 신청 서류 초안(원내 결재선 확인)', en: 'A draft in-service credit application (check the internal approval line)' },
      outExtra: [
        { ko: '부서별 첫 과제 3건', en: 'Three first tasks, one per team' },
        { ko: '질의응답 정리본', en: 'A written Q&A pack' }
      ]
    },
    work: {
      name: { ko: '실무 워크숍', en: 'Hands-on workshop' },
      chip: 'harness',
      steps: [
        {
          t: { ko: '업무 과제 정의', en: 'Define the task' },
          d: { ko: '부서의 반복 업무 3건을 고르고 입력·판단·출력으로 분해합니다.', en: 'Choose three recurring tasks and break each into input, judgement and output.' },
          min: { talk: '50분', half: '60분' }
        },
        {
          t: { ko: '엑셀·문서 병합과 룰 엔진', en: 'Merging files and a rule engine' },
          d: { ko: '서로 다른 서식의 표를 브라우저 안에서 병합하고 규칙으로 걸러냅니다.', en: 'Tables in different formats are merged inside the browser and filtered by rules.' },
          min: { talk: '45분', half: '90분' }
        },
        {
          t: { ko: '개인정보 가명처리·복원', en: 'Pseudonymise and restore' },
          d: { ko: '같은 원문=같은 코드로 가명화하고, 매핑표를 로컬에만 둔 3단계 복원을 실습합니다.', en: 'Same text, same code: three-step restoration with the mapping table kept local.' },
          min: { talk: '25분', half: '60분' }
        },
        {
          t: { ko: '보고서·심사 양식 자동 생성', en: 'Reports and review forms generated' },
          d: { ko: '결과를 A4 리포트와 심사 양식 초안으로 뽑아 결재선에 올립니다.', en: 'Results come out as an A4 report and a draft review form, ready for approval.' },
          min: { talk: '', half: '30분' }
        }
      ],
      phases: [
        { t: { ko: '진단 — 병목 찾기', en: 'Diagnose — find the bottleneck' }, d: { ko: '어느 단계에서 시간이 사라지는지 실측합니다.', en: 'Measure where the hours actually disappear.' }, wk: '1주' },
        { t: { ko: '설계 — 규칙과 서식', en: 'Design — rules and forms' }, d: { ko: '기관 규정에 맞는 규칙·임계치·서식을 정합니다.', en: 'Set the rules, thresholds and forms that match your regulations.' }, wk: '2~3주' },
        { t: { ko: '구축 — 하네스 배포', en: 'Build — deploy the harness' }, d: { ko: '브라우저 하네스와 로컬 패키지를 만들어 배포합니다.', en: 'A browser harness and local packages are built and deployed.' }, wk: '4~6주' },
        { t: { ko: '검수 — 테스트와 인수', en: 'Verify — tests and acceptance' }, d: { ko: '회귀 테스트와 0B 모니터로 검증하고 담당자 교육으로 넘깁니다.', en: 'Regression tests and the zero-byte monitor prove it, then the team is trained.' }, wk: '7주' }
      ],
      prepExtra: { ko: '개인정보 가명처리 대상 항목 표', en: 'A list of the fields that must be pseudonymised' },
      outExtra: [
        { ko: '분석 결과 리포트(A4)', en: 'An A4 analysis report' },
        { ko: '심사·보고 양식 초안', en: 'Draft review and report forms' }
      ]
    },
    mcp: {
      name: { ko: 'MCP·AI 시스템 자문', en: 'MCP / AI system advisory' },
      chip: 'mcp',
      steps: [
        {
          t: { ko: '데이터 진단', en: 'Diagnose the data' },
          d: { ko: '보유 데이터로 에이전트가 답할 수 있는 질문 목록을 만듭니다.', en: 'List the questions an agent could answer from the data you hold.' },
          min: { talk: '50분', half: '60분' }
        },
        {
          t: { ko: '도구 설계', en: 'Design the tools' },
          d: { ko: '도구 수·이름·입출력·권한·인용 원칙을 스키마로 고정합니다.', en: 'Number, names, inputs, outputs, permissions and citation rules are fixed in a schema.' },
          min: { talk: '45분', half: '90분' }
        },
        {
          t: { ko: '서버 구축·배포', en: 'Build and deploy the server' },
          d: { ko: 'Streamable HTTP·읽기 전용·감사 로그로 원격 서버를 세웁니다.', en: 'A remote server over Streamable HTTP, read-only, with an audit log.' },
          min: { talk: '25분', half: '60분' }
        },
        {
          t: { ko: '연결과 운영', en: 'Connect and operate' },
          d: { ko: 'Claude·Cursor·사내 에이전트에 연결하고 운영 문서를 남깁니다.', en: 'Connect Claude, Cursor or an in-house agent, and leave operating docs.' },
          min: { talk: '', half: '30분' }
        }
      ],
      phases: [
        { t: { ko: '진단 — 질문에서 도구로', en: 'Diagnose — questions into tools' }, d: { ko: '현업 질문 30개를 뽑아 도구 후보로 바꿉니다.', en: 'Thirty real questions become a shortlist of tools.' }, wk: '1~2주' },
        { t: { ko: '설계 — 스키마·권한', en: 'Design — schema and permissions' }, d: { ko: '도구 정의·권한·인용 표기 원칙을 확정합니다.', en: 'Tool definitions, permissions and citation rules are settled.' }, wk: '2~3주' },
        { t: { ko: '구축 — 서버·배포', en: 'Build — server and deployment' }, d: { ko: '원격 서버·모니터링·장애 대응을 붙입니다.', en: 'Remote server, monitoring and failure handling go in.' }, wk: '4~6주' },
        { t: { ko: '이관 — 연결 가이드', en: 'Hand over — connection guide' }, d: { ko: '연결 가이드와 운영 문서를 넘깁니다.', en: 'A connection guide and operating documents are handed over.' }, wk: '7주' }
      ],
      prepExtra: { ko: '사용할 AI 클라이언트(Claude·Cursor·사내 에이전트)', en: 'The AI client you will use (Claude, Cursor or in-house)' },
      outExtra: [
        { ko: 'MCP 서버 엔드포인트', en: 'An MCP server endpoint' },
        { ko: '도구 스키마·연결 가이드', en: 'Tool schemas and a connection guide' }
      ]
    },
    curation: {
      name: { ko: '고문서·아카이브 디지털화', en: 'Old documents / digitisation' },
      chip: 'curation',
      steps: [
        {
          t: { ko: '코퍼스 진단', en: 'Diagnose the corpus' },
          d: { ko: '소장 기록의 유형·권리·판독 난이도를 표로 만듭니다.', en: 'A table of types, rights and reading difficulty across the holdings.' },
          min: { talk: '50분', half: '60분' }
        },
        {
          t: { ko: '판독·국역·해제', en: 'Transcribe, translate, comment' },
          d: { ko: '원문을 덮지 않는 원칙으로 판독·국역·해제를 붙입니다.', en: 'Transcription, translation and commentary, under one rule: never overwrite the source.' },
          min: { talk: '45분', half: '90분' }
        },
        {
          t: { ko: '빈칸(□) 추정', en: 'Inferring the gaps (□)' },
          d: { ko: '근거·신뢰도·기각 사유를 함께 내는 가설 레이어를 만듭니다.', en: 'A hypothesis layer that always shows its evidence, confidence and rejected guesses.' },
          min: { talk: '25분', half: '60분' }
        },
        {
          t: { ko: '전시·교육 산출물', en: 'Exhibition and teaching outputs' },
          d: { ko: '3D 전시관·A4 해설 카드·수업 활동지로 만듭니다.', en: 'A 3D gallery, A4 commentary cards and class worksheets.' },
          min: { talk: '', half: '30분' }
        }
      ],
      phases: [
        { t: { ko: '진단 — 소장품과 권리', en: 'Diagnose — holdings and rights' }, d: { ko: '전시·교육에 쓸 기록을 고르고 권리를 확인합니다.', en: 'Choose the records to use and clear their rights.' }, wk: '1~2주' },
        { t: { ko: '설계 — 읽기 경로', en: 'Design — the reading path' }, d: { ko: '누가 어떤 순서로 읽을지 정하고 산출물을 정합니다.', en: 'Decide who reads in what order, and what the outputs are.' }, wk: '2~3주' },
        { t: { ko: '구축 — 코퍼스·체험실', en: 'Build — corpus and studio' }, d: { ko: '코퍼스·해설·3D 전시관·1분 체험실을 만듭니다.', en: 'Corpus, commentary, 3D gallery and a one-minute studio.' }, wk: '4~8주' },
        { t: { ko: '이관 — 운영 교육', en: 'Hand over — train the operators' }, d: { ko: '큐레이터가 직접 고치고 늘릴 수 있게 넘깁니다.', en: 'Hand over so curators can edit and extend it themselves.' }, wk: '9주' }
      ],
      prepExtra: { ko: '소장 기록 목록과 권리 표시', en: 'A holdings list with rights statements' },
      outExtra: [
        { ko: '1분 체험실 링크(해당 소장품)', en: 'A one-minute studio link for your holdings' },
        { ko: 'A4 해설 카드·수업 활동지', en: 'A4 commentary cards and a class worksheet' }
      ]
    }
  };

  var PREP = {
    talk: [
      { ko: '강의장·프로젝터·음향 (온라인은 영상회의 계정)', en: 'Room, projector and sound (or a video-conference account)' },
      { ko: '참석자 사전 질문 3~5건', en: 'Three to five questions from the audience beforehand' },
      { ko: '기관 보안규정·망분리 환경 안내', en: 'A note on your security rules and air-gapped setup' }
    ],
    half: [
      { ko: '실습용 PC(브라우저만 있으면 충분) · 망분리 PC 1대 권장', en: 'A PC per learner (a browser is enough); one air-gapped PC recommended' },
      { ko: '익명 처리한 실제 서식 2~3종', en: 'Two or three real forms, anonymised' },
      { ko: '부서별 반복 업무 목록', en: 'Each team\'s list of recurring tasks' }
    ],
    proj: [
      { ko: '대상 시스템·데이터 목록과 담당자', en: 'Target systems, data and the people who own them' },
      { ko: '보안·개인정보 검토 절차', en: 'Your security and privacy review process' },
      { ko: '의사결정권자 1명(범위 확정)', en: 'One decision-maker who can fix the scope' }
    ]
  };

  var OUT = {
    talk: { ko: '강의 자료 PDF · 24장 웹 덱(기관 로고 반영)', en: 'Lecture PDF and a 24-slide web deck with your logo' },
    half: { ko: '실습 결과물 파일 · 오프라인 실행 하네스 ZIP', en: 'Workshop output files and an offline harness ZIP' },
    proj: { ko: '범위·설계 문서 · 라이브 배포 · 운영 문서', en: 'Scope and design document, live deployment, operating docs' }
  };

  var state = { org: 'centr', purpose: 'lect', format: 'talk' };
  var pickedKey = '';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* 시간 표기(50분·2~3주)는 데이터에 국문으로 들어 있다 — 영어 화면에서만 옮겨 적는다 */
  function dur(v) {
    if (lang !== 'en' || !v) return v;
    var m = String(v).match(/^(\d+)(?:~(\d+))?(분|주)$/);
    if (!m) return v;
    var one = m[1], two = m[2], unit = m[3] === '분' ? ' min' : ' weeks';
    if (m[3] === '주') {
      if (!two) return one + ' week' + (one === '1' ? '' : 's');
      return 'weeks ' + one + '–' + two;
    }
    return one + unit;
  }

  function plan() {
    var p = PURPOSE[state.purpose];
    var f = FORMATS[state.format].mode;
    var steps;
    if (f === 'proj') {
      steps = p.phases.map(function (s) {
        return { t: s.t[lang], d: s.d[lang], time: dur(s.wk) };
      });
    } else {
      var limit = f === 'talk' ? 3 : 4;
      steps = p.steps.slice(0, limit).map(function (s) {
        return { t: s.t[lang], d: s.d[lang], time: dur(s.min[f]) };
      });
    }
    var prep = PREP[f].map(function (x) { return x[lang]; }).concat([p.prepExtra[lang]]);
    var outs = p.outExtra.map(function (x) { return x[lang]; }).concat([OUT[f][lang]]);
    return {
      title: PURPOSE[state.purpose].name[lang] + ' · ' + ORG[state.org].name[lang] + ' · ' + FORMATS[state.format].name[lang],
      sub: ORG[state.org].note[lang],
      steps: steps,
      prep: prep,
      outs: outs
    };
  }

  var outBox = document.getElementById('builderOut');

  function renderBuilder() {
    if (!outBox) return;
    var d = plan();
    outBox.innerHTML = '';

    var head = el('div', 'builder-out-head');
    head.appendChild(el('p', 'bo-eyebrow', S.boKicker));
    head.appendChild(el('p', 'bo-title', d.title));
    head.appendChild(el('p', 'bo-sub', d.sub));
    outBox.appendChild(head);

    outBox.appendChild(el('p', 'bo-label', S.stepsLabel));
    var ol = el('ol', 'bo-steps');
    d.steps.forEach(function (s, i) {
      var li = el('li');
      li.appendChild(el('span', 'no', String(i + 1).padStart(2, '0')));
      li.appendChild(el('span', 'st', s.t));
      li.appendChild(el('span', 'tm', s.time || ''));
      li.appendChild(el('span', 'sd', s.d));
      ol.appendChild(li);
    });
    outBox.appendChild(ol);

    var cols = el('div', 'bo-cols');
    [['prep', S.prepLabel], ['outs', S.outLabel]].forEach(function (pair) {
      var wrap = el('div');
      wrap.appendChild(el('p', 'bo-label', pair[1]));
      var ul = el('ul', 'bo-list');
      d[pair[0]].forEach(function (x) { ul.appendChild(el('li', null, x)); });
      wrap.appendChild(ul);
      cols.appendChild(wrap);
    });
    outBox.appendChild(cols);

    var actions = el('div', 'bo-actions');
    var fill = el('button', 'btn btn-gold', S.fill);
    fill.type = 'button';
    fill.addEventListener('click', function () { fillFromPlan(d); });
    var reset = el('button', 'btn btn-line', S.reset);
    reset.type = 'button';
    reset.addEventListener('click', function () {
      state = { org: 'centr', purpose: 'lect', format: 'talk' };
      syncOpts();
      renderBuilder();
    });
    actions.appendChild(fill);
    actions.appendChild(reset);
    outBox.appendChild(actions);
    outBox.appendChild(el('p', 'bo-note', S.boNote));
  }

  function syncOpts() {
    Array.prototype.slice.call(document.querySelectorAll('.bopt')).forEach(function (b) {
      var g = b.getAttribute('data-group');
      b.setAttribute('aria-checked', String(state[g] === b.getAttribute('data-value')));
    });
  }

  Array.prototype.slice.call(document.querySelectorAll('.bopt')).forEach(function (b) {
    b.addEventListener('click', function () {
      state[b.getAttribute('data-group')] = b.getAttribute('data-value');
      syncOpts();
      renderBuilder();
    });
  });

  /* ── 의뢰 초안 ───────────────────────── */
  var draft = document.getElementById('draft');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var note = document.getElementById('copyNote');
  var dirty = false;

  function topicLabel() {
    if (!pickedKey) return '';
    if (pickedKey === 'other') return S.topicOther;
    return S.topics[pickedKey] || '';
  }

  function body(extra) {
    var line = topicLabel() || S.draftHint;
    var rows = [
      lang === 'en' ? 'Hello Mr Song,' : '안녕하세요, 송창기 연구사님.',
      '',
      '○ ' + S.draftOrg + ': ',
      '○ ' + S.draftName + ': ',
      '',
      '· ' + S.draftField + ': ' + line
    ];
    if (extra) {
      rows.push('· ' + S.draftOrgType + ': ' + ORG[state.org].name[lang]);
      rows.push('· ' + S.draftPurpose + ': ' + PURPOSE[state.purpose].name[lang]);
      rows.push('· ' + S.draftFormat + ': ' + FORMATS[state.format].name[lang]);
    }
    rows.push('· ' + S.draftPeople + ': ');
    rows.push('· ' + S.draftWhen + ': ');
    rows.push('· ' + S.draftBudget + ': ');
    rows.push('');
    if (extra) {
      rows.push(S.draftPlan + ':');
      extra.steps.forEach(function (s, i) {
        rows.push((i + 1) + '. ' + s.t + (s.time ? ' (' + s.time + ')' : ''));
      });
      rows.push('');
      rows.push(S.draftPrep + ': ' + extra.prep.join(' · '));
      rows.push(S.draftOut + ': ' + extra.outs.join(' · '));
      rows.push('');
    }
    rows.push(S.draftNow + ':');
    rows.push('');
    rows.push('');
    rows.push(S.draftWant + ':');
    rows.push('');
    rows.push('');
    rows.push(S.draftClose);
    rows.push(S.thanks);
    rows.push('');
    rows.push(S.sign);
    return rows.join('\n');
  }

  var lastExtra = null;

  function renderDraft() {
    draft.value = body(lastExtra);
    dirty = false;
  }

  function pickChip(key) {
    pickedKey = key;
    chips.forEach(function (c) {
      c.setAttribute('aria-pressed', String(c.getAttribute('data-topic-key') === key));
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var key = chip.getAttribute('data-topic-key');
      if (chip.getAttribute('aria-pressed') === 'true') {
        pickChip('');
      } else {
        pickChip(key);
        lastExtra = null;
      }
      renderDraft();
      draft.focus({ preventScroll: true });
    });
  });

  Array.prototype.slice.call(document.querySelectorAll('.offer-cta')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-topic-key');
      pickChip(key);
      var purposeByChip = { lect: 'lect', harness: 'work', mcp: 'mcp', curation: 'curation' };
      if (purposeByChip[key]) {
        state.purpose = purposeByChip[key];
        syncOpts();
        renderBuilder();
      }
      lastExtra = null;
      renderDraft();
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { draft.focus({ preventScroll: true }); }, 550);
    });
  });

  function fillFromPlan(d) {
    var key = PURPOSE[state.purpose].chip;
    pickChip(key);
    lastExtra = d;
    renderDraft();
    flash(S.filled);
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { draft.focus({ preventScroll: true }); }, 550);
  }

  draft.addEventListener('input', function () { dirty = true; });

  function subject() {
    var label = topicLabel();
    return lang === 'en'
      ? '[Enquiry] ' + (label || S.subjectDefault) + S.subjectSuffix
      : '[의뢰] ' + (label || S.subjectDefault) + S.subjectSuffix;
  }

  document.getElementById('sendMail').addEventListener('click', function () {
    var href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject()) +
      '&body=' + encodeURIComponent(draft.value);
    window.location.href = href;
    flash(S.sent);
  });

  document.getElementById('copyDraft').addEventListener('click', function () {
    var text = 'To: ' + MAIL + '\nSubject: ' + subject() + '\n\n' + draft.value;
    function done() { flash(S.copied); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
    function fallback() {
      draft.select();
      try { document.execCommand('copy'); done(); } catch (e) { flash(S.copyManual); }
    }
  });

  var noteTimer;
  function flash(msg) {
    note.textContent = msg;
    note.classList.add('on');
    clearTimeout(noteTimer);
    noteTimer = setTimeout(function () { note.classList.remove('on'); }, 2400);
  }

  /* ── 메이킹 필름 (자동재생 없음) ───────── */
  var film = document.getElementById('makingFilm');
  var filmPlay = document.getElementById('filmPlay');
  var filmMute = document.getElementById('filmMute');
  var filmLabel = filmPlay ? filmPlay.querySelector('.film-play-label') : null;
  var started = false;

  function renderMute() {
    if (!filmMute || !film) return;
    var muted = film.muted;
    filmMute.textContent = muted ? S.unmute : S.mute;
    filmMute.setAttribute('aria-pressed', String(muted));
  }

  function syncFilmLabel() {
    if (!film || !filmLabel) return;
    if (film.ended) filmLabel.textContent = S.replay;
    else if (!started) filmLabel.textContent = S.play;
  }

  if (film && filmPlay) {
    filmPlay.addEventListener('click', function () {
      film.controls = true;
      var p = film.play();
      started = true;
      if (p && p.catch) {
        p.catch(function () {
          film.muted = true;
          renderMute();
          film.play();
        });
      }
    });
    film.addEventListener('play', function () {
      filmPlay.hidden = true;
    });
    film.addEventListener('ended', function () {
      filmPlay.hidden = false;
      if (filmLabel) filmLabel.textContent = S.replay;
    });
    film.addEventListener('volumechange', renderMute);
    if (filmMute) {
      filmMute.addEventListener('click', function () {
        film.muted = !film.muted;
        renderMute();
      });
    }
  }

  /* ── 44초 소개 영상 — 히어로·필름에서 여는 모달 ───────── */
  var introLb = document.getElementById('introLb');
  if (introLb) {
    var introVideo = document.getElementById('introVideo');
    var introCloseBtn = document.getElementById('introClose');
    var introToFilm = introLb.querySelector('[data-intro-to-film]');
    var introOpeners = Array.prototype.slice.call(document.querySelectorAll('[data-intro-open]'));
    var introLastFocus = null;

    function introOpen(e) {
      introLastFocus = document.activeElement;
      introLb.removeAttribute('hidden');
      root.classList.add('intro-open');
      introCloseBtn.focus();
      if (introVideo) {
        var p = introVideo.play();
        if (p && p.catch) p.catch(function () { /* 브라우저가 막으면 컨트롤로 재생 */ });
      }
    }

    function introClose() {
      if (introVideo && !introVideo.paused) introVideo.pause();
      introLb.setAttribute('hidden', '');
      root.classList.remove('intro-open');
      if (introLastFocus && introLastFocus.focus) introLastFocus.focus();
    }

    introOpeners.forEach(function (b) { b.addEventListener('click', introOpen); });
    introCloseBtn.addEventListener('click', introClose);
    if (introToFilm) introToFilm.addEventListener('click', introClose);
    introLb.addEventListener('click', function (e) {
      if (e.target === introLb) introClose();
    });

    document.addEventListener('keydown', function (e) {
      if (introLb.hasAttribute('hidden')) return;
      if (e.key === 'Escape' || e.key === 'Esc') {
        e.preventDefault();
        introClose();
        return;
      }
      if (e.key !== 'Tab') return;
      var focusables = Array.prototype.slice.call(
        introLb.querySelectorAll('button:not([disabled]):not([hidden]), a[href], video[controls]')
      ).filter(function (n) { return n.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ── 확대 보기 — 지원이력·증빙 갤러리와 AI 자격·수료가 같은 동작을 각자 쓴다 ──
     그리드마다 상태·키 이벤트를 따로 두어, 한쪽 창이 열려 있을 때 다른 쪽이 함께 움직이지 않는다. */
  function initShotLightbox(grid, ids, filterSel) {
    var sgLb = document.getElementById(ids.lb);
    var sgLbImg = document.getElementById(ids.img);
    var sgLbBody = document.getElementById(ids.body);
    var sgLbCount = document.getElementById(ids.count);
    var sgLbStage = document.getElementById(ids.stage);
    var sgLbClose = document.getElementById(ids.close);
    var sgLbPrev = document.getElementById(ids.prev);
    var sgLbNext = document.getElementById(ids.next);
    var sgNone = ids.none ? document.getElementById(ids.none) : null;
    var sgCards = Array.prototype.slice.call(grid.querySelectorAll('.sg-card'));
    var sgFilters = filterSel ? Array.prototype.slice.call(document.querySelectorAll(filterSel)) : [];
    var sgVisible = sgCards.slice();
    var sgIndex = 0;
    var sgLastFocus = null;

    /* 분류별 개수는 화면의 카드에서 센다(손으로 적은 숫자와 어긋나지 않도록) */
    sgFilters.forEach(function (b) {
      var key = b.getAttribute('data-filter');
      var n = key === 'all' ? sgCards.length : sgCards.filter(function (c) {
        return c.getAttribute('data-cat') === key;
      }).length;
      var slot = b.querySelector('.sg-count');
      if (slot) slot.textContent = n;
    });

    function sgApply(key) {
      sgVisible = [];
      sgCards.forEach(function (c) {
        var on = key === 'all' || c.getAttribute('data-cat') === key;
        if (on) { c.removeAttribute('hidden'); sgVisible.push(c); }
        else { c.setAttribute('hidden', ''); }
      });
      sgFilters.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === key));
      });
      if (sgNone) {
        if (sgVisible.length) sgNone.setAttribute('hidden', '');
        else sgNone.removeAttribute('hidden');
      }
    }

    sgFilters.forEach(function (b) {
      b.addEventListener('click', function () { sgApply(b.getAttribute('data-filter')); });
    });

    function sgRender() {
      var card = sgVisible[sgIndex];
      if (!card) return;
      var btn = card.querySelector('.sg-open');
      var thumb = btn.querySelector('img');
      var w = btn.getAttribute('data-w');
      var h = btn.getAttribute('data-h');
      sgLbImg.setAttribute('src', btn.getAttribute('data-full'));
      sgLbImg.setAttribute('alt', thumb ? thumb.getAttribute('alt') : '');
      if (w) sgLbImg.setAttribute('width', w); else sgLbImg.removeAttribute('width');
      if (h) sgLbImg.setAttribute('height', h); else sgLbImg.removeAttribute('height');
      var sgBodySrc = card.querySelector('.sg-body');
      if (sgBodySrc) sgLbBody.replaceChildren.apply(sgLbBody, Array.prototype.map.call(sgBodySrc.childNodes, function (n) { return n.cloneNode(true); }));
      sgLbCount.textContent = (sgIndex + 1) + ' / ' + sgVisible.length;
      sgLbStage.scrollTop = 0;
      sgLbStage.scrollLeft = 0;
      sgLb.setAttribute('data-len', String(sgVisible.length));
      var solo = sgVisible.length < 2;
      sgLbPrev.disabled = solo;
      sgLbNext.disabled = solo;
    }

    function sgOpen(card) {
      var i = sgVisible.indexOf(card);
      if (i < 0) { sgVisible = sgCards.slice(); i = sgCards.indexOf(card); }
      sgIndex = i < 0 ? 0 : i;
      sgLastFocus = document.activeElement;
      sgRender();
      sgLb.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
      sgLbClose.focus();
    }

    function sgClose() {
      sgLb.setAttribute('hidden', '');
      document.body.style.overflow = '';
      if (sgLastFocus && sgLastFocus.focus) sgLastFocus.focus();
    }

    function sgStep(step) {
      if (sgVisible.length < 2) return;
      sgIndex = (sgIndex + step + sgVisible.length) % sgVisible.length;
      sgRender();
    }

    sgCards.forEach(function (card) {
      var btn = card.querySelector('.sg-open');
      if (btn) btn.addEventListener('click', function () { sgOpen(card); });
    });

    sgLbClose.addEventListener('click', sgClose);
    sgLbPrev.addEventListener('click', function () { sgStep(-1); });
    sgLbNext.addEventListener('click', function () { sgStep(1); });
    sgLb.addEventListener('click', function (e) {
      if (e.target === sgLb) sgClose();
    });

    sgLbBody.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (a && (a.getAttribute('href') || '').charAt(0) === '#') sgClose();
    });

    document.addEventListener('keydown', function (e) {
      if (sgLb.hasAttribute('hidden')) return;
      if (e.key === 'Escape' || e.key === 'Esc') {
        e.preventDefault();
        sgClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        sgStep(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        sgStep(-1);
      } else if (e.key === 'Tab') {
        var focusables = Array.prototype.slice.call(
          sgLb.querySelectorAll('button:not([disabled]):not([hidden]), a[href]')
        ).filter(function (n) { return n.offsetParent !== null; });
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  var sgGridEl = document.getElementById('sgGrid');
  if (sgGridEl) {
    initShotLightbox(sgGridEl, { lb: 'sgLb', img: 'sgLbImg', body: 'sgLbBody', count: 'sgLbCount',
      stage: 'sgLbStage', close: 'sgLbClose', prev: 'sgLbPrev', next: 'sgLbNext', none: 'sgNone' }, '.sg-filter');
  }
  var credGridEl = document.getElementById('credGrid');
  if (credGridEl) {
    initShotLightbox(credGridEl, { lb: 'credLb', img: 'credLbImg', body: 'credLbBody', count: 'credLbCount',
      stage: 'credLbStage', close: 'credLbClose', prev: 'credLbPrev', next: 'credLbNext' });
  }

  /* ── 프로젝트 카탈로그 필터 — 기술 유형 × 서비스 분야 × 키워드 ─────────── */
  var catGrid = document.getElementById('catGrid');
  if (catGrid) {
    var catCards = Array.prototype.slice.call(catGrid.querySelectorAll('.cat-card'));
    var catTypeFilters = Array.prototype.slice.call(document.querySelectorAll('.cat-filter'));
    var catFieldFilters = Array.prototype.slice.call(document.querySelectorAll('.cat-field'));
    var catGroupFilters = Array.prototype.slice.call(document.querySelectorAll('.cat-group'));
    var catNone = document.getElementById('catNone');
    var catStatus = document.getElementById('catStatus');
    var catSearch = document.getElementById('catSearch');
    var catClear = document.getElementById('catSearchClear');
    var catState = { type: 'all', field: 'all', group: 'all', q: '', raw: '' };
    var catComposing = false;
    var catTimer = 0;

    var CAT_FIELD = {
      all: { ko: '전체', en: 'All' },
      doc: { ko: '기록·고문서', en: 'Records & documents' },
      public: { ko: '공공·법령', en: 'Public & law' },
      global: { ko: '해외·연구', en: 'Global & research' },
      harness: { ko: 'AI 하네스', en: 'AI harness' },
      agents: { ko: 'AI·에이전트', en: 'AI & agents' },
      content: { ko: '자동화·콘텐츠', en: 'Automation & content' },
      tools: { ko: '개발·도구', en: 'Dev & tools' },
      edu: { ko: '교육·출판', en: 'Education & publishing' }
    };
    var CAT_GROUP = {
      all: { ko: '전체 5군', en: 'All five' },
      g1: { ko: 'G1 발굴', en: 'G1 Discovery' },
      g2: { ko: 'G2 망분리 워크벤치', en: 'G2 Workbench' },
      g3: { ko: 'G3 교육·미디어', en: 'G3 Teaching & media' },
      g4: { ko: 'G4 개발 유틸', en: 'G4 Utilities' },
      g5: { ko: 'G5 허브', en: 'G5 Hub' }
    };
    var CAT_TYPE = {
      mcp: { ko: 'MCP·에이전트', en: 'MCP · agents' },
      auto: { ko: 'AI·업무자동화', en: 'AI · workflow' },
      web: { ko: '기록·아카이브 웹', en: 'Records · archive web' }
    };

    /* 언어별 검색 글자 — 지금 보이는 언어의 문장만 남긴 사본에서 뽑는다(숨은 반대 언어 제외) */
    var catHay = { ko: [], en: [] };
    catCards.forEach(function (c) {
      ['ko', 'en'].forEach(function (lg) {
        var copy = c.cloneNode(true);
        var other = copy.querySelectorAll('.i-' + (lg === 'ko' ? 'en' : 'ko'));
        Array.prototype.forEach.call(other, function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
        catHay[lg].push(copy.textContent.replace(/\s+/g, ' ').toLowerCase());
      });
    });

    /* 개수는 화면의 카드에서 센다 */
    catFieldFilters.forEach(function (b) {
      var key = b.getAttribute('data-cat-field');
      var n = key === 'all' ? catCards.length : catCards.filter(function (c) {
        return c.getAttribute('data-field') === key;
      }).length;
      var slot = b.querySelector('[data-field-count]');
      if (slot) slot.textContent = n;
    });
    catTypeFilters.forEach(function (b) {
      var key = b.getAttribute('data-cat-filter');
      var n = key === 'all' ? catCards.length : catCards.filter(function (c) {
        return c.getAttribute('data-cat') === key;
      }).length;
      var slot = b.querySelector('.cat-count');
      if (slot) slot.textContent = n;
    });
    catGroupFilters.forEach(function (b) {
      var key = b.getAttribute('data-cat-group');
      var n = key === 'all' ? catCards.length : catCards.filter(function (c) {
        return c.getAttribute('data-group') === key;
      }).length;
      var slot = b.querySelector('[data-group-count]');
      if (slot) slot.textContent = n;
    });

    function applyCat() {
      var lg = root.getAttribute('data-lang') === 'en' ? 'en' : 'ko';
      var q = catState.q;
      var shown = 0;
      catCards.forEach(function (c, i) {
        var on = (catState.field === 'all' || c.getAttribute('data-field') === catState.field) &&
                 (catState.group === 'all' || c.getAttribute('data-group') === catState.group) &&
                 (catState.type === 'all' || c.getAttribute('data-cat') === catState.type) &&
                 (!q || (catHay[lg][i] || '').indexOf(q) >= 0);
        if (on) { c.removeAttribute('hidden'); shown++; }
        else { c.setAttribute('hidden', ''); }
      });

      catFieldFilters.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-cat-field') === catState.field));
      });
      catTypeFilters.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-cat-filter') === catState.type));
      });
      catGroupFilters.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-cat-group') === catState.group));
      });

      if (catClear) catClear.hidden = !q;
      if (catSearch) {
        var ph = catSearch.getAttribute(lg === 'en' ? 'data-ph-en' : 'data-ph-ko');
        if (ph) catSearch.setAttribute('placeholder', ph);
      }

      var active = catState.field !== 'all' || catState.group !== 'all' || catState.type !== 'all' || !!q;
      if (catNone) {
        var noneType = catNone.querySelector('[data-none="type"]');
        var noneFilter = catNone.querySelector('[data-none="filter"]');
        if (shown) {
          catNone.setAttribute('hidden', '');
        } else {
          catNone.removeAttribute('hidden');
          if (noneType) noneType.hidden = active;
          if (noneFilter) noneFilter.hidden = !active;
        }
      }

      if (catStatus) {
        if (!active) {
          catStatus.hidden = true;
          catStatus.textContent = '';
        } else {
          catStatus.hidden = false;
          catStatus.textContent = '';
          var lead = document.createElement('span');
          lead.appendChild(document.createTextNode(lg === 'en'
            ? ''
            : catCards.length + '개 서비스 가운데 '));
          var num = document.createElement('b');
          num.textContent = lg === 'en' ? shown + '' : shown + '개';
          lead.appendChild(num);
          lead.appendChild(document.createTextNode(lg === 'en'
            ? ' of ' + catCards.length + ' services shown'
            : ' 표시'));
          catStatus.appendChild(lead);

          var parts = [];
          if (catState.group !== 'all') parts.push((CAT_GROUP[catState.group] || {})[lg] || catState.group);
          if (catState.field !== 'all') parts.push((CAT_FIELD[catState.field] || {})[lg] || catState.field);
          if (catState.type !== 'all') parts.push((CAT_TYPE[catState.type] || {})[lg] || catState.type);
          if (q) parts.push('‘' + catState.raw + '’');
          if (parts.length) {
            var cond = document.createElement('span');
            cond.textContent = '· ' + parts.join(' · ');
            catStatus.appendChild(cond);
          }

          var reset = document.createElement('button');
          reset.type = 'button';
          reset.className = 'cs-reset';
          reset.textContent = lg === 'en' ? 'Clear filters' : '필터 초기화';
          reset.addEventListener('click', function () {
            catState.field = 'all';
            catState.group = 'all';
            catState.type = 'all';
            catState.q = '';
            catState.raw = '';
            if (catSearch) catSearch.value = '';
            applyCat();
            if (catSearch) catSearch.focus();
          });
          catStatus.appendChild(reset);
        }
      }
    }

    function setKeyword(v) {
      var raw = String(v || '').trim();
      var q = raw.toLowerCase();
      if (q === catState.q && raw === catState.raw) return;
      catState.q = q;
      catState.raw = raw;
      applyCat();
    }

    catFieldFilters.forEach(function (b) {
      b.addEventListener('click', function () {
        catState.field = b.getAttribute('data-cat-field');
        applyCat();
      });
    });
    catTypeFilters.forEach(function (b) {
      b.addEventListener('click', function () {
        catState.type = b.getAttribute('data-cat-filter');
        applyCat();
      });
    });
    catGroupFilters.forEach(function (b) {
      b.addEventListener('click', function () {
        catState.group = b.getAttribute('data-cat-group');
        applyCat();
      });
    });

    if (catSearch) {
      catSearch.addEventListener('compositionstart', function () { catComposing = true; });
      catSearch.addEventListener('compositionend', function () {
        catComposing = false;
        setKeyword(catSearch.value);
      });
      catSearch.addEventListener('input', function () {
        if (catComposing) return;
        window.clearTimeout(catTimer);
        var v = catSearch.value;
        catTimer = window.setTimeout(function () { setKeyword(v); }, 90);
      });
      catSearch.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          catSearch.value = '';
          setKeyword('');
        }
      });
    }
    if (catClear) {
      catClear.addEventListener('click', function () {
        if (catSearch) { catSearch.value = ''; catSearch.focus(); }
        setKeyword('');
      });
    }

    applyCatFilter = applyCat;
    applyCat();
  }

  /* ── 라이브 서비스 상태 점검 ───────────
     방문자 브라우저가 카드의 data-live 주소로 직접 요청해 응답 코드와
     배포 시각(Last-Modified)을 읽습니다. 서버도 GitHub API도 쓰지 않습니다. */
  /* ── Claude 웹세션 아카이브 10선 — 분야 칩 필터 ─────────── */
  var wsGrid = document.getElementById('wsGrid');
  if (wsGrid) {
    var wsCards = Array.prototype.slice.call(wsGrid.querySelectorAll('.ws-card'));
    var wsChips = Array.prototype.slice.call(document.querySelectorAll('.ws-chip'));
    var wsNone = document.getElementById('wsNone');

    /* 개수는 화면의 카드에서 센다 — 손으로 적은 숫자와 어긋나지 않도록 */
    wsChips.forEach(function (b) {
      var key = b.getAttribute('data-ws-field');
      var n = key === 'all' ? wsCards.length : wsCards.filter(function (c) {
        return c.getAttribute('data-ws-field') === key;
      }).length;
      var slot = b.querySelector('[data-ws-count]');
      if (slot) slot.textContent = n;
    });

    function applyWs(key) {
      var shown = 0;
      wsCards.forEach(function (c) {
        var on = key === 'all' || c.getAttribute('data-ws-field') === key;
        if (on) { c.removeAttribute('hidden'); shown++; }
        else { c.setAttribute('hidden', ''); }
      });
      wsChips.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-ws-field') === key));
      });
      if (wsNone) {
        if (shown) wsNone.setAttribute('hidden', '');
        else wsNone.removeAttribute('hidden');
      }
    }

    wsChips.forEach(function (b) {
      b.addEventListener('click', function () { applyWs(b.getAttribute('data-ws-field')); });
    });
    applyWs('all');
  }

  var liveBtn = document.getElementById('liveCheckBtn');
  var liveList = document.getElementById('livePulse');
  var liveCards = Array.prototype.slice.call(document.querySelectorAll('.cat-card[data-live]'));
  var liveState = null;
  var liveCacheKey = 'song-live-check-v2';
  var liveFrame = 0;

  function liveStrings() {
    return lang === 'en' ? {
      idle: liveCards.length + ' services',
      checking: 'checking…',
      answering: ' answering',
      reachedOnly: function (n) { return ' · reached only ' + n; },
      reached: 'reached',
      noAnswer: 'no answer',
      unchecked: 'not checked',
      deployed: 'deployed ',
      noDeploy: 'deploy time not exposed',
      open: 'open',
      stamp: function (at, ans, total, code, dep, reached) {
        return 'Checked ' + at + ' KST from your browser · answering ' + ans + '/' + total +
          (reached ? ' · reached without code ' + reached : '') +
          ' (HTTP code read on ' + code + ') · deploy time read on ' + dep + '/' + total;
      }
    } : {
      idle: liveCards.length + '개 서비스',
      checking: '확인 중…',
      answering: ' 응답',
      reachedOnly: function (n) { return ' · 연결만 ' + n; },
      reached: '연결됨',
      noAnswer: '응답 없음',
      unchecked: '미확인',
      deployed: '배포 ',
      noDeploy: '배포 시각 비공개',
      open: '열기',
      stamp: function (at, ans, total, code, dep, reached) {
        return at + ' KST 확인 · 이 브라우저에서 직접 요청 · 응답 ' + ans + '/' + total +
          (reached ? ' · 코드 없이 연결만 ' + reached : '') +
          ' (HTTP 코드 확인 ' + code + ') · 배포 시각 확인 ' + dep + '/' + total;
      }
    };
  }

  function kstShort(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var t = new Date(d.getTime() + 9 * 3600 * 1000);
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    return p2(t.getUTCMonth() + 1) + '.' + p2(t.getUTCDate()) + ' ' + p2(t.getUTCHours()) + ':' + p2(t.getUTCMinutes());
  }

  function kstFull(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso || '');
    var t = new Date(d.getTime() + 9 * 3600 * 1000);
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    return t.getUTCFullYear() + '.' + p2(t.getUTCMonth() + 1) + '.' + p2(t.getUTCDate()) + ' ' + p2(t.getUTCHours()) + ':' + p2(t.getUTCMinutes());
  }

  function liveLabel(st) {
    var T = liveStrings();
    if (!st || st.state === 'idle') return T.unchecked;
    if (st.state === 'run') return T.checking;
    if (st.state === 'ok' || st.state === 'bad') return 'HTTP ' + st.code + ' · ' + st.ms + ' ms';
    if (st.state === 'warn') return T.reached + ' · ' + st.ms + ' ms';
    return T.noAnswer;
  }

  function deployLabel(st) {
    var T = liveStrings();
    if (st && st.state === 'run') return T.checking;
    if (st && st.lastmod) return T.deployed + kstShort(st.lastmod);
    if (st && (st.state === 'ok' || st.state === 'warn')) return T.noDeploy;
    return '';
  }

  function rowTone(st) {
    if (!st) return 'idle';
    if (st.state === 'ok' || st.state === 'warn' || st.state === 'bad' || st.state === 'down' || st.state === 'run') return st.state;
    return 'idle';
  }

  function renderLive() {
    if (!liveBtn || !liveList) return;
    var T = liveStrings();
    var badge = document.getElementById('liveCheckBadge');
    var stamp = document.getElementById('liveStamp');
    if (!liveState) {
      if (badge) badge.textContent = T.idle;
      return;
    }
    var rows = liveState.rows;
    var ans = 0, reached = 0, code = 0, dep = 0, pending = 0;
    rows.forEach(function (r) {
      /* HTTP 코드를 확인한 2xx(ok)만 응답으로 센다. CORS 헤더가 없어 코드를 못 읽고 연결만 된 주소(warn)는 따로 센다 — 내려간 GitHub Pages 404도 opaque 응답이라 warn 으로 온다 */
      if (r.live.state === 'ok') ans++;
      if (r.live.state === 'warn') reached++;
      if (r.live.state === 'ok' || r.live.state === 'bad') code++;
      if (r.live.state === 'ok' || r.live.state === 'warn') { if (r.live.lastmod) dep++; }
      if (r.live.state === 'run') pending++;
    });
    if (badge) badge.textContent = pending ? T.checking : (ans + '/' + rows.length + T.answering + (reached ? T.reachedOnly(reached) : ''));

    var frag = document.createDocumentFragment();
    rows.forEach(function (r) {
      var li = document.createElement('li');
      li.className = 'lb-row';
      li.setAttribute('data-state', rowTone(r.live));

      var led = document.createElement('span');
      led.className = 'lb-led';
      led.setAttribute('aria-hidden', 'true');

      var name = document.createElement('span');
      name.className = 'lb-name';
      name.textContent = r.name;
      name.title = r.name;

      var meta = document.createElement('span');
      meta.className = 'lb-meta';
      var live = document.createElement('span');
      live.textContent = liveLabel(r.live);
      meta.appendChild(live);

      var dl = deployLabel(r.live);
      if (dl) {
        var dtxt = T.deployed + kstShort(r.live.lastmod);
        /* 저장소가 비공개인 작품(data-repo 없음)은 404가 될 Actions 링크를 만들지 않는다 */
        if (r.live.lastmod && r.repo) {
          var da = document.createElement('a');
          da.className = 'lb-build';
          da.href = 'https://github.com/changgi/' + encodeURIComponent(r.repo) + '/actions';
          da.target = '_blank';
          da.rel = 'noopener';
          da.title = (lang === 'en' ? 'Build and deployment history on GitHub Actions' : 'GitHub Actions 빌드·배포 기록');
          da.textContent = dtxt + ' ↗';
          meta.appendChild(da);
        } else {
          var ds = document.createElement('span');
          ds.className = 'lb-build';
          ds.setAttribute('data-b', 'none');
          ds.textContent = dl;
          meta.appendChild(ds);
        }
      }

      var open = document.createElement('a');
      open.className = 'lb-open';
      open.href = r.url;
      open.target = '_blank';
      open.rel = 'noopener';
      open.textContent = T.open + ' ↗';

      li.appendChild(led);
      li.appendChild(name);
      li.appendChild(open);
      li.appendChild(meta);
      frag.appendChild(li);
    });
    liveList.textContent = '';
    liveList.appendChild(frag);

    if (stamp) {
      stamp.hidden = false;
      stamp.textContent = pending
        ? kstFull(new Date().toISOString()) + ' KST · ' + T.checking
        : T.stamp(kstFull(liveState.at), ans, rows.length, code, dep, reached);
    }
  }

  function scheduleLive() {
    if (liveFrame) return;
    var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 60); };
    liveFrame = raf(function () { liveFrame = 0; renderLive(); });
  }

  function timeFetch(url, opts, ms) {
    var o = {};
    Object.keys(opts).forEach(function (k) { o[k] = opts[k]; });
    var ctrl = null;
    if (typeof AbortController !== 'undefined') {
      ctrl = new AbortController();
      o.signal = ctrl.signal;
    }
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, ms);
    return fetch(url, o).then(function (r) { clearTimeout(timer); return r; }, function (e) { clearTimeout(timer); throw e; });
  }

  function liveRequest(url) {
    var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    function ms() {
      var t1 = (window.performance && performance.now) ? performance.now() : Date.now();
      return Math.round(t1 - t0);
    }
    function pack(r) {
      var lm = null;
      try { lm = r.headers.get('last-modified'); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
      return {
        state: r.ok ? 'ok' : 'bad',
        code: r.status,
        ms: ms(),
        lastmod: lm && !isNaN(new Date(lm).getTime()) ? new Date(lm).toISOString() : null
      };
    }
    return timeFetch(url, { mode: 'cors', redirect: 'follow', cache: 'no-store' }, 9000).then(function (r) {
      return pack(r);
    }).catch(function () {
      /* CORS 헤더가 없으면 코드는 못 읽어도 연결 여부는 볼 수 있다 */
      return timeFetch(url, { mode: 'no-cors', cache: 'no-store' }, 9000).then(function () {
        return { state: 'warn', code: 0, ms: ms(), lastmod: null };
      }).catch(function () {
        return { state: 'down', code: 0, ms: ms(), lastmod: null };
      });
    });
  }

  function saveLive() {
    try {
      if (!liveState) return;
      sessionStorage.setItem(liveCacheKey, JSON.stringify({ at: liveState.at, rows: liveState.rows }));
    } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
  }

  function loadLive() {
    try {
      var raw = sessionStorage.getItem(liveCacheKey);
      if (!raw) return false;
      var d = JSON.parse(raw);
      if (!d || !d.rows || d.rows.length !== liveCards.length) return false;
      if (Date.now() - new Date(d.at).getTime() > 10 * 60 * 1000) return false;
      liveState = { at: d.at, rows: d.rows };
      liveList.hidden = false;
      liveBtn.setAttribute('aria-expanded', 'true');
      liveBtn.classList.add('is-done');
      renderLive();
      return true;
    } catch (e) { return false; }
  }

  if (liveBtn && liveList) {
    liveBtn.addEventListener('click', function () {
      if (liveBtn.disabled) return;
      liveBtn.disabled = true;
      liveBtn.classList.remove('is-done');
      liveBtn.classList.add('is-busy');
      liveBtn.setAttribute('aria-expanded', 'true');
      liveList.hidden = false;

      var rows = liveCards.map(function (card) {
        var nm = card.querySelector('.cat-name');
        return {
          name: nm ? nm.textContent.trim() : '',
          url: card.getAttribute('data-live'),
          repo: card.getAttribute('data-repo'),
          live: { state: 'run' }
        };
      });
      liveState = { at: null, rows: rows };
      renderLive();

      var tasks = liveCards.map(function (card, i) {
        return liveRequest(rows[i].url).then(function (res) {
          rows[i].live = res;
          scheduleLive();
        });
      });

      Promise.all(tasks).then(function () {
        liveState.at = new Date().toISOString();
        liveBtn.disabled = false;
        liveBtn.classList.remove('is-busy');
        liveBtn.classList.add('is-done');
        scheduleLive();
        saveLive();
      });
    });

    loadLive();
  }


  /* ── 스크롤 등장 ─────────────────────── */
  var targets = document.querySelectorAll(
    '.sec-head, .case, .today-card, .offer, .steps li, .timeline li, .talks li, .repo, .doc-card, .gallery figure, .sg-card, .composer, .builder, .film-grid'
  );
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ── 시작 ────────────────────────────── */
  setLang(lang, { history: false });
  syncOpts();
  renderBuilder();
  renderDraft();
  renderMute();
})();
