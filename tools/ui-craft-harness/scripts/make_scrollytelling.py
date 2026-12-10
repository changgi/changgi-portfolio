#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""make_scrollytelling.py — 데이터 저널리즘 스크롤리텔링 페이지 생성기 (ui-craft-harness v1.4.0)

2026-12-10 The Straits Times 「What Singapore loses to the light」 실측으로 뽑은 규격을
그대로 코드로 옮긴 스캐폴드입니다. 스펙 JSON 하나로 **의존성 0**의 단일 HTML을 만듭니다.

  python3 scripts/make_scrollytelling.py --spec spec.json --out out.html
  python3 scripts/make_scrollytelling.py --spec spec.json --check        # 스펙 검사만

스펙(최소):
{
  "title": "빛이 삼킨 밤",           # h1
  "dek": "한 줄 요약",
  "lang": "ko",
  "source": "출처: …",                # 하단 고정
  "layers": [{"id":"sat","type":"image","src":"sat.jpg","alt":"2025년 위성 야간 조도"}],
  "steps": [
    {"text":"위성은 밝다고 말한다.","stage":"sat","source":"VIIRS 2025"},
    {"text":"그러나 지상은 14.62 mag/arcsec².","stage":"ground",
     "annotation":"lamp","compare":true,"align":"left","rank":"B"}
  ],
  "annotations": [{"id":"lamp","label":"가로등","x":22,"y":30,"w":12,"h":15,"src":"crop.jpg","step":2}],
  "compare": {"a":{"label":"위성(탑다운)","src":"sat.jpg"},"b":{"label":"현장 계측(바텀업)","src":"ground.jpg"}}
}

설계 규칙(실측 근거는 SCROLLYTELLING.md)
  · 스테이지 = position:sticky; top:0; height:100svh (Straits Times 945px = 100vh 실측)
  · 카드 = max-width 432px(≤27rem), 배경 rgba(0,0,0,.64), 본문 1.15~1.4rem
  · 단계 간격 = 카드당 1 화면(min-height:100svh) · 11단계 = 12,828px 실측과 같은 리듬
  · 전환 = opacity/transform만, 0.35s. prefers-reduced-motion:reduce → 0s + 고정
  · 390px = 카드 폭 100%(-1rem), 본문 ≥16px, 가로 넘침 0
