---
title: 191 Green Tests, Then One Real Phone Call Broke Four Things
slug: five-real-calls
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/five-real-calls.html
image: https://changgi.archives.ai.kr/blog/og/five-real-calls-en.png
status: drafted
generated_at: '2026-12-18T08:57:33+09:00'
---

The voice agent had 191 passing tests at 00:53. Seven minutes later a real phone call broke it four times in three minutes.

Voice agents are usually tested turn by turn, with the transcript assumed correct and the call state fixed by the test. On a real line the recognizer truncates words, callers interrupt, and two code paths can read the same setting differently, none of which a single-turn test can catch.

What we built:
• In 3 minutes 3 seconds the live call produced four defects: a greeting and an answer that contradicted each other about recording, a truncated threshold fragment that turned a 12 million won transaction into 22 million, an unrecognized hang-up phrase, and 19 repeats of the silence prompt.
• Five calls and 649 seconds in total produced six defects; the repair grew the suite from 191 to 229 tests, and the hold and handoff worked on a live call at 01:21.
• The agent never approves a transaction: when a suspicious transaction and a hesitant caller appear together it tells the caller to stop, and the compliance officer makes the decision.

Move every sentence a real call produced into the test suite, because the defects that survive green tests live in the order between turns rather than inside one.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/five-real-calls.html

#VoiceAI #Twilio #AIAgents #Testing #Fintech
