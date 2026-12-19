---
title: "GPT-6 Astra Scored 74.8%. Did the Model Win, or the Harness?"
slug: astranomy-harness-numbers
lang: en
date: 2026-12-20
category: agents
summary: "On NVIDIA's RoboLab-120 table, the 74.8% belongs to Agentic Policy, not to the model alone. The same GPT-6 Astra scored 66.3% without a harness. The bill was 13.37 seconds per call, 30.9M tokens ($36.40) per successful episode, and five episodes per task. As a monitor, Astra intervened on 14.5% of steps and 64.4% of interventions were grasp failures."
dek: "The number most quoted after Fortune's November 13 story on OpenAI's robotics team came from NVIDIA Seattle Robotics Lab's Astranomy (October 14, 2026). I reread the tables, footnotes and limitations section to pull out the figures the headline left out."
tags: ["AI Agents", "Harness", "Robotics", "Evaluation", "GPT-6 Astra"]
og: /blog/og/astranomy-en.png
pair: /blog/posts/astranomy-harness-numbers.html
brief:
  question: "When a general model beats specialized robot policies, what numbers are missing from the headline?"
  answer: "The 74.8% came from GPT-6 Astra inside a persistent Codex harness. Without it the same model scored 66.3%. The bill: 13.37 s per call, 30.9M tokens ($36.40) per successful episode, five episodes per task."
  audience:
    - "Engineers evaluating agent and robot policies"
    - "Developers weighing monitor patterns and harness design"
    - "Readers checking the primary numbers behind a headline"
  layers:
    - "L1 — Three policy forms"
    - "L2 — Numbers behind the headline"
    - "L3 — Intervention log and limits"
hook: "A headline said OpenAI disbanded its robotics team because general models can now run robots. The number behind that claim is 74.8% on RoboLab-120. Read closely, it belongs to GPT-6 Astra inside a persistent Codex harness, not to the model alone."
linkedin_problem: "The same model scored 66.3% without the harness. The 74.8% also came with 13.37 seconds per call, 30.9M tokens ($36.40) per successful episode, and five episodes per task: enough to show capability, not statistical significance."
linkedin_points:
  - "Policy forms: Direct 66.3% (no history between calls), Agentic 74.8% (persistent Codex session with history and optional tools), Orchestrated 66.5% (Astra reviews Cosmos3-Nano proposals). Ranks 1–3 are the same model."
  - "What moved the score: full text and visual history reached 23/23 (100%) on a 23-task subset against 13/23 (56.5%) for visual history alone. Tools added 2.0 points; removing the explicit planning instruction scored higher (90.0% vs 86.0%)."
  - "The monitor log: as an orchestrator Astra intervened on 14.5% of simulation steps across 4,254 blocks; 64.4% were grasp failures and 20.2% wrong target or plan. The paper says the statistical significance of the gaps is not established."
linkedin_lesson: "When a general model beats a specialized one, put the harness, latency, token cost and episode count next to the score. The same model can win or lose depending on the structure around it."
hashtags: ["#AIAgents", "#Robotics", "#Harness", "#Evaluation", "#GPT6Astra"]
---

On November 13, 2026, Fortune published a story titled “OpenAI disbands its stand-alone robotics team as its general AI models start running robots.” The number most often quoted alongside it is 74.8%, from NVIDIA Seattle Robotics Lab. On December 20 I opened the Astranomy project page and the Fortune article directly and reread the tables, the footnotes and the limitations section.

Astranomy is “Astranomy: An empirical study of GPT-6 Astra as a native robot policy” (CoRL 2026 LBR, October 14, 2026), by Jenai Xuning Yang, Ashna Khetan and Shun Zhang. It asks one question: can a general-purpose model control a robot through an interface specified in the prompt at inference time, with no fine-tuning on robot policy data?

The answer came from placing GPT-6 Astra in three roles on the same RoboLab-120 benchmark. Every external figure below was read from the project page and the RoboLab paper on December 20. The figures from my own tools come from rerunning their verify.sh and demo that same day.

