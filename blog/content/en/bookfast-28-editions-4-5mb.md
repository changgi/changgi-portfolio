---
title: "16 Titles, 28 Editions, 2,751 Pages. How Do 292.5 MB of Books Fit Under a 4.5 MB Response Cap?"
slug: bookfast-28-editions-4-5mb
lang: en
date: 2026-12-28
category: architecture
summary: "BookFast, an ebook store, now carries 16 titles in 28 editions (2,751 pages). The original EPUB and PDF files weighed 292.5 MB; compressed, they total 47.1 MB and the largest file is 2.87 MB (EPUB) or 1.23 MB (PDF). Tables of contents (518 entries), a chapter-1 sample and 10-page previews are extracted automatically. Live pages return 200 with zero horizontal overflow at 390 px, and full downloads sit behind 401 and 402."
dek: "Fifty-six files at 45.0 MiB fit inside a 250 MB function bundle, but each one has to come down under the 4.5 MB response cap for the function to serve it directly. Here is the EPUB image recompression, the PDF 72 dpi rewrite, the TOC extraction and the entitlement gate."
tags: ["BookFast", "EPUB", "PyMuPDF", "Vercel", "Field-to-Product"]
og: /blog/og/bookfast-editions-en.png
pair: /blog/posts/bookfast-28-editions-4-5mb.html
brief:
  question: "How do you serve 28 book editions (292.5 MB) from a serverless function capped at 4.5 MB per response?"
  answer: "Recode EPUB images to JPEG (113.9 to 29.4 MB) and rewrite PDFs at 72 dpi (178.6 to 17.8 MB). The largest files land at 2.87 MB (EPUB) and 1.23 MB (PDF), under the cap."
  audience:
    - "Developers building a paid download API for ebooks or PDFs"
    - "Engineers fitting files under a 4.5 MB serverless response cap"
    - "Publishers extracting EPUB tables of contents and sample chapters"
  layers:
    - "L1 — 250 MB bundle vs 4.5 MB cap"
    - "L2 — EPUB and PDF compression"
    - "L3 — TOC, sample, live check"
hook: "28 book editions, 2,751 pages, 292.5 MB of EPUB and PDF. The store runs on a serverless function that may return at most 4.5 MB per response."
linkedin_problem: "Fifty-six files fit easily inside a 250 MB function bundle, yet a single download has to stay under the 4.5 MB response body cap. The originals ran up to 22.92 MB per edition."
linkedin_points:
  - "EPUB: recode images to JPEG q72 at 1100 px, patch the xhtml and opf references plus the media-type, repack at deflate 9. 113.9 MB becomes 29.4 MB; largest edition 2.87 MB."
  - "PDF: PyMuPDF rewrite_images at 72 dpi q65, a second pass at 56 dpi q50 above 4.3 MB, and an assert at 4,300,000 bytes. 178.6 MB becomes 17.8 MB; largest edition 1.23 MB."
  - "Same files, more output: 518 TOC entries from the EPUB 3 nav, 10-page public previews (28 files, 5.18 MB), a chapter-1 sample of 361 to 760 chars, 16 OG cards at 1200x630. Live pages show 0 overflow at 390 px; full downloads stay behind 401 and 402."
linkedin_lesson: "When the bundle limit is not the wall, shrink the response itself: compress each asset deterministically and put an assert just under the cap."
hashtags: ["#EPUB", "#PDF", "#Serverless", "#Vercel", "#Publishing"]
---

On the morning of December 28, BookFast (bookfast.archives.ai.kr) grew to 16 titles in 28 editions. That includes four new books in eight editions finished on the morning of December 27. The editions add up to 2,751 pages, and the original EPUB and PDF files weigh 292.5 MB.

Those files live inside the serverless function bundle. Yesterday MusicFast moved 4.9 GB of audio out of a 250 MB bundle and into Storage; here the choice went the other way, because 56 files at 45.0 MiB sit well under 250 MB and there was no reason to move them out. A different limit did apply: Vercel caps a non-streamed function response body at 4.5 MB. For the function to hand a book over directly, every edition had to drop below that number.

