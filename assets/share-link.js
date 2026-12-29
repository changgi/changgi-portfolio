/* share-link.js — 60점 카드·허브 목록의 「이 작품 링크 복사」 (2026-12-09)
 *
 * 복사하는 주소는 지금 화면의 언어를 그대로 담는다.
 *   전시장  https://changgi.archives.ai.kr/?lang=en#w-archive-tools
 *   허브    https://changgi.archives.ai.kr/hub/?lang=en#w-archive-tools
 * 같은 주소로 들어오면 그 카드로 스크롤하고 잠깐 테두리를 켠다(테두리는 3.2초 뒤 스스로 꺼진다).
 *
 * - 외부 요청 0 · 서버 없음 · 저장소에 개인정보를 남기지 않는다.
 * - 버튼에는 data-share-slug 만 붙이면 되고, 이름표(aria-label·title)는 지금 언어로 채운다.
 * - 클립보드 API 가 막힌 브라우저(http·구형)에서는 textarea + execCommand 로 한 번 더 시도한다.
 */
(function () {
  'use strict';

  var root = document.documentElement;

  var LABEL = {
    ko: {
      copy: '이 작품 링크 복사 — 지금 언어 그대로',
      done: '링크를 복사했습니다',
      fail: '복사하지 못했습니다 — 주소를 직접 선택해 주세요'
    },
    en: {
      copy: 'Copy a link to this work — in the language on screen',
      done: 'Link copied',
      fail: 'Could not copy — please select the address'
    }
  };

  function lang() {
    return root.getAttribute('data-lang') === 'en' ? 'en' : 'ko';
  }

  function text() {
    return LABEL[lang()];
  }

  /* 이 페이지의 주소 — index.html 은 폴더 주소로 접고, 언어를 ?lang= 로 붙인다 */
  function pageUrl(slug) {
    var path = location.pathname.replace(/index\.html$/, '');
    if (path.charAt(path.length - 1) !== '/') path = path.replace(/[^/]*$/, '');
    return location.origin + path + '?lang=' + lang() + '#w-' + slug;
  }

  function fallbackCopy(value, done) {
    var ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.setAttribute('aria-hidden', 'true');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    var ok = false;
    try {
      ta.select();
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    done(ok);
  }

  function copy(value, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(function () {
        done(true);
      }, function () {
        fallbackCopy(value, done);
      });
      return;
    }
    fallbackCopy(value, done);
  }

  var toastEl = null;
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'share-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-on');
    }, 2200);
  }

  function buttons() {
    return Array.prototype.slice.call(document.querySelectorAll('[data-share-slug]'));
  }

  /* 이름표는 화면 언어를 따라간다 — 영어 화면에 국문 aria-label 이 남지 않게 */
  function syncLabels() {
    var t = text();
    buttons().forEach(function (b) {
      b.setAttribute('aria-label', t.copy);
      b.setAttribute('title', t.copy);
    });
  }

  function cardOf(btn) {
    var el = btn;
    while (el && el !== document.body) {
      if (el.tagName === 'ARTICLE' || el.tagName === 'LI') return el;
      el = el.parentElement;
    }
    return btn;
  }

  var marked = null;
  var markTimer = null;

  function mark(card) {
    if (!card) return;
    if (marked && marked !== card) marked.classList.remove('is-share-target');
    marked = card;
    card.classList.add('is-share-target');
    clearTimeout(markTimer);
    markTimer = setTimeout(function () {
      card.classList.remove('is-share-target');
      marked = null;
    }, 3200);
  }

  /* #w-<slug> 로 들어온 공유 주소 — 그 카드로 이동하고 잠깐 표시한다 */
  function focusHash() {
    var m = (location.hash || '').match(/^#w-(.+)$/);
    if (!m) return true;
    var slug = m[1];
    var hit = null;
    buttons().forEach(function (b) {
      if (!hit && b.getAttribute('data-share-slug') === slug) hit = b;
    });
    if (!hit) return false;
    var card = cardOf(hit);
    var reduce = false;
    try {
      reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
    try {
      card.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    } catch (e) {
      card.scrollIntoView();
    }
    mark(card);
    return true;
  }

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-share-slug]') : null;
    if (!btn) return;
    e.preventDefault();
    var slug = btn.getAttribute('data-share-slug');
    copy(pageUrl(slug), function (ok) {
      if (ok) {
        btn.classList.add('is-copied');
        setTimeout(function () {
          btn.classList.remove('is-copied');
        }, 1800);
      }
      toast(text()[ok ? 'done' : 'fail']);
    });
  });

  window.addEventListener('hashchange', function () {
    focusHash();
  });

  /* 다시 그려지는 목록(허브 필터)이 카드를 새로 만들면 이름표를 다시 채운다 */
  document.addEventListener('share:refresh', function () {
    syncLabels();
    focusHash();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    syncLabels();
    /* 허브는 catalog.json 을 받은 뒤에 카드가 생긴다 — 늦게 그려져도 네 번까지 따라간다 */
    [0, 250, 900, 2000].forEach(function (ms) {
      setTimeout(function () {
        syncLabels();
        focusHash();
      }, ms);
    });
    /* 언어 단추로 화면 언어를 바꾸면 이름표도 같이 바뀐다 */
    if (window.MutationObserver) {
      new MutationObserver(syncLabels).observe(root, { attributes: true, attributeFilter: ['data-lang', 'lang'] });
    }
  }
})();
