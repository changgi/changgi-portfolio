#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""audit_ui_craft.py — UI Craft & Anti-Slop 감사기 v1.2.1 (2026-12-07)

정적 HTML/CSS를 읽어 두 층으로 채점한다.

  core (6항목, 게이트)  ─ 2026-12-06 이전부터 쓰던 판정. 그대로 유지해 29쪽 비교 가능.
  extended (9항목, 점수) ─ 7대 글로벌 스킬 저장소에서 뽑은 실전 규칙.
                           기본은 참고 표시, --strict 이면 게이트에도 포함.

규칙 출처(2026-12-06 HEAD)
  · vercel-labs/agent-skills          web-design-guidelines 1.1.0 (5a37a63) — images w/h, focus-visible,
                                      transition:all, outline-none, zoom 차단, touch-action, theme-color
  · vercel-labs/agent-skills          react-best-practices 1.0.0 (5a37a63) — 반응형 스크립트 로딩(render-blocking)
  · cloudflare/skills                 web-perf (47dfc2c) — CLS<0.1·LCP<2.5s·INP<200ms 임계값
  · microsoft/skills                  frontend-design-review (47eb388) — 품질 3기둥·포커스 표시
  · openai/plugins                    product-design/audit (981b02c) — 증거 기반 감사(스크린샷·실측)
  · awslabs/cli-agent-orchestrator    skills/* (d4ed5cb) — 하네스 패키징·검증 규율
  · huggingface/skills, NVIDIA/skills (b76dfd9 / 4c28452) — 스킬 메타데이터·버전 고정

사용
  python3 scripts/audit_ui_craft.py --url https://changgi.archives.ai.kr/
  python3 scripts/audit_ui_craft.py --file ../index.html          # 로컬 파일(상대 CSS도 읽음)
  python3 scripts/audit_ui_craft.py --url URL --json out.json
"""
from __future__ import annotations

import argparse
import json
import os
import re
import urllib.parse
import urllib.request
from html.parser import HTMLParser

__version__ = "1.2.1"
UA = "ui-craft-harness/1.2.1 (+https://changgi.archives.ai.kr/)"

CORE_KEYS = [
    "http_200",
    "single_h1",
    "has_footer",
    "has_viewport_meta",
    "prefers_reduced_motion_present",
    "no_missing_img_alt",
]
EXT_KEYS = [
    "html_lang",
    "no_zoom_block",
    "img_dimensions",
    "font_display",
    "focus_visible",
    "no_transition_all",
    "touch_action",
    "theme_color_meta",
    "non_blocking_scripts",
]
# 가중치 합 100: core 60 + extended 40
CORE_POINTS = 10.0
EXT_POINTS = 40.0 / len(EXT_KEYS)

LABELS = {
    "http_200": "HTTP 200",
    "single_h1": "single <h1>",
    "has_footer": "<footer>",
    "has_viewport_meta": "viewport meta",
    "prefers_reduced_motion_present": "prefers-reduced-motion",
    "no_missing_img_alt": "img alt",
    "html_lang": "<html lang>",
    "no_zoom_block": "확대 차단 없음",
    "img_dimensions": "img width/height (CLS)",
    "font_display": "font-display",
    "focus_visible": ":focus-visible",
    "no_transition_all": "transition: all 없음",
    "touch_action": "touch-action",
    "theme_color_meta": "theme-color",
    "non_blocking_scripts": "스크립트 defer/async/module/nomodule",
}


class CraftParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.h1_count = 0
        self.has_footer = False
        self.has_viewport = False
        self.viewport_content = ""
        self.html_lang = ""
        self.has_theme_color = False
        self.img_count = 0
        self.img_missing_alt = 0
        self.img_no_dims = []          # (src, tag)
        self.empty_anchors = 0
        self.has_skip_link = False
        self.in_style = False
        self.css_buf = []
        self.css_links = []
        self.scripts = []              # dict(src, blocking)
        self._in_script = False
        self._script_buf = []
        self.ld_json = 0

    # ── start tag ──────────────────────────────────────────────
    def handle_starttag(self, tag, attrs):
        d = {k: (v if v is not None else "") for k, v in attrs}
        if tag == "html":
            self.html_lang = (d.get("lang") or "").strip()
        elif tag == "h1":
            self.h1_count += 1
        elif tag == "footer":
            self.has_footer = True
        elif tag == "meta":
            name = (d.get("name") or "").lower()
            if name == "viewport":
                self.has_viewport = True
                self.viewport_content = (d.get("content") or "").lower()
            elif name == "theme-color":
                self.has_theme_color = True
        elif tag == "link" and d.get("rel") == "stylesheet" and d.get("href"):
            self.css_links.append(d["href"])
        elif tag == "img":
            self.img_count += 1
            if "alt" not in d:
                self.img_missing_alt += 1
            style = (d.get("style") or "").replace(" ", "")
            has_dims = ("width" in d and "height" in d) or ("aspect-ratio" in style)
            if not has_dims:
                self.img_no_dims.append((d.get("src", "")[:120], self.getpos()))
        elif tag == "a":
            href = d.get("href")
            if not href or href == "#":
                self.empty_anchors += 1
            elif href.startswith("#") and href in ("#main", "#content", "#skip", "#main-content"):
                self.has_skip_link = True
            css_class = (d.get("class") or "")
            if "skip" in css_class.split():
                self.has_skip_link = True
        elif tag == "style":
            self.in_style = True
        elif tag == "script":
            self._in_script = True
            self._script_buf = []
            src = d.get("src")
            if src:
                stype = (d.get("type") or "").lower()
                if stype == "application/ld+json":
                    self.ld_json += 1
                # nomodule 은 불리언 속성 — 현대 브라우저는 이 스크립트를 내려받기만 하고
                # 실행하지 않으므로 렌더 블로킹이 아니다(Next.js 15 폴리필 태그의 거짓 양성 방지).
                nomodule = "nomodule" in d
                non_blocking = (
                    "defer" in d or "async" in d or nomodule or stype == "module"
                    or stype.startswith("text/")
                )
                self.scripts.append({"src": src, "blocking": not non_blocking,
                                     "nomodule": nomodule})

    def handle_endtag(self, tag):
        if tag == "style":
            self.in_style = False

    def handle_data(self, data):
        if self.in_style:
            self.css_buf.append(data)


# ── CSS helpers ────────────────────────────────────────────────
RULE_RE = re.compile(r"([^{}]+)\{([^{}]*)\}", re.S)


def _font_face_ok(css_text, css_urls):
    blocks = re.findall(r"@font-face\s*\{(.*?)\}", css_text, re.S | re.I)
    if not blocks:
        return True, 0
    bad = 0
    for b in blocks:
        if not re.search(r"font-display\s*:\s*(swap|optional|fallback)", b, re.I):
            bad += 1
    # Google Fonts URL 에 display=swap 이 붙어 있으면 실제 CSS 도 swap 이다.
    for u in css_urls:
        if "fonts.googleapis.com" in u and "display=swap" in u:
            bad = 0
    return bad == 0, bad


def _focus_ok(css_text):
    has_fv = ":focus-visible" in css_text
    orphan = 0
    for sel, body in RULE_RE.findall(css_text):
        if re.search(r"outline\s*:\s*(none|0)\b", body, re.I):
            replaced = re.search(
                r"(border(-color|-width|-style)?\s*:|box-shadow\s*:|background(-color)?\s*:|outline-offset\s*:)",
                body, re.I)
            if not replaced:
                orphan += 1
    return (has_fv and orphan == 0), has_fv, orphan


def _transition_all(css_text):
    return re.findall(r"transition(?:-property)?\s*:\s*[^;}]*\ball\b", css_text, re.I)


def _touch_action(css_text):
    m = re.search(r"touch-action\s*:\s*([^;}]+)", css_text, re.I)
    return (m.group(1).strip().lower() if m else "")


def _zoom_blocked(viewport_content):
    if not viewport_content:
        return False
    if "user-scalable=no" in viewport_content or "user-scalable = no" in viewport_content:
        return True
    m = re.search(r"maximum-scale\s*=\s*([0-9.]+)", viewport_content)
    if m:
        try:
            if float(m.group(1)) < 2.0:
                return True
        except ValueError:
            pass
    return False


# ── IO ────────────────────────────────────────────────────────
def _fetch(url, timeout=15):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, r.read().decode("utf-8", errors="replace"), r.geturl()


def _load(url=None, path=None):
    """(status, html, base_for_relative, resolver)를 돌려준다."""
    if path:
        with open(path, encoding="utf-8", errors="replace") as fh:
            html = fh.read()
        base_dir = os.path.dirname(os.path.abspath(path))
        base = "file://" + base_dir + "/"

        def resolver(href):
            full = os.path.join(base_dir, urllib.parse.urlparse(href).path.lstrip("/"))
            with open(full, encoding="utf-8", errors="replace") as fh2:
                return fh2.read()
        return 200, html, base, resolver

    status, html, final_url = _fetch(url)
    base = urllib.parse.urljoin(final_url or url, ".")

    def resolver(href):
        full = urllib.parse.urljoin(base, href)
        _, css, _ = _fetch(full, timeout=10)
        return css
    return status, html, base, resolver


def audit(url=None, path=None):
    status, html, base, resolver = _load(url=url, path=path)
    p = CraftParser()
    p.feed(html)

    css_parts = list(p.css_buf)
    fetched = 0
    for href in p.css_links[:6]:
        try:
            css_parts.append(resolver(href))
            fetched += 1
        except Exception:
            pass
    css_text = "\n".join(css_parts)

    has_reduced = ("prefers-reduced-motion" in css_text) or ("prefers-reduced-motion" in html)
    ff_ok, ff_bad = _font_face_ok(css_text, p.css_links)
    focus_ok, focus_has, focus_orphan = _focus_ok(css_text)
    tall = _transition_all(css_text)
    touch = _touch_action(css_text)
    blocking = [s["src"] for s in p.scripts if s["blocking"]]
    nomodule_scripts = [s["src"] for s in p.scripts if s.get("nomodule")]

    core = {
        "http_200": status == 200,
        "single_h1": p.h1_count == 1,
        "has_footer": bool(p.has_footer),
        "has_viewport_meta": bool(p.has_viewport),
        "prefers_reduced_motion_present": bool(has_reduced),
        "no_missing_img_alt": p.img_missing_alt == 0,
    }
    ext = {
        "html_lang": bool(p.html_lang),
        "no_zoom_block": not _zoom_blocked(p.viewport_content),
        "img_dimensions": len(p.img_no_dims) == 0,
        "font_display": ff_ok,
        "focus_visible": focus_ok,
        "no_transition_all": len(tall) == 0,
        "touch_action": "manipulation" in touch,
        "theme_color_meta": bool(p.has_theme_color),
        "non_blocking_scripts": len(blocking) == 0,
    }

    score = round(sum(CORE_POINTS for v in core.values() if v)
                  + sum(EXT_POINTS for v in ext.values() if v), 1)
    grade = ("A+" if score >= 95 else "A" if score >= 85 else
             "B" if score >= 75 else "C" if score >= 60 else "D")

    return {
        "version": __version__,
        "target": url or path,
        "http_status": status,
        "h1_count": p.h1_count,
        "has_footer": p.has_footer,
        "has_viewport": p.has_viewport,
        "has_reduced_motion": has_reduced,
        "img_missing_alt": p.img_missing_alt,
        "empty_anchors": p.empty_anchors,
        "img_count": p.img_count,
        "img_no_dims": [src for src, _ in p.img_no_dims][:10],
        "html_lang": p.html_lang,
        "viewport": p.viewport_content,
        "css_files_fetched": fetched,
        "font_face_missing_display": ff_bad,
        "focus_has_focus_visible": focus_has,
        "focus_orphan_outline_none": focus_orphan,
        "transition_all_hits": tall[:5],
        "touch_action_value": touch,
        "blocking_scripts": blocking[:10],
        "nomodule_scripts": nomodule_scripts[:10],
        "skip_link": p.has_skip_link,
        "checks": core,
        "extended": ext,
        "core_passed": sum(1 for v in core.values() if v),
        "core_total": len(core),
        "ext_passed": sum(1 for v in ext.values() if v),
        "ext_total": len(ext),
        "score": score,
        "grade": grade,
        "pass": all(core.values()),
        "strict_pass": all(core.values()) and all(ext.values()),
    }


def failed_names(rec, strict=False):
    names = [k for k, v in rec["checks"].items() if not v]
    if strict:
        names += [k for k, v in rec["extended"].items() if not v]
    return names


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="ui-craft 감사기 v1.2.1")
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--url")
    g.add_argument("--file")
    ap.add_argument("--json", default=None, help="결과 JSON 저장 경로")
    args = ap.parse_args()
    rec = audit(url=args.url, path=args.file)
    text = json.dumps(rec, ensure_ascii=False, indent=2)
    if args.json:
        with open(args.json, "w", encoding="utf-8") as fh:
            fh.write(text + "\n")
    print(text)
