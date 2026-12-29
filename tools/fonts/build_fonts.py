#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""build_fonts.py — 자체 호스팅 폰트(3벌)를 이 저장소의 글자만 담아 다시 만든다.

무엇을 하는가
  1) 저장소의 모든 .html/.css/.js/.json/.md/.txt/.xml에서 실제 쓰는 글자를 모아 charset.txt로 저장
     (라틴 기본·확장, 흔한 문장부호·기호를 더해 둔다)
  2) 세 가족의 가변(wght) TTF를 구글 폰트 원본 저장소에서 받아
     그 글자만 남긴 woff2 한 벌로 줄인다(굵기는 축으로 남아 100–900 전부 커버)
  3) assets/fonts/ 에 쓴다 — noto-sans-kr / noto-serif-kr / jetbrains-mono

왜 이렇게 하는가
  · 외부 CDN(Google Fonts) 요청 0 — 망분리·오프라인에서도 같은 타이포로 뜬다
  · 6면 전체 글자(1,100여 자)만 담아 세 파일 합계 0.6MB 안쪽, 가족당 요청 1건

준비
  pip install fonttools brotli

사용
  python3 tools/fonts/build_fonts.py              # 받아서 만들기(네트워크 필요)
  python3 tools/fonts/build_fonts.py --no-download  # 이미 받아 둔 TTF로만 다시 만들기
  python3 tools/fonts/build_fonts.py --ttf-dir ~/ttf

주의
  글자를 새로 넣은 페이지를 추가하면 이 스크립트를 다시 돌려야 한다.
  빠진 글자는 브라우저가 대체 서체로 넘겨 그리므로 깨지지 않지만, 확인은 tools/fonts/check_glyphs.py.
"""
from __future__ import annotations

import argparse
import pathlib
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[2]
FONT_DIR = ROOT / 'assets' / 'fonts'
CHARSET = pathlib.Path(__file__).resolve().parent / 'charset.txt'

SCAN_SUFFIX = {'.html', '.css', '.js', '.json', '.md', '.txt', '.xml', '.webmanifest'}
SKIP_DIRS = {'.git', 'node_modules'}

FAMILIES = [
    # (결과 파일, 구글 폰트 원본 경로, 표시 이름)
    ('noto-sans-kr.woff2', 'ofl/notosanskr/NotoSansKR[wght].ttf', 'Noto Sans KR'),
    ('noto-serif-kr.woff2', 'ofl/notoserifkr/NotoSerifKR[wght].ttf', 'Noto Serif KR'),
    ('jetbrains-mono.woff2', 'ofl/jetbrainsmono/JetBrainsMono[wght].ttf', 'JetBrains Mono'),
]
RAW = 'https://raw.githubusercontent.com/google/fonts/main/'

# 어떤 페이지에 새 글자가 들어와도 대개 이 안에서 해결되는 바닥선
BUFFER = (
    ''.join(chr(c) for c in range(0x20, 0x7F))     # ASCII
    + ''.join(chr(c) for c in range(0xA0, 0x100))  # Latin-1
    + '‘’“”–—…·×÷±≤≥≠→←↑↓↔⇒○●□■▪▸◂✓✔✕✖★☆☁⚠①②③④⑤⑥⑦⑧⑨⑩'
    + '《》〈〉「」『』〔〕【】〜'
)


def collect_charset(strict: bool = True) -> str:
    chars: set[str] = set(BUFFER)
    files = 0
    for p in ROOT.rglob('*'):
        if not p.is_file() or p.suffix.lower() not in SCAN_SUFFIX:
            continue
        if SKIP_DIRS & set(p.parts):
            continue
        try:
            text = p.read_text(encoding='utf-8')
        except (UnicodeDecodeError, OSError):
            continue
        chars |= set(text)
        files += 1
    chars = {c for c in chars if c not in '\r\n\t\x00'}
    out = ''.join(sorted(chars))
    if strict:
        CHARSET.write_text(out, encoding='utf-8')
    print(f'· 글자 모으기: {files}개 파일 → {len(out)}자 '
          f'(한글 {sum(1 for c in out if "\uac00" <= c <= "\ud7a3")}자)')
    return out


def download(ttf_dir: pathlib.Path) -> None:
    ttf_dir.mkdir(parents=True, exist_ok=True)
    for _, rel, label in FAMILIES:
        dest = ttf_dir / rel.split('/')[-1]
        if dest.exists():
            print(f'· 이미 있음 {dest.name} ({dest.stat().st_size / 1e6:.1f}MB)')
            continue
        url = RAW + urllib.request.quote(rel)
        print(f'· 받기 {label} ← {url}')
        urllib.request.urlretrieve(url, dest)  # nextsast:ignore ULTRA-INT-001 — 빌드 도구가 구글 폰트 공식 저장소(raw.githubusercontent)의 오픈소스 TTF를 받는 단계 — 런타임 입력 아님
        print(f'  {dest.stat().st_size / 1e6:.1f}MB')


def subset(ttf_dir: pathlib.Path, charset: str) -> None:
    from fontTools import subset as fts
    FONT_DIR.mkdir(parents=True, exist_ok=True)
    total = 0
    for name, rel, label in FAMILIES:
        src = ttf_dir / rel.split('/')[-1]
        if not src.exists():
            sys.exit(f'원본 TTF가 없습니다: {src}\n  --no-download 없이 한 번 돌려 받으세요.')
        opts = fts.Options()
        opts.flavor = 'woff2'
        opts.layout_features = ['*']       # 커닝·합자 유지
        opts.name_IDs = ['*']
        opts.name_languages = ['*']
        opts.notdef_outline = True
        opts.recalc_bounds = True
        opts.drop_tables = []
        font = fts.load_font(str(src), opts)
        sub = fts.Subsetter(options=opts)
        sub.populate(text=charset)
        sub.subset(font)
        out = FONT_DIR / name
        fts.save_font(font, str(out), opts)
        kb = out.stat().st_size / 1024
        total += kb
        print(f'· {label:14s} → {name:20s} {kb:7.1f}KB')
    print(f'합계 {total:.1f}KB')


def main() -> None:
    ap = argparse.ArgumentParser(description='자체 호스팅 폰트 다시 만들기')
    ap.add_argument('--no-download', action='store_true', help='이미 받아 둔 TTF만 사용')
    ap.add_argument('--ttf-dir', default=str(pathlib.Path(__file__).resolve().parent / '.ttf'),
                    help='원본 TTF를 두는 폴더(기본 tools/fonts/.ttf, .gitignore 대상)')
    ap.add_argument('--no-charset-write', action='store_true', help='charset.txt를 덮어쓰지 않음')
    args = ap.parse_args()
    ttf_dir = pathlib.Path(args.ttf_dir).expanduser()
    charset = collect_charset(strict=not args.no_charset_write)
    if not args.no_download:
        download(ttf_dir)
    subset(ttf_dir, charset)
    print('완료 — tools/fonts/check_glyphs.py 로 빠진 글자를 확인하세요.')


if __name__ == '__main__':
    main()