## The 74.8% belongs to the third policy form

Astranomy wrapped the same model in three different surroundings. Direct Policy calls the API directly for an action chunk and keeps no conversation history between calls. Agentic Policy runs Astra in a persistent Codex session that keeps earlier messages, plans and action calls, with optional tools for image inspection, computation and notes.

Orchestrated Policy has Astra review trajectories proposed by Cosmos3-Nano-Policy, a WAM fine-tuned on DROID data for the target robot. Astra can accept a 15-step proposal, edit it, or issue an end-effector target directly to intervene.

On the RoboLab-120 table, ranks 1 through 3 are all GPT-6 Astra. The difference did not come from the model.

| Rank | Policy | Success rate (SR) | Score |
|---|---|---|---:|
| 1 | Agentic Policy (Astra + persistent Codex session) | 74.8% | 83.6 |
| 2 | Orchestrated Policy (Astra monitor + Cosmos3-Nano) | 66.5% | 79.1 |
| 3 | Direct Policy · EEF | 66.3% | 76.7 |
| 4 | Lakeside (top specialized policy on the leaderboard) | 51.0% | 65.3 |
| 5 | Direct Policy · joint positions | 50.2% | 63.7 |
| 6 | FLUX 3 Action | 42.9% | — |
| 7 | Cosmos3-Nano-Policy (WAM) | 36.8% | 51.9 |
| 8 | π0.5 (VLA) | 28.0% | 43.4 |

Score counts partial task completion. Adding a session and history to the same model moved Agentic Policy 8.5 points above Direct EEF. Agentic also leads Lakeside, the strongest leaderboard reference at 51.0%, by 23.8 points.

Orchestrated Policy, by contrast, finished 0.2 points above Direct. Putting a monitor over a specialized model's proposed actions scored lower than letting Astra generate actions itself inside the session. The paper leaves open how best to combine Astra with specialized VLAs or WAMs: which decisions to delegate, when to review or intervene, and whether the gain justifies the added latency and cost.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: the same GPT-6 Astra in three policy forms on RoboLab-120. Direct Policy EEF 66.3 percent, Agentic Policy 74.8 percent, Orchestrated Policy 66.5 percent. The top specialized leaderboard policy Lakeside is 51.0 percent.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Same GPT-6 Astra, three policy forms — RoboLab-120 success rate</text>

  <rect x="26" y="56" width="272" height="214" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="84" font-size="16" font-weight="700" fill="#0f172a">Direct Policy</text>
  <text x="44" y="108" font-size="11" fill="#475569">Direct API calls · no history between calls</text>
  <text x="44" y="126" font-size="11" fill="#475569">Action chunk 3–15 · EEF targets</text>
  <text x="44" y="178" font-size="30" font-weight="700" fill="#475569">66.3%</text>
  <text x="44" y="200" font-size="11" fill="#475569">SCORE 76.7</text>
  <text x="44" y="234" font-size="10.5" fill="#64748b">18.56 s/call · 97.0% inference</text>
  <text x="44" y="252" font-size="10.5" fill="#64748b">160k tokens · $1.96 / success</text>

  <rect x="314" y="56" width="272" height="214" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <text x="332" y="84" font-size="16" font-weight="700" fill="#0f172a">Agentic Policy</text>
  <text x="332" y="108" font-size="11" fill="#475569">Persistent Codex session · history, tools</text>
  <text x="332" y="126" font-size="11" fill="#475569">One target held 1–5 control steps</text>
  <text x="332" y="178" font-size="30" font-weight="700" fill="#b45309">74.8%</text>
  <text x="332" y="200" font-size="11" fill="#475569">SCORE 83.6</text>
  <text x="332" y="234" font-size="10.5" fill="#64748b">13.37 s/call · 97.8% inference</text>
  <text x="332" y="252" font-size="10.5" fill="#64748b">30.9M tokens · $36.40 / success</text>

  <rect x="602" y="56" width="272" height="214" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="620" y="84" font-size="16" font-weight="700" fill="#0f172a">Orchestrated Policy</text>
  <text x="620" y="108" font-size="11" fill="#475569">Cosmos3 proposal → Astra review</text>
  <text x="620" y="126" font-size="11" fill="#475569">Accept / edit / direct EEF control</text>
  <text x="620" y="178" font-size="30" font-weight="700" fill="#475569">66.5%</text>
  <text x="620" y="200" font-size="11" fill="#475569">SCORE 79.1</text>
  <text x="620" y="234" font-size="10.5" fill="#64748b">11.50 s + 2.74 s · 94.9% inference</text>
  <text x="620" y="252" font-size="10.5" fill="#64748b">11.0M tokens · $17.72 / success</text>

  <rect x="26" y="288" width="848" height="86" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="316" font-size="12.5" fill="#c9d5e1">Ranks 1–3 are the same model · the difference sits in session, history and monitor</text>
  <text x="44" y="340" font-size="11" fill="#c9d5e1">Top specialized reference Lakeside 51.0% · Agentic leads by 23.8 points</text>
  <text x="44" y="362" font-size="10.5" fill="#7d8da3">RoboLab-120 · 5 episodes per task (fixed seeds 0–4) · significance not established</text>
