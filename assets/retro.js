/* 2026 회고 — 티켓 롤 인터랙션 + 한·영 전환 + 회고 백업(.json)·복원
   · 아래로 당겨 찢으면 다음 달 (마우스·터치 공통)
   · 키보드 ← → · 01~12 월 선택 바 · 해시(#m07) 딥링크
   · 회고 두 칸은 localStorage 에만 저장 (서버 전송 0바이트)
   · .md 내보내기 / .json 백업·불러오기 — 둘 다 브라우저 안에서 만들어지고 기기 밖으로 나가지 않는다
   2026-12-07: <html data-lang> + .i-ko/.i-en 규칙을 메인 포트폴리오와 공유한다(song-lang). */
(function () {
  'use strict';

  var TOTAL = 12;
  var KEY = 'retro2026.v1';
  var LANGS = ['ko', 'en'];
  var EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
                   'July', 'August', 'September', 'October', 'November', 'December'];
  var EN_MONTHS_SHORT = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
                         'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  var roll = document.getElementById('roll');
  var ticketEls = Array.prototype.slice.call(document.querySelectorAll('.ticket'));
  var panelEls = Array.prototype.slice.call(document.querySelectorAll('.month-panel'));
  var monthEls = Array.prototype.slice.call(document.querySelectorAll('.mbtn'));
  var prevBtn = document.getElementById('prevMonth');
  var nextBtn = document.getElementById('nextMonth');
  var live = document.getElementById('liveMonth');
  var progressEl = document.getElementById('retroProgress');
  var progressLabel = document.getElementById('progressLabel');
  var textareas = Array.prototype.slice.call(document.querySelectorAll('.memo textarea'));
  var images = Array.prototype.slice.call(document.querySelectorAll('img[data-alt-en]'));
  var cur = 1;

  /* ── 언어별 문자열 ─────────────────────── */
  var TEXT = {
    ko: {
      title: '2026, 열두 장의 티켓 — 송창기 회고',
      desc: '2026년 1월부터 12월까지, 확인되는 기록만 담은 회고 티켓 롤. 홀로그램 티켓을 아래로 당겨 찢으면 다음 달이 열립니다. 회고는 이 브라우저에 저장되고 .md·.json으로 내려받을 수 있습니다.',
      ogTitle: '2026, 열두 장의 티켓 — 송창기 회고',
      ogDesc: '찢어서 넘기는 2026 회고. 기록이 있는 달은 채우고, 없는 달은 비워 두었습니다.',
      locale: 'ko_KR',
      barLinks: '관련 링크',
      stage: '월별 회고',
      rollLabel: '티켓 롤 — 좌우 화살표로 달을 바꿀 수 있습니다',
      monthsNav: '월 선택',
      monthBtn: '{n}월 회고로 이동',
      prev: '이전 달',
      next: '다음 달',
      ticketRole: '티켓',
      ticketAria: '{month} 티켓 — 아래로 당겨 찢으면 다음 달로 넘어갑니다',
      gripIdle: '아래로 당겨 찢기',
      gripReady: '놓으면 찢어집니다',
      gripTearing: '찢는 중 · {p}%',
      gripLast: '마지막 티켓입니다',
      first: '1월이 처음입니다.',
      last: '12월이 마지막입니다.',
      lastTear: '12월이 마지막 티켓입니다.',
      progressLabel: '쓴 회고',
      saved: '{stamp} 저장됨 · 이 브라우저에만 남습니다',
      blocked: '저장할 수 없습니다 — 브라우저가 저장소를 막았습니다',
      mdTitle: '# 2026 회고 — 열두 장의 티켓',
      mdNote: '> changgi.archives.ai.kr/retro-2026.html',
      mdMonth: '## {n}월 · {theme}',
      mdA: '**가장 기억에 남는 장면**  ',
      mdB: '**잘한 것 / 이어갈 것**  ',
      mdEmpty: '아직 쓴 회고가 없습니다.',
      jsonNone: '아직 쓴 회고가 없어 백업할 내용이 없습니다.',
      jsonDone: '{file} 내려받음 · {months}',
      jsonReadErr: 'JSON을 읽지 못했습니다 — 형식이 올바르지 않습니다.',
      jsonCancelled: '불러오지 않았습니다 — 이 브라우저의 회고는 그대로입니다.',
      jsonEmpty: '이 파일에는 쓴 회고가 없습니다.',
      jsonConfirm: '이 브라우저의 회고 {mine}을 파일의 {theirs}로 바꿉니다. 계속할까요?',
      jsonDoneImport: '{months} 회고를 불러왔습니다 — {file}{when}',
      jsonExportedAt: ' · {at} 내보냄',
      jsonReplace: '1개월',
      jsonErrStore: '불러왔지만 이 브라우저에 저장하지 못했습니다(저장소 차단).'
    },
    en: {
      title: '2026, Twelve Tickets — Song Chang-gi’s Retrospective',
      desc: 'A retrospective ticket roll of 2026, month by month, holding only what can be verified. Drag a holographic ticket down and tear it to open the next month. What you write stays in this browser and downloads as .md or .json.',
      ogTitle: '2026, Twelve Tickets — Song Chang-gi’s Retrospective',
      ogDesc: 'A 2026 retrospective you tear open month by month. Months with a record are filled in; the rest are left empty.',
      locale: 'en_US',
      barLinks: 'Related links',
      stage: 'Month by month',
      rollLabel: 'Ticket roll — use the left and right arrows to change month',
      monthsNav: 'Choose a month',
      monthBtn: 'Go to the {n} entry',
      prev: 'Previous month',
      next: 'Next month',
      ticketRole: 'ticket',
      ticketAria: '{month} ticket — drag it down and tear it to open the next month',
      gripIdle: 'Drag down to tear',
      gripReady: 'Release to tear',
      gripTearing: 'Tearing · {p}%',
      gripLast: 'This is the last ticket',
      first: 'January is the first month.',
      last: 'December is the last month.',
      lastTear: 'December is the last ticket.',
      progressLabel: 'written',
      saved: '{stamp} saved · kept in this browser only',
      blocked: 'Cannot save — the browser blocked storage',
      mdTitle: '# 2026 Retrospective — Twelve Tickets',
      mdNote: '> changgi.archives.ai.kr/retro-2026.html',
      mdMonth: '## {month} · {theme}',
      mdA: '**The scene I remember**  ',
      mdB: '**What went well / carries forward**  ',
      mdEmpty: 'No retrospective written yet.',
      jsonNone: 'Nothing written yet, so there is nothing to back up.',
      jsonDone: 'Downloaded {file} · {months}',
      jsonReadErr: 'Could not read that JSON — the format is not right.',
      jsonCancelled: 'Nothing was restored — the entries in this browser are unchanged.',
      jsonEmpty: 'That file holds no written entries.',
      jsonConfirm: 'Replace the {mine} written in this browser with the {theirs} in the file?',
      jsonDoneImport: 'Restored {months} from {file}{when}',
      jsonExportedAt: ' · exported {at}',
      jsonReplace: '1 month',
      jsonErrStore: 'The entries were read but could not be saved here (storage blocked).'
    }
  };

  var lang = root.getAttribute('data-lang') === 'en' ? 'en' : 'ko';
  var S = TEXT[lang];

  function tpl(s, map) {
    return s.replace(/\{(\w+)\}/g, function (m, k) { return map[k] != null ? map[k] : m; });
  }

  /* 요소 안에서 지금 언어의 글자만 고른다(.i-ko/.i-en 이중 표기) */
  function pickText(el) {
    if (!el) return '';
    var one = el.querySelector('.i-' + lang);
    return (one ? one.textContent : el.textContent) || '';
  }

  /* ── 저장소 ─────────────────────────────── */
  var store = {};
  try { store = JSON.parse(window.localStorage.getItem(KEY) || '{}') || {}; }
  catch (e) { store = {}; }
  var canStore = true;
  try { window.localStorage.setItem(KEY + '.probe', '1'); window.localStorage.removeItem(KEY + '.probe'); }
  catch (e) { canStore = false; }

  function persist() {
    if (!canStore) return false;
    try { window.localStorage.setItem(KEY, JSON.stringify(store)); return true; }
    catch (e) { canStore = false; return false; }
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function monthsText(n) {
    if (lang === 'en') return n + ' month' + (n === 1 ? '' : 's');
    return n + '개월';
  }

  function monthLabel(m) {
    return lang === 'en' ? EN_MONTHS[m - 1] : m + '월';
  }

  /* ── 달 바꾸기 ──────────────────────────── */
  function setMonth(n, opts) {
    if (n < 1 || n > TOTAL || n === cur) {
      if (n < 1) announce(S.first);
      if (n > TOTAL) announce(S.last);
      return;
    }
    cur = n;

    ticketEls.forEach(function (t) {
      var m = Number(t.dataset.month);
      t.dataset.state = (m === cur) ? 'active' : (m === cur + 1 ? 'next' : 'idle');
      if (m === cur) {
        t.classList.remove('is-dragging');
        t.style.removeProperty('transform');
        t.style.setProperty('--p', '0');
        var g = t.querySelector('.grip-text');
        if (g) g.textContent = S.gripIdle;
      }
    });

    panelEls.forEach(function (p) {
      if (Number(p.dataset.month) === cur) p.setAttribute('data-active', '');
      else p.removeAttribute('data-active');
    });

    monthEls.forEach(function (b) {
      if (Number(b.dataset.month) === cur) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });

    prevBtn.disabled = (cur === 1);
    nextBtn.disabled = (cur === TOTAL);

    announceMonth();

    if (history.replaceState) history.replaceState(null, '', '#m' + pad(cur));

    var active = monthEls[cur - 1];
    if (active && active.parentElement) {
      var box = active.parentElement;
      box.scrollLeft = Math.max(0, active.offsetLeft - (box.clientWidth - active.clientWidth) / 2);
    }
  }

  function announce(text) { if (live) live.textContent = text; }

  function announceMonth() {
    var head = document.querySelector('.month-panel[data-month="' + cur + '"] h2');
    announce(monthLabel(cur) + ' — ' + pickText(head));
  }

  /* ── 찢기 (포인터) ──────────────────────── */
  var THRESHOLD = 96;
  var drag = null;

  function ticketOf(el) { return el.closest ? el.closest('.ticket') : null; }

  function onDown(e) {
    var t = ticketOf(e.target);
    if (!t || t.dataset.state !== 'active') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.pointerType !== 'mouse' && !e.target.closest('.ticket-grip')) return;

    drag = { t: t, id: e.pointerId, y0: e.clientY, dy: 0 };
    t.classList.add('is-dragging');
    try { t.setPointerCapture(e.pointerId); } catch (err) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
  }

  function onMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dy = Math.max(0, e.clientY - drag.y0);
    drag.dy = dy;
    var d = Math.min(dy, 280);
    drag.t.style.transform = 'translate3d(0,' + d.toFixed(1) + 'px,0) rotate(' + (d * 0.022).toFixed(2) + 'deg)';
    drag.t.style.setProperty('--p', Math.min(1, dy / THRESHOLD).toFixed(3));
    var g = drag.t.querySelector('.grip-text');
    if (g) {
      g.textContent = dy > THRESHOLD
        ? S.gripReady
        : (dy > 6 ? tpl(S.gripTearing, { p: Math.round(Math.min(1, dy / THRESHOLD) * 100) }) : S.gripIdle);
    }
  }

  function onUp(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var t = drag.t, dy = drag.dy;
    drag = null;
    t.classList.remove('is-dragging');
    try { t.releasePointerCapture(e.pointerId); } catch (err) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백

    var g = t.querySelector('.grip-text');
    if (g) g.textContent = S.gripIdle;

    if (dy > THRESHOLD && cur < TOTAL) {
      tear(t);
    } else {
      if (dy > THRESHOLD) {
        announce(S.lastTear);
        if (g) {
          g.textContent = S.gripLast;
          var ticketRef = t;
          window.setTimeout(function () {
            var gg = ticketRef.querySelector('.grip-text');
            if (gg) gg.textContent = S.gripIdle;
          }, 1400);
        }
      }
      t.style.removeProperty('transform');
      t.style.setProperty('--p', '0');
    }
  }

  function tear(t) {
    t.style.removeProperty('transform');
    t.style.setProperty('--p', '0');
    t.dataset.state = 'torn';
    var target = cur + 1;
    window.setTimeout(function () {
      t.dataset.state = 'idle';
      setMonth(target);
    }, reduced ? 0 : 292);
  }

  ticketEls.forEach(function (t) {
    t.addEventListener('pointerdown', onDown);
    t.addEventListener('pointermove', onMove);
    t.addEventListener('pointerup', onUp);
    t.addEventListener('pointercancel', onUp);

    /* 홀로그램 광택이 포인터를 따라간다 (마우스만) */
    t.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var top = t.querySelector('.ticket-top');
      if (!top) return;
      var r = top.getBoundingClientRect();
      if (!r.width) return;
      top.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      top.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
  });

  /* ── 버튼·키보드·해시 ───────────────────── */
  prevBtn.addEventListener('click', function () { setMonth(cur - 1); });
  nextBtn.addEventListener('click', function () { setMonth(cur + 1); });

  monthEls.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      setMonth(Number(b.dataset.month));
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.near-link'), function (b) {
    b.addEventListener('click', function () {
      setMonth(Number(b.dataset.month));
    });
  });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'textarea' || tag === 'input' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); setMonth(cur + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); setMonth(cur - 1); }
  });

  window.addEventListener('hashchange', function () {
    var m = /^#m(\d{1,2})$/.exec(window.location.hash);
    if (m) setMonth(Number(m[1]));
  });

  /* ── 회고 입력 ──────────────────────────── */
  function monthHasEntry(m) {
    var e = store[m];
    return !!(e && ((e.a && e.a.trim()) || (e.b && e.b.trim())));
  }

  function countEntries() {
    var n = 0;
    for (var m = 1; m <= TOTAL; m++) if (monthHasEntry(m)) n++;
    return n;
  }

  function updateProgress() {
    var n = countEntries();
    if (progressEl) progressEl.textContent = n + ' / ' + TOTAL;
    monthEls.forEach(function (b) {
      var m = Number(b.dataset.month);
      if (monthHasEntry(m)) b.setAttribute('data-entry', 'on');
      else b.removeAttribute('data-entry');
    });
  }

  function stamp() {
    var d = new Date();
    return pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  var lastStamp = {};

  function renderStatus(m, saved) {
    var status = document.querySelector('.memo-status[data-status="' + m + '"]');
    if (!status) return;
    if (saved === 'on') {
      status.textContent = tpl(S.saved, { stamp: lastStamp[m] || stamp() });
      status.setAttribute('data-saved', 'on');
    } else if (saved === 'off') {
      status.textContent = S.blocked;
      status.setAttribute('data-saved', 'off');
    } else {
      status.textContent = '';
      status.removeAttribute('data-saved');
    }
  }

  function syncTextareas() {
    textareas.forEach(function (ta) {
      var m = Number(ta.dataset.month), f = ta.dataset.field;
      ta.value = (store[m] && store[m][f]) || '';
      ta.placeholder = ta.getAttribute('data-ph-' + lang) || ta.placeholder;
    });
  }

  textareas.forEach(function (ta) {
    var m = Number(ta.dataset.month), f = ta.dataset.field;

    var timer = null;
    ta.addEventListener('input', function () {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        store[m] = store[m] || {};
        store[m][f] = ta.value;
        store[m].updatedAt = new Date().toISOString();
        lastStamp[m] = stamp();
        persist();
        renderStatus(m, canStore ? 'on' : 'off');
        updateProgress();
      }, 320);
    });
  });

  /* ── 내보내기 (.md) ─────────────────────── */
  function monthTheme(m) {
    var panel = document.querySelector('.month-panel[data-month="' + m + '"]');
    var theme = panel ? panel.querySelector('.tag-theme') : null;
    return pickText(theme).trim();
  }

  function download(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function isoDate() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  var exportBtn = document.getElementById('exportMemo');
  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      var out = [S.mdTitle, '', S.mdNote, ''];
      var any = false;
      for (var m = 1; m <= TOTAL; m++) {
        if (!monthHasEntry(m)) continue;
        any = true;
        out.push(tpl(S.mdMonth, {
          n: pad(m),
          month: monthLabel(m),
          theme: monthTheme(m)
        }));
        var p = document.querySelector('.month-panel[data-month="' + m + '"] h2');
        if (p) out.push('*' + pickText(p) + '*');
        out.push('');
        if (store[m].a && store[m].a.trim()) out.push(S.mdA, store[m].a.trim(), '');
        if (store[m].b && store[m].b.trim()) out.push(S.mdB, store[m].b.trim(), '');
      }
      if (!any) out.push(S.mdEmpty);
      download(new Blob([out.join('\n') + '\n'], { type: 'text/markdown;charset=utf-8' }),
        'song-changgi-2026-retro.md');
      ioStatus(tpl(S.jsonDone, { file: 'song-changgi-2026-retro.md', months: monthsText(countEntries()) }), 'ok');
    });
  }

  /* ── 백업 (.json) ───────────────────────── */
  var io = document.getElementById('ioStatus');

  function ioStatus(text, state) {
    if (!io) return;
    io.textContent = text || '';
    if (state) io.setAttribute('data-state', state); else io.removeAttribute('data-state');
  }

  function backupObject() {
    var entries = {};
    var n = 0;
    for (var m = 1; m <= TOTAL; m++) {
      if (!monthHasEntry(m)) continue;
      n++;
      entries[m] = {
        a: (store[m].a || '').slice(0, 4000),
        b: (store[m].b || '').slice(0, 4000),
        updatedAt: store[m].updatedAt || ''
      };
    }
    return {
      app: 'retro-2026',
      version: 1,
      title: lang === 'en' ? '2026, Twelve Tickets — retrospective' : '2026, 열두 장의 티켓 — 회고',
      url: 'https://changgi.archives.ai.kr/retro-2026.html',
      exportedAt: new Date().toISOString(),
      lang: lang,
      monthsWritten: n,
      entries: entries
    };
  }

  var jsonBtn = document.getElementById('exportJson');
  if (jsonBtn) {
    jsonBtn.addEventListener('click', function () {
      var data = backupObject();
      if (!data.monthsWritten) { ioStatus(S.jsonNone, 'err'); return; }
      var name = 'song-changgi-2026-retro-' + isoDate() + '.json';
      download(new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json;charset=utf-8' }), name);
      ioStatus(tpl(S.jsonDone, { file: name, months: monthsText(data.monthsWritten) }), 'ok');
    });
  }

  /* ── 불러오기 (.json) ───────────────────── */
  var importBtn = document.getElementById('importJson');
  var importFile = document.getElementById('importFile');

  function normalize(data) {
    if (!data || typeof data !== 'object') return null;
    var src = data.entries || data.months || data.retro || data;
    if (!src || typeof src !== 'object' || Array.isArray(src)) return null;
    var out = {};
    var n = 0;
    for (var k in src) {
      if (!Object.prototype.hasOwnProperty.call(src, k)) continue;
      var m = Number(k);
      if (!(m >= 1 && m <= TOTAL)) continue;
      var e = src[k];
      if (!e || typeof e !== 'object') continue;
      var a = typeof e.a === 'string' ? e.a : (typeof e.scene === 'string' ? e.scene : '');
      var b = typeof e.b === 'string' ? e.b : (typeof e.next === 'string' ? e.next : '');
      a = a.slice(0, 4000);
      b = b.slice(0, 4000);
      if (a.trim() || b.trim()) {
        out[m] = { a: a, b: b, updatedAt: typeof e.updatedAt === 'string' ? e.updatedAt : '' };
        n++;
      }
    }
    return n ? out : null;
  }

  function whenText(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return tpl(S.jsonExportedAt, {
      at: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
          pad(d.getHours()) + ':' + pad(d.getMinutes())
    });
  }

  function applyEntries(entries) {
    store = entries;
    var ok = persist();
    syncTextareas();
    updateProgress();
    for (var m = 1; m <= TOTAL; m++) renderStatus(m, null);
    return ok;
  }

  if (importBtn && importFile) {
    importBtn.addEventListener('click', function () {
      ioStatus('', null);
      importFile.value = '';
      importFile.click();
    });

    importFile.addEventListener('change', function () {
      var file = importFile.files && importFile.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var data = null;
        try { data = JSON.parse(String(reader.result || '')); }
        catch (e) { ioStatus(S.jsonReadErr, 'err'); return; }
        var entries = normalize(data);
        if (!entries) { ioStatus(S.jsonEmpty, 'err'); return; }
        var mine = countEntries(), theirs = Object.keys(entries).length;
        if (mine && !window.confirm(tpl(S.jsonConfirm, {
          mine: monthsText(mine), theirs: monthsText(theirs)
        }))) {
          ioStatus(S.jsonCancelled, null);
          return;
        }
        var saved = applyEntries(entries);
        ioStatus(tpl(S.jsonDoneImport, {
          months: monthsText(theirs),
          file: file.name,
          when: whenText(data && data.exportedAt)
        }) + (saved ? '' : ' ' + S.jsonErrStore), saved ? 'ok' : 'err');
      };
      reader.onerror = function () { ioStatus(S.jsonReadErr, 'err'); };
      reader.readAsText(file, 'utf-8');
    });
  }

  /* ── 한·영 전환 ─────────────────────────── */
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-set]'));
  var langToggle = document.getElementById('langToggle');
  var barLinks = document.getElementById('barLinks');
  var stage = document.querySelector('.stage');
  var monthsNav = document.getElementById('months');
  var brand = document.querySelector('.brand');
  var metaDesc = document.querySelector('meta[name="description"]');
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var ogDesc = document.querySelector('meta[property="og:description"]');
  var ogLocale = document.querySelector('meta[property="og:locale"]');

  function setLang(next, opts) {
    lang = next === 'en' ? 'en' : 'ko';
    S = TEXT[lang];
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.title = S.title;
    if (metaDesc) metaDesc.setAttribute('content', S.desc);
    if (ogTitle) ogTitle.setAttribute('content', S.ogTitle);
    if (ogDesc) ogDesc.setAttribute('content', S.ogDesc);
    if (ogLocale) ogLocale.setAttribute('content', S.locale);

    if (barLinks) barLinks.setAttribute('aria-label', S.barLinks);
    if (stage) stage.setAttribute('aria-label', S.stage);
    if (monthsNav) monthsNav.setAttribute('aria-label', S.monthsNav);
    if (roll) roll.setAttribute('aria-label', S.rollLabel);
    if (langToggle) langToggle.setAttribute('aria-label', lang === 'en' ? 'Language' : '언어 선택');
    if (brand) brand.setAttribute('aria-label', lang === 'en' ? 'Song Chang-gi’s portfolio' : '송창기 포트폴리오로');
    if (progressLabel) progressLabel.textContent = S.progressLabel;
    if (prevBtn) prevBtn.setAttribute('aria-label', S.prev);
    if (nextBtn) nextBtn.setAttribute('aria-label', S.next);

    langButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-set') === lang));
    });

    ticketEls.forEach(function (t) {
      var m = Number(t.dataset.month);
      t.setAttribute('aria-roledescription', S.ticketRole);
      t.setAttribute('aria-label', tpl(S.ticketAria, { month: monthLabel(m), n: m }));
    });

    monthEls.forEach(function (b) {
      b.setAttribute('aria-label', tpl(S.monthBtn, { n: Number(b.dataset.month) }));
    });

    images.forEach(function (img) {
      if (!img.getAttribute('data-alt-ko')) img.setAttribute('data-alt-ko', img.getAttribute('alt') || '');
      img.setAttribute('alt', lang === 'en' ? (img.getAttribute('data-alt-en') || '') : img.getAttribute('data-alt-ko'));
    });

    textareas.forEach(function (ta) {
      ta.placeholder = ta.getAttribute('data-ph-' + lang) || ta.placeholder;
    });

    /* 활성 티켓만 바꾸면, 첫 화면에 아직 active가 되지 않은 티켓의 안내문이
       다른 언어로 남는다 — 끌고 있지 않은 티켓은 모두 지금 언어로 맞춘다. */
    ticketEls.forEach(function (t) {
      if (t.classList.contains('is-dragging')) return;
      var g = t.querySelector('.grip-text');
      if (g && g.textContent !== S.gripLast) g.textContent = S.gripIdle;
    });

    for (var m = 1; m <= TOTAL; m++) {
      var status = document.querySelector('.memo-status[data-status="' + m + '"]');
      if (status && status.getAttribute('data-saved')) renderStatus(m, status.getAttribute('data-saved'));
    }

    try { localStorage.setItem('song-lang', lang); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백

    if ((!opts || opts.history !== false) && history.replaceState) {
      try {
        history.replaceState(null, '', location.pathname + '?lang=' + lang + location.hash);
      } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    }

    announceMonth();
  }

  langButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-lang-set');
      if (next !== lang) setLang(next);
    });
  });

  /* ── 시작 ──────────────────────────────── */
  var start = 1;
  var hash = /^#m(\d{1,2})$/.exec(window.location.hash);
  if (hash) start = Math.min(TOTAL, Math.max(1, Number(hash[1])));
  monthEls.forEach(function (b) { b.removeAttribute('aria-current'); });
  cur = start === 1 ? 2 : 1;      /* setMonth 가 같은 값이면 건너뛰므로 */
  syncTextareas();
  setMonth(start, { silent: true });
  updateProgress();
  setLang(lang, { history: false });

  if (roll) roll.addEventListener('dragstart', function (e) { e.preventDefault(); });
})();
