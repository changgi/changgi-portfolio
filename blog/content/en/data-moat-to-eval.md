---
title: "Does the Company With the Most Data Still Win?"
slug: data-moat-to-eval
lang: en
date: 2026-12-20
category: architecture
summary: "A 40,000-demonstration scaling study found environment and object diversity matter more than demo count. DROID opened 350 hours across 564 scenes; π0.5 improved from 3 to 104 training locations; NVIDIA's Cosmos 3 turns generation and action prediction into one open model. What remains as a moat is evaluation, measured again with my trajectory-eval-harness."
dek: "On December 20, 2026 I read the primary sources directly: arXiv 2410.18647, the DROID dataset page, the π0.5 paper, NVIDIA's Cosmos 3 announcement and the Astranomy project page. I also reran the comparison verdict and audit values from my own tools that same day."
tags: ["Robot Data", "Data Scaling", "Synthetic Data", "Evaluation", "Harness"]
og: /blog/og/data-moat-en.png
pair: /blog/posts/data-moat-to-eval.html
brief:
  question: "Is “we own the most robot data” still a moat?"
  answer: "Diversity comes first. A 40,000-demo study found power-law gains from environments and objects; DROID opened 350 hours over 564 scenes; π0.5 went from 3 to 104 locations. Synthetic data and evaluation harnesses remain."
  audience:
    - "Leaders weighing robot and AI data strategy"
    - "Engineers building benchmarks and evaluation harnesses"
    - "Readers asking what synthetic data can and cannot replace"
  layers:
    - "L1 — Variety over volume"
    - "L2 — Open and synthetic data"
    - "L3 — Remaining moat: evaluation"
hook: "“We have the most data, so we win, right?” A 40,000-demonstration scaling study, DROID's open 350 hours, π0.5's 104 locations and NVIDIA's Cosmos 3 all point the same way: volume is getting cheaper, and evaluation is what stays."
linkedin_problem: "Owning the most robot data was the default moat. Then the scaling law said environments and objects matter more than demo count, DROID published 76,000 trajectories, and Cosmos 3 turned synthetic world generation and action prediction into an open model."
linkedin_points:
  - "Diversity beats volume: arXiv 2410.18647 collected 40,000+ demonstrations and 15,000+ real rollouts. With 32 environments × 1 unique object × 50 demonstrations (1,600 total), policies reached about 90% success in new environments with unseen objects; four collectors did it in one afternoon."
  - "Open and synthetic data erode the lock-in: DROID spans 76k trajectories, 350 hours, 564 scenes, 86 tasks, 50 collectors and 12 months, and it is public. π0.5 improved as training locations went from 3 to 104. Cosmos 3 ships 64B/16B open omnimodels plus five synthetic datasets."
  - "Evaluation stays: RoboLab-120 has 120 tasks with 5 episodes each; Astranomy logged interventions on 14.5% of steps across 4,254 blocks. My trajectory-eval-harness demo separated a better comparison (Δ +0.2292, CI [+0.1042, +0.3333]) from a same-condition repeat (Δ 0, uncertain)."
linkedin_lesson: "When data becomes abundant and open, the asset that compounds is a reusable evaluation: fixed conditions, repeat counts, failure reasons and an interval around every number."
hashtags: ["#RobotData", "#DataScaling", "#SyntheticData", "#Evaluation", "#AIAgents"]
---

“We have the most data, so we win, right?” That question comes up often in the field. On December 20 I opened four primary sources on robot learning data and read them directly: arXiv 2410.18647 on data scaling laws, the DROID dataset that released 350 hours, π0.5 with its location-count experiment, and NVIDIA's Cosmos 3 announcement on synthetic data.

Read side by side, the data moat does not stay in one place. This piece follows the numbers that show where collecting and owning lots of data gets weaker, and what remains as an asset after that. At the end it adds values I reran that same day with my own comparison and audit tools.

## A 40,000-demonstration study put environment count before demo count

arXiv 2410.18647, “Data Scaling Laws in Imitation Learning for Robotic Manipulation,” is by Fanqi Lin, Yingdong Hu, Pingyue Sheng, Chuan Wen, Jiacheng You and Yang Gao at Tsinghua University, Shanghai Qi Zhi Institute and Shanghai AI Laboratory. Version 1 went up on October 24, 2024 and v4 on June 26, 2026. The project page lists it as an ICLR 2025 Oral presentation.

The study covers more than 40,000 demonstrations and more than 15,000 real-world robot rollouts. Demonstrations were collected with hand-held UMI grippers and modeled with Diffusion Policy. The authors analyze Pour Water and Mouse Arrangement as case studies, then validate a proposed collection strategy on Fold Towels and Unplug Charger.

