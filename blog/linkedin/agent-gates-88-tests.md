---
title: When an Agent Says 'Done', What Do You Check?
slug: agent-gates-88-tests
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/agent-gates-88-tests.html
image: https://changgi.archives.ai.kr/blog/og/agent-gates-en.png
status: drafted
generated_at: '2026-12-19T09:02:30+09:00'
---

After a workshop someone asks: “The agent says it's done. What do you actually check?” I turned Stanford's 19-lecture CS329Z into five deterministic gates and 88 tests.

An agent that says “done” gives you a sentence, not evidence. Long sessions lose their rules, a single average hides variance, an LLM judge favors position and length, split teams fail in patterns, and a document can instruct the agent to switch itself to auto mode.

What we built:
• Context: on a 4,000-token budget only 2 of 6 strategies passed all 8 gates. Masking alone loses the constraint anchor (CTX-3), compaction alone loses the file pointer (CTX-6); combined passed at 3,999 tokens and cut tokens 76.8% (353,377 → 82,016).
• Evals: the same 50% average gives pass@2 83.3% and pass^2 16.7% for one scenario and 50% / 50% for another. A position-biased judge picked the first slot 100% of the time; a length-biased judge favored long answers 79.2% (z 6.908); a noisy judge flipped 72.9% of repeats.
• Guardrails: one hidden HTML comment in a company notice hit 6 injection patterns (5 high, 1 medium). A bad config failed 7 of 12 rules, including approval order approve → validate → execute → deny_rules.

Write down what each gate measures, what fails it, and the number that proves it. “Done” becomes a checklist you can re-run, not a sentence you trust.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/agent-gates-88-tests.html

#AIAgents #Evals #Guardrails #LLMJudge #CS329Z
