/* 송창기 포트폴리오 — 화면 전환 · 의뢰 초안 · 스크롤 등장 */
(function () {
  'use strict';

  var root = document.documentElement;
  var MAIL = 'warpies@gmail.com';

  /* ── 테마 ────────────────────────────── */
  var toggle = document.getElementById('themeToggle');
  try {
    var saved = localStorage.getItem('song-theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}
  function syncTheme() {
    var light = root.getAttribute('data-theme') === 'light';
    toggle.setAttribute('aria-pressed', String(light));
    toggle.setAttribute('aria-label', light ? '어두운 화면으로 전환' : '밝은 화면으로 전환');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#f4efe5' : '#14110f');
  }
  syncTheme();
  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('song-theme', next); } catch (e) {}
    syncTheme();
  });

  /* ── 의뢰 초안 ───────────────────────── */
  var draft = document.getElementById('draft');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var note = document.getElementById('copyNote');
  var topic = '';

  function body() {
    var line = topic || '(분야를 고르거나 직접 적어 주세요)';
    return [
      '안녕하세요, 송창기 연구사님.',
      '',
      '○ 기관/회사: ',
      '○ 성함 / 연락처: ',
      '',
      '· 의뢰 분야: ' + line,
      '· 대상 / 인원: ',
      '· 희망 일정: ',
      '· 예산 범위: ',
      '',
      '지금 상황:',
      '',
      '',
      '기대하는 결과:',
      '',
      '',
      '위 내용으로 상담 가능할지 회신 부탁드립니다.',
      '감사합니다.',
      '',
      '드림'
    ].join('\n');
  }

  function render() {
    draft.value = body();
  }
  render();

  function pick(chip) {
    chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    chip.setAttribute('aria-pressed', 'true');
    topic = chip.getAttribute('data-topic');
    render();
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var picked = chip.getAttribute('data-topic');
      if (chip.getAttribute('aria-pressed') === 'true') {
        chip.setAttribute('aria-pressed', 'false');
        topic = '';
        render();
      } else {
        pick(chip);
      }
      draft.focus({ preventScroll: true });
    });
  });

  /* 의뢰 분야 카드의 "이 분야로 의뢰하기" → 해당 분야 선택 후 의뢰 섹션으로 */
  Array.prototype.slice.call(document.querySelectorAll('.offer-cta')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var want = btn.getAttribute('data-topic');
      var target = chips.filter(function (c) { return c.getAttribute('data-topic') === want; })[0];
      if (target) pick(target);
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { draft.focus({ preventScroll: true }); }, 550);
    });
  });

  function subject() {
    return '[의뢰] ' + (topic || '강의·자문 문의') + ' — 송창기 연구사님께';
  }

  document.getElementById('sendMail').addEventListener('click', function () {
    var href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject()) +
      '&body=' + encodeURIComponent(draft.value);
    window.location.href = href;
    flash('메일 앱을 엽니다');
  });

  document.getElementById('copyDraft').addEventListener('click', function () {
    var text = 'To: ' + MAIL + '\nSubject: ' + subject() + '\n\n' + draft.value;
    function done() { flash('초안을 복사했습니다'); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
    function fallback() {
      draft.select();
      try { document.execCommand('copy'); done(); } catch (e) { flash('직접 복사해 주세요'); }
    }
  });

  var noteTimer;
  function flash(msg) {
    note.textContent = msg;
    note.classList.add('on');
    clearTimeout(noteTimer);
    noteTimer = setTimeout(function () { note.classList.remove('on'); }, 2400);
  }

  /* ── 스크롤 등장 ─────────────────────── */
  var targets = document.querySelectorAll(
    '.sec-head, .case, .offer, .steps li, .timeline li, .talks li, .repo, .doc-card, .gallery figure, .composer'
  );
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }
})();
