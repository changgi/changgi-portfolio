/* nature-archive.js — 압화 표본 특별전
   · 표본 뒤집기(앞·뒷면 3D 플립)
   · 한·영 전환(다른 면과 같은 song-lang 키)
   · 스크롤 등장(움직임을 줄이려는 설정에서는 켜지 않음) */
(function () {
  'use strict';

  /* ── 언어 ─────────────────────────────── */
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-set]'));
  var root = document.documentElement;

  function setLang(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang-set') === l ? 'true' : 'false');
    });
    try { localStorage.setItem('song-lang', l); } catch (e) {}
  }
  buttons.forEach(function (b) {
    b.setAttribute('aria-pressed', b.getAttribute('data-lang-set') === (root.getAttribute('data-lang') || 'ko') ? 'true' : 'false');
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-set')); });
  });

  /* ── 뒤집기 ───────────────────────────── */
  var plates = Array.prototype.slice.call(document.querySelectorAll('[data-plate]'));
  plates.forEach(function (plate) {
    var btn = plate.querySelector('[data-flip]');
    if (!btn) return;
    function toggle() {
      var back = plate.classList.toggle('is-back');
      btn.setAttribute('aria-pressed', back ? 'true' : 'false');
      var ko = btn.querySelector('.i-ko'), en = btn.querySelector('.i-en');
      if (ko) ko.textContent = back ? '앞면 보기' : '뒤집기';
      if (en) en.textContent = back ? 'Show front' : 'Turn over';
    }
    btn.addEventListener('click', toggle);
    var box = plate.querySelector('.flipbox');
    if (box) {
      box.addEventListener('click', function (e) {
        if (e.target.closest('button')) return;
        toggle();
      });
      box.style.cursor = 'pointer';
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', '표본 뒤집기');
      box.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    }
  });

  /* ── 등장 ─────────────────────────────── */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = Array.prototype.slice.call(document.querySelectorAll('.sec .sec-head, .plate, .step, .shot, .poem, .prose, .openbox'));
  if (!reduce && 'IntersectionObserver' in window) {
    targets.forEach(function (el) { el.classList.add('rise'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }
})();
