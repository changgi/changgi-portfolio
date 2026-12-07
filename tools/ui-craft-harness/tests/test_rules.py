#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""test_rules.py — 네트워크 없이 규칙이 실제로 잡히는지 검사하는 자체 테스트.

  python3 tests/test_rules.py

good.html 은 core 6 + extended 9 를 모두 통과해야 하고,
bad.html 은 extended 9 항목을 하나도 통과하지 못해야 한다(규칙이 죽지 않았다는 증거).
"""
from __future__ import annotations

import os
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "scripts"))
from audit_ui_craft import audit  # noqa: E402

GOOD = """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#14110f">
<title>good</title>
<link rel="stylesheet" href="good.css">
<style>
@font-face{font-family:X;src:url(x.woff2);font-display:swap}
:focus-visible{outline:2px solid #c9a227;outline-offset:3px}
html{touch-action:manipulation}
.card{transition:transform .2s ease, opacity .2s ease}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
</head>
<body>
<a class="skip" href="#main">본문으로</a>
<main id="main"><h1>제목</h1>
<img src="a.webp" width="640" height="360" alt="설명">
</main>
<footer>© 2026</footer>
<script src="app.js" defer></script>
</body>
</html>
"""

BAD = """<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<title>bad</title>
<style>
@font-face{font-family:Y;src:url(y.woff2)}
body{transition:all .3s}
input:focus{outline:none}
</style>
</head>
<body>
<div><h1>제목</h1><h1>두 번째</h1></div>
<img src="b.jpg">
<img src="c.jpg" alt="">
<script src="heavy.js"></script>
</body>
</html>
"""

failures = []


# Next.js 15.1 /channels 처럼 `nomodule` 폴리필 스크립트만 남은 경우 — 바인딩이 아니라 속성으로 인정해야 한다.
NOMODULE = GOOD.replace(
    '<script src="app.js" defer></script>',
    '<script src="/_next/static/chunks/polyfills-42372ed130431b0a.js" noModule=""></script>',
)


def check(cond, msg):
    if not cond:
        failures.append(msg)
    print(f"[{'PASS' if cond else 'FAIL'}] {msg}")


def run(html, name):
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, name)
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(html)
        return audit(path=p)


good = run(GOOD, "good.html")
for k, v in good["checks"].items():
    check(v, f"good · core {k}")
for k, v in good["extended"].items():
    check(v, f"good · ext {k}")
check(good["score"] == 100.0, f"good · score 100.0 (실측 {good['score']})")
check(good["strict_pass"], "good · strict_pass")

bad = run(BAD, "bad.html")
for k, v in bad["extended"].items():
    check(not v, f"bad · ext {k} 를 잡아낸다")
check(not bad["checks"]["single_h1"], "bad · h1 2개를 잡아낸다")
check(not bad["checks"]["has_footer"], "bad · footer 없음을 잡아낸다")
check(not bad["checks"]["no_missing_img_alt"], "bad · alt 누락을 잡아낸다")
check(not bad["checks"]["prefers_reduced_motion_present"], "bad · reduced-motion 없음을 잡아낸다")
check(bad["score"] < 60, f"bad · score<60 (실측 {bad['score']})")

# nomodule 스크립트: 브라우저가 실행하지 않으므로 비블로킹으로 인정(E9 거짓 양성 제거).
nomodule = run(NOMODULE, "nomodule.html")
check(nomodule["extended"]["non_blocking_scripts"],
      "nomodule · ext non_blocking_scripts 통과(Next.js 폴리필 거짓 양성 제거)")
check(nomodule["blocking_scripts"] == [],
      f"nomodule · blocking_scripts 0 (실측 {nomodule['blocking_scripts']})")
check(nomodule["nomodule_scripts"] == ["/_next/static/chunks/polyfills-42372ed130431b0a.js"],
      f"nomodule · nomodule_scripts 기록 (실측 {nomodule['nomodule_scripts']})")
check(nomodule["score"] == 100.0, f"nomodule · score 100.0 (실측 {nomodule['score']})")
check(len(nomodule["blocking_scripts"]) == 0 and not bad["extended"]["non_blocking_scripts"],
      "nomodule · nomodule 없는 맨 스크립트는 계속 블로킹으로 잡는다")

print()
if failures:
    print(f"FAILED {len(failures)}건")
    for f in failures:
        print("  - " + f)
    sys.exit(1)
print("ALL PASS — core 6 + extended 9 규칙이 양방향으로, nomodule 예외까지 동작합니다.")
