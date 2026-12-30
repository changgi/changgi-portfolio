---
title: "The Front Cover Was in the EPUB. Why Did the Review Say It Was Missing?"
slug: bookk-cover-page-raster-300dpi
lang: en
date: 2026-12-30
category: architecture
summary: "Bookk asked for a rights-page fix and its attached front cover on page 1. I sent an EPUB with both; 13 hours later the review said the front cover file was missing from page 1. Their front-cover PDF is a 1600×2560 JPEG with a BOOKK vector logo drawn over it in seven paths. Because I had compared only the embedded JPEG, the old logo-less cover stayed. I rendered the whole PDF page at 300 dpi as a 2481×3508 PNG, added a zero-margin style to the cover page, and resent a 2,749,529-byte EPUB that passed epubcheck 5.4.0 with 0/0/0/0 at 06:56:49 KST on December 30."
dek: "One PDF page can carry an image layer and a vector layer stacked on each other. Extract the image and the vectors vanish. The same EPUB passed epubcheck and was still rejected, because the check compared the wrong layer."
tags: ["EPUB", "PDF", "Bookk", "Publishing", "Auditability"]
og: /blog/og/bookk-cover-en.png
pair: /blog/posts/bookk-cover-page-raster-300dpi.html
brief:
  question: "The EPUB had the front cover on page 1. Why did the publisher reject it as a missing front cover?"
  answer: "Their cover PDF is a 1600×2560 JPEG with a BOOKK vector logo drawn over it in 7 paths. Comparing only the embedded JPEG kept the logo-less cover, so I rendered page 1 at 300 dpi as a 2481×3508 PNG and resent it."
  audience:
    - "Developers delivering EPUB or PDF files through a publisher's review"
    - "Tool builders working with image, vector and text layers in PDF"
    - "QA engineers asking what an automated check actually compares"
  layers:
    - "L1 — a JPEG under a vector logo"
    - "L2 — it compared the wrong layer"
    - "L3 — 300 dpi raster and resend"
hook: "The front cover was on page 1 of the EPUB, and the review replied that the front cover file was missing. Their cover PDF had a 1600×2560 JPEG with a BOOKK vector logo drawn on top in seven paths. I had compared only the JPEG."
linkedin_problem: "Bookk, a Korean indie publishing platform, sent a one-page cover PDF and asked for it on page 1 of the ebook. My Dec 29 EPUB had a cover there and passed epubcheck 0/0/0/0. The review came back saying the cover file was missing from page 1. The PDF is an embedded JPEG under seven vector paths that draw the BOOKK logo, and my comparison had looked at the JPEG only."
linkedin_points:
  - "The cover PDF holds two layers: a 1600×2560 JPEG (207,718 B) and 7 vector paths, 90 segments, at the bottom centre, with a 0-character text layer. extract_image returns the JPEG without the logo."
  - "The Dec 29 check compared only that JPEG with the old cover.png: mean difference 0.39/255 and 0.9% of pixels over 10, so it said same. The logo was never in the comparison."
  - "The fix renders the whole page at 300 dpi (2481×3508, 846,200 B), adds a zero-margin style to cover.xhtml, changes 2 of 56 ZIP entries, and passes epubcheck 5.4.0 0/0/0/0. Resent 2026-12-30 at 06:56:49 KST."
linkedin_lesson: "A check is only as good as the object it compares. Write the layer into the output: page render, not embedded image."
hashtags: ["#EPUB", "#PDF", "#Publishing", "#Auditability", "#Evals"]
---

At 10:48 on the morning of December 29 I sent Bookk an ebook manuscript. It was the EPUB requested the day before on the rights-page thread, with the ISBN filled in and the front cover at the very front. Thirteen hours later, at 17:21, the reply said the front cover file Bookk had sent was missing from page 1 of the manuscript.

The front cover was clearly there on page 1. The cause sat in the `front-cover.pdf` that Bookk had sent, not in the EPUB. That one PDF page has two layers stacked: an image and a vector drawing. I looked at only one of them and decided the cover was already the same.

This post follows three emails over three days and one lost layer in a PDF. It ends with why the same EPUB passed epubcheck and was still rejected.

