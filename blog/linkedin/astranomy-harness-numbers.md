---
title: GPT-6 Astra Scored 74.8%. Did the Model Win, or the Harness?
slug: astranomy-harness-numbers
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/astranomy-harness-numbers.html
image: https://changgi.archives.ai.kr/blog/og/astranomy-en.png
status: drafted
generated_at: '2026-12-20T07:31:56+09:00'
---

A headline said OpenAI disbanded its robotics team because general models can now run robots. The number behind that claim is 74.8% on RoboLab-120. Read closely, it belongs to GPT-6 Astra inside a persistent Codex harness, not to the model alone.

The same model scored 66.3% without the harness. The 74.8% also came with 13.37 seconds per call, 30.9M tokens ($36.40) per successful episode, and five episodes per task: enough to show capability, not statistical significance.

What we built:
• Policy forms: Direct 66.3% (no history between calls), Agentic 74.8% (persistent Codex session with history and optional tools), Orchestrated 66.5% (Astra reviews Cosmos3-Nano proposals). Ranks 1–3 are the same model.
• What moved the score: full text and visual history reached 23/23 (100%) on a 23-task subset against 13/23 (56.5%) for visual history alone. Tools added 2.0 points; removing the explicit planning instruction scored higher (90.0% vs 86.0%).
• The monitor log: as an orchestrator Astra intervened on 14.5% of simulation steps across 4,254 blocks; 64.4% were grasp failures and 20.2% wrong target or plan. The paper says the statistical significance of the gaps is not established.

When a general model beats a specialized one, put the harness, latency, token cost and episode count next to the score. The same model can win or lose depending on the structure around it.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/astranomy-harness-numbers.html

#AIAgents #Robotics #Harness #Evaluation #GPT6Astra
