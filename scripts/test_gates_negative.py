#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""test_gates_negative.py — 게이트가 '가짜 통과'하지 않는지 스스로 시험한다 (Negative / Mutation Self-Test)

왜 필요한가
  2026-12-17 올리브영 테크 컨퍼런스 `O-9` 의 문장: "만들어 두는 게 아니라 지켜지게 만드는."
  검사기가 늘 통과하면 검사기가 아니라 장식이다. 규칙을 지웠거나 정규식이 어긋나
  아무것도 잡지 못해도 초록불은 그대로다. 이 스크립트는 게이트마다 **일부러 결함을 넣은
  표본**을 먹여, 실제로 빨간불이 되는지 확인한다. 결함을 잡지 못하면 실패다.

무엇을 시험하나
  ① scripts/blog_style.py        — 금지 문체(국문·영문)를 실제로 error 로 올리는가,
                                   코드 블록 안의 같은 문구는 건드리지 않는가,
                                   멀쩡한 글은 통과시키는가, 진짜 발행 글에 결함을 넣으면 잡는가
  ② tools/ui-craft-harness        — 깨진 HTML(언어·h1·footer·alt·viewport·transition·CDN)을
     (= ai-dev-toolkit 의 감사기)  감점하는가, 한 항목만 지운 변이(mutation)를 그 항목에서 잡는가,
                                   정상 페이지는 100.0 A+ 로 통과시키는가, 도구 자체 시험은 통과하는가
  ③ scripts/verify_doc_sync.py    — 옛 수치를 현재 주장으로 쓰면 어긋남으로 잡는가,
                                   날짜가 붙은 기록은 봐주는가, `doc-sync:keep` 표시를 따르는가
  ④ scripts/copy_gate.py          — 관문이 나쁜 글과 좋은 글을 가르는가 (humanizer 가 있을 때)

쓰는 법
  python3 scripts/test_gates_negative.py
  python3 scripts/test_gates_negative.py --json reports/gates-negative.json
  AI_DEV_TOOLKIT=/path/to/ai-dev-toolkit python3 scripts/test_gates_negative.py

종료코드: 시험 하나라도 실패하면 1. 건너뛴 항목은 실패로 세지 않고 따로 보고한다.
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
TOOLKIT = pathlib.Path(os.environ.get("AI_DEV_TOOLKIT", ROOT.parent / "ai-dev-toolkit"))
AUDIT = TOOLKIT / "skills" / "web-release-gate" / "scripts" / "audit_ui_craft.py"
AUDIT_TESTS = TOOLKIT / "skills" / "web-release-gate" / "tests" / "test_gate.py"

RESULTS: list[dict] = []


def record(name: str, ok: bool | None, detail: str, skipped: bool = False) -> None:
    RESULTS.append({"case": name, "ok": ok, "detail": detail, "skipped": skipped})
    mark = "SKIP" if skipped else ("PASS" if ok else "FAIL")
    print(f"  [{mark:4}] {name} — {detail}")


def load_module(path: pathlib.Path, name: str):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


