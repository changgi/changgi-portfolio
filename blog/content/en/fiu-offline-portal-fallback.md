---
title: "When Screen Sharing Failed 44 Minutes Into a Live Class of 50 Civil Servants"
slug: fiu-offline-portal-fallback
lang: en
date: 2026-12-22
category: publicax
summary: "On December 21, 2026, I taught a two-hour generative AI workshop for 50 participants at Korea's Financial Intelligence Unit (FIU). At 14:44 KST, the government video conferencing client blocked live browser sharing. An offline 53-slide image-complete PPTX (66.3 MB, 6 embedded MP4 demos, 6 live harness captures) and an external web portal (kofiu.archives.ai.kr) kept the session running through a 15:03 quiz with 11 simultaneous answers."
dek: "In public-sector remote training, architecture is tested the moment the assumption that 'live browser sharing will work' breaks. Here is what failed at minute 44 of yesterday's FIU workshop and what kept 50 attendees moving."
tags: ["FIU", "Offline-first", "Air-gapped", "kofiu-harness", "Field-to-Product"]
og: /blog/og/fiu-fallback-en.png
pair: /blog/posts/fiu-offline-portal-fallback.html
brief:
  question: "How do you keep a hands-on AI workshop running when a government video client blocks live screen sharing mid-class?"
  answer: "Pair a 53-slide, 66.3 MB offline PPTX (6 embedded MP4s, 6 harness captures) with an external zero-byte browser portal (kofiu.archives.ai.kr) so 50 attendees can finish demos and quizzes without live sharing."
  audience:
    - "Instructors running AI workshops inside air-gapped networks"
    - "Field engineers turning deployment limits into product patterns"
    - "Speakers who want live demos that survive broken screen sharing"
  layers:
    - "L1 — 14:44 screen-share failure"
    - "L2 — 53-slide offline PPTX deck"
    - "L3 — Zero-byte portal and quiz"
hook: "Forty-four minutes into a live generative AI class for 50 civil servants at Korea's Financial Intelligence Unit, the government video conferencing client refused to share my browser screen. Here is the offline fallback architecture that kept the two-hour workshop intact."
linkedin_problem: "Public and financial-sector workshops routinely fail when presenters assume live browser demos will survive older video-conferencing clients, strict firewalls, and network isolation."
linkedin_points:
  - "Dual-track prep: alongside the 47-slide web deck, I built a 53-slide, 66.3 MB offline PPTX holding 41 full-bleed 1920x1080 captures, 6 live kofiu-harness screenshots, and 6 embedded MP4 demos (0.18 MB to 22.25 MB)."
  - "Zero-byte browser portal: when sharing failed at 14:44 KST, the organizer directed attendees to kofiu.archives.ai.kr/?lang=ko via QR and chat so they could run the client-side R1–R13 analyzer locally without sending files to any server."
  - "Verified completion: 50 unique attendees (49 learners plus instructor), 11 simultaneous quiz answers at 15:03 KST (correctly confirming 0-byte local processing), and self-paced portal practice recognized through 16:00 KST."
linkedin_lesson: "Live demos shine only when the network cooperates. Turning field constraints into a self-contained offline deck and a zero-byte client-side portal turns a potential cancellation into a repeatable delivery pattern."
hashtags: ["#FieldEngineering", "#PublicSectorAI", "#OfflineFirst", "#ZeroByteDLP", "#FIU"]
---

At 14:00 KST on December 21, 2026, I began a two-hour live remote workshop titled "Tailored Generative AI Capability Building for FIU" for Korea's Financial Intelligence Unit (FIU). Deduplicated chat attendance logs recorded 50 unique participants—49 civil servants across planning, analysis, policy, and virtual-asset inspection divisions plus myself as the instructor—connecting through the government's On-nara PC video conferencing system.

At 14:44 KST, 44 minutes into the session, the host posted a notice in chat: the On-nara client version was too old to support live web screen sharing, making browser demonstrations impossible. I tried sharing once more and asked, "Can you see my screen?" The reply came back immediately: "Not visible." Every live browser demo I had planned—multi-agency Excel lifecycle analysis and zero-byte PII masking—was suddenly cut off from the main feed.

Yet the class did not stall. At 15:03 KST, 11 attendees submitted simultaneous correct answers to the closing quiz, the main lecture wrapped at 15:07, and attendees continued hands-on portal practice for official training credit until 16:00. This post documents the exact numbers behind the fallback structure built the night before and the morning of the class.

## When live browser sharing failed, 53 offline slides took over

Most technical talks assume a presenter can keep a browser tab open and click through a live app. In public-sector and financial video conferencing, older client binaries, firewall rules, aggressive video compression, and dynamic DOM delays break that assumption without warning.

The night before the workshop, I set a hard rule: the entire two-hour curriculum had to survive inside a single offline file even if both internet access and web sharing failed mid-sentence. Alongside the 47-slide web deck (`lecture_deck.html`), I compiled an offline image-complete PPTX deck.

