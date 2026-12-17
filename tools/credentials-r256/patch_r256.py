#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""patch_r256.py — 2026-12-17 밤 실측치로 포트폴리오 수치를 옮긴다.

근거(모두 이 작업 환경에서 실제로 확인한 값)
  · MS Learn 256차(12-17 19:31) — deliverables/mslearn-heavy-runner/round256-progress.md,
    stats-r256-final.png · profile-r256-final.png · final-achievements-r256.json
    배지 3,541 · 트로피 855 · 성취 4,396 · 5,474,225 / 50,000,000 XP · 수준 20
    카탈로그 모듈 3,535 · 경로 848 전량 취득(미취득 0)
  · kofiu-harness — README §성분(2026-12-17 깨끗한 클론 실측)
    회귀 395(자산 519) · 엣지 565(자산 690) · 캠코 프리셋 38검사 · 4기관
  · nextsast — rules/rules_v5.py get_all_rules() 171 · README 1,310 passed(1,312 수집)
  · archive-bm-tools — T1 실측(2026-12-17 21:47) 회귀 505/505 · 조문 근거 30/30 · 해소 65/65
  · ai-dev-toolkit — VERSION 3.62.0 · skills 52 · CI Windows 34/34 · Linux 48/48(3.61.0 실행) · Bun 1.4.5 고정

쓰는 법
  python3 tools/credentials-r256/patch_r256.py --check    # 바꿀 자리만 센다
  python3 tools/credentials-r256/patch_r256.py            # 실제로 바꾼다
"""
from __future__ import annotations

import argparse
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]

# (파일, 옛 문구, 새 문구, 기대 횟수)  — 기대 횟수가 None 이면 0 이상
EDITS: list[tuple[str, str, str, int | None]] = [
    # ── 수료·자격 합계 3,574 (MS 3,541 + 여덟 기관 33) ──
    ("index.html", "3,151", "3,574", 9),
    ("index.html", "3,502", "3,574", 2),
    ("gallery.html", "3,151", "3,574", 4),
    # ── MS Learn 256차 값 ──
    ("index.html", "3,118", "3,541", 17),
    ("index.html", "트로피 806", "트로피 855", 1),
    ("index.html", "831", "855", 12),
    ("index.html", "3,949", "4,396", 11),
    ("index.html", "4,824,775", "5,474,225", 13),
    ("index.html", "2026.12.15 18:20", "2026.12.17 19:31", 3),
    ("index.html", "2026.12.09–15", "2026.12.09–17", 3),
    ("index.html", "9–15 December 2026", "9–17 December 2026", 2),
    ("index.html", "211차", "256차", 1),
    ("gallery.html", "3,118", "3,541", 8),
    ("gallery.html", "트로피 806", "트로피 855", 3),
    ("gallery.html", "831", "855", 3),
    ("gallery.html", "3,949", "4,396", 6),
    ("gallery.html", "4,824,775", "5,474,225", 6),
    ("gallery.html", "2026.12.15 18:20", "2026.12.17 19:31", 2),
    ("gallery.html", "2026.12.09–15", "2026.12.09–17", 1),
    ("gallery.html", "12.14 21:25", "12.17 19:31", 1),
    # ── kofiu-harness: 통합 검사 690(엣지 포함 · 자산 환경) ──
    ("index.html", "<b>526</b><span>/526</span>", "<b>690</b><span>/690</span>", 1),
    ("index.html", "63조문 · 검사 526/526.", "63조문 · 통합 검사 690/690.", 1),
    ("index.html", "63 statutes, 526/526 checks.", "63 statutes, 690/690 checks.", 1),
    ("index.html", '<li><b>526</b><span class="i-ko">검사</span>', '<li><b>690</b><span class="i-ko">검사</span>', 1),
    ("public-ax.html", "526/526", "690/690", 7),
    ("public-ax.html", "0바이트 하네스 검사", "통합 검사(엣지 포함)", 2),
    ("public-ax.html", "zero-byte harness checks", "integration checks, edge suites included", 2),
    ("public-ax.html", "하네스 검사 <b>690/690</b>", "통합 검사 <b>690/690</b>", 1),
    ("public-ax.html", "<b>690/690</b> harness checks", "<b>690/690</b> integration checks", 1),
    ("architecture.html", "<b>357 · 527</b>", "<b>395 · 565</b>", 1),
    ("architecture.html", "<b>526 · 697</b>", "<b>519 · 690</b>", 1),
    ("architecture.html", "검사 357과 엣지 포함 527, 강의·사이트 자산까지 있는 환경에서 526/697",
     "검사 395와 엣지 포함 565, 강의·사이트 자산까지 있는 환경에서 519와 엣지 포함 690", 1),
    ("architecture.html", "a clean clone passes 357 checks (527 with the edge suites) — or 526 and 697 where the lecture and site assets are present.",
     "a clean clone passes 395 checks (565 with the edge suites) — or 519 and 690 where the lecture and site assets are present.", 1),
    ("architecture.html", "현재 — 526검사", "현재 — 통합 690검사", 1),
    ("architecture.html", "526 checks today", "690 checks today", 1),
    # ── nextsast: 룰 171 · 1,310 통과 ──
    ("index.html", '<li><b>154</b><span class="i-ko">SAST 룰</span>', '<li><b>171</b><span class="i-ko">SAST 룰</span>', 1),
    ("index.html", '<li><b>1,034</b><span class="i-ko">테스트</span>', '<li><b>1,310</b><span class="i-ko">테스트</span>', 1),
    # ── archive-bm-tools: MCP 도구 13 · 회귀 505/505 ──
    ("index.html", '<li><b>12</b><span class="i-ko">MCP 도구</span>', '<li><b>13</b><span class="i-ko">MCP 도구</span>', 1),
    ("index.html", "176/176", "505/505", 2),
]


def run(check: bool) -> int:
    failures: list[str] = []
    total = 0
    texts: dict[str, str] = {}
    for name, old, new, expect in EDITS:
        path = ROOT / name
        if name not in texts:
            texts[name] = path.read_text(encoding="utf-8")
        n = texts[name].count(old)
        if expect is not None and n != expect:
            failures.append(f"{name}: '{old[:48]}' {n}곳 (기대 {expect})")
            continue
        if n == 0:
            failures.append(f"{name}: '{old[:48]}' 0곳")
            continue
        texts[name] = texts[name].replace(old, new)
        total += n
    if failures:
        print("바꾸지 못한 자리:")
        for f in failures:
            print("  ✗", f)
        return 1
    print(f"바꾼 자리 {total}곳")
    if not check:
        for name, text in texts.items():
            (ROOT / name).write_text(text, encoding="utf-8")
        print("저장 완료:", ", ".join(sorted(texts)))
    return 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    sys.exit(run(a.check))
