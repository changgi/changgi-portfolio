---
title: "How Do You Check That 44 Subtitles in an AI-Made Vertical Drama Line Up With the Sound?"
slug: short-drama-pilot-qc
lang: en
date: 2026-12-26
category: agents
summary: "On the morning of December 26 we finished a vertical short-drama pilot: three episodes of 53.17, 57.99 and 56.47 seconds, 57 cuts. Thirty-eight lip-sync avatar clips from Vidu S3 and ten i2v clips, 44 lines of Fish Audio Korean speech, assembled in FFmpeg. Whisper word timestamps matched 44 of 44 subtitles; ebur128 confirmed −15.6 LUFS on the masters and zero black or frozen frames."
dek: "Picture, sound and subtitles were each measured with a different tool, then measured again the same morning. Loudness, subtitle sync, zero black and frozen frames, and the Vidu credit ledger that closes at 437."
tags: ["Short Drama", "Vidu", "Whisper", "FFmpeg", "Loudness"]
og: /blog/og/drama-qc-en.png
pair: /blog/posts/short-drama-pilot-qc.html
brief:
  question: "An AI-made vertical drama is one minute long. How do you check that its 44 subtitles line up with the sound?"
  answer: "We re-transcribed the finished masters with Whisper and matched 44 of 44 subtitles (mean similarity 0.936 to 0.961), then confirmed −15.6 LUFS and zero black or frozen frames with ebur128 and ffmpeg detectors."
  audience:
    - "Creators making and reviewing AI short-form video"
    - "Engineers wiring TTS and lip-sync pipelines"
    - "Video teams that need a checklist before delivery"
  layers:
    - "L1 — a four-beat script, 57 cuts"
    - "L2 — subtitle and sound sync"
    - "L3 — failures and credits"
hook: "We made a vertical short drama with AI: 3 episodes, 57 cuts, 44 lines of dialogue. Then we measured it three ways. 44 of 44 subtitles matched the sound, the masters sit at −15.6 LUFS, and there are zero black or frozen frames."
linkedin_problem: "An AI video can look finished and still drift out of sync. Here is how we checked picture, sound and subtitles separately, and measured everything again to confirm."
linkedin_points:
  - "57 cuts in three episodes (53.17, 57.99, 56.47 s): 38 lip-sync avatar clips from Vidu S3 (141 credits), 9 b-roll i2v clips, 5 inner-voice stills where the mouth stays shut on purpose, 1 insert, 1 preview, 3 end cards."
  - "Subtitles: timings come from speech onset minus 0.05 s and end plus 0.20 s. Whisper small word timestamps within ±0.12 s matched 44 of 44 captions, mean character similarity 0.936 to 0.961, with captions leading the voice by 0.10 to 0.33 s."
  - "Sound: two-pass loudnorm and a limiter put the masters at −15.7, −15.6, −15.6 LUFS with true peak −2.1 to −1.4 dBFS, and web copies at 13.2 to 14.3 MB. blackdetect and freezedetect returned 0 across all three episodes."
linkedin_lesson: "Measure the finished file, not the pipeline. Then run the same check twice and keep the failures in the same table as the passes."
hashtags: ["#ShortDrama", "#Vidu", "#Whisper", "#FFmpeg", "#AIVideo"]
---

On the morning of December 26 we made a vertical short-drama pilot of three episodes. The working title translates to "The day she was fired, she heard her unemployed husband's thoughts". The episodes run 53.17, 57.99 and 56.47 seconds and hold 57 cuts in total. Script, Korean speech (Fish Audio), actor lip sync and background shots (Vidu), subtitles, the sound mix and the vertical assembly (FFmpeg) sit in one pipeline.

A finished master still needs a check of its own. ffprobe reads the format, ebur128 reads loudness, blackdetect and freezedetect look for empty or frozen frames, and faster-whisper checks subtitle sync. The first QC run at 08:28 and a re-run at 08:46 returned the same values, and all 44 subtitles cleared the threshold.

## We counted all 57 cuts by who speaks and who is background

The script follows the four beats of the reference short dramas we studied: a hook in the first 0 to 3 seconds, pressure from the antagonist, a hidden identity or ability, and a cut at the last 3 seconds. Episode 1 moves from a termination notice to a divorce stamp and the first heard thought. Episode 2 reveals the chairman. Episode 3 uses the heard thoughts as a counterattack and ends on the preview for Episode 4.