## The reply that called the front cover missing

On December 28 at 17:56:55 KST, Bookk's manuscript review team sent a rights-page correction request. It asked for the attached front cover to go at the very front of the manuscript, and for the rights page to read publication date December 28, 2026; ISBN 979-11-12-42720-5; copyright Song Chang-gi 2026. The final manuscript was to be an EPUB attached to the reply.

At 10:48:36 on December 29 I sent that EPUB back on the same thread. It was 2,036,290 bytes, sha256 `d4a32600cca3…`, with 56 ZIP entries. `epubcheck 5.4.0` reported `0 fatals / 0 errors / 0 warnings / 0 infos`. The cover was already `OEBPS/images/cover.png` (1600×2560, 113,713 bytes), and `OEBPS/text/cover.xhtml` (558 bytes) was the first item in the spine.

Then at 17:21:04 came the rejection. The message said the front cover file Bookk had sent was confirmed missing from page 1 of the manuscript, that they were attaching the file with the logo work done, and asked me to insert it on page 1 of each book manuscript and send it again.

The attached `front-cover.pdf` was 218,268 bytes, sha256 `da3475c7ad59…`. It was byte-identical to the file attached on December 28. The cover I looked at in the morning and the cover Bookk described in the afternoon were the same file. What differed was the layer each side looked at.

## The cover PDF stacks a JPEG and seven vector paths

The next morning I opened the PDF and counted what was on the page. One page, 595.28×841.89 points, which is A4. One embedded image: 1600×2560, JPEG (DCTDecode), a 207,718-byte stream.

On top of it sits another layer of drawing commands: 7 vector paths made of 90 segments. Their bounding box runs from x 263.8 to 344.0 points and y 800.1 to 813.5 points, at the bottom centre of the page. Every path is filled with the same near-black colour, and the page has 0 characters of text. Those 7 paths form the BOOKK wordmark (five letters), a pencil mark and an underline. The logo is drawn as shapes rather than typed as text, so text extraction cannot see it either.

