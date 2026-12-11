/* books.html — 언어 전환, 목차 아코디언 (2026.12.07) */
(function () {
  'use strict';

  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-set]'));

  var META = {
    ko: {
      title: '저서 5종·10권 — 한 장씩 미리 읽기 · 송창기',
      desc: '한국어판과 영문판 다섯 종, 열 권 862쪽(12.11 압화 장식 개정판). 책마다 한 장을 그대로 펼쳐 읽고, 차례와 원문·번역·해설의 출처까지 확인할 수 있습니다.'
    },
    en: {
      title: 'Five titles, ten volumes — read a page at a time · Song Chang-gi',
      desc: 'Five titles in Korean and English, ten volumes and 862 pages (11 December 2026 editions, with pressed-leaf ornaments). Read a spread from each book, with its table of contents and the sources behind every transcription and translation.'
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
      try { localStorage.setItem('song-lang', l); } catch (e) {}
      /* 직접 고른 언어를 URL 에도 남긴다 — 해외에서도 링크·북마크가 같은 언어로 열린다 */
      try {
        var u = new URL(location.href);
        u.searchParams.set('lang', l);
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch (e) {}
    }
  }

  /* ?lang=en 으로 들어왔을 때 단추 상태·탭 이름도 그 언어로 맞춘다 */
  applyLang(root.getAttribute('data-lang') === 'en' ? 'en' : 'ko', { store: false });

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      applyLang(b.getAttribute('data-lang-set'));
    });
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
