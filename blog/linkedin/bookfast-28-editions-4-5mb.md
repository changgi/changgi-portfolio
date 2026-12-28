---
title: 16 Titles, 28 Editions, 2,751 Pages. How Do 292.5 MB of Books Fit Under a 4.5
  MB Response Cap?
slug: bookfast-28-editions-4-5mb
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/bookfast-28-editions-4-5mb.html
image: https://changgi.archives.ai.kr/blog/og/bookfast-editions-en.png
status: drafted
generated_at: '2026-12-28T09:39:03+09:00'
---

28 book editions, 2,751 pages, 292.5 MB of EPUB and PDF. The store runs on a serverless function that may return at most 4.5 MB per response.

Fifty-six files fit easily inside a 250 MB function bundle, yet a single download has to stay under the 4.5 MB response body cap. The originals ran up to 22.92 MB per edition.

What we built:
• EPUB: recode images to JPEG q72 at 1100 px, patch the xhtml and opf references plus the media-type, repack at deflate 9. 113.9 MB becomes 29.4 MB; largest edition 2.87 MB.
• PDF: PyMuPDF rewrite_images at 72 dpi q65, a second pass at 56 dpi q50 above 4.3 MB, and an assert at 4,300,000 bytes. 178.6 MB becomes 17.8 MB; largest edition 1.23 MB.
• Same files, more output: 518 TOC entries from the EPUB 3 nav, 10-page public previews (28 files, 5.18 MB), a chapter-1 sample of 361 to 760 chars, 16 OG cards at 1200x630. Live pages show 0 overflow at 390 px; full downloads stay behind 401 and 402.

When the bundle limit is not the wall, shrink the response itself: compress each asset deterministically and put an assert just under the cap.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/bookfast-28-editions-4-5mb.html

#EPUB #PDF #Serverless #Vercel #Publishing
