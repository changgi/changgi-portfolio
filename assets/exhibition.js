/* books-exhibition.html — 언어 전환 · 독자 질문 보드 (2026.12.07)
   질문은 브라우저 저장소에만 남는다. 서버로 보내지 않는다. */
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
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang-set')); });
  });

  /* ── 독자 질문 보드 ─────────────────────────────── */
  var KEY = 'song-ex-questions';
  var form = document.getElementById('qForm');
  var list = document.getElementById('qList');
  var empty = document.getElementById('qEmpty');
  var status = document.getElementById('qStatus');
  if (!form || !list) return;

  function lang() { return root.getAttribute('data-lang') === 'en' ? 'en' : 'ko'; }
  function text(ko, en) { return lang() === 'en' ? en : ko; }

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function write(arr) {
    try { localStorage.setItem(KEY, JSON.stringify(arr.slice(-40))); } catch (e) {}
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function render() {
    var items = read();
    list.textContent = '';
    items.forEach(function (q) {
      var li = document.createElement('li');
      li.className = 'q-card';

      var name = document.createElement('b');
      name.textContent = q.name || text('익명의 독자', 'Anonymous reader');

      var time = document.createElement('time');
      time.dateTime = new Date(q.at).toISOString();
      time.textContent = stamp(q.at);

      var p = document.createElement('p');
      p.textContent = q.text;

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'q-del';
      del.setAttribute('aria-label', text('질문 삭제', 'Delete question'));
      del.textContent = '✕';
      del.addEventListener('click', function () {
        write(read().filter(function (o) { return o.at !== q.at; }));
        render();
      });

      li.appendChild(name);
      li.appendChild(time);
      li.appendChild(del);
      li.appendChild(p);
      list.appendChild(li);
    });
    if (empty) empty.hidden = items.length > 0;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var textEl = document.getElementById('qText');
    var nameEl = document.getElementById('qName');
    var body = (textEl && textEl.value ? textEl.value : '').replace(/\s+/g, ' ').trim();
    if (!body) {
      if (status) status.textContent = text('질문을 적어 주세요.', 'Please write a question.');
      if (textEl) textEl.focus();
      return;
    }
    var items = read();
    items.push({
      name: (nameEl && nameEl.value ? nameEl.value : '').replace(/\s+/g, ' ').trim().slice(0, 24),
      text: body.slice(0, 240),
      at: Date.now()
    });
    write(items);
    if (textEl) textEl.value = '';
    render();
    if (status) status.textContent = text('질문을 남겼습니다.', 'Your question has been posted.');
  });

  render();
}());
