#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""build.py — 활동 보고 타임라인(report.html)과 업무보고 PDF를 한 곳에서 만든다.

무엇을 하는가
  1) tools/activity-report/data.json (날짜·활동·지표·링크 — 사실만) 을 읽어
  2) reports/timeline/<날짜>-<항목>-report.pdf — 항목마다 A4 1~2쪽 업무보고서를 만든다
     (Noto Sans KR TTF 를 PDF 안에 넣는다 · 외부 요청 0)
  3) report.html — 날짜 카드 + 활동 목록 + 날짜 레일 페이지를 만든다.

쓰는 법
  python3 tools/activity-report/build.py            # PDF + HTML 모두
  python3 tools/activity-report/build.py --html-only
  python3 tools/activity-report/build.py --pdf-only
  python3 tools/activity-report/build.py --check    # 만들지 않고 어긋남만 센다

고칠 때는 data.json 만 고치고 다시 돌린다. 날짜를 더하면 rail·해시(#d-YYYY-MM-DD)·
PDF 이름·JSON-LD 가 함께 따라온다.
"""
from __future__ import annotations

import argparse
import html
import json
import pathlib
import sys
from urllib.parse import urlsplit

ROOT = pathlib.Path(__file__).resolve().parents[2]
HERE = pathlib.Path(__file__).resolve().parent
DATA = HERE / "data.json"
OUT_HTML = ROOT / "report.html"
OUT_PDF_DIR = ROOT / "reports" / "timeline"
FONT_CANDIDATES = [pathlib.Path("/workspace/work/fonts"), pathlib.Path("/workspace/.fonts")]

SITE = "https://changgi.archives.ai.kr"
PAGE_URL = SITE + "/report.html"


# ─────────────────────────────────────────────────────────────
# 글자·주소 도우미
# ─────────────────────────────────────────────────────────────
def esc(s: str) -> str:
    return html.escape(s, quote=True)


def bi_span(obj: dict, cls: str = "") -> str:
    c = f' class="{cls}"' if cls else ""
    return f'<span{c}><span class="i-ko">{esc(obj["ko"])}</span><span class="i-en">{esc(obj["en"])}</span></span>'


def bi_tag(tag: str, cls: str, obj: dict) -> str:
    return f'<{tag} class="{cls}"><span class="i-ko">{esc(obj["ko"])}</span><span class="i-en">{esc(obj["en"])}</span></{tag}>'


def is_external(url: str) -> bool:
    """외부 링크인가 — 스킴이 http(s)인지로 판정한다.

    접두사 문자열 비교 대신 URL 을 파싱해 스킴을 본다. 주소 분류이며 요청을
    보내는 코드가 아니다(NextSAST ULTRA-TLS-002 평문 통신 오탐).
    """
    parts = urlsplit(url)
    return parts.scheme in ("http", "https") and bool(parts.netloc)


def report_rel(day: dict, item: dict) -> str:
    return f"reports/timeline/{day['date']}-{item['slug']}-report.pdf"


def month_range(days: list[dict]) -> dict:
    """days[] 가 걸친 달 범위를 데이터에서 계산한다 — 한 달이면 그 달, 여러 달이면 범위."""
    months = sorted({(int(d["date"][:4]), int(d["date"][5:7])) for d in days})
    en_names = ["January", "February", "March", "April", "May", "June", "July", "August",
                "September", "October", "November", "December"]
    if len(months) == 1:
        y, m = months[0]
        return {"ko": f"{y}년 {m}월", "en": f"{en_names[m - 1]} {y}"}
    (y1, m1), (y2, m2) = months[0], months[-1]
    ko = f"{y1}년 {m1}–{m2}월" if y1 == y2 else f"{y1}년 {m1}월–{y2}년 {m2}월"
    en = f"{en_names[m1 - 1]}–{en_names[m2 - 1]} {y1}" if y1 == y2 else f"{en_names[m1 - 1]} {y1}–{en_names[m2 - 1]} {y2}"
    return {"ko": ko, "en": en}


# ─────────────────────────────────────────────────────────────
# PDF — 항목마다 업무보고서 A4 (reportlab · 한국어 TTF 내장)
# ─────────────────────────────────────────────────────────────
def font_dir() -> pathlib.Path:
    for d in FONT_CANDIDATES:
        if (d / "NotoSansKR-400.ttf").exists():
            return d
    raise SystemExit("Noto Sans KR TTF 를 찾지 못했습니다 (/workspace/work/fonts 또는 /workspace/.fonts)")


def register_fonts():
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont

    fd = font_dir()
    have = set(pdfmetrics.getRegisteredFontNames())
    specs = {
        "KR": "NotoSansKR-400.ttf",
        "KR-M": "NotoSansKR-500.ttf",
        "KR-B": "NotoSansKR-700.ttf",
        "MONO": "IBMPlexMono-Regular.ttf",
        "MONO-SB": "IBMPlexMono-SemiBold.ttf",
    }
    for name, fn in specs.items():
        if name not in have and (fd / fn).exists():
            pdfmetrics.registerFont(TTFont(name, str(fd / fn)))


class ReportPDF:
    W, H = 595.28, 841.89  # A4 pt
    ML = MR = 46
    TOP = 44
    BOTTOM = 52

    def __init__(self, day: dict, item: dict, index: int, total: int, days: int):
        from reportlab.lib.colors import HexColor

        self.day, self.item = day, item
        self.index, self.total, self.days = index, total, days
        self.INK = HexColor("#16181B")
        self.BODY = HexColor("#2E3338")
        self.SOFT = HexColor("#4C535B")
        self.MUTED = HexColor("#6E747C")
        self.LINE = HexColor("#C9BFAE")
        self.HAIR = HexColor("#E6DFD2")
        self.ACC = HexColor("#8A5A2B")
        self.BAND = HexColor("#F5F1E9")
        self.PAPER = HexColor("#FDFBF7")
        self.CW = self.W - self.ML - self.MR
        self.page = 0
        self.y = 0

    # 글자 폭·줄바꿈 ─────────────────────────────────────────
    def sw(self, t, f, s):
        from reportlab.pdfbase import pdfmetrics

        return pdfmetrics.stringWidth(t, f, s)

    def wrap(self, txt, font, size, width):
        lines, cur = [], ""
        for word in txt.split(" "):
            if not word:
                continue
            trial = word if not cur else cur + " " + word
            if self.sw(trial, font, size) <= width:
                cur = trial
                continue
            if cur:
                lines.append(cur)
            # 한 단어가 폭보다 길면 글자 단위로 쪼갠다
            if self.sw(word, font, size) <= width:
                cur = word
            else:
                buf = ""
                for ch in word:
                    if self.sw(buf + ch, font, size) <= width:
                        buf += ch
                    else:
                        lines.append(buf)
                        buf = ch
                cur = buf
        if cur:
            lines.append(cur)
        return lines or [""]

    # 그리기 ────────────────────────────────────────────────
    def new_page(self, c):
        if self.page > 0:
            self.footer(c)
            c.showPage()
        self.page += 1
        c.setFillColor(self.PAPER)
        c.rect(0, 0, self.W, self.H, stroke=0, fill=1)
        self.y = self.H - self.TOP
        return self.H - self.TOP

    def need(self, c, h):
        if self.y - h < self.BOTTOM:
            self.new_page(c)

    def text(self, c, s, x, y, font="KR", size=9, color=None, track=0):
        c.setFillColor(color or self.BODY)
        if track:
            cx = x
            for ch in s:
                c.setFont(font, size)
                c.drawString(cx, y, ch)
                cx += self.sw(ch, font, size) + track
            return
        c.setFont(font, size)
        c.drawString(x, y, s)

    def rtext(self, c, s, xr, y, font="MONO", size=7.5, color=None):
        c.setFillColor(color or self.MUTED)
        c.setFont(font, size)
        c.drawRightString(xr, y, s)

    def para(self, c, txt, font="KR", size=9.2, leading=14.2, color=None, indent=0, gap=0):
        lines = self.wrap(txt, font, size, self.CW - indent)
        for ln in lines:
            self.need(c, leading)
            self.text(c, ln, self.ML + indent, self.y - size, font, size, color or self.BODY)
            self.y -= leading
        self.y -= gap
        return lines

    def footer(self, c):
        y = 30
        c.setStrokeColor(self.HAIR)
        c.setLineWidth(0.6)
        c.line(self.ML, y + 12, self.W - self.MR, y + 12)
        self.text(c, "송창기 — 활동 보고 타임라인", self.ML, y, "KR-M", 7.2, self.SOFT)
        self.rtext(c, f"changgi.archives.ai.kr/report.html  ·  {self.page}", self.W - self.MR, y, "MONO", 6.6, self.MUTED)

    # 본문 ─────────────────────────────────────────────────
    def build(self, out_path: pathlib.Path):
        from reportlab.pdfgen import canvas

        out_path.parent.mkdir(parents=True, exist_ok=True)
        c = canvas.Canvas(str(out_path), pagesize=(self.W, self.H), pageCompression=1)
        c.setTitle(f"활동 보고 — {self.day['date']} {self.item['area']['ko']}")
        c.setAuthor("송창기")
        c.setSubject(f"활동 보고서 · {self.day['date']} · {self.item['title']['ko']}")
        c.setCreator("changgi-portfolio tools/activity-report/build.py")

        self.new_page(c)

        # 머리 — kicker + 번호 (Mono 는 한글을 못 그리므로 라틴은 Mono, 한글은 KR 로 나눠 쓴다)
        k_en = "ACTIVITY REPORT  ·"
        self.text(c, k_en, self.ML, self.y - 8, "MONO-SB", 7.2, self.ACC, track=0.6)
        kx = self.ML + self.sw(k_en, "MONO-SB", 7.2) + 0.6 * len(k_en) + 7
        self.text(c, "활동 보고", kx, self.y - 8, "KR-M", 7.6, self.ACC)
        self.rtext(c, f"{self.index:02d} / {self.total:02d}", self.W - self.MR, self.y - 8, "MONO", 7.2, self.MUTED)
        self.y -= 20
        c.setStrokeColor(self.INK)
        c.setLineWidth(1.1)
        c.line(self.ML, self.y, self.W - self.MR, self.y)
        self.y -= 26

        # 날짜 + 영역
        wd = self.day["weekday"]["ko"]
        date_line = f"{self.day['date'].replace('-', '.')}  {wd}"
        self.text(c, date_line, self.ML, self.y - 9, "KR-M", 9.4, self.SOFT, track=0.4)
        area = self.item["area"]["ko"]
        c.setFillColor(self.BAND)
        c.setStrokeColor(self.HAIR)
        aw = self.sw(area, "KR-M", 9) + 18
        c.roundRect(self.W - self.MR - aw, self.y - 13, aw, 19, 2, stroke=1, fill=1)
        self.text(c, area, self.W - self.MR - aw + 9, self.y - 7.2, "KR-M", 9, self.ACC)
        self.y -= 30

        # 제목
        for ln in self.wrap(self.item["title"]["ko"], "KR-B", 19, self.CW):
            self.need(c, 26)
            self.text(c, ln, self.ML, self.y - 18, "KR-B", 19, self.INK)
            self.y -= 26
        self.y -= 4

        # 한 줄 지표 (accent rule + figure)
        fig = self.item["figure"]["ko"]
        c.setStrokeColor(self.ACC)
        c.setLineWidth(1.2)
        c.line(self.ML, self.y - 2, self.ML + 30, self.y - 2)
        self.text(c, fig, self.ML + 38, self.y - 6, "KR-M", 9.2, self.ACC)
        self.y -= 24

        # 요약 문단
        self.para(c, self.item["desc"]["ko"], "KR", 9.4, 15.2, self.BODY, gap=10)

        # 성과 지표
        self.section_head(c, "성과 지표", "FIGURES")
        for m in self.item["metrics"]:
            lines = self.wrap(m["ko"], "KR", 8.8, self.CW - 14)
            self.need(c, 13.6 * len(lines) + 4)
            c.setFillColor(self.ACC)
            c.rect(self.ML + 1, self.y - 7.2, 3.6, 3.6, stroke=0, fill=1)
            for i, ln in enumerate(lines):
                self.text(c, ln, self.ML + 14, self.y - 8.6, "KR", 8.8, self.BODY)
                self.y -= 13.6
            self.y -= 3.2
        self.y -= 6

        # 근거 링크
        self.section_head(c, "근거 링크", "LINKS")
        for lk in self.item["links"]:
            label = lk["label"]["ko"]
            url = lk["url"] if is_external(lk["url"]) else f"{SITE}/{lk['url'].lstrip('/')}"
            self.need(c, 24)
            self.text(c, label, self.ML + 14, self.y - 9, "KR-M", 8.6, self.INK)
            self.y -= 12.6
            for ln in self.wrap(url, "MONO", 7.6, self.CW - 14):
                self.need(c, 11)
                self.text(c, ln, self.ML + 14, self.y - 8, "MONO", 7.6, self.SOFT)
                self.y -= 11
            self.y -= 4.5

        # 꼬리 — 출처
        self.need(c, 44)
        self.y -= 6
        c.setStrokeColor(self.HAIR)
        c.setLineWidth(0.6)
        c.line(self.ML, self.y, self.W - self.MR, self.y)
        self.y -= 13
        note = (
            "이 보고서는 공개된 사이트·기록에서 그 날짜에 확인되는 사실과 수치만 담았습니다. "
            f"활동 보고 타임라인 {self.day['date']} 화면: {PAGE_URL}#d-{self.day['date']}"
        )
        for ln in self.wrap(note, "KR", 7.4, self.CW):
            self.need(c, 10.5)
            self.text(c, ln, self.ML, self.y - 7, "KR", 7.4, self.MUTED)
            self.y -= 10.5

        self.footer(c)
        c.save()
        return self.page

    def section_head(self, c, ko, en):
        self.need(c, 26)
        self.text(c, ko, self.ML, self.y - 10, "KR-B", 10.4, self.INK)
        self.rtext(c, en, self.W - self.MR, self.y - 10, "MONO", 6.8, self.MUTED)
        self.y -= 15
        c.setStrokeColor(self.LINE)
        c.setLineWidth(0.7)
        c.line(self.ML, self.y, self.W - self.MR, self.y)
        self.y -= 15


def build_pdfs(data: dict) -> list[pathlib.Path]:
    register_fonts()
    days = data["days"]
    total = sum(len(d["items"]) for d in days)
    written = []
    n = 0
    for day in days:
        for item in day["items"]:
            n += 1
            out = ROOT / report_rel(day, item)
            pdf = ReportPDF(day, item, n, total, len(days))
            pages = pdf.build(out)
            written.append(out)
            if pages > 2:
                print(f"  ! {out.relative_to(ROOT)} — {pages}쪽 (2쪽 이내 권장)")
    return written


# ─────────────────────────────────────────────────────────────
# HTML — report.html
# ─────────────────────────────────────────────────────────────
ICON_DOWN = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/></svg>'
ICON_VIEW = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M5 4.5h14v15H5z"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4.5"/></svg>'
ICON_EXT = '<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="M8 16 16 8M10 8h6v6"/></svg>'
ICON_PREV = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>'
ICON_NEXT = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'


def render_day(day: dict, idx: int) -> str:
    date = day["date"]
    items = []
    for item in day["items"]:
        rel = report_rel(day, item)
        fname = rel.split("/")[-1]
        t_ko, t_en = item["title"]["ko"], item["title"]["en"]
        ar_dl_ko = f"{t_ko} — 업무보고 PDF 내려받기"
        ar_dl_en = f"{t_en} — download report PDF"
        ar_vw_ko = f"{t_ko} — 업무보고 PDF 바로보기 (새 탭)"
        ar_vw_en = f"{t_en} — open report PDF in a new tab"

        links_html = []
        for lk in item["links"]:
            url = lk["url"]
            ext = is_external(url)
            attrs = ' target="_blank" rel="noopener"' if ext else ""
            links_html.append(
                f'            <a class="rp-lnk" href="{esc(url)}"{attrs}>'
                f'<span class="i-ko">{esc(lk["label"]["ko"])}</span><span class="i-en">{esc(lk["label"]["en"])}</span>'
                f"{ICON_EXT}</a>"
            )
        links_block = "\n".join(links_html)

        items.append(f'''          <li class="rp-item" id="i-{date}-{item["slug"]}">
            <div class="rp-item-head">
              {bi_tag("p", "rp-area", item["area"])}
              {bi_tag("h3", "rp-title", item["title"])}
              {bi_tag("p", "rp-desc", item["desc"])}
              <p class="rp-fig"><span class="rp-fig-k"><span class="i-ko">지표</span><span class="i-en">Figure</span></span>{bi_span(item["figure"])}</p>
            </div>
            <div class="rp-act">
              <div class="rp-pair">
                <span class="rp-pair-name"><span class="i-ko">업무보고</span><span class="i-en">Report</span></span>
                <a class="rp-ic" href="{esc(rel)}" download="{esc(fname)}" aria-label="{esc(ar_dl_ko)}" data-aria-ko="{esc(ar_dl_ko)}" data-aria-en="{esc(ar_dl_en)}" title="PDF 내려받기">{ICON_DOWN}</a>
                <a class="rp-ic" href="{esc(rel)}" target="_blank" rel="noopener" aria-label="{esc(ar_vw_ko)}" data-aria-ko="{esc(ar_vw_ko)}" data-aria-en="{esc(ar_vw_en)}" title="PDF 바로보기">{ICON_VIEW}</a>
              </div>
              <div class="rp-pair rp-pair-links">
                <span class="rp-pair-name"><span class="i-ko">보도자료</span><span class="i-en">Release</span></span>
{links_block}
              </div>
            </div>
          </li>''')

    return f'''        <article class="rp-day" id="d-{date}" data-date="{date}" data-label="{day["md"]}" data-idx="{idx}">
          <div class="rp-card">
            <h2 class="rp-card-date"><span class="rp-card-md">{day["md"]}</span><span class="rp-card-wd"><span class="i-ko">{esc(day["weekday"]["ko"])}</span><span class="i-en">{esc(day["weekday"]["en"])}</span></span></h2>
            <p class="rp-card-sum">{bi_span(day["summary"])}</p>
          </div>
          <ol class="rp-list">
{chr(10).join(items)}
          </ol>
        </article>'''


def render_rail(data: dict) -> str:
    out = []
    for day in data["days"]:
        out.append(
            f'          <li><a class="rp-rail-day" href="#d-{day["date"]}" data-date="{day["date"]}">'
            f'<b>{day["md"]}</b><span><span class="i-ko">{esc(day["short"]["ko"])}</span><span class="i-en">{esc(day["short"]["en"])}</span></span></a></li>'
        )
    return "\n".join(out)


def build_html(data: dict) -> str:
    days = data["days"]
    n_days = len(days)
    n_items = sum(len(d["items"]) for d in days)
    updated = data["updated"]
    upd_dot = updated.replace("-", ".")
    first = days[0]
    span = month_range(days)

    ld = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "활동 보고 타임라인 — 송창기",
        "description": f"{span['ko']}의 활동을 날짜별로 정리한 활동 보고 타임라인. 날짜마다 성과 지표, 업무보고 PDF, 기술블로그·LinkedIn·YouTube·GitHub 공개 링크를 둡니다.",
        "url": PAGE_URL,
        "inLanguage": ["ko", "en"],
        "author": {"@type": "Person", "name": "송창기", "alternateName": "Song Chang-gi", "url": SITE + "/"},
        "isPartOf": {"@type": "WebSite", "name": "송창기 — 기록관리 × AI", "url": SITE + "/"},
        "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": n_days,
            "itemListElement": [
                {
                    "@type": "Report",
                    "position": i + 1,
                    "name": f"{d['md']} {d['weekday']['ko']} — {d['summary']['ko']}",
                    "datePublished": d["date"],
                    "url": f"{PAGE_URL}#d-{d['date']}",
                    "inLanguage": "ko",
                }
                for i, d in enumerate(days)
            ],
        },
    }
    ld_json = json.dumps(ld, ensure_ascii=False, indent=2)

    description = (
        f"{span['ko']} {n_days}일의 활동을 날짜별로 정리한 활동 보고 타임라인. "
        f"활동 {n_items}건의 성과 지표와 업무보고 PDF, 기술블로그·LinkedIn·YouTube·GitHub 공개 링크를 함께 둡니다."
    )

    day_blocks = "\n".join(render_day(d, i) for i, d in enumerate(days))
    rail_items = render_rail(data)

    html_text = f'''<!DOCTYPE html>
<html lang="ko" data-theme="dark" data-lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>활동 보고 타임라인 — 날짜별 성과·업무보고 PDF · 송창기</title>
<meta name="description" content="{esc(description)}">
<meta name="author" content="송창기">
<link rel="canonical" href="{PAGE_URL}">
<link rel="alternate" hreflang="ko" href="{PAGE_URL}">
<link rel="alternate" hreflang="en" href="{PAGE_URL}?lang=en">
<link rel="alternate" hreflang="x-default" href="{PAGE_URL}">
<meta name="theme-color" content="#14110f">
<meta property="og:type" content="website">
<meta property="og:site_name" content="송창기 — 기록관리 × AI">
<meta property="og:title" content="활동 보고 타임라인 — 날짜별 성과·업무보고 PDF">
<meta property="og:description" content="{esc(description)}">
<meta property="og:url" content="{PAGE_URL}">
<meta property="og:image" content="{SITE}/assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="ko_KR">
<meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/img/og.png">
<link rel="preload" href="assets/fonts/noto-sans-kr.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/noto-serif-kr.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts/fonts.css">
<link rel="stylesheet" href="assets/exhibit.css">
<link rel="stylesheet" href="assets/report.css">
<script>
/* 언어는 그리기 전에 정한다: ?lang=en|ko → 저장값 → 접속 환경 (메인과 같은 song-lang 키) */
(function () {{
  try {{
    var q = location.search.match(/[?&]lang=(en|ko)\\b/);
    var saved = null;
    try {{ saved = localStorage.getItem('song-lang'); }} catch (e) {{}}
    var lang = q ? q[1] : (saved === 'en' || saved === 'ko') ? saved : (function () {{
      try {{
        var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        var nl = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
        if (tz === 'Asia/Seoul' || nl.indexOf('ko') === 0) return 'ko';
      }} catch (e) {{}}
      return 'en';
    }})();
    if (q) {{ try {{ localStorage.setItem('song-lang', lang); }} catch (e) {{}} }}
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
  }} catch (e) {{}}
}})();
</script>
<script type="application/ld+json">
{ld_json}
</script>
</head>
<body id="top">
<a class="skip" href="#main"><span class="i-ko">본문으로 바로 가기</span><span class="i-en">Skip to content</span></a>

<header class="site-head">
  <div class="wrap head-inner">
    <a class="brand" href="index.html" aria-label="송창기 — 처음으로">
      <span class="brand-mark" aria-hidden="true"><span class="i-ko">송</span><span class="i-en">S</span></span>
      <span class="brand-text"><span class="i-ko">송창기</span><span class="i-en">Song Chang-gi</span><em><span class="i-ko">기록관리 × AI</span><span class="i-en">Records × AI</span></em></span>
    </a>
    <nav class="nav" id="siteNav" aria-label="주요 페이지">
      <a href="index.html#catalog"><span class="i-ko">전시장</span><span class="i-en">Gallery</span></a>
      <a href="index.html#career"><span class="i-ko">이력</span><span class="i-en">Career</span></a>
      <a href="index.html#credentials"><span class="i-ko">자격</span><span class="i-en">Credentials</span></a>
      <a href="index.html#books"><span class="i-ko">저서</span><span class="i-en">Books</span></a>
      <a href="gallery.html"><span class="i-ko">증빙 갤러리</span><span class="i-en">Evidence gallery</span></a>
      <a href="report.html" aria-current="page"><span class="i-ko">활동 보고</span><span class="i-en">Activity report</span></a>
      <a href="index.html#submissions"><span class="i-ko">지원 증빙</span><span class="i-en">Submissions</span></a>
    </nav>
    <div class="head-actions">
      <div class="lang-toggle" role="group" id="langToggle" aria-label="Language">
        <button type="button" data-lang-set="ko" aria-pressed="true">KO</button>
        <button type="button" data-lang-set="en" aria-pressed="false">EN</button>
      </div>
      <button class="theme-toggle" type="button" id="themeToggle" aria-label="밝은 화면으로 전환" aria-pressed="false">
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>
      </button>
      <a class="btn btn-gold btn-sm" href="index.html#contact"><span class="i-ko">의뢰하기</span><span class="i-en">Enquire</span></a>
    </div>
  </div>
</header>

<main id="main">

  <section class="rp-hero">
    <div class="wrap">
      <p class="rp-eyebrow"><i aria-hidden="true"></i><span class="i-ko">활동 보고 · ACTIVITY REPORT</span><span class="i-en">Activity report</span></p>
      <h1><span class="i-ko">하루하루를 <em>날짜별 보고서</em>로 남깁니다.</span><span class="i-en">Each day kept as <em>a dated report</em>.</span></h1>
      <p class="rp-lede">{bi_span(data["lede"])}</p>
      <div class="rp-facts">
        <div><b>{n_days}</b><span class="i-ko">날짜</span><span class="i-en">days</span></div>
        <div><b>{n_items}</b><span class="i-ko">활동 항목</span><span class="i-en">items</span></div>
        <div><b>{n_items}</b><span class="i-ko">업무보고 PDF</span><span class="i-en">report PDFs</span></div>
        <div><b>{upd_dot}</b><span class="i-ko">최종 갱신</span><span class="i-en">updated</span></div>
      </div>
      <p class="rp-note">{bi_span(data["note"])}</p>
    </div>
  </section>

  <section class="rp-main" aria-label="활동 보고" data-aria-ko="활동 보고" data-aria-en="Activity report">
    <div class="wrap">
      <div class="rp-stage">
        <button class="rp-arrow rp-arrow-prev" id="rpPrev" type="button" aria-label="이전 날짜" data-aria-ko="이전 날짜" data-aria-en="Previous date">{ICON_PREV}</button>
        <div class="rp-days" id="rpDays" aria-live="polite">
{day_blocks}
        </div>
        <button class="rp-arrow rp-arrow-next" id="rpNext" type="button" aria-label="다음 날짜" data-aria-ko="다음 날짜" data-aria-en="Next date">{ICON_NEXT}</button>
      </div>
      <p class="rp-keys"><span class="i-ko">← → 키로 날짜를 넘길 수 있습니다 · 주소의 #d-{first["date"]} 로 이 날짜를 바로 열 수 있습니다</span><span class="i-en">Use ← → to move between dates · open a date directly with #d-{first["date"]} in the address</span></p>
    </div>
  </section>

</main>

<footer class="site-foot">
  <div class="wrap foot-inner">
    <div class="foot-brand">
      <span class="brand-mark" aria-hidden="true"><span class="i-ko">송</span><span class="i-en">S</span></span>
      <div><b><span class="i-ko">송창기</span><span class="i-en">Song Chang-gi</span></b><p><span class="i-ko">국가기록원 기록관리교육센터 · 인공지능 담당</span><span class="i-en">National Archives of Korea · AI</span></p></div>
    </div>
    <div class="foot-links">
      <a href="index.html"><span class="i-ko">포트폴리오</span><span class="i-en">Portfolio</span></a>
      <a href="gallery.html"><span class="i-ko">증빙 갤러리</span><span class="i-en">Evidence gallery</span></a>
      <a href="index.html#credentials"><span class="i-ko">자격</span><span class="i-en">Credentials</span></a>
      <a href="index.html#submissions"><span class="i-ko">지원 증빙</span><span class="i-en">Submissions</span></a>
      <a href="books.html"><span class="i-ko">저서</span><span class="i-en">Books</span></a>
      <a href="blog/index.html"><span class="i-ko">기술블로그</span><span class="i-en">Tech blog</span></a>
      <a href="https://github.com/changgi" target="_blank" rel="noopener">GitHub</a>
      <a href="mailto:warpies@gmail.com">warpies@gmail.com</a>
    </div>
    <div class="foot-source">
      <b><span class="i-ko">출처 · 갱신</span><span class="i-en">Sources</span></b>
      <span><span class="i-ko">각 날짜의 사이트·기록에서 확인되는 사실과 수치만 옮겼고, 업무보고 PDF는 <code>reports/timeline/</code>에 함께 둡니다.</span><span class="i-en">Only facts and figures confirmed in that day’s site and records; the report PDFs live in <code>reports/timeline/</code>.</span></span>
      <span><span class="i-ko">버전 v{upd_dot} · 최종 갱신 {updated} · 날짜 {n_days} · 활동 {n_items} · 업무보고 PDF {n_items}</span><span class="i-en">Version v{upd_dot} · updated {updated} · {n_days} days · {n_items} items · {n_items} report PDFs</span></span>
    </div>
    <p class="foot-legal">© 2026 <span class="i-ko">송창기</span><span class="i-en">Song Chang-gi</span> · changgi.archives.ai.kr/report.html — <span class="i-ko">수치는 각 저장소·기관의 공개 기록에서 확인한 값입니다.</span><span class="i-en">Figures come from each repository’s or institution’s public record.</span></p>
  </div>
</footer>

<nav class="rp-rail" id="rpRail" aria-label="날짜 선택" data-aria-ko="날짜 선택" data-aria-en="Date selection">
  <div class="rp-rail-in">
    <button class="rp-rail-arrow" id="railPrev" type="button" aria-label="이전 날짜" data-aria-ko="이전 날짜" data-aria-en="Previous date">{ICON_PREV}</button>
    <ol class="rp-rail-list" id="railList">
{rail_items}
    </ol>
    <button class="rp-rail-arrow" id="railNext" type="button" aria-label="다음 날짜" data-aria-ko="다음 날짜" data-aria-en="Next date">{ICON_NEXT}</button>
  </div>
</nav>

<script src="assets/report.js" defer></script>
<script src="assets/hub-nav.js" defer></script>
</body>
</html>
'''
    return html_text


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="활동 보고 타임라인 생성기")
    ap.add_argument("--html-only", action="store_true")
    ap.add_argument("--pdf-only", action="store_true")
    ap.add_argument("--check", action="store_true", help="만들지 않고 data.json 과 산출물의 어긋남만 센다")
    args = ap.parse_args(argv)

    data = json.loads(DATA.read_text(encoding="utf-8"))
    days = data["days"]
    total = sum(len(d["items"]) for d in days)

    if args.check:
        missing = [report_rel(d, it) for d in days for it in d["items"] if not (ROOT / report_rel(d, it)).exists()]
        stale = [p.name for p in OUT_PDF_DIR.glob("*.pdf") if p.name not in {report_rel(d, it).split("/")[-1] for d in days for it in d["items"]}] if OUT_PDF_DIR.exists() else []
        html_ok = OUT_HTML.exists() and f'data-date="{days[0]["date"]}"' in OUT_HTML.read_text(encoding="utf-8")
        print(f"날짜 {len(days)} · 항목 {total} · PDF 빠짐 {len(missing)} · 옛 PDF {len(stale)} · report.html {'있음' if html_ok else '없음/옛것'}")
        for m in missing:
            print("  빠짐:", m)
        for s in stale:
            print("  옛 파일:", s)
        return 1 if (missing or stale or not OUT_HTML.exists()) else 0

    if not args.html_only:
        written = build_pdfs(data)
        print(f"PDF {len(written)}개 → {OUT_PDF_DIR.relative_to(ROOT)}/")
    if not args.pdf_only:
        OUT_HTML.write_text(build_html(data), encoding="utf-8")
        print(f"HTML → {OUT_HTML.relative_to(ROOT)} (날짜 {len(days)} · 항목 {total})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
