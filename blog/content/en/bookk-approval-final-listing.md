---
title: "The Approval Email Arrived. Why Was the Book Still Not in the Store?"
slug: bookk-approval-final-listing
lang: en
date: 2027-01-01
category: architecture
summary: "At 14:10 KST on December 30, Bookk sent the [Book Approved] email for the ebook. The store still had no trace of it. The author page kept one card in Final Check: I opened Approval Check, downloaded the interior EPUB and compared it with the file I had sent, then pressed Final Listing. At 16:22:13 the store page opened and five external distribution requests were filed automatically. At 16:15 I had already submitted the next book, 726740, for review at a cost of zero."
dek: "An approval email is not the last gate. The publisher hands the final file back to the author, and the author has to check it and press the listing button before the store shows the book. Here are the screens and numbers from the two hours and thirteen minutes in between."
tags: ["Bookk", "EPUB", "Self-publishing", "Auditability", "Approval-gated side effects"]
og: /blog/og/bookk-listing-en.png
pair: /blog/posts/bookk-approval-final-listing.html
brief:
  question: "The approval email arrived, so why was the book still missing from the Bookk store?"
  answer: "Open Approval Check, download the returned interior EPUB, verify it, then press Final Listing. Approval came 14:10 KST Dec 30; the store went live 16:22:13 and five distribution requests were filed 16:22:34."
  audience:
    - "Authors waiting on an ebook review result from Bookk"
    - "Developers automating the steps that follow an approval"
    - "People who log final check screens and paid prompts on platforms"
  layers:
    - "L1 — one card left in Final Check"
    - "L2 — interior download and listing"
    - "L3 — five distributors and 726740"
hook: "At 14:10 KST on December 30, Bookk sent the [Book Approved] email. The book was not in the store. Two more buttons stood between the email and the store page, and the first one handed the final EPUB back to me."
linkedin_problem: "Bookk approved the ebook at 14:10 KST on Dec 30 and the store showed nothing. The author page still had one card in Final Check. Pressing Approval Check opened a modal that let me download the interior EPUB, which I compared with the file I had sent at 06:56:49. Final Listing opened the store page at 16:22:13, and five external distribution requests (Scon, BookCube, Millie's Library, Aladin, YES24) were filed at 16:22:34."
linkedin_points:
  - "Approval Check returned a 2,749,529-byte EPUB with 56 ZIP entries. cover.png was 846,200 bytes at 2481×3508, byte-identical to the local cover_300.png; ISBN urn:isbn:9791112427205 and dc:date 2026-12-28 matched the file sent at 06:56:49 that morning."
  - "Final Listing finished at 16:22:13. A 4,900 won per month subscription modal appeared right after the success alert, and the only buttons pressed were Confirm and Close. Spend was zero. The review list moved from 10 to 9 initial reviews and from 35 to 40 distribution requests."
  - "The next book, 726740 (12,900 won), went in at 16:15 for zero cost after its colophon date and dc:date were changed from Dec 14 to Dec 30 in a two-entry EPUB edit, with epubcheck 5.4.0 at 0/0/0."
linkedin_lesson: "When a listing flow ends on a paid prompt, record which button was pressed: the one that finishes the listing or the one that opens a subscription."
hashtags: ["#EPUB", "#Publishing", "#Auditability", "#ApprovalGated", "#Bookk"]
---

At 14:10 KST on December 30, Bookk sent the `[Book Approved]` email. The subject line named the ebook *Measuring & Scaling AI Agents and MCP Servers*, whose Korean edition is titled with a phrase that means proving performance with numbers. When I searched the Bookk store for the title, nothing came back.

The approval was not the end of the flow. One card was still sitting in the Final Check tab of the author page at `/author/reviews`. From that card I had to press Approval Check, then Final Listing, and only then did the store page open. The gap between the approval email and the live store page was two hours and thirteen minutes.

This post records the four stages one Bookk ebook went through, from the first rejection on December 28 to the listing on December 30, and the numbers I read on the screens in between. All times are Korea Standard Time. Every figure comes from a screen or from a file I downloaded and measured.

