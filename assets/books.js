/* books.html — 언어 전환, 목차 아코디언 (2026.12.07) */
(function () {
  'use strict';

  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-set]'));

  var META = {
    ko: {
      title: '저서 15종·24권 2,446쪽 — 한 장씩 미리 읽기 · 송창기',
      desc: '송창기의 저서 15종 24권 2,446쪽 가운데 수록 11종 19권 1,712쪽의 전체 차례와 책 소개, 책마다 그대로 옮긴 무료 미리보기, 그리고 판매 중인 11종(부크크 국문 5권·Amazon 영문 6권)의 서점 링크. 고문서 교양서부터 망분리 AI 실무서·금융 컴플라이언스·MCP 아카이브, 압화 표본과 시 23편, 12.18 영문 신간 2종, 12.25 신간 4종(같은 탐지, 25배 빠른 코어·Same Findings, 25× Faster · 같은 응답, 81배 빠른 기동·Same Answers, 81× Faster to Start)까지.'
    },
    en: {
      title: 'Fifteen titles in 24 volumes, 2,446 pages — read a page at a time · Song Chang-gi',
      desc: 'Of Changgi Song’s fifteen titles in twenty-four volumes (2,446 pages), 11 titles in 19 volumes (1,712 pages) are included here with full contents, an introduction and a free preview copied from the typeset manuscripts, plus store links for the 11 titles on sale (five Korean paperbacks at Bookkku, six English titles on Amazon). From an old-document history to an air-gapped AI handbook, finance compliance, an archive MCP, pressed leaves and 23 poems, two English titles of 18 December and four titles completed on 25 December.'
    }
  };

  function applyLang(lang, opts) {
    var l = lang === 'en' ? 'en' : 'ko';
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang-set') === l ? 'true' : 'false');
    });
    /* 제목·설명도 화면 언어를 따라간다 — 영어 화면의 탭 이름이 국문으로 남지 않게 */
    document.title = META[l].title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', META[l].desc);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', META[l].title);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', META[l].desc);
    var ogl = document.querySelector('meta[property="og:locale"]');
    if (ogl) ogl.setAttribute('content', l === 'en' ? 'en_US' : 'ko_KR');
    if (!opts || opts.store !== false) {
      try { localStorage.setItem('song-lang', l); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
      /* 직접 고른 언어를 URL 에도 남긴다 — 해외에서도 링크·북마크가 같은 언어로 열린다 */
      try {
        var u = new URL(location.href);
        u.searchParams.set('lang', l);
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    }
  }

  /* ?lang=en 으로 들어왔을 때 단추 상태·탭 이름도 그 언어로 맞춘다 */
  applyLang(root.getAttribute('data-lang') === 'en' ? 'en' : 'ko', { store: false });

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      applyLang(b.getAttribute('data-lang-set'));
    });
  });

  /* #rail-b6 처럼 책의 차례를 가리키는 주소로 들어오면 그 차례를 펼친다 */
  function openRailFromHash() {
    var m = (location.hash || '').match(/^#rail-b(\d+)$/);
    if (!m) return;
    var d = document.getElementById('rail-b' + m[1]);
    if (d) d.setAttribute('open', '');
  }
  openRailFromHash();
  window.addEventListener('hashchange', openRailFromHash);

  /* 그림이 늦게 앉으면서 해시 위치가 밀리는 것을 되잡는다 — #b6-read 로 들어왔을 때.
     부드러운 이동(html scroll-behavior)을 잠깐 끄고 정확한 자리로 앉힌다. */
  window.addEventListener('load', function () {
    var id = (location.hash || '').slice(1);
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.scrollY - 92;
    if (Math.abs(window.scrollY - y) < 8) return;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
    root.style.scrollBehavior = prev;
  });

  /* 넓은 화면에서는 첫 책의 차례를 펼쳐 둔다 — 좁은 화면은 접힌 채로 둔다 */
  var books = Array.prototype.slice.call(document.querySelectorAll('.rail-book'));
  var wide = window.matchMedia('(min-width: 1101px)').matches;
  if (wide && books.length && !document.querySelector('.rail-book[open]')) {
    books[0].setAttribute('open', '');
  }

  /* 한 번에 한 책의 차례만 — 목차가 길어서 아코디언으로 둔다 */
  books.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      books.forEach(function (o) { if (o !== d) o.removeAttribute('open'); });
    });
  });
}());
