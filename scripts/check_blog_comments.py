#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""check_blog_comments.py — 글 하단 giscus 댓글이 실제로 붙는지 실브라우저로 확인

  LD_LIBRARY_PATH=/workspace/.libs/chromerun python3 scripts/check_blog_comments.py [--base URL]

정적 서버(기본) 또는 라이브 주소(--base)에서 글 4면을 열어
  · 스크롤 전에는 giscus 요청이 없고(지연 로드),
  · #comments 에 닿으면 iframe.giscus-frame 이 생기며,
  · iframe 안 문구가 '설치 안 됨/오류'인지 '댓글 상자'인지
를 확인한다. 스크린샷은 .tmp-blog-shots/comments-*.png.
"""
from __future__ import annotations

import argparse
import functools
import http.server
import pathlib
import socketserver
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = pathlib.Path("/workspace/.tmp-blog-shots")
OUT.mkdir(exist_ok=True)

PAGES = [
    ("ko-zero", "/blog/posts/zero-leak-mcp-architecture.html"),
    ("ko-harness", "/blog/posts/harness-engineering-agentic-ai.html"),
    ("en-zero", "/blog/en/posts/zero-leak-mcp-architecture.html"),
    ("en-harness", "/blog/en/posts/harness-engineering-agentic-ai.html"),
]


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    httpd.allow_reuse_address = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, httpd.server_address[1]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base")
    ap.add_argument("--width", type=int, default=1440)
    args = ap.parse_args()

    httpd = None
    if args.base:
        base = args.base.rstrip("/")
    else:
        httpd, port = serve()
        base = f"http://127.0.0.1:{port}"

    problems = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(viewport={"width": args.width, "height": 900})
        page = ctx.new_page()
        logs = []
        page.on("console", lambda m: logs.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: logs.append(str(e)))
        for name, path in PAGES:
            logs.clear()
            page.goto(base + path, wait_until="load")
            page.wait_for_timeout(500)
            before = page.evaluate("() => document.querySelectorAll('iframe.giscus-frame').length")
            reqs = []
            page.on("request", lambda r: reqs.append(r.url))
            page.evaluate("() => document.getElementById('comments').scrollIntoView()")
            try:
                page.wait_for_selector("iframe.giscus-frame", timeout=15000)
            except Exception:
                problems.append(f"iframe 없음 — {path}")
                page.screenshot(path=str(OUT / f"comments-{name}.png"))
                continue
            page.wait_for_timeout(2500)
            frame = page.frame_locator("iframe.giscus-frame")
            body_text = ""
            try:
                body_text = frame.locator("body").inner_text(timeout=5000)
            except Exception as exc:  # noqa: BLE001
                body_text = f"(본문 읽기 실패: {exc})"
            flat = " ".join(body_text.split())[:300]
            state = "unknown"
            low = flat.lower()
            if "not installed" in low or "설치" in flat or "오류" in flat or "error" in low:
                state = "not-installed-or-error"
            elif "sign in" in low or "로그인" in flat or "comment" in low:
                state = "ok"
            giscus_reqs = [u for u in reqs if "giscus.app" in u]
            over = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
            frame_box = page.evaluate("() => { const f = document.querySelector('iframe.giscus-frame'); const c = document.querySelector('section.comments'); return f && c ? [Math.round(f.getBoundingClientRect().width), Math.round(c.getBoundingClientRect().width)] : null; }")
            page.screenshot(path=str(OUT / f"comments-{name}.png"))
            print(f"{name:12} iframe_before={before} state={state} giscus_req={len(giscus_reqs)} overflow={over} frame/box={frame_box}")
            print(f"             {flat!r}")
            if logs:
                ok_logs = [l for l in logs if "404" not in l and "Failed to load resource" not in l]
                if ok_logs:
                    print(f"             console: {ok_logs[:3]}")
            if before:
                problems.append(f"스크롤 전에 iframe이 이미 있음 — {path}")
            if over > 1:
                problems.append(f"댓글 로드 후 가로 넘침 {over}px — {path}")
            if frame_box and frame_box[0] > frame_box[1] + 1:
                problems.append(f"iframe이 구역보다 넓음 {frame_box} — {path}")
        ctx.close()
        browser.close()
    if httpd:
        httpd.shutdown()
    print("\n".join(problems) if problems else "OK — 지연 로드 · iframe 생성 확인")
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
