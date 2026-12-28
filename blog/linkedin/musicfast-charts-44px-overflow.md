---
title: The Charts Page Fits at 1280 px. Why Does It Overflow by 44 px on a 390 px
  iPhone?
slug: musicfast-charts-44px-overflow
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/musicfast-charts-44px-overflow.html
image: https://changgi.archives.ai.kr/blog/og/musicfast-overflow-en.png
status: drafted
generated_at: '2026-12-28T09:39:27+09:00'
---

At 1280 px the MusicFast charts page overflows by 0 px. At 390 px it runs 44 px wide: scrollWidth 434 against clientWidth 390.

A filter form in a single-column CSS grid kept min-width: auto on its selects. The widest option is 39 characters long, so the grid column grew to 401 px inside a 358 px card.

What we built:
• Measured with Playwright Chromium at 390x844, iPhone UA: / and /pricing stay at 390, /charts reaches 434, console errors 0. At 1280 px all three sit at 1280.
• Three selects compute min-width auto and max-width none; widths are 401, 401, 401 and 114 px, dragging the input and sort row to 401 px (x=33 to 434). Of 29 elements past 390 px, 24 are chips inside an overflow-x-auto rail.
• Injected in the browser only: a min-width 0 rule on the form children plus width 100% on select and input brings scrollWidth to 390, 0 elements past it, selects to 324/324/324/270. Not deployed: main already carries an unreleased /license page.

A layout bug is a code change; a deploy is a publication decision. Keep them in separate commits so a three-line CSS fix cannot ship a page nobody approved.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/musicfast-charts-44px-overflow.html

#CSSGrid #TailwindCSS #Playwright #ResponsiveDesign #NextJS
