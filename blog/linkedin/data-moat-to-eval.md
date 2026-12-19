---
title: Does the Company With the Most Data Still Win?
slug: data-moat-to-eval
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/data-moat-to-eval.html
image: https://changgi.archives.ai.kr/blog/og/data-moat-en.png
status: drafted
generated_at: '2026-12-20T07:31:56+09:00'
---

“We have the most data, so we win, right?” A 40,000-demonstration scaling study, DROID's open 350 hours, π0.5's 104 locations and NVIDIA's Cosmos 3 all point the same way: volume is getting cheaper, and evaluation is what stays.

Owning the most robot data was the default moat. Then the scaling law said environments and objects matter more than demo count, DROID published 76,000 trajectories, and Cosmos 3 turned synthetic world generation and action prediction into an open model.

What we built:
• Diversity beats volume: arXiv 2410.18647 collected 40,000+ demonstrations and 15,000+ real rollouts. With 32 environments × 1 unique object × 50 demonstrations (1,600 total), policies reached about 90% success in new environments with unseen objects; four collectors did it in one afternoon.
• Open and synthetic data erode the lock-in: DROID spans 76k trajectories, 350 hours, 564 scenes, 86 tasks, 50 collectors and 12 months, and it is public. π0.5 improved as training locations went from 3 to 104. Cosmos 3 ships 64B/16B open omnimodels plus five synthetic datasets.
• Evaluation stays: RoboLab-120 has 120 tasks with 5 episodes each; Astranomy logged interventions on 14.5% of steps across 4,254 blocks. My trajectory-eval-harness demo separated a better comparison (Δ +0.2292, CI [+0.1042, +0.3333]) from a same-condition repeat (Δ 0, uncertain).

When data becomes abundant and open, the asset that compounds is a reusable evaluation: fixed conditions, repeat counts, failure reasons and an interval around every number.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/data-moat-to-eval.html

#RobotData #DataScaling #SyntheticData #Evaluation #AIAgents