Rather than plain text bullets, the file packed 41 full-bleed 1920x1080 web-deck PNG captures, 6 live captures of `kofiu-harness` (slides 43 through 48), and 6 embedded MP4 demo videos (`media3` through `media8`: 12.94 MB, 22.25 MB, 16.25 MB, 1.04 MB, 0.24 MB, and 0.18 MB). The complete offline file weighed 66.3 MB across 53 slides (67.4 MB uncompressed), while the broadcast deck used 51 slides with 4 embedded video playback pages and 51 complete speaker-note scripts.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram: Dual-track fallback architecture used when On-nara screen sharing failed at 14:44 KST. Left block shows the 14:44 failure across 50 attendees. Center block shows the 53-slide 66.3 MB offline PPTX with 6 embedded MP4s and 6 harness captures. Right block shows the external kofiu.archives.ai.kr portal, QR code, and 15:03 quiz with 11 simultaneous responses.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Dual-Track Fallback Activated After 14:44 KST Screen-Share Failure (Dec 21, 2026)</text>
  <rect x="26" y="58" width="250" height="270" rx="10" fill="#fff1f2" stroke="#fda4af"/>
  <text x="44" y="88" font-size="13" font-weight="700" fill="#9f1239">1. Incident (14:44 KST)</text>
  <text x="44" y="114" font-size="12" fill="#334155">• Legacy On-nara client version</text>
  <text x="44" y="136" font-size="12" fill="#334155">• Live browser sharing blocked</text>
  <text x="44" y="158" font-size="12" fill="#334155">• 50 unique participants (49 learners)</text>
  <text x="44" y="180" font-size="12" fill="#334155">• 120-min slot (14:00–16:00 KST)</text>
  <rect x="44" y="210" width="214" height="96" rx="8" fill="#ffffff" stroke="#fecdd3"/>
  <text x="58" y="236" font-size="12" font-weight="700" fill="#be123c">Immediate Pivot</text>
  <text x="58" y="258" font-size="11.5" fill="#475569">Drop live browser tab →</text>
  <text x="58" y="278" font-size="11.5" fill="#475569">Embedded PPTX media + self-serve portal</text>

  <rect x="304" y="58" width="276" height="270" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="322" y="88" font-size="13" font-weight="700" fill="#1e40af">2. Offline PPTX (Instructor Feed)</text>
  <text x="322" y="114" font-size="12" fill="#334155">• 53 slides (66.3 MB) / 51 broadcast</text>
  <text x="322" y="136" font-size="12" fill="#334155">• 6 embedded MP4s (26s demo, 12s flow)</text>
  <text x="322" y="158" font-size="12" fill="#334155">• 6 live kofiu-harness screenshots</text>
  <text x="322" y="180" font-size="12" fill="#334155">• 53/53 speaker scripts (56-page PDF)</text>
  <rect x="322" y="210" width="240" height="96" rx="8" fill="#ffffff" stroke="#bfdbfe"/>
  <text x="336" y="236" font-size="12" font-weight="700" fill="#1d4ed8">Zero-Network Guarantee</text>
  <text x="336" y="258" font-size="11.5" fill="#475569">Shows exact 52 rows → 23 alerts</text>
  <text x="336" y="278" font-size="11.5" fill="#475569">without external screen-share</text>

  <rect x="608" y="58" width="266" height="270" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="626" y="88" font-size="13" font-weight="700" fill="#065f46">3. External Portal (Learner Side)</text>
  <text x="626" y="114" font-size="12" fill="#334155">• kofiu.archives.ai.kr/?lang=ko</text>
  <text x="626" y="136" font-size="12" fill="#334155">• Slide QR + chat URL announcements</text>
  <text x="626" y="158" font-size="12" fill="#334155">• 0-byte client-side R1–R13 analyzer</text>
  <text x="626" y="180" font-size="12" fill="#334155">• @lecture_qna + 11 quiz replies (15:03)</text>
  <rect x="626" y="210" width="230" height="96" rx="8" fill="#ffffff" stroke="#a7f3d0"/>
  <text x="640" y="236" font-size="12" font-weight="700" fill="#047857">Session Outcome</text>
  <text x="640" y="258" font-size="11.5" fill="#475569">Main talk ended 15:07 KST;</text>
  <text x="640" y="278" font-size="11.5" fill="#475569">portal practice credited until 16:00</text>
</svg>
</figure>

## Six live harness captures replaced the blocked browser demo

The most vulnerable part of any AI workshop is the live tool walkthrough. Telling 49 analysts that "uploading six agency Excel sheets flags 23 alerts out of 52 rows in 0.31 seconds" sounds abstract if they cannot see the interface.

Between 12:38 and 12:39 KST on the day of the lecture, I opened `kofiu.archives.ai.kr/harness` and captured six real states: the landing screen, the six-agency batch analysis (52 rows to 23 alerts), R1–R13 rule evaluation with an STR draft, before-and-after zero-byte PII masking, and the five-mission auto-grader passing 5/5 with verification code `KOFIU-5M-KC6W-5OOU`. Those six images went straight into slides 43 through 48.

<figure>
<img src="/blog/assets/fiu-harness-home.png" alt="Live capture of the kofiu-harness landing screen embedded on slide 43">
<figcaption>Slide 43: live capture of kofiu-harness taken at 12:38 KST on December 21 before the session started.</figcaption>
</figure>

