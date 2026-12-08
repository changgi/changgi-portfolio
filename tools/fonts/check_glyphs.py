#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""check_glyphs.py — 저장소의 모든 글자가 자체 호스팅 폰트 안에 있는지 검사한다.

왜 필요한가
  폰트는 6면이 실제로 쓰는 글자만 담아 0.6MB로 줄였다. 페이지에 새 글자를 넣고
  폰트를 다시 만들지 않으면 그 글자만 대체 서체로 그려져(깨지지는 않지만) 타이포가 섞인다.
  이 검사는 그 순간을 배포 전에 잡는다.

사용
  python3 tools/fonts/check_glyphs.py            # 저장소 전체 검사
  python3 tools/fonts/check_glyphs.py --strict    # 빠진 글자가 있으면 종료코드 1
"""
from __future__ import annotations

import argparse
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
FONT_DIR = ROOT / 'assets' / 'fonts'
SCAN_SUFFIX = {'.html', '.css', '.js', '.json', '.md', '.txt', '.xml', '.webmanifest'}
SKIP_DIRS = {'.git', 'node_modules'}

# 어떤 글자를 어느 폰트에서 찾아야 하는가 — CSS 변수 정의와 같은 순서
TARGETS = [
    ('Noto Sans KR', {'Noto Sans KR', 'system-ui', 'sans-serif'}),
    ('Noto Serif KR', {'Noto Serif KR', 'serif'}),
    ('JetBrains Mono', {'JetBrains Mono', 'monospace'}),
]
FILES = {
    'Noto Sans KR': 'noto-sans-kr.woff2',
    'Noto Serif KR': 'noto-serif-kr.woff2',
    'JetBrains Mono': 'jetbrains-mono.woff2',
}

# 웹폰트가 아니라 기기(OS)가 그리는 글자 — 화살표·기호·이모지·결합 표시.
# 이 글자들은 폰트에 없는 것이 정상이고, 항상 시스템 서체가 맡는다.
EXEMPT_RANGES = [
    (0x2190, 0x21FF),   # 화살표
    (0x2300, 0x27BF),   # 기술 기호·딩벳(⛔ ✅ ❌ 등)
    (0x2B00, 0x2BFF),
    (0xFE00, 0xFE0F),   # 변형 선택자
    (0x200D, 0x200D),   # ZWJ
    (0x1F000, 0x1FAFF),  # 이모지
]


def is_exempt(ch: str) -> bool:
    return any(lo <= ord(ch) <= hi for lo, hi in EXEMPT_RANGES)


def cmap_of(path: pathlib.Path) -> set[int]:
    from fontTools.ttLib import TTFont
    with TTFont(str(path), lazy=True) as f:
        cps: set[int] = set()
        for table in f['cmap'].tables:
            cps |= set(table.cmap.keys())
    return cps


def collect_used() -> dict[str, set[str]]:
    """글자 → 그 글자가 나온 파일들."""
    used: dict[str, set[str]] = {}
    for p in ROOT.rglob('*'):
        if not p.is_file() or p.suffix.lower() not in SCAN_SUFFIX:
            continue
        if SKIP_DIRS & set(p.parts):
            continue
        try:
            text = p.read_text(encoding='utf-8')
        except (UnicodeDecodeError, OSError):
            continue
        for ch in set(text):
            if ch in '\r\n\t\x00':
                continue
            used.setdefault(ch, set()).add(str(p.relative_to(ROOT)))
    return used


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('--strict', action='store_true', help='빠진 글자가 있으면 종료코드 1')
    args = ap.parse_args()

    cps = {name: cmap_of(FONT_DIR / f) for name, f in FILES.items()}
    used = collect_used()
    # 세 폰트 중 하나라도 갖고 있으면 실제로는 그려진다(폴백 스택). 그래도 '주 서체'가
    # 담았는지 보려고 가족별로 나눠 센다.
    missing_sans = [c for c in used if not is_exempt(c) and ord(c) not in cps['Noto Sans KR']]
    print(f'· 검사한 파일 글자 {len(used):,}자 (기기 렌더 기호 {sum(1 for c in used if is_exempt(c))}자 제외)')
    for name in FILES:
        print(f'  {name:14s} {len(cps[name]):,}자 탑재')
    # 실제 실패 기준: 어떤 폰트에도 없는 글자 = 대체 서체로 떨어진다
    union = set().union(*cps.values())
    missing = sorted(c for c in used if not is_exempt(c) and ord(c) not in union)
    if missing:
        shown = ' '.join(f'{c}(U+{ord(c):04X})' for c in missing[:40])
        print(f'· 어떤 폰트에도 없음 {len(missing)}자: {shown}')
        for c in missing[:10]:
            print(f'    {c!r} ← {", ".join(sorted(used[c])[:3])}')
    else:
        print('· 어떤 폰트에도 없는 글자 0자 — 빈 네모(□) 위험 없음')
    # 주 서체(본문)가 못 그리는 것은 라틴/기호 일부일 뿐인지 힌트만 준다
    if missing_sans:
        print(f'· 참고: 본문 서체(Noto Sans KR)가 못 담은 글자 {len(missing_sans)}자 '
              f'{"".join(missing_sans[:12])} (다른 가족·대체 서체로 그려짐)')
    if missing and args.strict:
        sys.exit(1)


if __name__ == '__main__':
    main()
