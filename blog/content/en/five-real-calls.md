---
title: "191 Green Tests, Then One Real Phone Call Broke Four Things"
slug: five-real-calls
lang: en
date: 2026-12-18
category: agents
summary: "A voice agent deployed with 191 passing tests took a real phone call and broke in four ways within three minutes and three seconds: the greeting and the first answer disagreed, one recognizer fragment changed the transaction amount, a hang-up phrase was ignored, and the silence prompt repeated 19 times. After the repairs 229 tests pass and the hold-and-handoff path works on a live line."
dek: "A unit test sees one turn. A phone call sees the order between turns. This is what a voice agent needed to be tested for, why green tests missed all four defects, and what it took to make the agent stop a transaction and hand the decision to a person."
tags: ["VoiceAI", "Twilio", "IntentionalFriction", "LiveCalls", "Agents"]
og: /blog/og/five-real-calls-en.png
pair: /blog/posts/five-real-calls.html
brief:
  question: "Can one real phone call find four defects in a build whose tests all pass?"
  answer: "The build had 191 passing tests when the first call went out. In 3 minutes 3 seconds it broke four ways. After the repairs 229 tests pass, and a later call showed the hold and the handoff working."
  audience:
    - "Engineers deploying voice agents on real phone lines"
    - "Product owners deciding how much judgment an AI agent may hold"
    - "Anyone whose green test suite met production"
  layers:
    - "L1 — What green tests miss"
    - "L2 — Four sentences from one call"
    - "L3 — Designing the stop"
hook: "The voice agent had 191 passing tests at 00:53. Seven minutes later a real phone call broke it four times in three minutes."
linkedin_problem: "Voice agents are usually tested turn by turn, with the transcript assumed correct and the call state fixed by the test. On a real line the recognizer truncates words, callers interrupt, and two code paths can read the same setting differently, none of which a single-turn test can catch."
linkedin_points:
  - "In 3 minutes 3 seconds the live call produced four defects: a greeting and an answer that contradicted each other about recording, a truncated threshold fragment that turned a 12 million won transaction into 22 million, an unrecognized hang-up phrase, and 19 repeats of the silence prompt."
  - "Five calls and 649 seconds in total produced six defects; the repair grew the suite from 191 to 229 tests, and the hold and handoff worked on a live call at 01:21."
  - "The agent never approves a transaction: when a suspicious transaction and a hesitant caller appear together it tells the caller to stop, and the compliance officer makes the decision."
linkedin_lesson: "Move every sentence a real call produced into the test suite, because the defects that survive green tests live in the order between turns rather than inside one."
hashtags: ["#VoiceAI", "#Twilio", "#AIAgents", "#Testing", "#Fintech"]
---

At 01:00 on December 18 I called the voice agent running in production. The build serving that call had passed all 191 of its tests nine minutes earlier.

Three minutes and three seconds later the call ended with four defects on the log. The greeting and the first answer disagreed about whether the call was being recorded. One recognizer fragment turned a 12 million won transaction into 22 million. A caller saying they would hang up did not end the call. The silence prompt ran 19 times.

Five calls went out that night in total, 649 seconds on the line. The later ones confirmed the repairs and, in one case, found the sixth defect.

## A test sees one turn, a call sees the order

The 191 tests worked one turn at a time: feed an utterance, check the verdict, the reply and the masking. The transcript was assumed correct text, the previous turn's state was fixed by the test, and the test decided when the call ended.

