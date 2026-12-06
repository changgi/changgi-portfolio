#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify_all.py — 전시장 전체 주소를 ui-craft v1.2 로 한 번에 검사한다.

사용 예
  python3 tests/verify_all.py                      # 사이트 자신 + urls.txt(28개) = 29쪽, core 6항목 게이트
  python3 tests/verify_all.py --strict             # extended 9항목까지 게이트(우리가 소유한 페이지용)
  python3 tests/verify_all.py --no-base            # urls.txt 만
  python3 tests/verify_all.py --list my.txt --json out.json
  python3 tests/verify_all.py https://example.com  # 인자로 준 주소만

판정
  core 6항목  http_200 · single_h1 · has_footer · has_viewport_meta ·
             prefers_reduced_motion_present · no_missing_img_alt   → 실패 시 exit 1
  extended 9항목 (v1.2 신규)                                          → 기본은 참고, --strict 이면 게이트
             html_lang · no_zoom_block · img_dimensions · font_display · focus_visible ·
             no_transition_all · touch_action · theme_color_meta · non_blocking_scripts
  craft_score  core 60점 + extended 40점 = 100점, 등급 A+/A/B/C/D

한 주소라도 게이트에서 실패하면 종료코드 1. 결과는 사람이 읽는 표 + JSON 파일로 남긴다.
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
from audit_ui_craft import audit, LABELS  # noqa: E402

DEFAULT_BASE = "https://changgi.archives.ai.kr/"
DEFAULT_LIST = os.path.join(os.path.dirname(HERE), "urls.txt")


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
        r = audit(url=url)
        rec.update(r)
        rec["failed"] = [k for k, v in r["checks"].items() if not v]
        rec["ext_failed"] = [k for k, v in r["extended"].items() if not v]
        rec["pass"] = not rec["failed"]
        rec["strict_pass"] = rec["pass"] and not rec["ext_failed"]
    except Exception as exc:  # 연결·파싱 실패도 한 줄로 남긴다
        rec.update({"pass": False, "strict_pass": False, "score": 0.0, "grade": "-",
                    "failed": ["fetch"], "ext_failed": [],
                    "error": f"{type(exc).__name__}: {exc}"})
    return rec


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="ui-craft v1.2 일괄 검증")
    ap.add_argument("targets", nargs="*", help="검사할 주소 (없으면 --list 파일 사용)")
    ap.add_argument("--list", dest="list_file", default=DEFAULT_LIST, help="주소 목록 파일 (기본 urls.txt)")
    ap.add_argument("--base", default=DEFAULT_BASE, help="상대 경로를 풀 기준 주소이자, 첫 검사 대상")
    ap.add_argument("--no-base", action="store_true", help="--base 사이트 자신은 검사하지 않음")
    ap.add_argument("--strict", action="store_true", help="extended 9항목까지 게이트에 포함")
    ap.add_argument("--min-score", type=float, default=None, help="craft_score 하한")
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
        good = rec["strict_pass"] if args.strict else rec["pass"]
        tail = ""
        if not rec["pass"]:
            tail = "  ← " + (rec.get("error") or ", ".join(LABELS.get(k, k) for k in rec["failed"]))
        elif args.strict and rec["ext_failed"]:
            tail = "  ← " + ", ".join(LABELS.get(k, k) for k in rec["ext_failed"])
        score = rec.get("score")
        print(f"{i:02d} [{'PASS' if good else 'FAIL'}] {url}"
              f"  ({rec.get('grade', '-')} {score if score is not None else '-'}"
              f" · ext {9 - len(rec.get('ext_failed', []))}/9){tail}", flush=True)
        if args.delay:
            time.sleep(args.delay)

    passed = sum(1 for r in results if r["pass"])
    strict_passed = sum(1 for r in results if r["strict_pass"])
    scores = [r["score"] for r in results if isinstance(r.get("score"), (int, float))]
    avg = round(sum(scores) / len(scores), 1) if scores else 0.0
    print(f"\nTOTAL {len(results)} · CORE PASS {passed} · STRICT PASS {strict_passed}"
          f" · craft 평균 {avg}")

    # extended 항목별 실패 집계 — 다음 라운드에서 어디를 보완할지 바로 보이게.
    tally: dict[str, int] = {}
    for r in results:
        for k in r.get("ext_failed", []):
            tally[k] = tally.get(k, 0) + 1
    if tally:
        print("extended 미통과 집계: " + ", ".join(
            f"{LABELS.get(k, k)} {v}쪽" for k, v in sorted(tally.items(), key=lambda x: -x[1])))

    ok = strict_passed == len(results) if args.strict else passed == len(results)
    if args.min_score is not None and avg < args.min_score:
        print(f"craft 평균 {avg} < min {args.min_score}")
        ok = False

    if args.json:
        payload = {
            "generated_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
            "harness_version": results[0].get("version") if results else None,
            "base": None if args.no_base else args.base,
            "total": len(results),
            "pass": passed,
            "strict_pass": strict_passed,
            "avg_score": avg,
            "ext_tally": tally,
            "results": results,
        }
        with open(args.json, "w", encoding="utf-8") as fh:
            json.dump(payload, fh, ensure_ascii=False, indent=2)
        print(f"JSON → {args.json}")

    print("VERDICT " + ("PASS" if ok else "FAIL"))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
