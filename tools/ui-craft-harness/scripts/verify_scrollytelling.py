#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify_scrollytelling.py — 스크롤리텔링 실브라우저 게이트 (ui-craft-harness v1.4.0)

Straits Times 「What Singapore loses to the light」(2026-12-07) 실측으로 정한 13개 항목을
실제 Chromium 으로 1440×900 · 390×844 · reduced-motion 세 조건에서 판정한다.

  python3 scripts/verify_scrollytelling.py --url https://example.com/story/
  python3 scripts/verify_scrollytelling.py --file out.html --json report.json
  python3 scripts/verify_scrollytelling.py --url ... --min-score 12

판정 항목 (S1~S13)
  S1  load_ok                 문서 로드 · 콘솔 오류 0 · 제목 존재
  S2  stage_sticky_100vh      스테이지 position:sticky · 높이 90~110svh
  S3  stage_sticks            스크롤 중 스테이지 top ≈ 0 (고정 실측)
  S4  steps_rhythm            단계 ≥ 2 · 단계 높이 ≥ 70svh (한 화면 = 한 단계)
  S5  active_step_tracks      스크롤 위치에 따라 data-active 단계가 따라온다
  S6  stage_layers_switch     단계에 따라 스테이지 레이어가 실제로 바뀐다(≥2 상태)
  S7  card_scrim_contrast     카드 ≤ 432px · 스크림 알파 ≥ .5 · 텍스트 대비 ≥ 4.5:1
  S8  mobile_390_overflow_0   390px 가로 넘침 0
  S9  mobile_card_readable    390px 카드 본문 ≥ 16px · 카드 높이 ≤ 88svh
  S10 reduced_motion_static   prefers-reduced-motion:reduce 에서 전환 0s · data-motion=reduce
  S11 a11y_labels             스테이지 그림 라벨 · 단계 live 지역 · 비교 슬라이더 라벨
  S12 annotation_and_source   주석 상자에 라벨 · 데이터 출처 표기
  S13 motion_props_only       전환은 opacity/transform 만 (width·height·top·left 금지)