Three findings: generalization to new objects, new environments and environment-object pairs follows a roughly power-law relationship with the number of training environments, objects and pairs. Increasing environment and object diversity beats increasing the absolute number of demonstrations. Once the number of demonstrations per environment or object passes a threshold, adding more has minimal effect.

| What was measured | What the paper found |
|---|---|
| What the gain scales on | Generalization follows a power law in training environments, objects and environment-object pairs |
| Number of demonstrations | Weaker effect than environment and object diversity; past a threshold, extra demonstrations have little effect |
| Efficient allocation | 32 environments × 1 unique object each × 50 demonstrations → 90% success in new environments and new objects |
| Collection cost | Four collectors in one afternoon → two new tasks at about 90% success in 8 new environments and objects |

The study targets single-task policies. The authors state that task-level generalization is out of scope at this stage.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram: two ways to place 1,600 demonstrations. All 1,600 in one environment has little return past a threshold. 32 environments with one object each and 50 demonstrations reached about 90 percent success in new environments with unseen objects.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Two ways to place 1,600 demonstrations — the collection strategy proposed</text>

  <rect x="26" y="56" width="400" height="220" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="84" font-size="14" font-weight="700" fill="#0f172a">All 1,600 in one environment</text>
  <rect x="44" y="102" width="364" height="18" rx="3" fill="#cbd5e1"/>
  <rect x="44" y="126" width="364" height="18" rx="3" fill="#cbd5e1"/>
  <rect x="44" y="150" width="364" height="18" rx="3" fill="#cbd5e1"/>
  <rect x="44" y="174" width="364" height="18" rx="3" fill="#cbd5e1"/>
  <text x="44" y="222" font-size="11.5" fill="#475569">Past the threshold, extra demonstrations have little effect</text>
  <text x="44" y="244" font-size="11.5" fill="#475569">Generalization to new scenes must be measured separately</text>

  <rect x="474" y="56" width="400" height="220" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <text x="492" y="84" font-size="14" font-weight="700" fill="#0f172a">32 environments × 1 object × 50 demos</text>
  <rect x="492" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="538" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="584" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="630" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="676" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="722" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="768" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="814" y="102" width="42" height="18" rx="3" fill="#b45309"/>
  <rect x="492" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="538" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="584" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="630" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="676" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="722" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="768" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <rect x="814" y="126" width="42" height="18" rx="3" fill="#d97706"/>
  <text x="492" y="196" font-size="26" font-weight="700" fill="#b45309">90%</text>
  <text x="492" y="222" font-size="11.5" fill="#475569">Success in new environments and on new objects</text>
  <text x="492" y="244" font-size="11.5" fill="#475569">Total demonstrations: the same 1,600 as on the left</text>

  <rect x="26" y="292" width="848" height="46" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="320" font-size="11.5" fill="#c9d5e1">40,000+ demonstrations · 15,000+ real rollouts · hand-held UMI grippers · Diffusion Policy · single-task policies</text>
</svg>
<figcaption>Figure 1. The paper concludes that environment and object diversity matter more than demonstration count and proposes 32 environments with one unique object and 50 demonstrations each (1,600 total). The left panel is a schematic showing the same 1,600 placed in one environment for comparison.</figcaption>
</figure>

## DROID collected 350 hours with 50 people over 12 months and published it

DROID (Distributed Robot Interaction Dataset) holds 76,000 demonstration trajectories and 350 hours of interaction data, collected across 564 scenes and 86 tasks by 50 data collectors in North America, Asia and Europe over 12 months. The site lists 13 institutions and 1,417 camera viewpoints with intrinsic and extrinsic stereo calibration.

| Item | DROID official page |
|---|---|
| Demonstration trajectories | 76,000 |
| Interaction data | 350 hours |
| Scenes | 564 |
| Tasks | 86 |
| Data collectors | 50 (North America, Asia, Europe) |
| Institutions | 13 |
| Collection period | 12 months |
| Camera viewpoints | 1,417 |

The DROID team open-sourced the full dataset, policy training code and a hardware setup guide. In its experiments, co-training with DROID beat the next best method by 22 percentage points absolute in distribution and 17 points out of distribution. The 1,417 camera viewpoints make the point that this is a different kind of data from many demos shot in one good scene.

The published DROID became a base for other work. The RoboLab paper evaluates only policies trained on real-world DROID data, and Cosmos3-Nano-Policy in Astranomy's monitor experiment is a WAM fine-tuned on DROID. The asset built by 13 institutions over 12 months became a download that anyone can take.

## From 3 locations to 104, performance followed

