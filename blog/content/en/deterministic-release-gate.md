---
title: "How Do You Prove a Gate Scored the Same File Twice?"
slug: deterministic-release-gate
lang: en
date: 2026-12-15
category: publicax
summary: "A machine-scored 66.7 is worth nothing to a reviewer unless three things are also true: the same file scores the same tomorrow, the check actually ran, and nobody edited the record. This is a gate that answers all three — deterministic scoring, a hash-chained audit trail, and an HMAC signature that fails loudly when one number is changed."
dek: "Determinism is a claim until you compare two runs. We scored the same page twice, stripped the timestamp and matched the sha256 of the output, then chained three steps by hash and signed the result. Changing a single score field dropped verification to FAIL with exit code 1."
tags: ["determinism", "audit trail", "HMAC", "release gate", "agents"]
og: /blog/og/deterministic-release-gate-en.png
pair: /blog/posts/deterministic-release-gate.html
brief:
  question: "Can a machine score be handed to a reviewer as evidence rather than an assertion?"
  answer: "Score the same file twice and match the hash of the output, chain check-fix-recheck by hash, then sign with HMAC-SHA256. Change one score and verification fails with exit code 1."
  audience:
    - "Teams preparing a submission to a public agency or a contest"
    - "Reviewers who must show evidence to an auditor"
    - "Leads who check work produced by agents"
  layers:
    - "Layer 1 — determinism"
    - "Layer 2 — scope"
    - "Layer 3 — signed evidence"
hook: "A score of 66.7 means nothing to a reviewer until you can show it was 66.7 yesterday too, and that nobody edited the file."
linkedin_problem: "Agents now produce pages, reports and scores at a rate no one can re-check by hand. The moment you hand a machine's score to a reviewer, the questions change from 'what is the score' to 'prove it'."
linkedin_points:
  - "Score the same file twice and compare the output with the timestamp stripped. Same sha256 or the claim of determinism is fiction."
  - "Chain each step to the previous one by hash and sign the chain with HMAC-SHA256. One edited score flips verification to FAIL and names the step."
  - "The gate never says 'passed'. It says pending-human and exits non-zero, because publishing is a person's decision, not the machine's."
linkedin_lesson: "A gate that scores everything teaches people to ignore gates. Three real pages scored 66.7, 33.3 and 0.0 today — the 0.0 was not a bad page, it was the wrong page for this gate."
hashtags: ["#Determinism", "#AuditTrail", "#AIAgents", "#PublicSector", "#ReleaseGates"]
---

Imagine showing a reviewer a machine-scored 66.7 the night before a submission deadline. The reviewer does not ask what the score means. They ask whether it was 66.7 yesterday as well, whether the check actually ran, and whether anyone edited the record afterwards. Without an answer to each, the number is a claim, not evidence.

This is a short account of the tool that produces those answers. `public-sector-gate` judges a submission page against three static gates. `evidence_chain` records the check, the suggested fix and the re-check, then signs the record. Today I scored three pages, ran the same file twice, and edited a signed score to watch verification collapse.

## A reviewer needs a trail, not a number

Automated scoring is everywhere. The trouble starts when the score leaves the machine. The code that produced it may have changed since, a second run may return 70.0 instead of 66.7, and someone may have opened the result file and typed a nicer number. In all three cases, "it scored 66.7" proves nothing.

Three separate pieces of evidence are needed.

| Question | Evidence required | What this tool does |
|---|---|---|
| Does the same input produce the same score? | A comparison of two runs | sha256 of the JSON with the timestamp removed |
| Did the check actually run? | Per-step history with each step's input | check, then fix plan, then re-check, each recording the target hash |
| Was the record left alone? | A signature over a chain | HMAC-SHA256 over steps that carry the previous step's hash |

Without the first, the score cannot be reproduced. Without the second, a result exists with no process behind it. Without the third, there is no reason to trust the process.

## Three gates look at three different things