</svg>
<figcaption>Figure 1. The same GPT-6 Astra wrapped in three forms and run on RoboLab-120. Ranks 1–3 are the same model; the gap sits in the session, the history and the monitor structure.</figcaption>
</figure>

## What the harness added was memory

Astranomy ran ablations on a 30-task subset, changing one surrounding element at a time. For Agentic Policy it varied five history conditions on a 23-task subset. Keeping the full conversation history scored 23/23, 100.0%. Keeping only visual history dropped to 13/23, 56.5%. Text history alone scored 20/23, 87.0%.

| Retained history (23 tasks) | Successes | SR | Score |
|---|---:|---:|---:|
| Full history (text + visual) | 23/23 | 100.0% | 100.0 |
| Full text + recent visual history | 22/23 | 95.7% | 95.7 |
| Text history only | 20/23 | 87.0% | 94.9 |
| Recent text + recent visual history | 17/23 | 73.9% | 78.3 |
| Visual history only (no text) | 13/23 | 56.5% | 61.6 |

In every condition the policy received current images, robot state and motion feedback. Only the amount and kind of retained history changed. Text history alone beat visual history alone by 30.5 points.

Tools made a 2.0-point difference on 30 tasks: 88.0% with tools enabled against 86.0% with them disabled. The paper says performance does not appear to be affected by explicit tool use. Explicit planning scored 86.0% as the default, 90.0% with the planning instruction removed, and 81.0% with planning discouraged, over 150, 150 and 147 episodes. Removing the planning instruction gave the highest pooled success.

For Direct Policy, the current observation alone scored 49.3% and three recent observations scored 72.7%, with no further gain from longer or denser sampling. Adding in-context demonstrations sometimes let Astra grasp an object on the first attempt, yet demonstration-conditioned episodes needed 8.8% more control steps on average.

Across these ablations, the harness paid off through persistent text and visual history, not through smarter reasoning or extra tool calls. Keeping a record of what was tried and how far the task got is what moved the score.

## The number under the headline runs 18.56 seconds a call

Next to the success table sits a runtime table. Direct Policy EEF averaged 18.56 seconds per inference call, and inference accounted for 97.0% of the estimated episode walltime. Agentic Policy averaged 13.37 seconds per call and 97.8%. Orchestrated Policy added 11.50 seconds for Astra decisions and 2.74 seconds for Cosmos action inference, for 94.9%.

