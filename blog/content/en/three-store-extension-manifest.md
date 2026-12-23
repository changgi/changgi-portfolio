---
title: "Chrome Stopped at Its 2/2 Limit. What Changes in the Manifest to Ship to Edge and Firefox?"
slug: three-store-extension-manifest
lang: en
date: 2026-12-23
category: architecture
summary: "After Chrome's 2/2 publishing limit blocked a third listing, the remaining two extensions went to Microsoft Edge and Firefox AMO. One source, 4 to 7 Firefox manifest keys changed, two sidePanel calls moved to sidebarAction, and 975 automated checks passed with 0 failures. The five-day console trail became a 74-page book."
dek: "Shipping one extension to three stores is not the same code uploaded three times. Here is what had to change in the manifest, and how 416 checks pinned that promise down."
tags: ["Chrome Extension", "Manifest V3", "Edge Add-ons", "Firefox AMO", "Field-to-Product"]
og: /blog/og/ext-three-stores-en.png
pair: /blog/posts/three-store-extension-manifest.html
brief:
  question: "When Chrome's 2/2 limit blocks you, what changes in the manifest to ship the same extension to Edge and Firefox?"
  answer: "Change 4 to 7 manifest keys for the Firefox copy and move 2 sidePanel calls to sidebarAction. All 4 extensions sit on three stores; 416 manifest checks and 250 E2E checks passed with 0 failures."
  audience:
    - "Developers shipping one extension to Chrome, Edge, and Firefox"
    - "Engineers minimizing Manifest V3 permissions and CSP for review"
    - "Practitioners turning a review trail into docs or a book"
  layers:
    - "L1 — 2/2 limit, three stores"
    - "L2 — 9 Firefox differences"
    - "L3 — 416 checks, 74-page book"
hook: "Five days after paying $5 for a Chrome developer account, four extensions were live or in review across three stores. The third listing never reached Chrome. Chrome said 2/2."
linkedin_problem: "Chrome caps new publishers at two published items, and an increase request can be denied. The same Manifest V3 source can still ship to Edge and Firefox, if you know which manifest keys and API calls change."
linkedin_points:
  - "Firefox copy: 4 manifest keys change for a content-script extension, 7 for a side-panel one, plus 2 JS files calling browser.sidebarAction.open() instead of chrome.sidePanel.open(). addons-linter: 0 errors, 9 and 11 warnings."
  - "Today's manifest audit across 4 extensions: 95 + 130 + 67 + 124 = 416 checks, 0 failures. Permissions stay at ['storage'] or ['contextMenus','sidePanel','storage']; CSP script-src 'self'; network calls only in license.js for Polar.sh."
  - "Unit 309 + E2E 250 = 975 automated checks. The five-day console trail (51 screenshots, 11 masked) became a 74-page A5 book and a 71-page 6x9 English edition; epubcheck 0 errors, 0 warnings."
linkedin_lesson: "Cross-browser shipping is a small diff and a large audit trail. Keep one source, change only the manifest keys each store dictates, and check the permission promise in CI on every package."
hashtags: ["#ChromeExtension", "#ManifestV3", "#EdgeAddons", "#FirefoxAMO", "#FieldToProduct"]
---

On December 15 I paid $5 to register a Chrome developer account. A week later, on the morning of December 22, four extensions were on three stores: two published on Chrome, and two waiting for review on Edge and Firefox.

On the evening of December 20 I tried to submit a third extension to Chrome. The dashboard showed a 2/2 limit. I asked for an increase and got a denial for failing the account age and activity requirements. The remaining two extensions had to leave Chrome.

What changes in the manifest when the same source goes to Edge and Firefox? Here are the keys I actually changed, and the 416 checks that confirmed the permission promise still held.

## When Chrome's 2/2 limit blocked us, the other two went to Edge and Firefox

The five-day sequence fits in one table. Pressing the buttons took a day; the rest was waiting for reviews.