Judgement is static. No network calls, only HTML and Markdown files. There are three gates, and the score is the pass count scaled to 100, so it can only land on 33.3, 66.7 or 100.

| Gate | What it checks | The typical failure |
|---|---|---|
| ① `frame` | Inside the first 1,600 characters: generic public-administration language plus a before/after contrast | A hero that opens with one agency's name and one statute, so a manager from another ministry reads it as somebody else's project |
| ② `bench` | Quantitative metrics stated with sample, measurement conditions and limits | "Precision 100%" with no statement of what was measured, on which sample |
| ③ `offline` | A named local sLLM plus zero-byte, no-upload or loopback evidence | A line that says "air-gap ready" and nothing about how |

<!--code:scripts/public_gate.py-->
```python
HERO_CHARS = 1600          # how much text counts as the first screen
...
def grade(score: float) -> str:
    return "A+" if score >= 95 else "A" if score >= 85 else "B" if score >= 75 else "C" if score >= 60 else "D"
...
score = round(100 * passed / len(results), 1)
```

Three possible scores is a design choice. Split the gate finer and you get 87.3, a number nobody can explain. The useful output is which gate failed and why, with the matched vocabulary as the reason.

## Same file, same score — verified by comparison

Writing "deterministic" in a docstring proves nothing. I scored the same file twice, two seconds apart.

| Item | Value |
|---|---|
| Target | `changgi-portfolio/index.html` |
| Score | **66.7 (C)**, 2 of 3 gates passed (failed: `frame`) |
| First run | 2026-12-15T09:25:14 |
| Second run | 2026-12-15T09:25:16 |
| sha256 of the JSON minus `generated` | `0380c57f8bae692b…`, identical across runs, 951 bytes |

Remove the run timestamp and the two outputs are byte-identical. No randomness, no clock, no ordering dependency in the verdict. The comparison itself is a check anyone can repeat.

## The gate never says it passed

This is where the reversible work stops. Scoring can run unattended to the end; submitting, deploying and publishing are a person's click. The tool labels that boundary in words.

<!--code:evidence engine — outcome-->
```python
if after >= 95 and all(g["ok"] for g in rep2["gates"]):
    outcome = "resolved"
elif after > before:
    outcome = "improved-pending-human"
else:
    outcome = "pending-human" if plan else "unchanged"
```

Today's 66.7 landed on `pending-human`. A gate is still failing, a fix template has been proposed, and filling that template is human work. The report says so in that language, and the state is never dressed up as green.

Exit codes follow the same rule. With `--gate`, a failing gate returns 1. Without it, the run is informational and returns 0. A pipeline attaches the former; a person browsing results gets the latter.

