---
title: "The Charts Page Fits at 1280 px. Why Does It Overflow by 44 px on a 390 px iPhone?"
slug: musicfast-charts-44px-overflow
lang: en
date: 2026-12-28
category: architecture
summary: "The MusicFast charts page overflows horizontally by 44 px at 390x844. Three selects in the filter form keep min-width: auto, so the longest option (39 characters) pushes the grid column to 401 px. An injected style brings scrollWidth from 434 back to 390. The same audit found five metadata 404s and a canonical link pointing every page at the home URL."
dek: "Compare scrollWidth with clientWidth, then measure every element that crosses the edge. Here is the cause, the values from the injected fix, and why the fix stayed out of production."
tags: ["MusicFast", "Responsive", "Tailwind CSS", "Playwright", "Evals"]
og: /blog/og/musicfast-overflow-en.png
pair: /blog/posts/musicfast-charts-44px-overflow.html
brief:
  question: "Why does the charts page fit at 1280 px yet overflow by 44 px on a 390 px iPhone?"
  answer: "Three selects in the filter form keep min-width: auto, so the longest option (39 chars) pushes the grid column to 401 px. Setting min-width: 0 and width: 100% returns scrollWidth from 434 to 390."
  audience:
    - "Front-end developers chasing horizontal overflow on mobile"
    - "Engineers building a filter form in Next.js and Tailwind"
    - "QA and SRE people auditing a live page without deploying"
  layers:
    - "L1 — measuring 44 px at 390 px"
    - "L2 — select min-width as the cause"
    - "L3 — injected fix, not deployed"
hook: "At 1280 px the MusicFast charts page overflows by 0 px. At 390 px it runs 44 px wide: scrollWidth 434 against clientWidth 390."
linkedin_problem: "A filter form in a single-column CSS grid kept min-width: auto on its selects. The widest option is 39 characters long, so the grid column grew to 401 px inside a 358 px card."
linkedin_points:
  - "Measured with Playwright Chromium at 390x844, iPhone UA: / and /pricing stay at 390, /charts reaches 434, console errors 0. At 1280 px all three sit at 1280."
  - "Three selects compute min-width auto and max-width none; widths are 401, 401, 401 and 114 px, dragging the input and sort row to 401 px (x=33 to 434). Of 29 elements past 390 px, 24 are chips inside an overflow-x-auto rail."
  - "Injected in the browser only: a min-width 0 rule on the form children plus width 100% on select and input brings scrollWidth to 390, 0 elements past it, selects to 324/324/324/270. Not deployed: main already carries an unreleased /license page."
linkedin_lesson: "A layout bug is a code change; a deploy is a publication decision. Keep them in separate commits so a three-line CSS fix cannot ship a page nobody approved."
hashtags: ["#CSSGrid", "#TailwindCSS", "#Playwright", "#ResponsiveDesign", "#NextJS"]
---

From 08:17 to 08:20 KST on December 28 we audited the live MusicFast site (musicfast.archives.ai.kr). The audit was read-only. We opened the home page, the pricing page and the charts page at 1280×900 desktop and 390×844 iPhone size, and one page ran past the right edge: the charts page (`/charts`), by 44 px. Home and pricing showed 0 px of horizontal overflow at 390 px.

We re-measured the same screens around 09:20 KST and got the same numbers. `/charts` reports `scrollWidth` 434 and `clientWidth` 390. `/charts?access=free` uses the same form and also lands at 434. This post covers why it overflows, what fixes it, and why that fix is not in production.

## "44 px at 390" is the difference between two numbers

Horizontal overflow is easy to see from two numbers inside the browser: `document.documentElement.scrollWidth` (the width the content actually takes) and `clientWidth` (the width of the visible window). When a 390 px window returns 434 and 390, 44 px of content sits outside the window.

The measurement used Playwright Chromium at 390×844 with `is_mobile` and `has_touch` enabled and an iPhone user agent. Console errors were 0 on all three pages.

| Page | 390×844 scrollWidth | 1280×900 scrollWidth | Console errors |
|---|---:|---:|---:|
| `/` | 390 | 1,280 | 0 |
| `/pricing` | 390 | 1,280 | 0 |
| `/charts` | **434** | 1,280 | 0 |
| `/charts?access=free` | **434** | 1,280 | 0 |

## What overflows is not the form but three selects inside it

Counting elements one by one, 29 elements crossed the 390 px edge. Most of them are series chips. That rail sits inside an `overflow-x-auto` container, so scrolling it sideways is expected behaviour and it does not push the page.