| Configuration | Latency per call | Inference share | Tokens · cost per successful episode |
|---|---:|---:|---:|
| Direct Policy · EEF | 18.56 s | 97.0% | 160k · $1.96 |
| Direct Policy · joint positions | 20.19 s | 97.4% | — |
| Direct Policy · B-spline | 21.68 s | 97.0% | — |
| Agentic Policy | 13.37 s | 97.8% | 30.9M · $36.40 |
| Orchestrated Policy | 11.50 s + 2.74 s | 94.9% | 11.0M · $17.72 |
| Reference · π0.5 (VLA) | 46.96 ms | 4.6% | — |
| Reference · FLUX 3 Action (WAM) | 397.74 ms | 16.1% | — |
| Reference · Cosmos3-Nano-Policy (WAM) | 713.76 ms | 25.6% | — |

The three reference rows were not measured under the same conditions. The project page notes that the π0.5, FLUX 3 Action and Cosmos3-Nano-Policy latencies are medians per predicted action chunk reported by Black Forest Labs on H200 in BF16. The Astra figures are averages that include network delay, so they sit in separate rows.

In the paper's yogurt example, a successful episode took an estimated 3 minutes 57 seconds once inference waiting was included, against about 5.2 seconds of action execution.

Cost follows the same shape. Agentic Policy spent an average of 30.9M tokens and $36.40 per successful episode, against 160k tokens and $1.96 for Direct Policy. Dividing the two gives 193 times the tokens and 18.6 times the cost. The step from 51.0% to 74.8% arrives with a robot that waits while the model thinks and a per-call bill attached.

The study design is spelled out as well. Policies ran zero-shot on RoboLab with the DROID robot, control at 15 Hz, and the simulation paused during inference. Every policy saw three views (left shoulder, right shoulder, wrist), each resized to 384×216 pixels. GPT-6 Astra ran at medium reasoning effort with a cap of 8,192 completion tokens per call, including reasoning and action or tool output. Simulations ran on NVIDIA L40s GPUs, with five episodes per task on fixed seeds 0–4.

## As a monitor, Astra intervened on 14.5% of steps and 64.4% were grasp failures

Rollout traces from Orchestrated Policy show Astra intervening on 14.5% of all simulation steps. Grouping consecutive intervention decisions into blocks yields 4,254 blocks, whose primary issue was classified with Qwen3.5-35B-A3B. Ten tasks had no interventions at all.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram: why Astra took over from Cosmos across 4,254 intervention blocks. Grasping failure 64.4 percent, wrong target or plan 20.2 percent, placement or manipulation failure 11.4 percent, transport failure 3.7 percent, unclear 0.3 percent.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Why Astra took over from Cosmos — 4,254 intervention blocks</text>
  <text x="26" y="56" font-size="11" fill="#475569">Intervened on 14.5% of all simulation steps · 10 tasks needed no intervention</text>

  <text x="26" y="102" font-size="12" font-weight="700" fill="#0f172a">Grasping failure</text>
  <rect x="220" y="84" width="399" height="24" rx="4" fill="#b45309"/>
  <text x="629" y="101" font-size="12" font-weight="700" fill="#0f172a">64.4%</text>

  <text x="26" y="146" font-size="12" fill="#0f172a">Wrong target or plan</text>
  <rect x="220" y="128" width="125" height="24" rx="4" fill="#92400e"/>
  <text x="355" y="145" font-size="12" font-weight="700" fill="#0f172a">20.2%</text>

  <text x="26" y="190" font-size="12" fill="#0f172a">Placement / manipulation</text>
  <rect x="220" y="172" width="71" height="24" rx="4" fill="#a16207"/>
  <text x="301" y="189" font-size="12" font-weight="700" fill="#0f172a">11.4%</text>

  <text x="26" y="234" font-size="12" fill="#0f172a">Transport failure</text>
  <rect x="220" y="216" width="23" height="24" rx="4" fill="#ca8a04"/>
  <text x="253" y="233" font-size="12" font-weight="700" fill="#0f172a">3.7%</text>

  <text x="26" y="278" font-size="12" fill="#0f172a">Unclear</text>
  <rect x="220" y="260" width="3" height="24" rx="1" fill="#eab308"/>
  <text x="233" y="277" font-size="12" font-weight="700" fill="#0f172a">0.3%</text>

  <rect x="26" y="304" width="848" height="38" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="328" font-size="11" fill="#c9d5e1">Classifier Qwen3.5-35B-A3B · consecutive decisions grouped into blocks · includes prevented mistakes · Orchestrated 66.5%</text>
