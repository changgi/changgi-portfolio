/*! hub-nav.js v1.0 — 송창기 공통 전환 배너 (2026-12-19)
 *
 * 앱과 포트폴리오 허브 페이지 하단에 한 줄로 붙입니다.
 *   <script src="https://changgi.archives.ai.kr/assets/hub-nav.js" defer></script>
 *
 * 옵션 (script 태그 속성)
 *   data-hub-banner="off"    이 페이지에는 붙이지 않음
 *   data-lang="ko|en"        언어 고정 — 없으면 <html data-lang> → <html lang> → ko
 *   data-slot="#id"          이 요소 안에 배너를 넣음 — 없으면 <footer> 앞, 그것도 없으면 body 끝
 *   data-exclude="id,id"     빼고 싶은 항목 (services · zero-leak · korea-archive-43 · contact)
 *
 * 4개 목적지
 *   1. 송창기 포트폴리오 · 서비스 안내 — https://changgi.archives.ai.kr/services/
 *   2. Zero-Leak AI Guard (Chrome 확장) — Chrome 웹 스토어
 *   3. Korea Archive 43 — https://korea.archives.ai.kr/
 *   4. 강의·자문 문의 — 카카오톡 채널 @lecture_qna
 *
 * · 외부 요청 0 — 스타일·문구를 이 파일에 내장 (망분리·오프라인에서도 동작)
 * · 다크/라이트 — html[data-theme] 우선, 없으면 prefers-color-scheme
 * · KO/EN — <html data-lang>·<html lang> 변화를 감지해 다시 그림
 * · 44px 터치, 390px 2열, prefers-reduced-motion 대응
 */
