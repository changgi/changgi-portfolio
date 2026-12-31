---
title: The Gate Now Sits in 57 of 58 Repos. How Do You Know It Actually Stops?
slug: gate-selftest-21-repos-57-of-58
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/gate-selftest-21-repos-57-of-58.html
image: https://changgi.archives.ai.kr/blog/og/gate-selftest-21-en.png
status: drafted
generated_at: '2026-12-31T09:23:05+09:00'
---

The registry said gate-selftest now covers 57 of 58 repositories. I had just added the harness to 21 repos and ran 84 cases: 21 clean, 63 with a defect injected. All passed. Then the CI step that would run it was refused in all 21.

A registry can count a gate because the file exists in the repo's scripts folder. That is how gate-selftest moved from 36 to 57 of 58 repos on 2026-12-31. A file is not enforcement, so the same morning I attached a mutation harness to 21 repositories: it injects a real defect into a rule the unit tests guard, runs the gate, and restores the original bytes by sha256. 84 cases across 21 repos, 41 distinct mutations.

What we built:
• 84 cases = 21 clean + 63 injected defects (41 distinct mutations). Every repo passed 4/4 locally and all 21 CI runs were success with a matching headSha. The harness is byte-identical in all 21 repos (sha256 ff9b30ac...).
• The mutation has to hit a rule the tests actually guard. Path-traversal mutations passed on 4 agent repos, so those were replaced with domain rules. On one repo the URL guard has two layers and both had to be removed in one case.
• All 21 CI runs are green, but none of them ran gate_selftest. The step insert was refused with 'refusing to allow a GitHub App to create or update workflow .github/workflows/ci.yml without workflows permission'. The 21 patched ci.yml files are archived in _ci_gate_workflow/ with a 288-line diff.

Coverage counted by file presence answers a different question from coverage counted by execution. Keep the two numbers apart in the report.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/gate-selftest-21-repos-57-of-58.html

#CI #MutationTesting #GitHubActions #Engineering #Quality