</svg>
<figcaption>Figure 2. Why Astra, sitting as the monitor, took over from Cosmos3-Nano-Policy. Grasping failure made up 64.4% of interventions.</figcaption>
</figure>

Grasping failure is the largest block at 64.4%. Wrong target or plan accounts for 20.2%, placement or manipulation failure 11.4%, transport failure 3.7% and unclear 0.3%. Section 6 of the paper describes failed rollouts where the gripper keeps adjusting around an object without securing it, or objects are displaced without reaching the intended destination. Online motion correction does not necessarily produce physical progress on hard grasps.

The classification includes anticipated mistakes prevented before execution, groups consecutive interventions into blocks, and relies on a single VLM classifier. Even with those limits, it records where a monitor steps in and why. Logging the intervention and its reason as a block is what makes a later comparison possible on the same terms.

## Five episodes per task cannot settle 74.8% against 66.3%

The first item in Section 7, Study Limitations, is statistical significance. Inference cost and wall-clock time limited the number of repeated trials, and the authors state that they have not established the statistical significance of the reported differences between configurations, particularly the smaller gaps in the ablations. The results provide evidence of capability and suggest which design choices warrant further investigation; they are not definitive evidence of a parameter's effect.

The scope limits are explicit. The evaluation covers general-purpose pick-and-place manipulation on RoboLab-120. It excludes contact-rich tasks such as insertion or assembly, very long-horizon mobile manipulation, and highly dynamic tasks that demand fast reactions. Because the simulation is paused during inference, the study does not test responsiveness while the environment keeps changing. The model interface is observed only from outside, so the analysis is limited to inputs, outputs and inference-time parameters that could be varied.

The benchmark itself: the RoboLab paper (arXiv 2604.09860, v4 dated August 14, 2026, RSS 2026) describes RoboLab-120 as 120 pick-and-place tasks split into 65 simple, 38 moderate and 18 complex, and across competency axes into 44 relational, 91 visual and 36 procedural. Policies are trained exclusively on real-world DROID data, and the paper reports benchmark-level correlation with real-world benchmarks. Five episodes across 120 tasks gives 600 episodes per policy configuration.

Read the table as evidence that a general model inside a harness scored above specialized policies. Do not treat 8.5 points or 23.8 points as settled to the decimal. The same caution applies to the 2.0-point gaps in the 30-task ablations.

## Fortune's headline and OpenAI's account say different things

The Fortune story by Wen Shao, published November 13, carries the headline “OpenAI disbands its stand-alone robotics team…” Fortune reported that OpenAI had disbanded its stand-alone robotics team and reassigned the researchers. OpenAI confirmed the reorganization when Fortune asked. A company spokesperson said robotics remains a core part of OpenAI's long-term vision, and Fortune reports OpenAI portrayed the reorganization as a sign of commitment to robotics rather than a retreat.

The reassignment: the robotics research team moved to the main research team under Chief Research Officer Mark Chen, while the applied robotics and hardware teams moved to the larger Applied organization under President Greg Brockman. The article adds context. OpenAI's booth #208 at CoRL sat empty. The early robotics team was wound down in 2020, rebuilt as a stand-alone team in 2024 with a Figure partnership that ended in February 2025, and Sam Altman is targeting a first public humanoid demonstration in 2027. Fortune also notes reported operating losses of $10.9 billion in the most recent quarter, a new funding round and a possible IPO in early 2027.

NVIDIA's study returns as the supporting evidence. Fortune says OpenAI found that general-purpose frontier models including GPT-6 Astra can be applied directly to robotics, and that this discovery motivated the move. Guanya Shi of Carnegie Mellon read the change as a signal that OpenAI sees robotics as “no longer a special problem.” Russ Tedrake of MIT and Walden Robotics told Fortune that robotics companies still hold an advantage in deployment experience and the data collected in real workplaces. Pete Florence of Generalist said it is unclear which model will dominate robotics over the long run.

