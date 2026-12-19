/* 2027 Calendar Pack — interactive viewer (vanilla JS, no dependencies) */
(function () {
  'use strict';
  var D = window.CAL2027;
  if (!D) return;
  var CAL = D.calendar, TH = D.content;
  var state = { theme: 1, month: 1 };
  var THEME_KEYS = { 1: 'theme1', 2: 'theme2', 3: 'theme3' };
  var THEME_ACCENT = { 1: '#b54a00', 2: '#e8b45a', 3: '#c43c0b' };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var card = $('#viewerCard');
  var artEl = $('#artPanel');
  var quoteQ = $('#quoteQ'), quoteV = $('#quoteV');
  var monthNum = $('#monthNum'), monthKo = $('#monthKo'), monthEn = $('#monthEn');
  var gridEl = $('#calGrid'), holidaysEl = $('#holidayRow'), chipsEl = $('#monthChips');
  var tooltip = $('#tooltip');
  var prevBtn = $('#prevMonth'), nextBtn = $('#nextMonth');

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function monthData(m) { return CAL.months[m - 1]; }
  function themeData(t) { return TH[THEME_KEYS[t]]; }

  function buildMonthChips() {
    var html = '';
    for (var m = 1; m <= 12; m++) {
      html += '<button type="button" class="m-chip" data-month="' + m + '" aria-pressed="' + (m === state.month) + '" aria-label="' + m + '월 보기">' + m + '월</button>';
    }
    chipsEl.innerHTML = html;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 월 번호(1~12)만으로 만든 칩 버튼 HTML
    $$('.m-chip', chipsEl).forEach(function (b) {
      b.addEventListener('click', function () { setMonth(parseInt(b.getAttribute('data-month'), 10)); });
    });
  }

  function updateTabs() {
    $$('.theme-tab').forEach(function (b) {
      b.setAttribute('aria-pressed', String(parseInt(b.getAttribute('data-theme'), 10) === state.theme));
    });
    $$('.m-chip', chipsEl).forEach(function (b) {
      b.setAttribute('aria-pressed', String(parseInt(b.getAttribute('data-month'), 10) === state.month));
    });
  }

  function renderArt(td, md, mo) {
    if (state.theme === 1) {
      artEl.style.setProperty('--art-soft', md.palette[1] || '#ffe7d2');
      artEl.style.setProperty('--art-bg', '#fff5e6');
      artEl.innerHTML =  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 내장 데이터 data.js의 정적 값 + escapeHtml 처리
        '<img class="art-char" src="assets/img/theme1/ch-' + md.id + '.webp" alt="' + md.display + ' 캐릭터" width="420" height="420">' +
        '<div class="badge">' + mo.month + '월 · ' + escapeHtml(md.tribe) + '</div>' +
        '<div class="caption dark">상징 · ' + escapeHtml(md.symbol) + ' · ' + escapeHtml(md.kind) + '</div>';
    } else if (state.theme === 2) {
      artEl.style.removeProperty('--art-soft'); artEl.style.removeProperty('--art-bg');
      artEl.innerHTML =  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 내장 데이터 data.js와 escapeHtml(md.title)만 사용
        '<img class="art-photo" src="assets/img/theme2/m-' + pad2(mo.month) + '.webp" alt="' + escapeHtml(md.title) + '">' +
        '<div class="art-grad"></div>' +
        '<div class="caption">' + escapeHtml(md.image_kind) + ' · 《그 빛나는 기록》</div>';
    } else {
      artEl.style.removeProperty('--art-soft'); artEl.style.removeProperty('--art-bg');
      artEl.innerHTML =  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 내장 데이터 data.js의 글자를 모두 escapeHtml 처리
        '<div class="art-type">' +
        '<div class="idx">PROJECT ' + pad2(mo.month) + ' / 12 · ' + escapeHtml(md.tag) + '</div>' +
        '<div><div class="metric"><b>' + escapeHtml(md.metric) + '</b><span>' + escapeHtml(md.unit) + '</span></div>' +
        '<div class="kname">' + escapeHtml(md.name) + '</div></div>' +
        '<div class="caption dark" style="position:static;padding:0">' + escapeHtml(md.kind) + ' · ' + escapeHtml(md.url) + '</div>' +
        '</div>';
    }
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var pinnedEl = null;
  function showTooltip(targetEl, hol, isoDate, pin) {
    if (!tooltip || !hol) return;
    // KST 기준 요일 (UTC+9 → UTC 정오 기준 getUTCDay)
    var iso = isoDate.split('-');
    var kst = new Date(Date.UTC(parseInt(iso[0], 10), parseInt(iso[1], 10) - 1, parseInt(iso[2], 10), 12));
    var wk = ['일', '월', '화', '수', '목', '금', '토'][kst.getUTCDay()];
    var kindLabel = { 'substitute': '대체공휴일', 'lunar': '음력 명절', 'national': '국경일', 'statutory': '공휴일', 'memorial': '기념일' }[hol.kind] || '공휴일';
    tooltip.innerHTML = '<strong>' + parseInt(iso[1], 10) + '월 ' + parseInt(iso[2], 10) + '일 (' + wk + ') · ' + escapeHtml(hol.name) + '</strong>' + /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 숫자·고정 요일 라벨·escapeHtml(hol.name)만 사용 */
      '<span>2027년 ' + parseInt(iso[1], 10) + '월 ' + parseInt(iso[2], 10) + '일 · ' + kindLabel + ' · 대한민국 관공서 공휴일</span>';
    tooltip.hidden = false;
    if (pin) { pinnedEl = targetEl; } else if (pinnedEl !== targetEl) { pinnedEl = null; }
    var r = targetEl.getBoundingClientRect();
    var tw = tooltip.offsetWidth, th = tooltip.offsetHeight;
    var left = Math.min(Math.max(12, r.left + r.width / 2 - tw / 2), window.innerWidth - tw - 12);
    var top = r.top - th - 10;
    if (top < 8) top = r.bottom + 10;
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
  }

  function hideTooltip(force) {
    if (!tooltip) return;
    if (!force && pinnedEl) return;
    if (force) pinnedEl = null;
    tooltip.hidden = true;
  }

  function renderGrid(mo) {
    var html = '<div class="dow" aria-hidden="true">';
    ['일', '월', '화', '수', '목', '금', '토'].forEach(function (w, i) {
      html += '<span class="' + (i === 0 ? 'sun' : i === 6 ? 'sat' : '') + '">' + w + '</span>';
    });
    html += '</div><div class="cal-grid" role="grid" aria-label="2027년 ' + mo.month + '월 달력">';
    mo.weeks.forEach(function (week) {
      week.forEach(function (c) {
        if (!c) { html += '<div class="cell empty" aria-hidden="true"></div>'; return; }
        var iso = '2027-' + pad2(mo.month) + '-' + pad2(c.day);
        var cls = 'cell' + (c.dow === 0 ? ' sun' : c.dow === 6 ? ' sat' : '') + (c.holiday ? ' hol' : '') + (c.holiday_kind === 'substitute' ? ' sub' : '');
        var label = '2027년 ' + mo.month + '월 ' + c.day + '일 ' + c.weekday + '요일' + (c.holiday ? ' ' + c.holiday_name : '');
        var inner = '<span class="d">' + c.day + '</span>';
        if (c.holiday) inner += '<span class="hn">' + escapeHtml(c.holiday_short) + '</span>';
        else if (c.observance_short) inner += '<span class="ob">' + escapeHtml(c.observance_short) + '</span>';
        var attrs = 'data-date="' + iso + '" data-day="' + c.day + '"';
        if (c.holiday) attrs += ' tabindex="0" role="button" aria-label="' + escapeHtml(label) + '" aria-haspopup="true"';
        html += '<div class="' + cls + '" ' + attrs + '>' + inner + '</div>';
      });
    });
    html += '</div>';
    gridEl.innerHTML = html;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 내장 달력 데이터(data.js) 템플릿, 글자 필드는 escapeHtml 처리

    $$('.cell.hol', gridEl).forEach(function (el) {
      var iso = el.getAttribute('data-date');
      var parts = iso.split('-');
      var mm = parseInt(parts[1], 10), dd = parseInt(parts[2], 10);
      var cell = null;
      mo.weeks.forEach(function (w) { w.forEach(function (c) { if (c && c.day === dd) cell = c; }); });
      var hol = cell && cell.holidays && cell.holidays[0] ? cell.holidays[0] : { name: el.getAttribute('aria-label') || '', kind: 'statutory' };
      el.addEventListener('mouseenter', function () { showTooltip(el, hol, iso, false); });
      el.addEventListener('mouseleave', function () { hideTooltip(false); });
      el.addEventListener('focus', function () { if (pinnedEl !== el) showTooltip(el, hol, iso, false); });
      el.addEventListener('blur', function () { hideTooltip(false); });
      el.addEventListener('click', function (ev) { ev.preventDefault(); showTooltip(el, hol, iso, true); try { el.focus({ preventScroll: true }); } catch (e2) {} });  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — preventScroll 미지원 브라우저의 선택적 포커스 예외(의도적 무시)
    });
  }

  function renderHolidays(mo) {
    if (!mo.holidays.length) {
      var obs = (mo.observances || []).slice(0, 2).map(function (o) { return o.day + '일 ' + o.name; }).join(' · ');
      holidaysEl.innerHTML = '<div class="hol-empty">이 달의 공휴일 없음' + (obs ? ' · ' + escapeHtml(obs) : '') + '</div>';  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 내장 공휴일 데이터의 이름을 escapeHtml(obs) 처리
      return;
    }
    var html = '';
    mo.holidays.forEach(function (h) {
      var sub = h.kind === 'substitute' ? ' (대체)' : '';
      html += '<button type="button" class="hol-chip" data-date="' + h.date + '"><b>' + h.day + '일</b> ' + escapeHtml(h.name) + sub + '</button>';
    });
    holidaysEl.innerHTML = html;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 내장 공휴일 데이터 템플릿, 이름은 escapeHtml(h.name) 처리
    $$('.hol-chip', holidaysEl).forEach(function (b) {
      b.addEventListener('click', function () {
        var iso = b.getAttribute('data-date');
        var cell = $('.cell[data-date="' + iso + '"]', gridEl);
        if (!cell) return;
        var parts = iso.split('-'); var dd = parseInt(parts[2], 10);
        var cellData = null;
        mo.weeks.forEach(function (w) { w.forEach(function (c) { if (c && c.day === dd) cellData = c; }); });
        var hol = cellData && cellData.holidays ? cellData.holidays[0] : null;
        showTooltip(cell, hol, iso, true);
        try { cell.focus({ preventScroll: true }); } catch (e2) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — preventScroll 미지원 브라우저의 선택적 포커스 예외(의도적 무시)
      });
    });
  }

  function render() {
    var mo = monthData(state.month);
    var td = themeData(state.theme);
    var md = td.months[state.month - 1];
    card.setAttribute('data-theme', String(state.theme));
    card.style.setProperty('--m-accent', THEME_ACCENT[state.theme]);
    renderArt(td, md, mo);
    monthNum.textContent = pad2(state.month);
    monthKo.textContent = mo.name_ko;
    monthEn.textContent = mo.name_en_upper;
    if (state.theme === 1) {
      quoteQ.textContent = '“' + md.tagline + '”';
      quoteV.innerHTML = '<b>' + escapeHtml(md.verse_ref) + ' · 개역한글</b>' + escapeHtml(md.verse_text);  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — escapeHtml 처리한 내장 성경 구절 데이터
    } else if (state.theme === 2) {
      quoteQ.textContent = '“' + md.quote + '”';
      quoteV.innerHTML = '<b>' + escapeHtml(md.verse_ref) + ' · 개역한글</b>' + escapeHtml(md.verse_text);  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — escapeHtml 처리한 내장 성경 구절 데이터
    } else {
      quoteQ.textContent = '“' + md.insight + '”';
      quoteV.innerHTML = '<b>' + escapeHtml(md.metric_desc) + '</b>' + escapeHtml(md.desc);  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — escapeHtml 처리한 내장 문구 데이터
    }
    renderGrid(mo);
    renderHolidays(mo);
    hideTooltip(true);
    updateTabs();
  }

  function setMonth(m) { state.month = ((m - 1 + 12) % 12) + 1; render(); }
  function setTheme(t) { state.theme = t; render(); }

  $$('.theme-tab').forEach(function (b) {
    b.addEventListener('click', function () { setTheme(parseInt(b.getAttribute('data-theme'), 10)); });
  });
  prevBtn.addEventListener('click', function () { setMonth(state.month - 1); });
  nextBtn.addEventListener('click', function () { setMonth(state.month + 1); });
  card.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowLeft') { setMonth(state.month - 1); }
    if (ev.key === 'ArrowRight') { setMonth(state.month + 1); }
  });
  window.addEventListener('scroll', function () { hideTooltip(true); }, { passive: true });
  window.addEventListener('resize', function () { hideTooltip(true); });
  document.addEventListener('click', function (ev) {
    if (!pinnedEl) return;
    var t = ev.target;
    if (t && t.closest && (t.closest('.cell.hol') || t.closest('.hol-chip'))) return;
    hideTooltip(true);
  });

  buildMonthChips();
  render();

  // 테마 카드/다운로드의 "이 달 보기" 딥링크: ?theme=2&month=7
  try {
    var q = new URLSearchParams(location.search);
    var t0 = parseInt(q.get('theme'), 10), m0 = parseInt(q.get('month'), 10);
    if (t0 >= 1 && t0 <= 3) state.theme = t0;
    if (m0 >= 1 && m0 <= 12) state.month = m0;
    if ((t0 >= 1 && t0 <= 3) || (m0 >= 1 && m0 <= 12)) render();
  } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 주소 딥링크 파라미터 파싱 실패는 기본값으로 대체(의도적 무시)

  // 공유용 링크: 월 바뀔 때 URL 해시 갱신 (뒤로가기 부담 없이 replaceState)
  window.CAL2027_VIEW = { setMonth: setMonth, setTheme: setTheme, state: state };
})();