Five elements inside the form actually widened the page: the search `<input>`, three `<select>` controls and the sort row `<div>`.

The form card (`form.card`) is 358 px wide, from x=16 to x=374. Taking off its `p-4` padding leaves a content width of 326 px. Every child inside it, however, computed to 401 px, running from x=33 to x=434. That is 60 px past the card and 44 px past the 390 px window.

The cause is `min-width`. The form's class list is `card mt-5 grid gap-3 p-4 md:grid-cols-[minmax(0,1fr)_repeat(4,auto)] md:items-center`. On mobile it falls to a single-column grid, and a grid item's default `min-width: auto` makes the column's minimum width follow the item's intrinsic minimum width. A select's intrinsic width comes from its longest `<option>` text.

The computed values: `min-width` is `auto` and `max-width` is `none`. The longest option is 39 characters long (a volume title ending in its track count). The option counts are 16 for series, 64 for genre, 3 for access and 3 for sort. As a result the three selects compute to 401 px and the sort select to 114 px, and the input and sort row in the same column stretch to 401 px as well.

At 1280 px the layout computes differently. The `md:` variant switches on `minmax(0,1fr)_repeat(4,auto)`, so the first column becomes `minmax(0,1fr)` and the selects take only their intrinsic width in `auto` tracks. Inside the 1,072 px form the selects measure 401, 153, 156 and 114 px, which fits within 1,280 px. That is why the desktop view never showed the problem.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: the horizontal overflow geometry at a 390 px viewport. The visible window is 390 px; the form card runs from x=16 to x=374 (358 px); the input and three selects inside compute to 401 px, from x=33 to x=434, which is 44 px past the right edge of the window. Each select has min-width auto and the longest option is 39 characters.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">44 px of overflow at 390 px — children measure 401 px inside a 358 px form</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">musicfast.archives.ai.kr/charts · 2026-12-28 09:25 KST · Playwright Chromium 390×844</text>

  <rect x="60" y="76" width="702" height="230" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="72" y="96" font-size="11" fill="#334155">viewport · clientWidth 390 px (x=0 → 390)</text>

  <rect x="89" y="112" width="644" height="170" rx="8" fill="#f8fafc" stroke="#64748b" stroke-dasharray="5 3"/>
  <text x="101" y="132" font-size="11" fill="#334155">form.card · 358 px · x=16 → 374 · content width 326 px</text>

  <rect x="119" y="148" width="722" height="110" rx="8" fill="#fff1f0" stroke="#b42318" stroke-width="1.6"/>
  <text x="131" y="168" font-size="11.5" font-weight="700" fill="#b42318">input 1 + select 3 + sort row · 401 px · x=33 → 434</text>
  <text x="131" y="190" font-size="11" fill="#7a271a">select min-width: auto · max-width: none</text>
  <text x="131" y="210" font-size="11" fill="#7a271a">longest option 39 chars · a volume title ending in its track count</text>
  <text x="131" y="230" font-size="11" fill="#7a271a">option counts 16 · 64 · 3 · 3</text>
  <text x="131" y="250" font-size="10.5" fill="#7a271a">the single grid column grew to the select min-content width of 401 px</text>

  <line x1="762" y1="76" x2="762" y2="306" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="768" y="330" font-size="10.5" fill="#334155">x=390</text>
  <rect x="762" y="148" width="79" height="110" fill="#fee4e2" stroke="#b42318" stroke-width="1.2"/>
  <text x="800" y="196" font-size="11.5" font-weight="700" fill="#b42318" text-anchor="middle">44 px</text>
  <text x="800" y="214" font-size="10.5" fill="#b42318" text-anchor="middle">overflow</text>
  <text x="846" y="282" font-size="10.5" fill="#334155">x=434</text>

  <rect x="60" y="336" width="820" height="44" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="72" y="363" font-size="11.5" fill="#0f172a">29 elements past 390 px = 5 in the form + 24 overflow-x-auto chips · console errors 0 · at 1280 px scrollWidth is 1,280 (0 overflow)</text>
</svg>
<figcaption>Figure 1. The width arithmetic at 390 px. A select's min-content width of 401 px grows the grid column, and the column runs 44 px past the window edge.</figcaption>
</figure>

