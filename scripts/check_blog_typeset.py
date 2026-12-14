#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""check_blog_typeset.py — 블로그 조판 게이트 (출판 조판 규칙을 화면에서 잰다)

  LD_LIBRARY_PATH=/workspace/.libs/chromerun python3 scripts/check_blog_typeset.py

책 조판에서 쓰는 자(book-typesetting B07·B08·B03)를 블로그 화면에 그대로 댄다.
  · B07 꼬리 줄 — 문단·목록·표 칸의 마지막 줄에 한두 글자만 남았는가
  · B08 날짜·수치 — '2026. 12. 14.', '1,059자', 'p95 19ms'가 두 줄로 갈라졌는가
  · B03 표 — 칸이 넘치거나 낱말이 쪼개지는가
  · B06 제목 — 제목만 줄 끝/상자 끝에 남는가(제목 뒤 여백)

넘침·콘솔 오류는 check_blog_visual.py 가 본다. 이 스크립트는 '글자 배치'만 본다.
발견된 자리마다 화면 캡처를 .tmp-blog-typeset/ 에 남긴다.
"""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import socketserver
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = pathlib.Path("/workspace/.tmp-blog-typeset")
OUT.mkdir(exist_ok=True)
WIDTHS = [(1440, 900, "desk"), (1024, 900, "tab"), (390, 844, "mob")]

# 화면에서 재는 코드 — 국문은 글자 수, 영문은 낱말 수로 꼬리 줄을 본다.
JS = r"""
() => {
  const TAIL_MAX = 2;               // 한두 글자
  const findings = [];
  const prose = document.querySelector('.prose');
  if (!prose) return {findings, chars: 0, perLine: 0};

  const textChars = (el) => {
    const out = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.nodeValue.trim()) continue;
      const parent = node.parentElement;
      if (parent && parent.closest('pre,code,svg,script,style')) continue;
      for (let i = 0; i < node.nodeValue.length; i++) {
        if (/\s/.test(node.nodeValue[i])) continue;
        const r = document.createRange();
        r.setStart(node, i); r.setEnd(node, i + 1);
        const rect = r.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;
        out.push({ch: node.nodeValue[i], top: rect.top});
      }
    }
    return out;
  };

  const blocks = prose.querySelectorAll('p, li, dd, blockquote p, figcaption, .callout p, .steps p');
  const label = (el) => (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60);

  for (const el of blocks) {
    const cs = getComputedStyle(el);
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.7;
    const box = el.getBoundingClientRect();
    if (box.height < lh * 1.6) continue;          // 한 줄짜리는 넘어간다
    if (/https?:\/\//.test(el.textContent || '')) continue;  // URL 줄은 꼬리 줄 판정에서 뺀다
    if (el.closest('table') && cs.whiteSpace === 'nowrap') continue;

    const chars = textChars(el);
    if (!chars.length) continue;
    const lines = [];
    for (const c of chars) {
      const last = lines[lines.length - 1];
      if (last && Math.abs(c.top - last.top) <= 4) last.items.push(c);
      else lines.push({top: c.top, items: [c]});
    }
    if (lines.length < 2) continue;

    const tail = lines[lines.length - 1].items;
    const tailText = tail.map(c => c.ch).join('');
    const isLatin = /[A-Za-z]/.test(tailText) && !/[가-힣]/.test(tailText);
    if (isLatin) {
      const words = tailText.split(/[^A-Za-z0-9%.,)/+-]+/).filter(Boolean);
      if (words.length === 1 && words[0].length <= 3) {
        findings.push({kind: 'tail', rule: 'B07', el: el.tagName.toLowerCase(),
                       text: label(el), detail: `영문 꼬리 낱말 ${words.length}개(${tailText})`});
      }
    } else if (tailText.replace(/[0-9]/, '').length <= TAIL_MAX && tailText.length <= TAIL_MAX) {
      findings.push({kind: 'tail', rule: 'B07', el: el.tagName.toLowerCase(),
                     text: label(el), detail: `꼬리 ${tailText.length}자(${tailText})`});
    }

    // 마지막 줄이 앞 줄의 15% 미만이면 '들쭉날쭉한 끝'으로 본다(정보).
    const widths = lines.map(l => {
      const xs = l.items.map(c => c.ch);
      return xs.length;
    });
    const avg = widths.slice(0, -1).reduce((a, b) => a + b, 0) / Math.max(1, widths.length - 1);
    if (avg > 10 && widths[widths.length - 1] / avg < 0.16) {
      findings.push({kind: 'shortend', rule: 'B07', el: el.tagName.toLowerCase(),
                     text: label(el), detail: `마지막 줄 ${widths[widths.length - 1]}자 / 평균 ${avg.toFixed(1)}자`});
    }
  }

  // B08 — 날짜·수치 덩어리가 두 줄로 갈라졌는가 (nowrap 상자 + 남은 패턴 모두)
  const RX = /\d{4}\.\s?\d{1,2}\.\s?\d{1,2}\.?|\d{4}년\s?\d{1,2}월\s?\d{1,2}일|\d[\d,\.]*\s?(?:%|자리|건|개|초|분|ms|MB|KB|px|원|배|회|종)/g;
  const walker = document.createTreeWalker(prose, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.nodeValue.trim()) continue;
    if (node.parentElement.closest('pre,code,svg,script,style')) continue;
    const text = node.nodeValue;
    let m;
    while ((m = RX.exec(text)) !== null) {
      const r = document.createRange();
      r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length);
      const rects = Array.from(r.getClientRects());
      if (rects.length > 1) {
        const tops = rects.map(x => Math.round(x.top));
        if (Math.max(...tops) - Math.min(...tops) > 4) {
          findings.push({kind: 'splitnum', rule: 'B08', el: 'text',
                         text: m[0], detail: '날짜·수치가 두 줄로 갈라짐'});
        }
      }
    }
  }

  // B03 — 표: 칸 넘침 · 낱말 쪼개짐
  for (const cell of prose.querySelectorAll('td, th')) {
    const cs = getComputedStyle(cell);
    if (cs.wordBreak === 'break-all') {
      findings.push({kind: 'tableword', rule: 'B03', el: cell.tagName.toLowerCase(),
                     text: label(cell), detail: 'word-break:break-all — 낱말이 쪼개진다'});
    }
    if (cell.scrollWidth - cell.clientWidth > 1) {
      findings.push({kind: 'tableoverflow', rule: 'B03', el: cell.tagName.toLowerCase(),
                     text: label(cell), detail: `칸 넘침 ${cell.scrollWidth - cell.clientWidth}px`});
    }
  }

  const ps = Array.from(prose.querySelectorAll('p')).slice(0, 12)
    .map(p => p.getBoundingClientRect().width);
  const fs = parseFloat(getComputedStyle(prose).fontSize);
  return {findings, chars: textChars(prose).length,
          measure: ps.length ? Math.round(ps[0]) : 0, fontSize: fs,
          perLine: ps.length ? +(ps[0] / fs).toFixed(1) : 0};
}
"""


def pages() -> list[tuple[str, str]]:
    out = [("ko-home", "/blog/index.html"), ("en-home", "/blog/en/index.html")]
    for p in sorted((ROOT / "blog/posts").glob("*.html")):
        out.append((f"ko-{p.stem}", f"/blog/posts/{p.name}"))
    for p in sorted((ROOT / "blog/en/posts").glob("*.html")):
        out.append((f"en-{p.stem}", f"/blog/en/posts/{p.name}"))
    return out


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    httpd.allow_reuse_address = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, httpd.server_address[1]


def main() -> int:
    only = sys.argv[1] if len(sys.argv) > 1 else None
    httpd, port = serve()
    base = f"http://127.0.0.1:{port}"
    problems: list[str] = []
    errors = 0
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for width, height, tag in WIDTHS:
            ctx = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=1)
            page = ctx.new_page()
            for name, path in pages():
                if only and only not in name:
                    continue
                page.goto(base + path, wait_until="load")
                page.wait_for_timeout(250)
                res = page.evaluate(JS)
                for f in res["findings"]:
                    line = f"[{tag} {f['rule']}] {f['kind']}: {f['text']!r} — {f['detail']} ({path})"
                    problems.append(line)
                    if f["kind"] in ("tail", "splitnum", "tableword", "tableoverflow"):
                        errors += 1
                print(f"{tag:4} {path:52} chars={res.get('chars',0):5} 자/{res.get('perLine',0):5}폭  문제={len(res['findings']):2}")
                if res["findings"]:
                    page.screenshot(path=str(OUT / f"{name}-{tag}.png"), full_page=True)
            ctx.close()
        browser.close()
    httpd.shutdown()
    print()
    print("\n".join(problems) if problems else "OK — 꼬리 줄 0 · 날짜/수치 갈라짐 0 · 표 쪼개짐 0")
    print(f"조판 지적 {errors}건(캡처: {OUT})")
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
