/*! report.js — 활동 보고 타임라인(report.html) 동작 (2026-12-24)
 *
 * · 날짜 넘기기 — 좌우 화살표·하단 날짜 레일·키보드 ← →·옆으로 쓸기
 * · 주소 해시(#d-2026-12-23)로 날짜를 공유·복원
 * · 다크/라이트 · KO/EN — 메인과 같은 저장 키(song-theme · song-lang)
 * · 외부 요청 0 · 의존성 0
 */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var days = Array.prototype.slice.call(doc.querySelectorAll('.rp-day'));
  if (!days.length) return;

  var railLinks = Array.prototype.slice.call(doc.querySelectorAll('.rp-rail-day'));
  var railList = doc.getElementById('railList');
  var stage = doc.getElementById('rpDays');
  var current = 0;

  /* ── 날짜 이동 ─────────────────────────────── */
  function indexFromHash() {
    var h = location.hash || '';
    var m = h.match(/d-(\d{4}-\d{2}-\d{2})/);
    if (m) {
      for (var i = 0; i < days.length; i++) {
        if (days[i].getAttribute('data-date') === m[1]) return i;
      }
    }
    return -1;
  }

  function paint() {
    days.forEach(function (d, i) {
      if (i === current) d.removeAttribute('hidden');
      else d.setAttribute('hidden', '');
    });
    railLinks.forEach(function (a, i) {
      if (i === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    var active = railLinks[current];
    if (active && railList) {
      var left = active.offsetLeft - railList.clientWidth / 2 + active.offsetWidth / 2;
      if (typeof railList.scrollTo === 'function') {
        try { railList.scrollTo({ left: Math.max(0, left), behavior: 'smooth' }); }
        catch (e) { railList.scrollLeft = Math.max(0, left); }
      } else {
        railList.scrollLeft = Math.max(0, left);
      }
    }
  }

  function setDay(idx, opts) {
    var n = days.length;
    current = ((idx % n) + n) % n;
    paint();
    if (!opts || opts.hash !== false) {
      var hash = '#d-' + days[current].getAttribute('data-date');
      if (location.hash !== hash) {
        try { history.pushState(null, '', location.pathname + location.search + hash); }
        catch (e) { location.hash = hash; }
      }
    }
  }

  function step(delta) { setDay(current + delta); }

  var prev = doc.getElementById('rpPrev');
  var next = doc.getElementById('rpNext');
  var rPrev = doc.getElementById('railPrev');
  var rNext = doc.getElementById('railNext');
  if (prev) prev.addEventListener('click', function () { step(-1); });
  if (next) next.addEventListener('click', function () { step(1); });
  if (rPrev) rPrev.addEventListener('click', function () { step(-1); });
  if (rNext) rNext.addEventListener('click', function () { step(1); });

  railLinks.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      setDay(i);
    });
  });

  doc.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target;
    var tag = t && t.tagName ? t.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });

  /* 옆으로 쓸기 — 왼쪽으로 밀면 다음(더 오래된) 날짜 */
  if (stage) {
    var sx = 0, sy = 0, tracking = false;
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { tracking = false; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (!tracking) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  window.addEventListener('hashchange', function () {
    var i = indexFromHash();
    if (i >= 0 && i !== current) { current = i; paint(); }
  });
  window.addEventListener('popstate', function () {
    var i = indexFromHash();
    if (i >= 0 && i !== current) { current = i; paint(); }
  });

  var start = indexFromHash();
  current = start >= 0 ? start : 0;
  paint();

  /* ── 밝은/어두운 화면 ──────────────────────── */
  var theme = doc.getElementById('themeToggle');
  try {
    var savedTheme = localStorage.getItem('song-theme');
    if (savedTheme) root.setAttribute('data-theme', savedTheme);
  } catch (e) { /* localStorage 사용 불가(프라이빗 모드) — 저장된 테마 없이 기본값 유지 */ }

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
      var nxt = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', nxt);
      try { localStorage.setItem('song-theme', nxt); } catch (e) { /* 저장 불가(프라이빗 모드)는 무시 — 테마는 이 화면에만 적용 */ }
      syncTheme();
    });
  }

  /* ── 한/영 ─────────────────────────────────── */
  var langButtons = Array.prototype.slice.call(doc.querySelectorAll('[data-lang-set]'));
  var TITLE = { ko: '활동 보고 타임라인 — 날짜별 성과·업무보고 PDF · 송창기', en: 'Activity report timeline — dated results and report PDFs · Song Chang-gi' };

  function syncAria(lang) {
    Array.prototype.forEach.call(doc.querySelectorAll('[data-aria-ko]'), function (el) {
      var v = el.getAttribute(lang === 'en' ? 'data-aria-en' : 'data-aria-ko');
      if (v) el.setAttribute('aria-label', v);
    });
  }

  function setLang(next, opts) {
    next = next === 'en' ? 'en' : 'ko';
    root.setAttribute('data-lang', next);
    root.setAttribute('lang', next);
    langButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-set') === next));
    });
    try { localStorage.setItem('song-lang', next); } catch (e) { /* 저장 불가(프라이빗 모드)는 무시 — 언어는 이 화면에만 적용 */ }
    doc.title = TITLE[next];
    syncAria(next);
    if (!opts || opts.history !== false) {
      if (window.history && history.replaceState) {
        try { history.replaceState(history.state, '', location.pathname + '?lang=' + next + location.hash); } catch (e) { /* replaceState 불가 환경 — 주소는 그대로 두고 언어만 전환 */ }
      }
    }
  }

  langButtons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-set')); });
  });

  syncTheme();
  setLang(root.getAttribute('data-lang'), { history: false });
})();