A PDF stores the order in which the page is painted. First the JPEG covers the A4 page, then the seven paths are painted over it. On screen this is one cover with a BOOKK logo. But `get_images()` or `extract_image()` returns only the embedded image, that is the first layer with the logo gone.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="Diagram: page 1 of front-cover.pdf is an A4 page 595.28 by 841.89 points with an embedded JPEG 1600 by 2560 (DCTDecode, 207,718 bytes) and, painted over it, seven BOOKK logo vector paths made of 90 segments at x 263.8 to 344.0 points and y 800.1 to 813.5 points, with a 0-character text layer. The December 29 check used extract_image to pull the JPEG and compared it with cover.png: mean difference 0.39/255 and 0.9% over 10, judged the same. The December 30 fix used get_pixmap(dpi=300) to render the whole page as a 2481 by 3508 PNG.">
  <rect x="0" y="0" width="900" height="430" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">front-cover.pdf page 1: seven vector paths painted over one JPEG</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">218,268 B · 1 page · 595.28×841.89 pt (A4) · 1 image · 7 vector paths · 0 text chars</text>

  <rect x="24" y="72" width="200" height="286" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <rect x="32" y="80" width="184" height="270" rx="2" fill="#cbd5e1"/>
  <text x="124" y="206" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">embedded JPEG</text>
  <text x="124" y="224" font-size="10.5" fill="#334155" text-anchor="middle">1600×2560 · DCTDecode</text>
  <text x="124" y="240" font-size="10.5" fill="#334155" text-anchor="middle">207,718 B</text>
  <rect x="100" y="320" width="48" height="16" rx="2" fill="#231f20"/>
  <text x="124" y="332" font-size="8.5" font-weight="700" fill="#f1f5f9" text-anchor="middle">BOOKK</text>
  <text x="24" y="378" font-size="10.5" fill="#475569">Rendering page 1 combines both layers</text>
  <text x="24" y="394" font-size="10" fill="#64748b">vectors x 263.8–344.0 pt · y 800.1–813.5 pt</text>

  <line x1="224" y1="240" x2="262" y2="240" stroke="#475569" stroke-width="1.4"/>
  <polygon points="262,234 272,240 262,246" fill="#475569"/>

  <rect x="276" y="72" width="600" height="58" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="290" y="94" font-size="12" font-weight="700" fill="#0f766e">3. Page render (get_pixmap dpi=300)</text>
  <text x="290" y="112" font-size="11" fill="#0f172a">Both layers, 2481×3508 RGB → PNG 846,200 B</text>
  <text x="700" y="104" font-size="10.5" fill="#64748b">Dec 30 object</text>

  <rect x="276" y="138" width="600" height="54" rx="9" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="290" y="160" font-size="12" font-weight="700" fill="#b45309">2. Vector logo: 7 paths · 90 segments</text>
  <text x="290" y="178" font-size="11" fill="#0f172a">5 letters + pencil + underline · fill #231F20 · 0 text chars · invisible to extraction</text>

  <rect x="276" y="200" width="600" height="54" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="290" y="222" font-size="12" font-weight="700" fill="#0f172a">1. Embedded JPEG, 1600×2560</text>
  <text x="290" y="240" font-size="11" fill="#0f172a">The layer extract_image returns · 207,718 B</text>
  <text x="700" y="232" font-size="10.5" fill="#64748b">Dec 29 object</text>

  <rect x="276" y="274" width="292" height="84" rx="9" fill="#fff7ed" stroke="#b45309"/>
  <text x="290" y="296" font-size="11.5" font-weight="700" fill="#b45309">Dec 29 check: embedded JPEG only</text>
  <text x="290" y="314" font-size="10.5" fill="#0f172a">vs cover.png: mean diff 0.39/255</text>
  <text x="290" y="330" font-size="10.5" fill="#0f172a">0.9% over 10 → “same”</text>
  <text x="290" y="347" font-size="10.5" fill="#b45309">→ old logo-less cover stayed on page 1</text>

  <rect x="584" y="274" width="292" height="84" rx="9" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="598" y="296" font-size="11.5" font-weight="700" fill="#0f766e">Dec 30 fix: render whole page</text>
  <text x="598" y="314" font-size="10.5" fill="#0f172a">get_pixmap(dpi=300) → 2481×3508</text>
  <text x="598" y="330" font-size="10.5" fill="#0f172a">cover.png 113,713 → 846,200 B</text>
  <text x="598" y="347" font-size="10.5" fill="#0f766e">→ 2 of 56 entries changed, rest identical</text>

  <text x="24" y="416" font-size="10" fill="#64748b">Source: deliverables/bookk-757966-20261229/README.md · re-measured 2026-12-30 08:43 KST (work/blog-1230/measure.py)</text>
</svg>
<figcaption>Figure 1. Page 1 of the PDF is painted in two layers. Extract the embedded image and the BOOKK logo disappears.</figcaption>
</figure>

## Extract the embedded JPEG and the logo disappears

On the morning of December 29 I checked whether the two covers matched by pulling the embedded JPEG out of `front-cover.pdf` and comparing pixels with the existing `cover.png`. The mean absolute difference was 0.39/255, and 0.9% of pixels differed by more than 10. I read that as JPEG compression noise, kept the cover, and changed only the ISBN.

The comparison itself was not wrong. The object it compared was wrong. I compared "the image inside the PDF"; Bookk required "the picture printed from page 1 of the PDF". The two objects differ by exactly seven paths.

In the vocabulary of Evals & FP/FN this check is a false negative. A difference that needed catching, the missing logo, slipped through as "same". Bookk's rejection wording is imprecise in the other direction. The cover was present; only the logo layer was absent. Why did one side say "it is there" and the other "it is missing" over the same file? Each judged the layer it compared.

If a check does not record what it compares, a pass and a rejection can split apart along the name of the object alone.

## I rendered page 1 at 300 dpi and removed the page margin

The fix was short. Instead of extracting the embedded image, I rendered the whole first page at 300 dpi. PyMuPDF's `get_pixmap(dpi=300, colorspace=csRGB, alpha=False)` produced a 2481×3508 RGB image. An A4 page of 595.28×841.89 points at 300 dpi measures 2480.3×3507.9 pixels, so 2481×3508 is the exact raster. Saved as PNG with optimize=True, it was 846,200 bytes. That is 7.4× the old `cover.png` of 113,713 bytes.

