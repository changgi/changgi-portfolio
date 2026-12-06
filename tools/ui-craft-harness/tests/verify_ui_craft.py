#!/usr/bin/env python3
import argparse, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "scripts"))
from audit_ui_craft import audit

ap = argparse.ArgumentParser()
ap.add_argument("--url", required=True)
args = ap.parse_args()

res = audit(args.url)
checks = [
    ("http_200", res["http_status"] == 200),
    ("single_h1", res["h1_count"] == 1),
    ("has_footer", res["has_footer"]),
    ("has_viewport_meta", res["has_viewport"]),
    ("prefers_reduced_motion_present", res["has_reduced_motion"]),
    ("no_missing_img_alt", res["img_missing_alt"] == 0),
]
ok = True
for name, passed in checks:
    print(f"[{'PASS' if passed else 'FAIL'}] {name}")
    if not passed:
        ok = False
sys.exit(0 if ok else 1)
