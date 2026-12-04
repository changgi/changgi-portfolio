/* 공공AX 언컨퍼런스 UC137 — 발제 허브
   테마 · KO/EN · 발표 모드 · 쟁점 카드 · 현장 메모 · 0바이트 QR
   네트워크 요청 없이 화면 안에서만 동작합니다. 2026.12.04 */
(function () {
  'use strict';

  var root = document.documentElement;
  var lang = root.getAttribute('data-lang') === 'en' ? 'en' : 'ko';
  var present = false;

  var TEXT = {
    ko: {
      title: 'UC137 — 공무원이 만든 기록관리 MCP 3종 · 공공AX 언컨퍼런스 발제 허브',
      desc: '2026-12-18 공공AX 언컨퍼런스(UC137) 현장 발제 허브. 고문서부터 기록물관리기준표까지 — 공무원이 만든 기록관리 MCP 3종 실전 운영기, 그리고 저작권·정확성·망분리 고민 상담.',
      themeToLight: '밝은 화면으로 전환',
      themeToDark: '어두운 화면으로 전환',
      presentOn: '발표 모드 켜기 — 키보드 좌우 화살표로 섹션 이동',
      presentOff: '발표 모드 끄기',
      saved: '저장됨',
      copied: '질문을 복사했습니다',
      copiedShort: '복사됨',
      copyFail: '직접 복사해 주세요',
      qrFail: 'QR을 그리지 못했습니다 — 주소를 직접 입력해 주세요.'
    },
    en: {
      title: 'UC137 — Three records MCPs built by a civil servant · Public AX Unconference talk hub',
      desc: 'Talk hub for the Public AX Unconference 2026 (UC137). From old documents to retention schedules — three records MCPs in production, and a clinic on copyright, accuracy and air gaps.',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      presentOn: 'Turn on presentation mode — use ← → to move between sections',
      presentOff: 'Turn off presentation mode',
      saved: 'Saved',
      copied: 'Questions copied',
      copiedShort: 'Copied',
      copyFail: 'Please copy manually',
      qrFail: 'Could not draw the QR code — please type the address.'
    }
  };

  function S() { return TEXT[lang]; }

  /* ── theme ───────────────────────────── */
  var themeBtn = document.getElementById('themeToggle');
  function syncTheme() {
    var light = root.getAttribute('data-theme') === 'light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(light));
      themeBtn.setAttribute('aria-label', light ? S().themeToDark : S().themeToLight);
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#f4efe5' : '#14110f');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('song-theme', next); } catch (e) {}
      syncTheme();
    });
  }

  /* ── language ────────────────────────── */
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-set]'));
  function setLang(next, opts) {
    lang = next === 'en' ? 'en' : 'ko';
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.title = S().title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', S().desc);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', lang === 'en'
      ? 'Three records MCPs built by a civil servant — Public AX Unconference UC137'
      : '공무원이 만든 기록관리 MCP 3종 — 공공AX 언컨퍼런스 UC137');
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', S().desc);
    var ogl = document.querySelector('meta[property="og:locale"]');
    if (ogl) ogl.setAttribute('content', lang === 'en' ? 'en_US' : 'ko_KR');
    langButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-set') === lang));
    });
    var lt = document.getElementById('langToggle');
    if (lt) lt.setAttribute('aria-label', lang === 'en' ? 'Language' : '언어 선택');
    try { localStorage.setItem('song-lang', lang); } catch (e) {}
    if ((!opts || opts.history !== false) && window.history && history.replaceState) {
      try {
        history.replaceState(null, '', location.pathname + (lang === 'en' ? '?lang=en' : '') + location.hash);
      } catch (e) {}
    }
    syncTheme();
    syncPresent();
  }
  langButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.getAttribute('data-lang-set') !== lang) setLang(b.getAttribute('data-lang-set'));
    });
  });

  /* ── presentation mode ───────────────── */
  var presentBtn = document.getElementById('presentToggle');
  function syncPresent() {
    if (!presentBtn) return;
    presentBtn.setAttribute('aria-pressed', String(present));
    presentBtn.setAttribute('aria-label', present ? S().presentOff : S().presentOn);
  }
  function setPresent(on) {
    present = !!on;
    document.body.classList.toggle('present', present);
    syncPresent();
    if (present) {
      // 현재 위치한 섹션으로 맞춰 시작
      var el = document.getElementById(currentSectionId()) || document.getElementById('top');
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }
  if (presentBtn) {
    presentBtn.addEventListener('click', function () { setPresent(!present); });
  }

  /* ── sections / rail / counter ───────── */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));
  var railLinks = Array.prototype.slice.call(document.querySelectorAll('#rail a'));
  var counter = document.getElementById('slideCount');

  function sectionTop(sec) { return sec.getBoundingClientRect().top + window.scrollY; }
  function currentSectionId() {
    var probe = window.scrollY + (window.innerHeight * 0.34);
    var id = sections.length ? sections[0].id : 'top';
    sections.forEach(function (sec) {
      if (sectionTop(sec) <= probe) id = sec.id;
    });
    return id;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function syncPosition() {
    var id = currentSectionId();
    var idx = 0;
    sections.forEach(function (sec, i) { if (sec.id === id) idx = i; });
    railLinks.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (counter) counter.textContent = pad(idx + 1) + ' / ' + pad(sections.length);
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { syncPosition(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', syncPosition);

  function goTo(delta) {
    var id = currentSectionId();
    var idx = 0;
    sections.forEach(function (sec, i) { if (sec.id === id) idx = i; });
    var next = Math.max(0, Math.min(sections.length - 1, idx + delta));
    // 스크롤 중간에 있으면 다음 섹션으로 자연스럽게
    var top = sections[idx].getBoundingClientRect().top;
    if (delta > 0 && top < -60) next = Math.min(sections.length - 1, idx + 1);
    sections[next].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); goTo(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goTo(-1); }
    else if (e.key === 'Home') { e.preventDefault(); sections[0].scrollIntoView({ behavior: 'smooth' }); }
    else if (e.key === 'End') { e.preventDefault(); sections[sections.length - 1].scrollIntoView({ behavior: 'smooth' }); }
    else if (e.key === 'Escape' && present) { setPresent(false); }
    else if ((e.key === 'p' || e.key === 'P') && !e.shiftKey) { e.preventDefault(); setPresent(!present); }
  });

  /* ── debate tabs ─────────────────────── */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function activateTab(i, focus) {
    tabs.forEach(function (tab, j) {
      var on = i === j;
      tab.setAttribute('aria-selected', String(on));
      tab.setAttribute('tabindex', on ? '0' : '-1');
      var panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) {
        if (on) panel.removeAttribute('hidden');
        else panel.setAttribute('hidden', '');
      }
    });
    if (focus && tabs[i]) tabs[i].focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { activateTab(i, false); });
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); activateTab((i + 1) % tabs.length, true); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); activateTab((i - 1 + tabs.length) % tabs.length, true); }
      else if (e.key === 'Home') { e.preventDefault(); e.stopPropagation(); activateTab(0, true); }
      else if (e.key === 'End') { e.preventDefault(); e.stopPropagation(); activateTab(tabs.length - 1, true); }
    });
  });

  /* ── 현장 메모 (localStorage only) ───── */
  var memoMsgTimers = {};
  function memoState(n, msg) {
    var el = document.querySelector('[data-state="' + n + '"]');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(memoMsgTimers[n]);
    memoMsgTimers[n] = setTimeout(function () { el.classList.remove('on'); }, 2200);
  }
  Array.prototype.slice.call(document.querySelectorAll('[data-memo]')).forEach(function (ta) {
    var key = 'uc137-memo-' + ta.getAttribute('data-memo');
    try {
      var saved = localStorage.getItem(key);
      if (saved) ta.value = saved;
    } catch (e) {}
    var timer;
    ta.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        try { localStorage.setItem(key, ta.value); memoState(ta.getAttribute('data-memo'), S().saved); } catch (e) {}
      }, 350);
    });
  });

  /* ── copy questions ──────────────────── */
  function visibleText(el) {
    var clone = el.cloneNode(true);
    var drop = clone.querySelectorAll(lang === 'en' ? '.i-ko' : '.i-en');
    Array.prototype.forEach.call(drop, function (n) { n.parentNode.removeChild(n); });
    return (clone.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  }
  function fallbackCopy(text) {
    try {
      var t = document.createElement('textarea');
      t.value = text;
      t.setAttribute('readonly', '');
      t.style.position = 'fixed';
      t.style.left = '-9999px';
      document.body.appendChild(t);
      t.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(t);
      return ok;
    } catch (e) { return false; }
  }
  Array.prototype.slice.call(document.querySelectorAll('[data-copy-url]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-copy-url');
      copyText(url, function (ok) {
        if (!ok) return;
        if (!btn.getAttribute('data-label-html')) btn.setAttribute('data-label-html', btn.innerHTML);
        btn.textContent = S().copiedShort;
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(function () { btn.innerHTML = btn.getAttribute('data-label-html'); }, 1600);
      });
    });
  });

  Array.prototype.slice.call(document.querySelectorAll('[data-copy-questions]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = document.getElementById(btn.getAttribute('data-copy-questions'));
      if (!panel) return;
      var qs = Array.prototype.slice.call(panel.querySelectorAll('.dp-questions li')).map(visibleText);
      var head = lang === 'en' ? 'Questions for the room — UC137 #t/58' : '현장 토론 질문 — UC137 #t/58';
      var text = head + '\n\n' + qs.map(function (q, i) { return (i + 1) + '. ' + q; }).join('\n');
      copyText(text, function (ok) {
        var n = btn.closest('.dp-memo').querySelector('.memo-state');
        if (!n) return;
        n.textContent = ok ? S().copied : S().copyFail;
        n.classList.add('on');
        setTimeout(function () { n.classList.remove('on'); }, 2200);
      });
    });
  });

  /* ── QR — 0바이트 순수 JS (바이트 모드 · 오류정정 M · 버전 1~10) ── */
  var QR = (function () {
    var ECC = { M: [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26], L: [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18] };
    var BLK = { M: [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5], L: [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4] };
    var FB = { L: 1, M: 0, Q: 3, H: 2 };
    function utf8(s) {
      var o = [];
      for (var i = 0; i < s.length; i++) {
        var c = s.charCodeAt(i);
        if (c < 0x80) o.push(c);
        else if (c < 0x800) o.push(0xc0 | (c >> 6), 0x80 | (c & 63));
        else if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
          var c2 = s.charCodeAt(++i), cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
          o.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
        } else o.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      }
      return o;
    }
    function rawMod(ver) {
      var r = (16 * ver + 128) * ver + 64;
      if (ver >= 2) { var n = Math.floor(ver / 7) + 2; r -= (25 * n - 10) * n - 55; if (ver >= 7) r -= 36; }
      return r;
    }
    function dataWords(ver, ecl) { return Math.floor(rawMod(ver) / 8) - ECC[ecl][ver] * BLK[ecl][ver]; }
    function alignPos(ver) {
      if (ver === 1) return [];
      var n = Math.floor(ver / 7) + 2, step = Math.ceil((ver * 4 + 4) / (n * 2 - 2)) * 2, r = [6];
      for (var p = ver * 4 + 10; r.length < n; p -= step) r.splice(1, 0, p);
      return r;
    }
    function mul(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z & 255; }
    function divisor(deg) {
      var r = [], i;
      for (i = 0; i < deg; i++) r.push(0);
      r[deg - 1] = 1;
      var rt = 1;
      for (var k = 0; k < deg; k++) {
        for (var j = 0; j < r.length; j++) { r[j] = mul(r[j], rt); if (j + 1 < r.length) r[j] ^= r[j + 1]; }
        rt = mul(rt, 2);
      }
      return r;
    }
    function remainder(data, div) {
      var r = div.map(function () { return 0; });
      for (var i = 0; i < data.length; i++) {
        var f = data[i] ^ r.shift(); r.push(0);
        for (var j = 0; j < div.length; j++) r[j] ^= mul(div[j], f);
      }
      return r;
    }
    function interleave(data, ver, E) {
      var nb = BLK[E][ver], ec = ECC[E][ver], raw = Math.floor(rawMod(ver) / 8);
      var short = nb - raw % nb, len = Math.floor(raw / nb), dv = divisor(ec), blocks = [], k = 0;
      for (var i = 0; i < nb; i++) {
        var n = len - ec + (i < short ? 0 : 1), d = data.slice(k, k + n);
        k += n;
        var e = remainder(d, dv);
        if (i < short) d.push(0);
        blocks.push(d.concat(e));
      }
      var out = [];
      for (var c = 0; c < blocks[0].length; c++) for (var b = 0; b < blocks.length; b++) {
        if (c !== len - ec || b >= short) out.push(blocks[b][c]);
      }
      return out;
    }
    function encode(text, eclName) {
      var E = eclName || 'M', bytes = utf8(String(text)), ver = 0, v;
      for (v = 1; v <= 10; v++) if (4 + (v <= 9 ? 8 : 16) + bytes.length * 8 <= dataWords(v, E) * 8) { ver = v; break; }
      if (!ver) throw new Error('QR data too long');
      var bits = [];
      function push(val, len2) { for (var i = len2 - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
      push(4, 4); push(bytes.length, ver <= 9 ? 8 : 16);
      for (var i = 0; i < bytes.length; i++) push(bytes[i], 8);
      var cap = dataWords(ver, E) * 8;
      for (var t = 0; t < 4 && bits.length < cap; t++) bits.push(0);
      while (bits.length % 8) bits.push(0);
      for (var pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) push(pad, 8);
      var words = [];
      for (var b2 = 0; b2 < bits.length; b2 += 8) { var by = 0; for (var k2 = 0; k2 < 8; k2++) by = (by << 1) | bits[b2 + k2]; words.push(by); }
      var all = interleave(words, ver, E);
      var size = ver * 4 + 17, m = [], fn = [], x, y;
      for (y = 0; y < size; y++) { m.push([]); fn.push([]); for (x = 0; x < size; x++) { m[y].push(false); fn[y].push(false); } }
      function set(xx, yy, d) { if (xx < 0 || yy < 0 || xx >= size || yy >= size) return; m[yy][xx] = !!d; fn[yy][xx] = true; }
      for (var p = 0; p < size; p++) { set(6, p, p % 2 === 0); set(p, 6, p % 2 === 0); }
      [[3, 3], [size - 4, 3], [3, size - 4]].forEach(function (c) {
        for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
          var dd = Math.max(Math.abs(dx), Math.abs(dy)); set(c[0] + dx, c[1] + dy, dd !== 2 && dd !== 4);
        }
      });
      var ap = alignPos(ver);
      for (var ai = 0; ai < ap.length; ai++) for (var aj = 0; aj < ap.length; aj++) {
        if ((ai === 0 && aj === 0) || (ai === 0 && aj === ap.length - 1) || (ai === ap.length - 1 && aj === 0)) continue;
        for (var ey = -2; ey <= 2; ey++) for (var ex = -2; ex <= 2; ex++) {
          set(ap[ai] + ex, ap[aj] + ey, Math.max(Math.abs(ex), Math.abs(ey)) !== 1);
        }
      }
      function formatBits(mask) {
        var d = (FB[E] << 3) | mask, rem = d;
        for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
        return ((d << 10) | rem) ^ 0x5412;
      }
      function putFormat(g, mask) {
        var f = formatBits(mask);
        function bit(n) { return ((f >>> n) & 1) !== 0; }
        for (var i = 0; i <= 5; i++) g[i][8] = bit(i);
        g[7][8] = bit(6); g[8][8] = bit(7); g[8][7] = bit(8);
        for (var j = 9; j < 15; j++) g[8][14 - j] = bit(j);
        for (var k = 0; k < 8; k++) g[8][size - 1 - k] = bit(k);
        for (var n = 8; n < 15; n++) g[size - 15 + n][8] = bit(n);
        g[size - 8][8] = true;
      }
      putFormat(m, 0);
      for (var fy = 0; fy < 9; fy++) { fn[fy][8] = true; fn[8][fy] = true; }
      for (var fk = 0; fk < 8; fk++) { fn[8][size - 1 - fk] = true; fn[size - 8 + fk][8] = true; }
      if (ver >= 7) {
        var rem2 = ver;
        for (var q = 0; q < 12; q++) rem2 = (rem2 << 1) ^ ((rem2 >>> 11) * 0x1f25);
        var vb = (ver << 12) | rem2;
        for (var i2 = 0; i2 < 18; i2++) {
          var bv = ((vb >>> i2) & 1) !== 0, a = size - 11 + i2 % 3, b3 = Math.floor(i2 / 3);
          set(a, b3, bv); set(b3, a, bv);
        }
      }
      var idx = 0;
      for (var right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (var vert = 0; vert < size; vert++) for (var jj = 0; jj < 2; jj++) {
          var xx = right - jj, up = ((right + 1) & 2) === 0, yy = up ? size - 1 - vert : vert;
          if (!fn[yy][xx] && idx < all.length * 8) { m[yy][xx] = ((all[idx >>> 3] >>> (7 - (idx & 7))) & 1) !== 0; idx++; }
        }
      }
      function maskAt(mk, x2, y2) {
        switch (mk) {
          case 0: return (x2 + y2) % 2 === 0;
          case 1: return y2 % 2 === 0;
          case 2: return x2 % 3 === 0;
          case 3: return (x2 + y2) % 3 === 0;
          case 4: return (Math.floor(x2 / 3) + Math.floor(y2 / 2)) % 2 === 0;
          case 5: return x2 * y2 % 2 + x2 * y2 % 3 === 0;
          case 6: return (x2 * y2 % 2 + x2 * y2 % 3) % 2 === 0;
          default: return ((x2 + y2) % 2 + x2 * y2 % 3) % 2 === 0;
        }
      }
      function penalty(g) {
        var s = 0, i, j, run, dark = 0;
        for (i = 0; i < size; i++) {
          run = 1;
          for (j = 1; j < size; j++) { if (g[i][j] === g[i][j - 1]) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else run = 1; }
        }
        for (j = 0; j < size; j++) {
          run = 1;
          for (i = 1; i < size; i++) { if (g[i][j] === g[i - 1][j]) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else run = 1; }
        }
        for (i = 0; i < size - 1; i++) for (j = 0; j < size - 1; j++) {
          var c = g[i][j];
          if (c === g[i][j + 1] && c === g[i + 1][j] && c === g[i + 1][j + 1]) s += 3;
        }
        var pat = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], rpat = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
        function hit(get, i0) {
          for (var k = 0; k < 11; k++) if (get(i0 + k) !== !!pat[k]) return false;
          return true;
        }
        function hitR(get, i0) {
          for (var k = 0; k < 11; k++) if (get(i0 + k) !== !!rpat[k]) return false;
          return true;
        }
        for (i = 0; i < size; i++) for (j = 0; j + 11 <= size; j++) {
          var row = g[i];
          if (hit(function (k) { return row[k]; }, j) || hitR(function (k) { return row[k]; }, j)) s += 40;
        }
        for (j = 0; j < size; j++) for (i = 0; i + 11 <= size; i++) {
          var col = j;
          if (hit(function (k) { return g[k][col]; }, i) || hitR(function (k) { return g[k][col]; }, i)) s += 40;
        }
        for (i = 0; i < size; i++) for (j = 0; j < size; j++) if (g[i][j]) dark++;
        s += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
        return s;
      }
      var best = 0, bestScore = null, bestGrid = null;
      for (var mk = 0; mk < 8; mk++) {
        var g = m.map(function (row) { return row.slice(); });
        for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (!fn[y][x] && maskAt(mk, x, y)) g[y][x] = !g[y][x];
        putFormat(g, mk);
        var sc = penalty(g);
        if (bestScore === null || sc < bestScore) { bestScore = sc; best = mk; bestGrid = g; }
      }
      return { size: size, version: ver, mask: best, grid: bestGrid };
    }
    return { encode: encode };
  })();

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function qrSvg(text, title) {
    var q = QR.encode(text);
    var n = q.size, pad = 2, d = '';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      if (q.grid[y][x]) d += 'M' + (x + pad) + ' ' + (y + pad) + 'h1v1h-1z';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (n + pad * 2) + ' ' + (n + pad * 2) + '"'
      + ' shape-rendering="crispEdges" role="img" aria-label="' + esc(title || 'QR') + '">'
      + '<rect width="' + (n + pad * 2) + '" height="' + (n + pad * 2) + '" fill="#fff"/>'
      + '<path d="' + d + '" fill="#1a140c"/></svg>';
  }
  Array.prototype.slice.call(document.querySelectorAll('[data-qr]')).forEach(function (box) {
    var url = box.getAttribute('data-qr');
    try {
      box.innerHTML = qrSvg(url, url);
    } catch (e) {
      box.innerHTML = '<p style="font-size:11px;color:#333;background:#fff;padding:6px">' + esc(url) + '</p>';
    }
  });

  /* ── reveal ──────────────────────────── */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.slice.call(document.querySelectorAll('.reveal')).forEach(function (el) { io.observe(el); });
  } else {
    Array.prototype.slice.call(document.querySelectorAll('.reveal')).forEach(function (el) { el.classList.add('in'); });
  }

  /* ── init ────────────────────────────── */
  if (lang === 'en') setLang('en', { history: false });
  syncTheme();
  syncPresent();
  syncPosition();
  // 첫 화면의 언어 상태를 버튼에 반영
  langButtons.forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-set') === lang));
  });
})();