<figure>
<img src="/blog/assets/2026-12-28/musicfast-overflow-en-1228.png" alt="Table capture: MusicFast charts page overflow measurements. viewport 390x844, scrollWidth/clientWidth 434/390 for +44 px, form.card 358 px at x=374, form children 401 px from x=33 to 434, select computed min-width auto and max-width none, longest option 39 chars, option counts 16, 64, 3, 3, 29 elements past 390, desktop 1280 form 1,072 px with scrollWidth 1280, and after an injected style scrollWidth 390 with selects 324/324/324/270 and input 324 and 0 overflow." width="820" height="541" loading="lazy" decoding="async">
<figcaption>Figure 2. Values re-measured today. The last row is the result of the injected style test.</figcaption>
</figure>

## The fix is three lines of CSS, and it stayed out of production

The fix is short. Give the grid children `min-width: 0`, and let select and input stop at the parent width with `width: 100%` and `max-width: 100%`. In Tailwind classes that is `w-full max-w-full min-w-0` on the select and input, `min-w-0 max-w-full` on the sort row, and `grid-cols-1` on the form.

We tested it straight on the live page by injecting a style rule in the browser. No server code was touched; the rule was added inside one page load and then measured again.

<!--code:Playwright style injection · not applied to the live site-->
```css
form.card > * { min-width: 0; }
form.card select, form.card input { width: 100%; max-width: 100%; min-width: 0; }
```

| Measure | Before | After |
|---|---:|---:|
| scrollWidth / clientWidth (390) | 434 / 390 | **390 / 390** |
| elements overflowing outside scroll containers | 5 | **0** |
| select width (series · genre · access · sort) | 401 · 401 · 401 · 114 | 324 · 324 · 324 · 270 |
| search input width | 401 | 324 |
| form width | 358 | 358 |

Running the same check twice gave the same numbers each time.

Even so, the fix is not live. The repository's `main` branch (commit `a953342`) already contains a commercial license page (`/license`) and changes to the pricing section, while the live site returns 404 for `/license` and its `/pricing` page has no license wording. The live build is the one deployed on December 27 at 13:34, from before that commit. A `git push` or `vercel deploy --prod` right now would ship that commit too. Publishing a page whose public release has not been decided is a decision of its own, so the audit stopped at read-only and the fix is queued for the next deploy.

<aside class="callout callout--pitfall" markdown="1">
<span class="callout__label">Boundary</span>

Three lines of CSS are a code problem; a production deploy is a publication decision. Once both sit in one commit, a tiny layout fix becomes a button that publishes a page nobody approved. This round recorded zero commits, zero pushes, zero deploys and zero Polar product changes.
</aside>

## The same audit found five 404s

Alongside the width check we read the live HTML metadata. Some pieces are present and some are not.

| Item | Status |
|---|---|
| `<title>` per page (charts, pricing) | present |
| viewport `width=device-width, initial-scale=1, viewport-fit=cover` | present |
| theme-color `#0c0b10` · color-scheme `dark` | present |
| Open Graph `og:title` · `description` · `url` · `site_name` · `locale` · `type` | present |
| Twitter card `summary_large_image` with title and description | present |
| robots `index, follow` · `icon.svg` · `/robots.txt` 200 · `/sitemap.xml` 200 (215,901 B) | present |
| `og:image` (`/opengraph-image`) | **404** |
| `/manifest.webmanifest` · `/site.webmanifest` | **404** |
| `/apple-touch-icon.png` | **404** |
| `/favicon.ico` | **404** |
| `/sw.js` (service worker) | **404** |

What a PWA install or a share card needs is not there yet. The only icon is an SVG, and the home-screen icon and share image both return 404. These five items go into the next deploy alongside the overflow fix.

One more thing surfaced in the metadata. `/charts`, `/pricing`, `/charts?page=2` and `/charts?access=free` all emit `<link rel="canonical">` and `og:url` pointing at the site root (`https://musicfast.archives.ai.kr`). To a search engine, every page declares itself a duplicate of the home page. Each page needs its own canonical and `og:url`. This was also read directly from today's HTML.

## The 1,117-track catalogue is still 47 pages

While measuring widths we re-read the catalogue numbers from the live pages. The 0.2.0 build that moved audio behind signed URLs yesterday is still serving.

- `/charts` first line: total 1,117 tracks · 1–24 · page 1/47
- `/charts?page=47`: total 1,117 tracks · 1,105–1,117 · page 47/47
- `/charts?access=free`: total 15 tracks · 1–15 · page 1/1
- `/charts?q=` city pop: total 57 tracks · 1–24 · page 1/3
- `/api/health`: `version 0.2.0`, `tracks 1117`, `freeTracks 15`, `series 15`, `audio supabase-storage-signed-url`, with `supabase`, `admin`, `polar` and `webhook` all true
- `/pricing` 200 (42,029 B): 30-day and 365-day passes, no license section. `/license` returns 404

