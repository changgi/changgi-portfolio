/* 히어로 레이어 (2026.12.20) — 포인터 패럴랙스 + 숫자 카운트업
   · 포인터 패럴랙스: 굵은 포인터(pointer:fine)이고 모션 최소화가 아닐 때만.
     등록한 리스너가 없으면 --px/--py가 0으로 남아 정지 상태다.
   · 카운트업: .hero .facts dd b (228·690·0·43) 와 .hero .hv-count b (228).
     목표값은 마크업의 원래 글자를 읽고, 끝나면 원래 글자 그대로 되돌린다.
     모션 최소화면 건드리지 않는다 (마크업 값이 그대로 최종값). */
(function () {
  'use strict';
  var hero = document.querySelector('.hero');
  if (!hero) return;

  var reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fineMq = window.matchMedia('(pointer: fine)');

  /* ── 포인터 패럴랙스 ── */
  var tx = 0, ty = 0, ticking = false;
  function apply() {
    ticking = false;
    hero.style.setProperty('--px', tx.toFixed(3));
    hero.style.setProperty('--py', ty.toFixed(3));
  }
  function onMove(e) {
    var r = hero.getBoundingClientRect();
    if (!r.width || !r.height) return;
    tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    if (!ticking) { ticking = true; requestAnimationFrame(apply); }
  }
  function onLeave() {
    tx = 0; ty = 0;
    if (!ticking) { ticking = true; requestAnimationFrame(apply); }
  }
  var parallaxOn = false;
  function syncParallax() {
    var want = fineMq.matches && !reduceMq.matches;
    if (want && !parallaxOn) {
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
    } else if (!want && parallaxOn) {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      onLeave();
    }
    parallaxOn = want;
  }
  syncParallax();
  if (fineMq.addEventListener) fineMq.addEventListener('change', syncParallax);
  else if (fineMq.addListener) fineMq.addListener(syncParallax);
  if (reduceMq.addEventListener) reduceMq.addEventListener('change', syncParallax);
  else if (reduceMq.addListener) reduceMq.addListener(syncParallax);

  /* ── 숫자 카운트업 ── */
  var counters = [].slice.call(document.querySelectorAll('.hero .facts dd b, .hero .hv-count b'))
    .map(function (el) {
      var raw = el.textContent.trim();
      var target = parseInt(raw.replace(/[^0-9]/g, ''), 10);
      return { el: el, raw: raw, target: isNaN(target) ? null : target, done: false };
    })
    .filter(function (c) { return c.target !== null; });

  function land(c) {
    if (c.done) return;
    c.done = true;
    c.el.textContent = c.raw;
  }

  function runCounters() {
    if (reduceMq.matches) { counters.forEach(land); return; }
    var live = counters.filter(function (c) { return c.target > 0; });
    counters.forEach(function (c) { if (c.target === 0) c.el.textContent = c.raw; });
    live.forEach(function (c) { c.el.textContent = '0'; });
    var t0 = null, dur = 1400;
    function tick(now) {
      if (t0 === null) t0 = now;
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      live.forEach(function (c) {
        if (p < 1) c.el.textContent = String(Math.round(c.target * e));
        else land(c);
      });
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function startWhenVisible() {
    var fired = false;
    function go() { if (fired) return; fired = true; runCounters(); }
    if (!('IntersectionObserver' in window)) {
      if (document.readyState === 'complete') setTimeout(go, 300);
      else window.addEventListener('load', function () { setTimeout(go, 300); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (en) { return en.isIntersecting; })) {
        io.disconnect();
        setTimeout(go, 380);
      }
    }, { threshold: 0.05 });
    io.observe(hero);
  }
  startWhenVisible();
})();