## The wall is the 4.5 MB response, not the 250 MB bundle

BookFast has one download route: `/api/download/[id]`. In `next.config.ts`, `outputFileTracingIncludes` bundles the 28 EPUB and 28 PDF files from `private-books/` with that route. The total is 47.1 MB, under a fifth of the 250 MB function size limit. Bundle size was never the problem.

The limit sat on the response. Vercel caps a non-streamed function response body at 4.5 MB. Among the 28 originals, EPUB added up to 113.9 MB and PDF to 178.6 MB; the largest EPUB was 13.81 MB and the largest PDF 22.92 MB. Nine EPUB and fourteen PDF files exceeded 4.5 MB. Yesterday MusicFast routed all 1,117 tracks through one 302 path instead of branching for the 46 files above 4.5 MiB; here the route shrinks the file itself.

| Asset | Files | Total | Min–max | Where |
|---|---:|---:|---:|---|
| Original EPUB (before) | 28 | 113.9 MB | 0.24–13.81 MB | book packages |
| Original PDF (before) | 28 | 178.6 MB | 0.28–22.92 MB | book packages |
| Compressed EPUB | 28 | 29.4 MB | 0.11–2.87 MB | `private-books/` (bundle) |
| Compressed PDF | 28 | 17.8 MB | 0.24–1.23 MB | `private-books/` (bundle) |
| Preview PDF (10 pages) | 28 | 5,178,387 B | 43,143–359,070 B | `public/previews/` (public) |
| Book OG cards | 16 | 50,030–92,823 B | 1200×630 | `public/og/books/` (public) |

The total dropped from 292.5 MB to 47.1 MB, 16.1% of the original. EPUB kept 25.8% and PDF kept 9.9%.

## EPUB: re-bake the images as JPEG and fix every reference

An EPUB is a zip, and most of its weight is the PNG images inside. The compressor pulls each image entry out, re-encodes it as JPEG at quality 72 with the long edge capped at 1100 px, and flattens any alpha channel onto white before converting to RGB. Once a file changes from `.png` to `.jpg`, every reference inside the container has to follow.

The script opens each `xhtml`, `html`, `htm`, `opf`, `ncx`, `css` and `svg` entry, replaces the renamed file names, and rewrites the OPF's `<item media-type="image/png">` to `image/jpeg`. Then it writes the zip again: `mimetype` as the first entry, stored uncompressed, the rest at deflate level 9. The EPUB specification requires that order, and epubcheck rejects a file whose first line breaks it.

<!--code:deliverables/bookfast/_work/prep_content.py · compress_epub-->
```python
# 1) images -> JPEG (long edge 1100px, quality 72)
if name.lower().endswith(IMAGE_EXT):
    im = Image.open(io.BytesIO(raw)); im.load()
    jpeg = _jpeg_bytes(im)
    if len(jpeg) < len(raw) or name.lower().endswith(".png"):
        new_name = re.sub(r"\.(png|jpe?g|webp|gif)$", ".jpg", name, flags=re.I)
        new_raw = jpeg
# 2) text references -> renamed files (+ OPF media-type)
for old, new in renames.items():
    txt = txt.replace(old, new)
if name.lower().endswith(".opf"):
    txt = re.sub(r"<item\b[^>]*>", fix_item, txt)   # media-type="image/jpeg"
# 3) mimetype stored first, everything else at deflate 9
```

With that process the 28 EPUB editions went from 113.9 MB to 29.4 MB, an average of 4.07 MB down to 1.05 MB per edition. The 20 editions compressed on December 26 passed epubcheck with 0 fatals, 0 errors, 0 warnings and 0 infos. The eight new editions from December 28 went through the same pipeline; a fresh epubcheck run on those eight is not in the record yet.

