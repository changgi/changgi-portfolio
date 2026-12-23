---
title: "What Can a Browser Extension Catch Before Employees Paste Into an AI Chat?"
slug: browser-dlp-zero-leak-guard
lang: en
date: 2026-12-22
category: architecture
summary: "An architectural teardown of Zero-Leak AI Guard v1.1.0, a Manifest V3 Chrome extension that detects and masks sensitive data locally inside AI chat inputs with zero-byte prompt egress. Covers 13 built-in detectors, 4 Pro compliance presets, Polar.sh licensing ($4.99/mo or $29 lifetime), and a 95/95 automated manifest and network audit."
dek: "Most AI data leaks start with a busy employee pressing Ctrl+V, not a sophisticated breach. Here is how Zero-Leak AI Guard v1.1.0 stops sensitive fields directly above the input box with zero outbound prompt bytes."
tags: ["Browser DLP", "Zero-Leak", "Chrome Extension", "Polar.sh", "Privacy"]
og: /blog/og/zero-leak-dlp-en.png
pair: /blog/posts/browser-dlp-zero-leak-guard.html
brief:
  question: "Can a browser extension stop sensitive data from hitting AI chats without sending prompt text to a server?"
  answer: "Zero-Leak AI Guard v1.1.0 runs 13 checksum-backed detectors and 4 Pro presets strictly inside browser memory across 4 AI domains, passing all 95 automated manifest and network checks with 0 failures."
  audience:
    - "Security engineers balancing AI adoption with DLP boundaries"
    - "Extension developers building least-privilege Manifest V3 tools"
    - "Solo makers monetizing local-first privacy tools via Polar.sh"
  layers:
    - "L1 — 0-byte local detection"
    - "L2 — Least privilege & 95 checks"
    - "L3 — Polar.sh Pro & boundaries"
hook: "Banning generative AI at work pushes employees onto personal phones. Opening it without guardrails turns one hurried Ctrl+V into a data leak. Zero-Leak AI Guard v1.1.0 intercepts sensitive fields right above the chat box—with zero outbound prompt bytes."
linkedin_problem: "Server-side DLP proxies are too heavy for small teams, while browser extensions that call external APIs to scan prompts create a second leak path."
linkedin_points:
  - "Zero-byte local boundary: content.js (439 lines), detector.js (479 lines), and masker.js (166 lines) scan and replace 13 sensitive types (national IDs, Luhn cards, bank accounts, API keys, private IPs) entirely in browser memory."
  - "95/95 automated audit: running tools/verify_manifest.py today confirmed 95 passes and 0 failures—permissions limited strictly to ['storage'], CSP script-src 'self', zero XHR/WebSocket/eval, and a single fetch helper inside license.js."
  - "Reversible workflow + Polar.sh Pro: pseudonym tokens ([ID_1]) live only in chrome.storage.session (max 500 entries, wiped on browser close), while Pro adds 4 compliance presets, unlimited regex rules, and 0-raw-text audit logs."
linkedin_lesson: "A privacy extension earns trust through its manifest and network audit, not marketing copy. Keep prompt egress at zero bytes and prove it in CI on every package."
hashtags: ["#BrowserDLP", "#ZeroLeak", "#ManifestV3", "#PrivacyEngineering", "#PolarSh"]
---

Banning generative AI at work rarely stops people from using it; it just pushes them onto personal phones and home laptops. Opening AI chats without guardrails creates the opposite problem: a hurried employee pastes resident registration numbers, bank accounts, `.env` API keys, or confidential memos straight into the prompt box.

The architectural question is where to place the checkpoint. Enterprise proxy DLP tools carry heavy deployment overhead that small teams and individual practitioners never adopt. On the other hand, if a browser extension ships pasted text to its own cloud server to scan for secrets, it opens a second leak path while claiming to close the first.

**Zero-Leak AI Guard v1.1.0** takes a strict local-first boundary. Whenever text enters the input box on ChatGPT (`chatgpt.com`), Claude (`claude.ai`), Gemini (`gemini.google.com`), or Perplexity (`www.perplexity.ai`), detection and replacement run exclusively inside browser memory.

## Pseudonymize or partially mask right above the chat input

When a user pastes text into a monitored `textarea` or `contenteditable` field, `src/content.js` (439 lines) renders a Shadow DOM guard banner directly above the input box. The banner reports only category names and counts—never the raw sensitive strings.

From there, one click chooses between two modes:

- **Pseudonymize**: replaces `900101-1234568` with `[ID_1]`. When the AI replies using that token, the user pastes the response into the popup's Restore tab, which swaps tokens back to original values using `chrome.storage.session` (memory-only, capped at 500 entries, erased on browser close).
- **Partial mask**: immediately redacts digits into `900101-1******` when round-trip restoration is unnecessary.

