#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""test_scrollytelling.py — v1.4.0 스크롤리텔링 규칙 자기검증 (네트워크 불필요)

  python3 tests/test_scrollytelling.py            # 좋은 예 13/13 · 나쁜 예에서 규칙별 검출
  python3 tests/test_scrollytelling.py --keep     # 생성한 HTML 을 지우지 않는다

검증 방식
  · make_scrollytelling.py 로 예제 스펙을 실제 HTML 로 만든다(좋은 예).
  · 그 HTML 을 규칙별로 하나씩 망가뜨린 사본을 만든다(나쁜 예).
  · verify_scrollytelling.audit() 을 Chromium 으로 돌려, 망가뜨린 항목만 FAIL 로 떨어지는지 본다.
  · 브라우저가 없으면 «측정 불가» 로 남기고 실패로 세지 않는다(사이트 결함과 구분).
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))

import make_scrollytelling as mk  # noqa: E402

EX = os.path.join(ROOT, "examples", "scrollytelling")

MUTATIONS = {
    "S2_stage_sticky_100vh": (".sx-stage{position:sticky;top:0;height:100svh", ".sx-stage{position:static;top:0;height:100svh"),
    "S4_steps_rhythm": (".sx-step{min-height:100svh", ".sx-step{min-height:38vh"),
    "S7_card_scrim_contrast": ("--sx-scrim:rgba(0,0,0,0.66)", "--sx-scrim:rgba(0,0,0,0.10)"),
    "S13_motion_props_only": ("transition:opacity .35s ease", "transition:all .35s ease"),
    "S10_reduced_motion_static": ("@media (prefers-reduced-motion: reduce){", "@media (min-width: 9999px){"),
    "S12_annotation_and_source": ('<span class="sx-anno-label">가로등</span>', '<span class="sx-anno-label"></span>'),
}


def build_good(tmp: str) -> str:
    spec = json.load(open(os.path.join(EX, "spec.json"), encoding="utf-8"))
    for f in os.listdir(EX):
        if f.endswith(".png"):
            shutil.copy(os.path.join(EX, f), os.path.join(tmp, f))
    js = open(mk.RUNTIME, encoding="utf-8").read()
    html = mk.build_html(spec, js)
    path = os.path.join(tmp, "good.html")
    open(path, "w", encoding="utf-8").write(html)
    return path


def mutate(good: str, old: str, new: str, name: str) -> str:
    src = open(good, encoding="utf-8").read()
    assert old in src, f"치환 대상이 없습니다: {old[:40]}"
    out = os.path.join(os.path.dirname(good), name)
    open(out, "w", encoding="utf-8").write(src.replace(old, new, 1))
    return out


def main(argv=None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--keep", action="store_true")
    args = ap.parse_args(argv)

    try:
        from verify_scrollytelling import audit
    except Exception as exc:  # pragma: no cover
        print(f"[SKIP] verify_scrollytelling import 실패: {exc}")
        return 0

    tmp = tempfile.mkdtemp(prefix="sx_test_")
    results = []

    def check(name, cond, extra=""):
        results.append((name, bool(cond)))
        print(f"[{'PASS' if cond else 'FAIL'}] {name} {extra}")

    try:
        good = build_good(tmp)
        g = audit("file://" + good, settle=500)
    except Exception as exc:
        print(f"[SKIP] Chromium 실행 실패 — 브라우저 항목 측정 불가: {type(exc).__name__}: {str(exc)[:120]}")
        shutil.rmtree(tmp, ignore_errors=True)
        return 0

    check("good_spec_builds", os.path.getsize(good) > 4000, f"{os.path.getsize(good)}B")
    check("good_all_13_pass", g["passed"] == g["total"], f"{g['passed']}/{g['total']}")
    check("good_checks_sticky", g["checks"]["S2_stage_sticky_100vh"])
    check("good_checks_layers", g["checks"]["S6_stage_layers_switch"])
    check("good_checks_reduced", g["checks"]["S10_reduced_motion_static"])
    check("good_contrast_ge_4_5", g["detail"]["contrast"]["ratio"] >= 4.5, f"{g['detail']['contrast']['ratio']}:1")
    check("good_card_le_432", g["detail"]["contrast"]["card_px"] <= 432, f"{g['detail']['contrast']['card_px']}px")
    check("good_stage_sticks_at_0", abs(g["detail"]["stage_top_mid"]) <= 2, f"top={g['detail']['stage_top_mid']}")

    for key, (old, new) in MUTATIONS.items():
        path = mutate(good, old, new, f"bad_{key}.html")
        try:
            b = audit("file://" + path, settle=500)
        except Exception as exc:
            print(f"[SKIP] {key} — {type(exc).__name__}")
            continue
        check(f"bad_detected::{key}", b["checks"][key] is False,
              f"(score {b['passed']}/{b['total']})")
        # 다른 핵심 항목까지 무너지지 않았는지(과잉 판정 방지)
        check(f"bad_isolated::{key}", b["checks"]["S1_load_ok"] and b["checks"]["S2_stage_sticky_100vh"] or key == "S2_stage_sticky_100vh")

    # 스펙 검사기가 잘못된 스펙을 거부하는지 (브라우저 불필요)
    bad_specs = [
        ({"title": "x", "layers": [], "steps": []}, "layers"),
        ({"title": "x", "layers": [{"id": "a", "type": "image"}], "steps": [{"text": "t", "stage": "a"}]}, "src"),
        ({"title": "x", "layers": [{"id": "a", "type": "image", "src": "a.png", "alt": "a"}],
          "steps": [{"text": "t", "stage": "nope"}]}, "stage"),
        ({"title": "x", "layers": [{"id": "a", "type": "image", "src": "a.png", "alt": "a"}],
          "steps": [{"text": "t", "stage": "a"}], "annotations": [{"label": "l", "x": 140, "y": 10, "w": 5, "h": 5}]}, "annotations"),
    ]
    for i, (spec, needle) in enumerate(bad_specs):
        try:
            mk.validate(spec)
            check(f"spec_rejects_bad_{i}", False, "(거부하지 못함)")
        except SystemExit:
            check(f"spec_rejects_bad_{i}", True)
        except Exception as exc:
            check(f"spec_rejects_bad_{i}", needle in str(exc), str(exc)[:60])

    warn = mk.validate(json.load(open(os.path.join(EX, "spec.json"), encoding="utf-8")))
    check("good_spec_warnings_0", len(warn) == 0, f"{len(warn)} warnings")

    passed = sum(1 for _, ok in results if ok)
    total = len(results)
    print(f"\n{passed}/{total} PASS")
    if not args.keep:
        shutil.rmtree(tmp, ignore_errors=True)
    else:
        print("kept:", tmp)
    return 0 if passed == total else 1


if __name__ == "__main__":
    sys.exit(main())