# ── ① 블로그 문체 게이트 ─────────────────────────────────────────────────
def test_blog_style(tmp: pathlib.Path) -> None:
    style = load_module(ROOT / "scripts" / "blog_style.py", "blog_style")

    ko_bad = (
        "# 시험 표본\n\n"
        "이 판단은 현장 경험에 근거해 내려진 것으로 판단되어진다. "
        "이번 개편은 주목할 만한 성과이며, 기록관리 현장에 의미가 크다. "
        "이제 우리 기관도 생성형 AI를 도입해야 할 때입니다.\n"
    )
    rep = style.check_text(ko_bad, "ko", "fixture/ko-bad.md")
    codes = {f.code for f in rep.errors}
    want = {"A-8", "D-2", "D-6"}
    ok = want <= codes
    record("blog_style · 국문 금지 문체 3종을 error 로", ok,
           f"잡은 규칙 {sorted(codes) or '없음'} (기대 {sorted(want)})")

    en_bad = (
        "This shift stands as a testament to the team. Let that sink in. "
        "Here's the thing: the pipeline changed in March, and the queue drained by noon.\n"
    )
    rep = style.check_text(en_bad, "en", "fixture/en-bad.md")
    codes = {f.code for f in rep.errors}
    ok = bool(codes)
    record("blog_style · 영문 금지 문체를 error 로", ok, f"잡은 규칙 {sorted(codes) or '없음'}")

    ko_good = (
        "# 시험 표본\n\n"
        "2023년에 다시 심사한 건은 17건이었고, 지난해에는 4건이었습니다. 판정표는 여섯 열뿐입니다. "
        "다음 달에는 폐기 목록을 자동으로 만들 차례입니다. 지난번에도 서식이 달라서 두 번 다시 했습니다.\n"
    )
    rep = style.check_text(ko_good, "ko", "fixture/ko-good.md")
    record("blog_style · 멀쩡한 글은 통과(거짓 양성 없음)", not rep.errors,
           f"error {len(rep.errors)} · warn {len(rep.warns)}")

    fenced = "```\n이 판단은 판단되어진다. 이번 개편은 주목할 만하다. 지금이 바로 할 때입니다.\n```\n"
    rep = style.check_text(fenced, "ko", "fixture/fenced.md")
    record("blog_style · 코드 블록 안 문구는 세지 않음(마스킹)", not rep.errors,
           f"error {len(rep.errors)}")

    posts = sorted((ROOT / "blog" / "content" / "ko").glob("*.md"), key=lambda p: p.stat().st_mtime)
    if not posts:
        record("blog_style · 발행 글 변이 시험", None, "blog/content/ko 글이 없음", skipped=True)
        return
    post = posts[-1]
    base = style.check_file(post)
    mutated = post.read_text(encoding="utf-8") + "\n\n결론적으로 이 변화는 주목할 만한 성과이며, 지금이 바로 멈추지 말아야 할 때입니다.\n"
    after = style.check_text(mutated, "ko", str(post))
    ok = len(after.errors) > len(base.errors)
    record("blog_style · 발행 글에 결함을 넣으면 잡음", ok,
           f"{post.name}: error {len(base.errors)} → {len(after.errors)}")


# ── ② UI 크래프트 감사기 ────────────────────────────────────────────────
GOOD_HTML = """<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0b1020">
<title>게이트 시험 표본</title>
<style>
  body{margin:0;font:16px/1.6 system-ui;background:#0b1020;color:#eef2ff;touch-action:manipulation}
  a:focus-visible,button:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}
  .fade{transition:opacity .2s ease}
  @media (prefers-reduced-motion: reduce){*{animation:none;transition:none}}
</style>
</head>
<body>
<main>
  <h1>게이트 시험 표본</h1>
  <p><img src="thumb.png" width="320" height="180" alt="표본 그림" loading="lazy"></p>
  <p class="fade">한 문단. 수치는 실측만 적는다.</p>
</main>
<footer><p>시험용</p></footer>
</body>
</html>
"""

BAD_HTML = """<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<title>깨진 표본</title>
<script src="https://cdn.example.com/lib.js"></script>
<style>
  body{font:16px/1.6 system-ui}
  .card{transition:all .4s ease}
</style>
</head>
<body>
<h1>첫 제목</h1>
<h1>두 번째 제목</h1>
<p><img src="a.png"></p>
<p><a href="#">더 보기</a> <a href="#">자세히</a></p>
</body>
</html>
"""


def run_audit(path: pathlib.Path, out: pathlib.Path) -> dict:
    cmd = [sys.executable, str(AUDIT), "--file", str(path), "--json", str(out)]
    subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    return json.loads(out.read_text(encoding="utf-8"))


