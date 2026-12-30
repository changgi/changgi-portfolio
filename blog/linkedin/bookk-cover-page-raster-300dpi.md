---
title: The Front Cover Was in the EPUB. Why Did the Review Say It Was Missing?
slug: bookk-cover-page-raster-300dpi
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/bookk-cover-page-raster-300dpi.html
image: https://changgi.archives.ai.kr/blog/og/bookk-cover-en.png
status: drafted
generated_at: '2026-12-30T09:11:14+09:00'
---

The front cover was on page 1 of the EPUB, and the review replied that the front cover file was missing. Their cover PDF had a 1600×2560 JPEG with a BOOKK vector logo drawn on top in seven paths. I had compared only the JPEG.

Bookk, a Korean indie publishing platform, sent a one-page cover PDF and asked for it on page 1 of the ebook. My Dec 29 EPUB had a cover there and passed epubcheck 0/0/0/0. The review came back saying the cover file was missing from page 1. The PDF is an embedded JPEG under seven vector paths that draw the BOOKK logo, and my comparison had looked at the JPEG only.

What we built:
• The cover PDF holds two layers: a 1600×2560 JPEG (207,718 B) and 7 vector paths, 90 segments, at the bottom centre, with a 0-character text layer. extract_image returns the JPEG without the logo.
• The Dec 29 check compared only that JPEG with the old cover png: mean difference 0.39/255 and 0.9% of pixels over 10, so it said same. The logo was never in the comparison.
• The fix renders the whole page at 300 dpi (2481×3508, 846,200 B), adds a zero-margin style to cover xhtml, changes 2 of 56 ZIP entries, and passes epubcheck 5.4.0 0/0/0/0. Resent 2026-12-30 at 06:56:49 KST.

A check is only as good as the object it compares. Write the layer into the output: page render, not embedded image.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/bookk-cover-page-raster-300dpi.html

#EPUB #PDF #Publishing #Auditability #Evals