<figure>
<svg viewBox="0 0 900 470" role="img" aria-label="Diagram: three steps — check, fix plan, recheck — each carrying the previous step's hash, followed by an HMAC-SHA256 signature. Verification checks both the chain and the signature. Editing any score field turns verification into FAIL.">
  <defs>
    <marker id="ar5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#6b7280"/>
    </marker>
  </defs>
  <g font-family="Noto Sans, sans-serif" font-size="13" fill="#1f2937">
    <text x="24" y="34" font-size="12" font-weight="700">Audit trail — each step carries the previous hash</text>

    <rect x="24" y="52" width="180" height="86" rx="10" fill="#eef2ff" stroke="#6366f1"/>
    <text x="114" y="76" text-anchor="middle" font-weight="700">1 check</text>
    <text x="114" y="96" text-anchor="middle" font-size="11" fill="#4b5563">66.7 (C), frame failed</text>
    <text x="114" y="116" text-anchor="middle" font-size="11" fill="#64748b">hash 759e1ec0e0c5</text>

    <path d="M204 95 L244 95" stroke="#6b7280" marker-end="url(#ar5)"/>

    <rect x="250" y="52" width="180" height="86" rx="10" fill="#f9fafb" stroke="#d1d5db"/>
    <text x="340" y="76" text-anchor="middle" font-weight="700">2 fix</text>
    <text x="340" y="96" text-anchor="middle" font-size="11" fill="#4b5563">1 template, suggestion only</text>
    <text x="340" y="116" text-anchor="middle" font-size="11" fill="#64748b">hash 3b6d741109de</text>

    <path d="M430 95 L470 95" stroke="#6b7280" marker-end="url(#ar5)"/>

    <rect x="476" y="52" width="180" height="86" rx="10" fill="#f9fafb" stroke="#d1d5db"/>
    <text x="566" y="76" text-anchor="middle" font-weight="700">3 recheck</text>
    <text x="566" y="96" text-anchor="middle" font-size="11" fill="#4b5563">66.7 (C), unchanged</text>
    <text x="566" y="116" text-anchor="middle" font-size="11" fill="#64748b">hash 38c3879499a7</text>

    <path d="M656 95 L696 95" stroke="#6b7280" marker-end="url(#ar5)"/>

    <rect x="702" y="52" width="174" height="86" rx="10" fill="#ecfdf5" stroke="#10b981"/>
    <text x="789" y="76" text-anchor="middle" font-weight="700">signature</text>
    <text x="789" y="96" text-anchor="middle" font-size="11" fill="#4b5563">HMAC-SHA256</text>
    <text x="789" y="116" text-anchor="middle" font-size="11" fill="#64748b">key fp 535de7e9…</text>

    <rect x="24" y="164" width="852" height="70" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="44" y="190" font-size="12" font-weight="700">Verification reads the chain and the signature together</text>
    <text x="44" y="212" font-size="12" fill="#334155">1. does each step's prev equal the previous hash?  2. does the signature equal a fresh HMAC of this content with this key? (compare_digest)</text>

    <rect x="24" y="252" width="410" height="196" rx="10" fill="#ecfdf5" stroke="#10b981"/>
    <text x="44" y="278" font-size="12" font-weight="700">Untouched evidence</text>
    <text x="44" y="302" font-size="12" fill="#065f46">PASS · 3 steps · key fp 535de7e96003edb0</text>
    <text x="44" y="328" font-size="11" fill="#475569">check, fix plan, recheck</text>
    <text x="44" y="348" font-size="11" fill="#475569">outcome: pending-human</text>
    <text x="44" y="374" font-size="11" fill="#475569">a signature over the history, not over a claim of success</text>
    <text x="44" y="404" font-size="12" fill="#065f46">exit 0</text>

    <rect x="466" y="252" width="410" height="196" rx="10" fill="#fef2f2" stroke="#ef4444"/>
    <text x="486" y="278" font-size="12" font-weight="700">One score edited to 95.0</text>
    <text x="486" y="302" font-size="12" fill="#991b1b">FAIL · step 3</text>
    <text x="486" y="328" font-size="11" fill="#7f1d1d">✗ check: content was tampered with</text>
    <text x="486" y="348" font-size="11" fill="#7f1d1d">✗ signature mismatch — evidence or key changed</text>
    <text x="486" y="374" font-size="11" fill="#475569">the failing step is named</text>
    <text x="486" y="404" font-size="12" fill="#991b1b">exit 1</text>
  </g>
</svg>
<figcaption>Check, fix plan and recheck chained by hash, then signed. Edit one number and the report names the step that broke.</figcaption>
</figure>

## One character is enough to break the signature

The evidence file is human-readable JSON, which means a person can edit it, which means it needs verification. Verification has two layers. Each step must carry the previous step's hash, and the signature must match a fresh HMAC computed with the key file, compared with `hmac.compare_digest`.

<!--code:scripts/evidence_chain.py (message strings shown in English)-->
```python
def verify(evidence_path: Path, key_path: str | None) -> tuple[bool, list[str]]:
    prev = ""
    for step in doc.get("steps", []):
        if step.get("prev") != prev:
            problems.append(f"{step.get('name')}: chain was broken")
        prev = step.get("hash", "")
    key_file = Path(key_path) if key_path else evidence_path.parent / "evidence.key"
    expect = sign(payload, key_file.read_bytes())
    if not hmac.compare_digest(expect, doc.get("signature", {}).get("value", "")):
        problems.append("signature mismatch — evidence or key changed")
```