I also added one line to the cover page. The existing `cover.xhtml` inherited `body{margin:0 5%}` from the body CSS, which left white margins on both sides of the cover. I put `<style type="text/css">body{margin:0;padding:0;}</style>` at the end of `<head>` so the cover fills the page. `cover.xhtml` grew from 558 to 614 bytes, a gain of 56 bytes.

<!--code:work/bookk-757966-20261230/build_fixed.py · render the whole page at 300 dpi-->
```python
doc = pymupdf.open(PDF)
assert len(doc) == 1
page = doc[0]
assert len(page.get_drawings()) == 7        # 7 BOOKK vector paths
pix = page.get_pixmap(dpi=300, colorspace=pymupdf.csRGB, alpha=False)
img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
assert img.size == (2481, 3508)
img.save(COVER_PNG, optimize=True)           # 846,200 B
```

In the new EPUB, 2 of the 56 entries changed: `OEBPS/images/cover.png` and `OEBPS/text/cover.xhtml`. The other 54 are byte-identical to the December 29 reply. The file grew from 2,036,290 to 2,749,529 bytes (2.62 MiB), under the 20 MB cap for Bookk ebooks. The sha256 is `912293cf821b…30fbd`. `mimetype` is still the first entry and stored uncompressed, and `testzip()` still returns None.

<figure>
<img src="/blog/assets/2026-12-30/bookk-logo-crop-prev.png" alt="Render comparison: a crop of the bottom centre of the December 29 reply cover.png. Only a dark near-black background is visible; the BOOKK logo is absent." width="672" height="153" loading="lazy" decoding="async">
<figcaption>Figure 2. The bottom centre of the December 29 cover: the old cover with no BOOKK logo.</figcaption>
</figure>

<figure>
<img src="/blog/assets/2026-12-30/bookk-logo-crop-new.png" alt="Render comparison: the same crop from the December 30 cover.png. On the dark background the BOOKK wordmark and its pencil mark are visible." width="820" height="166" loading="lazy" decoding="async">
<figcaption>Figure 3. The same spot in the December 30 cover. Rendering the PDF page at 300 dpi brought the BOOKK logo into the image.</figcaption>
</figure>

## epubcheck 0/0/0/0 checks structure, not content

The new EPUB passed `epubcheck 5.4.0` with `0 fatals / 0 errors / 0 warnings / 0 infos`. The December 29 reply also passed with the same `0/0/0/0`, and it was rejected. epubcheck validates the container, OPF, spine, manifest, XHTML and internal links. Whether the publisher's logo shows on the cover page is not on its list. A passing structure check does not say the content meets the request.

One more thing showed up in the epubcheck output. A default run printed hundreds of `[Fatal Error] control.xml` lines. Java's `user.home` was `?`, so the tool read a corrupt cache file at `/workspace/?/.xmlresolver.org/cache/control.xml`. Adding `-Duser.home=/tmp/xr-home-757966` made the noise vanish and left four lines. The same EPUB, the same epubcheck, a different environment, and a different error-line count. Automated check output has to be read together with the environment that produced it.

