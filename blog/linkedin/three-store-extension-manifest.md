---
title: Chrome Stopped at Its 2/2 Limit. What Changes in the Manifest to Ship to Edge
  and Firefox?
slug: three-store-extension-manifest
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/three-store-extension-manifest.html
image: https://changgi.archives.ai.kr/blog/og/ext-three-stores-en.png
status: drafted
generated_at: '2026-12-23T09:03:12+09:00'
---

Chrome stopped at 2/2. So the same Manifest V3 extension went to Edge and Firefox. What actually changes in the manifest?

Five days after paying $5 for a Chrome developer account, four extensions were live or in review across three stores. Chrome's increase request was denied, so the remaining two packages went to Microsoft Edge and Firefox AMO.

👉 One source, 4 to 7 manifest keys: Firefox uses background.scripts instead of service_worker, a gecko ID, strict_min_version 140.0, data_collection_permissions {required: [none]}, and swaps side_panel for sidebar_action (the side-panel extension changes 7 keys and 2 JS files to the browser sidebarAction open call). addons-linter: 0 errors, 9 and 11 warnings.
👉 Today's manifest audit across 4 extensions: 95 + 130 + 67 + 124 = 416 checks, 0 failures. Permissions stay at ['storage'] or ['contextMenus','sidePanel','storage']; CSP script-src 'self'; network calls only in the license module for Polar.
👉 Unit 309 + E2E 250 = 975 automated checks, 0 failures. The five-day console trail (51 screenshots, 11 masked) became a 74-page A5 book and a 71-page 6x9 English edition; epubcheck 0 errors, 0 warnings.

Cross-browser shipping is a small diff and a large audit trail. Keep one source, change only the keys each store dictates, and check the permission promise on every package.

🔗 Full write-up: https://changgi.archives.ai.kr/blog/en/posts/three-store-extension-manifest.html
🔗 Chrome Web Store (Zero-Leak AI Guard): https://chromewebstore.google.com/detail/kiabeiceafhgbcpaaajammngelaedepfb
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/three-store-extension-manifest.html

#ChromeExtension #ManifestV3 #EdgeAddons #FirefoxAMO #FieldToProduct