"""
from __future__ import annotations

import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
RUNTIME = os.path.join(HERE, "scrolly_stage.js")
MAX_CARD_PX = 432


def die(msg: str) -> "None":
    print("SPEC ERROR: " + msg, file=sys.stderr)
    raise SystemExit(2)


def validate(spec: dict) -> list:
    """스펙을 검사한다. 고칠 수 있는 것은 모아서 돌려주고, 못 만드는 것은 즉시 실패."""
    warn = []
    for key in ("title", "layers", "steps"):
        if not spec.get(key):
            die(f"필수 키 '{key}' 가 없습니다.")
    if not isinstance(spec["layers"], list) or not isinstance(spec["steps"], list):
        die("layers/steps 는 배열이어야 합니다.")
    if len(spec["steps"]) < 2:
        warn.append("단계가 1개면 스크롤리텔링이 아니라 정적 그림입니다(2개 이상 권장).")
    ids = set()
    for i, l in enumerate(spec["layers"]):
        if not l.get("id"):
            die(f"layers[{i}] 에 id 가 없습니다.")
        if l["id"] in ids:
            die(f"layer id 중복: {l['id']}")
        ids.add(l["id"])
        if l.get("type") not in (None, "image", "video", "html", "canvas"):
            die(f"layers[{i}].type 은 image|video|html|canvas 중 하나여야 합니다.")
        if l.get("type") in (None, "image") and not l.get("src"):
            die(f"layers[{i}] image 인데 src 가 없습니다.")
        if not l.get("alt") and l.get("type") != "html":
            warn.append(f"layers[{i}] 에 alt(aria-label) 가 없습니다 — 스크린리더가 그림을 못 읽습니다.")
    for i, s in enumerate(spec["steps"]):
        if not (s.get("text") or "").strip():
            die(f"steps[{i}] 에 text 가 없습니다.")
        for lid in (s.get("stage") or "").split():
            if lid not in ids:
                die(f"steps[{i}].stage '{lid}' 는 layers 에 없는 id 입니다.")
        if not s.get("stage"):
            warn.append(f"steps[{i}] 에 stage 가 없습니다 — 스테이지가 바뀌지 않습니다.")
        if len(s["text"]) > 420:
            warn.append(f"steps[{i}] 본문이 420자를 넘습니다 — 카드가 화면을 덮습니다. 문장을 나누세요.")
    for i, a in enumerate(spec.get("annotations", [])):
        for k in ("x", "y", "w", "h"):
            v = a.get(k)
            if not isinstance(v, (int, float)) or not (0 <= v <= 100):
                die(f"annotations[{i}].{k} 는 0~100(%) 숫자여야 합니다.")
        if not a.get("label"):
            warn.append(f"annotations[{i}] 라벨이 없습니다 — 주석 상자는 라벨 없이 두지 않습니다.")
    if spec.get("compare"):
        for side in ("a", "b"):
            if not spec["compare"].get(side, {}).get("label"):
                die(f"compare.{side}.label 이 없습니다 — 두 출처를 이름 없이 비교하지 않습니다.")
    if not spec.get("source"):
        warn.append("source(출처)가 없습니다 — 데이터 저널리즘은 출처 표기가 필수입니다.")
    return warn


def esc(s: str) -> str:
    return (str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
            .replace('"', "&quot;"))


def build_html(spec: dict, runtime_js: str) -> str:
    lang = spec.get("lang", "ko")
    theme = spec.get("theme") or {}
    bg = theme.get("bg", "#05070c")
    fg = theme.get("fg", "#f5f7fa")
    accent = theme.get("accent", "#e9d66b")
    scrim = theme.get("scrim", "rgba(0,0,0,0.64)")
    cjk = '"Pretendard","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",system-ui,sans-serif'
    serif = 'ui-serif,Georgia,"Nanum Myeongjo","Noto Serif KR",serif'

    # ---- layers
    layers_html = []
    for i, l in enumerate(spec["layers"]):
        on = " is-on" if i == 0 else ""
        label = esc(l.get("alt") or l["id"])
        t = l.get("type", "image")
        if t == "image":
            inner = (f'<img src="{esc(l["src"])}" alt="{label}" loading="{"eager" if i == 0 else "lazy"}" '
                     f'decoding="async" width="1600" height="900">')
        elif t == "video":
            inner = (f'<video src="{esc(l["src"])}" muted playsinline loop autoplay preload="metadata" '
                     f'aria-label="{label}"></video>')
        elif t == "canvas":
            inner = f'<canvas role="img" aria-label="{label}" data-sx-canvas="{esc(l.get("paint", ""))}"></canvas>'
        else:
            inner = l.get("html", "")
        layers_html.append(
            f'<div class="sx-layer{on}" data-layer="{esc(l["id"])}" role="img" aria-label="{label}">{inner}</div>'
        )

    # ---- steps
    steps_html = []
    annos_by_step = {}
    for a in spec.get("annotations", []):
        annos_by_step.setdefault(int(a.get("step", 1)), []).append(a)
    annos_html = "".join(render_anno(a, int(a.get("step", 1))) for a in spec.get("annotations", []))
    for i, s in enumerate(spec["steps"], start=1):
        align = s.get("align", "center")
        cls = f"sx-step sx-align-{align}"
        attrs = [f'data-stage="{esc(s.get("stage", ""))}"']
        if s.get("compare"):
            attrs.append("data-compare")
        kick = f'<p class="sx-kick">{esc(s["kick"])}</p>' if s.get("kick") else ""
        src = f'<p class="sx-src">{esc(s["source"])}</p>' if s.get("source") else ""
        steps_html.append(
            f'<section class="{cls}" {" ".join(attrs)} tabindex="-1" aria-label="{i} / {len(spec["steps"])}">'
            f'<div class="sx-card">{kick}<p class="sx-idx">{i:02d} / {len(spec["steps"]):02d}</p>'
            f'<p class="sx-text">{esc(s["text"])}</p>{src}</div></section>'
        )

    # ---- compare
    compare_html = ""
    cmp = spec.get("compare")
    if cmp:
        a, b = cmp["a"], cmp["b"]
        compare_html = f"""
      <div class="sx-compare" aria-label="두 출처 비교">
        <div class="sx-cmp sx-cmp-a"><img src="{esc(a.get('src',''))}" alt="{esc(a['label'])}" loading="lazy" width="1600" height="900"><span class="sx-tag">A · {esc(a['label'])}</span></div>
        <div class="sx-cmp sx-cmp-b"><img src="{esc(b.get('src',''))}" alt="{esc(b['label'])}" loading="lazy" width="1600" height="900"><span class="sx-tag">B · {esc(b['label'])}</span></div>
        <div class="sx-cmp-bar" aria-hidden="true"></div>
        <input type="range" min="0" max="100" value="50" step="1" aria-label="A자료와 B자료 비교 슬라이더" aria-valuetext="50%는 A자료, 50%는 B자료">
      </div>"""

    note = spec.get("note", "")
    source = spec.get("source", "")

    return f"""<!doctype html>