The three episodes hold 57 cuts. Thirty-eight are actor cuts with moving lips, 9 are b-roll, 5 carry an inner voice over a still with closed lips, 1 is a reaction insert, 1 is the Episode 4 preview, and 3 are end cards.

| Episode | Length | Cuts | Lip sync | b-roll | Inner voice | Insert / preview | End card |
|---|---:|---:|---:|---:|---:|---:|---:|
| EP.01 | 53.17 s | 19 | 13 | 3 | 2 | 0 | 1 |
| EP.02 | 57.99 s | 20 | 14 | 3 | 2 | 0 | 1 |
| EP.03 | 56.47 s | 18 | 11 | 3 | 1 | 2 | 1 |
| Total | 167.63 s | 57 | 38 | 9 | 5 | 2 | 3 |

<figure>
<svg viewBox="0 0 900 250" role="img" aria-label="Diagram: the 57 cuts of episodes 1 to 3 laid out over time. Green marks 38 lip-sync actor cuts, violet 5 inner-voice stills with a push-in, grey 9 b-roll shots, orange 1 reaction insert, pink 1 preview, pale grey 3 end cards. The axis runs 0 to 60 seconds.">
  <rect x="0" y="0" width="900" height="250" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">The skeleton of one episode — 57 cuts coloured by kind on three timeline rows</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">Axis 0 to 60 s · green lip sync 38 · violet inner voice 5 · grey b-roll 9 · orange insert 1 · pink preview 1 · pale end card 3</text>
  <text x="24" y="118" font-size="12" font-weight="700" fill="#0f172a">EP.01</text>
  <text x="24" y="133" font-size="10.5" fill="#64748b">53.17 s</text>
  <rect x="70.0" y="100" width="16.1" height="28" rx="3" fill="#64748b"/>
  <rect x="87.3" y="100" width="35.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="123.6" y="100" width="46.9" height="28" rx="3" fill="#0f766e"/>
  <rect x="171.7" y="100" width="33.9" height="28" rx="3" fill="#0f766e"/>
  <rect x="206.8" y="100" width="59.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="267.5" y="100" width="28.1" height="28" rx="3" fill="#64748b"/>
  <rect x="296.8" y="100" width="52.0" height="28" rx="3" fill="#0f766e"/>
  <rect x="350.0" y="100" width="23.9" height="28" rx="3" fill="#0f766e"/>
  <rect x="375.1" y="100" width="19.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="395.7" y="100" width="30.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="427.1" y="100" width="29.5" height="28" rx="3" fill="#64748b"/>
  <rect x="457.7" y="100" width="35.2" height="28" rx="3" fill="#0f766e"/>
  <rect x="494.1" y="100" width="80.7" height="28" rx="3" fill="#7c3aed"/>
  <rect x="576.0" y="100" width="22.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="599.3" y="100" width="18.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="618.7" y="100" width="38.0" height="28" rx="3" fill="#0f766e"/>
  <rect x="657.9" y="100" width="59.3" height="28" rx="3" fill="#7c3aed"/>
  <rect x="718.4" y="100" width="38.0" height="28" rx="3" fill="#0f766e"/>
  <rect x="757.6" y="100" width="20.1" height="28" rx="3" fill="#cbd5e1"/>
  <text x="24" y="164" font-size="12" font-weight="700" fill="#0f172a">EP.02</text>
  <text x="24" y="179" font-size="10.5" fill="#64748b">57.99 s</text>
  <rect x="70.0" y="146" width="17.5" height="28" rx="3" fill="#64748b"/>
  <rect x="88.7" y="146" width="31.2" height="28" rx="3" fill="#0f766e"/>
  <rect x="121.1" y="146" width="19.3" height="28" rx="3" fill="#0f766e"/>
  <rect x="141.6" y="146" width="52.3" height="28" rx="3" fill="#0f766e"/>
  <rect x="195.1" y="146" width="54.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="250.8" y="146" width="79.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="331.5" y="146" width="33.5" height="28" rx="3" fill="#64748b"/>
  <rect x="366.1" y="146" width="20.3" height="28" rx="3" fill="#0f766e"/>
  <rect x="387.6" y="146" width="34.3" height="28" rx="3" fill="#0f766e"/>
  <rect x="423.1" y="146" width="55.7" height="28" rx="3" fill="#7c3aed"/>
  <rect x="480.0" y="146" width="25.9" height="28" rx="3" fill="#0f766e"/>
  <rect x="507.1" y="146" width="27.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="535.3" y="146" width="17.5" height="28" rx="3" fill="#64748b"/>
  <rect x="554.0" y="146" width="38.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="593.7" y="146" width="62.4" height="28" rx="3" fill="#0f766e"/>
  <rect x="657.3" y="146" width="52.4" height="28" rx="3" fill="#7c3aed"/>
  <rect x="710.9" y="146" width="46.8" height="28" rx="3" fill="#0f766e"/>
  <rect x="758.9" y="146" width="10.8" height="28" rx="3" fill="#0f766e"/>
  <rect x="770.9" y="146" width="49.7" height="28" rx="3" fill="#0f766e"/>
  <rect x="821.9" y="146" width="20.1" height="28" rx="3" fill="#cbd5e1"/>
  <text x="24" y="210" font-size="12" font-weight="700" fill="#0f172a">EP.03</text>
  <text x="24" y="225" font-size="10.5" fill="#64748b">56.47 s</text>
  <rect x="70.0" y="192" width="16.1" height="28" rx="3" fill="#64748b"/>
  <rect x="87.3" y="192" width="55.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="143.6" y="192" width="46.7" height="28" rx="3" fill="#0f766e"/>
  <rect x="191.5" y="192" width="39.7" height="28" rx="3" fill="#0f766e"/>
  <rect x="232.4" y="192" width="60.7" height="28" rx="3" fill="#7c3aed"/>
  <rect x="294.3" y="192" width="70.4" height="28" rx="3" fill="#0f766e"/>
  <rect x="365.9" y="192" width="17.5" height="28" rx="3" fill="#64748b"/>
  <rect x="384.5" y="192" width="46.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="432.3" y="192" width="56.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="490.0" y="192" width="12.1" height="28" rx="3" fill="#b45309"/>
  <rect x="503.3" y="192" width="34.0" height="28" rx="3" fill="#0f766e"/>
  <rect x="538.5" y="192" width="29.7" height="28" rx="3" fill="#0f766e"/>
  <rect x="569.5" y="192" width="56.0" height="28" rx="3" fill="#0f766e"/>
  <rect x="626.7" y="192" width="23.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="650.9" y="192" width="22.8" height="28" rx="3" fill="#64748b"/>
  <rect x="674.9" y="192" width="43.9" height="28" rx="3" fill="#0f766e"/>
  <rect x="720.0" y="192" width="69.7" height="28" rx="3" fill="#be185d"/>
  <rect x="790.9" y="192" width="30.8" height="28" rx="3" fill="#cbd5e1"/>
  <text x="70" y="242" font-size="10.5" fill="#64748b">0 s</text>
  <text x="842" y="242" font-size="10.5" fill="#64748b">60 s</text>