## The approval mail arrived at 14:10, and one card was still in Final Check

The ebook was finished on December 23 and registered on Bookk under number `742553`. At 11:04 on December 28, Bookk sent a `[Manuscript Rejected]` email saying the rights page did not match their format. I rewrote the three-page rights page `OEBPS/text/copyright.xhtml` on their official template and pressed `[Submit Again]`. That gave the book a new number, `757966`, and at 14:37 it entered the review queue.

At 10:48:36 on December 29 I replied with a revision that filled in the ISBN (2,036,290 bytes). At 17:21:04 the same day came the rejection: the front cover file was missing from page 1. At 06:56:49 the next morning I sent a build whose cover was rendered at 300 dpi as a 2481×3508 PNG (2,749,529 bytes). Seven hours and thirteen minutes later, at 14:10, the approval mail arrived.

| Time (KST) | Event | What was on record |
|---|---|---|
| 12-28 11:04 | `[Manuscript Rejected]`: rights page mismatch (742553) | rewrote page 3 on the official template |
| 12-28 14:37 | `[Submit Again]` gives new number 757966 | review queue, 2 to 3 business days |
| 12-29 10:48:36 | Reply 1: ISBN revision | 2,036,290 B, epubcheck 0/0/0/0 |
| 12-29 17:21:04 | Rejected: front cover file missing from page 1 | render the whole cover page at 300 dpi |
| 12-30 06:56:49 | Reply 2: cover inserted | 2,749,529 B, 2 of 56 entries changed |
| 12-30 14:10 | `[Book Approved]` | ISBN 9791112427205, list price 10,900 won |

The two rejections came from different layers. The rights-page rejection was about text and metadata inside the EPUB. The cover rejection came from a PDF page that stacks an image layer and a vector layer, where I had compared only one of the two. The details of that case are in yesterday's post, *The Front Cover Was in the EPUB. Why Did the Review Say It Was Missing?*

One more number in the table deserves attention. The rejected number `742553` disappeared from the screens. `[Submit Again]` did not edit the same book; it created a new number, `757966`. Every screen after that carries the new number, including the store URL and the ISBN record.

