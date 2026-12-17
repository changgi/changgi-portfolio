#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify_doc_sync.py — 문서·코드 수치 동기화 게이트 (Doc–Code Drift Check)

왜 이 게이트가 필요한가
  2026-12-17 올리브영 테크 컨퍼런스 `O-9`(AI 시대의 아키텍처)는 "만들어 두는 게 아니라
  지켜지게 만드는" 환경을 말했다 — 문서·린트·테스트가 코드와 어긋나면 빌드가 멈추는 구조.
  이 사이트는 같은 수치를 README·포트폴리오·블로그·발표자료에 반복해 인용한다. 한 곳에서
  수치가 오르면 나머지는 조용히 옛말이 되고, 그 옛 수치를 AI가 다시 읽어 문서에 옮긴다.
  이 스크립트는 그 어긋남을 배포 전에 잡는다.

무엇을 재나
  `scripts/doc_sync_facts.json` 의 사실(fact)마다 **지금 값**(value)과 **지난 값**(stale)을
  적어 둔다. 스캔 대상 문서에서 지난 값이 아직 **현재 주장**으로 남아 있으면 fail 이다.
  다음 세 경우는 fail 로 세지 않는다(이유를 함께 남긴다).
    · 기록(history) — 같은 문맥에 날짜나 커밋 해시가 있어 "그때 그 값"으로 읽히는 줄
    · 봐줌(keep)     — `<!-- doc-sync:keep 이유 -->` 표시가 붙은 문맥
    · 출간본(exempt) — facts 의 exempt_files 에 적힌 면 (책에 인쇄된 수치)
  `probe` 가 붙은 사실은 저장소 실물을 다시 세어 값이 맞는지 확인한다(문서 ↔ 코드).

쓰는 법
  python3 scripts/verify_doc_sync.py                     # 사람이 읽는 보고
  python3 scripts/verify_doc_sync.py --gate              # fail 이 있으면 exit 1
  python3 scripts/verify_doc_sync.py --json out.json     # 기계용
  python3 scripts/verify_doc_sync.py --no-probe          # 저장소 실물 대조 생략
  python3 scripts/verify_doc_sync.py --facts scripts/doc_sync_facts.json --root .

수치를 올릴 때
  facts 의 value·as_of·source 를 먼저 고치고(실물 확인), 그다음 화면 문구를 고친다.
  반대 순서로 하면 이 게이트가 옛 값과 새 값 사이에서 계속 실패한다.