π0.5 is the VLA model Physical Intelligence posted to arXiv (2504.16054) on April 22, 2025. Its feature is co-training across heterogeneous sources. About 400 hours of data collected with mobile manipulators in around 100 real home environments sit alongside data from other robots, lab tasks, semantic subtask prediction, human language instructions and web data.

Per the paper, the overwhelming majority of training examples in the first training phase (97.6%) do not come from mobile manipulators performing household tasks. The rest comes from those other sources.

The location-scaling experiment stands out. The authors split mobile manipulation data by training location into 3,12,22,53,82 and 104 places, trained on each, and evaluated in mock home environments not seen in training. Training steps were fixed at 40k so each model saw the same number of unique samples. The paper says performance on the test tasks generally improves with more training locations, and the 104-location model matched a control trained directly on data from the test homes.

In Astranomy's RoboLab-120 zero-shot evaluation, the same π0.5 scored 28.0% (score 43.4). That is a different benchmark and a different robot, so the two numbers are not a like-for-like comparison. Still, the gap between that specialized policy and the 74.8% of a general model inside a harness is wide.

## Synthetic data arrives to relieve the collection bottleneck

Cosmos 3 was announced at NVIDIA GTC Taipei on May 31, 2026 (June 1 in Korea). NVIDIA's press release describes it as an open world foundation model for physical AI built on a mixture-of-transformers architecture that combines vision reasoning, world generation and action prediction in one system. It natively understands and generates text, images, video, ambient sound and actions.

By the Hugging Face blog, the line-up is Super at 64B parameters (a 32B reasoner plus a 32B generator) and Nano at 16B (8B plus 8B). The press release says it was trained on billions of samples across text, image, video, sound and action trajectories. Suggested uses include a vision language model, a world model that simulates environments and a backbone for world action models.

Synthetic data came out with the model. Five synthetic dataset collections are on Hugging Face: Embodied-Robot-Scenes, Physical-Interaction-Scenes, Digital-Human-Scenes, Autonomous-Driving-Scenarios and Warehouse-Operations-Scenes. NVIDIA also announced the Cosmos Coalition with Agile Robots, Black Forest Labs, Generalist, LTX, Runway and Skild AI.

How far synthetic data can stand in for collection is still open. In the same period, the Astranomy table lists Cosmos3-Nano-Policy at 36.8% success on RoboLab-120 (score 51.9). The open WAM fine-tuned on DROID trails Lakeside, the top specialized reference at 51.0%, and sits 38.0 points below the general-model Agentic policy at 74.8%. NVIDIA's blog says a post-trained Cosmos 3 Nano policy leads RoboLab; I did not confirm which report is newer, because the Astranomy table is dated October 14, 2026 and the conditions may differ.

## When data is open and synthetic, the asset that remains is evaluation

Set the four sources side by side and they line up. A law from 40,000 demonstrations says environment count matters more than demonstration count. DROID's 350 hours are public. Synthetic data tools ship as open models. Collecting lots of data is still expensive, yet the time you can keep it locked up is getting shorter.

The moat then concentrates in three places. First, a collection network for environment and object diversity that is expensive to copy: the paper says four collectors can reach about 90% success in new environments and objects for two new tasks in one afternoon. Second, a synthetic data pipeline: a single model that couples generation and action prediction like Cosmos 3 lowers the cost of producing data. Third, evaluation.

Evaluation is a bundle of tasks, conditions, repeat counts and a verdict rule. RoboLab-120 splits 120 pick-and-place tasks into 65 simple, 38 moderate and 18 complex, across 44 relational, 91 visual and 36 procedural competency axes. The RoboLab paper (arXiv 2604.09860 v4) restricts evaluation to policies trained on real-world DROID data and runs five episodes per policy. It reports benchmark-level correlation between RoboLab-120 scores and real-world benchmarks.

Astranomy records its protocol even more tightly: 15 Hz control, simulation paused during inference, three views at 384×216, medium reasoning effort, an 8,192 completion-token cap per call, fixed seeds 0–4 and five episodes per task. Writing those conditions down lets the next study measure with the same ruler. Its classification of 4,254 intervention blocks is also an evaluation item for where a monitor steps in.

