#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""check_blog_visual.py — 블로그 전 화면 실브라우저 검사 (넘침·콘솔 오류·스크린샷)

  LD_LIBRARY_PATH=/workspace/.libs/chromerun python3 scripts/check_blog_visual.py

정적 서버를 잠시 띄워(외부 요청 없음) 1440·390 두 폭에서
  · 가로 넘침 (scrollWidth > clientWidth)
  · 콘솔 오류
  · h1 개수·제목
을 확인하고 스크린샷을 .tmp-blog-shots/ 에 남긴다.
"""
from __future__ import annotations

import functools
import http.server
import pathlib
import socketserver
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = pathlib.Path("/workspace/.tmp-blog-shots")
OUT.mkdir(exist_ok=True)

PAGES = [
    ("ko-home", "/blog/index.html"),
    ("ko-zero", "/blog/posts/zero-leak-mcp-architecture.html"),
    ("ko-harness", "/blog/posts/harness-engineering-agentic-ai.html"),
    ("ko-retention", "/blog/posts/retention-disposition-engine.html"),
    ("ko-lacuna", "/blog/posts/lacuna-hypothesis-layer.html"),
    ("ko-lecture-sync", "/blog/posts/live-lecture-sync.html"),
    ("ko-lawdiff", "/blog/posts/law-semantic-diff.html"),
    ("ko-chfail", "/blog/posts/channel-failure-attribution.html"),
    ("ko-gate", "/blog/posts/deterministic-release-gate.html"),
    ("ko-check", "/blog/posts/who-checks-the-green-check.html"),
    ("ko-pii-eval", "/blog/posts/pii-eval-precision-recall.html"),
    ("ko-toolkit", "/blog/posts/field-to-product-toolkit-catalog.html"),
    ("ko-claims", "/blog/posts/claims-that-outlive-their-check.html"),
    ("ko-audit", "/blog/posts/audit-found-my-checker.html"),
    ("ko-scanner", "/blog/posts/my-scanner-flagged-22562.html"),
    ("ko-calls", "/blog/posts/five-real-calls.html"),
    ("ko-tools", "/blog/posts/seven-tools-field-guide.html"),
    ("ko-domain", "/blog/posts/records-domain-architecture.html"),
    ("ko-agentgates", "/blog/posts/agent-gates-88-tests.html"),
    ("ko-astranomy", "/blog/posts/astranomy-harness-numbers.html"),
    ("ko-moat", "/blog/posts/data-moat-to-eval.html"),
    ("ko-detrule", "/blog/posts/agent-detection-rule-gate.html"),
    ("ko-aidraft", "/blog/posts/ai-draft-publish-gate.html"),
    ("ko-fiufallback", "/blog/posts/fiu-offline-portal-fallback.html"),
    ("ko-zeroleakdlp", "/blog/posts/browser-dlp-zero-leak-guard.html"),
    ("ko-fnledger", "/blog/posts/excluded-findings-relabeled.html"),
    ("ko-extstore", "/blog/posts/three-store-extension-manifest.html"),
    ("ko-speedup", "/blog/posts/nextsast-scan-speedup.html"),
    ("ko-agentretro", "/blog/posts/agent-retro-failure-list.html"),
    ("ko-rattle", "/blog/posts/rattle-formal-verification.html"),
    ("ko-repostd", "/blog/posts/agentic-repo-standard.html"),
    ("ko-threeway", "/blog/posts/nextsast-three-way-core.html"),
    ("ko-dramaqc", "/blog/posts/short-drama-pilot-qc.html"),
    ("ko-musicfast", "/blog/posts/musicfast-signed-url-1117.html"),
    ("ko-mapsynth", "/blog/posts/mapsynth-92kb-pbr.html"),
    ("ko-bookfast", "/blog/posts/bookfast-28-editions-4-5mb.html"),
    ("ko-mfover", "/blog/posts/musicfast-charts-44px-overflow.html"),
    ("ko-3waycore", "/blog/posts/shipfast-core-three-languages.html"),
    ("ko-dramafinale", "/blog/posts/dramafast-finale-paywall-gate.html"),
    ("ko-bookkcover", "/blog/posts/bookk-cover-page-raster-300dpi.html"),
    ("ko-supabasequota", "/blog/posts/supabase-5gb-quota-audit.html"),
    ("ko-gateselftest", "/blog/posts/gate-selftest-21-repos-57-of-58.html"),
    ("ko-nextsast306", "/blog/posts/nextsast-306-to-zero-10-repos.html"),
    ("ko-bookklisting", "/blog/posts/bookk-approval-final-listing.html"),
    ("ko-healthboundary", "/blog/posts/health-issues-auto-close-boundary.html"),
    ("ko-supabaverage", "/blog/posts/supabase-period-average-trap.html"),
    ("ko-gate6162", "/blog/posts/gate-61-of-62-dependabot-gitleaks.html"),
    ("ko-tracker", "/blog/mvp-tracker.html"),
    ("en-home", "/blog/en/index.html"),
    ("en-zero", "/blog/en/posts/zero-leak-mcp-architecture.html"),
    ("en-harness", "/blog/en/posts/harness-engineering-agentic-ai.html"),
    ("en-retention", "/blog/en/posts/retention-disposition-engine.html"),
    ("en-lacuna", "/blog/en/posts/lacuna-hypothesis-layer.html"),
    ("en-lecture-sync", "/blog/en/posts/live-lecture-sync.html"),
    ("en-lawdiff", "/blog/en/posts/law-semantic-diff.html"),
    ("en-chfail", "/blog/en/posts/channel-failure-attribution.html"),
    ("en-gate", "/blog/en/posts/deterministic-release-gate.html"),
    ("en-check", "/blog/en/posts/who-checks-the-green-check.html"),
    ("en-pii-eval", "/blog/en/posts/pii-eval-precision-recall.html"),
    ("en-toolkit", "/blog/en/posts/field-to-product-toolkit-catalog.html"),
    ("en-claims", "/blog/en/posts/claims-that-outlive-their-check.html"),
    ("en-audit", "/blog/en/posts/audit-found-my-checker.html"),
    ("en-scanner", "/blog/en/posts/my-scanner-flagged-22562.html"),
    ("en-calls", "/blog/en/posts/five-real-calls.html"),
    ("en-tools", "/blog/en/posts/seven-tools-field-guide.html"),
    ("en-domain", "/blog/en/posts/records-domain-architecture.html"),
    ("en-agentgates", "/blog/en/posts/agent-gates-88-tests.html"),
    ("en-astranomy", "/blog/en/posts/astranomy-harness-numbers.html"),
    ("en-moat", "/blog/en/posts/data-moat-to-eval.html"),
    ("en-detrule", "/blog/en/posts/agent-detection-rule-gate.html"),
    ("en-aidraft", "/blog/en/posts/ai-draft-publish-gate.html"),
    ("en-fiufallback", "/blog/en/posts/fiu-offline-portal-fallback.html"),
    ("en-zeroleakdlp", "/blog/en/posts/browser-dlp-zero-leak-guard.html"),
    ("en-fnledger", "/blog/en/posts/excluded-findings-relabeled.html"),
    ("en-extstore", "/blog/en/posts/three-store-extension-manifest.html"),
    ("en-speedup", "/blog/en/posts/nextsast-scan-speedup.html"),
    ("en-agentretro", "/blog/en/posts/agent-retro-failure-list.html"),
    ("en-rattle", "/blog/en/posts/rattle-formal-verification.html"),
    ("en-repostd", "/blog/en/posts/agentic-repo-standard.html"),
    ("en-threeway", "/blog/en/posts/nextsast-three-way-core.html"),
    ("en-dramaqc", "/blog/en/posts/short-drama-pilot-qc.html"),
    ("en-musicfast", "/blog/en/posts/musicfast-signed-url-1117.html"),
    ("en-mapsynth", "/blog/en/posts/mapsynth-92kb-pbr.html"),
    ("en-bookfast", "/blog/en/posts/bookfast-28-editions-4-5mb.html"),
    ("en-mfover", "/blog/en/posts/musicfast-charts-44px-overflow.html"),
    ("en-3waycore", "/blog/en/posts/shipfast-core-three-languages.html"),
    ("en-dramafinale", "/blog/en/posts/dramafast-finale-paywall-gate.html"),
    ("en-bookkcover", "/blog/en/posts/bookk-cover-page-raster-300dpi.html"),
    ("en-supabasequota", "/blog/en/posts/supabase-5gb-quota-audit.html"),
    ("en-gateselftest", "/blog/en/posts/gate-selftest-21-repos-57-of-58.html"),
    ("en-nextsast306", "/blog/en/posts/nextsast-306-to-zero-10-repos.html"),
    ("en-bookklisting", "/blog/en/posts/bookk-approval-final-listing.html"),
    ("en-healthboundary", "/blog/en/posts/health-issues-auto-close-boundary.html"),
    ("en-supabaverage", "/blog/en/posts/supabase-period-average-trap.html"),
    ("en-gate6162", "/blog/en/posts/gate-61-of-62-dependabot-gitleaks.html"),
    ("en-tracker", "/blog/en/mvp-tracker.html"),
]


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    httpd.allow_reuse_address = True
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, httpd.server_address[1]


def main() -> int:
    httpd, port = serve()
    base = f"http://127.0.0.1:{port}"
    problems = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width, height, tag in ((1440, 900, "desk"), (390, 844, "mob")):
            ctx = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=1)
            page = ctx.new_page()
            logs = []
            page.on("console", lambda m: logs.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: logs.append(str(e)))
            for name, path in PAGES:
                logs.clear()
                page.goto(base + path, wait_until="load")
                page.wait_for_timeout(400)
                info = page.evaluate(
                    """() => ({
                        sw: document.documentElement.scrollWidth,
                        cw: document.documentElement.clientWidth,
                        h1: document.querySelectorAll('h1').length,
                        title: (document.querySelector('h1')||{}).innerText || '',
                        links: document.querySelectorAll('a[href]').length
                    })"""
                )
                over = info["sw"] - info["cw"]
                if over > 1:
                    problems.append(f"[{tag}] 가로 넘침 {over}px — {path}")
                if info["h1"] != 1:
                    problems.append(f"[{tag}] h1 {info['h1']}개 — {path}")
                if logs:
                    problems.append(f"[{tag}] 콘솔 오류 {logs[:2]} — {path}")
                shot = OUT / f"{name}-{tag}.png"
                page.screenshot(path=str(shot), full_page=(tag == "mob"))
                print(f"{tag:4} {path:52} sw={info['sw']} cw={info['cw']} +{over} h1={info['h1']}")
            ctx.close()
        browser.close()
    httpd.shutdown()
    print("\n".join(problems) if problems else "OK — 넘침 0 · 콘솔 오류 0 · h1 1개")
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