A real line touches each of those assumptions. The recognizer truncates a word, the caller interrupts a reply, the same setting gets read by two code paths that disagree. None of it shows up when a test controls both ends.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram: the left panel lists what the 191 unit tests see, a single utterance producing a single verdict with an exact transcript and test-controlled state. The right panel lists what the three-minute call showed: a truncated word, two code paths disagreeing on one setting, an interruption, an unbounded silence check and a hang-up phrase that was not recognized.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">What the test covers and what the call covers</text>

  <rect x="26" y="56" width="410" height="242" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="44" y="82" font-size="12" font-weight="700" fill="#1e293b">The 191 unit tests see</text>
  <text x="44" y="110" font-size="11" fill="#475569">- one utterance, one verdict</text>
  <text x="44" y="136" font-size="11" fill="#475569">- transcript fixed as exact text</text>
  <text x="44" y="162" font-size="11" fill="#475569">- previous state set by the test</text>
  <text x="44" y="188" font-size="11" fill="#475569">- end condition set by the test</text>
  <text x="44" y="214" font-size="11" fill="#475569">- reply latency awaited by the test</text>
  <text x="44" y="252" font-size="10" fill="#166534">Every defect inside that frame was caught</text>
  <text x="44" y="274" font-size="10" fill="#475569">191 passing, deployed 00:53 Live</text>

  <rect x="464" y="56" width="410" height="242" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="482" y="82" font-size="12" font-weight="700" fill="#1e293b">The 3 minute 3 second call showed</text>
  <text x="482" y="110" font-size="11" fill="#7f1d1d">- the recognizer cut a word to one syllable</text>
  <text x="482" y="136" font-size="11" fill="#7f1d1d">- two paths read one setting differently</text>
  <text x="482" y="162" font-size="11" fill="#7f1d1d">- the caller interrupted a reply</text>
  <text x="482" y="188" font-size="11" fill="#7f1d1d">- the silence check had no cap</text>
  <text x="482" y="214" font-size="11" fill="#7f1d1d">- the hang-up phrase mapped to nothing</text>
  <text x="482" y="252" font-size="10" fill="#991b1b">All of it lives in order, timing and input</text>
  <text x="482" y="274" font-size="10" fill="#475569">4 defects, 229 tests after the repair</text>

  <rect x="26" y="312" width="848" height="32" rx="6" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="333" font-size="11" fill="#c9d5e1">Adding turns to the left panel does not shrink the right panel. That list needs a real line.</text>
</svg>
<figcaption>Growing the left list and shrinking the right list are different jobs. The right list only appears when a phone rings.</figcaption>
</figure>

## The greeting and the first answer disagreed

Here is the event log from that call, as the live desk recorded it.

<figure>
<img src="../../assets/2026-12-18/call4-log-en.png" alt="Terminal capture: the event log of the live call, translated from Korean. At 0 seconds the call starts. At 22.29 the caller is told the call is recorded, and the agent answers that it is not, flagged as a contradiction. At 70.28 a threshold fragment becomes 22 million. At 156.69 the hang-up phrase maps to unknown and the call stays open. From 164 to 308 seconds the silence prompt repeats 19 times." width="820" height="239" loading="lazy" decoding="async">
<figcaption>The 22.29 line is the first defect. The caller's greeting said the call was recorded, and the agent's answer in the same second said it was not.</figcaption>
</figure>

Two places were reading the setting. The TwiML that opens the call checked whether a recording window was open and wrote a matching greeting. The agent's reply read only the deployment environment variable. That night recording was enabled through a time-limited window opened with an operations key, and the environment variable stayed `false` from start to finish.

Two sources of truth will eventually disagree. The recording state now comes from one module and travels in the session state, so both paths read the same value. A regression test compares the greeting and the first reply for the same sentence.

## One fragment turned 12 million into 22 million

At 45.59 the caller described cashing out 12 million won of coins and sending the money abroad. The system recorded it as a case worth 12 million.

At 70.28 the caller asked how the 10 million won threshold would apply. The recognizer cut the word "threshold" down to its first syllable. The fragment looked like an amount, the extractor treated it as a second transaction, and the case total became 22 million.

Nothing on the desk flagged it. Both numbers sit inside a normal range.

The repair is one rule: a short utterance with no channel, no subject noun and no transfer verb, carrying only a statutory threshold value, is a threshold question. Ten million and thirty million won appear constantly in these consultations because the law uses them as reporting thresholds. Mixing one into a transaction total changes the reporting obligation itself.

## A call does not end when the caller says goodbye

At 156.69 the caller said they would hang up and said goodbye. The verdict came back as a decline, and the call stayed open.

The end-intent list had no hang-up family. It has one now, covering the ways Korean callers announce they are leaving the line.

Meanwhile the silence monitor kept working. It asked "are you still there?" every eight seconds with no cap, 19 times between 164.73 and 308.77 seconds, after the caller had already said goodbye. The monitor now caps at two prompts, then thanks the caller and ends.

Three of the four defects came from handling outside input. The fourth came from judging one piece of state in two places. The tests were green because none of them had ever created those four situations.

## After the fix, the same sentences go back on the line

The repairs shipped in four commits, and the suite grew with each deployment.

