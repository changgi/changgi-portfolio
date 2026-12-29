/* 기록과 추론 · Records & Reasoning — 화면 동작 (2026.12.12)
   의존성 0. 외부 요청은 글 하단 giscus 댓글 하나뿐이며, 그 구역에 스크롤이 닿을 때만 부른다. */
(function () {
  'use strict';
  var doc = document;

  /* ── 테마: 저장값 → OS 설정 → 종이(밝은) ───────────────── */
  try {
    var saved = localStorage.getItem('rr-theme');
    if (saved === 'dark' || saved === 'light') doc.documentElement.setAttribute('data-theme', saved);
  } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
  var themeBtn = doc.querySelector('[data-theme-toggle]');
  if (themeBtn) {
    var sync = function () {
      var dark = doc.documentElement.getAttribute('data-theme') === 'dark';
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      var ko = doc.documentElement.lang === 'ko';
      themeBtn.setAttribute('aria-label', ko ? (dark ? '밝게 보기' : '어둡게 보기') : (dark ? 'Switch to light' : 'Switch to dark'));
      var moon = themeBtn.querySelector('[data-icon-moon]');
      var sun = themeBtn.querySelector('[data-icon-sun]');
      if (moon && sun) {
        if (dark) { moon.setAttribute('hidden', ''); sun.removeAttribute('hidden'); }
        else { sun.setAttribute('hidden', ''); moon.removeAttribute('hidden'); }
      }
    };
    themeBtn.addEventListener('click', function () {
      var dark = doc.documentElement.getAttribute('data-theme') === 'dark';
      var next = dark ? 'light' : 'dark';
      doc.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('rr-theme', next); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
      sync();
    });
    sync();
  }

  /* ── 읽기 진행 ─────────────────────────────────────────── */
  var bar = doc.querySelector('.progress__bar');
  if (bar) {
    var tick = false;
    var paint = function () {
      var h = doc.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.width = (p * 100).toFixed(2) + '%';
      tick = false;
    };
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; window.requestAnimationFrame(paint); }
    }, { passive: true });
    window.addEventListener('resize', paint, { passive: true });
    paint();
  }

  /* ── 목록: 분류 탭 + 검색 ──────────────────────────────── */
  var list = doc.querySelector('[data-post-list]');
  if (list) {
    var posts = Array.prototype.slice.call(list.querySelectorAll('[data-post]'));
    var chips = Array.prototype.slice.call(doc.querySelectorAll('[data-filter]'));
    var input = doc.querySelector('[data-search]');
    var empty = doc.querySelector('[data-empty]');
    var state = { cat: 'all', q: '' };
    var apply = function () {
      var shown = 0;
      posts.forEach(function (p) {
        var catOk = state.cat === 'all' || p.getAttribute('data-cat') === state.cat;
        var hay = (p.getAttribute('data-search-text') || '').toLowerCase();
        var qOk = !state.q || hay.indexOf(state.q) !== -1;
        var on = catOk && qOk;
        p.hidden = !on;
        if (on) { shown += 1; }
      });
      if (empty) { empty.hidden = shown !== 0; }
      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', c.getAttribute('data-filter') === state.cat ? 'true' : 'false');
      });
    };
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        state.cat = c.getAttribute('data-filter') || 'all';
        apply();
      });
    });
    if (input) {
      var t;
      input.addEventListener('input', function () {
        window.clearTimeout(t);
        t = window.setTimeout(function () {
          state.q = input.value.trim().toLowerCase();
          apply();
        }, 90);
      });
      input.addEventListener('search', function () {
        state.q = input.value.trim().toLowerCase();
        apply();
      });
    }
    apply();
  }

  /* ── 코드 복사 ─────────────────────────────────────────── */
  Array.prototype.slice.call(doc.querySelectorAll('.code')).forEach(function (box) {
    var btn = box.querySelector('.code__copy');
    var code = box.querySelector('code');
    if (!btn || !code) return;
    var ko = doc.documentElement.lang === 'ko';
    var reset;
    btn.addEventListener('click', function () {
      var text = code.innerText;
      var done = function () {
        btn.textContent = ko ? '복사됨' : 'Copied';
        window.clearTimeout(reset);
        reset = window.setTimeout(function () { btn.textContent = ko ? '복사' : 'Copy'; }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { legacy(text, done); });
      } else {
        legacy(text, done);
      }
    });
    function legacy(text, done) {
      var ta = doc.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      doc.body.appendChild(ta);
      ta.select();
      try { doc.execCommand('copy'); done(); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
      doc.body.removeChild(ta);
    }
  });

  /* ── 링크 복사 ─────────────────────────────────────────── */
  Array.prototype.slice.call(doc.querySelectorAll('[data-copy-link]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var ko = doc.documentElement.lang === 'ko';
      var label = btn.querySelector('[data-label]') || btn;
      var old = label.textContent;
      var done = function () {
        label.textContent = ko ? '링크 복사됨' : 'Link copied';
        window.setTimeout(function () { label.textContent = old; }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(location.href).then(done, function () {});
      } else {
        var ta = doc.createElement('textarea');
        ta.value = location.href;
        doc.body.appendChild(ta);
        ta.select();
        try { doc.execCommand('copy'); done(); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
        doc.body.removeChild(ta);
      }
    });
  });

  /* ── 목차 따라가기 ─────────────────────────────────────── */
  var tocLinks = Array.prototype.slice.call(doc.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length) {
    var items = tocLinks.map(function (a) {
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      var target = doc.getElementById(id);
      return target ? { a: a, el: target } : null;
    }).filter(Boolean);
    var active = null;
    var mark = function () {
      var found = null;
      for (var i = 0; i < items.length; i++) {
        if (items[i].el.getBoundingClientRect().top <= 120) { found = items[i]; }
        else { break; }
      }
      if (!found) { found = items[0]; }
      if (found && found.a !== active) {
        if (active) { active.classList.remove('is-active'); }
        found.a.classList.add('is-active');
        active = found.a;
      }
    };
    var pending = false;
    window.addEventListener('scroll', function () {
      if (!pending) { pending = true; window.requestAnimationFrame(function () { mark(); pending = false; }); }
    }, { passive: true });
    mark();
  }

  /* ── 댓글 (giscus · GitHub Discussions) ─────────────────── */
  var holder = doc.querySelector('[data-giscus]');
  var themeFor = function (dark) {
    if (!holder) return dark ? 'dark' : 'light';
    var light = holder.getAttribute('data-theme');
    var night = holder.getAttribute('data-theme-dark');
    return dark ? (night || 'dark') : (light || 'light');
  };
  var postTheme = function () {
    var frame = doc.querySelector('iframe.giscus-frame');
    if (!frame || !frame.contentWindow) return;
    var dark = doc.documentElement.getAttribute('data-theme') === 'dark';
    frame.contentWindow.postMessage({ giscus: { setConfig: { theme: themeFor(dark) } } }, 'https://giscus.app');
  };
  if (themeBtn) {
    themeBtn.addEventListener('click', function () { window.setTimeout(postTheme, 80); });
  }
  if (holder) {
    var GKEYS = ['repo', 'repo-id', 'category', 'category-id', 'mapping', 'strict',
      'reactions-enabled', 'emit-metadata', 'input-position', 'lang', 'loading'];
    var inject = function () {
      if (holder.getAttribute('data-loaded')) return;
      holder.setAttribute('data-loaded', '1');
      var s = doc.createElement('script');
      s.src = 'https://giscus.app/client.js';
      s.async = true;
      s.setAttribute('crossorigin', 'anonymous');
      s.setAttribute('data-theme', themeFor(doc.documentElement.getAttribute('data-theme') === 'dark'));
      GKEYS.forEach(function (k) {
        var v = holder.getAttribute('data-' + k);
        if (v !== null) { s.setAttribute('data-' + k, v); }
      });
      holder.appendChild(s);
    };
    window.addEventListener('message', function (e) {
      if (e.origin !== 'https://giscus.app' || !e.data || !e.data.giscus) return;
      if (e.data.giscus.discussion) { postTheme(); }
    });
    if ('IntersectionObserver' in window) {
      var gio = new window.IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { gio.disconnect(); inject(); }
        });
      }, { rootMargin: '600px 0px' });
      gio.observe(holder);
    } else {
      inject();
    }
  }

  /* ── 해마다 바뀌는 것 ──────────────────────────────────── */
  Array.prototype.slice.call(doc.querySelectorAll('[data-year]')).forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