| Time (KST) | What happened | Result |
|---|---|---|
| Dec 15 | Chrome developer registration (US$5); Zero-Leak v1.0.0 submitted | Published |
| Dec 19 07:22 | Korea Archive 43 v1.1.0 rejected for keyword spam; resubmitted 17:10 | Published Dec 20 11:13 |
| Dec 20 16:39 | Microsoft Edge Partner Center registration | Authorized |
| Dec 20 16:58 / 17:14 | Edge: NextSAST PR Guard and Public Style & Humanizer submitted | Both In review |
| Dec 20 17:15 | Chrome limit 2/2 confirmed; increase requested | Denied (age and activity requirements) |
| Dec 22 09:27 / 09:39 | Firefox CAPTCHA cleared; Mozilla account created; TOTP 2FA | 8 backup codes |
| Dec 22 09:42 / 09:44 | Firefox AMO: NextSAST PR Guard and Public Style & Humanizer submitted | Both awaiting review |

The store split landed like this. Chrome shows Zero-Leak AI Guard v1.1.0 and Korea Archive 43 v1.1.0 as published. The other two extensions are in review on Edge and Firefox AMO. The same two packages passed both stores' intake on the same day.

Chrome's limit applies per publisher account to the number of published items. The denial message cited unmet account age and activity requirements, and the next request is set for January 5, 2027. With that door closed, the alternative was two other browser stores.

Chrome also rejected one submission. On December 19 at 07:22, Korea Archive 43 v1.1.0 was refused for `keyword spam`. The description listed search terms. I rewrote it as a category summary and resubmitted at 17:10, and it was published the next day at 11:13. Left as it was, it would still be pending.

Three review results are still pending: Edge on December 30, Firefox AMO on December 23, and the Chrome limit increase on January 5, 2027. None of those results is confirmed yet.

## From one source, the Firefox copy changes 4 keys, or 7 with a side panel

All three browsers accept Manifest V3. Keep one source tree and change a few keys in the Firefox copy to build a second zip. Chrome and Edge take the same zip.

This is the actual comparison between the Chrome manifest and the Firefox manifest for the two extensions.

| Key | Chrome / Edge | Firefox copy |
|---|---|---|
| `background` | `service_worker: src/background.js` | `scripts: [src/background.js]` |
| `browser_specific_settings` | absent | `gecko.id`, `strict_min_version 140.0`, `data_collection_permissions {required: [none]}` |
| `minimum_chrome_version` | `116` | removed |
| `offline_enabled` | `true` | removed |
| `side_panel` → `sidebar_action` | panel path | sidebar path (Humanizer only) |
| `permissions` | includes `sidePanel` | drops `sidePanel` (Humanizer only) |

For NextSAST PR Guard, only the first four rows changed. Its source files match the Chrome copy byte for byte; the single difference is `manifest.json`. Public Style & Humanizer uses a side panel, so three more manifest keys changed (7 in total), and two files, `background.js` and `popup.js`, moved their `chrome.sidePanel.open(...)` call to `browser.sidebarAction.open()`. No other source file differs.

`data_collection_permissions` has been mandatory for new AMO submissions since November 3, 2025. An extension that collects nothing declares `{"required": ["none"]}`. Without that key the upload stops at the validation step.

Both Firefox zips were checked with `addons-linter` first. They returned 0 errors with 9 and 11 warnings. Most warnings are `UNSAFE_VAR_ASSIGNMENT` flagging `innerHTML` assignment, and one per package notes that the Android key is not declared yet. Warnings do not block submission, so both went forward.

