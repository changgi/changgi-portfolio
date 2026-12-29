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
    try { localStorage.setItem('song-lang', l); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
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

  /* ── 2.5D 릴스 — 화면에 들어오면 재생, 눌러서 멈춤(움직임 최소화 설정이면 재생하지 않는다) ── */
  var reel = document.querySelector('.reel-player');
  var reelBtn = document.querySelector('[data-reel-toggle]');
  if (reel && reelBtn) {
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var setLabel = function (playing) {
      reelBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      var ko = reelBtn.querySelector('.i-ko'), en = reelBtn.querySelector('.i-en');
      if (ko) ko.textContent = playing ? '일시정지' : '릴스 재생';
      if (en) en.textContent = playing ? 'Pause' : 'Play the reel';
    };
    var play = function () {
      var p = reel.play();
      if (p && p.catch) p.catch(function () { setLabel(false); });
      setLabel(true);
    };
    var pause = function () { reel.pause(); setLabel(false); };
    var toggleReel = function () { reel.paused ? play() : pause(); };

    if (reduceMotion) {
      reelBtn.hidden = true;                 /* 움직임을 줄이려는 설정: 기본 컨트롤만 남긴다 */
      setLabel(false);
    } else {
      reel.removeAttribute('controls');      /* 스크립트가 살아 있을 때만 직접 그리는 컨트롤 */
      reelBtn.hidden = false;
      setLabel(false);
      reel.addEventListener('click', toggleReel);
      reelBtn.addEventListener('click', function (e) { e.stopPropagation(); toggleReel(); });
      reel.addEventListener('play', function () { setLabel(true); });
      reel.addEventListener('pause', function () { setLabel(false); });
      if ('IntersectionObserver' in window) {
        var vio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting && en.intersectionRatio > 0.45) { if (reel.paused) play(); }
            else if (!en.isIntersecting && !reel.paused) { pause(); }
          });
        }, { threshold: [0, 0.45, 0.9] });
        vio.observe(reel);
      }
    }
  }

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
