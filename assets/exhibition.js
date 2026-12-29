/* books-exhibition.html — 언어 전환 · 독자 질문 보드 (2026.12.07)
   질문은 브라우저 저장소에만 남는다. 서버로 보내지 않는다. */
(function () {
  'use strict';

  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-set]'));

  var META = {
    ko: {
      title: '송창기의 저서 특별전 · 갤러리 아카이브 — 저서 15종 24권 2,446쪽',
      desc: '저서 15종 24권 2,446쪽을 서가와 진열장, 네 개의 PART로 세운 온라인 특별전. 조선 고문서 원문에서 망분리 AI까지 — 책이 시작된 자리와 지금 펼쳐 읽을 수 있는 1장, 문학 단행본 『계절이 남긴 흔적』, 12.18 영문 신간 2종, 12.25 신간 4종, 독자 질문 보드.'
    },
    en: {
      title: 'Song Chang-gi’s book exhibition · gallery archive — 15 titles, 24 volumes, 2,446 pages',
      desc: 'Fifteen titles in twenty-four volumes, 2,446 pages, set out as an online exhibition with a shelf wall, display cases and four PARTS: from Joseon documents to air-gapped AI, one full chapter from every book, the literary standalone What the Season Left Behind, four new titles of 25 December, and a reader question board.'
    }
  };
  var rerender = null;

  function applyLang(lang, opts) {
    var l = lang === 'en' ? 'en' : 'ko';
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang-set') === l ? 'true' : 'false');
    });
    /* 제목·설명도 화면 언어를 따라간다 — 영어 화면의 탭 이름이 국문으로 남지 않게 */
    document.title = META[l].title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', META[l].desc);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', META[l].title);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', META[l].desc);
    var ogl = document.querySelector('meta[property="og:locale"]');
    if (ogl) ogl.setAttribute('content', l === 'en' ? 'en_US' : 'ko_KR');
    if (!opts || opts.store !== false) {
      try { localStorage.setItem('song-lang', l); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
      /* 직접 고른 언어를 URL 에도 남긴다 — 해외에서도 링크·북마크가 같은 언어로 열린다 */
      try {
        var u = new URL(location.href);
        u.searchParams.set('lang', l);
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    }
    /* 이미 남아 있는 질문 카드의 '익명의 독자'·삭제 이름표도 지금 언어로 다시 그린다 */
    if (rerender) rerender();
  }

  applyLang(root.getAttribute('data-lang') === 'en' ? 'en' : 'ko', { store: false });
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang-set')); });
  });

  /* ── 독자 질문 보드 ─────────────────────────────── */
  var KEY = 'song-ex-questions';
  var form = document.getElementById('qForm');
  var list = document.getElementById('qList');
  var empty = document.getElementById('qEmpty');
  var status = document.getElementById('qStatus');
  if (!form || !list) return;

  function lang() { return root.getAttribute('data-lang') === 'en' ? 'en' : 'ko'; }
  function text(ko, en) { return lang() === 'en' ? en : ko; }

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function write(arr) {
    try { localStorage.setItem(KEY, JSON.stringify(arr.slice(-40))); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function render() {
    var items = read();
    list.textContent = '';
    items.forEach(function (q) {
      var li = document.createElement('li');
      li.className = 'q-card';

      var name = document.createElement('b');
      name.textContent = q.name || text('익명의 독자', 'Anonymous reader');

      var time = document.createElement('time');
      time.dateTime = new Date(q.at).toISOString();
      time.textContent = stamp(q.at);

      var p = document.createElement('p');
      p.textContent = q.text;

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'q-del';
      del.setAttribute('aria-label', text('질문 삭제', 'Delete question'));
      del.textContent = '✕';
      del.addEventListener('click', function () {
        write(read().filter(function (o) { return o.at !== q.at; }));
        render();
      });

      li.appendChild(name);
      li.appendChild(time);
      li.appendChild(del);
      li.appendChild(p);
      list.appendChild(li);
    });
    if (empty) empty.hidden = items.length > 0;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var textEl = document.getElementById('qText');
    var nameEl = document.getElementById('qName');
    var body = (textEl && textEl.value ? textEl.value : '').replace(/\s+/g, ' ').trim();
    if (!body) {
      if (status) status.textContent = text('질문을 적어 주세요.', 'Please write a question.');
      if (textEl) textEl.focus();
      return;
    }
    var items = read();
    items.push({
      name: (nameEl && nameEl.value ? nameEl.value : '').replace(/\s+/g, ' ').trim().slice(0, 24),
      text: body.slice(0, 240),
      at: Date.now()
    });
    write(items);
    if (textEl) textEl.value = '';
    render();
    if (status) status.textContent = text('질문을 남겼습니다.', 'Your question has been posted.');
  });

  rerender = render;
  render();
}());