The distinction worth keeping is between the headline and the company's own words. The headline says disband; OpenAI says the team was integrated into main research to accelerate the work. Both sentences are in the article. Rather than settle which word is right, the sections above checked the conditions behind the 74.8% the article cites.

## What my own harness measured again today

The same question works on my side. Does structure around the model change the score, and what has to be recorded when it does? On the morning of December 20 I reran two skills from ai-dev-toolkit 3.73.0 (commit e03e791).

prompt-craft-kit 1.2.0 passed 50 unit tests through `bash skills/prompt-craft-kit/verify.sh`. Its library of 30 builds and 11 pipelines received PASS (100 points) under gates PC-1 to PC-17, and the gates caught 17 of 17 deliberately broken copies. It holds 22 presets and 17 gates.

trajectory-eval-harness 1.0.0 passed 40 tests through `bash skills/trajectory-eval-harness/verify.sh`. Gates TE-1 to TE-10 passed 9 of 9 artifacts and caught 12 of 12 broken copies. The demo produced four traces, two forks (both fixed), two comparisons and one audit.

The better comparison reported delta +0.2292 with a 95% interval of [+0.1042, +0.3333] and verdict better. Of five condition axes (model, agent, harness, agent_options, config), only agent_options differed, so the result is attributed to single_axis:agent_options. A repeat comparison under identical conditions reported delta 0, interval [−0.125, +0.104] and verdict uncertain. Task classes were fixed 3, improved 1, regressed 1, same_pass 2, same_flaky 1 and broken 0.

The audit covered four trials with two successes, a cost per success of $0.01600625, and failed spend of $0.0181375 out of $0.0320125 (56.7%). The 40 unit tests and 12 gate self-tests passed in the same run.

<!--code:work/teh-demo-1220/compare/compare_better.json (excerpt)-->
```json
{
  "comparison": {
    "delta": 0.22916666666666669,
    "low": 0.10416666666666669,
    "high": 0.33333333333333337,
    "verdict": "better",
    "method": "run-level-bootstrap",
    "axes": {"model": "match", "agent": "match", "harness": "match",
             "agent_options": "differs", "config": "match"},
    "attribution": "single_axis:agent_options",
    "resamples": 10000, "level": 0.95, "seed": 294
  }
}
```

This is not the same experiment as Astranomy. The demo uses the sample-fix-git taskset and four synthetic traces to check the harness itself. The direction still overlaps. Persistent session history moves the same model's score; interventions, forks and failure reasons have to be logged as blocks before a later comparison can stand; and a score needs cost, latency, repeat count and an interval beside it. The [five CS329Z gates and 88 tests](https://changgi.archives.ai.kr/blog/en/posts/agent-gates-88-tests.html) I published on December 19 sit in the same place.

<aside class="callout" markdown="1">
<span class="callout__label">Links</span>

- Astranomy project page — https://research.nvidia.com/labs/srl/projects/astranomy/
- Astranomy blog post (October 7, 2026) — https://research.nvidia.com/labs/srl/post/astranomy/
- Fortune article (November 13, 2026, Wen Shao) — https://fortune.com/2026/11/13/openai-disbands-robotics-team-as-its-general-models-start-running-robots/
- RoboLab paper (arXiv 2604.09860) — https://arxiv.org/abs/2604.09860
- RoboLab leaderboard — https://research.nvidia.com/labs/srl/projects/robolab/leaderboard.html
- DROID dataset — https://droid-dataset.github.io/

The two skills live in the private `ai-dev-toolkit` repository at 3.73.0 (commit `e03e791`). The address goes in here once the repository can be made public.
</aside>

*The external figures in this piece were read directly from the NVIDIA Seattle Robotics Lab project page and the Fortune article on December 20, 2026. The tool figures come from running verify.sh and demo that same day. Gates and reports change with the code, so check the originals for current values before citing them.*