I changed the score in step 1 from 66.7 to 95.0. Verification returned FAIL with exit code 1 and two lines: `check: content was tampered with` and `signature mismatch — evidence or key changed`. The chain catches edits that the signature alone cannot localize; the signature catches edits the chain alone cannot detect. Running both is what makes the trail usable.

The key file `evidence.key` is 32 bytes, written next to the evidence, mode 0600. Lose the key and old evidence can no longer be verified. Change the key and the fingerprint changes, which is why the fingerprint travels with the report.

## When a page outside the gate's scope scores 0.0

I scored three pages today.

| Page | Score | Passed | Failed gates |
|---|---|---|---|
| Portfolio home | **66.7 (C)** | 2/3 | `frame` — no before/after contrast in the first screen |
| One blog post (zero-leak) | **33.3 (D)** | 1/3 | `frame`, `bench` |
| Archive plugin guide | **0.0 (D)** | 0/3 | all three |

The 0.0 is not a page defect. Those three are published documentation pages, not submission pages. An agency name in the hero with no before/after contrast is correct for them. So is the absence of a benchmark table, and so is the absence of a local-sLLM section.

The mistake is pointing the gate at them. Without that distinction a scoring tool fails in both directions: it scares people with 0.0 on pages that were never in scope, or the thresholds get blunted until everything passes. Either way the score stops meaning anything.

That is why the gate states its scope alongside its rules. The target is a first screen built for a submission or a review. An option such as `--allow-missing offline` skips a gate, and the skip is recorded with the reason. A skipped gate is still a fact in the trail.

## What we re-measured today

| Item | Value |
|---|---|
| Gate regression suite | **17 checks, all passing** |
| Evidence regression suite | **6 checks passing** (0.294 s) |
| Determinism | identical sha256 of JSON minus `generated`, 951 bytes across two runs |
| Steps in the trail | 3, with 3 chained hashes |
| Signature | HMAC-SHA256, key fingerprint `535de7e96003edb0` |
| Tamper detection | one score field changed → FAIL, exit code 1 |

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">Measured 15 December 2026, 09:25 KST</span>

- Three scoring runs, two evidence runs (original and tampered), and two regression suites, all in the same window.
- Zero network requests. Scoring reads local files, and so does verification.
- The key fingerprint came from a key generated in that folder, so it differs if you run this elsewhere.
</aside>

## What this structure does not do

It cannot tell you whether the first screen actually persuades anyone. It sees vocabulary and a contrast structure; whether the sentence is good is a human reading. It does not verify that a number in a benchmark table is true. It only checks that a sample and conditions sit next to the metric. A wrong precision figure passes the gate, and a person catches it later.

The evidence has the same boundary. A signature proves the file has not changed since it was signed by this key. It makes no claim about whether the contents are right. That sentence sits at the top of the report for exactly that reason.

The tool earns its place when a score needs explaining, rather than when a score needs raising. If you can show that 66.7 matched yesterday's run, that three steps happened, and that no one edited the record, then 66.7 stops being an excuse and becomes something a reviewer can accept.

<aside class="callout" markdown="1">
<span class="callout__label">Where to check</span>

- Gate and evidence engine — https://github.com/changgi/ai-dev-toolkit/tree/main/skills/public-sector-gate
- Rules and regression tests — https://github.com/changgi/ai-dev-toolkit/tree/main/skills/public-sector-gate/tests
- An example target — https://changgi.archives.ai.kr/
</aside>

*Scores, hashes and fingerprints were produced locally on 15 December 2026 at 09:25 KST. The determinism comparison hashes a sorted serialization of the JSON with the run timestamp removed. Edit the target file and the same page scores differently, so re-run before quoting these numbers.*
