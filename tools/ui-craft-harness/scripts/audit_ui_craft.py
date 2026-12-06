#!/usr/bin/env python3
import argparse, json, urllib.parse, urllib.request
from html.parser import HTMLParser

class CraftParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.h1_count = 0
        self.has_footer = False
        self.has_viewport = False
        self.img_missing_alt = 0
        self.empty_anchors = 0
        self.in_style = False
        self.css_buf = []
        self.css_links = []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "h1":
            self.h1_count += 1
        elif tag == "footer":
            self.has_footer = True
        elif tag == "meta" and d.get("name") == "viewport":
            self.has_viewport = True
        elif tag == "link" and d.get("rel") == "stylesheet" and d.get("href"):
            self.css_links.append(d["href"])
        elif tag == "img" and "alt" not in d:
            self.img_missing_alt += 1
        elif tag == "a" and (not d.get("href") or d.get("href") == "#"):
            self.empty_anchors += 1
        elif tag == "style":
            self.in_style = True

    def handle_endtag(self, tag):
        if tag == "style":
            self.in_style = False

    def handle_data(self, data):
        if self.in_style:
            self.css_buf.append(data)

def audit(url):
    req = urllib.request.Request(url, headers={"User-Agent": "ui-craft-harness/1.0"})
    with urllib.request.urlopen(req, timeout=15) as r:
        status = r.status
        html = r.read().decode("utf-8", errors="replace")
    p = CraftParser()
    p.feed(html)
    css_parts = list(p.css_buf)
    for href in p.css_links[:6]:
        try:
            full = urllib.parse.urljoin(url, href)
            with urllib.request.urlopen(urllib.request.Request(full, headers={"User-Agent": "ui-craft-harness/1.0"}), timeout=10) as cr:
                css_parts.append(cr.read().decode("utf-8", errors="replace"))
        except Exception:
            pass
    css_text = "\n".join(css_parts)
    return {
        "url": url,
        "http_status": status,
        "h1_count": p.h1_count,
        "has_footer": p.has_footer,
        "has_viewport": p.has_viewport,
        "has_reduced_motion": ("prefers-reduced-motion" in css_text) or ("prefers-reduced-motion" in html),
        "img_missing_alt": p.img_missing_alt,
        "empty_anchors": p.empty_anchors,
    }

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", required=True)
    args = ap.parse_args()
    print(json.dumps(audit(args.url), ensure_ascii=False, indent=2))