<figure>
<img src="/blog/assets/2026-12-28/bookfast-compress-en-1228.png" alt="Table capture: BookFast compression before and after. 12-pressed-leaves-ko EPUB 7.73 MB to 0.88 MB, PDF 22.92 MB to 0.59 MB. 15-ai-media-studio-602-ko EPUB 13.81 MB to 2.87 MB, PDF 13.75 MB to 1.17 MB. 06-vibe-coding-ko PDF 14.00 MB to 1.08 MB. 01-aim-mv-production-ko PDF 8.00 MB to 1.23 MB. 13-shipfast-4-platforms-ko EPUB 9.45 MB to 1.49 MB. 10-harness-7tools-en EPUB 0.28 MB to 0.11 MB, PDF 0.28 MB to 0.24 MB. 28-edition total: EPUB 113.9 MB to 29.4 MB, PDF 178.6 MB to 17.8 MB. Largest EPUB 2.87 MB, largest PDF 1.23 MB, 28/28 pass." width="820" height="472" loading="lazy" decoding="async">
<figcaption>Figure 1. Compression before and after per edition. The biggest drop is the 12-pressed-leaves-ko PDF, from 22.92 MB to 0.59 MB.</figcaption>
</figure>

## A 22.92 MB PDF becomes 0.59 MB

For PDFs the pipeline uses PyMuPDF's `rewrite_images`. Any embedded image above 90 dpi is resampled to 72 dpi and encoded as JPEG at quality 65. The save call passes `garbage=4, deflate=True, clean=True` to drop unused objects. After this pass the 28 PDF editions went from 178.6 MB to 17.8 MB, a tenth of the original.

If a result lands above 4,300,000 bytes, the script runs a second pass: threshold 60 dpi, target 56 dpi, quality 50. If it still exceeds the limit, an `assert` stops the build. The cap sits at 4.3 MB instead of 4.5 MB to leave room for headers.

<!--code:deliverables/bookfast/_work/prep_content.py · compress_pdf-->
```python
MAX_BYTES = 4_300_000  # Vercel serverless response body limit is 4.5 MB

doc.rewrite_images(dpi_threshold=90, dpi_target=72, quality=65, lossy=True, lossless=True)
doc.save(dst, garbage=4, deflate=True, clean=True)
if out > MAX_BYTES:  # second pass: 56 dpi, q50
    doc.rewrite_images(dpi_threshold=60, dpi_target=56, quality=50, lossy=True, lossless=True)
assert out <= MAX_BYTES, f"{dst.name} still {out} bytes (> {MAX_BYTES})"
```