<figure>
<svg viewBox="0 0 900 300" role="img" aria-label="Diagram: On December 28 at 11:04 the rights page mismatch rejects book 742553. At 14:37 submitting again creates book 757966 in the review queue. On December 29 at 10:48:36 the ISBN revision of 2,036,290 bytes is sent; at 17:21:04 the missing front cover file is rejected; on December 30 at 06:56:49 the cover-inserted file of 2,749,529 bytes is sent; at 14:10 the book is approved with ISBN 9791112427205 and a list price of 10,900 won.">
  <rect x="0" y="0" width="900" height="300" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Dec 28 rejection to Dec 30 approval: four emails, two rejections</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">Gmail threads 1a2ba643266128fd and 1a2c55bbd0ded7f6 · all times KST · the book number changes from 742553 to 757966 on resubmission</text>

  <line x1="56" y1="160" x2="856" y2="160" stroke="#475569" stroke-width="2"/>

  <circle cx="86" cy="160" r="8" fill="#b45309"/>
  <text x="86" y="140" font-size="10.5" fill="#b45309" text-anchor="middle">12-28 11:04</text>
  <text x="86" y="188" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">Rejected: rights page</text>
  <text x="86" y="206" font-size="10.5" fill="#334155" text-anchor="middle">742553</text>

  <rect x="139" y="146" width="56" height="20" rx="10" fill="#e2e8f0"/>
  <text x="167" y="160" font-size="10" fill="#334155" text-anchor="middle">3h 33m</text>

  <circle cx="242" cy="160" r="8" fill="#0f766e"/>
  <text x="242" y="140" font-size="10.5" fill="#0f766e" text-anchor="middle">12-28 14:37</text>
  <text x="242" y="188" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">Submit again</text>
  <text x="242" y="206" font-size="10.5" fill="#334155" text-anchor="middle">new number 757966</text>

  <rect x="295" y="146" width="62" height="20" rx="10" fill="#e2e8f0"/>
  <text x="326" y="160" font-size="10" fill="#334155" text-anchor="middle">20h 11m</text>

  <circle cx="404" cy="160" r="8" fill="#0f766e"/>
  <text x="404" y="140" font-size="10.5" fill="#0f766e" text-anchor="middle">12-29 10:48:36</text>
  <text x="404" y="188" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">Reply 1: revision</text>
  <text x="404" y="206" font-size="10.5" fill="#334155" text-anchor="middle">2,036,290 B · 0/0/0/0</text>

  <rect x="457" y="146" width="56" height="20" rx="10" fill="#e2e8f0"/>
  <text x="485" y="160" font-size="10" fill="#334155" text-anchor="middle">6h 32m</text>

  <circle cx="566" cy="160" r="8" fill="#b45309"/>
  <text x="566" y="140" font-size="10.5" fill="#b45309" text-anchor="middle">12-29 17:21:04</text>
  <text x="566" y="188" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">Rejected: cover</text>
  <text x="566" y="206" font-size="10.5" fill="#334155" text-anchor="middle">file missing on page 1</text>

  <rect x="617" y="146" width="62" height="20" rx="10" fill="#e2e8f0"/>
  <text x="648" y="160" font-size="10" fill="#334155" text-anchor="middle">13h 36m</text>

  <circle cx="712" cy="160" r="8" fill="#0f766e"/>
  <text x="712" y="140" font-size="10.5" fill="#0f766e" text-anchor="middle">12-30 06:56:49</text>
  <text x="712" y="188" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">Reply 2: cover</text>
  <text x="712" y="206" font-size="10.5" fill="#334155" text-anchor="middle">2,749,529 B · 0/0/0/0</text>

  <rect x="763" y="146" width="56" height="20" rx="10" fill="#e2e8f0"/>
  <text x="791" y="160" font-size="10" fill="#334155" text-anchor="middle">7h 13m</text>

  <circle cx="856" cy="160" r="8" fill="#0f766e"/>
  <text x="856" y="140" font-size="10.5" fill="#0f766e" text-anchor="middle">12-30 14:10</text>
  <text x="856" y="188" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">Approved</text>
  <text x="856" y="206" font-size="10.5" fill="#334155" text-anchor="middle">10,900 won</text>

  <text x="24" y="248" font-size="10.5" fill="#475569">Reply 2 changed 2 of 56 entries in the Dec 29 file (cover.png and cover.xhtml). The other 54 entries have identical bytes.</text>
  <text x="24" y="266" font-size="10.5" fill="#475569">epubcheck 5.4.0 also reported 0 fatals / 0 errors / 0 warnings / 0 infos for the Dec 29 file, and that file was rejected.</text>
  <text x="24" y="286" font-size="10" fill="#64748b">Source: deliverables/bookk-757966-20261229/README.md · Gmail message ids 1a2bbde03dad5596, 1a2bf7c2ec036f78, 1a2c0e38f5e7434b, 1a2c3ce57152aa43, approval thread 1a2c55bbd0ded7f6 (2026-12-30 14:10 KST)</text>
</svg>
<figcaption>Figure 1. Four emails and two rejections. Each resubmission carries a new book number: 742553 became 757966.</figcaption>
</figure>

## Approval Check hands the final EPUB back to the author

At 16:09, after the approval mail, I opened the author page. The tab counts read `0 waiting · 0 in review · 4 rejected · 1 final check · 4 cancelled · 9 total`. The 757966 card carried an Approved and Final Check badge with a congratulatory sentence from Bookk, and the button waiting on it was Approval Check. The dates on the card were applied 2026.12.28 and final 2026.12.30.

I pressed Approval Check at 16:21:36 and a modal titled Review the Final Submission File opened. It showed the title, the author name, the price of 10,900 won and the cover thumbnail. There was no paid option and no identity verification; the only money-related line was a notice that replacing the file costs 10,000 won.