<figure>
<svg viewBox="0 0 900 260" role="img" aria-label="Diagram: timeline of four emails. Dec 28 17:56:55 rights-page correction request from Bookk. 16 h 52 m later, Dec 29 10:48:36 reply 1 with the ISBN fix, 2,036,290 B, 56 entries, sha256 d4a32600cca3, epubcheck 0/0/0/0. 6 h 32 m later, Dec 29 17:21:04 rejection calling the front cover missing, attaching front-cover.pdf 218,268 B, sha256 da3475c7ad59, the same file as Dec 28. 13 h 35 m 45 s later, Dec 30 06:56:49 reply 2, 2,749,529 B, sha256 912293cf821b, epubcheck 0/0/0/0.">
  <rect x="0" y="0" width="900" height="260" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Four messages, and the cause found 13 h 36 m after the rejection</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">Gmail thread 1a2ba643266128fd · all times KST · the Dec 28 and Dec 29 attachments are both 218,268 B, sha256 da3475c7…, one file</text>

  <line x1="70" y1="140" x2="840" y2="140" stroke="#475569" stroke-width="2"/>

  <circle cx="110" cy="140" r="8" fill="#64748b"/>
  <text x="110" y="120" font-size="10.5" fill="#64748b" text-anchor="middle">Dec 28 17:56:55</text>
  <text x="110" y="168" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">Rights-page request</text>
  <text x="110" y="186" font-size="10.5" fill="#334155" text-anchor="middle">ISBN 979-11-12-42720-5</text>
  <text x="110" y="202" font-size="10.5" fill="#334155" text-anchor="middle">front-cover.pdf attached</text>

  <rect x="177" y="126" width="76" height="20" rx="10" fill="#e2e8f0"/>
  <text x="215" y="140" font-size="10.5" fill="#334155" text-anchor="middle">16h 52m</text>

  <circle cx="340" cy="140" r="8" fill="#0f766e"/>
  <text x="340" y="120" font-size="10.5" fill="#0f766e" text-anchor="middle">Dec 29 10:48:36</text>
  <text x="340" y="168" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">Reply 1: ISBN fix</text>
  <text x="340" y="186" font-size="10.5" fill="#334155" text-anchor="middle">2,036,290 B · 56 entries</text>
  <text x="340" y="202" font-size="10.5" fill="#334155" text-anchor="middle">epubcheck 0/0/0/0 · d4a32600…</text>

  <rect x="407" y="126" width="66" height="20" rx="10" fill="#e2e8f0"/>
  <text x="440" y="140" font-size="10.5" fill="#334155" text-anchor="middle">6h 32m</text>

  <circle cx="570" cy="140" r="8" fill="#b45309"/>
  <text x="570" y="120" font-size="10.5" fill="#b45309" text-anchor="middle">Dec 29 17:21:04</text>
  <text x="570" y="168" font-size="11.5" font-weight="700" fill="#b45309" text-anchor="middle">Rejected: cover missing</text>
  <text x="570" y="186" font-size="10.5" fill="#334155" text-anchor="middle">front-cover.pdf attached again</text>
  <text x="570" y="202" font-size="10.5" fill="#334155" text-anchor="middle">218,268 B · da3475c7… (same file)</text>

  <rect x="637" y="126" width="106" height="20" rx="10" fill="#e2e8f0"/>
  <text x="690" y="140" font-size="10.5" fill="#334155" text-anchor="middle">13h 35m 45s</text>

  <circle cx="800" cy="140" r="8" fill="#0f766e"/>
  <text x="800" y="120" font-size="10.5" fill="#0f766e" text-anchor="middle">Dec 30 06:56:49</text>
  <text x="800" y="168" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">Reply 2: cover inserted</text>
  <text x="800" y="186" font-size="10.5" fill="#334155" text-anchor="middle">2,749,529 B · 56 entries</text>
  <text x="800" y="202" font-size="10.5" fill="#334155" text-anchor="middle">epubcheck 0/0/0/0 · 912293cf…</text>

  <text x="24" y="244" font-size="10" fill="#64748b">Source: deliverables/bookk-757966-20261229/README.md · Gmail thread 1a2ba643266128fd (messages 1a2bbde03dad5596 · 1a2bf7c2ec036f78 · 1a2c0e38f5e7434b · 1a2c3ce57152aa43)</text>
</svg>
<figcaption>Figure 4. Four messages and the resend. The PDF attached to the rejection is byte-identical to the one attached on December 28.</figcaption>
</figure>

## Five lines for the next cover comparison

Here is the order I will use the next time a publisher sends a cover file.

1. Record the byte size and sha256 of the attachment. The December 28 and 29 files were both 218,268 bytes, `da3475c7…`.
2. Compare PDFs by rendering the page, not by extracting the embedded image. A 300 dpi render holding 2481×3508 doubles as a size check.
3. Count the vector and text layers. This PDF has 7 `get_drawings()` paths and 0 `get_text()` characters. When the logo is a shape, a text check passes it by.
4. Count changed entries in the EPUB. 2 of 56, the other 54 byte-identical.
5. Write into the check output what was compared and under what conditions. `epubcheck 0/0/0/0` alone did not prevent this rejection.