The largest PDF after compression is 01-aim-mv-production-ko at 1.23 MB, and the largest EPUB is 15-ai-media-studio-602-ko at 2.87 MB. The 12-pressed-leaves-ko PDF, the heaviest original at 22.92 MB, came down to 0.59 MB. Books with more images shrank the most.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="Diagram: the BookFast compression pipeline. Original EPUB 113.9 MB and original PDF 178.6 MB split into two branches. EPUB re-encodes images as JPEG q72 at max 1100 px, patches references and media-type, repacks at deflate 9. PDF uses PyMuPDF rewrite_images at 72 dpi q65 and a second pass at 56 dpi q50 above 4.3 MB. The 56 files at 47.1 MB land in private-books inside the function bundle; /api/download/[id] answers 401 when signed out, 402 when locked, 200 as an attachment. Response body cap 4.5 MB, largest EPUB 2.87 MB, largest PDF 1.23 MB.">
  <rect x="0" y="0" width="900" height="430" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">292.5 MB down to 47.1 MB — every file under the 4.5 MB response cap</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">BookFast 2026-12-28 · prep_content.py · 16 titles, 28 editions, 2,751 pages · max EPUB 2.87 MB · max PDF 1.23 MB</text>

  <rect x="16" y="76" width="190" height="150" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="30" y="100" font-size="12.5" font-weight="700" fill="#0f172a">Originals, 28 editions</text>
  <text x="30" y="122" font-size="11" fill="#334155">EPUB 113.9 MB</text>
  <text x="30" y="142" font-size="11" fill="#334155">max 13.81 MB</text>
  <text x="30" y="166" font-size="11" fill="#334155">PDF 178.6 MB</text>
  <text x="30" y="186" font-size="11" fill="#334155">max 22.92 MB</text>
  <text x="30" y="210" font-size="10.5" fill="#64748b">total 292.5 MB</text>

  <line x1="206" y1="120" x2="250" y2="120" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr1228b)"/>
  <line x1="206" y1="180" x2="250" y2="290" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr1228b)"/>

  <rect x="252" y="76" width="330" height="100" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="266" y="98" font-size="12.5" font-weight="700" fill="#0f766e">EPUB · compress_epub</text>
  <text x="266" y="118" font-size="11" fill="#0f172a">images → JPEG q72 · long edge 1100 px · white flatten</text>
  <text x="266" y="137" font-size="11" fill="#0f172a">patch xhtml/opf/css refs · media-type → image/jpeg</text>
  <text x="266" y="156" font-size="11" fill="#0f172a">mimetype stored first · deflate 9</text>
  <text x="266" y="170" font-size="10.5" fill="#64748b">113.9 → 29.4 MB (25.8%)</text>

  <rect x="252" y="240" width="330" height="100" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="266" y="262" font-size="12.5" font-weight="700" fill="#0f766e">PDF · compress_pdf (PyMuPDF)</text>
  <text x="266" y="282" font-size="11" fill="#0f172a">rewrite_images 90→72 dpi · q65 · garbage=4 deflate clean</text>
  <text x="266" y="301" font-size="11" fill="#0f172a">above 4.3 MB → second pass 60→56 dpi · q50</text>
  <text x="266" y="320" font-size="11" fill="#0f172a">assert bytes ≤ 4,300,000</text>
  <text x="266" y="334" font-size="10.5" fill="#64748b">178.6 → 17.8 MB (9.9%)</text>

  <line x1="582" y1="126" x2="626" y2="126" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228b)"/>
  <line x1="582" y1="290" x2="626" y2="220" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228b)"/>

  <rect x="628" y="86" width="256" height="120" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="642" y="108" font-size="12.5" font-weight="700" fill="#0f172a">private-books · bundle</text>
  <text x="642" y="130" font-size="11" fill="#334155">56 files · 47.1 MB (45.0 MiB)</text>
  <text x="642" y="150" font-size="11" fill="#334155">EPUB 28 · PDF 28</text>
  <text x="642" y="170" font-size="11" fill="#334155">below the 250 MB bundle limit</text>
  <text x="642" y="192" font-size="10.5" fill="#64748b">outputFileTracingIncludes</text>

  <rect x="628" y="226" width="256" height="112" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="642" y="248" font-size="12.5" font-weight="700" fill="#b45309">/api/download/[id]</text>
  <text x="642" y="268" font-size="11" fill="#0f172a">401 signed out · 402 locked</text>
  <text x="642" y="286" font-size="11" fill="#0f172a">200 attachment · EPUB / PDF</text>
  <text x="642" y="304" font-size="11" fill="#0f172a">book_log_download row</text>
  <text x="642" y="324" font-size="10.5" fill="#64748b">response body cap 4.5 MB</text>

  <rect x="16" y="356" width="868" height="58" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="378" font-size="11.5" fill="#0f172a">Before 292.5 MB → after 47.1 MB (16.1%) · EPUB max 2.87 MB · PDF max 1.23 MB · previews 10 pages, 28 files, 5.18 MB</text>
  <text x="30" y="400" font-size="10.5" fill="#64748b">Source: deliverables/bookfast/app/src/data/catalog.json · _work/content_report.json (2026-12-28 07:57:57 KST) · Vercel Functions Limits</text>
  <defs>
    <marker id="arr1228b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>Figure 2. The compression pipeline. EPUB re-bakes the images inside; PDF re-writes the photos on each page. The output goes into the function bundle and passes a gate before it is served.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 380" role="img" aria-label="Diagram: four things extracted from each edition. From the nav.xhtml of 28 EPUB editions the script reads 518 table-of-contents entries (7 to 29 per edition, mean 18.5). From 28 PDF editions it detects TOC pages by shape (ten or more lines ending in a page number, past 120 chars), takes the excerpt from the first body page (about 520 chars) and the chapter-1 sample from the page starting with Chapter 1 (361 to 760 chars). The first 10 pages of the compressed PDF become 28 public preview files totalling 5.18 MB. All four land in catalog.json and render as the book page's TOC, first paragraph, chapter-1 sample and preview PDF.">
  <rect x="0" y="0" width="900" height="380" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Four things pulled from one edition — TOC from EPUB, samples and preview from PDF</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">BookFast prep_content.py · 2026-12-28 · catalog.json fields toc · excerpt · sample · preview</text>

  <rect x="16" y="72" width="270" height="58" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="30" y="94" font-size="12.5" font-weight="700" fill="#0f766e">28 EPUB · nav.xhtml</text>
  <text x="30" y="113" font-size="11" fill="#0f172a">epub:type=toc → first ol → li text</text>

  <line x1="151" y1="130" x2="151" y2="152" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228d)"/>

  <rect x="16" y="154" width="270" height="82" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="30" y="176" font-size="12.5" font-weight="700" fill="#0f172a">518 TOC entries</text>
  <text x="30" y="196" font-size="11" fill="#334155">7–29 per edition · mean 18.5 · none empty</text>
  <text x="30" y="220" font-size="11" fill="#0f766e">book page · table of contents</text>

  <rect x="315" y="72" width="270" height="58" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="329" y="94" font-size="12.5" font-weight="700" fill="#0f766e">28 PDF · page shape stats</text>
  <text x="329" y="113" font-size="11" fill="#0f172a">≥10 number-ending lines &amp; &gt;120 chars = TOC</text>

  <line x1="450" y1="130" x2="450" y2="152" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228d)"/>

  <rect x="315" y="154" width="270" height="74" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="329" y="176" font-size="12.5" font-weight="700" fill="#0f172a">first body page → excerpt 520</text>
  <text x="329" y="196" font-size="11" fill="#334155">ISBN and imprint pages skipped</text>
  <text x="329" y="218" font-size="11" fill="#0f766e">book page · first paragraph</text>

  <rect x="315" y="238" width="270" height="74" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="329" y="260" font-size="12.5" font-weight="700" fill="#0f172a">Chapter 1 page → sample 361–760</text>
  <text x="329" y="280" font-size="11" fill="#334155">page starting with Chapter 1 + next page</text>
  <text x="329" y="302" font-size="11" fill="#0f766e">book page · chapter-1 sample</text>

  <rect x="614" y="72" width="270" height="58" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="628" y="94" font-size="12.5" font-weight="700" fill="#0f766e">compressed PDF · first 10 pages</text>
  <text x="628" y="113" font-size="11" fill="#0f172a">previews are cut from the compressed copy</text>

  <line x1="749" y1="130" x2="749" y2="152" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228d)"/>

  <rect x="614" y="154" width="270" height="74" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="628" y="176" font-size="12.5" font-weight="700" fill="#0f172a">28 preview files 5.18 MB</text>
  <text x="628" y="196" font-size="11" fill="#334155">43,143–359,070 B · open without sign-in</text>
  <text x="628" y="218" font-size="11" fill="#0f766e">public/previews/ · free preview links</text>

  <rect x="614" y="238" width="270" height="74" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="628" y="260" font-size="12.5" font-weight="700" fill="#0f172a">catalog.json</text>
  <text x="628" y="280" font-size="11" fill="#334155">toc · excerpt · sample · preview</text>
  <text x="628" y="302" font-size="11" fill="#64748b">input for the book page render</text>

  <rect x="16" y="326" width="868" height="42" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="352" font-size="11.5" fill="#0f172a">Source: deliverables/bookfast/app/src/data/catalog.json · 28 editions recounted 2026-12-28 09:16 KST · 28 preview files, 5,178,387 B</text>
  <defs>
    <marker id="arr1228d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>Figure 3. Where the TOC and the samples come from. EPUB is read through its nav; PDF is searched by page shape and first-line pattern.</figcaption>
