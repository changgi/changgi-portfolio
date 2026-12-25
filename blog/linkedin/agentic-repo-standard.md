---
title: Handing a Repository to an Agent? Why PRODUCT.md and verify Have to Be Gates
slug: agentic-repo-standard
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/agentic-repo-standard.html
image: https://changgi.archives.ai.kr/blog/og/repostd-en.png
status: drafted
generated_at: '2026-12-25T09:15:40+09:00'
---

Handing a repository to an agent? Without a file that can return FAIL, every session works to a different bar.

Four of Boris Cherny's twelve Claude Code practices fit a repository as files: a verify skill, weekly maintenance, three principle documents and numeric budgets. We built them into ai-dev-toolkit 3.76.0 as agentic-repo-standard and re-ran every gate this morning.

👉 Documents become gates when they are counted: the PRODUCT document needs 8+ lines and all 4 sections, the DESIGN document 5+ lines and 4 of 5 topics, the SECURITY document 8+ lines and all 6 sections including a STRIDE threat model. RS-1 to RS-10 add up to 100 points; any FAIL returns exit code 1.

👉 A verify skill is not a description: the recipe verify.recipe.v1 carries build, launch, checks, budgets and skip_policy fail. Today's run passed in 0.32 s: build 0.018 s, loopback server ready in 209 ms against a 5000 ms budget, checks 2 of 2, one unmeasured budget left out of the pass count.

👉 The gates get tested: 46 unit tests in 2.088 s, 14 of 14 broken copies caught, a broken copy scoring 58.0 with RS-3, RS-5, RS-6 and RS-7 failing. Recipes for shipfast-ai, nextsast and korea-archive-mcp pass schema checks and have not been run yet.

Turn each practice into a file that can fail.

🔗 Full post: https://changgi.archives.ai.kr/blog/en/posts/agentic-repo-standard.html
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/agentic-repo-standard.html
🔗 claude-code-best-practice: https://github.com/shanraisshan/claude-code-best-practice

#AIAgents #ClaudeCode #AgentSkills #MCP #CodeQuality
