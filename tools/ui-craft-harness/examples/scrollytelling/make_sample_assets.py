#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""make_sample_assets.py — 스크롤리텔링 예제용 합성 이미지 생성.

기사 사진을 쓰지 않는다(저작권). 밤하늘·위성 지도·지상 관측을 **절차적으로** 그려
예제가 저장소 안에서 자기완결적으로 돌아가게 한다.
"""
import math
import os
import random

from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 1600, 900
random.seed(20261210)  # nextsast:ignore ULTRA-CRYPTO-006 — 예제 이미지(별·건물 배치) 생성 난수 — 보안 난수 아님


def sky(path):
    img = Image.new("RGB", (W, H), (5, 7, 14))
    d = ImageDraw.Draw(img)
    for y in range(H):  # 대기 그라디언트
        k = y / H
        d.line([(0, y), (W, y)], fill=(int(5 + 18 * k), int(7 + 20 * k), int(14 + 34 * k)))
    for _ in range(1400):  # 별
        x, y = random.randrange(W), random.randrange(H // 2)  # nextsast:ignore KR-GOV-KISA-2-03-RAND-WEAK — 예제 이미지(별·건물 배치) 생성 난수 — 보안 난수 아님
        s = random.choice([1, 1, 1, 2])  # nextsast:ignore KR-GOV-KISA-2-09-RAND-001, KR-GOV-KISA-2-03-RAND-WEAK — 예제 이미지(별·건물 배치) 생성 난수 — 보안 난수 아님
        d.point((x, y), fill=(220, 226, 240))
        if s == 2:
            d.ellipse([x - 1, y - 1, x + 1, y + 1], fill=(236, 240, 250))
    # 도시 스카이라인 실루엣 + 창문 불빛
    base = H - 120
    x = 0
    while x < W:
        bw, bh = random.randint(50, 150), random.randint(120, 420)  # nextsast:ignore KR-GOV-KISA-2-09-RAND-001, KR-GOV-KISA-2-03-RAND-WEAK — 예제 이미지(별·건물 배치) 생성 난수 — 보안 난수 아님
        d.rectangle([x, base - bh, x + bw, base], fill=(9, 11, 20))
        for wy in range(base - bh + 14, base - 12, 16):
            for wx in range(x + 8, x + bw - 8, 14):
                if random.random() < 0.22:  # nextsast:ignore KR-GOV-KISA-2-09-RAND-001, KR-GOV-KISA-2-03-RAND-WEAK — 예제 이미지(별·건물 배치) 생성 난수 — 보안 난수 아님
                    d.rectangle([wx, wy, wx + 6, wy + 8], fill=(238, 196, 96))
        x += bw + random.randint(4, 18)  # nextsast:ignore KR-GOV-KISA-2-09-RAND-001, KR-GOV-KISA-2-03-RAND-WEAK — 예제 이미지(별·건물 배치) 생성 난수 — 보안 난수 아님
    img = img.filter(ImageFilter.GaussianBlur(0.4))
    img.save(path)


def satellite(path):
    img = Image.new("RGB", (W, H), (4, 4, 10))
    d = ImageDraw.Draw(img)
    # 섬 윤곽(사인 곡선으로 만든 임의 형상) + 격자 도로 + 밝기 분포
    pts = []
    for i in range(0, 361, 3):
        a = math.radians(i)
        r = 260 + 60 * math.sin(3.1 * a) + 30 * math.cos(7 * a)
        pts.append((W / 2 + r * 1.6 * math.cos(a), H / 2 + r * math.sin(a)))
    d.polygon(pts, fill=(18, 28, 50))
    for _ in range(2600):
        x = random.gauss(W / 2, 300)
        y = random.gauss(H / 2, 180)
        if 0 < x < W and 0 < y < H:
            r = random.random()  # nextsast:ignore KR-GOV-KISA-2-09-RAND-001, KR-GOV-KISA-2-03-RAND-WEAK — 예제 이미지(별·건물 배치) 생성 난수 — 보안 난수 아님
            col = (250, 240, 170) if r > 0.86 else ((150, 226, 226) if r > 0.5 else (60, 120, 170))
            d.ellipse([x - 1.5, y - 1.5, x + 1.5, y + 1.5], fill=col)
    for _ in range(14):  # 간선 도로
        x0, y0 = random.randrange(W), random.randrange(H)  # nextsast:ignore KR-GOV-KISA-2-03-RAND-WEAK — 예제 이미지(별·건물 배치) 생성 난수 — 보안 난수 아님
        for _ in range(6):
            x1, y1 = x0 + random.randint(-160, 160), y0 + random.randint(-90, 90)  # nextsast:ignore KR-GOV-KISA-2-09-RAND-001, KR-GOV-KISA-2-03-RAND-WEAK — 예제 이미지(별·건물 배치) 생성 난수 — 보안 난수 아님
            d.line([x0, y0, x1, y1], fill=(120, 210, 220), width=1)
            x0, y0 = x1, y1
    img = img.filter(ImageFilter.GaussianBlur(1.2))
    img.save(path)


def ground(path):
    img = Image.new("RGB", (W, H), (3, 4, 8))
    d = ImageDraw.Draw(img)
    # 지평선 + 젖은 바닥 반사 + 가로등 빛 번짐
    d.rectangle([0, H * 0.62, W, H], fill=(8, 12, 20))
    for i in range(9):
        x = 90 + i * 180
        for r in range(240, 0, -6):
            a = max(0.0, 1 - r / 240) ** 2
            col = (int(210 * a), int(150 * a), int(70 * a))
            d.ellipse([x - r, H * 0.6 - r * 0.8, x + r, H * 0.6 + r * 0.8], fill=col)
        d.rectangle([x - 4, int(H * 0.6), x + 4, H], fill=(28, 30, 36))
    d.rectangle([0, int(H * 0.62), W, int(H * 0.64)], fill=(60, 52, 40))
    img = img.filter(ImageFilter.GaussianBlur(3))
    img.save(path)


def crop(path):
    img = Image.new("RGB", (320, 220), (10, 12, 18))
    d = ImageDraw.Draw(img)
    for r in range(140, 0, -4):
        a = max(0.0, 1 - r / 140) ** 2
        d.ellipse([160 - r, 110 - r * 0.7, 160 + r, 110 + r * 0.7],
                  fill=(int(240 * a), int(170 * a), int(80 * a)))
    d.rectangle([150, 110, 170, 220], fill=(30, 32, 40))
    img.save(path)


if __name__ == "__main__":
    os.makedirs(HERE, exist_ok=True)
    sky(os.path.join(HERE, "sky-night.png"))
    satellite(os.path.join(HERE, "satellite-2025.png"))
    ground(os.path.join(HERE, "ground-sqm.png"))
    crop(os.path.join(HERE, "callout-lamp.png"))
    print("assets:", sorted(f for f in os.listdir(HERE) if f.endswith(".png")))