</svg>
<figcaption>Figure 1. How the 57 cuts sit on the timeline. Each episode has 19 or 20 cuts averaging 2.8 to 3.1 seconds. The violet inner-voice cuts carry a voice over a still of an actor with closed lips.</figcaption>
</figure>

## Only 38 cuts move a mouth, and five lines keep it shut on purpose

The Korean dialogue is 44 lines from Fish Audio's `s3-pro-free` model. Each speaker has one fixed voice: Hayoon for the lead, a Korean male voice for the husband, ryoshu for the team leader, an older woman voice for the chairwoman, and Mikyeong for the woman in the preview. The free model rejects `prosody.speed`, so pace and breath come from punctuation and ellipses.

Lip sync runs through Vidu S3 Offline Avatar in audio mode. Send one character reference image and the line's mp3 together and it returns a clip with the mouth matched to the audio. Thirty-eight clips, 141 seconds, 141 credits at one credit per second. The output is 1080×1918 at 24 fps, two pixels short of 9:16, so the assembly normalises it to 1080×1920 at 30 fps.

The 5 inner-voice lines get no avatar clip. A still of the actor with closed lips takes a `zoompan` push-in and a voice with reverb. The rule of the series is that the husband's thoughts are heard while his mouth stays shut, and the still carries that rule directly.

The b-roll comes from Vidu Q2-pro-fast image-to-video, 10 clips. Three seconds cost 24 credits, four seconds 28, five seconds 32, so 1 clip at 3 s, 7 at 4 s and 2 at 5 s total 284 credits. Vidu credits fell from 4,232 to 3,795, 437 spent against a cap of 600. Higgsfield calls: zero.

