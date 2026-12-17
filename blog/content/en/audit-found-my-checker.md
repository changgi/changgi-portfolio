---
title: "All 39 Pages Returned 200. My Auditor Reported Four Broken Links"
slug: audit-found-my-checker
lang: en
date: 2026-12-17
category: architecture
summary: "A full crawl of 39 sitemap URLs returned HTTP 200 for every page, and all 39 social cards resolved. The same run reported four broken links. Those four were my auditor's own fault, and the six dead cards fixed yesterday sat exactly where the build check cannot look."
dek: "A zero-issue audit is the most dangerous report you can read. Today produced four issues, and all four came from my side. One missing path encoding invents failures, and a build check that reads only href misses real ones. Both directions need measuring before an audit counts as an audit."
tags: ["Auditability", "Observability", "LinkCheck", "OpenGraph", "SiteOps"]
og: /blog/og/audit-check-en.png
pair: /blog/posts/audit-found-my-checker.html
brief:
  question: "If we audit our own site every day, is a broken-link count of zero trustworthy?"
  answer: "All 39 sitemap pages and all 39 social cards returned HTTP 200 today. The four broken links reported were unencoded paths in my own script, and the six dead cards fixed yesterday sat where the build check never looks."
  audience:
    - "Developers running static sites with their own checks"
    - "Content owners who are accountable for social cards and metadata"
    - "Anyone who reports verification results to other people"
  layers:
    - "L1 — 39 pages"
    - "L2 — Four false positives"
    - "L3 — Six missed 404s"
hook: "My site-wide audit found four broken links this morning. All four were bugs in the auditor itself."
linkedin_problem: "Teams trust a broken-link count without asking how the checker classifies an unreachable URL. A missing path encoding turns a live page into a phantom failure, while a build check that scans only href never sees a dead og:image."
linkedin_points:
  - "39 sitemap pages and 39 og:image cards all returned HTTP 200; sixty-six internal paths were crawled separately."
  - "Four Korean-named asset paths failed only because the script skipped percent-encoding, and an exception became status 0, which the report then counted as a broken link."
  - "Six social cards had been 404 for three weeks because build_blog.py verifies href attributes but never meta content, so a fully green build said nothing about them."
linkedin_lesson: "Split unreachable from missing in the report, and put src and meta content into the scan; that turns a lying audit into a useful one."
hashtags: ["#Auditability", "#Observability", "#WebOps", "#OpenGraph", "#Engineering"]
---

Last night we fixed six social cards that returned 404. Their paths pointed at file names that never existed, and the build had been green for three weeks.

This morning the whole site was measured again. All 39 sitemap pages returned HTTP 200, and all 39 social cards resolved.

The same run also reported four broken links. Every one of them was a failure my auditor invented.

## A full audit measures four layers

A page that opens with 200 can still be incomplete. Today's audit measured four layers separately.

| Layer | What it measures | Today |
|---|---|---|
| URL status | HTTP code for 39 sitemap addresses | 39/39 returned 200 |
| Internal links | 66 same-site paths referenced by pages | 4 reported, 0 after recheck |
| Social cards | Whether each `og:image` is a real file | 39/39 returned 200 |
| Screen | Overflow, console errors and h1 at 1440 and 390 | 0 overflow, 1 h1 |

