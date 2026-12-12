#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""publish-and-share-linkedin.py — 새 영문 글을 LinkedIn 포스트로 만들고 이력을 남긴다

  python3 scripts/publish-and-share-linkedin.py            # 새 글만 초안 생성
  python3 scripts/publish-and-share-linkedin.py --all      # 전부 다시 생성(--force)
  python3 scripts/publish-and-share-linkedin.py --list     # 상태 표만 보기
  python3 scripts/publish-and-share-linkedin.py --mark-posted <slug> --url <linkedin post url>

무엇을 하는가
  1) blog/content/en/*.md 의 front matter를 읽어 아직 이력에 없는 글을 찾는다
  2) 고공유형 구조로 LinkedIn 포스트 본문을 만든다
       첫 2줄 훅 → 문제 → 만든 것(수치 3줄) → 배운 것 → 링크 → 해시태그
  3) blog/linkedin/<slug>.md (본문+메타) 로 저장하고 blog/linkedin-history.json 에 기록
  4) --mark-posted 로 실제 게시 주소와 시각을 남긴다(다음 실행에서 중복 생성·게시 방지)

이 스크립트는 스스로 LinkedIn에 로그인하지 않는다. 게시는 사람이 확인한 세션(브라우저)에서
하고, 주소만 여기에 기록한다 — 자격 증명을 저장하지 않기 위한 경계다.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import pathlib
import re
import sys

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.exit("pip install pyyaml 이 필요합니다.")

ROOT = pathlib.Path(__file__).resolve().parents[1]
BLOG = ROOT / "blog"
CONTENT = BLOG / "content" / "en"
OUT = BLOG / "linkedin"
HISTORY = BLOG / "linkedin-history.json"
SITE = "https://changgi.archives.ai.kr"
MAX_LEN = 2900  # LinkedIn 상한 3,000자 — 여유를 둔다


def load_front_matter(path: pathlib.Path) -> dict:
    raw = path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n", raw, re.S)
    if not m:
        return {}
    meta = yaml.safe_load(m.group(1)) or {}
    if isinstance(meta.get("date"), dt.date):
        meta["date"] = meta["date"].isoformat()
    return meta


def load_history() -> dict:
    if HISTORY.exists():
        return json.loads(HISTORY.read_text(encoding="utf-8"))
    return {"version": 1, "updated": None, "posts": []}


def save_history(history: dict) -> None:
    history["updated"] = dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).isoformat(timespec="seconds")
    HISTORY.write_text(json.dumps(history, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def compose(meta: dict) -> str:
    hook = (meta.get("hook") or meta.get("summary", "")).strip()
    problem = (meta.get("linkedin_problem") or meta.get("dek", "")).strip()
    points = meta.get("linkedin_points") or []
    lesson = (meta.get("linkedin_lesson") or "").strip()
    tags = meta.get("hashtags") or ["#AI", "#Archives"]
    url = f"{SITE}/blog/en/posts/{meta['slug']}.html"

    lines = [hook, "", problem, "", "What we built:"]
    for p in points:
        lines.append(f"• {p}")
    if lesson:
        lines += ["", lesson]
    lines += ["", f"Full write-up (no paywall): {url}", "", " ".join(tags)]
    text = "\n".join(lines).strip()
    if len(text) > MAX_LEN:
        text = text[: MAX_LEN - 1].rstrip() + "…"
    return text


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--all", action="store_true", help="이미 만든 초안도 다시 만든다")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--mark-posted", metavar="SLUG")
    ap.add_argument("--url", help="게시된 LinkedIn 글 주소")
    args = ap.parse_args()

    history = load_history()
    by_slug = {p["slug"]: p for p in history["posts"]}

    if args.mark_posted:
        if args.mark_posted not in by_slug:
            print(f"이력에 없는 글: {args.mark_posted}")
            return 2
        entry = by_slug[args.mark_posted]
        entry["status"] = "posted"
        entry["posted_at"] = dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).isoformat(timespec="seconds")
        if args.url:
            entry["linkedin_url"] = args.url
        save_history(history)
        print(f"posted  {args.mark_posted}  {entry.get('linkedin_url') or '(url 없음)'}")
        return 0

    metas = [load_front_matter(p) for p in sorted(CONTENT.glob("*.md"))]
    metas = [m for m in metas if m.get("slug")]

    if args.list:
        for m in sorted(metas, key=lambda x: x.get("date", ""), reverse=True):
            e = by_slug.get(m["slug"])
            state = e["status"] if e else "—"
            url = (e or {}).get("linkedin_url") or ""
            print(f"{m.get('date','')}  {m['slug']:40} {state:8} {url}")
        return 0

    OUT.mkdir(exist_ok=True)
    made = 0
    for m in sorted(metas, key=lambda x: (x.get("date", ""), x["slug"])):
        if m["slug"] in by_slug and not (args.all or args.force):
            continue
        text = compose(m)
        path = OUT / f"{m['slug']}.md"
        front = {
            "title": m.get("title"),
            "slug": m["slug"],
            "lang": "en",
            "article": f"{SITE}/blog/en/posts/{m['slug']}.html",
            "image": f"{SITE}{m.get('og','')}",
            "status": "drafted",
            "generated_at": dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).isoformat(timespec="seconds"),
        }
        path.write_text(
            "---\n" + yaml.safe_dump(front, allow_unicode=True, sort_keys=False) + "---\n\n" + text + "\n",
            encoding="utf-8",
        )
        by_slug[m["slug"]] = {
            "slug": m["slug"],
            "title": m.get("title"),
            "article": front["article"],
            "file": str(path.relative_to(ROOT)),
            "status": "drafted",
            "generated_at": front["generated_at"],
            "posted_at": None,
            "linkedin_url": None,
            "chars": len(text),
        }
        made += 1
        print(f"draft   {path.relative_to(ROOT)}  ({len(text)} chars)")

    history["posts"] = sorted(by_slug.values(), key=lambda x: x.get("generated_at") or "")
    save_history(history)
    if not made:
        print("새 글 없음 — 초안은 최신입니다.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