A claim like “our evaluation knows which failures it catches and which it misses” sits closer to a moat than “we collected the most data.” The side that has the conditions behind each number, the repeat count and the taxonomy of failures sees the next improvement first.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="Diagram: where the data moat moves. Yesterday's moat is lots of collected data, private ownership and repeated collection in one environment. What weakened it: diversity beats volume in a 40,000-demo study, DROID 350 hours is public, Cosmos 3 synthetic data is public, and π0.5 scales from 3 to 104 locations. What remains: a diversity collection network, a synthetic data pipeline, and an evaluation and verification harness.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Where the data moat moves</text>

  <rect x="26" y="56" width="250" height="286" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="84" font-size="10" letter-spacing="1" fill="#64748b">YESTERDAY'S MOAT</text>
  <text x="44" y="116" font-size="14" font-weight="700" fill="#0f172a">Lots of collected data</text>
  <text x="44" y="140" font-size="11.5" fill="#475569">Private ownership</text>
  <text x="44" y="162" font-size="11.5" fill="#475569">Repeated collection in one scene</text>
  <text x="44" y="212" font-size="11" fill="#64748b">Built on the assumption that</text>
  <text x="44" y="230" font-size="11" fill="#64748b">more demos win</text>

  <path d="M284 199 H310" stroke="#b45309" stroke-width="2"/>
  <path d="M304 192 l8 7 -8 7z" fill="#b45309"/>

  <rect x="322" y="56" width="250" height="286" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="340" y="84" font-size="10" letter-spacing="1" fill="#64748b">WHAT WEAKENED IT</text>
  <text x="340" y="116" font-size="12" font-weight="700" fill="#0f172a">Diversity beats volume</text>
  <text x="340" y="136" font-size="10.5" fill="#475569">40,000 demos · power-law gain</text>
  <text x="340" y="166" font-size="12" font-weight="700" fill="#0f172a">DROID is public</text>
  <text x="340" y="186" font-size="10.5" fill="#475569">76k trajectories · 350 h · 564 scenes</text>
  <text x="340" y="216" font-size="12" font-weight="700" fill="#0f172a">Cosmos 3 synthetic data</text>
  <text x="340" y="236" font-size="10.5" fill="#475569">open model · 5 dataset collections</text>
  <text x="340" y="266" font-size="12" font-weight="700" fill="#0f172a">π0.5 location scaling</text>
  <text x="340" y="286" font-size="10.5" fill="#475569">3 → 104 locations · performance up</text>

  <path d="M580 199 H606" stroke="#b45309" stroke-width="2"/>
  <path d="M600 192 l8 7 -8 7z" fill="#b45309"/>

  <rect x="618" y="56" width="256" height="286" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <text x="636" y="84" font-size="10" letter-spacing="1" fill="#b45309">WHAT REMAINS</text>
  <text x="636" y="116" font-size="12.5" font-weight="700" fill="#0f172a">① Diversity collection network</text>
  <text x="636" y="136" font-size="10.5" fill="#475569">4 people · one afternoon · 8 new envs 90%</text>
  <text x="636" y="166" font-size="12.5" font-weight="700" fill="#0f172a">② Synthetic data pipeline</text>
  <text x="636" y="186" font-size="10.5" fill="#475569">Cosmos 3 Super 64B · Nano 16B</text>
  <text x="636" y="216" font-size="12.5" font-weight="700" fill="#0f172a">③ Evaluation harness</text>
  <text x="636" y="236" font-size="10.5" fill="#475569">RoboLab-120 · TE-1~TE-10</text>
  <text x="636" y="286" font-size="10.5" fill="#64748b">Conditions, repeats, verdict rules:</text>
  <text x="636" y="304" font-size="10.5" fill="#64748b">whoever holds them sees gains first</text>

  <rect x="26" y="358" width="848" height="40" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="383" font-size="11" fill="#c9d5e1">DROID is public · synthetic data is public · what remains is evaluation and a verification harness</text>
</svg>
<figcaption>Figure 2. How the data moat moves from ownership toward evaluation. The four sources in the middle panel weaken the assumptions on the left, and three assets remain on the right.</figcaption>
</figure>

## What my evaluate → trace → fork → compare → audit tools measured today

My tools ask the same question. On the morning of December 20 I reran trajectory-eval-harness 1.0.0 and prompt-craft-kit 1.2.0 from ai-dev-toolkit 3.73.0 (commit e03e791).

trajectory-eval-harness re-creates the Evaluate → Trace → Fork loop, Repeat-Noise separation and Cost-per-Success audit of a2sys Agent Studio v0.1.0 using only the Python standard library. It has five commands (record, trace, fork, compare, audit) and gates TE-1 to TE-10.

`bash skills/trajectory-eval-harness/verify.sh` passed 40 unit tests, passed 9 of 9 artifacts under the 10 gates, caught 12 of 12 broken copies and reported zero doctor problems. Its comparisons require at least 5 repeats, 10,000 bootstrap resamples, seed 294 and a 95% interval.

