#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""blog_style.py — 기술블로그 문체 게이트 (AI 티 탐지, 국문·영문)

출처를 그대로 옮긴 규칙 모음이 아니라, 세 공개 저장소의 기준을 이 블로그의
장르(기술 칼럼)에 맞게 추려 옮긴 것이다.

  · blader/humanizer (MIT)            — 영문 'Signs of AI writing' 26패턴
  · epoko77-ai/im-not-ai (Humanize KR)— 국문 A~J 10범주 86서브패턴
  · hjongc/humanizer-kr               — 국문 5기준 20패턴(번역투·명사화·수동)

탐지 원칙
  1. 수치·날짜·단위·코드·링크·고유명사는 건드리지 않는다(이 스크립트는 읽기만 한다).
  2. 한 번 나온 것으로 AI라고 단정하지 않는다. 문서당 허용량(limit)을 넘을 때만
     error 로 올리고, 나머지는 warn 으로 남겨 사람이 판단한다.
  3. 서법(당위·추측)은 바꾸지 않는다 — 이 게이트는 '문장을 어떻게 놓았는가'만 본다.

쓰는 법
  python3 scripts/blog_style.py blog/content/ko/*.md          # 사람이 읽는 보고
  python3 scripts/blog_style.py blog/content/en/*.md --json   # 기계용
  python3 scripts/blog_style.py --strict blog/content/*/*.md  # error 있으면 exit 1
  python3 scripts/blog_style.py --rules                       # 규칙 목록

