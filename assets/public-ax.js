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
      try { localStorage.setItem('song-theme', next); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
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
    try { localStorage.setItem('song-lang', lang); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    if ((!opts || opts.history !== false) && window.history && history.replaceState) {
      try {
        history.replaceState(null, '', location.pathname + '?lang=' + lang + location.hash);
      } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    }
    syncTheme();
    syncPresent();
    syncHandout();
    syncPlaceholders();
  }
  /* 입력 칸 안내문(placeholder)도 화면 언어를 따른다 — CSS로는 바꿀 수 없어 값을 직접 넣는다 */
  function syncPlaceholders() {
    Array.prototype.slice.call(document.querySelectorAll('[data-ph-ko]')).forEach(function (el) {
      var v = lang === 'en' ? el.getAttribute('data-ph-en') : el.getAttribute('data-ph-ko');
      if (v) el.setAttribute('placeholder', v);
    });
  }
  /* 현장 배포 PDF — 화면 언어에 맞춰 국문판·영문판을 고른다 */
  function syncHandout() {
    var base = 'assets/docs/public-ax-handout-20261218';
    Array.prototype.slice.call(document.querySelectorAll('[data-handout-link]')).forEach(function (a) {
      a.setAttribute('href', base + (lang === 'en' ? '-en' : '') + '.pdf');
      a.setAttribute('hreflang', lang);
    });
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
    // 발표 모드에서는 헤더 높이만큼만 비워 두어 슬라이드가 화면에 정확히 들어오게 합니다
    root.style.scrollPaddingTop = present ? '66px' : '';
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
    } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    var timer;
    ta.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        try { localStorage.setItem(key, ta.value); memoState(ta.getAttribute('data-memo'), S().saved); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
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
        btn._copyTimer = setTimeout(function () { btn.innerHTML = btn.getAttribute('data-label-html'); }, 1600);  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 버튼 자신이 data-label-html 에 저장한 원래 라벨 복원 — 외부 입력 아님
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
      box.innerHTML = qrSvg(url, url);  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 data-qr 값으로 만든 SVG(qrSvg) — title은 esc(), 경로는 QR.encode
    } catch (e) {
      box.innerHTML = '<p style="font-size:11px;color:#333;background:#fff;padding:6px">' + esc(url) + '</p>';  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — esc(url) 이스케이프 완료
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

  /* ── 발제 1장 요약서 (.doc) — 이 브라우저가 직접 만든다 · 서버 전송 0건 ── */
  var DOC = {
    ko: {
      file: 'UC137_발제1장요약서_2026-12-18.doc',
      title: 'UC137 발제 1장 요약서 — 공무원이 만든 기록관리 MCP 3종',
      h1: '공공AX 언컨퍼런스 2026 · UC137 발제 1장 요약서',
      sub: '고문서부터 기록물관리기준표까지 — 공무원이 만든 기록관리 MCP 3종 실전 운영기, 그리고 이어지는 고민 상담',
      meta: '2026-12-18(금) 13:00–18:00 · 스페이스쉐어 서울역3센터 · UC137 · #t/56 경험 나눔 30분 · #t/58 고민 상담 30분',
      who: '송창기 · 국가기록원 기록관리교육센터 공업연구사 · warpies@gmail.com',
      prov: '이 요약서는 changgi.archives.ai.kr/public-ax.html 이 브라우저 안에서 직접 만들었습니다 — 서버로 보낸 내용은 0건. 수치는 2026-12-04(도구 3종)·12-05(Opus 5.5 470회)·12-07(실호출 2,927회)·12-10(크레딧 598,339원·전시장 210점) 실측.',
      no: '번호', content: '내용',
      s1: '표지', s1t: '기획서가 아니라 오늘 접속되는 주소로 말합니다 — 옛 문서 726건 · 8개국 43개 채널 · 법정 보존기간 10,084건, 셋 다 공개 원격 MCP.',
      s2: '두 자리 — 각 30분',
      s2rows: [['#t/56', '경험 나눔', '고문서부터 기록물관리기준표까지 — 기록관리 MCP 3종 실전 운영기'],
               ['#t/58', '고민 상담', '기록·규정 데이터를 AI 에이전트에 연결할 때 — 저작권·정확성·망분리']],
      s2note: '세션 시간·순서는 12.11(금) 편성 발표로 확정됩니다.',
      s3: '발제 ① — 기록관리 MCP 3종',
      s3head: ['서버', '도구', '규모 · 검증', '접속 (클라이언트 POST 엔드포인트)'],
      s3rows: [
        ['archive-tools', '13', '200편 · 726건 · 소장처 131 · 빈칸 후보 373 / 미해결 383 · 라이브 39/39', 'https://archive-tools.archives.ai.kr/api/mcp'],
        ['korea-archive-mcp', '20', '43채널(국내 20 · 국외 21 · 자체 2) · 프롬프트 6 · 리소스 2', 'https://korea.archives.ai.kr/api/mcp'],
        ['archive-bm-tools', '12', '법정 보존기간 10,084건 · 28법령 · 위임 11,805행 · 시험 183/183 · 정적 136/136 · 라이브 22/22', 'https://archive-bm-tools-mcp.vercel.app/api/mcp']
      ],
      s3note: '합계 45개 도구 · 세 서버 모두 읽기 전용(쓰기·삭제 0개). 12번째는 archive-bm-tools의 다건 일괄 판정 bm_batch_judge(50건 0.30초).',
      s3live: '실전 운영 — 배포한 에이전트를 12-04~12-07에 2,927회 호출해 실패 0(성공률 100%, 12-07 23:22 기준). 12-05 Opus 5.5 470회가 EP.01–EP.200 전 편에 3줄 해설 600줄·발문 400개·원문↔현대어 200쌍을 붙였고, □ 문서 188건 전부와 대표 82건 = 270건을 코퍼스와 교차검증했습니다. 이어 도슨트 987회·수업·소장처·어휘 797회·심사 전 심층 509회(빈칸 659자리·대표 110편·Q&A 24장)를 더했습니다.',
      s3credit: '지원 크레딧 — 12-10 09:00 빌더 모니터링 실측 집행 598,339원 · 잔여 601,661원(추가 지원 반영, 1회 실측 72원). 12-07 23:22까지 2,927회·실패 0. ① 벤치마크 14회 · ② Opus 470회 · ③ 987회 · ④ 797회 · ⑤ 심사 전 509회의 산출물(해설 600줄·발문 400개·번역 200쌍·빈칸 659자리·대표 110편·Q&A 24장)이 전부 이 호출의 결과입니다 · archive-tools-web.archives.ai.kr/presentation/credit-report.html',
      s4: '운영 원칙 · 배포',
      s4rows: [
        ['01', '원문은 고치지 않는다 — □는 한 글자도 덮지 않고, 추정은 별도 가설 층에 둡니다.'],
        ['02', '모르면 모른다고 답한다 — 후보 없는 383자리에 이유 6종 공개, 억지 추측 0건.'],
        ['03', '읽기 전용으로 좁게 연다 — 쓰기·삭제 0개, 외부 반출 금지 계산은 브라우저 안에서.'],
        ['04', '같은 질문에는 같은 답 — 질의 5회 바이트 일치 39/39, Python↔JS 808자리 불일치 0.']
      ],
      s4note: '「비 마이 에이전트」 빌더 v1.0 운영 중 — 13개 도구 연결, 대표 질의 10종 평균 16.7초 · archive-tools-7cf830.agent.be-myagent.ai/health',
      s5: '발제 ② — 저작권 · 정확성 · 망분리',
      s5head: ['쟁점', '우리가 정한 것', '아직 정하지 못한 것'],
      s5rows: [
        ['저작권', '텍스트 CC BY 4.0 · 코드 MIT, 인용 763곳 원문 대조, 이미지는 소장처 권리(IIIF 원문 주소)', 'AI ‘요약’이 2차적 저작물인지 인용 범위인지 / 기관 간 협약 표준화 범위'],
        ['정확성', '후보 373자리에 근거 9종·신뢰도 동시 제시, 383자리는 이유 6종 공개', '‘낮음’ 후보 327자리 검토 우선순위 / 결재에 올릴 최소 조건'],
        ['망분리', '브라우저 안에서만 계산(0B · 검사 417/417), 개인정보 0바이트 마스킹+3단계 원클릭 복호화, MCP는 질의만', 'MCP 허용 범위 / 0바이트 검사 주체 / 가명↔원본 키 보관']
      ],
      s5cases: '사례 넷 — kofiu-harness #masker(0바이트 마스킹·복호화) · changgi.github.io/veil/(공개 전 문서 가림·원본 무전송) · changgi.github.io/nara-ai-project/#batch(다건 일괄 판정) · changgi.github.io/open-go-kr-archive/#verdict(공개여부 5단계)',
      s6: '현장 자료 — 주소와 QR',
      s6rows: [
        ['01', '이 페이지 · 발제 허브', 'https://changgi.archives.ai.kr/public-ax.html'],
        ['02', '고문서 1분 체험실', 'https://archive-tools-web.archives.ai.kr/presentation/studio.html?tour=1'],
        ['03', 'MCP 연결 카드', 'https://archive-tools-web.archives.ai.kr/presentation/'],
        ['04', '43채널 상태판', 'https://korea-archive-mcp.vercel.app/channels']
      ],
      s7: '마무리',
      s7t: '기관 데이터를 AI에 잇는 일은 모델을 바꾸는 일이 아니라, 읽기 전용의 좁은 문 하나를 여는 일이었습니다 — 원문은 그대로, 모르는 것은 모른다고, 나가는 바이트는 0으로.',
      q: '토론 질문 6개 — 내 기관 기준선을 적어 오시면 이 자리에서 함께 봅니다.',
      qs: [
        '저작권 · AI가 우리 기록을 요약해 답할 때 ‘인용’과 ‘복제’의 경계는 어디인가?',
        '저작권 · 이미지 대신 링크(IIIF)로 넘기기 — 이용자 경험과 권리 보호, 어느 쪽이 무거운가?',
        '정확성 · “모르겠다 + 이유”는 신뢰를 높이는가, 무능을 드러내는가?',
        '정확성 · AI 초안을 결재에 올릴 최소 조건은 무엇인가?',
        '망분리 · 모델만 밖에, 데이터는 안에 두는 구조로 충분한가?',
        '망분리 · 0바이트 전송을 누가 검사해야 하는가 — 자체 모니터인가, 제3자 감사인가?'
      ],
      foot: '송창기 · 국가기록원 · UC137 · #t/56 경험 나눔 / #t/58 고민 상담 · 수치는 2026-12-04·05·07·10 실측이며 수상·선정은 확정된 것만 표기합니다.'
    },
    en: {
      file: 'UC137_talk-sheet_2026-12-18.doc',
      title: 'UC137 one-page talk sheet — three records MCPs built by a civil servant',
      h1: 'Public AX Unconference 2026 · UC137 one-page talk sheet',
      sub: 'From old documents to retention schedules — three records MCPs in production, followed by a clinic.',
      meta: '18 Dec 2026 (Fri), 13:00–18:00 · SpaceShare Seoul Station 3 Center · UC137 · #t/56 sharing 30 min · #t/58 clinic 30 min',
      who: 'Song Chang-gi · Senior Researcher, National Archives of Korea · warpies@gmail.com',
      prov: 'Generated inside the browser by changgi.archives.ai.kr/public-ax.html — nothing was sent to a server. Figures measured on 4 December (three servers), 5 December (470 Opus 5.5 calls), 7 December (2,927 live calls) and 10 December 2026 (598,339 won of credit, 210 works).',
      no: 'No.', content: 'Content',
      s1: 'Cover', s1t: 'Not a proposal — addresses you can open today: 726 old documents, 43 channels in eight countries, 10,084 statutory retention periods, all public remote MCP servers.',
      s2: 'Two sessions — 30 minutes each',
      s2rows: [['#t/56', 'Experience sharing', 'From old documents to retention schedules — three records MCPs in practice'],
               ['#t/58', 'Clinic', 'Connecting public records and regulations to AI agents — copyright, accuracy, air gaps']],
      s2note: 'Times and order are confirmed with the 11 December programme.',
      s3: 'Talk 1 — three records MCPs',
      s3head: ['Server', 'Tools', 'Scale · verification', 'Endpoint (POST, for a client)'],
      s3rows: [
        ['archive-tools', '13', '200 volumes · 726 documents · 131 holdings · 373 gap candidates / 383 open · live 39/39', 'https://archive-tools.archives.ai.kr/api/mcp'],
        ['korea-archive-mcp', '20', '43 channels in eight countries (20 · 21 · 2 own) · 6 prompts · 2 resources', 'https://korea.archives.ai.kr/api/mcp'],
        ['archive-bm-tools', '12', '10,084 retention periods · 28 statutes · 11,805 delegation rows · tests 183/183 · live 22/22', 'https://archive-bm-tools-mcp.vercel.app/api/mcp']
      ],
      s3note: '45 tools in total; all three servers are read-only (zero write or delete tools). The twelfth is the batch judge bm_batch_judge on archive-bm-tools (50 rows in 0.30 s).',
      s3live: 'In production — 2,927 calls to the deployed agent between 4 and 7 December with zero failures (100%, as of 23:22 on 7 December). The 470 Opus 5.5 calls of 5 December put a three-line commentary (600 lines), 400 prompts and 200 source-to-modern pairs on every volume EP.01–EP.200 and cross-checked 270 documents, all 188 containing a □ among them. Docent (987), class, holding and glossary (797) and pre-review deep (509) calls followed — 659 gaps, 110 volumes, 24 Q&A cards.',
      s3credit: 'Support credit — 598,339 won spent and 601,661 won left, read from the builder monitor at 09:00 on 10 December (additional support reflected; 72 won per call measured). 2,927 calls with zero failures by 23:22 on 7 December. The 14 benchmark calls, 470 Opus calls, 987 docent calls, 797 class calls and 509 pre-review calls produced the 600 commentary lines, 400 prompts, 200 translation pairs, 659 gaps, 110 curated volumes and 24 Q&A cards · archive-tools-web.archives.ai.kr/presentation/credit-report.html',
      s4: 'Operating rules · deployment',
      s4rows: [
        ['01', 'The source is never rewritten — not one □ is overwritten; inference sits in a hypothesis layer.'],
        ['02', '“I don’t know” is an answer — 383 slots carry one of six reasons; zero forced guesses.'],
        ['03', 'A narrow, read-only door — no write or delete tools; sensitive work runs in the browser.'],
        ['04', 'The same question, the same answer — 39/39 byte-identical; 0 mismatch across 808 slots.']
      ],
      s4note: 'Be My Agent builder v1.0 is live — 13 tools, ten representative queries at 16.7 s on average · archive-tools-7cf830.agent.be-myagent.ai/health',
      s5: 'Talk 2 — copyright, accuracy, air gap',
      s5head: ['Issue', 'What we settled', 'What remains open'],
      s5rows: [
        ['Copyright', 'Text CC BY 4.0 · code MIT, 763 quotations checked, image rights with the holding institution (IIIF)', 'Whether an AI summary is a derivative work / how far to standardise agreements'],
        ['Accuracy', '373 candidates with nine evidence types and confidence; 383 slots publish six reasons', 'Priority among 327 low-confidence slots / the minimum for an approval'],
        ['Air gap', 'Browser-only computation (0 B · 417/417 checks), zero-byte PII masking with three-step one-click re-identification, MCP gets queries only', 'MCP scope / who verifies the zero / who holds the pseudonym key']
      ],
      s5cases: 'Four cases — kofiu-harness #masker (masking and re-identification) · changgi.github.io/veil/ (redaction before publication, original never sent) · changgi.github.io/nara-ai-project/#batch (batch documents) · changgi.github.io/open-go-kr-archive/#verdict (five-step disclosure decision)',
      s6: 'Materials — addresses and QR',
      s6rows: [
        ['01', 'This page · talk hub', 'https://changgi.archives.ai.kr/public-ax.html'],
        ['02', 'One-minute studio', 'https://archive-tools-web.archives.ai.kr/presentation/studio.html?tour=1'],
        ['03', 'MCP connection cards', 'https://archive-tools-web.archives.ai.kr/presentation/'],
        ['04', '43-channel board', 'https://korea-archive-mcp.vercel.app/channels']
      ],
      s7: 'Close',
      s7t: 'Connecting institutional data to AI was never about changing the model — it was opening one narrow, read-only door: leave the source, write what is unknown, keep outbound bytes at zero.',
      q: 'Six questions for the room — bring your institution’s line and we will look at it together.',
      qs: [
        'Copyright · Where is the line between quotation and reproduction for an AI summary?',
        'Copyright · IIIF links instead of images — experience or rights, which weighs more?',
        'Accuracy · Does “I don’t know, and here is why” build trust or expose incompetence?',
        'Accuracy · What is the minimum for an AI draft to enter an approval?',
        'Air gap · Is keeping the model outside and the data inside enough?',
        'Air gap · Who should verify the zero — self-monitoring or a third-party audit?'
      ],
      foot: 'Song Chang-gi · National Archives of Korea · UC137 · #t/56 sharing / #t/58 clinic · figures measured 4, 5, 7 and 10 December 2026; awards only once confirmed.'
    }
  };

  function docTable(head, rows, widths, cls) {
    var h = '<table class="t' + (cls ? ' ' + cls : '') + '"><colgroup>';
    widths.forEach(function (w) { h += '<col style="width:' + w + '">'; });
    h += '</colgroup><thead><tr>';
    head.forEach(function (c) { h += '<th>' + esc(c) + '</th>'; });
    h += '</tr></thead><tbody>';
    rows.forEach(function (r) {
      h += '<tr>';
      r.forEach(function (c, i) { h += '<td' + (i === 0 ? ' class="k"' : '') + '>' + esc(c) + '</td>'; });
      h += '</tr>';
    });
    return h + '</tbody></table>';
  }

  function docHtml() {
    var d = DOC[lang];
    var rules = d.s4rows, qs = d.qs;
    var fs = lang === 'en' ? 7.95 : 8.3, tfs = lang === 'en' ? 6.95 : 7.2, gfs = lang === 'en' ? 7.05 : 7.3;
    var s = '';
    s += '<!DOCTYPE html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head>'
      + '<meta http-equiv="Content-Type" content="text/html; charset=utf-8">'
      + '<title>' + esc(d.title) + '</title>'
      + '<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->'
      + '<style>'
      + '@page{size:A4 portrait;margin:26pt 28pt 24pt 28pt}'
      + 'body{font-family:"Malgun Gothic","Noto Sans KR",Dotum,sans-serif;font-size:' + fs + 'pt;line-height:1.36;color:#111;margin:0}'
      + 'h1{font-size:13pt;margin:0 0 2pt;letter-spacing:-.02em}'
      + 'p.sub{margin:0 0 3pt;font-size:9pt;color:#333}'
      + 'p.meta{margin:0 0 1pt;font-size:7.6pt;color:#555}'
      + 'p.prov{margin:0 0 5pt;font-size:7pt;color:#777;border-bottom:.5pt solid #bbb;padding-bottom:3.5pt}'
      + 'h2{font-size:8.9pt;margin:6.5pt 0 2pt;padding:0 0 1.5pt;border-bottom:.5pt solid #c9a05a;color:#111}'
      + 'h2 i{font-style:normal;color:#8a6528;margin-right:4pt}'
      + 'p{margin:0 0 2.5pt}'
      + 'p.n{font-size:7pt;color:#666;line-height:1.35}'
      + 'table.t{border-collapse:collapse;width:100%;margin:1.5pt 0 2pt}'
      + 'table.t th,table.t td{border:.5pt solid #999;padding:1.5pt 2.5pt;vertical-align:top;font-size:' + tfs + 'pt;line-height:1.3}'
      + 'table.t th{background:#f0e9dc;font-weight:bold;text-align:left}'
      + 'td.k{font-weight:bold;white-space:nowrap}'
      + 'table.g td{border:.5pt solid #ccc}'
      + 'table.g p{margin:0;font-size:' + gfs + 'pt;line-height:1.33}'
      + 'table.g b{color:#8a6528}'
      + 'p.foot{margin:6pt 0 0;padding-top:3pt;border-top:.5pt solid #bbb;font-size:6.8pt;color:#777}'
      + '</style></head><body>';
    s += '<h1>' + esc(d.h1) + '</h1>';
    s += '<p class="sub">' + esc(d.sub) + '</p>';
    s += '<p class="meta">' + esc(d.meta) + '</p>';
    s += '<p class="meta">' + esc(d.who) + '</p>';
    s += '<p class="prov">' + esc(d.prov) + '</p>';

    s += '<h2><i>01</i>' + esc(d.s1) + '</h2><p>' + esc(d.s1t) + '</p>';

    s += '<h2><i>02</i>' + esc(d.s2) + '</h2>';
    d.s2rows.forEach(function (r) { s += '<p><b>' + esc(r[0] + ' · ' + r[1]) + '</b> — ' + esc(r[2]) + '</p>'; });
    s += '<p class="n">' + esc(d.s2note) + '</p>';

    s += '<h2><i>03</i>' + esc(d.s3) + '</h2>';
    s += docTable(d.s3head, d.s3rows, ['20%', '8%', '42%', '30%']);
    s += '<p class="n">' + esc(d.s3note) + '</p>';
    s += '<p>' + esc(d.s3live) + '</p>';
    s += '<p class="n">' + esc(d.s3credit) + '</p>';

    s += '<h2><i>04</i>' + esc(d.s4) + '</h2>';
    s += '<table class="t g"><colgroup><col style="width:50%"><col style="width:50%"></colgroup><tr>'
      + '<td><p><b>' + esc(rules[0][0]) + '</b> ' + esc(rules[0][1]) + '</p></td>'
      + '<td><p><b>' + esc(rules[1][0]) + '</b> ' + esc(rules[1][1]) + '</p></td></tr><tr>'
      + '<td><p><b>' + esc(rules[2][0]) + '</b> ' + esc(rules[2][1]) + '</p></td>'
      + '<td><p><b>' + esc(rules[3][0]) + '</b> ' + esc(rules[3][1]) + '</p></td></tr></table>';
    s += '<p class="n">' + esc(d.s4note) + '</p>';

    s += '<h2><i>05</i>' + esc(d.s5) + '</h2>';
    s += docTable(d.s5head, d.s5rows, ['13%', '46%', '41%']);
    s += '<p class="n">' + esc(d.s5cases) + '</p>';

    s += '<h2><i>06</i>' + esc(d.s6) + '</h2>';
    s += docTable([d.no, d.content], d.s6rows, ['7%', '30%', '63%']);

    s += '<h2><i>07</i>' + esc(d.s7) + '</h2><p>' + esc(d.s7t) + '</p>';
    s += '<p class="n">' + esc(d.q) + '</p>';
    s += '<table class="t g"><tr><td><p>1. ' + esc(qs[0]) + '</p><p>2. ' + esc(qs[1]) + '</p><p>3. ' + esc(qs[2]) + '</p></td>'
      + '<td><p>4. ' + esc(qs[3]) + '</p><p>5. ' + esc(qs[4]) + '</p><p>6. ' + esc(qs[5]) + '</p></td></tr></table>';
    s += '<p class="foot">' + esc(d.foot) + '</p>';
    return s + '</body></html>';
  }

  function downloadDoc() {
    var d = DOC[lang];
    var html = docHtml();
    // 한글 깨짐 방지 — UTF-8 BOM을 붙여 저장하고, MIME에 charset을 명시한다
    var blob = new Blob(['\uFEFF' + html], { type: 'application/msword;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = d.file;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
    return { name: d.file, bytes: blob.size, html: html };
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-doc-download]')).forEach(function (btn) {
    if (!btn.getAttribute('data-label-html')) btn.setAttribute('data-label-html', btn.innerHTML);
    btn.addEventListener('click', function () {
      var out;
      try { out = downloadDoc(); } catch (e) { return; }
      if (!out) return;
      btn.textContent = lang === 'en' ? 'Downloaded ✓' : '내려받음 ✓';
      btn.classList.add('is-done');
      clearTimeout(btn._docTimer);
      btn._docTimer = setTimeout(function () {
        btn.innerHTML = btn.getAttribute('data-label-html');  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 버튼 자신이 data-label-html 에 저장한 원래 라벨 복원 — 외부 입력 아님
        btn.classList.remove('is-done');
      }, 2600);
    });
  });
  // 발표 중 화면 없이 확인할 수 있게 — 콘솔에서 window.__uc137Doc() 로 같은 파일을 만든다
  window.__uc137Doc = function () { return docHtml(); };

  /* ── init ────────────────────────────── */
  if (lang === 'en') setLang('en', { history: false });
  syncTheme();
  syncPresent();
  syncPosition();
  syncHandout();
  // 첫 화면의 언어 상태를 버튼에 반영
  langButtons.forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-set') === lang));
  });
})();