<figure>
<img src="/blog/assets/2026-12-28/musicfast-matrix-en-1228.png" alt="Terminal capture: MusicFast live checks. / 200 157,621 B 390 to 390; /charts 200 159,852 B 390 to 434; /charts?access=free 200 115,149 B 390 to 434; /pricing 200 42,029 B 390 to 390; /license 404; /opengraph-image 404; /manifest.webmanifest 404; /apple-touch-icon.png 404; /sw.js 404; /favicon.ico 404. Health shows version 0.2.0, tracks 1117, freeTracks 15, series 15, audio supabase-storage-signed-url. Catalogue counters: 1,117 tracks, page 1/47; page 47 shows 1,105 to 1,117; access=free shows 15 tracks; city pop search shows 57 tracks. NextSAST at 08:15:34: 71 files, L1 171 plus Ultra 141, 0 findings, risk score 100, commit a9533425." width="820" height="573" loading="lazy" decoding="async">
<figcaption>Figure 3. Live HTTP, catalogue counters and the health response at 09:16 KST.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 352" role="img" aria-label="Diagram: the audit sequence that located the 44 px overflow. Playwright Chromium at 390x844 compares scrollWidth 434 with clientWidth 390 on /charts. A scan of every body element finds 29 elements past 390; removing the 24 chips inside an overflow-auto rail leaves 5 elements in the form (one input, three selects, the sort row). Computed style shows min-width auto, the longest option at 39 chars and a width of 401 px. An injected style on the live page brings scrollWidth to 390 with 0 overflow and selects at 324/324/324/270. Because main carries an unreleased /license commit, nothing was deployed; the CSS fix, five 404s and the canonical fix wait for the next deploy.">
  <rect x="0" y="0" width="900" height="352" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Finding 44 px — from one width comparison down to a single element</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">musicfast.archives.ai.kr/charts · 2026-12-28 09:25 KST · Playwright Chromium</text>

  <rect x="16" y="72" width="196" height="86" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="28" y="94" font-size="12" font-weight="700" fill="#0f766e">Playwright 390×844</text>
  <text x="28" y="114" font-size="10.5" fill="#0f172a">is_mobile · iPhone UA</text>
  <text x="28" y="132" font-size="10.5" fill="#0f172a">/charts · console errors 0</text>
  <text x="28" y="149" font-size="10.5" fill="#64748b">run twice, identical values</text>

  <line x1="212" y1="115" x2="234" y2="115" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228g)"/>

  <rect x="238" y="72" width="196" height="86" rx="10" fill="#ffffff" stroke="#b42318" stroke-width="1.4"/>
  <text x="250" y="94" font-size="12" font-weight="700" fill="#b42318">scrollWidth 434</text>
  <text x="250" y="114" font-size="10.5" fill="#0f172a">clientWidth 390</text>
  <text x="250" y="132" font-size="10.5" fill="#b42318">+44 px</text>
  <text x="250" y="149" font-size="10.5" fill="#64748b">/ and /pricing sit at 390/390</text>

  <line x1="434" y1="115" x2="456" y2="115" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228g)"/>

  <rect x="460" y="72" width="196" height="86" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="472" y="94" font-size="12" font-weight="700" fill="#0f172a">scan every body element</text>
  <text x="472" y="114" font-size="10.5" fill="#0f172a">29 elements past 390</text>
  <text x="472" y="132" font-size="10.5" fill="#0f172a">5 in form + 24 series chips</text>
  <text x="472" y="149" font-size="10.5" fill="#64748b">chips sit in an overflow rail</text>

  <line x1="656" y1="115" x2="678" y2="115" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228g)"/>

  <rect x="682" y="72" width="202" height="86" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="694" y="94" font-size="12" font-weight="700" fill="#0f172a">drop scroll containers</text>
  <text x="694" y="114" font-size="10.5" fill="#0f172a">5 elements left in the form</text>
  <text x="694" y="132" font-size="10.5" fill="#0f172a">input 1 · select 3 · sort row</text>
  <text x="694" y="149" font-size="10.5" fill="#64748b">all 401 px · right edge x=434</text>

  <line x1="783" y1="158" x2="783" y2="204" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228g)"/>

  <rect x="682" y="210" width="202" height="86" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="694" y="232" font-size="12" font-weight="700" fill="#0f172a">read computed style</text>
  <text x="694" y="252" font-size="10.5" fill="#0f172a">min-width: auto · max-width: none</text>
  <text x="694" y="270" font-size="10.5" fill="#0f172a">option 39 chars → 401 px</text>
  <text x="694" y="287" font-size="10.5" fill="#64748b">the grid column grows to 401</text>

  <line x1="682" y1="253" x2="660" y2="253" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr1228g)"/>

  <rect x="460" y="210" width="196" height="86" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="472" y="232" font-size="12" font-weight="700" fill="#0f766e">injected style test</text>
  <text x="472" y="252" font-size="10.5" fill="#0f172a">scrollWidth 390</text>
  <text x="472" y="270" font-size="10.5" fill="#0f172a">0 overflow · select 324/324/324/270</text>
  <text x="472" y="287" font-size="10.5" fill="#64748b">applied in the browser only</text>

  <line x1="460" y1="253" x2="438" y2="253" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228g)"/>

  <rect x="238" y="210" width="196" height="86" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="250" y="232" font-size="12" font-weight="700" fill="#b45309">not deployed</text>
  <text x="250" y="252" font-size="10.5" fill="#0f172a">main holds /license at a953342</text>
  <text x="250" y="270" font-size="10.5" fill="#0f172a">a push would publish it</text>
  <text x="250" y="287" font-size="10.5" fill="#64748b">0 commits · 0 pushes · 0 deploys</text>

  <line x1="238" y1="253" x2="216" y2="253" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228g)"/>

  <rect x="16" y="210" width="196" height="86" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="28" y="232" font-size="12" font-weight="700" fill="#0f172a">queued for next deploy</text>
  <text x="28" y="252" font-size="10.5" fill="#0f172a">3 lines of overflow CSS</text>
  <text x="28" y="270" font-size="10.5" fill="#0f172a">5 404s · canonical links</text>
  <text x="28" y="287" font-size="10.5" fill="#64748b">live /charts still measures 434</text>

  <rect x="16" y="310" width="868" height="32" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="331" font-size="11" fill="#0f172a">Run twice with identical values · NextSAST 08:15:34, 71 files, L1 171 + Ultra 141, 0 findings, commit a9533425</text>
  <defs>
    <marker id="arr1228g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>Figure 4. The audit path that found and tested the fix. The last box is where this round stopped.</figcaption>
