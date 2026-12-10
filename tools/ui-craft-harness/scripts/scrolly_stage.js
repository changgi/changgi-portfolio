/* scrolly_stage.js — ui-craft-harness v1.4.0 스크롤리텔링 런타임 (의존성 0)
 *
 * 2026-12-10 The Straits Times 「What Singapore loses to the light」 실측을 바탕으로 만든
 * Sticky Visual Stage + Step Narrative 규격의 최소 런타임.
 *
 * 원칙
 *  1) JS 없이도 읽힌다 — 카드가 그대로 쌓여 읽히고, 스테이지는 첫 레이어만 보인다.
 *  2) 단계 판정은 IntersectionObserver 하나. scroll 핸들러로 매 프레임 계산하지 않는다(60fps).
 *  3) 스테이지 전환은 opacity/transform 만. width·height·top 애니메이션 금지.
 *  4) prefers-reduced-motion: reduce 에서는 전환 시간 0 + 스테이지 고정(카메라 이동 없음).
 *  5) 상태는 데이터 속성에만 쓴다(data-active · data-step · data-motion) — CSS가 읽는다.
 */
(function () {
  'use strict';
  var root = document.querySelector('[data-sx]');
  if (!root) return;

  var stage = root.querySelector('.sx-stage');
  var steps = Array.prototype.slice.call(root.querySelectorAll('.sx-step'));
  var layers = Array.prototype.slice.call(root.querySelectorAll('.sx-layer'));
  var annos = Array.prototype.slice.call(root.querySelectorAll('.sx-anno'));
  var status = root.querySelector('[data-sx-status]');
  var compare = root.querySelector('.sx-compare');
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function setMotion() {
    root.dataset.motion = reduce && reduce.matches ? 'reduce' : 'full';
  }
  setMotion();
  if (reduce && reduce.addEventListener) reduce.addEventListener('change', setMotion);
  else if (reduce && reduce.addListener) reduce.addListener(setMotion);

  function apply(step) {
    var i = steps.indexOf(step);
    if (i < 0) return;
    for (var k = 0; k < steps.length; k++) steps[k].dataset.active = k === i ? 'true' : 'false';

    var ids = (step.getAttribute('data-stage') || '').split(/\s+/).filter(Boolean);
    if (ids.length && stage) {
      for (var j = 0; j < layers.length; j++) {
        var on = ids.indexOf(layers[j].getAttribute('data-layer')) >= 0;
        layers[j].classList.toggle('is-on', on);
      }
      stage.dataset.step = String(i + 1);
    }
    var n = String(i + 1);
    for (var a = 0; a < annos.length; a++) {
      annos[a].classList.toggle('is-on', annos[a].getAttribute('data-step') === n);
    }
    if (compare) compare.classList.toggle('is-on', step.hasAttribute('data-compare'));
    if (status) status.textContent = (i + 1) + ' / ' + steps.length;
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) apply(e.target); });
    }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });
    steps.forEach(function (s) { io.observe(s); });
  } else {
    steps.forEach(function (s) {
      s.addEventListener('focusin', function () { apply(s); });
    });
  }

  if (compare) {
    var input = compare.querySelector('input[type="range"]');
    if (input) {
      var sync = function () {
        compare.style.setProperty('--split', input.value + '%');
        input.setAttribute('aria-valuetext', input.value + '%는 A자료, ' + (100 - input.value) + '%는 B자료');
      };
      input.addEventListener('input', sync);
      sync();
    }
  }

  if (steps[0]) apply(steps[0]);
})();