build_blog.py 가 이 모듈을 import 해서 빌드마다 같은 검사를 돌린다.
"""
from __future__ import annotations

import argparse
import json
import pathlib
import re
import sys
from dataclasses import dataclass, field

SEV_ORDER = {"error": 0, "warn": 1}


@dataclass(frozen=True)
class Rule:
    code: str          # 규칙 ID (taxonomy ID 또는 자체 번호)
    severity: str      # error | warn
    label: str         # 사람이 읽는 이름
    pattern: str       # 정규식
    limit: int         # 문서당 허용 횟수 (초과분이 지적된다)
    advice: str        # 고치는 방향
    flags: int = 0


def _r(*args, **kwargs) -> Rule:
    return Rule(*args, **kwargs)


# ── 국문 ────────────────────────────────────────────────────────────────
KO_RULES: list[Rule] = [
    _r("A-8", "error", "이중 피동", r"(되어[지진졌]|보여[지진]|쓰여[지진]|읽혀[지진]|잊혀[지진]|담겨[지진]|불려[지진]|놓여[지진])",
       0, "피동 표지를 하나로 줄인다 — '판단되어진다' → '판단된다'"),
    _r("A-3", "warn", "~에 있어(서)", r"에\s?있어(서)?|에\s?있으(며|므로)", 0,
       "'~에서' 또는 '~을 볼 때'로 바꾼다"),
    _r("A-19", "warn", "이중 조사", r"(에서의|에로의|으로의|에의|으로부터의)", 1,
       "절로 풀어 쓴다 — '데이터에서의 누출' → '데이터가 새는 자리'"),
    _r("A-1", "warn", "~에 대해(서)", r"에\s?대(해|한|해서는)", 6, "목적격 조사로 직결한다 — 'X에 대해 논의' → 'X를 논의'"),
    _r("A-7", "warn", "'가지고 있다' 직역", r"[을를]\s?가지고\s?있(다|는|으며)", 0, "'~이 강하다'처럼 형용사·동사로 되돌린다"),
    _r("A-9", "warn", "'~로 인해·~에 의해' 피동", r"(에\s?의해|로\s?인해)\s?\S{0,12}(되었|됐|진다|어진|한다)", 2, "행위자를 주어로 세운다"),
    _r("A-21", "warn", "'~을 넘어' 범위 상승", r"(을|를)\s?넘어|단순한\s?\S{1,12}\s?[이가]\s?아니", 1,
       "넘어-구를 지우고 뒤 문장을 직접 쓴다"),
    _r("C-8", "error", "'A가 아니라 B' 대구", r"(?:이|가|은|는)?\s?아니라|것은?\s?아니다|것이\s?아니다|ㄴ가\s?아니(라|다)", 2,
       "대구는 문서당 두 번까지. 나머지는 비대칭 평서문으로 편다"),
    _r("C-11", "warn", "연결어미 뒤 쉼표", r"(?:고|며|지만|면서|아서|어서|나서|는데|려고),\s", 12,
       "쉼표를 지운다 — 사람 글보다 4.8배 자주 나는 신호"),
    _r("D-1", "warn", "결산 접속사", r"(결론적으로|이를\s?통해|그러므로|요약하면|정리하자면|따라서)", 3,
       "접속사를 지우고 인과를 문장 안에 쓴다"),
    _r("D-2", "error", "의의 과장", r"(시사하는\s?바가\s?크|주목할\s?만하|매우\s?중요|의미가\s?크|각별하|값진)", 0,
       "'무엇이 달라졌는가'를 수치로 적는다"),
    _r("D-3", "warn", "열거 도입", r"(크게\s?\S{1,5}\s?가지로\s?나눌|다음과\s?같은\s\S{0,6}(정리|나열)|세\s?가지로\s?정리)", 1,
       "도입구를 지우고 본론부터 쓴다"),
    _r("D-5", "warn", "의인화 추상 주어", r"(기술|시대|데이터|구조|시스템|설계|접근)(이|가|은|는)\s?(묻|부르|말해|요구한|명령한|말한다)", 0,
       "사람·기관을 주어로 세운다"),
    _r("D-6", "error", "결말 공식", r"(\S{0,10}할\s?때입니다|\S{0,10}할\s?시점입니다|\S{0,10}할\s?순간입니다|\S{0,10}해야\s?할\s?때다)", 0,
       "구체 동사로 끝낸다"),
    _r("D-7", "warn", "'X에서 Y로' 변환 공식", r"(에서|을|를)\s?\S{1,10}\s?(로|으로)\s?넘어|에서\s?\S{1,8}로의\s?전환", 1,
       "변환 도식을 한 번만 쓰고 나머지는 직접 단언으로"),
    _r("D-8", "warn", "분열문(~은 …이다)", r"(중요한\s?것은|핵심은|문제는|관건은|답은|요점은|전제는)\s", 2,
       "주어와 서술을 곧바로 잇는다 — '핵심은 경계다' → '경계가 핵심이다'가 아니라, 문장 자체를 다시"),
    _r("D-10", "warn", "'~하는 이유다' 도치", r"(하는|된|인)\s?이유다|기\s?때문이다", 1, "순방향 단언으로"),
    _r("D-11", "warn", "결말부 '향후·앞으로'", r"(향후|앞으로|중장기적으로)\s", 1, "시점어를 지우거나 실제 조건으로 바꾼다"),
    _r("D-12", "error", "과제·한계 문패", r"(과제도\s?남아\s?있|한계도\s?(분명|명확)하|아쉬운\s?점도\s?있)", 0,
       "문패를 지우고 실제 과제를 첫 문장에 쓴다"),
    _r("D-14", "warn", "사전 은유·감각 술어", r"(잠식|청사진|적신호|경고등|신호탄|움켜쥐|뿌리내리|짓누르|날개를\s?달|고삐|이정표|등불|족쇄)", 1,
       "명제로 풀어 쓴다 — '잠식한다' → '점유율을 뺏는다'"),
    _r("D-15", "warn", "'~이 아니다. ~이다' 두 문장 대구", r"(?:이|가|은|는)\s?아니다\.\s", 2,
       "부정 문장을 지우고 긍정 문장 하나로 쓴다"),
    _r("E-2", "warn", "'~할 수 있다' 남발", r"할\s?수\s?있(다|습니다|으며|고|어)", 14, "일부는 현재형 단언으로"),
    _r("F-4", "warn", "명사화 -성·-화 남발", r"\S{2}[성화](?=[\s,.)]|$)", 26, "동사·형용사 어근으로 되돌린다"),
    _r("I-2", "warn", "'~라는 점에 있다'", r"(라는|은|는)\s?점에\s?있(다|습니다)|주목할\s?점은", 0, "직설로 — 'X는 ~다'"),
    _r("I-3", "warn", "'~다는 것이다' 종결", r"다는\s?(것|뜻)이다", 2, "'~다'로 직접 끝낸다"),
    _r("H-1", "warn", "'즉' 재진술 남발", r"(?<![가-힣])즉\s", 4, "재진술이 아니면 지운다"),
    _r("T-1", "warn", "'통해' 남발", r"[을를]\s?통해", 4, "'~로', '~을 보고'로 바꾼다"),
    _r("T-2", "warn", "번역투 '~에 대한'", r"에\s?대한\s", 5, "명사 앞 관형구를 줄인다"),
    _r("T-3", "warn", "3어절 이상 좌향 수식", r"[가-힣]{2,}(?:한|된|하는|인|적인)\s[가-힣]{2,}(?:한|된|하는|인)\s[가-힣]{2,}", 6,
       "문장을 나누거나 뒤에서 동격으로 받는다"),
]

# ── 영문 ────────────────────────────────────────────────────────────────
EN_RULES: list[Rule] = [
    _r("EN-1", "error", "not X but Y", r"\b(is|was|are|were|it'?s|that'?s)n'?t\s+(just|only|simply|merely)\b|\bnot\s+just\b|\bmore\s+than\s+just\b|\bless\s+about\b|\brather\s+than\s+(simply|just)\b",
       2, "Keep one real contrast. Drop the negative half when it invents a position."),
    _r("EN-2", "error", "one-line closer / verdict", r"(the\s+real\s+(win|point|lesson)|let\s+that\s+sink\s+in|that'?s\s+the\s+(real|whole)\s+(point|win|thing)|this\s+matters\s+because|the\s+point\s+is\s+that)",
       0, "Cut the verdict; end on the fact."),
    _r("EN-3", "error", "staged run-up", r"(here'?s\s+the\s+thing|let'?s\s+dive\s+in|i'?m\s+(thrilled|excited)\s+to|here'?s\s+what\s+you\s+need\s+to\s+know|honestly\?|the\s+part\s+(worth|nobody))",
       0, "Name the thing directly."),
    _r("EN-4", "error", "deep-sounding saying", r"(at\s+its\s+core|what\s+really\s+matters|the\s+deeper\s+issue|the\s+currency\s+of|the\s+architecture\s+of\s+\w+)",
       0, "Say what happened."),
    _r("EN-5", "error", "arguing with no one", r"(i'?m\s+not\s+saying|don'?t\s+get\s+me\s+wrong|some\s+might\s+say|a\s+tempting\s+approach)",
       0, "Answer a real objection or drop it."),
    _r("EN-6", "error", "inflated significance", r"(stands?\s+as\s+a\s+testament|plays?\s+a\s+(crucial|pivotal|vital)\s+role|marks?\s+a\s+(significant\s+)?milestone|underscores?\s+the\s+importance|in\s+today'?s\s+(fast[- ]paced|digital|ever[- ]changing|competitive|world|landscape|market))",
       0, "State the change and its size."),
    _r("EN-7", "error", "sales language", r"\b(breathtaking|nestled\s+in|groundbreaking|must-visit|cutting[- ]edge|state[- ]of[- ]the[- ]art|world[- ]class|game[- ]changing|revolutionary|seamless(ly)?)\b",
       1, "Replace praise with what the reader gets."),
    _r("EN-8", "error", "chatbot residue", r"(great\s+question|you'?re\s+absolutely\s+right|i\s+hope\s+this\s+helps|let\s+me\s+know\s+if\s+you'?d\s+like|as\s+an\s+ai\b)",
       0, "Remove assistant scaffolding."),
    _r("EN-9", "warn", "stock AI words", r"\b(delv(e|ing)|tapestry|testament|underscor(e|ing)|pivotal|intricate|landscape\s+of|showcas(e|ing)|realm|holistic|myriad|leverage\s+(the|this)|foster(s|ing)?\s+\w+|navigat(e|ing)\s+the|in\s+the\s+realm|quietly\s+(re)?(shap|chang|transform))",
       3, "Use the concrete word."),
    _r("EN-10", "warn", "formal connectors", r"\b(Moreover|Furthermore|Additionally|In\s+conclusion|Overall,|Ultimately,|Indeed,|Notably,)\b",
       2, "Name the relationship or cut the connector."),
    _r("EN-11", "warn", "stacked qualifiers", r"(could\s+potentially|might\s+arguably|may\s+possibly|potentially\s+may)",
       0, "Keep one hedge."),
    _r("EN-12", "warn", "shallow -ing clause", r",\s+(highlighting|underscoring|reflecting|showcasing|symbolizing|emphasizing|illustrating)\s",
       1, "Make it a sentence with a subject."),
    _r("EN-13", "warn", "double hyphen as dash", r"\s--\s", 2, "Use a colon, comma or a full stop."),
    _r("EN-15", "error", "denial then correction across sentences", r"\b(is|was|are|were)\s+not\b[^.]{0,100}\.\s+(It|That|This)\s+(is|was)\b",
       1, "One statement, not a denial plus a correction."),
    _r("EN-14", "warn", "'serves as / boasts'", r"\b(serves?\s+as|stands?\s+as|boasts?|features?\s+a)\b", 2, "Use is/has."),
]

# 문서 전체 비율로 재는 지표 — (id, severity, label, 무엇을 세는가, 허용치, 단위)
KO_METRICS = [
    ("M-1", "warn", "대시(—) 밀도", "emdash", 3.0, "1000자당"),
    ("M-2", "warn", "볼드 강조 밀도", "bold", 8.0, "1000자당"),
    ("M-3", "warn", "긴 문장 비율", "long", 12.0, "%(90자 초과)"),
]
EN_METRICS = [
    ("M-1", "warn", "em dash density", "emdash", 3.0, "per 1000 chars"),
    ("M-2", "warn", "bold density", "bold", 4.5, "per 1000 chars"),
    ("M-3", "warn", "long-sentence share", "long", 14.0, "%(34+ words)"),
]

FENCE = re.compile(r"^```.*?^```", re.S | re.M)
INLINE_CODE = re.compile(r"`[^`\n]*`")
TAG = re.compile(r"<[^<>]*>")
COMMENT = re.compile(r"<!--.*?-->|<svg.*?</svg>", re.S)


@dataclass
class Finding:
    code: str
    severity: str
    label: str
    line: int
    match: str
    advice: str
    path: str = ""
    count: int = 1
    allowed: int = 0
    pos: int = 0

    def as_dict(self) -> dict:
        return {
            "code": self.code, "severity": self.severity, "label": self.label,
            "line": self.line, "match": self.match, "advice": self.advice,
            "path": self.path, "count": self.count, "allowed": self.allowed,
        }


@dataclass
class Report:
    path: str
    findings: list[Finding] = field(default_factory=list)
    metrics: dict = field(default_factory=dict)
    raw: str = ""

    @property
    def errors(self) -> list[Finding]:
        return [f for f in self.findings if f.severity == "error"]

    @property
    def warns(self) -> list[Finding]:
        return [f for f in self.findings if f.severity == "warn"]

    def ok(self, fail_on: str = "error") -> bool:
        return not self.errors if fail_on == "error" else not self.findings


def mask(text: str) -> str:
    """코드 블록·인라인 코드·HTML 태그를 같은 길이의 공백으로 덮는다(줄 번호 보존)."""
    def blank(m: re.Match) -> str:
        return re.sub(r"[^\n]", " ", m.group(0))
    out = COMMENT.sub(blank, text)
    out = FENCE.sub(blank, out)
    out = INLINE_CODE.sub(blank, out)
    out = TAG.sub(blank, out)
    return out


def line_of(text: str, index: int) -> int:
    return text.count("\n", 0, index) + 1


def _prose_stats(raw: str) -> dict:
    """비율 지표 — 코드·태그를 빼고, 흐르는 문장에서만 장식을 센다.

    제목·목록 머리·표·링크 줄의 줄표는 조판 관례라 세지 않는다(J-3은
    문장 안에서 반복되는 부가 설명용 대시를 겨냥한다).
    """
    body = mask(raw)
    body = re.sub(r"^---.*?^---", lambda m: re.sub(r"[^\n]", " ", m.group(0)), body, count=1, flags=re.S | re.M)
    chars = len(re.sub(r"\s", "", body))

    prose_lines = []
    for line in body.split("\n"):
        s = line.strip()
        if not s or s[0] in "#-*|<>" or re.match(r"^\d+[.)]\s", s):
            continue
        if "http" in s or s.startswith(('"', "'")):
            continue
        prose_lines.append(s)
    prose = "\n".join(prose_lines)

    sentences = [s.strip() for s in re.split(r"(?<=[.!?。])\s|\n\n", body) if len(s.strip()) > 1]
    lengths = [len(re.sub(r"\s", "", s)) for s in sentences]
    word_lengths = [len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'\-]*", s)) for s in sentences]
    return {
        "chars": max(chars, 1),
        "prose_chars": max(len(re.sub(r"\s", "", prose)), 1),
        "emdash": prose.count("—"),
        "bold": prose.count("**") // 2,
        "sentences": len(sentences),
        "words": len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'\-]*", body)),
        "long_ko": sum(1 for n in lengths if n > 90),
        "long_en": sum(1 for n in word_lengths if n > 34),
    }


def check_text(raw: str, lang: str, path: str = "") -> Report:
    rules = KO_RULES if lang == "ko" else EN_RULES
    metrics = KO_METRICS if lang == "ko" else EN_METRICS
    text = mask(raw)
    rep = Report(path=path, raw=raw)

    for rule in rules:
        rx = re.compile(rule.pattern, rule.flags)
        hits = list(rx.finditer(text))
        if len(hits) <= rule.limit:
            continue
        # 허용량을 넘은 만큼만 지적하고, 대표 위치를 함께 보여 준다
        for m in hits[rule.limit:]:
            rep.findings.append(Finding(
                code=rule.code, severity=rule.severity, label=rule.label,
                line=line_of(text, m.start()), match=m.group(0).strip(),
                advice=rule.advice, path=path, count=len(hits), allowed=rule.limit,
                pos=m.start(),
            ))

    stats = _prose_stats(raw)
    long_hits = stats["long_ko"] if lang == "ko" else stats["long_en"]
    prose_1000 = 1000.0 / stats["prose_chars"]
    values = {
        "emdash": stats["emdash"] * prose_1000,
        "bold": stats["bold"] * prose_1000,
        "long": 100.0 * long_hits / max(stats["sentences"], 1),
    }
    rep.metrics = {k: round(v, 2) for k, v in values.items()}
    for mid, sev, label, key, limit, unit in metrics:
        value = values[key]
        if value > limit:
            rep.findings.append(Finding(
                code=mid, severity=sev, label=label, line=0,
                match=f"{value:.1f} ({unit}, 허용 {limit})",
                advice="문장을 나누거나 장식을 덜어 낸다.", path=path,
            ))
    rep.findings.sort(key=lambda f: (SEV_ORDER[f.severity], f.line))
    return rep


def check_file(path: pathlib.Path, lang: str | None = None) -> Report:
    if lang is None:
        lang = "en" if "/en/" in str(path).replace("\\", "/") else "ko"
    return check_text(path.read_text(encoding="utf-8"), lang, str(path))


def check_files(paths: list[pathlib.Path], fail_on: str = "error") -> tuple[list[Report], int]:
    reports = [check_file(p) for p in paths]
    bad = [r for r in reports if not r.ok(fail_on)]
    return reports, len(bad)


def format_report(reports: list[Report], verbose: bool = True, context: int = 0) -> str:
    lines: list[str] = []
    total_e = sum(len(r.errors) for r in reports)
    total_w = sum(len(r.warns) for r in reports)
    for rep in reports:
        name = pathlib.Path(rep.path).name
        head = f"{'FAIL' if rep.errors else ('warn' if rep.warns else ' OK ')}  {name:44} error={len(rep.errors):2} warn={len(rep.warns):3}"
        lines.append(head)
        if verbose:
            for f in rep.findings:
                where = f"L{f.line}" if f.line else "문서"
                extra = f" ({f.count}회 / 허용 {f.allowed})" if f.count > 1 else ""
                lines.append(f"      {f.severity:5} {f.code:5} {where:6} {f.label}: {f.match!r}{extra}")
                if context and f.pos:
                    lo = max(0, f.pos - context)
                    snippet = re.sub(r"\s+", " ", rep.raw[lo:f.pos + context])
                    lines.append(f"            …{snippet}…")
    lines.append(f"\n합계 — error {total_e} · warn {total_w} · 문서 {len(reports)}")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="기술블로그 문체(AI 티) 게이트")
    ap.add_argument("paths", nargs="*", help="검사할 .md 파일")
    ap.add_argument("--lang", choices=["ko", "en"], help="언어 강제(기본: 경로로 판단)")
    ap.add_argument("--strict", action="store_true", help="error 가 있으면 exit 1")
    ap.add_argument("--warn-too", action="store_true", help="warn 만 있어도 exit 1")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--quiet", action="store_true", help="문서별 요약만")
    ap.add_argument("--rules", action="store_true", help="규칙 목록 출력")
    ap.add_argument("--context", type=int, default=0, help="지적된 자리 앞뒤 글자 수")
    args = ap.parse_args(argv)

    if args.rules:
        for lang, rules in (("ko", KO_RULES), ("en", EN_RULES)):
            print(f"[{lang}] {len(rules)} rules")
            for r in rules:
                print(f"  {r.code:6} {r.severity:5} limit={r.limit:<3} {r.label} — {r.advice}")
        return 0

    if not args.paths:
        ap.error("검사할 파일을 지정하세요")
    paths = [pathlib.Path(p) for p in args.paths]
    reports = [check_file(p, args.lang) for p in paths]
    fail_on = "warn" if args.warn_too else "error"

    if args.json:
        print(json.dumps([{"path": r.path, "metrics": r.metrics,
                           "findings": [f.as_dict() for f in r.findings]} for r in reports],
                         ensure_ascii=False, indent=2))
    else:
        print(format_report(reports, verbose=not args.quiet, context=args.context))
    bad = [r for r in reports if not r.ok(fail_on)]
    return 1 if (args.strict or args.warn_too) and bad else 0


if __name__ == "__main__":
    raise SystemExit(main())