<figure>
<img src="/blog/assets/zero-leak-polar-license-en.png" alt="Zero-Leak AI Guard Pro license key configuration in Polar.sh showing 3 activations and $4.99/mo or $29 lifetime plans">
<figcaption>Zero-Leak AI Guard Pro license key configuration on Polar.sh (ZLAG prefix, 3-device limit, $4.99/mo monthly and $29 lifetime).</figcaption>
</figure>

<figure>
<img src="/blog/assets/zero-leak-polar-account-en.png" alt="Polar.sh account approval, Stripe payout connection, and identity verification status">
<figcaption>Polar.sh organization review status (Account approved, Payout account connected, Identity verified) enabling live checkout.</figcaption>
</figure>

## Thirteen built-in detectors and four Pro presets resolve overlap cleanly

To keep false positives low, `src/detector.js` (479 lines) pairs regular expressions with checksums and context rules across 13 base categories:

1. **National & alien registration IDs**: date validation, gender code, and weighted checksums (including the `+2` adjustment for alien IDs).
2. **Passport & driver's license numbers**: regional prefix validation (`11–28`) and format checks.
3. **Bank accounts**: 10 Korean bank patterns with explicit ISO-date exclusion so `2026-12-22` never fires as an account.
4. **Payment cards**: Luhn checksum across 13–19 digits.
5. **Phone numbers & emails**: domestic/+82 formats and compact RFC email matching.
6. **Business & corporate registration numbers**: weighted checksums (`1,3,7,1,3,7,1,3,5` and alternating `1,2`).
7. **API keys & tokens**: `sk-`, `sk-ant-`, `ghp_`, `github_pat_`, `AIza`, `AKIA`, `xox*-`, `glpat-`, `hf_`, `npm_`, JWTs, PEM private keys, and `key=value` context.
8. **Internal network targets**: private IPv4 (`10/172.16-31/192.168/127`), `*.internal|corp|lan|local`, and UNC paths.
9. **Custom keywords**: up to 3 on Free, unlimited on Pro.

The Pro tier unlocks custom regex rules (`/pattern/gi`, evaluated up to 200 rules) and four compliance presets (`public`, `finance`, `medical`, `dev`). Overlapping matches are resolved deterministically by **priority → start offset → length** (`base 54–100 > user rule 63 > preset 62 > email 60`) so no span is replaced twice.

<figure>
<svg viewBox="0 0 900 350" role="img" aria-label="Diagram: Zero-Leak AI Guard v1.1.0 zero-byte egress boundary. Left box shows browser-local execution across content.js, detector.js, masker.js, and volatile chrome.storage.session. Right box shows the sole outbound endpoint api.polar.sh inside license.js for Pro key checks, verified by 95/95 automated manifest checks.">
  <rect x="0" y="0" width="900" height="350" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Zero-Leak AI Guard v1.1.0 — 0-Byte Prompt Boundary &amp; Polar.sh Separation</text>
  <rect x="26" y="58" width="560" height="264" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="44" y="86" font-size="13" font-weight="700" fill="#065f46">Browser-Local Sandbox (0 Bytes of Prompt Text Leave the Device)</text>
  <rect x="44" y="106" width="164" height="90" rx="8" fill="#ffffff" stroke="#a7f3d0"/>
  <text x="56" y="130" font-size="12" font-weight="700" fill="#0f172a">content.js (439 lines)</text>
  <text x="56" y="150" font-size="11" fill="#475569">4 AI domains watched</text>
  <text x="56" y="168" font-size="11" fill="#475569">Shadow DOM guard UI</text>
  <rect x="224" y="106" width="168" height="90" rx="8" fill="#ffffff" stroke="#a7f3d0"/>
  <text x="236" y="130" font-size="12" font-weight="700" fill="#0f172a">detector.js (479 lines)</text>
  <text x="236" y="150" font-size="11" fill="#475569">13 checksum detectors</text>
  <text x="236" y="168" font-size="11" fill="#475569">4 Pro presets + regex</text>
  <rect x="408" y="106" width="160" height="90" rx="8" fill="#ffffff" stroke="#a7f3d0"/>
  <text x="420" y="130" font-size="12" font-weight="700" fill="#0f172a">masker.js (166 lines)</text>
  <text x="420" y="150" font-size="11" fill="#475569">Pseudonym / partial mask</text>
  <text x="420" y="168" font-size="11" fill="#475569">Local token restoration</text>
  <rect x="44" y="214" width="524" height="90" rx="8" fill="#ffffff" stroke="#a7f3d0"/>
  <text x="58" y="238" font-size="12" font-weight="700" fill="#047857">chrome.storage (background.js, 235 lines)</text>
  <text x="58" y="260" font-size="11.5" fill="#334155">• storage.session: up to 500 pseudonym pairs (RAM-only, cleared on exit)</text>
  <text x="58" y="280" font-size="11.5" fill="#334155">• storage.local: daily counts (60d) &amp; Pro audit log (500 entries, 0 raw text)</text>

  <rect x="608" y="58" width="266" height="264" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="626" y="86" font-size="13" font-weight="700" fill="#1e40af">Sole Network Exit (Pro Keys Only)</text>
  <text x="626" y="114" font-size="12" fill="#334155">• src/license.js (597 lines)</text>
  <text x="626" y="136" font-size="12" fill="#334155">• Endpoint: api.polar.sh</text>
  <text x="626" y="158" font-size="12" fill="#334155">• credentials: omit / no-referrer</text>
  <text x="626" y="180" font-size="12" fill="#334155">• 7-day offline grace · 3 devices</text>
  <rect x="626" y="214" width="230" height="90" rx="8" fill="#ffffff" stroke="#bfdbfe"/>
  <text x="640" y="238" font-size="12" font-weight="700" fill="#1d4ed8">Manifest &amp; Source Audit</text>
  <text x="640" y="260" font-size="11.5" fill="#475569">verify_manifest.py: 95 pass / 0 fail</text>
  <text x="640" y="280" font-size="11.5" fill="#475569">0 XHR · 0 WebSocket · 0 eval</text>
