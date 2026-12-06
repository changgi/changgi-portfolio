/* 송창기 포트폴리오 — 「📦 원클릭 패키지(.zip)」
   요약서(.doc) · 28개 서비스 카탈로그(CSV) · 연락처(vCard) · A4 1쪽 이력서(PDF) · 안내문을
   브라우저 안에서만 무압축(store) ZIP으로 묶습니다. UTF-8 파일명 플래그 0x0800 · 외부 전송 0B.
   2026.12.06 */
(function () {
  'use strict';

  var STAMP = '20261206';
  var SITE = 'https://changgi.archives.ai.kr/';
  var MAIL = 'warpies@gmail.com';
  var PDF_SRC = 'assets/송창기_포트폴리오_20261204.pdf';

  function isEn() {
    return document.documentElement.getAttribute('data-lang') === 'en';
  }

  function u8(str) {
    return new TextEncoder().encode(str);
  }

  /* ── CRC32 ─────────────────────────────── */
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256), c, n, k;
    for (n = 0; n < 256; n++) {
      c = n;
      for (k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    var c = 0xFFFFFFFF, i;
    for (i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  /* ── ZIP (무압축 · store · UTF-8 파일명) ── */
  function dosTime(d) {
    return {
      time: ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | ((d.getSeconds() / 2) & 31),
      date: (((d.getFullYear() - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31)
    };
  }

  function zipStore(files) {
    var parts = [], central = [], offset = 0;
    var dt = dosTime(new Date());
    files.forEach(function (f) {
      var name = u8(f.name);
      var data = f.data;
      var crc = crc32(data);
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true);
      lh.setUint16(4, 20, true);
      lh.setUint16(6, 0x0800, true);
      lh.setUint16(8, 0, true);
      lh.setUint16(10, dt.time, true);
      lh.setUint16(12, dt.date, true);
      lh.setUint32(14, crc, true);
      lh.setUint32(18, data.length, true);
      lh.setUint32(22, data.length, true);
      lh.setUint16(26, name.length, true);
      lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, data);

      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true);
      ch.setUint16(4, 20, true);
      ch.setUint16(6, 20, true);
      ch.setUint16(8, 0x0800, true);
      ch.setUint16(10, 0, true);
      ch.setUint16(12, dt.time, true);
      ch.setUint16(14, dt.date, true);
      ch.setUint32(16, crc, true);
      ch.setUint32(20, data.length, true);
      ch.setUint32(24, data.length, true);
      ch.setUint16(28, name.length, true);
      ch.setUint16(30, 0, true);
      ch.setUint16(32, 0, true);
      ch.setUint16(34, 0, true);
      ch.setUint16(36, 0, true);
      ch.setUint32(38, 0, true);
      ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), name);

      offset += 30 + name.length + data.length;
    });

    var cdSize = central.reduce(function (n, a) { return n + a.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(4, 0, true);
    end.setUint16(6, 0, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true);
    end.setUint32(16, offset, true);
    end.setUint16(20, 0, true);

    return new Blob(parts.concat(central, [new Uint8Array(end.buffer)]), { type: 'application/zip' });
  }

  /* ── 00 · 안내문 ───────────────────────── */
  function guideText(lang, hasPdf) {
    var en = lang === 'en';
    var t = new Date();
    var d = t.getFullYear() + '-' + (t.getMonth() + 1 < 10 ? '0' : '') + (t.getMonth() + 1) + '-' +
      (t.getDate() < 10 ? '0' : '') + t.getDate();
    if (en) {
      return [
        'SONG CHANGGI — PORTFOLIO PACKAGE (' + d + ')',
        '',
        'WHAT IS IN THIS FOLDER',
        '  01  SongChanggi_Portfolio_Summary_' + STAMP + '.doc',
        '      Twelve core live services plus sixteen published web-session projects (28 public),',
        '      four books, the competition, lectures and talks, and every addition of 5–6 December —',
        '      including the night of 6 December: eight FIU portal pages, six Korean/English packages',
        '      and one-page approval briefs in five records services.',
        '      Word-compatible HTML with a UTF-8 BOM.',
        '  02  28-services-catalog.csv',
        '      All 28 public services in one table: group, service, what it is, key figures,',
        '      address and repository. UTF-8 BOM, CRLF, ready for Excel.',
        '  03  contact.vcf',
        '      A vCard 3.0 with name, organisation, email and address for your address book.',
        hasPdf ? '  04  SongChanggi_A4_one-page_resume.pdf' : '  04  A4-resume-note.txt',
        hasPdf
          ? '      The one-page A4 résumé, the same file linked from the site banner.'
          : '      A note with the address of the one-page A4 résumé (the PDF could not be read in this browser).',
        '  00  this guide',
        '',
        'HOW IT WAS MADE',
        '  Every file is generated inside the visitor’s browser. Nothing is sent to a server,',
        '  and no analytics or third-party request is made while the package is built.',
        '  The ZIP is stored uncompressed with UTF-8 filename flags, so Korean names open intact.',
        '',
        'READING THE FIGURES',
        '  Figures are those written in each repository’s tests and on its public screen, checked',
        '  on 6 December 2026. "Live" means the address answered at that time; availability can change.',
        '',
        'CONTACT',
        '  Song Chang-gi · @songchanggi9',
        '  National Archives of Korea, Records Management Education Center — AI, Senior Researcher',
        '  ' + MAIL + ' · ' + SITE,
        ''
      ].join('\r\n');
    }
    return [
      '송창기 — 포트폴리오 패키지 (' + d + ' KST)',
      '',
      '이 폴더에 든 것',
      '  01  송창기_포트폴리오_성과요약서_' + STAMP + '.doc',
      '      핵심 12대 라이브 서비스 + 웹세션 16선(공개 28개), 신간 4종, 공모전·강의·발제,',
      '      12.05~12.06 새벽·오전·오후·저녁·밤에 더한 기능을 담은 A4 공문서형 요약서(UTF-8 BOM).',
      '  02  28개-서비스-카탈로그.csv',
      '      28개 공개 서비스를 구분·서비스·내용·핵심 수치·주소·저장소로 정리한 표.',
      '      UTF-8 BOM·CRLF, 엑셀에서 바로 열립니다.',
      '  03  문의-연락처.vcf',
      '      이름·소속·메일·주소를 담은 vCard 3.0 — 주소록에 한 번에 저장됩니다.',
      hasPdf ? '  04  송창기_A4_1쪽_이력서.pdf' : '  04  A4-이력서-안내.txt',
      hasPdf
        ? '      사이트 첫 화면의 버튼과 같은 A4 1쪽 이력서입니다.'
        : '      A4 1쪽 이력서의 주소를 적은 안내문입니다(이 브라우저에서 PDF를 읽지 못했습니다).',
      '  00  이 안내문',
      '',
      '만든 방식',
      '  모든 파일은 방문자 브라우저 안에서 만들어집니다. 서버로 보내는 값이 없고,',
      '  패키지를 만드는 동안 외부 요청·분석 도구 호출도 하지 않습니다.',
      '  ZIP은 무압축(store)에 UTF-8 파일명 플래그를 써서 한글 파일명이 깨지지 않습니다.',
      '',
      '수치를 읽는 법',
      '  수치는 각 저장소의 시험과 공개 화면에 적힌 값이며 2026-12-06에 확인했습니다.',
      '  ‘라이브’는 확인 시점에 주소가 응답했음을 뜻하고, 이후 가용성은 달라질 수 있습니다.',
      '',
      '연락',
      '  송창기 · @songchanggi9',
      '  국가기록원 기록관리교육센터 · 인공지능 담당 · 공업연구사',
      '  ' + MAIL + ' · ' + SITE,
      ''
    ].join('\r\n');
  }

  /* ── 02 · 28개 서비스 카탈로그 CSV ─────── */
  function csvCell(v) {
    var s = String(v == null ? '' : v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function catalogCsv(lang) {
    var en = lang === 'en';
    var d = (window.__pfSummary && window.__pfSummary.data) || {};
    var rows = [];
    rows.push(en
      ? ['No', 'Group', 'Service', 'What it is', 'Key figures', 'Address', 'Repository']
      : ['번호', '구분', '서비스', '내용', '핵심 수치', '주소', '저장소']);
    var n = 0;
    (d.services || []).forEach(function (s) {
      n++;
      rows.push([n, en ? 'Core' : '핵심', s.n, en ? s.en : s.ko, en ? s.ef : s.kf, s.u, 'https://github.com/changgi/' + s.n]);
    });
    (d.websessions || []).forEach(function (s) {
      n++;
      rows.push([n, en ? 'Web session' : '웹세션', s.n, en ? s.en : s.ko, en ? s.ef : s.kf, s.u, s.r || ('https://github.com/changgi/' + s.n)]);
    });
    return rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n';
  }

  /* ── 03 · 연락처 vCard ────────────────── */
  function vcard(lang) {
    var en = lang === 'en';
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:' + (en ? 'Song;Chang-gi;;;' : '송창기;;;;'),
      'FN:' + (en ? 'Song Chang-gi' : '송창기 (Song Chang-gi)'),
      'NICKNAME:songchanggi9',
      'ORG:' + (en ? 'National Archives of Korea, Records Management Education Center' : '국가기록원 기록관리교육센터'),
      'TITLE:' + (en ? 'Senior Researcher — AI' : '공업연구사 · 인공지능 담당'),
      'EMAIL;TYPE=INTERNET:' + MAIL,
      'URL:' + SITE,
      'URL;TYPE=GitHub:https://github.com/changgi',
      'NOTE:' + (en
        ? 'Portfolio and results: records management, AI harnesses and MCP servers. Phone on request.'
        : '포트폴리오·성과 — 기록관리·AI 업무 하네스·MCP 서버. 전화번호는 요청 시 안내합니다.'),
      'REV:2026-12-06T20:00:00+09:00',
      'END:VCARD',
      ''
    ].join('\r\n');
  }

  /* ── 조립 ──────────────────────────────── */
  function listFiles(lang, hasPdf) {
    var en = lang === 'en';
    if (en) {
      return [
        '00-README.txt',
        '01-SongChanggi-Portfolio-Summary_' + STAMP + '.doc',
        '02-28-services-catalog.csv',
        '03-contact.vcf',
        hasPdf ? '04-SongChanggi-A4-one-page-resume.pdf' : '04-A4-resume-note.txt'
      ];
    }
    return [
      '00-안내문.txt',
      '01-송창기-포트폴리오-성과요약서_' + STAMP + '.doc',
      '02-28개-서비스-카탈로그.csv',
      '03-문의-연락처.vcf',
      hasPdf ? '04-송창기-A4-1쪽-이력서.pdf' : '04-A4-이력서-안내.txt'
    ];
  }

  function buildPackage(lang) {
    var en = lang === 'en';
    if (!window.__pfSummary || !window.__pfSummary.build) {
      return Promise.reject(new Error('summary module missing'));
    }
    var docHtml = '\ufeff' + window.__pfSummary.build(lang);

    return fetch(PDF_SRC, { credentials: 'same-origin' })
      .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
      .catch(function () { return null; })
      .then(function (buf) {
        var hasPdf = !!(buf && buf.byteLength > 1024);
        var names = listFiles(lang, hasPdf);
        var files = [
          { name: names[0], data: u8(guideText(lang, hasPdf)) },
          { name: names[1], data: u8(docHtml) },
          { name: names[2], data: u8('\ufeff' + catalogCsv(lang)) },
          { name: names[3], data: u8(vcard(lang)) }
        ];
        if (hasPdf) {
          files.push({ name: names[4], data: new Uint8Array(buf) });
        } else {
          files.push({
            name: names[4],
            data: u8((en
              ? 'The one-page A4 résumé is at ' + SITE + 'assets/' + encodeURIComponent('송창기_포트폴리오_20261204.pdf') + '\r\n'
              : 'A4 1쪽 이력서: ' + SITE + 'assets/' + encodeURIComponent('송창기_포트폴리오_20261204.pdf') + '\r\n'))
          });
        }
        var blob = zipStore(files);
        return {
          blob: blob,
          name: (en ? 'SongChanggi_Portfolio_Package_' : '송창기_포트폴리오_원클릭패키지_') + STAMP + '.zip',
          count: files.length,
          bytes: blob.size,
          hasPdf: hasPdf,
          files: files.map(function (f) { return { name: f.name, bytes: f.data.length }; })
        };
      });
  }

  function save(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
  }

  function humanSize(n) {
    if (n >= 1048576) return (n / 1048576).toFixed(1) + 'MB';
    return Math.max(1, Math.round(n / 1024)) + 'KB';
  }

  function bind() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-portfolio-package]'));
    if (!btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.disabled) return;
        var attr = btn.getAttribute('data-portfolio-package');
        var lang = attr === 'en' ? 'en' : (attr === 'ko' ? 'ko' : (isEn() ? 'en' : 'ko'));
        var el = document.getElementById(btn.getAttribute('data-status-target') || '');
        btn.disabled = true;
        if (el) {
          el.hidden = false;
          el.textContent = lang === 'en' ? 'Building the package in this browser…' : '이 브라우저에서 패키지를 만드는 중…';
        }
        buildPackage(lang).then(function (res) {
          save(res.blob, res.name);
          if (el) {
            el.textContent = lang === 'en'
              ? 'Package ready — ' + res.count + ' files · ' + humanSize(res.bytes) + ' · nothing sent out'
              : '패키지 ' + res.count + '파일 · ' + humanSize(res.bytes) + ' 생성 완료 · 외부 전송 0건';
          }
        }).catch(function () {
          if (el) {
            el.textContent = lang === 'en'
              ? 'The package could not be built. Try the summary first, then reload.'
              : '패키지를 만들지 못했습니다. 요약서를 먼저 받아 보신 뒤 새로고침해 주세요.';
          }
        }).then(function () {
          btn.disabled = false;
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }

  /* 검증용(읽기 전용) */
  window.__pfPackage = { build: buildPackage, guide: guideText, csv: catalogCsv, vcard: vcard, list: listFiles };
})();