The Download Interior button downloaded a file named after the book, the author, number 757966 and the word for interior. It was 2,749,529 bytes, the same size as the revision I had sent at 06:56:49 that morning.

The stage exists so the publisher can hand the final file back to the author for one last look. I opened the downloaded EPUB and compared it with the file I had sent, line by line. It had 56 ZIP entries, and the first spine item was `coverpage`. `OEBPS/images/cover.png` was 846,200 bytes at 2481×3508, byte-identical to the `cover_300.png` I had built that morning. The ISBN was `urn:isbn:9791112427205`, `dc:date` was 2026-12-28, and the rights page `copyright.xhtml` still read publication date December 28, 2026, ISBN 979-11-12-42720-5, copyright Song Chang-gi 2026.

<figure>
<svg viewBox="0 0 900 310" role="img" aria-label="Diagram: the sent EPUB and the downloaded EPUB compared on six lines. The sent file is the 06:56:49 revision of 2,749,529 bytes; the downloaded file is the interior EPUB from the 16:21 Approval Check modal of 2,749,529 bytes with 56 entries and first spine item coverpage. cover.png is 846,200 bytes at 2481 by 3508, byte-identical to cover_300.png; cover.xhtml is 614 bytes; ISBN urn:isbn:9791112427205; dc:date 2026-12-28; the rights page reads publication date December 28, 2026, ISBN 979-11-12-42720-5, copyright Song Chang-gi 2026.">
  <rect x="0" y="0" width="900" height="310" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Sent EPUB vs downloaded EPUB: six lines, all equal</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">File from the Download Interior button in the Approval Check modal · 2026-12-30 16:21 KST · work folder copy in work/bookk-757966-20261230/</text>

  <rect x="24" y="70" width="250" height="70" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="40" y="94" font-size="12" font-weight="700" fill="#0f172a">Sent EPUB (06:56:49)</text>
  <text x="40" y="112" font-size="10.5" fill="#334155">2,749,529 B · 56 entries · cover.png 846,200 B</text>
  <text x="40" y="128" font-size="10.5" fill="#334155">sha256 912293cf…30fbd · epubcheck 0/0/0/0</text>

  <rect x="626" y="70" width="250" height="70" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="642" y="94" font-size="12" font-weight="700" fill="#0f766e">Downloaded EPUB (16:21)</text>
  <text x="642" y="112" font-size="10.5" fill="#334155">2,749,529 B · 56 entries · cover.png 846,200 B</text>
  <text x="642" y="128" font-size="10.5" fill="#334155">first spine item coverpage · interior file</text>

  <line x1="274" y1="105" x2="626" y2="105" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 4"/>
  <text x="450" y="98" font-size="11" font-weight="700" fill="#0f766e" text-anchor="middle">6 of 6 lines match</text>

  <rect x="24" y="156" width="852" height="104" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="40" y="178" font-size="11" fill="#334155">1. ZIP entries <tspan font-weight="700" fill="#0f172a">56</tspan></text>
  <text x="40" y="196" font-size="11" fill="#334155">2. first spine item <tspan font-weight="700" fill="#0f172a">coverpage</tspan></text>
  <text x="40" y="214" font-size="11" fill="#334155">3. cover.png <tspan font-weight="700" fill="#0f172a">846,200 B · 2481×3508</tspan> — byte-identical to local cover_300.png</text>
  <text x="40" y="232" font-size="11" fill="#334155">4. ISBN <tspan font-weight="700" fill="#0f172a">urn:isbn:9791112427205</tspan> · 5. dc:date <tspan font-weight="700" fill="#0f172a">2026-12-28</tspan></text>
  <text x="40" y="250" font-size="11" fill="#334155">6. rights page copyright.xhtml: published 2026-12-28 · ISBN 979-11-12-42720-5 · copyright Song Chang-gi 2026</text>

  <text x="24" y="286" font-size="10.5" fill="#475569">The author checks whether the file Bookk passed through review is the same revision sent at 06:56:49.</text>
  <text x="24" y="300" font-size="10" fill="#64748b">Source: /author/reviews and Approval Check screens read 2026-12-30 16:09-16:23 KST · downloaded interior EPUB</text>
