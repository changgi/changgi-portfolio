/* 증빙 통합 갤러리 — 분류 필터 · 라이트박스 · 한/영 · 밝은/어두운 화면
 * 메인 페이지(app.js)의 같은 결을 이 페이지에 필요한 만큼만 다시 쓴다.
 * 외부 요청 0 · 라이브러리 0.
 */
(function () {
  'use strict';
  var root = document.documentElement;
  var doc = document;
  var grid = doc.getElementById('galleryGrid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.gal-card'));
  var filters = Array.prototype.slice.call(doc.querySelectorAll('.sg-filter'));
  var none = doc.getElementById('galNone');

  /* ── 분류 필터 ─────────────────────────────── */
  var visible = cards.slice();

  function countFor(key) {
    return key === 'all' ? cards.length : cards.filter(function (c) {
      return c.getAttribute('data-cat') === key;
    }).length;
  }

  filters.forEach(function (b) {
    var key = b.getAttribute('data-filter');
    var slot = b.querySelector('.sg-count');
    if (slot) slot.textContent = String(countFor(key));
    b.addEventListener('click', function () { apply(key); });
  });

  function apply(key) {
    filters.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === key));
    });
    visible = [];
    cards.forEach(function (c) {
      var on = key === 'all' || c.getAttribute('data-cat') === key;
      c.hidden = !on;
      if (on) visible.push(c);
    });
    if (none) none.hidden = visible.length > 0;
  }

  /* ── 라이트박스 ────────────────────────────── */
  var lb = doc.getElementById('galLb');
  var lbImg = doc.getElementById('galLbImg');
  var lbBody = doc.getElementById('galLbBody');
  var lbCount = doc.getElementById('galLbCount');
  var lbStage = doc.getElementById('galLbStage');
  var lbClose = doc.getElementById('galLbClose');
  var lbPrev = doc.getElementById('galLbPrev');
  var lbNext = doc.getElementById('galLbNext');
  var index = 0;
  var opener = null;

  function paint() {
    var card = visible[index];
    if (!card) return;
    var btn = card.querySelector('.gal-shot');
    var thumb = btn.querySelector('img');
    var body = card.querySelector('.sg-body');
    var w = parseInt(btn.getAttribute('data-w'), 10);
    var h = parseInt(btn.getAttribute('data-h'), 10);
    lbImg.setAttribute('src', btn.getAttribute('data-full'));
    lbImg.setAttribute('alt', thumb ? thumb.getAttribute('alt') : '');
    if (w && h) {
      lbImg.setAttribute('width', String(w));
      lbImg.setAttribute('height', String(h));
    } else {
      lbImg.removeAttribute('width');
      lbImg.removeAttribute('height');
    }
    if (body) lbBody.replaceChildren.apply(lbBody, Array.prototype.map.call(body.childNodes, function (n) { return n.cloneNode(true); }));
    lbCount.textContent = (index + 1) + ' / ' + visible.length;
    var solo = visible.length < 2;
    lbPrev.disabled = solo;
    lbNext.disabled = solo;
    lbStage.scrollTop = 0;
    lbStage.scrollLeft = 0;
  }

  function open(card) {
    index = visible.indexOf(card);
    if (index < 0) return;
    opener = card.querySelector('.gal-shot');
    paint();
    lb.removeAttribute('hidden');
    doc.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function close() {
    lb.setAttribute('hidden', '');
    doc.body.style.overflow = '';
    if (opener) opener.focus();
  }

  function step(d) {
    if (visible.length < 2) return;
    index = (index + d + visible.length) % visible.length;
    paint();
  }

  cards.forEach(function (card) {
    var btn = card.querySelector('.gal-shot');
    if (btn) btn.addEventListener('click', function () { open(card); });
  });

  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', function () { step(-1); });
  lbNext.addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  lbBody.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (a && a.getAttribute('href').charAt(0) === '#') close();
  });

  doc.addEventListener('keydown', function (e) {
    if (lb.hasAttribute('hidden')) return;
    if (e.key === 'Escape' || e.key === 'Esc') {
      e.preventDefault(); close();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault(); step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault(); step(-1);
    } else if (e.key === 'Tab') {
      var f = Array.prototype.slice.call(
        lb.querySelectorAll('button:not([disabled]):not([hidden]), a[href]')
      ).filter(function (n) { return n.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ── 밝은/어두운 화면 ──────────────────────── */
  var theme = doc.getElementById('themeToggle');
  try {
    var savedTheme = localStorage.getItem('song-theme');
    if (savedTheme) root.setAttribute('data-theme', savedTheme);
  } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백

  function syncTheme() {
    if (!theme) return;
    var light = root.getAttribute('data-theme') === 'light';
    theme.setAttribute('aria-pressed', String(light));
    theme.setAttribute('aria-label', light ? '어두운 화면으로 전환' : '밝은 화면으로 전환');
    var meta = doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#f4efe5' : '#14110f');
  }
  if (theme) {
    theme.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('song-theme', next); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
      syncTheme();
    });
  }

  /* ── 한/영 ─────────────────────────────────── */
  var langButtons = Array.prototype.slice.call(doc.querySelectorAll('[data-lang-set]'));

  function setLang(next, opts) {
    next = next === 'en' ? 'en' : 'ko';
    root.setAttribute('data-lang', next);
    root.setAttribute('lang', next);
    langButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-set') === next));
    });
    try { localStorage.setItem('song-lang', next); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    if (!opts || opts.history !== false) {
      if (window.history && history.replaceState) {
        try { history.replaceState(null, '', location.pathname + '?lang=' + next + location.hash); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
      }
    }
    if (!lb.hasAttribute('hidden')) paint();
  }

  langButtons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-set')); });
  });

  /* 첫 상태 맞추기 — 저장된 테마·언어를 화면 표시에 반영 */
  syncTheme();
  langButtons.forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-set') === root.getAttribute('data-lang')));
  });
  apply('all');
})();