<html lang="{esc(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="{esc(bg)}">
<title>{esc(spec['title'])}</title>
<meta name="description" content="{esc(spec.get('dek',''))}">
<style>
:root{{--sx-bg:{bg};--sx-fg:{fg};--sx-accent:{accent};--sx-scrim:{scrim};--sx-max:{MAX_CARD_PX}px}}
*{{box-sizing:border-box}}
html{{scroll-behavior:smooth}}
body{{margin:0;background:var(--sx-bg);color:var(--sx-fg);font-family:{serif};line-height:1.55;-webkit-font-smoothing:antialiased;touch-action:manipulation}}
img,video,canvas{{display:block;max-width:100%}}
h1{{font-family:{cjk};font-weight:200;font-size:clamp(2rem,5vw,3.4rem);line-height:1.1;margin:0 0 .6rem}}
.sx-hero{{max-width:52rem;margin:0 auto;padding:14vh 1rem 8vh}}
.sx-hero .sx-dek{{font-size:clamp(1.05rem,1.6vw,1.3rem);color:#cfd6e2;max-width:38rem}}
.sx-hero .sx-meta{{font-family:{cjk};font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;color:var(--sx-accent);margin:0 0 1rem}}
.sx{{position:relative}}
.sx-stage{{position:sticky;top:0;height:100svh;overflow:hidden;background:#000}}
.sx-layer{{position:absolute;inset:0;opacity:0;transition:opacity .35s ease}}
.sx-layer.is-on{{opacity:1}}
.sx-layer img,.sx-layer video{{width:100%;height:100%;object-fit:cover}}
.sx-steps{{position:relative;margin-top:-100svh;z-index:2}}
.sx-step{{min-height:100svh;display:flex;align-items:center;justify-content:center;padding:1rem}}
.sx-align-left{{justify-content:flex-start;padding-left:max(1rem,6vw)}}
.sx-align-right{{justify-content:flex-end;padding-right:max(1rem,6vw)}}
.sx-card{{max-width:var(--sx-max);width:100%;background:var(--sx-scrim);padding:.7rem 1rem 1.1rem;backdrop-filter:blur(2px)}}
.sx-kick{{font-family:{cjk};font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;color:var(--sx-accent);margin:0 0 .35rem}}
.sx-idx{{font-family:{cjk};font-size:.72rem;letter-spacing:.14em;color:#9aa4b2;margin:0 0 .5rem;font-variant-numeric:tabular-nums}}
.sx-text{{font-size:clamp(1.15rem,1.7vw,1.4rem);line-height:1.43;letter-spacing:.01em;margin:0}}
.sx-src{{font-family:{cjk};font-size:.72rem;color:#9aa4b2;margin:.6rem 0 0}}
.sx-annos{{position:absolute;inset:0;pointer-events:none}}
.sx-anno{{position:absolute;pointer-events:none;border:2px solid var(--sx-accent);background-size:cover;background-position:center;opacity:0;transition:opacity .45s ease;z-index:3;outline:1px solid rgba(0,0,0,.55)}}
.sx-anno.is-on{{opacity:1}}
.sx-anno .sx-anno-label{{position:absolute;left:-2px;bottom:100%;transform:translateY(-6px);background:var(--sx-accent);color:#111;font-family:{cjk};font-size:.78rem;line-height:1;padding:.4rem .5rem;white-space:nowrap}}
.sx-anno .sx-anno-label::after{{content:"";position:absolute;left:.6rem;top:100%;width:2px;height:6px;background:var(--sx-accent)}}
.sx-compare{{position:absolute;inset:8% 6%;opacity:0;pointer-events:none;transition:opacity .3s ease;z-index:4;--split:50%}}
.sx-compare.is-on{{opacity:1;pointer-events:auto}}
.sx-cmp{{position:absolute;inset:0}}
.sx-cmp img{{width:100%;height:100%;object-fit:cover}}
.sx-cmp-b{{clip-path:inset(0 0 0 var(--split))}}
.sx-tag{{position:absolute;bottom:0;font-family:{cjk};font-size:.78rem;letter-spacing:.06em;background:var(--sx-scrim);padding:.35rem .6rem}}
.sx-cmp-a .sx-tag{{left:0}}
.sx-cmp-b .sx-tag{{right:0}}
.sx-cmp-bar{{position:absolute;top:0;bottom:0;left:var(--split);width:2px;background:var(--sx-accent);pointer-events:none}}
.sx-compare input[type=range]{{position:absolute;left:0;right:0;bottom:-2.2rem;width:100%;margin:0;accent-color:var(--sx-accent)}}
.sx-compare input[type=range]:focus-visible{{outline:2px solid var(--sx-accent);outline-offset:4px}}
.sx-footer{{max-width:52rem;margin:0 auto;padding:8vh 1rem 14vh;font-family:{cjk};font-size:.8rem;color:#9aa4b2;border-top:1px solid #1b2230}}
.sx-footer .sx-note{{color:#cfd6e2}}
.sr-only{{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}}
:focus-visible{{outline:2px solid var(--sx-accent);outline-offset:3px}}
@media (max-width:640px){{
  .sx-card{{max-width:none;width:100%;background:rgba(0,0,0,.7)}}
  .sx-text{{font-size:1.06rem}}
  .sx-compare{{inset:14% 0 12%}}
  .sx-compare input[type=range]{{bottom:-1.8rem}}
}}
@media (prefers-reduced-motion: reduce){{
  html{{scroll-behavior:auto}}
  .sx-layer,.sx-anno,.sx-compare{{transition:none}}
}}
</style>
</head>
<body>
<header class="sx-hero">
  <p class="sx-meta">{esc(spec.get('kicker','데이터 스토리'))}</p>
  <h1>{esc(spec['title'])}</h1>
  <p class="sx-dek">{esc(spec.get('dek',''))}</p>
</header>
<main class="sx" data-sx>
  <div class="sx-stage" data-step="1">
    {"".join(layers_html)}
    <div class="sx-annos">{annos_html}</div>
    {compare_html}
  </div>
  <div class="sx-steps">
    {"".join(steps_html)}
  </div>
  <p class="sr-only" data-sx-status aria-live="polite">1 / {len(spec['steps'])}</p>
</main>
<footer class="sx-footer" data-source="{esc(source)}">
  <p class="sx-note">{esc(note)}</p>
  <p>{esc(source)}</p>
</footer>
<script>{runtime_js}</script>
</body>
</html>
"""


def render_anno(a: dict, step: int) -> str:
    style = (f'left:{a["x"]}%;top:{a["y"]}%;width:{a["w"]}%;height:{a["h"]}%')
    if a.get("src"):
        style += f';background-image:url("{a["src"]}")'
    return (f'<div class="sx-anno" data-anno="{esc(a.get("id",""))}" data-step="{step}" style="{style}">'
            f'<span class="sx-anno-label">{esc(a.get("label",""))}</span></div>')


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="스크롤리텔링 페이지 생성기 (ui-craft-harness v1.4.0)")
    ap.add_argument("--spec", required=True)
    ap.add_argument("--out", default="")
    ap.add_argument("--check", action="store_true", help="스펙만 검사하고 끝낸다")
    ap.add_argument("--runtime", default=RUNTIME)
    args = ap.parse_args(argv)

    with open(args.spec, encoding="utf-8") as fh:
        spec = json.load(fh)
    warn = validate(spec)
    for w in warn:
        print("WARN: " + w)
    if args.check:
        print(f"SPEC OK — layers {len(spec['layers'])} · steps {len(spec['steps'])} · "
              f"annotations {len(spec.get('annotations', []))} · compare {'yes' if spec.get('compare') else 'no'} · warnings {len(warn)}")
        return 0
    if not args.out:
        ap.error("--out 이 필요합니다(또는 --check).")
    with open(args.runtime, encoding="utf-8") as fh:
        js = fh.read()
    html = build_html(spec, js)
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as fh:
        fh.write(html)
    print(f"WROTE {args.out} ({len(html)} bytes, UTF-8)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