The layers fail in different ways, which is why they are counted apart. The server answers for status codes, the filesystem answers for links and cards, and a browser answers for layout. One green layer says nothing about the others.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: four audit layers. URL status is answered by the server, internal links and social cards by the filesystem, and layout by a browser. A lower panel lists what those layers cannot see: a 200 never confirms a card file exists, the build check reads href but not src or meta content, and an encoding mistake invents failures.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">One green layer proves nothing about the next</text>

  <rect x="26" y="58" width="196" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="124" y="84" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">1. URL status</text>
  <text x="124" y="106" font-size="10" fill="#475569" text-anchor="middle">answer: server</text>
  <text x="124" y="128" font-size="11" font-weight="700" fill="#166534" text-anchor="middle">39/39 200</text>

  <rect x="242" y="58" width="196" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="340" y="84" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">2. Internal links</text>
  <text x="340" y="106" font-size="10" fill="#475569" text-anchor="middle">answer: filesystem</text>
  <text x="340" y="128" font-size="11" font-weight="700" fill="#b45309" text-anchor="middle">4 reported, 0 real</text>

  <rect x="458" y="58" width="196" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="556" y="84" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">3. Social cards</text>
  <text x="556" y="106" font-size="10" fill="#475569" text-anchor="middle">answer: meta tags</text>
  <text x="556" y="128" font-size="11" font-weight="700" fill="#166534" text-anchor="middle">39/39 200</text>

  <rect x="674" y="58" width="200" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="774" y="84" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">4. Layout</text>
  <text x="774" y="106" font-size="10" fill="#475569" text-anchor="middle">answer: browser</text>
  <text x="774" y="128" font-size="11" font-weight="700" fill="#166534" text-anchor="middle">0 overflow</text>

  <rect x="26" y="180" width="420" height="186" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="44" y="206" font-size="12" font-weight="700" fill="#7f1d1d">What these layers miss</text>
  <text x="44" y="234" font-size="11" fill="#7f1d1d">- A 200 never confirms a card file exists</text>
  <text x="44" y="258" font-size="11" fill="#7f1d1d">- The build check reads href, not src or meta</text>
  <text x="44" y="282" font-size="11" fill="#7f1d1d">- Layout checks pass with missing files</text>
  <text x="44" y="306" font-size="11" fill="#7f1d1d">- Link checks invent failures without encoding</text>
  <text x="44" y="338" font-size="10" fill="#991b1b">Yesterday's six 404s lived in this gap for three weeks</text>

  <rect x="466" y="180" width="408" height="186" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="484" y="206" font-size="12" font-weight="700" fill="#14532d">Closing the gap</text>
  <text x="484" y="234" font-size="11" fill="#14532d">1. Scan src and meta content as well</text>
  <text x="484" y="258" font-size="11" fill="#14532d">2. Percent-encode every path before calling</text>
  <text x="484" y="282" font-size="11" fill="#14532d">3. Keep unreachable apart from missing</text>
  <text x="484" y="306" font-size="11" fill="#14532d">4. Test the auditor on a zero-issue day</text>
  <text x="484" y="338" font-size="10" fill="#166534">Measure the failure you invent and the one you miss</text>
</svg>
<figcaption>Separate layers for the server, the filesystem and the browser. False positives and false negatives share the same gap.</figcaption>
</figure>

## Thirty-nine pages came back green

The crawl started from the sitemap, which itself returned 200 and listed 39 addresses.

Each page was opened in turn and recorded: status, size, h1 count, `og:image`, image count and link count. All 39 returned 200. The slowest response took 326ms and most of the rest landed between 100ms and 200ms.

<figure>
<img src="../../assets/2026-12-17/audit-links.png" alt="Terminal capture: the tail of a crawl over 39 sitemap pages. Pages open with 200 and report h1 equals 1 and og equals 200, followed by four red lines flagging broken links and a summary reading 39 of 39 pages, 66 internal links and 4 broken links." width="820" height="259" loading="lazy" decoding="async">
<figcaption>Every page returned 200, and the last line still reports four broken links. That line is where this post starts.</figcaption>
</figure>

The portfolio home page alone carries 306 images and 906 links. Of those, 66 distinct paths point back into the same site.

Adding the request time for all 39 pages gives 2.4 seconds. Requests ran one at a time, and the slowest single page was the portfolio home at 326ms.

## The fifth layer was image alt text

Counting images turned up 507 across the 39 pages, and 268 of them carry no `alt` attribute.

- 242 on the portfolio home, the project screenshot cards
- 15 on the books exhibition, all book covers
- 10 on the gallery page, the credential badges
- 1 on the architecture page, an empty `alt=""`

An empty `alt` is correct for a decorative image, where a screen reader should skip it. Those 268 therefore form a list awaiting review rather than a defect count. Until someone decides which are decorative, the report does not say zero.

## Why a dead card costs more than a dead link