<figure>
<img src="/blog/assets/2026-12-23/ext-crossbrowser-en-1223.png" alt="Terminal output: manifest differences between the Chrome and Firefox copies, plus addons-linter results. background service_worker becomes scripts, browser_specific_settings.gecko.id and strict_min_version 140.0 and data_collection_permissions required none are added, minimum_chrome_version and offline_enabled are removed. Humanizer also switches side_panel to sidebar_action, drops the sidePanel permission, and changes 2 JS files. addons-linter: NextSAST errors 0 warnings 9, Humanizer errors 0 warnings 11." width="820" height="429" loading="lazy" decoding="async">
<figcaption>Figure 1. The actual manifest diff and the addons-linter summary for the Firefox submissions. NextSAST changes manifest.json only; Humanizer also changes two JS files.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 380" role="img" aria-label="Diagram: one source tree reaching three stores. Chrome takes Manifest V3 as is; Edge takes the same zip; Firefox uses 4 to 7 changed manifest keys and two side-panel call changes. Chrome has 2 of 2 published, Edge has 2 in review, Firefox AMO has 2 awaiting review.">
  <rect x="0" y="0" width="900" height="380" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">One source, three stores — only the manifest and the side-panel call change</text>

  <rect x="26" y="70" width="250" height="240" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="44" y="98" font-size="13" font-weight="700" fill="#0f172a">One extension source</text>
  <text x="44" y="126" font-size="11.5" fill="#475569">manifest.json · _locales</text>
  <text x="44" y="148" font-size="11.5" fill="#475569">src/ · popup/ · icons/</text>
  <text x="44" y="170" font-size="11.5" fill="#475569">privacy.html</text>
  <rect x="44" y="192" width="214" height="94" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="58" y="218" font-size="11" font-weight="700" fill="#334155">Three check layers</text>
  <text x="58" y="240" font-size="11" fill="#475569">manifest audit 416</text>
  <text x="58" y="260" font-size="11" fill="#475569">unit 309 · E2E 250</text>
  <text x="58" y="280" font-size="10.5" fill="#64748b">975 checks, 0 failures</text>

  <rect x="330" y="58" width="270" height="92" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="346" y="82" font-size="12.5" font-weight="700" fill="#1e40af">Chrome Web Store · 2/2</text>
  <text x="346" y="104" font-size="11" fill="#334155">MV3 as is · 2 published</text>
  <text x="346" y="124" font-size="11" fill="#334155">Zero-Leak 1.1.0 · KA43 1.1.0</text>
  <text x="346" y="142" font-size="10.5" fill="#64748b">increase denied · reapply 2027-01-05</text>

  <rect x="330" y="164" width="270" height="92" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="346" y="188" font-size="12.5" font-weight="700" fill="#065f46">Microsoft Edge Add-ons</text>
  <text x="346" y="210" font-size="11" fill="#334155">Same Chrome zip · 2 In review</text>
  <text x="346" y="230" font-size="11" fill="#334155">NextSAST PR Guard · Humanizer</text>
  <text x="346" y="248" font-size="10.5" fill="#64748b">short_name 17-char warning · URL scheme fix</text>

  <rect x="330" y="270" width="270" height="92" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="346" y="294" font-size="12.5" font-weight="700" fill="#9a3412">Firefox Add-ons (AMO)</text>
  <text x="346" y="316" font-size="11" fill="#334155">4 to 7 keys changed · 2 awaiting review</text>
  <text x="346" y="336" font-size="11" fill="#334155">addons-linter errors 0 (warnings 9, 11)</text>
  <text x="346" y="354" font-size="10.5" fill="#64748b">sidePanel removed · sidebar_action added</text>

  <text x="290" y="110" font-size="16" fill="#94a3b8">→</text>
  <text x="290" y="216" font-size="16" fill="#94a3b8">→</text>
  <text x="290" y="322" font-size="16" fill="#94a3b8">→</text>
</svg>
<figcaption>Figure 2. One source to three stores. Chrome and Edge share the same zip; Firefox swaps the manifest keys and the side-panel call.</figcaption>
</figure>

## Edge takes the Chrome zip as is; the blockers are a short name and a URL scheme

The packages uploaded to Edge Partner Center were identical to the Chrome zips. Both passed package validation as Verified 1.0.0, with no file changed. Two things still tripped on the registration form.

First, the `short_name` "NextSAST PR Guard" is 17 characters against Edge's 12-character limit. It did not block submission; a warning appeared and the package was accepted. If review objects, trimming `short_name` and re-uploading is enough.

Second, the description contained `https://github.com/*`, which Edge's URL check rejected as broken or invalid. Removing only the scheme to `github.com/*` in both language descriptions cleared it. The same sentence passed Chrome and failed Edge.

