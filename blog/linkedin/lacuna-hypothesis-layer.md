---
title: 'Never Fill the Gap: An Evidence Layer for 756 Damaged Characters in Classical
  Documents'
slug: lacuna-hypothesis-layer
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/lacuna-hypothesis-layer.html
image: https://changgi.archives.ai.kr/blog/og/lacuna-en.png
status: drafted
generated_at: '2026-12-13T08:47:08+09:00'
---

There are 756 places in our document corpus where the paper simply is not there anymore.
We built a tool that guesses at them — and refuses to guess at half.

Digitised classical documents keep their damage: a square placeholder where a character was lost. The tempting product feature is 'AI fills the blanks'. In an exhibition label, one wrong character renames an artefact.

What we built:
• 756 gap positions across 179 documents. Candidates for 373 (49%), and only 15 of those reach high confidence. The remaining 383 return empty with one of six reason codes.
• Ten evidence channels and 86 rules, of which only 35 fire on this corpus: structural date rules 104, corpus cross-matches 82, in-document cross-checks 19, idioms 12, translation checks 10, citations 0.
• A Python engine and a JavaScript engine produce identical output on all 808 gap positions, compared field by field — character, score, confidence, rule, source document.

The most useful output is the silence: 'front and back contain 9 Hangul syllables and 0 Hanja — this is a Korean letter, so Hanja candidates make no sense'. A reason code tells a curator what to do next; a plausible guess tells them nothing.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/lacuna-hypothesis-layer.html

#MCP #DigitalHumanities #Archives #AIAgents #DataIntegrity