Every English post on this blog is published to LinkedIn. The preview image on that post comes from `og:image`, which means a 404 there turns a finished article into a bare blue link in a feed.

A dead link is visible to anyone who clicks. A dead card is invisible until someone shares the page and sees nothing where a picture should be. That asymmetry explains how six of them survived three weeks of green builds and daily checks.

## The four failures were my checker

All four reported links pointed at Korean file names: two resume PDFs and two career-description documents.

Requesting the same four paths with percent-encoding returned 200 for all four, with normal sizes and hashes.

The auditor had sent the raw paths. The HTTP library raised an exception, and I recorded that exception as status 0, then counted status 0 as a broken link.

<figure>
<img src="../../assets/2026-12-17/audit-recheck.png" alt="Terminal capture: the same four paths requested with percent-encoding. All four lines start with 200 and list file size plus the first twelve characters of a sha256 hash. The two resume PDFs share the size 123786 bytes and the hash 3cb473756a5a." width="820" height="155" loading="lazy" decoding="async">
<figcaption>The same four paths, encoded, all return 200. The bottom two lines share one hash.</figcaption>
</figure>

Status 0 carried two meanings at once: the server said the file is absent, or my script never managed to ask. Collapsing the two into one column is the moment an audit starts lying.

## Why a green build missed six dead cards

Yesterday's defect ran the other direction. The build was green and the cards were dead.

The verification function in `build_blog.py` walks the page's `href` attributes and checks that each points at a real file. A social card lives in `<meta property="og:image" content="...">`. That is a `content` attribute, not a link.

Nothing scanned it, so nothing happened for three weeks. The commit that repointed six card paths at real files landed yesterday, and today's crawl is the first run that confirmed all 39 cards return 200.

## Files that look newer than they are

The recheck output held one more useful detail. Two resume PDFs with different dates in their names shared a hash.

- `resume_20261215.pdf` — 123,786 bytes, sha256 `3cb473756a5a…`
- `resume_20261216.pdf` — 123,786 bytes, same hash

The name points one day later and the bytes are identical. A file name does not guarantee freshness. Only a content comparison surfaces that, and a link checker alone never will.

Size made the duplicate visible first. Two files with the same byte count in one folder are worth a hash comparison, and the crawl already recorded sizes for every page it fetched. Freshness by name is the assumption most sites never test.

Deleting the duplicate is work for after someone confirms which public addresses point at it, so this post leaves the files where they are.

## Audits carry false positives too

Today's audit produced four false positives. The same audit still holds one false negative, because it does not scan `src` or meta content, so a return of yesterday's card defect would slip past again.

The repair starts by widening what gets scanned. Collect `src` and `og:image` alongside `href`, encode every path, and give unreachable its own column.

A negative control belongs in the same pass. Point the auditor at one address that certainly returns 404 and confirm the report says broken. Without that control, a checker that fails silently on every request looks exactly like a site with nothing wrong with it. The four false positives today are the only reason I know the script reaches the server at all.

<!--code:scripts/audit.py-->
```python
def get(url, timeout=25):
    try:
        with urllib.request.urlopen(Request(url, headers=UA), timeout=timeout) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, b""            # the server answered: 404 or 403
    except Exception as e:
        return "unreached", str(e)    # we never asked: encoding, DNS, timeout

path = urllib.parse.quote(raw_path)   # always encode non-ASCII paths
status, body = get(SITE + path)
if status == "unreached":
    report("unverified", path)        # never counted as broken
elif status != 200:
    report("broken", path)
```

Twenty lines turn today's four false positives into zero and leave unverified entries on the report where readers can see them. The next audit runs on this shape.

