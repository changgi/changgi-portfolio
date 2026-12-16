#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""copy_gate.py — 이 사이트의 **글**을 배포 전에 재는 관문 (humanizer 연동)

AI 티는 코드가 아니라 문장에서 생긴다. 그래서 이 관문은 HTML 을 그리지 않고, 화면에
보이는 문장만 뽑아(`--prose-only`) 점수를 낸다. 판정은 `ai-dev-toolkit` 의 humanizer
규칙 표(국문 86 · 영문 26)가 하고, 이 스크립트는 **무엇을 잴지**와 **무엇을 봐줄지**만 정한다.

    python3 scripts/copy_gate.py                 # 재고 보고서만 남긴다
    python3 scripts/copy_gate.py --check         # S1 지적 또는 점수 초과면 exit 1
    python3 scripts/copy_gate.py --out tools/copy-gate

사이트의 목소리라서 봐주는 규칙 (--allow)
    J-3  대시        날짜 범위·부제에 쓰는 `—` 는 이 사이트의 조판 규칙이다
    J-4  괄호        수치·조건을 괄호로 붙이는 표기 (카드 설명)
    B-1  괄호 병기   영문 도구 이름 병기
    A-13 긴 명사 연쇄  카드 설명의 명사 나열
    E-2·E-5·E-6·C-12·J-2  문서 단위 지표 — 긴 카탈로그에서 길이만으로 오르는 값
S1(문장을 다시 써야 하는 신호)은 봐주지 않는다. 하나라도 나오면 실패다.
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HUMANIZER = Path(os.environ.get("HUMANIZER",
                                ROOT.parent / "ai-dev-toolkit" / "skills" / "humanizer" / "scripts" / "humanizer_audit.py"))
PAGES = ["index.html", "gallery.html", "books.html", "books-exhibition.html", "public-ax.html",
         "nature-archive.html", "retro-2026.html", "architecture.html", "hub/index.html", "toolkit/index.html"]
DOCS = ["assets/송창기_이력서_20261216.pdf", "assets/docs/song-changgi-resume-20261216-en.pdf",
        "assets/docs/송창기_경력기술서_20261216.pdf", "assets/docs/song-changgi-career-record-20261216-en.pdf"]
ALLOW = ["J-3", "J-4", "B-1", "A-13", "E-2", "E-5", "E-6", "C-12", "J-2"]

# 장마다 하나씩, **까닭을 적고** 봐주는 규칙. 까닭을 못 적으면 봐주지 않는다.
PAGE_ALLOW = {
    # 닫기 아이콘(✕)과 실시간 보드의 반응 이모지(👍❓⚡🐢👏)는 글자가 아니라 화면 부품·기능 설명이다
    "index.html": {"C-5": "UI 글리프와 반응 이모지"},
    # books.html 은 책 앞부속(목차·서문·판권)을 원문 그대로 옮긴 면이다 — "이 시리즈에 대하여"는 출간된 목차의 제목
    "books.html": {"A-1": "출간 목차 제목", "A-16": "서문 인용", "B-3": "책 속 인용문"},
}
PASS_MAX, FAIL_MAX = 18.0, 30.0


def humanizer_ready() -> bool:
    return HUMANIZER.exists()


def supports(flag: str) -> bool:
    """옆에 있는 humanizer 판이 이 옵션을 아는지 — 모르면 그 옵션만 빼고 잰다."""
    try:
        return flag in HUMANIZER.read_text(encoding="utf-8")
    except OSError:
        return False


def audit(path: Path, tmp: Path, extra: list[str] | None = None) -> dict:
    out = tmp / "r.json"
    cmd = [sys.executable, str(HUMANIZER), str(path), "--quiet", "--json", str(out),
           "--pass-max", str(PASS_MAX), "--fail-max", str(FAIL_MAX)]
    if path.suffix.lower() in (".html", ".htm") and supports("--prose-only"):
        cmd.append("--prose-only")
    for rule in ALLOW + list(extra or []):
        cmd += ["--allow", rule]
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode == 3:
        raise RuntimeError(p.stderr.strip() or "humanizer 입력 오류")
    return json.loads(out.read_text(encoding="utf-8"))["files"][0]


def pdf_text(path: Path) -> str:
    import pypdf  # 선택 의존 — 없으면 문서 검사를 건너뛴다
    reader = pypdf.PdfReader(str(path))
    return "\n".join((pg.extract_text() or "") for pg in reader.pages)


