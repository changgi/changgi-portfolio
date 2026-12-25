---
title: If a Machine Proves the AI's Code, What Is Still Left to Trust?
slug: rattle-formal-verification
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/rattle-formal-verification.html
image: https://changgi.archives.ai.kr/blog/og/rattle-en.png
status: drafted
generated_at: '2026-12-25T09:15:40+09:00'
---

Anthropic released Rattle to prove AI-written code down to the bytes. What does the proof leave out?

On Dec 17 Anthropic posted Rattle, a Rust-like language whose functions carry requires and ensures contracts, checked by AnTT and carried to x86-64 bytes. Its README says research preview, not security audited. Same morning, our Z3 semantic diff ran 17 rules across 5 amendments in 0.43 to 0.71 seconds, and a 93-stage release gate closed at 1,827 tests.

👉 Where the chain turns into trust: the front end is trusted, AnTT is unverified, the x86/Linux model is tested and not proved, and build caches sit outside the proof. A proof protects what the contract says.

👉 What one amendment flips: ctr_20m (10M to 20M KRW) changed 3 of 17 rules. 9,000,000 KRW twice went alert to clear, a missed detection; 18,000,000 KRW twice went clear to alert. Three runs gave the same sha256, and 0 bytes left the machine.

👉 The gate behind it: Doc AI RAG Ops closed stage 93 at 08:29 with 1,827 total, 1,824 passed, 0 failed, 3 skipped, coverage 96.27%. A skip is not counted as a pass. NextSAST: 171 L1 rules, 1,581 collected tests, gate self-test 4 of 4.

Who signs the contract? A machine does not answer that.

🔗 Full post: https://changgi.archives.ai.kr/blog/en/posts/rattle-formal-verification.html
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/rattle-formal-verification.html
🔗 anthropics/rattle: https://github.com/anthropics/rattle

#FormalVerification #AIagents #Rattle #Z3 #ReleaseGates