Partner Center asks for seven steps: Packages, Availability, Properties, Privacy, Store listings, Certification test notes, and Publish. The slow one was the certification notes. The "does the tester need credentials or accounts" choice must be answered Yes before the notes field becomes editable. One checkbox on the form decides whether the field accepts input at all.

## The 416 manifest checks guard the permission and network boundary

An extension's promise lives in its manifest, not in its code. Which permissions it requests, which domains it can touch, and whether it loads remote code all sit in that one file. That is why each extension ships a `tools/verify_manifest.py` and reruns it before every upload.

Run today on all four extensions, the output fits in four lines: Zero-Leak AI Guard 95 checks, Korea Archive 43 130, NextSAST GitHub PR Guard 67, and Public Style & Humanizer 124. Each finished with 0 failures, for 416 in total.

<figure>
<img src="/blog/assets/2026-12-23/ext-audit-en-1223.png" alt="Terminal output: the December 23 run of verify_manifest.py across four extensions. Zero-Leak AI Guard v1.1.0 95 pass 0 fail permissions storage host 5 hosts, Korea Archive 43 v1.1.0 130 pass 0 fail permissions contextMenus sidePanel storage host api.polar.sh, NextSAST GitHub PR Guard v1.0.0 67 pass 0 fail permissions storage host github.com, Public Style Humanizer v1.0.0 124 pass 0 fail permissions contextMenus sidePanel storage host none. TOTAL 416 checks, 0 failures." width="820" height="240" loading="lazy" decoding="async">
<figcaption>Figure 3. The manifest audit rerun across the four extensions. Each line gives the permission list, the host scope, and the pass count.</figcaption>
</figure>

The audit covers nine groups: Manifest V3 and required keys, version format, the minimal `permissions` list, exact `host_permissions`, content-script matches staying inside the host permissions, signs of remote code (`eval`, `new Function`, CDN imports, external scripts), CSP `script-src 'self'`, real pixel sizes of four icons, `_locales` message keys, and network calls inside the package.

```text
# Permission line for each extension (from today's verify_manifest.py output)
Zero-Leak AI Guard v1.1.0      permissions=[storage] · host=5 hosts
Korea Archive 43 v1.1.0        permissions=[contextMenus, sidePanel, storage] · host=api.polar.sh
NextSAST GitHub PR Guard v1.0  permissions=[storage] · host=github.com
Public Style & Humanizer v1.0  permissions=[contextMenus, sidePanel, storage] · host=none
```

Outbound network calls in Zero-Leak AI Guard and Korea Archive 43 are confined to one file, `src/license.js`, and allowed only for three prefixes: the Polar.sh license API and two checkout hosts. Public Style & Humanizer has no host permissions at all. "Fewer host permissions shorten review" is a nice claim, and it holds only while a checker keeps confirming "0 host permissions" on every package.

The audit ran before each store submission and returns the same 416 checks today.

## 309 unit tests and 250 E2E checks make 975 checks with 0 failures

A manifest audit alone does not show that an extension works. Each extension also has unit tests and an E2E run that loads the real extension in Chromium.

| Extension | Manifest audit | Unit | E2E | Total |
|---|---:|---:|---:|---:|
| Zero-Leak AI Guard 1.1.0 | 95 | 116 | 35 | 246 |
| Korea Archive 43 1.1.0 | 130 | 70 | 105 | 305 |
| NextSAST PR Guard 1.0.0 | 67 | 102 | 52 | 221 |
| Public Style & Humanizer 1.0.0 | 124 | 21 | 58 | 203 |
| **Total** | **416** | **309** | **250** | **975** |

Unit counts combine three Node suites and one QuickJS runner for the NextSAST extension. Today I re-ran the NextSAST unit suite directly and confirmed 102 of 102, and the 416 manifest checks are also today's output. The 250 E2E checks come from each extension's `tests/e2e/e2e-report.json` from December 19 and 20. E2E loads the extension into real Chromium and exercises service-worker startup, banner rendering, replacement, and restore.

