#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify_all.py — 전시장 전체 주소를 verify_ui_craft 와 같은 6개 항목으로 한 번에 검사한다.

사용 예
  python3 tests/verify_all.py                      # 사이트 자신 + urls.txt(28개)
  python3 tests/verify_all.py --no-base            # urls.txt 만
  python3 tests/verify_all.py --list my.txt --json out.json
  python3 tests/verify_all.py https://example.com  # 인자로 준 주소만

검사 항목 (verify_ui_craft.py 와 동일)
  http_200 · single_h1 · has_footer · has_viewport_meta ·
  prefers_reduced_motion_present · no_missing_img_alt

한 주소라도 실패하면 종료코드 1. 결과는 사람이 읽는 표 + JSON 파일로 남긴다.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
import urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "scripts"))
from audit_ui_craft import audit  # noqa: E402

DEFAULT_BASE = "https://changgi.archives.ai.kr/"
DEFAULT_LIST = os.path.join(os.path.dirname(HERE), "urls.txt")
CHECK_LABELS = {
    "http_200": "HTTP 200",
    "single_h1": "single <h1>",
    "has_footer": "<footer>",
    "has_viewport_meta": "viewport meta",
    "prefers_reduced_motion_present": "prefers-reduced-motion",
    "no_missing_img_alt": "img alt",
}


def read_urls(path: str) -> list[str]:
    """urls.txt: 빈 줄·`#` 주석 무시, 앞머리 `01 ` 같은 번호와 줄 끝 주석은 떼어낸다."""
    urls = []
    with open(path, encoding="utf-8") as fh:
        for raw in fh:
            line = raw.split("#", 1)[0].strip()
            if not line:
                continue
            line = re.sub(r"^\d{1,3}[.)\s]+", "", line).strip()
            if line:
                urls.append(line)
    return urls


def check(url: str) -> dict:
    rec: dict = {"url": url}
    try:
        r = audit(url)
        checks = {
            "http_200": r["http_status"] == 200,
            "single_h1": r["h1_count"] == 1,
            "has_footer": bool(r["has_footer"]),
            "has_viewport_meta": bool(r["has_viewport"]),
            "prefers_reduced_motion_present": bool(r["has_reduced_motion"]),
            "no_missing_img_alt": r["img_missing_alt"] == 0,
        }
        rec.update(r)
        rec["checks"] = checks
        rec["failed"] = [k for k, v in checks.items() if not v]
        rec["pass"] = not rec["failed"]
    except Exception as exc:  # 연결·파싱 실패도 한 줄로 남긴다
        rec.update({"pass": False, "failed": ["fetch"], "error": f"{type(exc).__name__}: {exc}"})
    return rec


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="ui-craft 6항목 일괄 검증")
    ap.add_argument("targets", nargs="*", help="검사할 주소 (없으면 --list 파일 사용)")
    ap.add_argument("--list", dest="list_file", default=DEFAULT_LIST, help="주소 목록 파일 (기본 urls.txt)")
    ap.add_argument("--base", default=DEFAULT_BASE, help="상대 경로를 풀 기준 주소이자, 첫 검사 대상")
    ap.add_argument("--no-base", action="store_true", help="--base 사이트 자신은 검사하지 않음")
    ap.add_argument("--json", default=None, help="결과 JSON 경로")
    ap.add_argument("--delay", type=float, default=0.2, help="주소 사이 대기(초, 기본 0.2)")
    args = ap.parse_args(argv)

    if args.targets:
        urls = list(args.targets)
    else:
        if not os.path.exists(args.list_file):
            ap.error(f"주소 목록을 찾을 수 없습니다: {args.list_file}")
        urls = read_urls(args.list_file)
    # 상대 경로(public-ax.html)는 --base 로 풀어 둔다. --no-base 는 '사이트 자신을 채점하지 않는다'는 뜻일 뿐이다.
    urls = [urllib.parse.urljoin(args.base, u) for u in urls]
    if not args.no_base:
        urls = [args.base] + [u for u in urls if u != args.base]

    results = []
    for i, url in enumerate(urls, 1):
        rec = check(url)
        rec["no"] = i
        results.append(rec)
        tail = ""
        if not rec["pass"]:
            tail = "  ← " + (rec.get("error") or ", ".join(CHECK_LABELS.get(k, k) for k in rec["failed"]))
        print(f"{i:02d} [{'PASS' if rec['pass'] else 'FAIL'}] {url}{tail}", flush=True)
        if args.delay:
            time.sleep(args.delay)

    passed = sum(1 for r in results if r["pass"])
    print(f"\nTOTAL {len(results)} · PASS {passed} · FAIL {len(results) - passed}")

    if args.json:
        payload = {
            "generated_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
            "base": None if args.no_base else args.base,
            "total": len(results),
            "pass": passed,
            "fail": len(results) - passed,
            "results": results,
        }
        with open(args.json, "w", encoding="utf-8") as fh:
            json.dump(payload, fh, ensure_ascii=False, indent=2)
        print(f"JSON → {args.json}")

    return 0 if passed == len(results) else 1


if __name__ == "__main__":
    sys.exit(main())