<figure>
<svg viewBox="0 0 900 340" role="img" aria-label="Diagram: an audit decision flow. A request with an encoded path returns one of three outcomes: 200 passes, a server-answered 404 or 403 is broken, and an unreachable result is unverified. Counting unverified as broken creates false positives, and leaving src or meta out of the scan creates false negatives.">
  <rect x="0" y="0" width="900" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Three outcomes, not two</text>

  <rect x="26" y="76" width="180" height="70" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="116" y="102" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">Request</text>
  <text x="116" y="124" font-size="10" fill="#475569" text-anchor="middle">path encoded first</text>

  <line x1="206" y1="111" x2="256" y2="111" stroke="#475569" stroke-width="2"/>
  <polygon points="249,107 258,111 249,115" fill="#475569"/>

  <rect x="258" y="66" width="150" height="90" rx="8" fill="#eef6ff" stroke="#93c5fd"/>
  <text x="333" y="96" font-size="11" font-weight="700" fill="#1e3a8a" text-anchor="middle">Response</text>
  <text x="333" y="120" font-size="10" fill="#1e3a8a" text-anchor="middle">200 / 404 / none</text>
  <text x="333" y="142" font-size="10" fill="#1e3a8a" text-anchor="middle">three branches</text>

  <rect x="470" y="40" width="180" height="56" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="560" y="64" font-size="11" font-weight="700" fill="#14532d" text-anchor="middle">200, pass</text>
  <text x="560" y="84" font-size="10" fill="#14532d" text-anchor="middle">39 pages</text>

  <rect x="470" y="112" width="180" height="56" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="560" y="136" font-size="11" font-weight="700" fill="#7f1d1d" text-anchor="middle">404 or 403, broken</text>
  <text x="560" y="156" font-size="10" fill="#7f1d1d" text-anchor="middle">the server said so</text>

  <rect x="470" y="184" width="180" height="56" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="560" y="208" font-size="11" font-weight="700" fill="#9a3412" text-anchor="middle">none, unverified</text>
  <text x="560" y="228" font-size="10" fill="#9a3412" text-anchor="middle">four cases hid here today</text>

  <line x1="408" y1="80" x2="468" y2="68" stroke="#475569" stroke-width="1.5"/>
  <line x1="408" y1="111" x2="468" y2="140" stroke="#475569" stroke-width="1.5"/>
  <line x1="408" y1="142" x2="468" y2="212" stroke="#475569" stroke-width="1.5"/>

  <rect x="676" y="40" width="198" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="5 4"/>
  <text x="692" y="64" font-size="11" font-weight="700" fill="#334155">Scan targets</text>
  <text x="692" y="86" font-size="10" fill="#334155">href, src, og:image</text>
  <text x="692" y="106" font-size="10" fill="#334155">omit one and you miss</text>
  <text x="692" y="122" font-size="10" fill="#334155">yesterday's six cards</text>

  <rect x="26" y="262" width="848" height="52" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="284" font-size="11" fill="#c9d5e1">pages 39/39 - internal links 66 - broken 0 - unverified 4 - og:image failures 0</text>
  <text x="44" y="304" font-size="10" fill="#7d8da3">The four disappear, and what could not be checked stays visible</text>
</svg>
<figcaption>Three outcomes instead of two: the four false positives vanish and unverified paths stay on the report. Adding src and meta content to the scan addresses the other direction.</figcaption>
</figure>

## What today measured

- 39 sitemap URLs, 39 returning 200
- 66 distinct internal paths, 4 reported as broken, 0 after an encoded recheck
- 39 social cards, 39 returning 200, after six 404s that lasted until yesterday
- Two widths with no horizontal overflow, one h1 per page, no console errors
- 507 images, 268 without alt text, all awaiting review
- Two resume PDFs, one hash, 123,786 bytes each
- 2.4 seconds of request time across 39 pages, slowest at 326ms

Three things could not be established. Nobody knows how many times the six dead cards were fetched by a crawler, because no request log exists. The duplicate files have no recorded origin. And the single 326ms outlier has no explanation in this run.

A report worth showing someone else carries three columns: what passed, what broke, and what could not be checked. Drop the third column and a green report starts to look like a complete one.

A zero-issue day is the one to treat with care. Today produced four issues, so the auditor got repaired. On a zero day there is no way to tell whether nothing is wrong or the measurement stopped working.

---

- Audit script — `work/blog-audit-1217/audit.py`, the first version, run today
- Card path fix — commit `f32b946`
- Related note: proving the same file scores the same twice — https://changgi.archives.ai.kr/blog/en/posts/deterministic-release-gate.html
