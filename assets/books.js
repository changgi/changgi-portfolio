/* books.html — 언어 전환, 목차 아코디언 (2026.12.07) */
(function () {
  'use strict';

  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-set]'));

  function applyLang(lang) {
    var l = lang === 'en' ? 'en' : 'ko';
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang-set') === l ? 'true' : 'false');
    });
    try { localStorage.setItem('song-lang', l); } catch (e) {}
  }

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