| Spend | Detail | Credits |
|---|---|---:|
| Opening balance (07:20 KST) | `/ent/v2/credits` | 4,232 |
| Pipeline test | 1 S3 avatar clip at 1080p, 5 s | 5 |
| S3 Offline Avatar | 38 clips, 141 s | 141 |
| Q2-pro-fast i2v | 10 clips (1×3 s, 7×4 s, 2×5 s) | 284 |
| Lost to a batch timeout | about 2 clips never retrieved | 7 |
| Total | 4,232 to 3,795 | 437 / 600 |

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram: the seven-step vertical short-drama pipeline. Step 1, a four-beat script of 3 episodes and 57 cuts. Step 2, Fish Audio Korean TTS with 44 lines. Step 3, Vidu S3 avatar 38 clips for 141 credits and Q2 i2v 10 clips for 284 credits. Step 4, FFmpeg assembly at 1080 by 1920 and 30 fps. Step 5, loudness with two-pass loudnorm and a limiter. Step 6, QC with ffprobe, ebur128, blackdetect, freezedetect and Whisper. Step 7, the dramafast platform, episodes 1 to 3 free and episode 4 locked.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">How one episode gets made — seven pipeline steps with their numbers</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-26 · 07:20 to 08:38 KST · Vidu credits 437 of 600 · Higgsfield 0 calls</text>
  <rect x="24" y="68" width="198" height="116" rx="9" fill="#ffffff" stroke="#0f766e"/>
  <text x="36" y="90" font-size="12" font-weight="700" fill="#0f766e">1 · Four-beat script</text>
  <text x="36" y="110" font-size="11" fill="#0f172a">3 episodes · 57 cuts · 44 lines</text>
  <text x="36" y="128" font-size="11" fill="#334155">hook, pressure, twist, cut</text>
  <text x="36" y="146" font-size="11" fill="#334155">EP.04 preview and end card</text>
  <text x="36" y="168" font-size="10.5" fill="#64748b">SCRIPT_EP01_03.md</text>
  <rect x="242" y="68" width="198" height="116" rx="9" fill="#ffffff" stroke="#0f766e"/>
  <text x="254" y="90" font-size="12" font-weight="700" fill="#0f766e">2 · Fish TTS</text>
  <text x="254" y="110" font-size="11" fill="#0f172a">s3-pro-free · 44 lines</text>
  <text x="254" y="128" font-size="11" fill="#334155">5 voices held fixed</text>
  <text x="254" y="146" font-size="11" fill="#334155">breath by punctuation</text>
  <text x="254" y="168" font-size="10.5" fill="#64748b">mp3 192k · free tier</text>
  <rect x="460" y="68" width="198" height="116" rx="9" fill="#ffffff" stroke="#0f766e"/>
  <text x="472" y="90" font-size="12" font-weight="700" fill="#0f766e">3 · Vidu</text>
  <text x="472" y="110" font-size="11" fill="#0f172a">S3 avatar 38 clips · 141 s</text>
  <text x="472" y="128" font-size="11" fill="#0f172a">Q2-fast i2v 10 clips</text>
  <text x="472" y="146" font-size="11" fill="#334155">141 + 284 credits</text>
  <text x="472" y="168" font-size="10.5" fill="#64748b">1080×1918 to 1080×1920</text>
  <rect x="678" y="68" width="198" height="116" rx="9" fill="#ffffff" stroke="#0f766e"/>
  <text x="690" y="90" font-size="12" font-weight="700" fill="#0f766e">4 · FFmpeg assembly</text>
  <text x="690" y="110" font-size="11" fill="#0f172a">1080×1920 · 30 fps</text>
  <text x="690" y="128" font-size="11" fill="#334155">ASS subtitles at 70% height</text>
  <text x="690" y="146" font-size="11" fill="#334155">BGM ducking −14 dB</text>
  <text x="690" y="168" font-size="10.5" fill="#64748b">H.264 High · AAC 48k</text>
  <rect x="24" y="204" width="272" height="108" rx="9" fill="#ffffff" stroke="#b45309"/>
  <text x="36" y="226" font-size="12" font-weight="700" fill="#b45309">5 · Loudness</text>
  <text x="36" y="246" font-size="11" fill="#0f172a">×0.70 headroom → loudnorm 2-pass</text>
  <text x="36" y="264" font-size="11" fill="#0f172a">→ alimiter 0.75 → AAC 256k</text>
  <text x="36" y="282" font-size="11" fill="#334155">master −15.6 LUFS · TP ≤ −1.0</text>
  <text x="36" y="300" font-size="10.5" fill="#64748b">web 128k · alimiter 0.68</text>
  <rect x="314" y="204" width="272" height="108" rx="9" fill="#ffffff" stroke="#b45309"/>
  <text x="326" y="226" font-size="12" font-weight="700" fill="#b45309">6 · QC re-measured</text>
  <text x="326" y="246" font-size="11" fill="#0f172a">ffprobe · ebur128 · black/freeze</text>
  <text x="326" y="264" font-size="11" fill="#0f172a">faster-whisper small check</text>
  <text x="326" y="282" font-size="11" fill="#334155">subtitles 44/44 · black 0 · freeze 0</text>
  <text x="326" y="300" font-size="10.5" fill="#64748b">08:28 first · 08:46 identical</text>
  <rect x="604" y="204" width="272" height="108" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="616" y="226" font-size="12" font-weight="700" fill="#334155">7 · dramafast platform</text>
  <text x="616" y="246" font-size="11" fill="#0f172a">Next.js 16 · Supabase · Polar</text>
  <text x="616" y="264" font-size="11" fill="#0f172a">EP 1 to 3 free · EP 4 locked</text>
  <text x="616" y="282" font-size="11" fill="#334155">Vitest 42/42 · 0 real payments</text>
  <text x="616" y="300" font-size="10.5" fill="#64748b">live at dramafast.vercel.app</text>
  <text x="24" y="340" font-size="11" fill="#64748b">Source: deliverables/short-drama-pilot/PLAN.md · QC_REPORT.md · work/qc_report.json · dramafast/BOOK_ARCHIVE_PLATFORM.md</text>