</svg>
<figcaption>Figure 2. Six lines compared between the downloaded interior EPUB and the file sent that morning.</figcaption>
</figure>

The file matched on all six lines. A screen that does the comparison for the author would have been convenient. Bookk returns the file, and the comparison is left to the author. In auditability terms, the Approval Check stage gives the author a chance to confirm the hash and the entry count. Skip opening the returned file, and the question of whether the approved file is the file you sent goes unanswered.

## Final Listing brought up a 4,900 won subscription modal, and I closed it

At 16:22:07 I pressed Final Listing. A confirmation dialog asked whether to continue with the current proof, and I pressed Confirm. Six seconds later, at 16:22:13, a browser alert appeared saying the book had been listed in the store and in the author's library and congratulating the author.

Right behind that alert came one more modal. It offered a regular subscription to a print-on-demand service at 4,900 won per month. I closed it and did not subscribe or pay anything. Two places in this flow sit next to money: the 10,000 won file replacement notice inside the Approval Check modal, and the 4,900 won monthly subscription right after the listing. I used neither. The only buttons pressed were Confirm and Close, and the spend was zero.

When an irreversible action ends in the same place a paid offer begins, the record of which button was pressed is worth keeping. That applies doubly if a browser automation is pressing the buttons. This is the point the phrase approval-gated side effects names: an action with side effects runs behind a separate approval, and a paid opt-in sits behind a different button than the one that completes the action. Nothing was charged in this run, and the spend stayed at zero won across all four stages.

At 16:22:19 I read the list again. Initial reviews had moved from 10 to 9, and distribution requests from 35 to 40. The tabs read `1 waiting · 0 in review · 4 rejected · 0 final check · 4 cancelled · 9 total`. The one waiting item was 726740, which I had submitted at 16:15. The same pattern appeared on December 18, when listing book 726735 moved initial reviews from 9 to 8 and distribution requests from 25 to 30. One listing frees one initial-review slot and fills five distribution slots.

## The store page opened and five distribution requests were filed

At 16:22:34 the distribution tab showed 40 requests in total: `9 checking · 20 processing · 1 rejected · 10 completed · 0 cancelled`. Five requests were new, all for book 757966, all in the checking state, all applied on 2026.12.30. The five names were Scon, BookCube, Millie's Library, Aladin and YES24.

Every new card carried the same notice. It said the book had been approved for listing on the Bookk store, that the external distribution sales request for that partner had been submitted, and that the review could take up to four weeks from the application date.

At 16:23:10 the Bookk integrated search returned one result for the title. At 16:23:18 the store page at `https://bookk.co.kr/bookStore/6b31f551de0a51805929fcda` loaded: ebook, list price 10,900 won, publication date 2026.12.28, ISBN 9791112427205, EPUB file size 2.62 MB. Because the session was the author's own account, the buy button area said the author cannot purchase their own book.

Store listing is visibility on one platform, and external distribution is a separate review after that. At 16:23 KST on December 30 all five were still in the checking state. The notice allows up to four weeks before a result appears.