In Auditability terms, this round comes down to leaving four things together: hashes, sizes, entry counts and check output. Next time the same cover arrives, it starts with a page render.

## What I measured and what is still pending

| Item | Dec 29 reply | Dec 30 reply |
|---|---|---|
| File size | 2,036,290 B | 2,749,529 B (2.62 MiB) |
| sha256, first 12 | `d4a32600cca3` | `912293cf821b` |
| ZIP entries | 56 | 56, 2 changed |
| cover.png | 1600×2560 · 113,713 B | 2481×3508 · 846,200 B |
| cover.xhtml | 558 B | 614 B (+56 B) |
| epubcheck 5.4.0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| Rights-page ISBN | 979-11-12-42720-5 | unchanged |

<figure>
<img src="/blog/assets/2026-12-30/bookk-cover-en-1230.png" alt="Terminal capture: values re-measured on 2026-12-30 at 08:43 KST. front cover PDF 218,268 bytes, sha256 da3475c7ad59…. 1 page, 595.28×841.89 pt. 1 image, JPEG 1600×2560, 207,718 bytes. 7 vector paths, 90 segments, x 263.8–344.0 pt, y 800.1–813.5 pt. text layer 0 chars. Embedded JPEG vs Dec 29 cover.png mean diff 0.39/255, 0.9% over 10. EPUB Dec 29 2,036,290 bytes, entries 56, cover.png 1600×2560 113,713 bytes, cover.xhtml 558 bytes. EPUB Dec 30 2,749,529 bytes, entries 56, cover.png 2481×3508 846,200 bytes, cover.xhtml 614 bytes. Changed entries 2/56. sha256 912293cf821bc0abaabed81ea418d0072e89364b0fe0461a907b635478c30fbd. epubcheck 5.4.0: Validating using EPUB version 2.0.1 rules. No errors or warnings detected. Messages: 0 fatals / 0 errors / 0 warnings / 0 infos. EPUBCheck completed, exit 0." width="820" height="530" loading="lazy" decoding="async">
<figcaption>Figure 5. Values re-measured on 2026-12-30 at 08:43 KST. The December 29 reply also passed epubcheck 0/0/0/0 and was rejected.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

On December 30 at 08:43 KST I re-read the files with `work/blog-1230/measure.py`. `front-cover.pdf` 218,268 bytes (sha256 `da3475c7…9170`), 1 page at 595.28×841.89 points, embedded JPEG 1600×2560, 7 vector paths (90 segments), 0 text characters. The December 29 reply 2,036,290 bytes (56 entries, `cover.png` 1600×2560, 113,713 bytes); the December 30 reply 2,749,529 bytes (56 entries, `cover.png` 2481×3508, 846,200 bytes, 2 entries changed). A fresh `epubcheck 5.4.0` run gave `0 fatals / 0 errors / 0 warnings / 0 infos`, exit code 0. The send time was 06:56:49 KST on December 30 and the Gmail message ID is `1a2c3ce57152aa43` in that thread.

</aside>

The review result is still pending at the time of writing. I did confirm that re-downloading the sent attachment gives sha256 `912293cf…30fbd`, matching the local file. The corrected EPUB and previews are also in the Google Drive folder named deliverables/bookk-757966-20261230.

---

**References**

- Korean edition (same figures, Korean text): https://changgi.archives.ai.kr/blog/posts/bookk-cover-page-raster-300dpi.html
- Earlier post — 16 Titles, 28 Editions, 2,751 Pages. How Do 292.5 MB of Books Fit Under a 4.5 MB Response Cap? (BookFast): https://changgi.archives.ai.kr/blog/en/posts/bookfast-28-editions-4-5mb.html
- W3C EPUBCheck repository: https://github.com/w3c/epubcheck
- W3C EPUB 3.3 specification: https://www.w3.org/TR/epub-33/
- PyMuPDF Page documentation (get_pixmap, get_drawings, extract_image): https://pymupdf.readthedocs.io/en/latest/page.html
