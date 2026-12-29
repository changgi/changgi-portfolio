#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""build_blog.py — 기록과 추론 / Records & Reasoning 정적 빌드

  python3 scripts/build_blog.py            # 전체 다시 빌드
  python3 scripts/build_blog.py --check    # 영문판 한글 잔존 0건·깨진 내부 링크 검사만

하는 일
  1) blog/content/{ko,en}/*.md → blog/posts/*.html · blog/en/posts/*.html
     - front matter(YAML): title, slug, date, category, summary, dek, tags, og, pair, hook …
     - 본문: Markdown + 표 + 코드 + 원시 HTML 상자(markdown="1")
     - 스티키 목차(h2·h3), 읽기 시간, 코드 복사, 공유, 저자 카드, 이전/다음 글
  2) blog/index.html · blog/en/index.html 의 카드 구역(<!-- POSTS:START --> … END) 다시 채움
  3) blog/feed.xml · blog/en/feed.xml (RSS 2.0, atom self)
  4) 검증: 영문판에 한글 0건, 내부 링크 깨짐 0건, h1 1개, footer,
     문체 게이트(scripts/blog_style.py)와 상단 3단 브리핑 게이트(scripts/blog_brief.py)

  글을 추가할 때는 content/<lang>/<slug>.md 만 쓰고 이 스크립트를 돌린다.
"""
from __future__ import annotations

import argparse
import datetime as dt
import html
import json
import pathlib
import re
import sys
from email.utils import format_datetime

try:
    import markdown
    import yaml
    from markdown.extensions.toc import slugify_unicode
except ImportError:  # pragma: no cover
    sys.exit("pip install markdown pyyaml 이 필요합니다.")

ROOT = pathlib.Path(__file__).resolve().parents[1]
BLOG = ROOT / "blog"
SITE = "https://changgi.archives.ai.kr"
HAN = re.compile(r"[\uac00-\ud7a3\u1100-\u11ff\u3130-\u318f]")

CATS = {
    "architecture": {"ko": "아키텍처 & 보안", "en": "Architecture & Security"},
    "agents": {"ko": "에이전트 & 하네스", "en": "Agents & Harnesses"},
    "publicax": {"ko": "공공 AX", "en": "Public AX"},
    "cloud": {"ko": "Microsoft Cloud", "en": "Microsoft Cloud"},
}
CAT_ORDER = ["architecture", "agents", "publicax", "cloud"]

# giscus — GitHub Discussions 백엔드 (2026-12-12 설정 확인)
#   저장소 Discussions 켜짐, 카테고리 'Blog Comments'(Announcement, 💬) 생성 완료
GISCUS = {
    "repo": "changgi/changgi-portfolio",
    "repo_id": "R_kgDOWGg2yw",
    "category": "Blog Comments",
    "category_id": "DIC_kwDOWGg2y84DNQrt",
    "mapping": "pathname",
    "reactions": "1",
    "category_url": "https://github.com/changgi/changgi-portfolio/discussions/categories/blog-comments",
    # giscus 는 사용자 지정 테마를 URL 로 받는다 — blog/theme/*.css 가 블로그 팔레트로 덮어쓴다.
    "theme_light": SITE + "/blog/theme/giscus-light.css",
    "theme_dark": SITE + "/blog/theme/giscus-dark.css",
}

UI = {
    "ko": {
        "home": "기록과 추론 — 홈",
        "nav_posts": "글", "nav_tracker": "MVP 트래커", "nav_portfolio": "포트폴리오",
        "rss": "RSS", "lang": "EN", "langtitle": "English edition",
        "skip": "본문으로", "theme_dark": "어둡게 보기", "theme_light": "밝게 보기",
        "all": "전체", "search": "제목·태그 검색", "empty": "조건에 맞는 글이 없습니다.",
        "read": "분", "read_suffix": "분",
        "foot_tag": "기록을 아는 사람이 만드는 AI. 공공 기록과 AI 사이에서 실제로 돌아가는 것을 씁니다.",
        "foot_all": "글 전체", "rights": "© 2026 송창기. 글과 도해는 인용 시 출처를 밝혀 주세요.",
        "built": "직접 만든 정적 사이트 — 외부 요청 0건.",
        "toc": "지금 읽는 곳", "share": "공유", "share_li": "LinkedIn", "share_x": "X",
        "brief_aria": "이 글 한눈에 보기", "brief_question": "이 글의 질문",
        "brief_who": "읽을 대상", "brief_map": "이 글의 흐름", "brief_layers": "층위",
        "copy": "링크 복사", "prev": "이전 글", "next": "다음 글",
        "author_role": "기록과 AI로 만드는 개발자 · 크리에이터",
        "author_bio": "공공 기록과 AI를 잇는 도구를 만들고, 만든 것을 주소로 증명합니다. 기록관리 MCP 서버 두 종과 공공 AX 하네스를 운영합니다.",
        "readtime": "분 소요", "back": "블로그 홈", "portfolio": "포트폴리오",
        "blog_name": "기록과 추론",
        "comments_title": "댓글과 리액션",
        "comments_intro": "GitHub 계정으로 로그인하면 이 글에 댓글을 남기고 리액션을 누를 수 있습니다. 대화는 이 저장소 Discussions의 <b>Blog Comments</b>에 함께 쌓입니다.",
        "comments_open": "GitHub Discussions에서 보기",
        "comments_note": "댓글은 이 사이트가 아니라 저장소 Discussions에 남습니다. 이 페이지는 댓글을 따로 저장하지 않습니다.",
        "comments_noscript": "댓글 창은 브라우저의 자바스크립트를 켜야 열립니다.",
        "built_post": "직접 만든 정적 사이트 — 댓글만 GitHub Discussions에서 불러옵니다.",
    },
    "en": {
        "home": "Records & Reasoning — home",
        "nav_posts": "Writing", "nav_tracker": "MVP tracker", "nav_portfolio": "Portfolio",
        "rss": "RSS", "lang": "KO", "langtitle": "Korean edition",
        "skip": "Skip to content", "theme_dark": "Switch to dark", "theme_light": "Switch to light",
        "all": "All", "search": "Search titles and tags", "empty": "No posts match that filter.",
        "read": " min", "read_suffix": " min read",
        "foot_tag": "AI built by someone who knows records. Notes on what actually runs between public archives and AI.",
        "foot_all": "All writing", "rights": "© 2026 Chang-gi Song. Please credit the source when quoting text or diagrams.",
        "built": "Hand-built static site — zero external requests.",
        "toc": "Where you are", "share": "Share", "share_li": "LinkedIn", "share_x": "X",
        "brief_aria": "The piece at a glance", "brief_question": "The question",
        "brief_who": "Who it is for", "brief_map": "How the piece runs", "brief_layers": "Layers",
        "copy": "Copy link", "prev": "Previous", "next": "Next",
        "author_role": "Developer &amp; Creator · Records × AI",
        "author_bio": "Builds tools that connect public records with AI, and proves them with live URLs. Maintains two archival MCP servers and a public-sector AX harness.",
        "readtime": " min read", "back": "Blog home", "portfolio": "Portfolio",
        "blog_name": "Records & Reasoning",
        "comments_title": "Comments &amp; reactions",
        "comments_intro": "Sign in with GitHub to comment on this piece and add a reaction. The thread lives in this repository’s <b>Blog Comments</b> discussion category.",
        "comments_open": "Open on GitHub Discussions",
        "comments_note": "Comments are stored in the repository’s Discussions, not on this site. This page keeps none of them.",
        "comments_noscript": "The comment box needs JavaScript in the browser.",
        "built_post": "Hand-built static site — only the comments load from GitHub Discussions.",
    },
}

THEME_ICONS = (
    '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" data-icon-moon="1"><path d="M20.4 14.2A8.6 8.6 0 0 1 9.8 3.6a8.6 8.6 0 1 0 10.6 10.6Z"/></svg>'
    '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" data-icon-sun="1" hidden><circle cx="12" cy="12" r="4.2"/><path d="M12 2.4v2.3M12 19.3v2.3M2.4 12h2.3M19.3 12h2.3M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>'
)


def header(lang: str, blog_prefix: str, root_prefix: str, active: str, pair_href: str) -> str:
    u = UI[lang]
    cur_posts = ' aria-current="page"' if active == "posts" else ""
    cur_tracker = ' aria-current="page"' if active == "tracker" else ""
    pair_lang = "en" if lang == "ko" else "ko"
    mark = "기록과 <em>추론</em>" if lang == "ko" else "Records &amp; <em>Reasoning</em>"
    sub = "Records &amp; Reasoning" if lang == "ko" else "Archives × AI"
    return f"""<a class="skip" href="#main">{u['skip']}</a>
<div class="progress" aria-hidden="true"><span class="progress__bar"></span></div>
<header class="site">
  <div class="wrap site__in">
    <a class="brand" href="{blog_prefix}index.html" aria-label="{u['home']}">
      <span class="brand__mark">{mark}</span>
      <span class="brand__sub">{sub}</span>
    </a>
    <nav class="site__nav" aria-label="{u['nav_posts']}">
      <a href="{blog_prefix}index.html#posts"{cur_posts}>{u['nav_posts']}</a>
      <a href="{blog_prefix}mvp-tracker.html"{cur_tracker}>{u['nav_tracker']}</a>
      <a class="nav__hide" href="{root_prefix}index.html">{u['nav_portfolio']}</a>
      <a class="nav__rss" href="{blog_prefix}feed.xml" type="application/rss+xml">{u['rss']}</a>
      <a class="nav__lang" href="{pair_href}" hreflang="{pair_lang}" lang="{pair_lang}" title="{u['langtitle']}">{u['lang']}</a>
      <button type="button" class="nav__icon" data-theme-toggle aria-pressed="false" aria-label="{u['theme_light']}">{THEME_ICONS}</button>
    </nav>
  </div>
</header>"""


def comments_block(lang: str) -> str:
    """글 하단 댓글 구역 — 실제 iframe 은 blog.js 가 스크롤에 닿을 때 끼운다."""
    u = UI[lang]
    g = GISCUS
    return f"""      <section class="comments" id="comments" aria-labelledby="comments-title">
        <div class="comments__head">
          <h2 class="comments__title" id="comments-title">{u['comments_title']}</h2>
          <p class="comments__intro">{u['comments_intro']}</p>
        </div>
        <div class="comments__box" data-giscus
          data-repo="{g['repo']}" data-repo-id="{g['repo_id']}"
          data-category="{g['category']}" data-category-id="{g['category_id']}"
          data-mapping="{g['mapping']}" data-strict="0"
          data-reactions-enabled="{g['reactions']}" data-emit-metadata="0"
          data-input-position="top" data-theme="{g['theme_light']}" data-theme-dark="{g['theme_dark']}" data-lang="{lang}"
          data-loading="lazy">
          <noscript><p class="comments__note">{u['comments_noscript']} <a href="{g['category_url']}" rel="noopener">{u['comments_open']}</a></p></noscript>
        </div>
        <p class="comments__note">{u['comments_note']} <a href="{g['category_url']}" rel="noopener">{u['comments_open']}</a></p>
      </section>"""


def footer(lang: str, blog_prefix: str, root_prefix: str, with_comments: bool = False) -> str:
    u = UI[lang]
    mark = "기록과 추론" if lang == "ko" else "Records &amp; Reasoning"
    return f"""<footer class="foot">
  <div class="wrap">
    <div class="foot__grid">
      <div>
        <div class="foot__brand">{mark}</div>
        <p>{u['foot_tag']}</p>
      </div>
      <nav class="foot__links" aria-label="{u['foot_all']}">
        <a href="{blog_prefix}index.html#posts">{u['foot_all']}</a>
        <a href="{blog_prefix}mvp-tracker.html">{u['nav_tracker']}</a>
        <a href="{root_prefix}index.html">{u['portfolio']}</a>
        <a href="{blog_prefix}feed.xml">{u['rss']}</a>
      </nav>
    </div>
    <div class="foot__legal">
      <span>{u['rights']}</span>
      <span>{u['built_post'] if with_comments else u['built']}</span>
    </div>
  </div>
</footer>
<script src="{root_prefix}blog/blog.js" defer></script>"""


def reading_time(lang: str, text: str) -> int:
    if lang == "ko":
        units = len(re.sub(r"\s", "", text))
        return max(3, round(units / 600))
    words = len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'\-]*", text))
    return max(3, round(words / 240))


def strip_tags(s: str) -> str:
    s = re.sub(r"<pre.*?</pre>", " ", s, flags=re.S)
    s = re.sub(r"<[^>]+>", " ", s)
    return html.unescape(s)


# ── 조판: 날짜·수치가 줄바꿈으로 갈라지지 않게 ─────────────────────────────
# 출판 조판 규칙(B08)과 같은 자 — '2026. 12. 14.', '1,059자', 'p95 19ms'는
# 한 덩어리로 남아야 한다. 값은 그대로 두고 줄바꿈만 막는다.
NOWRAP_PATTERNS = [
    r"\d{4}년\s?\d{1,2}월\s?\d{1,2}일",                    # 2026년 12월 14일
    r"\d{4}\.\s?\d{1,2}\.\s?\d{1,2}\.?",                 # 2026. 12. 14.
    r"\d{1,2}월\s?\d{1,2}일",                                # 12월 14일
    r"\d{4}년",                                              # 2026년
    r"\d{1,2}:\d{2}(?::\d{2})?",                            # 08:30
    r"\d{2,3}-\d{3,4}-\d{4}",                               # 010-8311-8004
    # 수량 범위: 1.1~1.45초 · 12~20초
    r"\d[\d,\.]*\s?[~–]\s?\d[\d,\.]*\s?"
    r"(?:%|개월|시간|자리|바이트|ms|초|분|개|건|곳|채|명|배|원|쪽|회|종|줄|MB|GB|KB|px)?",
    # 큰 수 + 단위: 2만 행 · 3천 건
    r"\d[\d,\.]*\s?(?:만|억|천)\s?(?:행|건|명|개|자리|곳|초|분|시간|원|쪽|회|종|줄|바이트)?",
    # 수 + 단위 (붙여 쓴 것만): 231건 · 4.15M XP 아님 · 12초
    r"\d[\d,\.]*(?:%|개월|시간|자리|바이트|dpi|℃|ms|MB|GB|KB|TB|px|초|분|개|건|곳|채|명|배|원|쪽|회|종|줄|년)",
    # 영문 수 + 단위 (띄어 쓴 것): 1 MB · 17 ms
    r"\d[\d,\.]*\s(?:ms|MB|GB|KB|TB|px|fps|dpi|%)",
]
# 이 조각 뒤에 이어지는 글자가 낱말의 일부면 감싸지 않는다(1분기·2차 → 쪼개짐 금지)
PARTICLES = (
    "으로서", "으로", "에서", "에게", "에는", "까지", "부터", "보다", "처럼", "만큼", "이나", "이라",
    "라고", "이다", "이며", "이고", "이면", "은", "는", "이", "가", "을", "를", "에", "의", "로", "와",
    "과", "도", "만", "께", "서", "나", "랑", "며", "면", "고", "짜", "째",
)
NOWRAP_RX = re.compile("|".join(f"(?:{x})" for x in NOWRAP_PATTERNS))


def _is_boundary(rest: str) -> bool:
    """감싼 조각 바로 뒤가 낱말 경계인가(한글 낱말의 중간이면 안 된다)."""
    if not rest:
        return True
    ch = rest[0]
    if not ("\uac00" <= ch <= "\ud7a3"):
        return True
    return any(rest.startswith(p) for p in PARTICLES)


def _wrap_token(m: re.Match, chunk: str) -> str:
    token = m.group(0)
    if not token.strip() or not _is_boundary(chunk[m.end():m.end() + 2]):
        return token
    return f'<span class="nw">{token}</span>'


SKIP_TAGS = {"pre", "code", "svg", "script", "style", "textarea"}


def nowrap_tokens(doc: str) -> str:
    """본문 텍스트 노드에서 날짜·수치 덩어리를 <span class="nw">로 감싼다.

    코드·도해(SVG)는 글자 그대로 두어야 하므로 건드리지 않는다.
    """
    out: list[str] = []
    stack: list[str] = []
    pos = 0
    for m in re.finditer(r"<[^>]+>", doc):
        chunk = doc[pos:m.start()]
        if chunk:
            if not any(t in SKIP_TAGS for t in stack):
                chunk = NOWRAP_RX.sub(lambda mm: _wrap_token(mm, chunk), chunk)
            out.append(chunk)
        tag = m.group(0)
        out.append(tag)
        name = re.match(r"</?\s*([a-zA-Z0-9-]+)", tag)
        if name:
            n = name.group(1).lower()
            if tag.startswith("</"):
                if n in stack:
                    while stack and stack.pop() != n:
                        pass
            elif not tag.endswith("/>"):
                stack.append(n)
        pos = m.end()
    out.append(doc[pos:])
    return "".join(out)


def wrap_code(body: str, lang: str) -> str:
    """<pre><code> 를 파일 이름 막대가 있는 상자로. 바로 앞의 <!--code:이름--> 주석을 쓴다."""
    label = "복사" if lang == "ko" else "Copy"
    pattern = re.compile(r"(?:<!--code:([^>]*?)-->\s*)?<pre><code(?: class=\"language-([\w+-]+)\")?>(.*?)</code></pre>", re.S)

    def rep(m):
        fname = html.escape(m.group(1).strip()) if m.group(1) else ""
        code_lang = m.group(2) or "text"
        code = m.group(3)
        return (
            f'<div class="code"><div class="code__bar"><span class="fname">{fname or code_lang}</span>'
            f'<span class="lang">{code_lang}</span>'
            f'<button type="button" class="code__copy">{label}</button></div>'
            f"<pre><code>{code}</code></pre></div>"
        )

    return pattern.sub(rep, body)


def wrap_figures(body: str, lang: str) -> str:
    """도해를 좁은 화면에서도 읽히게 — 상자 안에서만 옆으로 넘긴다."""
    hint = "옆으로 넘겨 보세요 →" if lang == "ko" else "Scroll sideways →"

    def rep(m):
        inner = m.group(1)
        cap = re.search(r"<figcaption>(.*?)</figcaption>", inner, re.S)
        svg = inner.replace(cap.group(0), "") if cap else inner
        caption = f"<figcaption>{cap.group(1)}</figcaption>" if cap else ""
        return (f'<figure class="fig"><div class="fig__scroll">{svg}</div>'
                f'<p class="fig__hint">{hint}</p>{caption}</figure>')

    return re.sub(r"<figure>(.*?)</figure>", rep, body, flags=re.S)


def brief_box(post: dict, toc_tokens: list[dict], lang: str) -> str:
    """본문 앞 3단 브리핑 — 질문과 답 / 읽을 대상 / 이 글의 흐름(+층위).

    내용은 front matter 의 `brief:` 에서만 온다(scripts/blog_brief.py 가 검사).
    D2 처럼 독자가 5초 안에 '내 문제와 맞는 글인가'를 판단하게 하는 상자다.
    """
    u = UI[lang]
    b = post.get("brief") or {}

    def txt(v) -> str:
        return html.escape(re.sub(r"\s+", " ", str(v)).strip())

    q = txt(b.get("question", ""))
    a = txt(b.get("answer", ""))
    who = "".join(f"<li>{txt(x)}</li>" for x in (b.get("audience") or []) if str(x).strip())
    rows = []
    for i, t in enumerate([t for t in toc_tokens if t["level"] == 2]):
        label = html.unescape(re.sub(r"<[^>]+>", "", t["name"]))
        rows.append(f'<li><a href="#{t["id"]}"><span class="n">{i + 1:02d}</span><span>{html.escape(label)}</span></a></li>')
    layers = [txt(x) for x in (b.get("layers") or []) if str(x).strip()]
    layers_html = ""
    if layers:
        layers_html = (f'    <div class="brief__layers">\n'
                       f'      <p class="brief__k">{u["brief_layers"]}</p>\n'
                       f'      <ol>{"".join(f"<li>{x}</li>" for x in layers)}</ol>\n'
                       f'    </div>\n')
    box = f"""<aside class="brief" aria-label="{u['brief_aria']}">
    <div class="brief__cell brief__cell--q">
      <p class="brief__k">{u['brief_question']}</p>
      <p class="brief__ask">{q}</p>
      <p class="brief__ans">{a}</p>
    </div>
    <div class="brief__cell">
      <p class="brief__k">{u['brief_who']}</p>
      <ul class="brief__who">{who}</ul>
    </div>
    <div class="brief__cell">
      <p class="brief__k">{u['brief_map']}</p>
      <ol class="brief__map">{''.join(rows)}</ol>
    </div>
{layers_html}  </aside>"""
    return nowrap_tokens(box)


def load_posts() -> list[dict]:
    posts = []
    for lang in ("ko", "en"):
        for path in sorted((BLOG / "content" / lang).glob("*.md")):
            raw = path.read_text(encoding="utf-8")
            m = re.match(r"^---\n(.*?)\n---\n(.*)$", raw, re.S)
            if not m:
                raise SystemExit(f"front matter 없음: {path}")
            meta = yaml.safe_load(m.group(1)) or {}
            meta["body_md"] = m.group(2)
            meta["lang"] = lang
            meta.setdefault("date", "2026-12-12")
            if isinstance(meta["date"], dt.date):
                meta["date"] = meta["date"].isoformat()
            meta["_path"] = path
            posts.append(meta)
    return posts


def date_label(lang: str, iso: str) -> str:
    d = dt.date.fromisoformat(iso)
    if lang == "ko":
        return f"{d.year}년 {d.month}월 {d.day}일"
    return f"{d.strftime('%B')} {d.day}, {d.year}"


def render_post(post: dict, all_posts: list[dict]) -> tuple[str, int]:
    lang = post["lang"]
    u = UI[lang]
    md = markdown.Markdown(
        extensions=["extra", "toc", "sane_lists", "smarty", "md_in_html"],
        extension_configs={"toc": {"toc_depth": "2-3", "permalink": False, "slugify": slugify_unicode}},
    )
    body = md.convert(post["body_md"])
    body = body.replace(' markdown="1"', "")
    body = re.sub(r'<p><span class="callout__label">(.*?)</span></p>', r'<div class="callout__label">\1</div>', body, flags=re.S)
    body = wrap_code(body, lang)
    body = wrap_figures(body, lang)
    body = nowrap_tokens(body)
    hint = "옆으로 넘겨 보세요 →" if lang == "ko" else "Scroll sideways →"
    body = re.sub(r"<table>(.*?)</table>",
                  lambda m: f'<div class="table__scroll"><table>{m.group(1)}</table></div><p class="fig__hint">{hint}</p>',
                  body, flags=re.S)
    toc_tokens = md.toc_tokens

    if body.lstrip().startswith("<p>"):
        body = body.replace("<p>", '<p class="lead">', 1)

    # h2 번호 — 제목 앞에 01, 02 …
    counter = {"n": 0}

    def num_rep(m):
        counter["n"] += 1
        return m.group(1) + f'<span class="num">{counter["n"]:02d}</span>' + m.group(2) + m.group(3)

    body = re.sub(r'(<h2 id="[^"]*">)(.*?)(</h2>)', num_rep, body)

    minutes = reading_time(lang, strip_tags(body))

    toc_items = []
    for t in toc_tokens:
        if t["level"] not in (2, 3):
            continue
        label = html.unescape(re.sub(r"<[^>]+>", "", t["name"]))
        cls = f' class="depth-{t["level"]}"' if t["level"] == 3 else ""
        toc_items.append(f'<li{cls}><a href="#{t["id"]}">{html.escape(label)}</a></li>')
    toc_html = f"""<aside class="toc" aria-label="{u['toc']}">
  <div class="toc__title">{u['toc']}</div>
  <ol>{''.join(toc_items)}</ol>
</aside>"""

    brief_html = brief_box(post, toc_tokens, lang)

    same = [p for p in all_posts if p["lang"] == lang]
    same.sort(key=lambda p: (p["date"], p["slug"]), reverse=True)
    idx = next(i for i, p in enumerate(same) if p["slug"] == post["slug"])
    blog_prefix = "../"
    nav = []
    if idx + 1 < len(same):
        prev_post = same[idx + 1]
        nav.append(f'<a href="../posts/{prev_post["slug"]}.html"><span>{u["prev"]}</span><b>{html.escape(prev_post["title"])}</b></a>')
    if idx - 1 >= 0:
        next_post = same[idx - 1]
        nav.append(f'<a class="next" href="../posts/{next_post["slug"]}.html"><span>{u["next"]}</span><b>{html.escape(next_post["title"])}</b></a>')
    nav_html = f'<nav class="article__nav{" article__nav--single" if len(nav) == 1 else ""}" aria-label="{u["prev"]} / {u["next"]}">{"".join(nav)}</nav>' if nav else ""

    cat = CATS[post["category"]][lang]
    tags = "".join(f'<span class="tagline">{html.escape(t)}</span>' for t in post.get("tags", []))
    url = f"{SITE}/blog/{'en/' if lang == 'en' else ''}posts/{post['slug']}.html"
    author = "송창기" if lang == "ko" else "Chang-gi Song"
    initials = "송" if lang == "ko" else "CS"
    li_share = "https://www.linkedin.com/sharing/share-offsite/?url=" + html.escape(url, quote=True)
    x_share = ("https://twitter.com/intent/tweet?url=" + html.escape(url, quote=True)
               + "&text=" + html.escape(post["title"], quote=True))

    jsonld = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post["title"],
        "description": post["summary"],
        "datePublished": post["date"],
        "dateModified": post["date"],
        "inLanguage": lang,
        "author": {"@type": "Person", "name": author, "url": SITE + "/"},
        "mainEntityOfPage": url,
        "image": SITE + post.get("og", "/blog/og/default.png"),
        "keywords": ", ".join(post.get("tags", [])),
        "publisher": {"@type": "Person", "name": author},
    }

    levels = 2 if lang == "ko" else 3
    root_prefix = "../" * levels
    blog_prefix = root_prefix + "blog/" + ("en/" if lang == "en" else "")
    pair = post.get("pair")
    if pair:
        pair_href = "../" * levels + pair.lstrip("/")
        alt = f'<link rel="alternate" hreflang="{"en" if lang == "ko" else "ko"}" href="{SITE}{pair}">'
    else:
        pair_href = root_prefix + "blog/" + ("en/" if lang == "ko" else "")
        alt = ""
    og = post.get("og", "/blog/og/default.png")

    html_doc = f"""<!DOCTYPE html>
<html lang="{lang}" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(post['title'])} — {u['blog_name']}</title>
<meta name="description" content="{html.escape(post['summary'])}">
<meta name="author" content="{author}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="{lang}" href="{url}">
{alt}
<link rel="alternate" type="application/rss+xml" title="{u['blog_name']}" href="{blog_prefix}feed.xml">
<meta property="og:type" content="article">
<meta property="og:site_name" content="{u['blog_name']}">
<meta property="og:title" content="{html.escape(post['title'])}">
<meta property="og:description" content="{html.escape(post['summary'])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}{og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="{'ko_KR' if lang == 'ko' else 'en_US'}">
<meta property="article:published_time" content="{post['date']}">
<meta property="article:section" content="{html.escape(cat)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{html.escape(post['title'])}">
<meta name="twitter:description" content="{html.escape(post['summary'])}">
<meta name="twitter:image" content="{SITE}{og}">
<meta name="theme-color" content="#fbf8f1">
<link rel="icon" href="{root_prefix}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{root_prefix}assets/fonts/fonts.css">
<link rel="stylesheet" href="{root_prefix}blog/blog.css">
<script type="application/ld+json">{json.dumps(jsonld, ensure_ascii=False)}</script>
</head>
<body>
{header(lang, blog_prefix, root_prefix, 'posts', pair_href)}

<main id="main">
  <div class="wrap">
    <header class="article__head">
      <nav class="crumbs" aria-label="breadcrumb">
        <a href="{blog_prefix}index.html">{u['back']}</a>
        <span aria-hidden="true">/</span>
        <span>{html.escape(cat)}</span>
      </nav>
      <h1>{html.escape(post['title'])}</h1>
      <p class="article__dek">{html.escape(post['dek'])}</p>
      <div class="article__meta">
        <span>{author}</span><span class="sep" aria-hidden="true"></span>
        <span><b>{date_label(lang, post['date'])}</b></span><span class="sep" aria-hidden="true"></span>
        <span>{minutes}{u['readtime']}</span><span class="sep" aria-hidden="true"></span>
        <span>{html.escape(cat)}</span>
      </div>
      <div class="article__tags">{tags}</div>
    </header>
  </div>

  <div class="wrap">
    {brief_html}
  </div>

  <div class="wrap">
    <div class="article__grid">
      <article class="prose">
{body}
      </article>
      {toc_html}
    </div>
  </div>

  <div class="wrap">
    <div class="article__foot">
      <div class="share">
        <span class="share__label">{u['share']}</span>
        <a href="{li_share}" target="_blank" rel="noopener nofollow" aria-label="Share on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.6c0-1.34-.03-3.06-1.9-3.06-1.9 0-2.2 1.45-2.2 2.96V21H9V9Z"/></svg>{u['share_li']}</a>
        <a href="{x_share}" target="_blank" rel="noopener nofollow" aria-label="Share on X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-6.5L6.1 22H3l7.3-8.3L2.5 2h6.4l4.5 6L18.9 2Zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20Z"/></svg>{u['share_x']}</a>
        <button type="button" data-copy-link><span data-label>{u['copy']}</span></button>
      </div>

      <section class="author" aria-label="{author}">
        <div class="author__ph" aria-hidden="true">{initials}</div>
        <div>
          <h3>{author}</h3>
          <p>{u['author_role']}. {u['author_bio']}</p>
          <div class="author__links">
            <a href="{root_prefix}index.html">{u['portfolio']}</a>
            <a href="https://github.com/changgi" rel="noopener">GitHub</a>
            <a href="https://www.linkedin.com/in/changgi-song-b2914466" rel="noopener">LinkedIn</a>
            <a href="{blog_prefix}feed.xml">RSS</a>
          </div>
        </div>
      </section>
      {nav_html}
{comments_block(lang)}
    </div>
  </div>
</main>

{footer(lang, blog_prefix, root_prefix, with_comments=True)}
</body>
</html>
"""
    return html_doc, minutes


def card(post: dict, n: int, lang: str) -> str:
    cat = CATS[post["category"]][lang]
    d = dt.date.fromisoformat(post["date"])
    dlabel = f"{d.year}.{d.month:02d}.{d.day:02d}" if lang == "ko" else f"{d.strftime('%b')} {d.day}, {d.year}"
    tags_plain = " ".join(post.get("tags", []))
    search_text = html.escape(" ".join([post["title"], post["summary"], tags_plain, cat]).lower(), quote=True)
    minutes = post.get("_minutes", 6)
    read = f"{minutes}{UI[lang]['read']}"
    tags = "".join(f"<span>{html.escape(t)}</span>" for t in post.get("tags", []))
    return f"""    <article class="post" data-post data-cat="{post['category']}" data-search-text="{search_text}">
      <div class="post__meta">
        <span class="post__cat">{html.escape(cat)}</span>
        <span class="post__no">No. {n:02d}</span>
        <span>{dlabel}</span>
        <span class="post__read">· {read}</span>
      </div>
      <div class="post__body">
        <h3><a href="posts/{post['slug']}.html">{html.escape(post['title'])}</a></h3>
        <p class="post__dek">{html.escape(post['summary'])}</p>
        <div class="post__tags">{tags}</div>
      </div>
    </article>"""


def rebuild_index(lang: str, posts: list[dict]) -> None:
    path = BLOG / ("index.html" if lang == "ko" else "en/index.html")
    src = path.read_text(encoding="utf-8")
    sel = sorted([p for p in posts if p["lang"] == lang], key=lambda p: (p["date"], p["slug"]), reverse=True)
    cards = "\n".join(card(p, i + 1, lang) for i, p in enumerate(sel))
    src = re.sub(
        r"(<!-- POSTS:START -->)(.*?)(<!-- POSTS:END -->)",
        lambda m: m.group(1) + "\n" + cards + "\n    " + m.group(3),
        src,
        flags=re.S,
    )
    for key in CAT_ORDER + ["all"]:
        count = len(sel) if key == "all" else sum(1 for p in sel if p["category"] == key)
        src = re.sub(
            r'(data-filter="' + re.escape(key) + r'"[^>]*>.*?<span>)(\d+)(</span>)',  # nextsast:ignore ULTRA-CMD-003 — HTML data-filter 속성 보정용 정규식 문자열 — LDAP 아님
            lambda m: m.group(1) + str(count) + m.group(3),
            src,
            flags=re.S,
        )
    path.write_text(src, encoding="utf-8")


def build_feed(lang: str, posts: list[dict]) -> str:
    sel = sorted([p for p in posts if p["lang"] == lang], key=lambda p: (p["date"], p["slug"]), reverse=True)
    base = f"{SITE}/blog/" + ("en/" if lang == "en" else "")
    title = "기록과 추론" if lang == "ko" else "Records &amp; Reasoning"
    desc = (
        "공공 기록과 AI 사이에서 실제로 돌아가는 것을 씁니다. 송창기, 기록과 AI로 만드는 개발자 · 크리에이터."
        if lang == "ko"
        else "Engineering notes on what actually runs between public archives and AI. By Chang-gi Song."
    )
    items = []
    for p in sel:
        d = dt.datetime.fromisoformat(p["date"] + "T09:00:00+09:00")
        items.append(
            f"""    <item>
      <title>{html.escape(p['title'])}</title>
      <link>{base}posts/{p['slug']}.html</link>
      <guid isPermaLink="true">{base}posts/{p['slug']}.html</guid>
      <pubDate>{format_datetime(d)}</pubDate>
      <category>{html.escape(CATS[p['category']][lang])}</category>
      <description>{html.escape(p['summary'])}</description>
    </item>"""
        )
    now = dt.datetime.now(dt.timezone(dt.timedelta(hours=9)))
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>{title}</title>
    <link>{base}</link>
    <atom:link href="{base}feed.xml" rel="self" type="application/rss+xml"/>
    <description>{desc}</description>
    <language>{'ko-KR' if lang == 'ko' else 'en-US'}</language>
    <lastBuildDate>{format_datetime(now)}</lastBuildDate>
{chr(10).join(items)}
  </channel>
</rss>
"""


def style_gate(posts: list[dict]) -> list[str]:
    """문체 게이트 — AI 티 탐지(error)를 빌드 단계에서 강제한다.

    규칙은 scripts/blog_style.py 한 곳에 있다(국문 A~J·영문 26패턴).
    warn 은 보고만 하고, error 는 빌드를 멈춘다.
    """
    sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
    try:
        import blog_style
    except ImportError:  # pragma: no cover
        print("! blog_style.py 를 불러오지 못해 문체 게이트를 건너뜁니다")
        return []
    problems: list[str] = []
    errors = warns = 0
    for p in posts:
        rep = blog_style.check_file(p["_path"])
        errors += len(rep.errors)
        warns += len(rep.warns)
        for f in rep.errors:
            problems.append(
                f"문체 [{f.code}] {pathlib.Path(p['_path']).name}:{f.line} {f.label} — {f.match!r} ({f.count}회/허용 {f.allowed})"
            )
    print(f"style  error={errors} warn={warns} — 규칙 {len(blog_style.KO_RULES)}+{len(blog_style.EN_RULES)}")
    return problems


def brief_gate(posts: list[dict]) -> list[str]:
    """상단 브리핑 게이트 — question·answer·audience 가 빠진 글은 발행하지 않는다.

    규칙과 한도는 scripts/blog_brief.py 한 곳에 있다(2026-12-14 D2 구조 흡수).
    """
    sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
    try:
        import blog_brief
    except ImportError:  # pragma: no cover
        print("! blog_brief.py 를 불러오지 못해 브리핑 게이트를 건너뜁니다")
        return []
    problems: list[str] = []
    errors = warns = 0
    for p in posts:
        e, w = blog_brief.check_post(p["_path"])
        errors += len(e)
        warns += len(w)
        problems += [f"브리핑 {msg}" for msg in e]
    print(f"brief  error={errors} warn={warns} — 상단 3단 브리핑")
    return problems


def verify() -> list[str]:
    problems = []
    for lang in ("ko", "en"):
        folder = BLOG / ("en/posts" if lang == "en" else "posts")
        for path in sorted(folder.glob("*.html")):
            s = path.read_text(encoding="utf-8")
            if lang == "en":
                found = HAN.search(s)
                if found:
                    line = s[: found.start()].count("\n") + 1
                    problems.append(f"한글 잔존 {path.relative_to(ROOT)}:{line} … {s[max(0,found.start()-30):found.start()+30]!r}")
            if s.count("<h1") != 1:
                problems.append(f"h1 {s.count('<h1')}개 — {path.relative_to(ROOT)}")
            if "<footer" not in s:
                problems.append(f"footer 없음 — {path.relative_to(ROOT)}")
    for page in BLOG.rglob("*.html"):
        s = page.read_text(encoding="utf-8")
        for href in re.findall(r'href="([^"#?]+)(?:[#?][^"]*)?"', s):
            if href.startswith(("http", "mailto:", "//")) or not href:
                continue
            if not (page.parent / href).resolve().exists():
                problems.append(f"깨진 링크 {page.relative_to(ROOT)} → {href}")
    return problems


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--no-style", action="store_true", help="문체 게이트를 건너뛴다(권장하지 않음)")
    args = ap.parse_args()

    posts = load_posts()
    style_problems = [] if args.no_style else style_gate(posts)
    brief_problems = [] if args.no_style else brief_gate(posts)
    for p in posts:
        md = markdown.Markdown(extensions=["extra", "toc", "sane_lists", "smarty", "md_in_html"])
        p["_minutes"] = reading_time(p["lang"], strip_tags(md.convert(p["body_md"])))

    if args.check:
        problems = style_problems + brief_problems + verify()
        print("\n".join(problems) if problems else "OK — 문체 0 · 한글 잔존 0 · 깨진 링크 0")
        return 1 if problems else 0

    for p in posts:
        out_dir = BLOG / ("posts" if p["lang"] == "ko" else "en/posts")
        out_dir.mkdir(parents=True, exist_ok=True)
        doc, minutes = render_post(p, posts)
        p["_minutes"] = minutes
        (out_dir / f"{p['slug']}.html").write_text(doc, encoding="utf-8")
        print(f"post  {p['lang']}  {p['slug']}  {minutes}{UI[p['lang']]['read']}")

    for lang in ("ko", "en"):
        rebuild_index(lang, posts)
        feed = build_feed(lang, posts)
        (BLOG / ("feed.xml" if lang == "ko" else "en/feed.xml")).write_text(feed, encoding="utf-8")
        print(f"index {lang}  posts={sum(1 for p in posts if p['lang'] == lang)}")

    problems = style_problems + brief_problems + verify()
    if problems:
        print("\n검증 실패:")
        print("\n".join(problems))
        return 1
    print("검증 OK — 문체 error 0 · 브리핑 error 0 · 영문판 한글 잔존 0 · 내부 링크 0건 깨짐")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