| Item | Run on December 20, 2026 |
|---|---|
| compare better | delta +0.2292 · 95% interval [+0.1042, +0.3333] · verdict better |
| attribution | single_axis:agent_options (one of five axes differs) |
| task classes | fixed 3 · improved 1 · regressed 1 · same_pass 2 · same_flaky 1 · broken 0 |
| compare noise (same conditions repeated) | delta 0 · interval [−0.125, +0.104] · verdict uncertain |
| fork | 2 fixed (append_user_message Δllm_calls −1, edit_tool_result Δllm_calls −2) |
| audit | 4 trials · 2 resolved · $0.01600625 per success · failed spend $0.0181375 of $0.0320125 (56.7%) |
| gates | TE-1 to TE-10 · weights sum 100 · 9/9 artifacts PASS |

<!--code:work/teh-demo-1220/audit/audit.json (excerpt)-->
```json
{
  "summary": {
    "trials": 4,
    "resolved": 2,
    "success_rate": 0.5,
    "total_cost_usd": 0.0320125,
    "cost_per_success": 0.01600625,
    "duration_per_success_ms": 13922.5,
    "steps_per_success": 8.5,
    "tool_calls_per_success": 8.5,
    "cost_of_failed": 0.0181375,
    "total_prompt_tokens": 37150,
    "total_completion_tokens": 1280,
    "total_cached_tokens": 24200,
    "top_cost_trace_id": "t-improved-001",
    "top_cost_usd": 0.011175
  }
}
```

prompt-craft-kit 1.2.0 passed 50 unit tests, 30 library builds and 11 pipelines received PASS (100 points) under PC-1 to PC-17, and the gates caught 17 of 17 broken copies. It has 22 presets and 17 gates. The [five CS329Z gates and 88 tests](https://changgi.archives.ai.kr/blog/en/posts/agent-gates-88-tests.html) I published on December 19 sit in the same place.

These values come from the tool checking itself on the sample-fix-git taskset and four synthetic traces, not from production data. The procedure is the same. Rerunning the same conditions to see whether delta 0 lands in an interval that includes zero, and checking whether an apparent improvement sits outside the noise, is part of the evaluation.

## What I could not confirm and how far these numbers reach

Some values were left out because I could not confirm them. A planning note mentioned “52 buildings” for DROID, which I did not find on the official page. I used only the scene count of 564, 86 tasks, 50 collectors, 13 institutions, 76,000 demonstrations, 350 hours and 1,417 camera viewpoints.

The data scaling law comes from single-task policies with hand-held UMI grippers and Diffusion Policy. I did not extend it to generalist VLAs or multitask models. The four tasks are Pour Water, Mouse Arrangement, Fold Towels and Unplug Charger.

For π0.5's location experiment I quoted the qualitative trend the paper reports, that performance generally improves with more training locations. I did not read exact per-bar values from Figures 8 and 9, so none appear here. Synthetic data is described from NVIDIA's announcement; I did not generate any and measure its performance. The 36.8% for Cosmos3-Nano-Policy comes from Astranomy's zero-shot run on the DROID robot with five episodes per task.

The values from my tools are synthetic demo output. They pin the harness itself and say nothing about the performance of an agent or a model.

<aside class="callout" markdown="1">
<span class="callout__label">Links</span>

- arXiv 2410.18647, Data Scaling Laws in Imitation Learning for Robotic Manipulation — https://arxiv.org/abs/2410.18647
- Data Scaling Laws project page — https://data-scaling-laws.github.io/
- DROID dataset — https://droid-dataset.github.io/
- DROID paper (arXiv 2403.12945) — https://arxiv.org/abs/2403.12945
- π0.5 (arXiv 2504.16054) — https://arxiv.org/abs/2504.16054
- π0.5 blog (April 22, 2025) — https://www.pi.website/blog/pi05
- NVIDIA Cosmos 3 press release — https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-3-the-open-frontier-foundation-model-for-physical-ai
- Hugging Face Cosmos 3 — https://huggingface.co/blog/nvidia/cosmos-3-for-physical-ai
- Astranomy project page — https://research.nvidia.com/labs/srl/projects/astranomy/
- RoboLab paper (arXiv 2604.09860) — https://arxiv.org/abs/2604.09860

The two skills live in the private `ai-dev-toolkit` repository at 3.73.0 (commit `e03e791`). The address goes in here once the repository can be made public.
</aside>

*The external figures in this piece were confirmed directly from arXiv, the DROID page, the π0.5 paper, NVIDIA's announcement and the Astranomy project page on December 20, 2026. The tool figures come from running verify.sh and demo that same day. Gates and reports change with the code, so check the originals for current values before citing them.*