</svg>
<figcaption>Figure 2. The seven pipeline steps. Step 3 (Vidu) and steps 5 to 6 carry the numbers this post re-measured.</figcaption>
</figure>

## A subtitle arriving 0.1 seconds before the voice is normal

Subtitles are ASS events. The typeface is Noto Sans KR 700 at 64 px, white with a 5 px black outline and a 2 px shadow, bottom-aligned with `MarginV 545`, which puts the centre of the caption at y≈1343, 70.0% of the 1920-pixel frame height. Inner-voice lines sit in double angle quotes as violet italic at 62 px. Lines longer than 975 px shrink to 46 to 64 px, break into two balanced lines at a comma, and lock the break with the `WrapStyle 2` setting.

Caption timing comes from the dialogue audio. A voice activity threshold at −35 dB finds the spoken span in the Fish Audio file, and each caption starts 0.05 s before the speech onset and ends 0.20 s after the speech end. The caption needs to lead the voice slightly so the eye can follow, and the 44 caption events map one to one onto the spoken lines.

To check the timing we let the audio speak again. The finished master is decoded to 16 kHz mono and fed to faster-whisper 1.2.1 `small` with word timestamps. Words whose midpoint falls inside the caption window ±0.12 s are collected and compared with the caption text after stripping punctuation and spaces, keeping only letters and digits, with SequenceMatcher as the similarity score.

<!--code:work/qc_episodes.py-- (comparison core)-->
```python
inw = [w for w in words if (w[0] + w[1]) / 2 >= t0 - 0.12 and (w[0] + w[1]) / 2 <= t1 + 0.12]
sim = SequenceMatcher(None, norm(caption), norm("".join(w[2] for w in inw))).ratio()
# pass when sim >= 0.70 · 44 of 44 captions passed
```

| Episode | Subtitles | Match (≥0.70) | Similarity mean | Similarity min | First-word offset mean | Max |
|---|---:|---:|---:|---:|---:|---:|
| EP.01 | 15 | 15/15 | 0.949 | 0.750 | 0.099 s | 0.39 s |
| EP.02 | 16 | 16/16 | 0.936 | 0.750 | 0.252 s | 0.55 s |
| EP.03 | 13 | 13/13 | 0.961 | 0.857 | 0.333 s | 0.63 s |
| Total | 44 | 44/44 | 0.949 | 0.750 | 0.228 s | 0.63 s |

