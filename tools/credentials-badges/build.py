#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""자격·수료 리스트 뷰의 기관 뱃지 타일(badge-*.webp, 240×240)을 다시 만든다.

    python3 tools/credentials-badges/build.py            # 8장 모두 다시 만들기
    python3 tools/credentials-badges/build.py claude ibm # 골라서

무엇을 그리는가
  · 기관 공식 표식(svg/)을 한지색(#fbf8f1) 60×60 타일 안에 240px 로 렌더한다 — 외부 요청 0.
  · OpenAI Academy 만은 실제 발급 배지(원형)를 수료증 화면에서 잘라 쓴다(assets/img/credentials/openai-ai-foundations.webp).
  · Microsoft Learn 은 4색 사각 로고를 파일 안에서 직접 그린다(브랜드 색 고정).

필요한 것: python3 + playwright(chromium). 리눅스에서 libnspr4 등이 없으면
  DESIGN17_PW_LIBS=/workspace/.libs/chromerun 처럼 공유 라이브러리 폴더를 지정한다.
"""
from __future__ import annotations

import os
import pathlib
import re
import sys

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
SVG = pathlib.Path(__file__).parent / "svg"
IMG = ROOT / "assets/img/credentials"

S = 240                     # 최종 타일 크기(60px 의 4배)
PAPER = "#fbf8f1"           # 한지색 — 다크·라이트 두 테마에서 종이 타일로 읽히는 색

# 이름: (svg 파일, 타일 폭 대비 표식 너비)
TILES = {
    "claude": ("claude-symbol.svg", 0.60),
    "google": ("google-g.svg", 0.56),
    "aws": ("aws.svg", 0.74),
    "kaggle": ("kaggle-old.svg", 0.76),
    "hf": ("hf.svg", 0.70),
    "ibm": ("ibm.svg", 0.76),
}

MS_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<rect x="0" y="0" width="46.5" height="46.5" fill="#f25022"/>
<rect x="53.5" y="0" width="46.5" height="46.5" fill="#7fba00"/>
<rect x="0" y="53.5" width="46.5" height="46.5" fill="#00a4ef"/>
<rect x="53.5" y="53.5" width="46.5" height="46.5" fill="#ffb900"/></svg>"""


def html_tile(svg: str, width_ratio: float) -> str:
    """SVG 를 인라인으로 품은 타일 HTML — 표식 너비는 타일 폭의 width_ratio."""
    svg = re.sub(r'(<svg[^>]*?)\swidth="[^"]*"', r"\1", svg, count=1)
    svg = re.sub(r'(<svg[^>]*?)\sheight="[^"]*"', r"\1", svg, count=1)
    w = int(S * width_ratio)
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
html,body{{margin:0;padding:0;background:{PAPER}}}
.t{{width:{S}px;height:{S}px;display:flex;align-items:center;justify-content:center;background:{PAPER}}}
.t>svg{{width:{w}px;height:auto;max-width:{w}px;display:block}}
</style></head><body><div class="t">{svg}</div></body></html>"""


def env() -> dict:
    e = {**os.environ}
    libs = os.environ.get("DESIGN17_PW_LIBS") or "/workspace/.libs/chromerun"
    if os.path.isdir(libs):
        e["LD_LIBRARY_PATH"] = libs + (":" + e["LD_LIBRARY_PATH"] if e.get("LD_LIBRARY_PATH") else "")
    return e


def render(browser, name: str, html: str) -> None:
    pg = browser.new_page(viewport={"width": S, "height": S}, device_scale_factor=2)
    pg.set_content(html)
    pg.wait_for_timeout(180)
    raw = IMG / f"_{name}_x2.png"
    pg.screenshot(path=str(raw))
    pg.close()
    Image.open(raw).convert("RGB").resize((S, S), Image.LANCZOS).save(IMG / f"badge-{name}.webp",
                                                                     "WEBP", lossless=True, quality=100, method=6)
    raw.unlink()
    print("tile ", name)


def photo(name: str, box: tuple[int, int, int, int], src: pathlib.Path,
          circle: bool = False, ratio: float = 1.0) -> None:
    """실제 배지 화면에서 잘라 종이 타일 위에 얹는다."""
    im = Image.open(src).convert("RGB").crop(box)
    side = int(S * ratio)
    im = im.resize((side, side), Image.LANCZOS)
    tile = Image.new("RGB", (S, S), PAPER)
    if circle:
        mask = Image.new("L", (side * 4, side * 4), 0)
        ImageDraw.Draw(mask).ellipse((0, 0, side * 4 - 1, side * 4 - 1), fill=255)
        tile.paste(im, ((S - side) // 2, (S - side) // 2), mask.resize((side, side), Image.LANCZOS))
    else:
        tile.paste(im, ((S - side) // 2, (S - side) // 2))
    tile.save(IMG / f"badge-{name}.webp", "WEBP", lossless=True, quality=100, method=6)
    print("photo", name)


def main(argv: list[str]) -> None:
    want = set(argv[1:]) or set(TILES) | {"ms", "openai"}
    IMG.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"], env=env())
        for name, (f, ratio) in TILES.items():
            if name in want:
                render(b, name, html_tile((SVG / f).read_text(encoding="utf-8", errors="ignore"), ratio))
        if "ms" in want:
            render(b, "ms", html_tile(MS_SVG, 0.54))
        b.close()

    if "openai" in want:
        # 원형 배지의 경계: cx 799.5 · cy 284.5 · r 190 (openai-ai-foundations.webp 1600×910)
        photo("openai", (610, 95, 990, 475), IMG / "openai-ai-foundations.webp", circle=True, ratio=0.80)


if __name__ == "__main__":
    main(sys.argv)
