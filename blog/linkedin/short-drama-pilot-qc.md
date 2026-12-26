---
title: How Do You Check That 44 Subtitles in an AI-Made Vertical Drama Line Up With
  the Sound?
slug: short-drama-pilot-qc
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/short-drama-pilot-qc.html
image: https://changgi.archives.ai.kr/blog/og/drama-qc-en.png
status: drafted
generated_at: '2026-12-26T09:04:29+09:00'
---

We made a vertical short drama with AI: 3 episodes, 57 cuts, 44 lines of dialogue. Then we measured the finished masters three ways. 44 of 44 subtitles matched the sound, the masters sit at −15.6 LUFS, and there are zero black or frozen frames.

On Dec 26 morning we finished the pilot: episodes of 53.17, 57.99 and 56.47 seconds. Fish Audio Korean speech, Vidu S3 avatar lip sync for 38 cuts and Q2 i2v for 9 b-roll shots, assembled in FFmpeg. QC ran twice, at 08:28 and 08:46, with the same result both times.

👉 Cuts: 38 lip-sync avatar clips (141 credits), 9 b-roll, 5 inner-voice stills where the mouth stays shut on purpose, plus 1 insert, 1 preview and 3 end cards. Vidu spend 437 of a 600 cap, Higgsfield 0 calls.

👉 Subtitles: timings come from speech onset minus 0.05 s and end plus 0.20 s. Whisper small word timestamps within ±0.12 s matched 44 of 44 captions, mean character similarity 0.936 to 0.961, with captions leading the voice by 0.10 to 0.33 s.

👉 Sound: two-pass loudnorm and a limiter put the masters at −15.7, −15.6, −15.6 LUFS with true peak −2.1 to −1.4 dBFS; web copies 13.2 to 14.3 MB. blackdetect and freezedetect returned 0 on all three episodes.

🔗 Full post: https://changgi.archives.ai.kr/blog/en/posts/short-drama-pilot-qc.html
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/short-drama-pilot-qc.html
🔗 dramafast (live): https://dramafast.vercel.app

#ShortDrama #Vidu #Whisper #FFmpeg #AIVideo