</figure>

## Previews of 10 pages are public; full files sit behind 401 and 402

A preview is the first 10 pages cut from the compressed PDF and stored in `public/previews/`, open without signing in. Across 28 files the total is 5,178,387 bytes, from 43,143 bytes for the smallest to 359,070 for the largest. The book page shows the Korean and English preview PDF links side by side.

Full files are only served by `/api/download/[id]?lang=ko&format=epub`. The route first reads the session cookie, then asks `isBookEntitled()` whether the account may open this book. No session gets a 401; a session without the book unlocked gets a 402; an entitled account gets 200 with `application/epub+zip` or `application/pdf` and the Korean filename in RFC 5987 form. Each download writes a `book_log_download` row.

Unlocking a book costs 50 coins. Five Polar products sit behind it: 100 coins at $4.99, 300 plus 30 bonus at $12.99, 700 plus 140 bonus at $24.99, a 30-day pass at $9.99 and a 365-day pass at $49.99. When a pass expires, books opened through the pass lock again; books unlocked with coins stay. That rule lives inside the wallet RPC, and on December 26 an 11-step DB rollback smoke matched every expected value.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

On December 28 at 09:16 KST the live `bookfast.archives.ai.kr` returned `/` 200 (103,234 B), `/books/13-shipfast-4-platforms` 200 (86,615 B), `/og.jpg` 200 (81,173 B, 1200×630), `/og/books/13-shipfast-4-platforms.jpg` 200 (78,495 B, 1200×630) and `/previews/13-shipfast-4-platforms-ko-sample.pdf` 200 (295,280 B). The `/api/health` response reported `bookfast` version 0.1.0 with `supabase`, `admin`, `polar` and `webhook` all true.
</aside>