</svg>
</figure>

## Least privilege and 95 automated checks back the zero-byte claim

For a security extension, `manifest.json` matters more than marketing copy. Zero-Leak AI Guard v1.1.0 requests only `["storage"]` under `permissions`. It never asks for `<all_urls>`, `tabs`, `webRequest`, `clipboardRead`, `activeTab`, `cookies`, `history`, or `downloads` at all.

Running `python3 tools/verify_manifest.py` today (December 22) returned **95 passed / 0 failed**. Beyond checking manifest keys, the script scans every JS, HTML, and CSS file under `src/` and `popup/` to verify zero occurrences of `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `eval`, or `new Function`, and confirms that `fetch` appears in exactly one internal helper inside `src/license.js`.

Inside `src/background.js` (235 lines), the service worker aggregates daily protection counts for 60 days, manages the volatile `chrome.storage.session` pseudonym map (capped at 500 entries), records Pro audit logs (timestamps, mode, category, count, and site—zero raw text), and re-validates active Pro keys every 24 hours with `credentials: "omit"` and `referrerPolicy: "no-referrer"`. Meanwhile, `src/masker.js` (166 lines) handles deterministic replacement and round-trip restoration without writing sensitive values to disk.

```json
{
  "manifest_version": 3,
  "permissions": ["storage"],
  "host_permissions": [
    "https://chatgpt.com/*",
    "https://claude.ai/*",
    "https://gemini.google.com/*",
    "https://www.perplexity.ai/*",
    "https://api.polar.sh/*"
  ],
  "content_security_policy": {
    "extension_pages": "script-src 'self'; object-src 'self'"
  }
}
```

## Polar.sh Pro monetization and explicit boundaries

Version 1.1.0 introduces a Pro tier ($4.99/month or $29 lifetime) powered by **Polar.sh**. On December 19, after completing DNS TXT domain verification (`_polar-challenge.changgi`) and payout identity approval, Polar switched to live checkout mode, and the v1.1.0 draft (`kiabeiceafhgbcpaaajammnglaedepfb`) was submitted to the Chrome Web Store alongside the already-published v1.0.0 release.

Three design limits are worth stating plainly. First, Pro features are gated on the client (both popup UI and `detector.js` engine), which is inherent to local-only browser extensions without a remote backend. Second, `license.js` (597 lines) re-validates keys every 24 hours while granting up to a 7-day offline grace period. Third, the 13 built-in detectors prioritize Korean statutory identifiers, so non-Korean national IDs rely on Pro custom regex rules.

Sending an internal memo telling staff "do not paste secrets into AI" rarely survives a deadline. Putting a zero-byte checkpoint directly above the input box—and proving that boundary with 95 automated checks—is a more reliable place to start.

---

**References**

- [Zero-Leak AI Guard on Chrome Web Store · kiabeiceafhgbcpaaajammnglaedepfb](https://chromewebstore.google.com/detail/kiabeiceafhgbcpaaajammnglaedepfb)
- [Zero-Leak AI Guard Privacy Policy (v1.1.0)](https://changgi.archives.ai.kr/zero-leak/privacy.html)
- [Chang-gi Song Portfolio — Security & Chrome Extensions](https://changgi.archives.ai.kr/)
