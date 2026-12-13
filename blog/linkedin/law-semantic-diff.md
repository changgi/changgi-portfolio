---
title: 'What Falls Over When You Change a Rule: Finding Counterexamples with Z3 and
  Proving That Nothing Changed'
slug: law-semantic-diff
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/law-semantic-diff.html
image: https://changgi.archives.ai.kr/blog/og/lawdiff-en.png
status: drafted
generated_at: '2026-12-14T08:49:49+09:00'
---

Raise a reporting threshold and some transactions silently leave the monitored range. Nobody can name them from a sample.
So we asked a solver instead — and it answered twice: 'here is one' and 'there are none, and here is the proof'.

Changing one number in a regulation looks like a one-line edit. Underneath it sit dozens of detection rules, and no one can say which of them quietly stop firing at which input values. Sample testing shows what the sample happens to contain.

What we built:
• 16 detection rules against 5 amendments: raising the threshold from 10M to 20M won changed 3 rules, left 13 provably equivalent, and found 0 dead. The control amendment, which changes nothing, produced 0 changes on all 16.
• The verdict is decided by satisfiability of (old and not new) or (new and not old). Sat yields a boundary counterexample — 9,000,000 won twice goes from alert to normal, a detection gap. Unsat is a proof that no diverging input exists, not a failure to find one.
• Runs are deterministic: three repetitions produced byte-identical output (same sha256) in 0.62 to 0.93 seconds for the full preset set, because the solver decides the verdict while a boundary grid picks the counterexample.

The valuable answer is 'there are no such inputs, and here is the proof'. A sample can never reach it. And an amendment that changes nothing must produce zero changes — if it does not, the tool is measuring noise.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/law-semantic-diff.html

#FormalVerification #Z3 #PublicSectorAI #RecordsManagement #SMT
