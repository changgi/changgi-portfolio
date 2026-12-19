/*! b2b.js — B2B 홍보 허브 부품 (2026-12-19)
 *
 * index.html · /services/index.html 에서만 부른다.
 *   1. 상단 내비 '더 보기' (<details class="nav-more">) — 바깥 클릭·ESC·링크 클릭·스크롤에 닫기,
 *      767px 이하에서는 fixed로 화면 안에 앉힌다(가로 넘침 0).
 *   2. 1분 의뢰 폼 (#b2bForm) — 서버 없이 이 브라우저에서만:
 *        ① 이메일 — mailto:warpies@gmail.com 본문 자동 완성
 *        ② 내용 복사 + 카톡 @lecture_qna 열기
 *   3. 언어 전환(data-lang)에 맞춰 data-ph-ko / data-ph-en placeholder 교체.
 * 외부 요청 0 · 저장 0.
 */
(function () {
  'use strict';
  var doc = document.documentElement;

  function curLang() {
    var l = (doc.getAttribute('data-lang') || doc.getAttribute('lang') || 'ko').slice(0, 2);
    return l === 'en' ? 'en' : 'ko';
  }

  /* ── 1. 상단 내비: 더 보기 ───────────────────────────── */
  var more = document.querySelector('.nav-more');
  if (more) {
    var summary = more.querySelector('summary');
    var menu = more.querySelector('.nav-more-menu');
    var narrow = function () {
      return window.matchMedia && window.matchMedia('(max-width: 767px)').matches;
    };
    var placeMenu = function () {
      if (!more.open || !menu) return;
      /* .nav 는 좁은 화면에서 가로 스크롤(overflow-x:auto) 안이라 absolute 로는 잘린다.
         열려 있는 동안만 position:fixed 로 화면 안에 앉힌다 — 가로 넘침 0. */
      var r = summary.getBoundingClientRect();
      var vw = window.innerWidth;
      var w = Math.min(460, vw - 24);
      menu.style.position = 'fixed';
      menu.style.width = w + 'px';
      menu.style.right = 'auto';
      menu.style.left = Math.max(12, Math.min(r.right - w, vw - w - 12)) + 'px';
      menu.style.top = Math.round(r.bottom + 6) + 'px';
    };
    more.addEventListener('toggle', placeMenu);
    document.addEventListener('click', function (e) {
      if (more.open && !more.contains(e.target)) more.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && more.open) {
        more.open = false;
        if (summary) summary.focus();
      }
    });
    if (menu) {
      menu.addEventListener('click', function (e) {
        var t = e.target;
        while (t && t !== menu) {
          if (t.tagName === 'A') { more.open = false; return; }
          t = t.parentNode;
        }
      });
    }
    window.addEventListener('resize', function () {
      if (more.open) placeMenu();
    });
    window.addEventListener('scroll', function () {
      if (more.open) more.open = false;
    }, { passive: true });
  }

  /* ── 2. 언어별 placeholder ───────────────────────────── */
  function applyPlaceholders() {
    var lang = curLang();
    var els = document.querySelectorAll('[data-ph-ko]');
    for (var i = 0; i < els.length; i++) {
      var v = els[i].getAttribute('data-ph-' + lang);
      if (v) els[i].setAttribute('placeholder', v);
    }
  }
  applyPlaceholders();
  if (window.MutationObserver) {
    new MutationObserver(applyPlaceholders).observe(doc, { attributes: true, attributeFilter: ['data-lang', 'lang'] });
  }

  /* ── 3. 1분 의뢰 폼 ───────────────────────────────────── */
  var form = document.getElementById('b2bForm');
  if (!form) return;

  var MAIL = 'warpies@gmail.com';
  var KAKAO = 'https://pf.kakao.com/_wtexmX/chat';
  var org = document.getElementById('b2bOrg');
  var name = document.getElementById('b2bName');
  var date = document.getElementById('b2bDate');
  var people = document.getElementById('b2bPeople');
  var note = document.getElementById('b2bNote');
  var mailBtn = document.getElementById('b2bMail');
  var copyBtn = document.getElementById('b2bCopyKakao');
  var statusEl = document.getElementById('b2bStatus');
  var AREAS = {
    lecture: { ko: 'AI 특강', en: 'AI lecture' },
    harness: { ko: '0B 하네스 구축', en: 'Zero-byte harness build' },
    audit: { ko: 'NextSAST 보안 진단', en: 'NextSAST security audit' }
  };
  var MSG = {
    ko: {
      orgReq: '기관명을 먼저 적어 주세요.',
      mailOpened: '메일 앱이 열렸어요. 보내기를 누르면 접수됩니다.',
      copied: '문의 내용을 복사했어요. 열린 카톡 채팅(@lecture_qna)에 붙여 넣어 보내세요.',
      copyFail: '복사가 되지 않았어요. 직접 선택해 복사해 주세요.',
      discuss: '(협의)'
    },
    en: {
      orgReq: 'Please enter the organisation first.',
      mailOpened: 'Your mail app is opening. Press send to finish the enquiry.',
      copied: 'Copied. Paste it into the KakaoTalk chat (@lecture_qna) that just opened.',
      copyFail: 'Copy failed — please select and copy the text manually.',
      discuss: '(to discuss)'
    }
  };

  function trim(v) { return String(v || '').replace(/\s+/g, ' ').trim(); }
  function pickedAreas() {
    var out = [];
    var boxes = form.querySelectorAll('input[name="area"]:checked');
    for (var i = 0; i < boxes.length; i++) {
      var a = AREAS[boxes[i].value];
      out.push(a ? a[curLang()] : boxes[i].value);
    }
    return out;
  }
  function build() {
    var lang = curLang();
    var m = MSG[lang];
    var areas = pickedAreas();
    var L = lang === 'en'
      ? { subjHead: '[AI enquiry] ', subjOrg: 'Organisation', head: '[Lecture / advisory enquiry] — changgi.archives.ai.kr',
          org: 'Organisation', name: 'Name / title', area: 'Area', date: 'Preferred dates', people: 'Audience size',
          note: 'Note', foot: '— written with the quick enquiry form at changgi.archives.ai.kr' }
      : { subjHead: '[기관 AI 의뢰] ', subjOrg: '기관명', head: '[강의·자문 의뢰] — changgi.archives.ai.kr',
          org: '기관명', name: '담당자 성함·직함', area: '희망 영역', date: '희망 일정', people: '인원',
          note: '메모', foot: '— changgi.archives.ai.kr 1분 의뢰 폼에서 작성' };
    var subject = L.subjHead + (trim(org.value) || L.subjOrg) + (areas.length ? ' · ' + areas.join(', ') : '');
    var rows = [
      L.head, '',
      '· ' + L.org + ': ' + trim(org.value),
      '· ' + L.name + ': ' + trim(name.value),
      '· ' + L.area + ': ' + (areas.length ? areas.join(', ') : m.discuss),
      '· ' + L.date + ': ' + trim(date.value),
      '· ' + L.people + ': ' + trim(people.value)
    ];
    if (trim(note.value)) rows.push('· ' + L.note + ': ' + trim(note.value));
    rows.push('', L.foot);
    return { subject: subject, body: rows.join('\n') };
  }
  function mailHref() {
    var m = build();
    return 'mailto:' + MAIL + '?subject=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(m.body);
  }
  function refresh() {
    if (mailBtn) mailBtn.setAttribute('data-href', mailHref());
  }
  function say(t) { if (statusEl) statusEl.textContent = t; }
  function validate() {
    if (!trim(org.value)) {
      org.setAttribute('aria-invalid', 'true');
      org.focus();
      say(MSG[curLang()].orgReq);
      return false;
    }
    return true;
  }

  form.addEventListener('input', function () {
    if (org.getAttribute('aria-invalid') === 'true' && trim(org.value)) org.removeAttribute('aria-invalid');
    refresh();
  });
  form.addEventListener('change', refresh);
  refresh();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;
    var href = mailHref();
    say(MSG[curLang()].mailOpened);
    window.location.href = href;
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var m = build();
      var text = m.subject + '\n\n' + m.body;
      var lang = curLang();
      // 카톡 창은 클릭과 같은 순간에 열어 팝업 차단을 피한다
      try { window.open(KAKAO, '_blank', 'noopener'); } catch (err) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 팝업 차단 예외는 의도적으로 무시(카톡 창 열기)
      function done(ok) { say(ok ? MSG[lang].copied : MSG[lang].copyFail); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        ta.style.top = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        document.body.removeChild(ta);
        done(ok);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
      } else {
        fallback();
      }
    });
  }

  /* 시험·디버그용 — 화면에는 쓰지 않는다 */
  window.__b2bBuild = build;
})();
