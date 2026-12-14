#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""shots.py — 1440px 상단·섹션 스크린샷 (변경 전/후 대조용).

    python3 tools/copy-rewrite/shots.py before          # 라이브(구 버전)
    python3 tools/copy-rewrite/shots.py after           # 라이브(새 버전)

찍는 곳: 첫 화면(hero), 자격·수료 섹션, 저서 섹션, 경력 섹션 — 창기님이 캡처로 지적한 자리.
"""
from __future__ import annotations

import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "ui-craft-harness" / "scripts"))
import sandbox_browser  # Chromium 공용 실행기(샌드박스 플래그·라이브러리 경로)

BASE = "https://changgi.archives.ai.kr/"
OUT = Path(__file__).resolve().parents[1] / "copy-gate" / "shots"
SHOTS = [
    ("hero", None, 0),
    ("credentials", "#credentials", -1),
    ("books", "#books", -1),
    ("career", "#career", -1),
]


def main() -> int:
    tag = sys.argv[1] if len(sys.argv) > 1 else "shot"
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = sandbox_browser.launch(p)
        pg = b.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        for name, anchor, offset in SHOTS:
            pg.goto(BASE + (anchor or ""), wait_until="networkidle", timeout=60000)
            pg.wait_for_timeout(900)
            if anchor:
                for _ in range(2):  # 지연 로딩 이미지로 레이아웃이 밀리므로 두 번 맞춘다
                    pg.evaluate("sel => document.querySelector(sel)?.scrollIntoView({block:'start'})", anchor)
                    pg.wait_for_timeout(700)
                pg.evaluate("window.scrollBy(0, -70)")
                pg.wait_for_timeout(400)
            path = OUT / f"{tag}-{name}-1440.png"
            pg.screenshot(path=str(path))
            print("→", path, path.stat().st_size, "B")
        b.close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