(function () {
  'use strict';
  if (window.__hubBannerLoaded) return;
  window.__hubBannerLoaded = true;

  var script = document.currentScript || (function () {
    var s = document.getElementsByTagName('script');
    return s[s.length - 1];
  })();
  var off = (script && script.getAttribute('data-hub-banner')) === 'off' ||
            document.documentElement.getAttribute('data-hub-banner') === 'off';
  if (off) return;

  var BASE = 'https://changgi.archives.ai.kr/';
  var KAKAO = 'https://pf.kakao.com/_wtexmX/chat';
  var CWS = 'https://chromewebstore.google.com/detail/kiabeiceafhgbcpaaajammnglaedepfb';
  var KA43 = 'https://korea.archives.ai.kr/';

  /* [id, href, external, 한국어 제목, English title, 한국어 설명, English description, 한국어 CTA, English CTA] */
  var ITEMS = [
    ['services', BASE + 'services/', false,
      '서비스 안내', 'Services & pricing',
      '기관·기업 AI 특강 · 망분리 하네스 구축 · 소스코드 보안 진단',
      'AI training, air-gapped harness build, source-code audit',
      '상품·견적 보기', 'See services'],
    ['zero-leak', CWS, true,
      'Zero-Leak AI Guard', 'Zero-Leak AI Guard',
      'Chrome 확장 · AI 입력창 민감정보 차단 · 외부 전송 0바이트',
      'Chrome extension · keeps sensitive data out of AI prompts · 0 bytes sent',
      'Chrome 웹 스토어', 'Chrome Web Store'],
    ['korea-archive-43', KA43, true,
      'Korea Archive 43', 'Korea Archive 43',
      '8개국 43채널 기록관 통합 검색',
      '43 record channels across 8 countries',
      '검색 열기', 'Open search'],
    ['contact', KAKAO, true,
      '강의·자문 문의', 'Lecture & advisory',
      '카톡 @lecture_qna · warpies@gmail.com',
      'KakaoTalk @lecture_qna · warpies@gmail.com',
      '카톡으로 문의', 'Ask on KakaoTalk']
  ];

  var fixedLang = (script && script.getAttribute('data-lang')) || '';
  var exclude = (script && script.getAttribute('data-exclude')) || '';
  var skip = {};
  exclude.split(',').forEach(function (k) { if (k.trim()) skip[k.trim()] = true; });

  function pickLang() {
    if (fixedLang === 'ko' || fixedLang === 'en') return fixedLang;
    var a = (document.documentElement.getAttribute('data-lang') || '').slice(0, 2);
    if (a === 'en' || a === 'ko') return a;
    var l = (document.documentElement.getAttribute('lang') || '').slice(0, 2);
    return l === 'en' ? 'en' : 'ko';
  }

  var css = [
    '#hub-banner{--hb-bg:#14110f;--hb-card:#1c1815;--hb-ink:#f2ecdf;--hb-ink2:#d8cebd;--hb-muted:#aa9f8c;',
    '--hb-gold:#e6bd72;--hb-gold2:#c99b4f;--hb-line:rgba(230,189,114,.24);--hb-line2:rgba(242,236,223,.12);',
    'position:relative;z-index:1;display:block;margin:0;padding:clamp(24px,3.4vw,40px) 0 calc(clamp(24px,3.4vw,40px) + env(safe-area-inset-bottom));',
    'background:var(--hb-bg);color:var(--hb-ink);border-top:1px solid var(--hb-line);',
    'font-family:"Noto Sans KR",system-ui,-apple-system,"Segoe UI","Malgun Gothic",sans-serif;font-size:14px;line-height:1.55;',
    'letter-spacing:-.003em;text-align:left;-webkit-font-smoothing:antialiased}',
    '@media (prefers-color-scheme:light){#hub-banner{--hb-bg:#f4eee3;--hb-card:#fffdf8;--hb-ink:#1c1813;--hb-ink2:#3a342b;--hb-muted:#5d5548;',
    '--hb-gold:#7d5a20;--hb-gold2:#8a6528;--hb-line:rgba(125,90,32,.28);--hb-line2:rgba(28,24,19,.12)}}',
    'html[data-theme="dark"] #hub-banner{--hb-bg:#14110f;--hb-card:#1c1815;--hb-ink:#f2ecdf;--hb-ink2:#d8cebd;--hb-muted:#aa9f8c;',
    '--hb-gold:#e6bd72;--hb-gold2:#c99b4f;--hb-line:rgba(230,189,114,.24);--hb-line2:rgba(242,236,223,.12)}',
    'html[data-theme="light"] #hub-banner{--hb-bg:#f4eee3;--hb-card:#fffdf8;--hb-ink:#1c1813;--hb-ink2:#3a342b;--hb-muted:#5d5548;',
    '--hb-gold:#7d5a20;--hb-gold2:#8a6528;--hb-line:rgba(125,90,32,.28);--hb-line2:rgba(28,24,19,.12)}',
    '#hub-banner *,#hub-banner *::before,#hub-banner *::after{box-sizing:border-box}',
    '#hub-banner .hb-wrap{max-width:1180px;margin:0 auto;padding:0 clamp(16px,4vw,40px)}',
    '#hub-banner .hb-head{margin:0 0 16px}',
    '#hub-banner .hb-kicker{margin:0 0 8px;padding:0;font:600 10.5px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;',
    'letter-spacing:.2em;text-transform:uppercase;color:var(--hb-gold)}',
    '#hub-banner .hb-title{margin:0;padding:0;font:600 clamp(18px,2vw,24px)/1.28 "Noto Serif KR","Times New Roman",Georgia,serif;',
    'letter-spacing:-.015em;color:var(--hb-ink);border:0;background:none;text-transform:none}',
    '#hub-banner .hb-list{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}',
    '#hub-banner .hb-list li{margin:0;padding:0;list-style:none}',
    '#hub-banner a.hb-card{display:flex;flex-direction:column;gap:5px;min-height:44px;height:100%;padding:14px 14px 12px;',
    'background:var(--hb-card);border:1px solid var(--hb-line2);border-radius:2px;text-decoration:none;color:var(--hb-ink);',
    'transition:border-color .22s ease,transform .22s ease}',
    '#hub-banner a.hb-card:hover{border-color:var(--hb-gold);transform:translateY(-2px)}',
    '#hub-banner a.hb-card:focus-visible{outline:2px solid var(--hb-gold);outline-offset:2px}',
    '#hub-banner .hb-eyebrow{font:600 10px/1.3 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.16em;color:var(--hb-gold)}',
    '#hub-banner .hb-name{font:600 15px/1.35 "Noto Serif KR","Times New Roman",Georgia,serif;letter-spacing:-.01em;color:var(--hb-ink)}',
    '#hub-banner .hb-desc{font-size:12.5px;line-height:1.55;color:var(--hb-muted);word-break:keep-all}',
    '#hub-banner .hb-cta{margin-top:auto;padding-top:8px;font:600 12px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;',
    'letter-spacing:.02em;color:var(--hb-gold)}',
    '#hub-banner a.hb-card:hover .hb-cta{color:var(--hb-gold2)}',
    '@media (max-width:900px){#hub-banner .hb-list{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    '@media (max-width:480px){#hub-banner .hb-list{grid-template-columns:1fr}#hub-banner .hb-desc{font-size:12.5px}}',
    '@media (prefers-reduced-motion:reduce){#hub-banner a.hb-card{transition:none}#hub-banner a.hb-card:hover{transform:none}}'
  ].join('');

  function build() {
    if (document.getElementById('hub-banner')) return;

    var style = document.createElement('style');
    style.id = 'hub-banner-style';
    style.textContent = css;
    document.head.appendChild(style);

    var section = document.createElement('section');
    section.id = 'hub-banner';
    section.setAttribute('role', 'contentinfo');
    section.setAttribute('aria-label', '송창기 포트폴리오 · 서비스 안내');

    var wrap = document.createElement('div');
    wrap.className = 'hb-wrap';
    var head = document.createElement('div');
    head.className = 'hb-head';
    var kicker = document.createElement('p');
    kicker.className = 'hb-kicker';
    var title = document.createElement('h2');
    title.className = 'hb-title';
    head.appendChild(kicker);
    head.appendChild(title);
    var list = document.createElement('ul');
    list.className = 'hb-list';

    var cards = [];
    ITEMS.forEach(function (it, i) {
      if (skip[it[0]]) return;
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'hb-card';
      a.href = it[1];
      if (it[2]) { a.target = '_blank'; a.rel = 'noopener'; }
      a.setAttribute('data-hb', it[0]);
      var eb = document.createElement('span');
      eb.className = 'hb-eyebrow';
      eb.textContent = ('0' + (i + 1)).slice(-2) + ' · ' + it[0].toUpperCase();
      var nm = document.createElement('span');
      nm.className = 'hb-name';
      var ds = document.createElement('span');
      ds.className = 'hb-desc';
      var ct = document.createElement('span');
      ct.className = 'hb-cta';
      a.appendChild(eb); a.appendChild(nm); a.appendChild(ds); a.appendChild(ct);
      li.appendChild(a);
      list.appendChild(li);
      cards.push({ nm: nm, ds: ds, ct: ct, it: it });
    });

    wrap.appendChild(head);
    wrap.appendChild(list);
    section.appendChild(wrap);

    function applyLang() {
      var lang = pickLang();
      title.textContent = lang === 'en' ? 'More from Song Chang-gi' : '송창기 — 서비스 · 도구 · 문의';
      section.setAttribute('aria-label', lang === 'en' ? 'Song Chang-gi — portfolio, services and enquiries' : '송창기 포트폴리오 · 서비스 안내');
      cards.forEach(function (c) {
        var it = c.it;
        c.nm.textContent = lang === 'en' ? it[4] : it[3];
        c.ds.textContent = lang === 'en' ? it[6] : it[5];
        c.ct.textContent = (lang === 'en' ? it[8] : it[7]) + ' →';
      });
    }
    applyLang();

    var slotSel = script && script.getAttribute('data-slot');
    var slot = slotSel ? document.querySelector(slotSel) : null;
    if (slot) {
      slot.appendChild(section);
    } else {
      /* 페이지 안에 박힌 작은 <footer>(예: intro-foot)를 피하고, 바깥 문서 푸터를 고른다 */
      var foot = document.querySelector('footer.site-foot') || document.querySelector('footer.foot');
      if (!foot) {
        var allFoot = document.querySelectorAll('footer');
        foot = allFoot.length ? allFoot[allFoot.length - 1] : null;
      }
      if (foot && foot.parentNode) foot.parentNode.insertBefore(section, foot);
      else document.body.appendChild(section);
    }

    if (window.MutationObserver) {
      new MutationObserver(applyLang).observe(document.documentElement, {
        attributes: true, attributeFilter: ['data-lang', 'lang', 'data-theme']
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