The rule that no package is uploaded if any of the 975 checks fails is not stored in one file. Each extension runs its own suite, and the only shared convention is a narrow reading of what "0 failures" means.

The blind spots deserve a line too. The manifest audit reads static facts such as permissions and network scope. E2E loads real Chromium, but the ChatGPT and Claude pages behind a login are replaced with same-structure mock pages. For Zero-Leak, the logged-out Gemini page (`gemini.google.com`) accepted a national ID and showed the banner and pseudonym swap directly. I could not run the Firefox extensions in a real Firefox browser because this environment has no Firefox binary.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram: the 975 checks across four extensions. Zero-Leak 95 manifest, 116 unit, 35 E2E; Korea Archive 43 130, 70, 105; NextSAST GitHub PR Guard 67, 102, 52; Public Style Humanizer 124, 21, 58. Totals: manifest 416, unit 309, E2E 250, 975 checks, 0 failures.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Four extensions, 975 checks — manifest 416 · unit 309 · E2E 250</text>

  <text x="26" y="70" font-size="11" font-weight="700" fill="#64748b">Extension</text>
  <text x="330" y="70" font-size="11" font-weight="700" fill="#64748b">Manifest audit</text>
  <text x="500" y="70" font-size="11" font-weight="700" fill="#64748b">Unit</text>
  <text x="640" y="70" font-size="11" font-weight="700" fill="#64748b">E2E</text>
  <text x="740" y="70" font-size="11" font-weight="700" fill="#64748b">Total</text>

  <rect x="26" y="82" width="848" height="44" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="38" y="109" font-size="12" font-weight="700" fill="#0f172a">Zero-Leak AI Guard 1.1.0</text>
  <rect x="330" y="94" width="57" height="20" rx="4" fill="#93c5fd"/><text x="392" y="109" font-size="11" fill="#334155">95</text>
  <rect x="500" y="94" width="70" height="20" rx="4" fill="#6ee7b7"/><text x="575" y="109" font-size="11" fill="#334155">116</text>
  <rect x="640" y="94" width="21" height="20" rx="4" fill="#fdba74"/><text x="666" y="109" font-size="11" fill="#334155">35 · 246</text>

  <rect x="26" y="132" width="848" height="44" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="38" y="159" font-size="12" font-weight="700" fill="#0f172a">Korea Archive 43 1.1.0</text>
  <rect x="330" y="144" width="78" height="20" rx="4" fill="#93c5fd"/><text x="413" y="159" font-size="11" fill="#334155">130</text>
  <rect x="500" y="144" width="42" height="20" rx="4" fill="#6ee7b7"/><text x="547" y="159" font-size="11" fill="#334155">70</text>
  <rect x="640" y="144" width="63" height="20" rx="4" fill="#fdba74"/><text x="708" y="159" font-size="11" fill="#334155">105 · 305</text>

  <rect x="26" y="182" width="848" height="44" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="38" y="209" font-size="12" font-weight="700" fill="#0f172a">NextSAST GitHub PR Guard 1.0.0</text>
  <rect x="330" y="194" width="40" height="20" rx="4" fill="#93c5fd"/><text x="375" y="209" font-size="11" fill="#334155">67</text>
  <rect x="500" y="194" width="61" height="20" rx="4" fill="#6ee7b7"/><text x="566" y="209" font-size="11" fill="#334155">102</text>
  <rect x="640" y="194" width="31" height="20" rx="4" fill="#fdba74"/><text x="676" y="209" font-size="11" fill="#334155">52 · 221</text>

  <rect x="26" y="232" width="848" height="44" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="38" y="259" font-size="12" font-weight="700" fill="#0f172a">Public Style &amp; Humanizer 1.0.0</text>
  <rect x="330" y="244" width="74" height="20" rx="4" fill="#93c5fd"/><text x="409" y="259" font-size="11" fill="#334155">124</text>
  <rect x="500" y="244" width="13" height="20" rx="4" fill="#6ee7b7"/><text x="518" y="259" font-size="11" fill="#334155">21</text>
  <rect x="640" y="244" width="35" height="20" rx="4" fill="#fdba74"/><text x="680" y="259" font-size="11" fill="#334155">58 · 203</text>

  <rect x="26" y="292" width="848" height="48" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="38" y="321" font-size="12.5" font-weight="700" fill="#065f46">Total: manifest 416 · unit 309 · E2E 250 = 975 checks · 0 failures</text>
  <text x="570" y="321" font-size="11" fill="#065f46">Firefox addons-linter: 0 errors (9 · 11 warnings)</text>