<figure>
<svg viewBox="0 0 900 250" role="img" aria-label="Diagram: the four stages after approval on December 30. Stage one is review from December 28 to 30, three submissions and two rejections ending in approval at 14:10. Stage two is Approval Check at 16:21:36, downloading and comparing the interior EPUB. Stage three is Final Listing at 16:22:13, store visibility and closing a 4,900 won monthly subscription modal. Stage four is distribution requests at 16:22:34, five external partners filed automatically, in checking, up to four weeks. The store page went public at 16:23:18.">
  <rect x="0" y="0" width="900" height="250" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Three stages left after the approval email: 14:10 to 16:23, two hours thirteen minutes</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">Stages 2 and 3 wait for the author to press a button · all times KST</text>

  <rect x="24" y="70" width="200" height="112" rx="9" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>
  <text x="38" y="92" font-size="11.5" font-weight="700" fill="#0f172a">1. Review · Dec 28-30</text>
  <text x="38" y="110" font-size="10.5" fill="#334155">3 submissions, 2 rejections</text>
  <text x="38" y="128" font-size="10.5" fill="#334155">14:10 approved</text>
  <text x="38" y="146" font-size="10.5" fill="#334155">ISBN 9791112427205</text>
  <text x="38" y="164" font-size="10.5" fill="#64748b">Bookk review</text>

  <rect x="240" y="70" width="200" height="112" rx="9" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.4"/>
  <text x="254" y="92" font-size="11.5" font-weight="700" fill="#0f766e">2. Approval Check · 16:21:36</text>
  <text x="254" y="110" font-size="10.5" fill="#334155">button, then download interior</text>
  <text x="254" y="128" font-size="10.5" fill="#334155">2,749,529 B · 56 entries</text>
  <text x="254" y="146" font-size="10.5" fill="#334155">cover.png bytes equal</text>
  <text x="254" y="164" font-size="10.5" fill="#0f766e">author presses</text>

  <rect x="456" y="70" width="200" height="112" rx="9" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.4"/>
  <text x="470" y="92" font-size="11.5" font-weight="700" fill="#0f766e">3. Final Listing · 16:22:13</text>
  <text x="470" y="110" font-size="10.5" fill="#334155">store and library listing</text>
  <text x="470" y="128" font-size="10.5" fill="#334155">4,900 won modal, closed</text>
  <text x="470" y="146" font-size="10.5" fill="#334155">spend 0 won</text>
  <text x="470" y="164" font-size="10.5" fill="#0f766e">author presses</text>

  <rect x="672" y="70" width="204" height="112" rx="9" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>
  <text x="686" y="92" font-size="11.5" font-weight="700" fill="#0f172a">4. Distribution · 16:22:34</text>
  <text x="686" y="110" font-size="10.5" fill="#334155">5 external partners filed</text>
  <text x="686" y="128" font-size="10.5" fill="#334155">Scon, BookCube, Millie</text>
  <text x="686" y="146" font-size="10.5" fill="#334155">Aladin, YES24 · checking</text>
  <text x="686" y="164" font-size="10.5" fill="#64748b">up to 4 weeks</text>

  <text x="24" y="208" font-size="11" font-weight="700" fill="#0f172a">16:23:18 store page public: 10,900 won · published 2026.12.28 · EPUB 2.62 MB</text>
  <text x="24" y="228" font-size="10.5" fill="#475569">Initial reviews 10 to 9 · distribution requests 35 to 40 · next book 726740 submitted at 16:15 at zero cost</text>
  <text x="24" y="242" font-size="10" fill="#64748b">Source: /author/reviews and store page read 2026-12-30 16:09-16:23 KST (work/bookk-757966-20261230/screenshots/)</text>
</svg>
<figcaption>Figure 3. After the approval email, stages 2 and 3 wait for the author. Stage 4 is filed automatically right after the listing.</figcaption>
</figure>

## The next book had a two-week-old date, so I changed it and filed 726740

Once 757966 was approved, the concurrent review slot opened. At 16:15 the same day I submitted the next in line, 726740, titled in Korean *I Built 28 Services Alone* with a subtitle about three hours after work, an AI team lead and a server bill of zero won. It is an ebook in the IT professional category, list price 12,900 won, external distribution enabled, AI disclosure for cover and part of the body, copyright held.

The manuscript sitting in the draft library was the December 14 final version, 11.09 MB. Its colophon gave the publication date as December 14, 2026, which at submission time is older than two weeks. So `work/bookk-726740-20261230/build_pubdate.py` changed only the colophon date and `dc:date` to 2026-12-30, and I uploaded that EPUB2 in Step 2. It was 11.09 MB, only two entries changed (`colophon.xhtml` and `content.opf`), and epubcheck 5.4.0 reported 0/0/0. The upload screen showed 11,352 Kb and an upload-complete message. The December 10 revision (9.5 MB, publication date December 15) was older than the December 14 final and was not used.

