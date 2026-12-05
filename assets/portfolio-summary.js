/* 송창기 포트폴리오 — 「📄 포트폴리오·성과 요약서(.doc)」
   A4 공문서형 .doc(Word 호환 HTML · WordprocessingML 설정)을 브라우저 안에서만 만듭니다.
   UTF-8 BOM · 외부 전송 0건 · 한국어/영어 화면 언어에 맞춰 생성. 2026.12.05 */
(function () {
  'use strict';

  var STAMP = '20261205';
  var DOC_NO = 'PORT-2026-1205-01';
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
      kf: 'R1~R13 · 회귀 417/417 · 외부 전송 0 B',
      ef: 'R1–R13 · 417/417 tests · 0 B sent out',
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
      kf: '43채널 · 20도구 · 3종 각주',
      ef: '43 channels · 20 tools · 3 citation styles',
      u: 'https://korea-archive-mcp.vercel.app/channels'
    },
    {
      n: 'UC137 — public-ax',
      ko: '공공AX 언컨퍼런스 발제 허브',
      en: 'Public AX Unconference talk hub',
      kf: '기록관리 MCP 3종 · 44도구 · 12.18 발제',
      ef: '3 records MCPs · 44 tools · talk on 18 Dec',
      u: 'https://changgi.archives.ai.kr/public-ax.html'
    },
    {
      n: 'global-archive-research-monitor',
      ko: 'Europeana 47개국 연구 동향 모니터',
      en: 'Europeana research monitor, 47 countries',
      kf: '6,336만 건 · 71회 API · 4축 분포·비교 보고서',
      ef: '63.4M records · 71 API calls · 4-axis bars',
      u: 'https://changgi.github.io/global-archive-research-monitor/'
    },
    {
      n: 'open-go-kr-archive',
      ko: 'open.go.kr 원문정보 수집·판정',
      en: 'open.go.kr collection and disclosure review',
      kf: '112만 건 · 판정 5프리셋 · 분포 바·청구서(.doc)',
      ef: '1.12M documents · 5 presets · request form (.doc)',
      u: 'https://changgi.github.io/open-go-kr-archive/'
    },
    {
      n: 'project-eun',
      ko: '은평구시설관리공단 20년 기관변천사',
      en: 'Eunpyeong facilities corporation — 20 years',
      kf: '연혁 24건 · 5단계 · KO/EN·CSV',
      ef: '24 milestones · 5 phases · KO/EN, CSV',
      u: 'https://project-eun.vercel.app'
    },
    {
      n: 'nara-ai-project',
      ko: '국가기록물 AI 11단계 파이프라인',
      en: 'National records AI — eleven-stage pipeline',
      kf: '11단계 · MCP 47도구 · HITL 4게이트',
      ef: '11 stages · 47 MCP tools · 4 HITL gates',
      u: 'https://changgi.github.io/nara-ai-project/'
    },
    {
      n: 'archives-restore-kr',
      ko: '기록유산 복원 아카이브 — 전후 비교·예산',
      en: 'Archives restoration — before/after and budget',
      kf: '45사례 · 13개 언어 · 공정 5종·예산 내역서(.doc)',
      ef: '45 cases · 13 languages · 5 treatments, budget (.doc)',
      u: 'https://changgi.github.io/archives-restore-kr/'
    },
    {
      n: 'korea-archive-marketplace',
      ko: '기록관리 AI 마켓플레이스',
      en: 'Records AI marketplace',
      kf: '플러그인 1 · 원격 MCP 3 · 스킬 11 · 도입 검토서(.doc)',
      ef: '1 plugin · 3 remote MCPs · 11 skills · review (.doc)',
      u: 'https://changgi.github.io/korea-archive-marketplace/'
    },
    {
      n: 'insta-carousel-skill',
      ko: '발굴조사 → 인스타 카드뉴스 스킬',
      en: 'From research to Instagram card news',
      kf: '1080px 정사각 카드 · 6–10장 · MIT',
      ef: '1080 px square cards · 6–10 cards · MIT',
      u: 'https://changgi.github.io/insta-carousel-skill/'
    }
  ];

  var BOOKS = [
    {
      ko: '『고문서 한 장으로 읽는 조선의 일상』',
      en: '"Reading Joseon Daily Life Through a Single Old Document"',
      ko2: '한국어판',
      en2: 'Korean edition',
      ko3: 'A4 65쪽 · EPUB 30절 · 5부 20장 · 문서 카드 46건',
      en3: 'A4 65 pp. · EPUB 30 sections · 5 parts, 20 chapters · 46 document cards'
    },
    {
      ko: '『공무원을 위한 망분리·0바이트 AI 업무 하네스』',
      en: '"An Air-Gapped, Zero-Byte AI Work Harness for Public Officials"',
      ko2: '한국어판',
      en2: 'Korean edition',
      ko3: 'A4 47쪽 · EPUB 25절 · 4부 16장 · 회귀 417/417',
      en3: 'A4 47 pp. · EPUB 25 sections · 4 parts, 16 chapters · 417/417 tests'
    },
    {
      ko: 'Reading Joseon Daily Life Through a Single Old Document',
      en: 'Reading Joseon Daily Life Through a Single Old Document',
      ko2: '영문판',
      en2: 'English edition',
      ko3: 'A4 84쪽 · EPUB 30절 · 26,430 words',
      en3: 'A4 84 pp. · EPUB 30 sections · 26,430 words'
    },
    {
      ko: 'An Air-Gapped, Zero-Byte AI Work Harness for Public Officials',
      en: 'An Air-Gapped, Zero-Byte AI Work Harness for Public Officials',
      ko2: '영문판',
      en2: 'English edition',
      ko3: 'A4 54쪽 · EPUB 25절 · 14,268 words',
      en3: 'A4 54 pp. · EPUB 25 sections · 14,268 words'
    }
  ];

  var TALKS = [
    {
      d: '2026-12-18',
      ko: '공공AX 언컨퍼런스 2026 · UC137',
      en: 'Public AX Unconference 2026 · UC137',
      ko2: '발제 「고문서부터 기록물관리기준표까지 — 공무원이 만든 기록관리 MCP 3종 실전 운영기」와 고민 상담',
      en2: 'Talk, “From old documents to retention schedules — three records MCPs built by a civil servant”, plus a clinic',
      ko3: 'MCP 3종 · 44도구',
      en3: '3 MCPs · 44 tools'
    },
    {
      d: '2026-12-21',
      ko: '금융정보분석원(KoFIU) 전 직원 특강',
      en: 'Korea Financial Intelligence Unit — all-staff lecture',
      ko2: '「생성형 인공지능(AI) 활용 역량 강화」 · 120분 · 상시학습 2시간',
      en2: '“Building capability with generative AI” · 120 min · 2 in-service hours',
      ko3: '회귀 417/417 · 외부 전송 0 B',
      en3: '417/417 tests · 0 B sent out'
    },
    {
      d: '2026-12-11',
      ko: '2026 비 마이 에이전트 MCP 공모전',
      en: '2026 Be My Agent MCP competition',
      ko2: '과학기술정보통신부·NIA 주최, 카카오 주관 · 팀 창기창기 · archive-tools 출품 · 12-11 15:00 마감, 필수 3/3 제출 완료',
      en2: 'Ministry of Science and ICT / NIA, hosted by Kakao · Team Changgi-Changgi · archive-tools entry · deadline 11 Dec 15:00, 3/3 required items submitted',
      ko3: '접수 0381 · 2,268회 실호출·실패 0',
      en3: 'Entry 0381 · 2,268 live calls, no failures'
    },
    {
      d: '2026-12',
      ko: '바이브 코딩 페스타 2026',
      en: 'Vibe Coding Festa 2026',
      ko2: '2작품 접수 — 「고문서 한 장」·「하루의 기록」 라인',
      en2: 'Two works submitted — the “One Old Document” and “A Day’s Record” lines',
      ko3: '2작품 · 접수 완료',
      en3: '2 works · submitted'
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
    g.push('<p class="doc-sub">' + esc(L('국가기록원 기록관리교육센터 · 공업연구사 | 12대 라이브 서비스 · 신간 4종 · 공모전·특강·발제',
      'National Archives of Korea · Records Management Education Center · Senior Researcher | 12 live services · 4 books · competition, lectures and talks')) + '</p>');
    g.push('</div>');

    g.push('<table class="t info">');
    g.push('<tr><th>' + esc(L('문서번호', 'Document no.')) + '</th><td class="c">' + DOC_NO + '</td><th>' + esc(L('작성일시', 'Issued')) + '</th><td class="c">' + t.date + ' ' + t.time + ' (KST)</td></tr>');
    g.push('<tr><th>' + esc(L('기준일', 'As of')) + '</th><td class="c">2026-12-05</td><th>' + esc(L('확인 방법', 'Checked by')) + '</th><td class="c">' + esc(L('라이브 화면 · 저장소 커밋', 'live pages and repository commits')) + '</td></tr>');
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

    /* 2. 핵심 지표 */
    g.push('<h2 class="sec">2. ' + esc(L('핵심 지표', 'Key figures')) + '</h2>');
    var kpi = en ? [
      ['12', 'live services'], ['2,268', 'live agent calls, 0 failures'], ['417/417', 'regression tests'],
      ['0 B', 'data sent out'], ['4', 'books (KO 2 · EN 2)'], ['0381', 'competition entry, 3/3 required']
    ] : [
      ['12', '라이브 서비스'], ['2,268', '라이브 에이전트 호출 · 실패 0'], ['417/417', '회귀 시험'],
      ['0 B', '외부 전송'], ['4', '신간 (한 2 · 영 2)'], ['0381', '공모전 접수 · 필수 3/3']
    ];
    g.push('<table class="t kpi"><tr>' + kpi.slice(0, 3).map(function (k) {
      return '<td><b>' + esc(k[0]) + '</b><span>' + esc(k[1]) + '</span></td>';
    }).join('') + '</tr><tr>' + kpi.slice(3).map(function (k) {
      return '<td><b>' + esc(k[0]) + '</b><span>' + esc(k[1]) + '</span></td>';
    }).join('') + '</tr></table>');
    g.push('<p class="body">' + esc(L('2,268회는 2026-12-05 08:24–12:38 KST에 archive-tools 라이브 에이전트를 네 차례로 나눠 호출한 누적이며 실패는 0건입니다. 417/417은 kofiu-harness의 회귀 시험이고, 외부 전송 0 B는 망분리·개인정보 0바이트 설계의 실측입니다.',
      'The 2,268 calls are the four rounds made to the archive-tools live agent between 08:24 and 12:38 KST on 5 December 2026, with no failures. 417/417 are the kofiu-harness regression tests, and 0 B is the measured outbound traffic of the air-gapped, zero-byte design.')) + '</p>');

    /* 3. 12대 라이브 서비스 */
    g.push('<h2 class="sec">3. ' + esc(L('12대 라이브 서비스', 'Twelve live services')) + '</h2>');
    g.push('<p class="body">' + esc(L('아래 주소는 2026-12-05에 모두 HTTP 200으로 응답한 공개 화면입니다. 서비스별 수치는 각 저장소의 시험과 공개 화면에 적힌 값입니다.',
      'Every address below answered HTTP 200 on 5 December 2026. Each figure is the one written in that repository’s tests and public screen.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:22%"><col style="width:30%"><col style="width:25%"><col style="width:19%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('서비스', 'Service')) + '</th><th>' + esc(L('내용', 'What it is')) + '</th><th>' + esc(L('핵심 수치', 'Key figures')) + '</th><th>' + esc(L('주소', 'Address')) + '</th></tr>');
    SERVICES.forEach(function (s, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td class="svc">' + esc(s.n) + '</td><td>' + esc(en ? s.en : s.ko) + '</td><td>' + esc(en ? s.ef : s.kf) + '</td><td class="url"><a href="' + esc(s.u) + '">' + esc(s.u.replace(/^https:\/\//, '')) + '</a></td></tr>');
    });
    g.push('</table>');

    /* 4. 저서 4종 */
    g.push('<h2 class="sec">4. ' + esc(L('저서·출판 원고 4종', 'Books and manuscripts — four editions')) + '</h2>');
    g.push('<p class="body">' + esc(L('2026-12-05에 한국어 2종을 완고하고 같은 날 영문으로 완역해 아마존 KDP·애플 북스 등록 규격(표지 1600×2560)으로 묶었습니다. 영문판 ISBN은 자리표시자(979-00-0000-000-0)이며 아직 어느 스토어에도 등록하지 않았습니다.',
      'Two Korean books were finished on 5 December 2026 and translated in full the same day into editions prepared for Amazon KDP and Apple Books (cover 1600×2560). The English ISBN is a placeholder (979-00-0000-000-0); neither book is registered in a store yet.')) + '</p>');
    g.push('<table class="t"><colgroup><col style="width:4%"><col style="width:46%"><col style="width:14%"><col style="width:36%"></colgroup>');
    g.push('<tr><th class="c">#</th><th>' + esc(L('제목', 'Title')) + '</th><th>' + esc(L('판', 'Edition')) + '</th><th>' + esc(L('규격', 'Specification')) + '</th></tr>');
    BOOKS.forEach(function (b, i) {
      g.push('<tr><td class="c">' + (i + 1) + '</td><td><b>' + esc(en ? b.en : b.ko) + '</b></td><td class="c">' + esc(en ? b.en2 : b.ko2) + '</td><td>' + esc(en ? b.en3 : b.ko3) + '</td></tr>');
    });
    g.push('</table>');

    /* 5. 공모전·특강·발제 */
    g.push('<h2 class="sec">5. ' + esc(L('공모전 · 특강 · 발제', 'Competition, lectures and talks')) + '</h2>');
    g.push('<table class="t"><colgroup><col style="width:12%"><col style="width:22%"><col style="width:43%"><col style="width:23%"></colgroup>');
    g.push('<tr><th>' + esc(L('일정', 'Date')) + '</th><th>' + esc(L('사업', 'Event')) + '</th><th>' + esc(L('내용', 'Details')) + '</th><th>' + esc(L('핵심 지표', 'Key figures')) + '</th></tr>');
    TALKS.forEach(function (k) {
      g.push('<tr><td class="c">' + esc(k.d) + '</td><td><b>' + esc(en ? k.en : k.ko) + '</b></td><td>' + esc(en ? k.en2 : k.ko2) + '</td><td>' + esc(en ? k.en3 : k.ko3) + '</td></tr>');
    });
    g.push('</table>');

    /* 6. 확인 기준과 한계 */
    g.push('<h2 class="sec">6. ' + esc(L('확인 기준과 한계', 'Basis and limitations')) + '</h2>');
    g.push('<ul class="lim">');
    if (en) {
      g.push('<li>All figures were checked on 5 December 2026 against each service’s live screen and public repository; no figure was copied from a plan.</li>');
      g.push('<li>“Live” means the public address answered and the described screen was present at that time. Availability can change without notice.</li>');
      g.push('<li>The 2,268 calls and 555,745 KRW spent are the builder’s measured balance and call logs; the remaining 44,255 KRW is held for review calls until 11 December 15:00 KST.</li>');
      g.push('<li>This summary is generated in the browser from the data above. It sends nothing to a server, and the .doc is Word-compatible HTML with a UTF-8 BOM, the same form used by the other documents on the site.</li>');
      g.push('<li>The competition result has not been announced; the English editions carry a placeholder ISBN and are not yet on sale.</li>');
    } else {
      g.push('<li>모든 수치는 2026-12-05에 각 서비스의 라이브 화면과 공개 저장소에서 확인한 값이며, 기획서의 예정치를 옮기지 않았습니다.</li>');
      g.push('<li>‘라이브’는 확인 시점에 공개 주소가 응답하고 설명한 화면이 실제로 있었음을 뜻합니다. 이후 가용성은 달라질 수 있습니다.</li>');
      g.push('<li>2,268회와 집행 555,745원은 빌더의 실잔액·호출 기록 기준이고, 남은 44,255원은 12-11 15:00까지 심사용 호출로 남겨 두었습니다.</li>');
      g.push('<li>이 요약서는 위 데이터로 브라우저 안에서만 생성하며 서버로 보내는 값이 없습니다. .doc은 UTF-8 BOM을 붙인 Word 호환 HTML로, 사이트의 다른 문서와 같은 방식입니다.</li>');
      g.push('<li>공모전 결과는 아직 발표되지 않았고, 영문판은 ISBN 자리표시자 상태로 아직 판매하지 않습니다.</li>');
    }
    g.push('</ul>');

    g.push('<p class="sig"><b>송창기</b><br>2026-12-05<br><span class="stamp">' + esc(L('위와 같이 포트폴리오·성과를 정리합니다. · 국가기록원 기록관리교육센터', 'The portfolio and results above are submitted as summarised. · National Archives of Korea, Records Management Education Center')) + '</span></p>');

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
  window.__pfSummary = { build: build, fileName: fileName, data: { services: SERVICES, books: BOOKS, talks: TALKS } };
})();