## Table of contents from EPUB nav, chapter 1 from page shape

Two kinds of text appear on the book page. The table of contents comes from the EPUB; the sample prose comes from the PDF. The source packages differ in structure, so the extraction had to work on one set of rules.

For the TOC, the script reads the first `<ol>` inside the `<nav>` marked `epub:type="toc"` in the EPUB 3 `nav.xhtml`, and takes the text of each top-level `<li>`. Editions produced between 7 and 29 entries; the 28 editions sum to 518, a mean of 18.5. No edition came back empty.

The sample text needed more work. The opening paragraph (`excerpt`) is the first body page after the TOC, cut near 520 characters. A TOC page is recognised by its shape: ten or more lines that end in a one-to-three digit number, with more than 120 characters of text. Imprint pages are skipped by markers such as `ISBN`, a publication date or `All rights reserved`. The chapter-1 sample (`sample`) aims for 760 characters; the script finds the page whose text begins with `Chapter 1` or its Korean equivalent, joins the next page, and cuts at a sentence boundary. All 28 editions land between 361 and 760 characters, and two editions fall short of 500.

<!--code:deliverables/bookfast/_work/prep_content.py · _toc_last_index-->
```python
def _page_stats(page) -> tuple[str, int]:
    lines = [l.strip() for l in page.get_text().splitlines() if l.strip()]
    endnum = sum(1 for l in lines if re.search(r"\d{1,3}$", l))   # lines ending in a page number
    return " ".join(page.get_text().split()), endnum

# TOC page: ten or more lines end in a page number and the text runs past 120 chars
if ("Contents" in head or "Table of Contents" in head) or (endnum >= 10 and len(flat) > 120):
    toc_last = i
```

## 16 titles, 28 editions on one shelf, and 16 OG cards at 1200×630

The catalogue holds 16 titles in 28 editions, 16 in Korean and 12 in English. The subject mix is three performance benchmark books, three on AI and cloud, three on development practice, two literary essay collections, two on AI video production and one on AI tools. Page counts run from 61 to 179 and sum to 2,751. The four new titles are *Ship 4 Paid AI Platforms in One Day* (92 and 84 pages), *Five Criteria, Ten Agents* (85 and 86), *One Creator, 602 Tracks, 26 Reels* (110 and 102) and *Operating 262 Repositories and 247 Live Services Solo* (76 and 78).

Share cards come in two layers. The site image `/og.jpg` (1200×630, 81,173 B) carries the four newest covers, and 16 per-book cards live at `/og/books/<id>.jpg`. Those 16 files range from 50,030 to 92,823 B, all 1200×630. The book page's `generateMetadata` adds the per-book card, a canonical link and a large-image Twitter card.