<figure>
<img src="/blog/assets/fiu-harness-6agencies.png" alt="Six-agency Excel batch analysis showing 23 alerts from 52 rows embedded on slide 44">
<figcaption>Slide 44: six-agency Excel batch analysis (52 rows to 23 alerts). Paired with an embedded 26-second MP4 walkthrough on slide 37, this replaced live screen sharing after 14:44 KST.</figcaption>
</figure>

Because the 26-second harness walkthrough (slide 37) and 12-second fund-lifecycle animation (slide 40) lived inside `ppt/media/`, the presenter machine could play every step locally with zero outbound network dependency.

## A zero-byte external portal opened hands-on practice for learners

While the offline deck carried the visual narrative, the organizer pivoted learners to self-serve practice. In chat, she instructed staff to open the portal directly on external networks and click through the modules. We posted `https://kofiu.archives.ai.kr/?lang=ko` and its QR code at 15:04 and again at 15:15 KST.

What made direct external-network access viable for financial intelligence staff was the client-side execution boundary. The analyzer inside `kofiu-harness` never uploads uploaded spreadsheets or pasted text to an external LLM API. Browser `FileReader` and local R1–R13 rules (covering 63 articles across 7 financial laws) execute strictly inside browser memory.

| Layer | Offline PPTX Deck | External Web Portal (`kofiu.archives.ai.kr`) |
|---|---|---|
| Primary role | Keep instructor feed intact when sharing fails | Let attendees run 5 missions directly |
| Package size | 53 slides (51 broadcast) · 66.3 MB · 6 MP4s | 47-slide web deck · 12 prompts · harness · FAQ |
| Data boundary | Single local file, 0 outbound requests | 0-byte local browser processing |
| Live pivot | Activated immediately at 14:44 KST | Announced at 15:04 & 15:15; credited until 16:00 |

For regulated civil servants, the first question is always whether pasted data leaves the agency. When Quiz Question 3 asked whether the analyzer sends files to a server, all 11 respondents at 15:03 KST simultaneously chose "No, it does not send anything"—confirming that the zero-byte boundary was understood in practice, not just in theory.

## Fifty-six pages of script and 38 spelled-out acronyms locked the baseline

Technical resilience alone does not save a workshop if the pacing loses non-specialists. That morning, I revised the speaker script eight times to enforce a beginner-friendly baseline for civil servants: start from the big picture, spell out every acronym on first appearance, and keep the main talk within 75 minutes so 45 minutes remained for Q&A.

The resulting 56-page speaker script PDF (155 KB Markdown source) gave all 53 slides a four-part structure—big picture, core concept, detailed script, and one-line takeaway—plus 38 spelled-out acronyms (`AI`, `LLM`, `MCP`, `API`, `STR`, `CTR`, `CDD`, `EDD`, `FIU`, `AML`, `VASP`, `RBA`, `PII`, and more) with a dedicated appendix table.

```text
[Slide 44/53 · 2 min · 14:15] Six Agency Excels at Once — 52 Rows to 23 Alerts
■ Big Picture: Upload six agency spreadsheets at once and narrow 52 rows to 23 alerts.
■ Core Concept: STR (Suspicious Transaction Report) evidence stays linked to source rows.
■ Script: Even if screen sharing is blocked, the table on the right shows which R1–R13 rule fired.
■ One-Line Takeaway: AI does not replace judgment; it narrows the 23 rows a human must read first.
```

At 13:20 KST—40 minutes before start time—I also caught an outdated leaderboard capture on slide 7, replaced `ppt/media/image2.png` with a fresh 00:17 KST measurement (`1,448` top score, `GPT-6.3 Astra (Max) 1,396`, `Opus 5.5 1,378`), re-verified ZIP integrity (`testzip()`), and updated the broadcast file.

## Turning field failures into a pre-flight checklist

Yesterday's session reinforced a simple rule for public-sector engineering: never bet a live class on three fragile assumptions—that screen sharing will work, that network speed will hold, or that attendees share your vocabulary. Every constraint discovered in the field belongs in a repeatable checklist:

- **Self-contained offline fallback**: pack every critical demo as embedded MP4s and live captures inside one PPTX (66.3 MB in this run).
- **Dual delivery channel**: pair the presenter deck with a static web portal URL and QR code that learners can open independently.
- **Zero-byte client boundary**: run hands-on analyzers locally in the browser so security rules do not block participation.

Live demos look effortless when the network cooperates. When screen sharing died 44 minutes into a class of 50, what kept the workshop alive was six pre-baked captures, six embedded videos, and a zero-byte browser portal.

---

**References**

- [FIU Generative AI Workshop Portal (`kofiu.archives.ai.kr`)](https://kofiu.archives.ai.kr/)
- [kofiu-harness Repository (`changgi/kofiu-harness`)](https://github.com/changgi/kofiu-harness)
- [Live Lecture Q&A Board (`qna.archives.ai.kr`)](https://qna.archives.ai.kr/)
- [Chang-gi Song Portfolio & Archives](https://changgi.archives.ai.kr/)