All 44 clear 0.70 and the mean similarity runs from 0.936 to 0.961. A positive first-word offset means Whisper caught the first word after the caption had already started, so the caption leads the voice by 0.10 to 0.33 seconds on average. The three lowest scores at 0.75 are two inner-voice lines, where reverb makes the speech recogniser hear the wrong syllable, and one lobby line in Episode 2 where the recogniser dropped its first word.

<figure>
<img src="/blog/assets/2026-12-26/drama-subsync-en-1226.png" alt="Terminal capture: Whisper subtitle sync re-run on 2026-12-26. faster-whisper 1.2.1 small, word timestamps, window ±0.12 s. EP01: 15 subtitles, 15/15 matched, similarity mean 0.949 min 0.750, first-word offset mean 0.099 s max 0.39 s. EP02: 16 subtitles, 16/16, 0.936 and 0.750, 0.252 s mean and 0.55 s max. EP03: 13 subtitles, 13/13, 0.961 and 0.857, 0.333 s mean and 0.63 s max. Total 44 subtitles, 44/44, mean similarity 0.936 to 0.961. Caption start is speech onset minus 0.05 s, caption end is speech end plus 0.20 s." width="820" height="320" loading="lazy" decoding="async">
<figcaption>Figure 3. The subtitle sync check re-run at 08:46. All 44 captions clear the threshold, and the first word lands after the caption starts.</figcaption>
</figure>

## The sound was matched to −15.6 LUFS twice

The mix joins three tracks: dialogue, effects and music. Dialogue takes a per-speaker gain: 0 dB for the lead, +3 for the husband, −2.5 for the team leader, −0.5 for the chairwoman and 0 for the preview, after which the whole voice track is normalised to −18 dBFS RMS. Inner-voice lines pass through `lowpass 6.2k` and `aecho` for reverb, with a ringing effect at the start. The effects are numpy-synthesised: an opening boom, a whoosh, a tick and the ringing. Three music tracks are faded in and out per segment and ducked by −14 dB against the voice envelope, with a 60 ms attack and a 420 ms release.

The master chain runs as follows. The mix gets ×0.70 headroom, then loudnorm 2-pass at I=−15.6, TP=−1.5, LRA=11, then `alimiter(0.75)`, then AAC 256k. The lightweight web copy uses AAC 128k and a tighter `alimiter(0.68)` limiter.

| Episode | Master LUFS | TP dBFS | LRA | Web LUFS | Web TP | Web size |
|---|---:|---:|---:|---:|---:|---:|
| EP.01 | −15.7 | −2.1 | 5.6 | −15.8 | −1.9 | 13.17 MB |
| EP.02 | −15.6 | −1.7 | 5.8 | −15.7 | −1.7 | 14.27 MB |
| EP.03 | −15.6 | −1.4 | 5.5 | −15.7 | −1.7 | 13.90 MB |

On the first pass the true peak after loudnorm rose to −0.3 dBFS and clipped. The summed peak of dialogue, effects and music at the same instant went past 0 dBFS. The ×0.70 headroom and the limiter brought the master true peak down to −2.1, −1.7 and −1.4 dBFS. The web copy gained about 1 dB again in the AAC 128k re-encode, so its limiter sits tighter at 0.68.

<figure>
<img src="/blog/assets/2026-12-26/drama-qc-en-1226.png" alt="Table capture: QC re-run of the vertical short drama, episodes 1 to 3, 2026-12-26 08:46 KST. Master 1080×1920 at 30 fps, lengths 53.20, 57.99 and 56.47 s, sizes 71.94, 49.35 and 55.88 MB. Master loudness −15.7, −15.6, −15.6 LUFS; true peak −2.1, −1.7, −1.4; LRA 5.6, 5.8, 5.5. Web copies 13.17, 14.27, 13.90 MB at −15.8, −15.7, −15.7 LUFS. black 0, freeze 0. Subtitle ASR match 15/15, 16/16, 13/13; similarity 0.949, 0.936, 0.961; first-word offset 0.099, 0.252, 0.333 s." width="820" height="560" loading="lazy" decoding="async">
<figcaption>Figure 4. The QC table re-measured at 08:46. Every cell matched the 08:28 original.</figcaption>
</figure>

## Even stills move every frame

Empty and frozen frames are hard to catch by eye, so `blackdetect` and `freezedetect` measure them. blackdetect reports black lasting more than 0.3 s; freezedetect reports a span longer than 1.2 s where the pixels barely change. All three episodes return zero on both.