def test_ui_craft(tmp: pathlib.Path) -> None:
    if not AUDIT.exists():
        for name in ("ui-craft · 깨진 HTML 감점", "ui-craft · 변이 4종", "ui-craft · 정상 100.0",
                     "ui-craft · 감사기 자체 시험"):
            record(name, None, f"감사기 없음: {AUDIT}", skipped=True)
        return

    good = tmp / "good.html"
    good.write_text(GOOD_HTML, encoding="utf-8")
    bad = tmp / "bad.html"
    bad.write_text(BAD_HTML, encoding="utf-8")

    rec = run_audit(bad, tmp / "bad.json")
    ext = rec["extended"]
    core = rec["checks"]
    want_core = ("single_h1", "has_footer", "no_missing_img_alt")
    want_ext = ("html_lang", "no_zoom_block", "no_transition_all", "non_blocking_scripts", "theme_color_meta")
    missed = [k for k in want_core if core.get(k)] + [k for k in want_ext if ext.get(k)]
    ok = bool(missed) is False and rec["score"] < 60
    record("ui-craft · 깨진 HTML을 감점", ok,
           f"점수 {rec['score']} {rec['grade']} · 못 잡은 항목 {missed or '없음'}")

    rec = run_audit(good, tmp / "good.json")
    ok = rec["score"] == 100.0 and rec["strict_pass"]
    record("ui-craft · 정상 페이지 100.0 A+", ok, f"점수 {rec['score']} {rec['grade']} · strict {rec['strict_pass']}")

    mutations = [
        ("img-alt", GOOD_HTML.replace(' alt="표본 그림"', ""), "img_missing_alt", "img", rec),
        ("footer", GOOD_HTML.replace("<footer><p>시험용</p></footer>", ""), "has_footer", "core", None),
        ("transition-all", GOOD_HTML.replace("transition:opacity .2s ease", "transition:all .2s ease"),
         "no_transition_all", "ext", None),
        ("focus", GOOD_HTML.replace("a:focus-visible,button:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}", ""),
         "focus_visible", "ext", None),
    ]
    caught = []
    for slug, html, key, where, _ in mutations:
        f = tmp / f"mut-{slug}.html"
        f.write_text(html, encoding="utf-8")
        r = run_audit(f, tmp / f"mut-{slug}.json")
        if key == "img_missing_alt":
            hit = r["img_missing_alt"] > 0
        elif where == "core":
            hit = r["checks"].get(key) is False
        else:
            hit = r["extended"].get(key) is False
        caught.append((slug, hit, r["score"]))
    ok = all(hit for _, hit, _ in caught) and all(score < 100.0 for _, _, score in caught)
    record("ui-craft · 항목 하나만 지운 변이를 그 항목에서 잡음", ok,
           " · ".join(f"{slug}={'잡음' if hit else '놓침'}({score})" for slug, hit, score in caught))

    if AUDIT_TESTS.exists():
        p = subprocess.run([sys.executable, str(AUDIT_TESTS)], capture_output=True, text=True, timeout=180)
        tail = (p.stdout.strip().splitlines() or [""])[-1]
        record("ui-craft · 감사기 자체 시험 통과", p.returncode == 0, f"exit {p.returncode} · {tail[:110]}")
    else:
        record("ui-craft · 감사기 자체 시험 통과", None, f"없음: {AUDIT_TESTS}", skipped=True)