def selftest(tmp: Path) -> int:
    """관문이 **나쁜 글을 실제로 잡는가** — 통과만 하는 관문은 관문이 아니다."""
    bad = tmp / "bad.html"
    bad.write_text(
        "<!doctype html><html lang=\"ko\"><body><main><h1>기록관리 AI</h1>"
        "<p>결론적으로, 인공지능은 단순한 도구를 넘어 기록관리의 새로운 지평을 열어주는 핵심 동력입니다. "
        "이 변화는 매우 중요하며, 반드시 기억해야 할 전환점입니다. 혁신적인 변화를 위해 지금이 바로 나아가야 할 때입니다.</p>"
        "<p>AI는 업무 효율성을 압도적으로 높여줍니다. 데이터에 기반한 의사결정이 가능해지면서, 정책 수립의 질이 크게 개선됩니다.</p>"
        "</main></body></html>", encoding="utf-8")
    good = tmp / "good.html"
    good.write_text(
        "<!doctype html><html lang=\"ko\"><body><main><h1>기록관리 AI</h1>"
        "<p>2023년에 다시 심사한 건은 17건이었고, 지난해에는 4건이었습니다. 판정표는 여섯 열뿐입니다.</p>"
        "<p>다음 달에는 폐기 목록을 자동으로 만들 차례입니다. 지난번에도 서식이 달라서 두 번 다시 했습니다.</p>"
        "</main></body></html>", encoding="utf-8")
    fb = audit(bad, tmp, list(PAGE_ALLOW.get("index.html", {}).keys()))
    fg = audit(good, tmp, list(PAGE_ALLOW.get("index.html", {}).keys()))
    s1_bad = [x["id"] for x in fb["findings"] if x["sev"] == "S1"]
    s1_good = [x["id"] for x in fg["findings"] if x["sev"] == "S1"]
    ok = bool(s1_bad) and fb["score"]["slop"] > FAIL_MAX and not s1_good and fg["score"]["slop"] <= PASS_MAX
    print(f"  나쁜 글: {fb['score']['slop']:.1f} ({fb['score']['grade']}) · S1 {','.join(s1_bad) or '없음'}")
    print(f"  좋은 글: {fg['score']['slop']:.1f} ({fg['score']['grade']}) · S1 {','.join(s1_good) or '없음'}")
    print("  " + ("통과 — 관문이 두 방향으로 갈린다" if ok else "실패 — 관문이 글을 가르지 못한다"))
    return 0 if ok else 1


def main() -> int:
    ap = argparse.ArgumentParser(description="사이트 글 관문 — humanizer 연동")
    ap.add_argument("--check", action="store_true", help="S1 지적·점수 초과면 exit 1")
    ap.add_argument("--out", default="tools/copy-gate", help="보고서 폴더")
    ap.add_argument("--pages", nargs="*", default=PAGES)
    ap.add_argument("--selftest", action="store_true", help="관문이 나쁜 글을 실제로 잡는지 스스로 시험")
    args = ap.parse_args()

    outdir = ROOT / args.out
    outdir.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(prefix="copy-gate-"))

    if not humanizer_ready():
        print(f"[건너뜀] humanizer 가 없습니다: {HUMANIZER}\n"
              f"        ai-dev-toolkit 을 옆에 두거나 HUMANIZER 환경변수로 경로를 주세요.")
        return 0

    if args.selftest:
        return selftest(tmp)

    rows, failures = [], []
    for rel in args.pages:
        path = ROOT / rel
        if not path.exists():
            print(f"[없음] {rel}")
            continue
        f = audit(path, tmp, list(PAGE_ALLOW.get(rel, {}).keys()))
        s1 = [x for x in f["findings"] if x["sev"] == "S1"]
        rows.append({"path": rel, "slop": f["score"]["slop"], "grade": f["score"]["grade"],
                     "p90": f["score"]["blocks"]["p90"], "max": f["score"]["blocks"]["max"],
                     "findings": f["counts"]["findings"], "s1": [x["id"] for x in s1],
                     "chars": f["chars_no_space"]})
        if s1 or f["score"]["slop"] > FAIL_MAX:
            failures.append(rel)

    if all((ROOT / d).exists() for d in DOCS):
        try:
            for rel in DOCS:
                txt = pdf_text(ROOT / rel)
                tmpf = tmp / (Path(rel).name + ".txt")
                tmpf.write_text(txt, encoding="utf-8")
                f = audit(tmpf, tmp)
                s1 = [x for x in f["findings"] if x["sev"] == "S1"]
                rows.append({"path": rel + " (텍스트)", "slop": f["score"]["slop"], "grade": f["score"]["grade"],
                             "p90": f["score"]["blocks"]["p90"], "max": f["score"]["blocks"]["max"],
                             "findings": f["counts"]["findings"], "s1": [x["id"] for x in s1],
                             "chars": f["chars_no_space"]})
                if s1 or f["score"]["slop"] > FAIL_MAX:
                    failures.append(rel)
        except ImportError:
            print("[건너뜀] pypdf 가 없어 문서(PDF)는 재지 않았습니다")

    for r in rows:
        print(f"  {r['slop']:>5.1f} {r['grade']:<2} · 구간 p90 {r['p90']:>4.1f} · 지적 {r['findings']:>2}"
              f"{' · S1 ' + ','.join(r['s1']) if r['s1'] else ''}  — {r['path']}")
    (outdir / "copy-gate.json").write_text(json.dumps({"gate": {"pass_max": PASS_MAX, "fail_max": FAIL_MAX,
                                                               "allow": ALLOW},
                                                       "rows": rows, "failures": failures},
                                                      ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    shutil.rmtree(tmp, ignore_errors=True)
    verdict = "실패" if failures else "통과"
    print(f"\n글 관문 {verdict} — {len(rows)}장 · 실패 {len(failures)} · 보고서 {outdir/'copy-gate.json'}")
    if args.check and failures:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