</figure>

## The audit is two scripts that can be rerun

None of this was eyeballed. `capture_live.py` opens three pages at desktop and mobile size and records HTTP status, title, `scrollWidth`, meta tags, console errors and screenshots. `diagnose_mobile_charts.py` lists every element crossing 390 px, then exercises the free filter and the page-2 link. Output lands in `live_audit.json` and `mobile_charts_diag.json`, next to eight screenshots, all under the audit folder on disk.

Because the pass condition is numeric, a rerun returns the same verdict: `scrollWidth == clientWidth`, console errors 0, HTTP 200. Under the hiring keyword Evals, this is a deterministic evaluation of a live screen. Pass and fail resolve to true or false, and a failure names the element and its pixel coordinate.

The security scan ran the same day at 08:15:34 with NextSAST v7.1 (commit `a8166387`), using the 171 L1 rules and 141 Ultra rules on the 71 files of `changgi/musicfast` at `a9533425`. CRITICAL 0, HIGH 0, MEDIUM 0, LOW 0, risk score 100.

## What was verified, and what was not

Between 09:16 and 09:30 KST today I checked HTTP status and sizes, the health response, meta tags, canonical links and catalogue counters directly, and re-measured width at 390 px and 1280 px with Playwright Chromium. The style-injection test added a rule to the live page in the browser; nothing changed on the server.

Real iPhone Safari (WebKit) and physical devices were not measured. This is Chromium mobile emulation, so iOS text-size adjustment and address-bar height differences sit outside the result. Widths of 320, 360, 414 and 768 px and landscape rotation were not tested, and neither were keyboard navigation or contrast. The fix passed only as an injected style; there were no commits and no deploys. The live `/charts` page still measures 434 px.

---

**References**

- Korean edition (same figures, Korean text): https://changgi.archives.ai.kr/blog/posts/musicfast-charts-44px-overflow.html
- MusicFast live — https://musicfast.archives.ai.kr/charts
- MDN — CSS grid layout and `min-width: auto` on grid items: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
- MDN — Element.clientWidth: https://developer.mozilla.org/en-US/docs/Web/API/Element/clientWidth
- Playwright — Emulation (viewport, isMobile, user agent): https://playwright.dev/python/docs/emulation
- Earlier post — Where Do You Put 1,117 Songs (4.9 GB) When the Serverless Function Caps at 250 MB?: https://changgi.archives.ai.kr/blog/en/posts/musicfast-signed-url-1117.html
