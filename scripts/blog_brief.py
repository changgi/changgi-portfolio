#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""blog_brief.py — 상단 3단 브리핑(질문·답 / 읽을 대상 / 이 글의 흐름) 검사

2026-12-14, 네이버 D2 기술블로그 「AI가 만든 결과를 그대로 믿고 계신가요?」에서
가져온 구조를 우리 글의 필수 포맷으로 고정한 자다. 글마다 front matter 에
`brief:` 를 두고, `build_blog.py` 가 본문 앞에 그 상자를 그린다.

    brief:
      question: "빈칸 756곳 중 몇 곳까지 후보를 붙여도 되는가?"   # 독자의 물음 (필수)
      answer: "373곳에만 붙였고 '높음'은 15곳이다. 383곳은 이유 코드를 달고 비웠다."  # 한 문장 결론 (필수)
      audience:                                                  # 읽을 대상 2~4 (필수)
        - "고문서 판독·전시 담당자"
        - "판독 보조 모델을 검토하는 개발자"
      layers:                                                    # 층위 분해 0 또는 2~4 (선택)
        - "1층 — 표기"
        - "2층 — 기산일"

    python3 scripts/blog_brief.py                 # 전 글 검사 (error 있으면 exit 1)
    python3 scripts/blog_brief.py blog/content/ko/lacuna-hypothesis-layer.md
    python3 scripts/blog_brief.py --rules          # 규칙과 한도

