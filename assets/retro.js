/* 2026 회고 — 티켓 롤 인터랙션
   · 아래로 당겨 찢으면 다음 달 (마우스·터치 공통)
   · 키보드 ← → · 01~12 월 선택 바 · 해시(#m07) 딥링크
   · 회고 두 칸은 localStorage 에만 저장 (서버 전송 0바이트) */
(function () {
  'use strict';

  var TOTAL = 12;
  var KEY = 'retro2026.v1';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var roll = document.getElementById('roll');
  var ticketEls = Array.prototype.slice.call(document.querySelectorAll('.ticket'));
  var panelEls = Array.prototype.slice.call(document.querySelectorAll('.month-panel'));
  var monthEls = Array.prototype.slice.call(document.querySelectorAll('.mbtn'));
  var prevBtn = document.getElementById('prevMonth');
  var nextBtn = document.getElementById('nextMonth');
  var live = document.getElementById('liveMonth');
  var progressEl = document.getElementById('retroProgress');
  var textareas = Array.prototype.slice.call(document.querySelectorAll('.memo textarea'));
  var cur = 1;

  /* ── 저장소 ─────────────────────────────── */
  var store = {};
  try { store = JSON.parse(window.localStorage.getItem(KEY) || '{}') || {}; }
  catch (e) { store = {}; }
  var canStore = true;
  try { window.localStorage.setItem(KEY + '.probe', '1'); window.localStorage.removeItem(KEY + '.probe'); }
  catch (e) { canStore = false; }

  function persist() {
    if (!canStore) return;
    try { window.localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { canStore = false; }
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ── 달 바꾸기 ──────────────────────────── */
  function setMonth(n, opts) {
    if (n < 1 || n > TOTAL || n === cur) {
      if (n < 1) announce('1월이 처음입니다.');
      if (n > TOTAL) announce('12월이 마지막입니다.');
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
        if (g) g.textContent = '아래로 당겨 찢기';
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

    var head = document.querySelector('.month-panel[data-month="' + cur + '"] h2');
    announce(cur + '월 — ' + (head ? head.textContent : ''));

    if (history.replaceState) history.replaceState(null, '', '#m' + pad(cur));

    var active = monthEls[cur - 1];
    if (active && active.parentElement) {
      var box = active.parentElement;
      box.scrollLeft = Math.max(0, active.offsetLeft - (box.clientWidth - active.clientWidth) / 2);
    }
    if (!opts || !opts.silent) focusPanelTab();
  }

  function announce(text) { if (live) live.textContent = text; }

  /* 패널 첫 링크로 초점을 옮기지 않는다 — 스크린리더 낭독만 live 로 한다 */
  function focusPanelTab() {}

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
    try { t.setPointerCapture(e.pointerId); } catch (err) {}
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
        ? '놓으면 찢어집니다'
        : (dy > 6 ? '찢는 중 · ' + Math.round(Math.min(1, dy / THRESHOLD) * 100) + '%' : '아래로 당겨 찢기');
    }
  }

  function onUp(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var t = drag.t, dy = drag.dy;
    drag = null;
    t.classList.remove('is-dragging');
    try { t.releasePointerCapture(e.pointerId); } catch (err) {}

    var g = t.querySelector('.grip-text');
    if (g) g.textContent = '아래로 당겨 찢기';

    if (dy > THRESHOLD && cur < TOTAL) {
      tear(t);
    } else {
      if (dy > THRESHOLD) {
        announce('12월이 마지막 티켓입니다.');
        if (g) {
          g.textContent = '마지막 티켓입니다';
          var ticketRef = t;
          window.setTimeout(function () {
            var gg = ticketRef.querySelector('.grip-text');
            if (gg) gg.textContent = '아래로 당겨 찢기';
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

  function updateProgress() {
    var n = 0;
    for (var m = 1; m <= TOTAL; m++) if (monthHasEntry(m)) n++;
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

  textareas.forEach(function (ta) {
    var m = Number(ta.dataset.month), f = ta.dataset.field;
    if (store[m] && store[m][f]) ta.value = store[m][f];

    var timer = null;
    ta.addEventListener('input', function () {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        store[m] = store[m] || {};
        store[m][f] = ta.value;
        persist();
        var status = document.querySelector('.memo-status[data-status="' + m + '"]');
        if (status) {
          status.textContent = canStore
            ? stamp() + ' 저장됨 · 이 브라우저에만 남습니다'
            : '저장할 수 없습니다 — 브라우저가 저장소를 막았습니다';
          status.setAttribute('data-saved', canStore ? 'on' : 'off');
        }
        updateProgress();
      }, 320);
    });
  });

  /* ── 내보내기 ──────────────────────────── */
  var exportBtn = document.getElementById('exportMemo');
  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      var out = ['# 2026 회고 — 열두 장의 티켓', '', '> changgi.archives.ai.kr/retro-2026.html', ''];
      var any = false;
      for (var m = 1; m <= TOTAL; m++) {
        if (!monthHasEntry(m)) continue;
        any = true;
        var p = document.querySelector('.month-panel[data-month="' + m + '"]');
        var h2 = p ? p.querySelector('h2') : null;
        var theme = p ? p.querySelector('.tag-theme') : null;
        out.push('## ' + pad(m) + '월' + (theme ? ' · ' + theme.textContent : ''));
        if (h2) out.push('*' + h2.textContent + '*');
        out.push('');
        if (store[m].a) out.push('**가장 기억에 남는 장면**  ', store[m].a.trim(), '');
        if (store[m].b) out.push('**잘한 것 / 이어갈 것**  ', store[m].b.trim(), '');
      }
      if (!any) out.push('아직 쓴 회고가 없습니다.');
      var blob = new Blob([out.join('\n') + '\n'], { type: 'text/markdown;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'song-changgi-2026-retro.md';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
    });
  }

  /* ── 시작 ──────────────────────────────── */
  var start = 1;
  var hash = /^#m(\d{1,2})$/.exec(window.location.hash);
  if (hash) start = Math.min(TOTAL, Math.max(1, Number(hash[1])));
  monthEls.forEach(function (b) { b.removeAttribute('aria-current'); });
  cur = start === 1 ? 2 : 1;      /* setMonth 가 같은 값이면 건너뛰므로 */
  setMonth(start, { silent: true });
  updateProgress();

  if (roll) roll.addEventListener('dragstart', function (e) { e.preventDefault(); });
})();