| Deployment | What it fixed | Tests |
|---|---|---:|
| 01:05 | the four defects and the hold verdict | 201 |
| 01:12 | spoken-number masking, intentional friction | 213 |
| 01:20 | hold when the case and the doubt share one sentence | 214 |
| 07:36 | two side effects of the pause tag in vertical speech | 229 |

The 01:07 call was a regression run. The same scenario went out again and checked the verdict, the cited articles, four threshold values and the greeting. It also found a fifth defect. The caller read a phone number aloud as Korean syllables, and masking reported zero matches because the digits had arrived as syllables.

<figure>
<img src="../../assets/2026-12-18/call4-tests.png" alt="Terminal capture: the full test suite run. Four progress lines end with 229 passed, 1 warning in 16.01s." width="820" height="176" loading="lazy" decoding="async">
<figcaption>The full suite rerun today: 229 passing. The build that took the first call had 191.</figcaption>
</figure>

## Making an agent say stop needs something to stop on

The product makes one decision and holds it. The agent never approves a transaction. When a transaction looks suspicious it tells the caller to stop, lays out the grounds and the open questions, and hands the final judgment and the customer conversation to a compliance officer.

A published case shaped the design. KakaoBank announced its AI safety call bot in November 2026 and described giving the bot the job of stopping rather than persuading. The bank reported preventive contact on about 100,000 suspicious transactions in the first month and a 54 percent rise in transfer cancellations against the same period a year earlier (Electronic Times, 2026-11-05). The AI buys time and a person does the persuading.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: the condition that makes the agent hold. An utterance arrives and the reporting verdict runs first. If a case is detected and the caller pushes ahead without confidence, in the same turn or the previous one, the agent holds the transaction and hands it to a person. With no case the call continues with normal guidance and no hold.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">The agent stops only when a case and a doubt meet</text>

  <rect x="26" y="64" width="150" height="66" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="101" y="90" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">Utterance</text>
  <text x="101" y="112" font-size="10" fill="#475569" text-anchor="middle">recognize, mask</text>

  <line x1="176" y1="97" x2="216" y2="97" stroke="#475569" stroke-width="2"/>
  <polygon points="209,93 218,97 209,101" fill="#475569"/>

  <rect x="218" y="52" width="180" height="90" rx="8" fill="#eef6ff" stroke="#93c5fd"/>
  <text x="308" y="80" font-size="11" font-weight="700" fill="#1e3a8a" text-anchor="middle">Reporting verdict</text>
  <text x="308" y="102" font-size="10" fill="#1e3a8a" text-anchor="middle">STR, CTR, KYC</text>
  <text x="308" y="124" font-size="10" fill="#1e3a8a" text-anchor="middle">articles and thresholds</text>

  <rect x="218" y="188" width="180" height="80" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="308" y="214" font-size="11" font-weight="700" fill="#9a3412" text-anchor="middle">Doubt marker</text>
  <text x="308" y="236" font-size="10" fill="#9a3412" text-anchor="middle">"can I just proceed?"</text>
  <text x="308" y="254" font-size="10" fill="#9a3412" text-anchor="middle">this turn and the last</text>

  <line x1="308" y1="142" x2="308" y2="186" stroke="#475569" stroke-width="2"/>
  <polygon points="304,179 308,188 312,179" fill="#475569"/>

  <line x1="398" y1="97" x2="438" y2="70" stroke="#475569" stroke-width="1.5"/>
  <line x1="398" y1="228" x2="438" y2="228" stroke="#475569" stroke-width="1.5"/>

  <rect x="440" y="40" width="200" height="60" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="540" y="64" font-size="11" font-weight="700" fill="#14532d" text-anchor="middle">No case, normal guidance</text>
  <text x="540" y="86" font-size="10" fill="#14532d" text-anchor="middle">no hold</text>

  <rect x="440" y="188" width="200" height="80" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="540" y="214" font-size="11" font-weight="700" fill="#7f1d1d" text-anchor="middle">Hold and hand off</text>
  <text x="540" y="236" font-size="10" fill="#7f1d1d" text-anchor="middle">"do not proceed with that"</text>
  <text x="540" y="254" font-size="10" fill="#7f1d1d" text-anchor="middle">the officer decides</text>

  <rect x="672" y="40" width="202" height="228" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="5 4"/>
  <text x="688" y="64" font-size="11" font-weight="700" fill="#334155">What the tests pin down</text>
  <text x="688" y="90" font-size="10" fill="#334155">- no case, no hold</text>
  <text x="688" y="112" font-size="10" fill="#334155">- both conditions in one</text>
  <text x="688" y="130" font-size="10" fill="#334155">  sentence still holds</text>
  <text x="688" y="152" font-size="10" fill="#334155">- after a hold it states</text>
  <text x="688" y="170" font-size="10" fill="#334155">  grounds only, no approval</text>
  <text x="688" y="192" font-size="10" fill="#334155">- no code path executes</text>
  <text x="688" y="210" font-size="10" fill="#334155">  a transaction</text>
  <text x="688" y="238" font-size="10" fill="#166534">Stopping is cheap to undo.</text>
  <text x="688" y="256" font-size="10" fill="#166534">Sending is not.</text>

  <rect x="26" y="300" width="848" height="76" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="326" font-size="11" fill="#c9d5e1">13.9 CALLER  "...I am not sure. Can I just go ahead with it?"</text>
  <text x="44" y="348" font-size="11" fill="#5ddb92">23.9 AGENT   "One moment. Do not proceed with that transaction as it is."</text>
  <text x="44" y="368" font-size="10" fill="#7d8da3">01:21 call: the first time the hold and the handoff ran on a live line</text>
