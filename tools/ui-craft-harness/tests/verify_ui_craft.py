#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify_ui_craft.py — ui-craft-harness v1.2 판정기

  python3 tests/verify_ui_craft.py --url https://changgi.archives.ai.kr/     # core 6항목 게이트
  python3 tests/verify_ui_craft.py --file ../index.html --strict             # core + extended 9항목
  python3 tests/verify_ui_craft.py --url URL --min-score 95                  # 점수 게이트

판정
  core 6항목 = 게이트(실패 시 exit 1). 2026-12-06 이전과 같은 기준이라 29쪽 수치를 그대로 비교할 수 있다.
  extended 9항목 = --strict 일 때만 게이트. 없으면 참고 표시(ADVISORY)만 한다.
  --min-score 를 주면 craft_score(100점) 하한도 함께 건다.
"""
from __future__ import annotations

import argparse
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "scripts"))
from audit_ui_craft import audit, failed_names, LABELS  # noqa: E402


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="ui-craft v1.2 판정기")
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--url")
    g.add_argument("--file")
    ap.add_argument("--strict", action="store_true", help="extended 9항목도 게이트에 포함")
    ap.add_argument("--min-score", type=float, default=None, help="craft_score 하한(0~100)")
    ap.add_argument("--json", default=None)
    args = ap.parse_args(argv)

    res = audit(url=args.url, path=args.file)
    ok = res["strict_pass"] if args.strict else res["pass"]

    print(f"TARGET {res['target']}")
    for key, passed in res["checks"].items():
        print(f"[{'PASS' if passed else 'FAIL'}] {key:<32} {LABELS[key]}")
    for key, passed in res["extended"].items():
        tag = "PASS" if passed else ("FAIL" if args.strict else "ADVISORY")
        print(f"[{tag}] {key:<32} {LABELS[key]}")

    if not args.strict:
        miss = [k for k, v in res["extended"].items() if not v]
        if miss:
            print("  보완 후보: " + ", ".join(f"{k}({LABELS[k]})" for k in miss))

    print(f"CORE {res['core_passed']}/{res['core_total']} · EXT {res['ext_passed']}/{res['ext_total']}"
          f" · craft_score {res['score']} ({res['grade']})")
    if res.get("blocking_scripts"):
        print("  render-blocking script: " + ", ".join(res["blocking_scripts"]))
    if res.get("img_no_dims"):
        print("  치수 없는 img: " + ", ".join(res["img_no_dims"]))

    if args.min_score is not None and res["score"] < args.min_score:
        print(f"FAIL craft_score {res['score']} < min {args.min_score}")
        ok = False

    if args.json:
        import json
        with open(args.json, "w", encoding="utf-8") as fh:
            json.dump(res, fh, ensure_ascii=False, indent=2)

    print("VERDICT " + ("PASS" if ok else "FAIL"))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