The still cuts stay at zero because of `zoompan`. Inner-voice stills, the reaction insert and the end cards each get a slow push from 1.00 to 1.06 or 1.10, so the pixels change every frame. The end card moves from 1.00 to 1.035. Every cut carries dialogue, effects or music together with that motion.

## Eleven things broke, each written down as a number

The pipeline did not pass on the first try. Writing down each failure with its cause saves the next round from fixing the same spot twice. These are the 11 failures that actually occurred in this pilot.

| # | Symptom | Cause | Fix |
|---|---|---|---|
| 1 | TTS "I'm divorcing you" heard as a mangled first syllable | the same voice smears certain consonants | regenerate with different punctuation |
| 2 | "unemployed" and "can never come" heard wrong | liaison smears the syllables | split with an ellipsis and regenerate (4.73 to 6.09 s) |
| 3 | Fish returns 400 on `prosody.speed` | the free model does not support speed | drop speed, shape breath with punctuation |
| 4 | Vidu S3 `InternalServiceFailure` on one clip | the audio was 0.68 s, too short | pad with silence to 2.28 s and retry, success for 3 credits (no refund for the failed call) |
| 5 | Avatar output is 1080×1918 | 9:16 output loses 2 pixels | normalise to 1080×1920 in the assembly |
| 6 | BGM at −91 dB in the Episode 1 b-roll | wrong filter_complex input index | fix the index and replace sidechain with numpy envelope ducking |
| 7 | True peak −0.3 dBFS after loudnorm, clipping | summed peak above 0 dBFS | ×0.70 headroom plus `alimiter 0.75` |
| 8 | Web true peak −0.5 dBFS | AAC 128k overshoot | `alimiter 0.68` on the web encode |
| 9 | faster-whisper PyAV TypeError | PyAV version mismatch | decode to 16 kHz WAV with ffmpeg and feed a numpy array |
| 10 | Avatar clips lost to a shell timeout | results never retrieved after submit | resumable batch resubmitted; about 7 credits recorded as lost |
| 11 | Two subtitle lines overlap | 29 to 36 character lines do not fit at 1080 px | auto-shrink to 46 to 64 px and break at a comma |

## We measured picture, sound and subtitles with different tools, then measured again

Today's QC uses five tools. ffprobe reads resolution, frame rate, codecs, length and size; `ebur128=peak=true` reads LUFS, LRA and true peak; blackdetect and freezedetect find empty and frozen spans; faster-whisper checks subtitle sync. The first run at 08:28 left `work/qc_report.json`, and a re-run at 08:46 with the same script matched every cell of the original.

What these checks do not prove belongs in the same paragraph. The 44 of 44 is a comparison against an automatic speech recogniser, not a human transcript. The thresholds, similarity 0.70, the ±0.12 s window and the 1.2 s freeze length, are values we chose. The naturalness of the lip sync, the quality of the acting and the emotion in the voices are not measured by any of these numbers. No human listening test has been run yet.

Episodes 1 to 3 are the free pilot and Episode 4 onward is locked. The last 6 seconds of Episode 3 carry the Episode 4 preview, and the end card reads "Episode 4 onward: coins or VIP". The place that will serve those screens is `dramafast`, built on the ShipFast stack (Next.js 16, Supabase, Polar). Eight tables with a `drama_` prefix sit inside the shared Supabase project with row-level security on, and the app passes Vitest 42 of 42, `tsc`, `eslint` and `next build`. Real payments: 0. The three episodes are not uploaded to the platform yet and wait for a review.

---

**References**

- Korean edition: https://changgi.archives.ai.kr/blog/posts/short-drama-pilot-qc.html
- dramafast (live) — https://dramafast.vercel.app
- Faster-Whisper word timestamps — https://github.com/SYSTRAN/faster-whisper
- FFmpeg filters — ebur128, blackdetect, freezedetect — https://ffmpeg.org/ffmpeg-filters.html
- Earlier post — After 74 Release Gates, Trusting an Agent Came Down to Writing a Failure List: https://changgi.archives.ai.kr/blog/en/posts/agent-retro-failure-list.html
- Earlier post — When Screen Sharing Failed 44 Minutes Into a Live Class of 50 Civil Servants: https://changgi.archives.ai.kr/blog/en/posts/fiu-offline-portal-fallback.html