"""
from __future__ import annotations

import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
try:
    from sandbox_browser import launch, goto, contrast_ratio, parse_rgb, blend  # noqa: E402
except ImportError:  # sandbox_browser.py 가 없는 사본에서도 최소 동작
    launch = goto = contrast_ratio = parse_rgb = blend = None  # type: ignore

MEASURE = r"""
() => {
  const q = s => document.querySelector(s);
  const qa = s => [...document.querySelectorAll(s)];
  const stage = q('.sx-stage');
  const cs = stage ? getComputedStyle(stage) : null;
  const card = q('.sx-card');
  const cardCS = card ? getComputedStyle(card) : null;
  const text = q('.sx-text');
  const textCS = text ? getComputedStyle(text) : null;
  const layer = q('.sx-layer');
  const layerCS = layer ? getComputedStyle(layer) : null;
  const steps = qa('.sx-step');
  return {
    title: document.title,
    stage: stage ? { pos: cs.position, h: Math.round(stage.getBoundingClientRect().height), top: cs.top,
                     stepAttr: stage.dataset.step } : null,
    vh: innerHeight, vw: innerWidth,
    steps: steps.length,
    stepHeights: steps.map(s => Math.round(s.getBoundingClientRect().height)),
    cards: qa('.sx-card').length,
    card: card ? { maxW: cardCS.maxWidth, maxWPx: Math.round(card.getBoundingClientRect().width),
                   bg: cardCS.backgroundColor, font: textCS ? textCS.fontSize : null,
                   color: textCS ? textCS.color : null, h: Math.round(card.getBoundingClientRect().height) } : null,
    layers: qa('.sx-layer').length,
    layerTransition: layerCS ? { prop: layerCS.transitionProperty, dur: layerCS.transitionDuration } : null,
    annos: qa('.sx-anno').map(a => ({ label: (a.querySelector('.sx-anno-label') || {}).textContent || '', step: a.dataset.step })),
    imgLabels: qa('.sx-stage img,.sx-stage video,.sx-stage canvas').map(i => i.getAttribute('aria-label') || i.getAttribute('alt') || ''),
    live: !!q('[data-sx-status]'),
    slider: (() => { const s = q('.sx-compare input[type=range]'); return s ? (s.getAttribute('aria-label') || '') : null; })(),
    source: (() => { const f = q('[data-source]'); return f ? (f.dataset.source || f.textContent || '').trim() : ''; })(),
    reducedRule: [...document.styleSheets].some(sh => { try { return [...sh.cssRules].some(r => (r.conditionText || '').includes('prefers-reduced-motion')); } catch (e) { return false; } }),
    motionFlag: (q('[data-sx]') || {}).dataset ? q('[data-sx]').dataset.motion : null,
    scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,
    active: qa('.sx-step').map((s, i) => s.dataset.active === 'true' ? i : -1).filter(i => i >= 0),
    onLayers: qa('.sx-layer.is-on').map(l => l.dataset.layer)
  };
}
"""


def scroll_to_step(page, idx):
    page.evaluate("""(i) => {
      const s = document.querySelectorAll('.sx-step')[i];
      if (!s) return;
      const y = s.getBoundingClientRect().top + scrollY + s.offsetHeight / 2 - innerHeight / 2;
      window.scrollTo(0, Math.max(0, y));
    }""", idx)
    page.wait_for_timeout(420)


def audit(url: str, settle: int = 1200) -> dict:
    from playwright.sync_api import sync_playwright

    checks, detail = {}, {}

    with sync_playwright() as pw:
        browser = launch(pw)
        # ---------- 데스크톱
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        errors = []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        goto(page, url, wait_until="load", timeout=45000, settle_ms=settle)
        m = page.evaluate(MEASURE)
        detail["desktop"] = m

        checks["S1_load_ok"] = bool(m["title"]) and len(errors) == 0
        stage = m["stage"] or {}
        ratio = (stage.get("h") or 0) / max(1, m["vh"])
        checks["S2_stage_sticky_100vh"] = stage.get("pos") == "sticky" and 0.9 <= ratio <= 1.1

        # S3 — 실제로 고정되는지: 중간까지 스크롤한 뒤 top
        scroll_to_step(page, min(1, m["steps"] - 1))
        top_mid = page.evaluate("() => Math.round(document.querySelector('.sx-stage').getBoundingClientRect().top)")
        detail["stage_top_mid"] = top_mid
        checks["S3_stage_sticks"] = abs(top_mid) <= 2

        # S4 — 리듬
        hs = m["stepHeights"] or []
        checks["S4_steps_rhythm"] = m["steps"] >= 2 and all(h >= 0.7 * m["vh"] for h in hs)

        # S5 — 단계 추적
        seen = []
        states = []
        for i in range(min(3, m["steps"])):
            scroll_to_step(page, i)
            st = page.evaluate("() => ({ active: [...document.querySelectorAll('.sx-step')].findIndex(s => s.dataset.active === 'true'), layers: [...document.querySelectorAll('.sx-layer.is-on')].map(l => l.dataset.layer) })")
            states.append(st)
            seen.append(st["active"])
        detail["step_states"] = states
        checks["S5_active_step_tracks"] = seen == list(range(len(seen))) and len(seen) >= 2

        # S6 — 레이어 전환
        layer_sets = {tuple(s["layers"]) for s in states if s["layers"]}
        detail["layer_sets"] = [list(x) for x in layer_sets]
        checks["S6_stage_layers_switch"] = len(layer_sets) >= 2

        # S7 — 카드 폭·스크림·대비
        card = m["card"] or {}
        maxw = card.get("maxWPx") or 0
        bg = parse_rgb(card.get("bg", "")) if parse_rgb else None
        alpha = 0.0
        try:
            alpha = float(card.get("bg", "rgba(0,0,0,0)").split(",")[-1].strip(" )"))
        except Exception:
            alpha = 1.0
        fg = parse_rgb(card.get("color", "")) if parse_rgb else None
        cr = 0.0
        if fg and bg:
            # 밝은 배경 위 스크림을 가정한 보수적 합성(흰 바탕)
            over = blend(bg, (255, 255, 255), alpha) if blend else bg
            cr = contrast_ratio(fg, over)
        detail["contrast"] = {"alpha": alpha, "ratio": cr, "card_px": maxw}
        checks["S7_card_scrim_contrast"] = (0 < maxw <= 432 + 8) and alpha >= 0.5 and cr >= 4.5

        # S13 — 모션 속성
        prop = (m.get("layerTransition") or {}).get("prop", "")
        parts = [p.strip() for p in str(prop).split(",") if p.strip()]
        bad = [p for p in ("width", "height", "top", "left", "margin", "all") if p in parts]
        checks["S13_motion_props_only"] = bool(parts) and not bad and all(p in ("opacity", "transform") for p in parts)

        # S11/S12 — 접근성·주석·출처 (데스크톱 DOM 기준)
        labels_ok = all(bool(x) for x in m["imgLabels"]) if m["imgLabels"] else True
        checks["S11_a11y_labels"] = labels_ok and m["live"] and (m["slider"] is None or bool(m["slider"]))
        annos_ok = all(bool(a["label"].strip()) for a in m["annos"]) if m["annos"] else True
        checks["S12_annotation_and_source"] = annos_ok and len(m["source"]) >= 4

        ctx.close()

        # ---------- 모바일 390
        ctx2 = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2,
                                    is_mobile=True, has_touch=True,
                                    user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
        p2 = ctx2.new_page()
        goto(p2, url, wait_until="load", timeout=45000, settle_ms=settle)
        mm = p2.evaluate(MEASURE)
        detail["mobile"] = {k: mm[k] for k in ("vw", "vh", "scrollW", "clientW", "card", "steps", "stepHeights")}
        checks["S8_mobile_390_overflow_0"] = mm["scrollW"] <= mm["clientW"] + 1
        font_px = float((mm["card"] or {}).get("font", "0px").replace("px", "") or 0)
        card_h = (mm["card"] or {}).get("h") or 0
        checks["S9_mobile_card_readable"] = font_px >= 16 and card_h <= 0.88 * mm["vh"]
        ctx2.close()

        # ---------- reduced motion
        ctx3 = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        p3 = ctx3.new_page()
        goto(p3, url, wait_until="load", timeout=45000, settle_ms=settle)
        rm = p3.evaluate(MEASURE)
        dur = (rm.get("layerTransition") or {}).get("dur", "1s")
        dur_s = max([float(x.replace("s", "").strip() or 0) for x in str(dur).split(",")] or [9])
        detail["reduced"] = {"rule": rm["reducedRule"], "motion": rm["motionFlag"], "dur": dur}
        checks["S10_reduced_motion_static"] = bool(rm["reducedRule"]) and dur_s <= 0.01 and rm["motionFlag"] in (None, "reduce")
        ctx3.close()
        browser.close()

    passed = sum(1 for v in checks.values() if v)
    return {"target": url, "checks": checks, "passed": passed, "total": len(checks), "detail": detail}


LABELS = {
    "S1_load_ok": "문서 로드·콘솔 오류 0",
    "S2_stage_sticky_100vh": "스테이지 sticky·100svh",
    "S3_stage_sticks": "스크롤 중 스테이지 고정",
    "S4_steps_rhythm": "단계 = 한 화면 리듬",
    "S5_active_step_tracks": "스크롤에 단계 동기",
    "S6_stage_layers_switch": "스테이지 레이어 전환",
    "S7_card_scrim_contrast": "카드 폭·스크림·대비",
    "S8_mobile_390_overflow_0": "390px 가로 넘침 0",
    "S9_mobile_card_readable": "390px 카드 가독",
    "S10_reduced_motion_static": "reduced-motion 정적",
    "S11_a11y_labels": "그림·단계·슬라이더 라벨",
    "S12_annotation_and_source": "주석 라벨·출처 표기",
    "S13_motion_props_only": "opacity/transform만 전환",
}


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="스크롤리텔링 게이트 (S1~S13)")
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--url")
    g.add_argument("--file")
    ap.add_argument("--json", default=None)
    ap.add_argument("--settle", type=int, default=1200)
    ap.add_argument("--min-score", type=int, default=None, help="통과 항목 수 하한(13)")
    args = ap.parse_args(argv)

    target = args.url or ("file://" + os.path.abspath(args.file))
    res = audit(target, settle=args.settle)

    print(f"TARGET {target}")
    for key, ok in res["checks"].items():
        print(f"[{'PASS' if ok else 'FAIL'}] {key:<28} {LABELS.get(key,'')}")
    print(f"SCORE {res['passed']}/{res['total']}")

    d = res["detail"]
    if d.get("contrast"):
        c = d["contrast"]
        print(f"  card {c['card_px']}px · scrim α {c['alpha']:.2f} · contrast {c['ratio']}:1")
    if d.get("step_states"):
        print("  step→layer " + " · ".join(f"#{i+1}={'+'.join(s['layers']) or '—'}" for i, s in enumerate(d["step_states"])))
    if d.get("stage_top_mid") is not None:
        print(f"  stage top while scrolled: {d['stage_top_mid']}px")

    ok = res["passed"] == res["total"]
    if args.min_score is not None and res["passed"] < args.min_score:
        print(f"FAIL score {res['passed']} < min {args.min_score}")
        ok = False
    if args.json:
        with open(args.json, "w", encoding="utf-8") as fh:
            json.dump(res, fh, ensure_ascii=False, indent=1)
        print("  report:", args.json)
    print("VERDICT " + ("PASS" if ok else "FAIL"))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