| Check | Result |
|---|---|
| Live pages at 390×844 and 1280×900 | `/` `/books` `/books/13-…` `/pricing` all scrollWidth = clientWidth, 0 console errors |
| Required text on the book page | TOC heading present · chapter-1 sample heading present · 6 preview PDF links |
| Site counters | 16 titles · 28 editions · 2,751 pages rendered on the home page (UI text is Korean only) |
| Build record (12-28 08:10) | `vitest run` 43/43 · `tsc --noEmit` 0 · `eslint .` 0 · 33 static pages |
| Security scan (08:12:16, NextSAST v7.1) | CRITICAL 0 · HIGH 0 · MEDIUM 0 · LOW 0 · commit `11472d68` |
| Commit and deploy | GitHub `main` `11472d6` · Vercel `bookfast-605o4ir5t-…` READY |

<figure>
<img src="/blog/assets/2026-12-28/bookfast-live-en-1228.png" alt="Terminal capture: BookFast live checks. /api/health returns status ok, service bookfast, version 0.1.0 with supabase, admin, polar and webhook all true. / 200 103,234 B, /books/13-shipfast-4-platforms 200 86,615 B, /og.jpg 200 81,173 B at 1200x630, /og/books/13-shipfast-4-platforms.jpg 200 78,495 B at 1200x630, /previews/13-shipfast-4-platforms-ko-sample.pdf 200 295,280 B. catalog.json summary: books 16, editions 28 (ko 16, en 12), pages 2,751, toc 518 entries, 7 to 29 per edition, mean 18.5, sample 361 to 760 chars, previews 28 files 5,178,387 B, private-books 56 files 45.0 MiB, epub max 2.87 MB, pdf max 1.23 MB, og books 16 files. Playwright at 390x844 and 1280x900 shows scrollWidth equals clientWidth on four pages with 0 console errors." width="820" height="551" loading="lazy" decoding="async">
<figcaption>Figure 4. Values measured live at 09:16 KST on 2026-12-28 and recounted from catalog.json.</figcaption>
</figure>

A finished manuscript is a document; the moment it goes into a store it becomes a product. Listings and covers, a table of contents, a sample, preview PDFs, share cards, unlocking and a download log all have to attach before it is a sellable unit. This round filled the first five; the lock and the log were wired on December 26 and 27. Under the hiring keyword Field-to-Product, this is the step that carries a publishing pipeline all the way to a product's download gate.

## What was verified, and what was not

At 09:16 KST today I measured the live HTTP status and response sizes, `/api/health`, and, with Playwright Chromium, the horizontal width at 390 px and 1280 px plus console errors on four pages. From `catalog.json` I recounted 16 titles, 28 editions, 2,751 pages, 518 TOC entries, sample lengths, 28 preview files at 5,178,387 bytes and 16 per-book OG cards.

`vitest run` 43/43, `tsc` and `eslint` at 0, and the zero-finding NextSAST scan come from the 08:10 to 08:12 deploy record. This working copy has no `node_modules`, so I did not rerun them today. Real payments are still at zero, so coin grants after a live card purchase are untested; a signed webhook round trip and the 11-step DB rollback smoke cover the grant logic. GitHub-to-Vercel auto deploy is not connected, so deploys go out through the CLI.

---

**References**

- Korean edition (same figures, Korean text): https://changgi.archives.ai.kr/blog/posts/bookfast-28-editions-4-5mb.html
- BookFast live — https://bookfast.archives.ai.kr
- Vercel Functions Limits (250 MB bundle, 4.5 MB response body): https://vercel.com/docs/functions/limitations
- PyMuPDF Documentation — Document.rewrite_images: https://pymupdf.readthedocs.io/en/latest/document.html
- EPUB 3.3 — Navigation Document (nav): https://www.w3.org/TR/epub-33/#sec-nav
- Earlier post — Where Do You Put 1,117 Songs (4.9 GB) When the Serverless Function Caps at 250 MB?: https://changgi.archives.ai.kr/blog/en/posts/musicfast-signed-url-1117.html