The submission flow went from editing the draft card to Step 5 final check, ticking a confirmation of the list price, pressing Submit Book, agreeing to the final submission notice, and answering a confirmation dialog. The last screen said the five-step book registration had completed successfully. The author page then listed 726740 under 1 waiting item with a note that review takes two to three business days. No payment was taken for the submission.

Only one book per author can sit in the review queue. To keep the order straight, I put 726740 in at 16:15 first and pressed Approval Check and Final Listing for 757966 after that. One book remains in the queue: 726743, titled in Korean *AI Opened a 300-Year-Old Diary*, list price 11,900 won, uploaded December 14 at 10.71 MB. Once 726740 gets an approval or rejection, the same date change applies before submitting 726743.

## Values read across three screens after approval

| Item | Value | Where it was read |
|---|---|---|
| Book number | 757966 (742553 before resubmission) | author card, store URL |
| ISBN | 9791112427205 | rights page, store page |
| List price | 10,900 won | Approval Check modal, store page |
| `[Book Approved]` mail | 12-30 14:10 KST | Gmail thread `1a2c55bbd0ded7f6` |
| Approval Check | 16:21:36 · 2,749,529 B · 56 entries | Review the Final Submission File modal |
| Final Listing | 16:22:13 | listing alert, list shows 0 final check |
| Store page | 16:23:18 live · EPUB 2.62 MB | `bookk.co.kr/bookStore/6b31f551de0a51805929fcda` |
| External distribution | 5 partners checking · up to 4 weeks | distribution tab, 40 requests |
| Next book | 726740 · 12,900 won · 16:15 submitted · 0 won | `/author/reviews` 1 waiting |
| List movement | initial reviews 10 to 9 · distribution 35 to 40 | list at 16:22:19 |

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured</span>

Between 16:09 and 16:23 KST on December 30, 2026, I read the Bookk author page directly. At 16:09 the list was `0 waiting, 0 in review, 4 rejected, 1 final check, 4 cancelled, 9 total`, and the 757966 card was approved and in final check. At 16:21:36 the Approval Check modal returned an interior EPUB of 2,749,529 bytes; I confirmed 56 entries, `cover.png` at 846,200 bytes and 2481×3508, `cover.xhtml` at 614 bytes, `urn:isbn:9791112427205` and `dc:date` 2026-12-28. Final Listing finished at 16:22:13. At 16:22:19 the list moved initial reviews from 10 to 9 and distribution requests from 35 to 40. At 16:22:34 five distribution requests (Scon, BookCube, Millie's Library, Aladin, YES24) appeared as checking. At 16:23:10 search returned one result, and at 16:23:18 the store page returned 200 with a price of 10,900 won. Book 726740, submitted at 16:15, is an EPUB2 of 11.09 MB with colophon date and `dc:date` changed to 2026-12-30, epubcheck 5.4.0 at 0/0/0, and the cost of the submission was zero.

</aside>

## What is still unverified

Three results are still open. The review outcomes for the five external partners were all still in checking at 16:23 KST on December 30, with up to four weeks allowed. Book 726740 is waiting on a review that takes two to three business days. There are no sales figures yet, and 726743 has not been submitted.

Screenshots and procedures are kept in `work/bookk-757966-20261230/` (eight screenshots) and `work/bookk-726740-20261230/`. The downloaded interior file is stored in the downloads folder.

---

**References**

- Korean edition — The approval email arrived, so why was the book still not in the store?: https://changgi.archives.ai.kr/blog/posts/bookk-approval-final-listing.html
- Previous post — The Front Cover Was in the EPUB. Why Did the Review Say It Was Missing?: https://changgi.archives.ai.kr/blog/en/posts/bookk-cover-page-raster-300dpi.html
- Bookk store page: https://bookk.co.kr/bookStore/6b31f551de0a51805929fcda
- Bookk: https://bookk.co.kr