규칙 한도는 한 곳(BRIEF_RULES)에만 있다. `build_blog.py` 가 빌드마다 이 모듈을
불러 검사하고, error 가 있으면 발행을 멈춘다 — 상자가 빠진 글은 나가지 않는다.
"""
from __future__ import annotations

import argparse
import pathlib
import re
import sys

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.exit("pip install pyyaml 이 필요합니다.")

ROOT = pathlib.Path(__file__).resolve().parents[1]
CONTENT = ROOT / "blog" / "content"

BRIEF_RULES = {
    "question": {"min": 12, "max": 120, "note": "독자가 실제로 던지는 물음 하나. 물음표로 끝낸다."},
    "answer": {"min": 15, "max": 220, "note": "그 물음에 대한 한 문장 결론. 본문에 있는 수치만 쓴다."},
    "audience": {"min_items": 2, "max_items": 4, "item_max": 70, "note": "이 글이 바로 쓸모 있는 사람·상황."},
    "layers": {"min_items": 2, "max_items": 4, "item_max": 34, "note": "문제를 나눈 층위(선택). 1층·2층처럼 읽히게."},
    "title": {"max": 120, "note": "질문·경험에서 출발한 제목. '기능: 기능' 콜론 나열은 쓰지 않는다."},
}
QUESTION_MARKS = ("?", "？")


def _clean(s) -> str:
    return re.sub(r"\s+", " ", str(s)).strip()


def check_post(path: pathlib.Path) -> tuple[list[str], list[str]]:
    """글 하나를 검사해 (errors, warns) 를 돌려준다."""
    errors: list[str] = []
    warns: list[str] = []
    raw = path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n", raw, re.S)
    if not m:
        return [f"front matter 없음 — {path.name}"], warns
    try:
        meta = yaml.safe_load(m.group(1)) or {}
    except yaml.YAMLError as exc:  # pragma: no cover
        return [f"front matter 해석 실패 — {path.name}: {exc}"], warns

    title = _clean(meta.get("title", ""))
    if not title:
        errors.append(f"title 없음 — {path.name}")
    else:
        if len(title) > BRIEF_RULES["title"]["max"]:
            errors.append(f"title {len(title)}자 (한도 {BRIEF_RULES['title']['max']}) — {path.name}")
        if re.search(r"\S:\s+\S", title):
            warns.append(f"title 에 콜론 나열이 있다 — 질문·경험형으로 바꿀지 검토: {title!r}")

    brief = meta.get("brief")
    if not isinstance(brief, dict):
        errors.append(f"brief 없음 — 상단 3단 브리핑을 채운다 — {path.name}")
        return errors, warns

    q = _clean(brief.get("question", ""))
    if not q:
        errors.append(f"brief.question 없음 — {path.name}")
    else:
        if len(q) < BRIEF_RULES["question"]["min"] or len(q) > BRIEF_RULES["question"]["max"]:
            errors.append(f"brief.question {len(q)}자 (한도 {BRIEF_RULES['question']['min']}~{BRIEF_RULES['question']['max']}) — {path.name}")
        if not q.endswith(QUESTION_MARKS):
            errors.append(f"brief.question 이 물음표로 끝나지 않는다 — {path.name}")

    a = _clean(brief.get("answer", ""))
    if not a:
        errors.append(f"brief.answer 없음 — {path.name}")
    else:
        if len(a) < BRIEF_RULES["answer"]["min"] or len(a) > BRIEF_RULES["answer"]["max"]:
            errors.append(f"brief.answer {len(a)}자 (한도 {BRIEF_RULES['answer']['min']}~{BRIEF_RULES['answer']['max']}) — {path.name}")
        if not re.search(r"\d", a):
            warns.append(f"brief.answer 에 수치가 없다 — 실측값 하나를 넣을 수 있는지 본다 — {path.name}")

    aud = brief.get("audience")
    if not isinstance(aud, list) or not [x for x in aud if _clean(x)]:
        errors.append(f"brief.audience 없음(2~4개) — {path.name}")
    else:
        items = [_clean(x) for x in aud if _clean(x)]
        if not (BRIEF_RULES["audience"]["min_items"] <= len(items) <= BRIEF_RULES["audience"]["max_items"]):
            errors.append(f"brief.audience {len(items)}개 (한도 {BRIEF_RULES['audience']['min_items']}~{BRIEF_RULES['audience']['max_items']}) — {path.name}")
        for it in items:
            if len(it) > BRIEF_RULES["audience"]["item_max"]:
                errors.append(f"brief.audience 항목 {len(it)}자 (한도 {BRIEF_RULES['audience']['item_max']}) — {path.name}: {it!r}")

    layers = brief.get("layers")
    if layers:
        if not isinstance(layers, list):
            errors.append(f"brief.layers 는 목록이어야 한다 — {path.name}")
        else:
            items = [_clean(x) for x in layers if _clean(x)]
            if not (BRIEF_RULES["layers"]["min_items"] <= len(items) <= BRIEF_RULES["layers"]["max_items"]):
                errors.append(f"brief.layers {len(items)}개 (한도 {BRIEF_RULES['layers']['min_items']}~{BRIEF_RULES['layers']['max_items']}) — {path.name}")
            for it in items:
                if len(it) > BRIEF_RULES["layers"]["item_max"]:
                    errors.append(f"brief.layers 항목 {len(it)}자 (한도 {BRIEF_RULES['layers']['item_max']}) — {path.name}: {it!r}")

    # 계층형 목차가 설 수 있는 글인가 — h2 가 4개 미만이면 '흐름' 칸이 빈다
    body = raw[m.end():]
    h2 = len(re.findall(r"^## ", body, re.M))
    if h2 < 4:
        errors.append(f"h2 {h2}개 — 상단 브리핑의 '이 글의 흐름'이 설 수 없다(4개 이상) — {path.name}")

    return errors, warns


def check_paths(paths: list[pathlib.Path]) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warns: list[str] = []
    for p in paths:
        e, w = check_post(p)
        errors += e
        warns += w
    return errors, warns


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="블로그 상단 3단 브리핑 게이트")
    ap.add_argument("files", nargs="*", help="검사할 원고(없으면 blog/content/*/*.md 전부)")
    ap.add_argument("--rules", action="store_true", help="규칙과 한도를 출력")
    ap.add_argument("--quiet", action="store_true", help="요약만 출력")
    args = ap.parse_args(argv)

    if args.rules:
        for k, v in BRIEF_RULES.items():
            print(f"{k:<10} {v['note']}")
            print("           " + " · ".join(f"{a}={b}" for a, b in v.items() if a != "note"))
        return 0

    paths = [pathlib.Path(f) for f in args.files] if args.files else sorted(CONTENT.glob("*/*.md"))
    errors, warns = check_paths(paths)
    if not args.quiet:
        for w in warns:
            print(f"warn  {w}")
        for e in errors:
            print(f"ERROR {e}")
    print(f"brief  files={len(paths)} error={len(errors)} warn={len(warns)}")
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