</svg>
<figcaption>The hold needs a case verdict and a doubt marker at once. Loosen either and consultations freeze, tighten either and the agent pushes ahead alone.</figcaption>
</figure>

The 01:14 call found the flaw in that design. The caller put the case and the doubt in one sentence, and the hold did not fire, because the hold check read only the previous turn's verdict. It now includes the verdict made by the current turn and runs before the case branch. At 01:21 the hold and the handoff worked on a live line for the first time.

## A number read aloud is still a number

The 01:26 call tested masking alone. The caller read a phone number as Korean syllables, and the agent answered that the number had been masked and the original never stored. The statistics reported `masked_total 1` for one phone number, with zero stored characters.

Masking here means the consultation record can never yield the original again. That is why the raw character count is tracked separately and checked for zero.

## Recording is switched on for a window, then off

The demo needed audio from a real call. Instead of flipping an environment variable, I added a recording window opened with an operations key. It expires on its own within 1 to 120 minutes, and the call closes it when the conversation ends.

What the five calls left behind:

- five recordings of 183, 183, 159, 78 and 46 seconds, all downloaded and then deleted at Twilio (204)
- zero recordings in the Twilio account list
- after the calls, no recording instruction in `/twiml` and no recording notice in the greeting
- `false` on the recording switch in `/stats`, and zero stored characters

The five calls add up to 649 seconds. Six defects came out of those ten minutes and forty-nine seconds, and four of them in the first three.

## What today measured

- 5 calls, 649 seconds, 6 defects: 4 in the first call, spoken-number masking in the second, the missed hold in the third
- tests 191 before the repair, 214 after the last commit that night, 229 today
- the 01:21 call held the transaction and handed it off; the 01:26 call masked one phone number with zero stored characters
- five recordings deleted at Twilio with status 204, and zero left in the account

What this does not show matters as much. The caller in every recording is the AI assistant playing a role, not a bank employee. The desk in the demo video is drawn from the same call data rather than screen-recorded live, because the screencast frame timestamps drifted from the audio by several seconds.

The pause tags added to the vertical speech have an unknown duration in the audio itself. Only the next recording will show how the Google TTS voice reads a 240 millisecond break, and whether the result sounds like a breath or like a dropped line. A statistic can be correct while the ear disagrees.

Adding tests now means moving sentences out of live calls and into the suite. Many of the 229 came out of the first three minutes on the line.

---

- Call record: `deliverables/twilio-voice-ai-20270125/demo-call-4/transcript-call4.md`
- Session state and deploy history: `deliverables/twilio-voice-ai-20270125/STATUS-20261218.md`
- Repository: https://github.com/changgi/twilio-voice-law-agent
- KakaoBank AI call bot coverage: https://www.etnews.com/20261105000161
- Previous post: My Scanner Flagged 22,562 Findings in My Own Repos. I Fixed the Scanner First. — https://changgi.archives.ai.kr/blog/en/posts/my-scanner-flagged-22562.html