</svg>
<figcaption>Figure 4. The 975 checks across four extensions. All 416 manifest checks were rerun today.</figcaption>
</figure>

## Five days of console screens became a 74-page book and a 59-page manual

The work was captured along the way: 51 console screenshots, 20 from Chrome, 12 from Edge, and 19 from Firefox. Eleven of them showed personal contact details and were masked with grey boxes for the published copy. For the English edition, 20 screens were recaptured in English UI.

Those 51 screens and the procedures became one book and one free manual.

| Deliverable | Format | Pages | Verification |
|---|---|---|---|
| Korean interior | A5 148×210 mm | 74 | TOC 55/55 · overlap 0 · overflow 0 |
| English interior | 6×9 in 152.4×228.6 mm | 71 | TOC 55/55 · Hangul 0 |
| Korean manual | A5 | 59 | TOC 52/52 |
| English manual | 6×9 in | 58 | TOC 53/53 · Hangul 0 |
| Korean and English EPUB | EPUB 3.0 · 20 XHTML docs | — | epubcheck 5.4.0: 0 errors, 0 warnings |

<figure>
<img src="/blog/assets/2026-12-23/ext-book-en-1223.png" alt="Terminal output: verification of the book and manual. book_ko 74p A5 148x210mm TOC 55/55 overlap 0 overflow 0, book_en 71p 6x9 152.4x228.6mm TOC 55/55 Hangul 0, manual_ko 59p TOC 52/52, manual_en 58p Hangul 0, epubcheck 5.4.0 0 errors 0 warnings, screenshots 51 masked 11, English UI recaptures 20." width="820" height="177" loading="lazy" decoding="async">
<figcaption>Figure 5. Book and manual verification: TOC page numbers 55/55, zero text-box overlap, zero Hangul in the English edition.</figcaption>
</figure>

The book is published in Korean and English editions; the English title is *Ship Your Extension to Chrome, Edge & Firefox*. Bukkke and Amazon KDP uploads have not started; the files and their verification are finished. One check remains undone: this environment has no Firefox binary, so the Firefox extensions were never loaded in a real Firefox browser. The book says so on its limitations page.

## Commands to check it yourself

```bash
# Manifest, permission and CSP audit across four extensions (the 416 checks rerun today)
for d in zero-leak korea-archive-43 nextsast-pr-guard public-style-humanizer; do
  (cd deliverables/chrome-extension-$d && python3 tools/verify_manifest.py | tail -1)
done

# The Firefox manifest difference
diff chrome-extension-nextsast-pr-guard/manifest.json \
     firefox-addons-20261220/nextsast-pr-guard-firefox/manifest.json

# Book and manual verification
python3 deliverables/extension-store-manual-book-20261222/scripts/verify.py
```

---

**References**

- Chrome Web Store — Zero-Leak AI Guard: https://chromewebstore.google.com/detail/kiabeiceafhgbcpaaajammnglaedepfb
- Chrome Web Store — Korea Archive 43: https://chromewebstore.google.com/detail/nddokpjpcjcahbnoolmkbefdkfploldk
- Book and manual verification record — `deliverables/extension-store-manual-book-20261222/reports/verify.json`
- Edge and Firefox submission notes — `deliverables/edge-firefox-store-submission-20261220/STATUS.md`
- Firefox copies — `deliverables/firefox-addons-20261220/`
- Korean edition of this article: https://changgi.archives.ai.kr/blog/posts/three-store-extension-manifest.html