# ── ③ 문서–코드 수치 동기화 게이트 ───────────────────────────────────────
def test_doc_sync(tmp: pathlib.Path) -> None:
    ds = load_module(ROOT / "scripts" / "verify_doc_sync.py", "verify_doc_sync")
    facts = {
        "version": 1, "scan": ["*.html"], "history_window_lines": 3,
        "history_markers": ["\\b20\\d{2}-\\d{2}-\\d{2}\\b"], "keep_marker": "doc-sync:keep",
        "exempt_files": {}, "history_files": {},
        "facts": [{"id": "t", "project": "p", "label": "l", "value": "526",
                   "stale": ["417/417"], "severity": "fail"}],
    }

    drift = tmp / "drift.html"
    drift.write_text("<p>하네스 검사 <b>417/417</b> 통과</p>\n", encoding="utf-8")
    res = ds.scan(facts, tmp, probe=False)
    fails = [h for h in res["hits"] if h["status"] == "fail"]
    record("doc-sync · 옛 수치를 현재 주장으로 쓰면 잡음", len(fails) == 1,
           f"어긋남 {len(fails)}건")

    current = tmp / "current.html"
    current.write_text("<p>하네스 검사 <b>526/526</b> 통과</p>\n", encoding="utf-8")
    drift.unlink()
    res = ds.scan(facts, tmp, probe=False)
    record("doc-sync · 맞는 수치는 조용함", not res["hits"], f"지적 {len(res['hits'])}건")

    dated = tmp / "dated.html"
    dated.write_text("<p>2026-12-05 기준 하네스 검사 <b>417/417</b></p>\n", encoding="utf-8")
    current.unlink()
    res = ds.scan(facts, tmp, probe=False)
    record("doc-sync · 날짜가 붙은 기록은 봐줌", [h["status"] for h in res["hits"]] == ["history"],
           f"상태 {[h['status'] for h in res['hits']]}")

    kept = tmp / "kept.html"
    kept.write_text("<!-- doc-sync:keep 출간본 -->\n<p>검사 <b>417/417</b></p>\n", encoding="utf-8")
    dated.unlink()
    res = ds.scan(facts, tmp, probe=False)
    record("doc-sync · keep 표시를 따름", [h["status"] for h in res["hits"]] == ["keep"],
           f"상태 {[h['status'] for h in res['hits']]}")

    kept.unlink()
    full = ds.load_facts(ROOT / "scripts" / "doc_sync_facts.json")
    res = ds.scan(full, ROOT, probe=True)
    fails = [h for h in res["hits"] if h["status"] == "fail"]
    probe_bad = [p for p in res["probes"] if p["measured"] and not p["ok"]]
    record("doc-sync · 실제 사이트 42면 전수", not fails and not probe_bad,
           f"어긋남 {len(fails)} · 실물 불일치 {len(probe_bad)} · 확인 {sum(1 for h in res['hits'] if h['status'] == 'warn')}")


# ── ④ 글 관문(copy_gate) ────────────────────────────────────────────────
def test_copy_gate() -> None:
    script = ROOT / "scripts" / "copy_gate.py"
    humanizer = ROOT.parent / "ai-dev-toolkit" / "skills" / "humanizer" / "scripts" / "humanizer_audit.py"
    if not script.exists() or not humanizer.exists():
        record("copy_gate · 나쁜 글/좋은 글 가르기", None, "humanizer 없음", skipped=True)
        return
    p = subprocess.run([sys.executable, str(script), "--selftest"], capture_output=True, text=True, timeout=240)
    tail = [l.strip() for l in p.stdout.strip().splitlines() if l.strip()][-1:] or [""]
    record("copy_gate · 나쁜 글/좋은 글 가르기", p.returncode == 0, f"exit {p.returncode} · {tail[0][:110]}")


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="게이트 음성/변이 자기시험")
    ap.add_argument("--json", default=None, help="결과 JSON 저장 경로")
    args = ap.parse_args(argv)

    print(f"게이트 음성 자기시험 — {ROOT}")
    print(f"  감사기: {AUDIT}")
    with tempfile.TemporaryDirectory(prefix="gates-negative-") as td:
        tmp = pathlib.Path(td)
        print("\n① 블로그 문체 게이트")
        test_blog_style(tmp)
        print("\n② UI 크래프트 감사기")
        test_ui_craft(tmp)
        print("\n③ 문서–코드 수치 동기화 게이트")
        test_doc_sync(tmp)
        print("\n④ 글 관문")
        test_copy_gate()

    failed = [r for r in RESULTS if r["ok"] is False]
    skipped = [r for r in RESULTS if r["skipped"]]
    passed = [r for r in RESULTS if r["ok"] is True]
    print(f"\n결과: 통과 {len(passed)} · 실패 {len(failed)} · 건너뜀 {len(skipped)}")
    for r in failed:
        print(f"  실패 — {r['case']}: {r['detail']}")

    if args.json:
        out = pathlib.Path(args.json)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps({"root": str(ROOT), "results": RESULTS,
                                   "passed": len(passed), "failed": len(failed),
                                   "skipped": len(skipped)}, ensure_ascii=False, indent=2) + "\n",
                       encoding="utf-8")
        print(f"보고서: {out}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