"""
from __future__ import annotations

import argparse
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
FACTS_DEFAULT = ROOT / "scripts" / "doc_sync_facts.json"
TAG = re.compile(r"<[^>]+>")
ENTITIES = {"&nbsp;": " ", "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'"}


def strip_tags(line: str) -> str:
    out = TAG.sub(" ", line)
    for k, v in ENTITIES.items():
        out = out.replace(k, v)
    return out


def token_regex(token: str) -> re.Pattern:
    """'417/417' → 417\\s*/\\s*417 · '417 검사' → 417\\s*검사 (태그가 사이를 갈라도 잡는다)."""
    parts = [re.sub(r"\s*/\s*", r"\\s*/\\s*", re.escape(p)) for p in re.split(r"\s+", token.strip())]
    return re.compile(r"\s*".join(parts))


def norm_number(text: str) -> str:
    return re.sub(r"[^0-9]", "", text)


def load_facts(path: pathlib.Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def collect_files(root: pathlib.Path, patterns: list[str]) -> list[pathlib.Path]:
    seen: dict[pathlib.Path, None] = {}
    for pat in patterns:
        for p in root.glob(pat):
            if p.is_file() and "/node_modules/" not in p.as_posix() and "/assets/" not in p.as_posix():
                seen[p] = None
    return sorted(seen)


def probe_fact(fact: dict, root: pathlib.Path) -> tuple[str, str] | None:
    """저장소 실물을 다시 세어 (실측값, 근거) 를 돌려준다. 잴 수 없으면 None."""
    probe = fact.get("probe")
    if not probe:
        return None
    path = (root / probe["path"]).resolve()
    if not path.exists():
        return ("?", f"{probe['path']} 없음")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        return ("?", f"{probe['path']} 읽기 실패: {exc}")
    node = data
    field = probe.get("field")
    if field:
        for key in field.split("."):
            node = node[key] if isinstance(node, dict) else node
    kind = probe.get("kind", "json_len")
    if kind == "json_len":
        try:
            value = len(node) if not isinstance(node, (int, float)) else int(node)
        except TypeError:
            return ("?", f"{probe['path']} 에서 길이를 셀 수 없음")
        return (f"{value:,}", f"{probe['path']} {field or ''} 실물 계수")
    return ("?", f"모르는 probe kind: {kind}")


def scan(facts: dict, root: pathlib.Path, probe: bool) -> dict:
    window = int(facts.get("history_window_lines", 6))
    history_res = [re.compile(m) for m in facts.get("history_markers", [])]
    keep_marker = facts.get("keep_marker", "doc-sync:keep")
    exempt_files = facts.get("exempt_files", {})
    history_files = facts.get("history_files", {})
    files = collect_files(root, facts.get("scan", ["index.html", "README.md"]))
    cache: dict[pathlib.Path, list[str]] = {}

    hits: list[dict] = []
    for fact in facts["facts"]:
        stale = fact.get("stale", [])
        if not stale:
            continue
        regexes = [(t, token_regex(t)) for t in stale]
        for path in files:
            rel = path.relative_to(root).as_posix()
            if rel not in cache:
                try:
                    cache[rel] = path.read_text(encoding="utf-8", errors="replace").splitlines()
                except OSError:
                    cache[rel] = []
            lines = cache[rel]
            hist_file = next((why for pat, why in history_files.items() if pathlib.Path(rel).match(pat)), None)
            for idx, raw in enumerate(lines):
                text = strip_tags(raw)
                for token, rx in regexes:
                    if not rx.search(text):
                        continue
                    lo, hi = max(0, idx - window), min(len(lines), idx + window + 1)
                    context = "\n".join(strip_tags(l) for l in lines[lo:hi])
                    if keep_marker in "\n".join(lines[lo:hi]):
                        status, reason = "keep", f"표시 있음 — {_keep_reason(lines[min(hi, idx + 2) - 1] if idx < len(lines) else '')}"
                    elif rel in exempt_files:
                        status, reason = "exempt", exempt_files[rel]
                    elif hist_file:
                        status, reason = "history", hist_file
                    elif any(r.search(context) for r in history_res):
                        status, reason = "history", "같은 문맥에 날짜·커밋이 있어 기록으로 읽힌다"
                    else:
                        status, reason = ("fail" if fact.get("severity", "fail") == "fail" else "warn"), fact.get("why", "")
                    hits.append({
                        "fact": fact["id"], "project": fact["project"], "label": fact["label"],
                        "file": rel, "line": idx + 1, "found": token, "current": fact["value"],
                        "status": status, "reason": reason, "excerpt": text.strip()[:180],
                    })

    probes = []
    if probe:
        for fact in facts["facts"]:
            got = probe_fact(fact, root)
            if not got:
                continue
            value, evidence = got
            measured = value != "?"
            ok = measured and norm_number(value) == norm_number(fact["value"])
            probes.append({
                "fact": fact["id"], "project": fact["project"], "doc_value": fact["value"],
                "code_value": value, "evidence": evidence, "ok": ok, "measured": measured,
                "as_of": fact.get("as_of", ""),
            })
    return {"hits": hits, "probes": probes, "scanned": [p.relative_to(root).as_posix() for p in files], "facts": facts}


def _keep_reason(line: str) -> str:
    m = re.search(r"doc-sync:keep\s*(.*?)\s*-->", line)
    return (m.group(1) if m else "").strip() or "(이유 없음)"


def report(result: dict, facts_path: pathlib.Path) -> str:
    facts = result["facts"]
    hits, probes = result["hits"], result["probes"]
    fails = [h for h in hits if h["status"] == "fail"]
    warns = [h for h in hits if h["status"] == "warn"]
    quiet = [h for h in hits if h["status"] in ("history", "exempt", "keep")]

    lines = [f"문서–코드 수치 동기화 게이트 — 사실 {len(facts['facts'])}개 · 스캔 {len(result['scanned'])}면 · {facts_path.name}", ""]
    lines.append(f"  지금 값 (as of)          사실")
    for f in facts["facts"]:
        lines.append(f"  {f['value']:>8}  ({f.get('as_of','')})  {f['id']} — {f['project']} {f['label']}")
    lines.append("")

    if fails:
        lines.append(f"■ 어긋남 {len(fails)}건 — 현재 주장으로 남은 지난 값")
        for h in fails:
            lines.append(f"  {h['file']}:{h['line']}  '{h['found']}' → 지금 {h['current']}  [{h['fact']}]")
            lines.append(f"      {h['excerpt']}")
        lines.append("")
    if warns:
        lines.append(f"▲ 확인 필요 {len(warns)}건")
        for h in warns:
            lines.append(f"  {h['file']}:{h['line']}  '{h['found']}' → 지금 {h['current']}  [{h['fact']}]")
            if h["reason"]:
                lines.append(f"      왜: {h['reason']}")
        lines.append("")
    if quiet:
        by = {}
        for h in quiet:
            by.setdefault((h["status"], h["fact"]), []).append(h)
        lines.append(f"· 봐준 항목 {len(quiet)}건 (기록·표시·출간본)")
        for (status, fact_id), group in sorted(by.items()):
            files = sorted({g['file'] for g in group})
            lines.append(f"  {status:<6} {fact_id}  {len(group)}건  {', '.join(files[:4])}{' …' if len(files) > 4 else ''}")
        lines.append("")

    if probes:
        measured = [p for p in probes if p["measured"]]
        bad = [p for p in measured if not p["ok"]]
        lines.append(f"◐ 문서 ↔ 코드 실물 대조 {len(measured) - len(bad)}/{len(measured)} 일치"
                     f" (대조 불가 {len(probes) - len(measured)})")
        for p in probes:
            mark = "✓" if p["ok"] else ("✗" if p["measured"] else "?")
            lines.append(f"  {mark} {p['fact']}: 문서 {p['doc_value']} · 실물 {p['code_value']}  ({p['evidence']})")
        lines.append("")

    verdict = "실패" if fails else ("통과 (확인 필요 있음)" if warns else "통과")
    lines.append(f"판정: {verdict} — 어긋남 {len(fails)} · 확인 {len(warns)} · 봐줌 {len(quiet)}")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="문서·코드 수치 동기화 게이트")
    ap.add_argument("--facts", default=str(FACTS_DEFAULT), help="사실 표 JSON")
    ap.add_argument("--root", default=str(ROOT), help="스캔 기준 폴더")
    ap.add_argument("--json", default=None, help="결과 JSON 저장 경로")
    ap.add_argument("--gate", action="store_true", help="어긋남이 있으면 exit 1")
    ap.add_argument("--no-probe", action="store_true", help="저장소 실물 대조 생략")
    args = ap.parse_args(argv)

    facts_path = pathlib.Path(args.facts).resolve()
    root = pathlib.Path(args.root).resolve()
    facts = load_facts(facts_path)
    result = scan(facts, root, probe=not args.no_probe)
    print(report(result, facts_path))

    if args.json:
        out = pathlib.Path(args.json)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"보고서: {out}")

    fails = [h for h in result["hits"] if h["status"] == "fail"]
    probe_bad = [p for p in result["probes"] if p["measured"] and not p["ok"]]
    return 1 if (fails or probe_bad) else 0


if __name__ == "__main__":
    sys.exit(main())
