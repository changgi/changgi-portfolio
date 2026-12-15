---
title: "How One-Off Field Scripts Became a 48-Skill Catalog Without External CDNs"
slug: field-to-product-toolkit-catalog
lang: en
date: 2026-12-16
category: architecture
summary: "Ad-hoc automation scripts rot as soon as the next project starts. In ai-dev-toolkit v3.58.0, 48 skills (32 runnable, 16 guides), 22 engines (11 offline, 12 free), and 14 libraries live in two JSON registries that compile into a zero-CDN static catalog."
dek: "Collecting files in a folder does not make a reusable product. Separating task workflows from engine pricing and offline constraints—and checking both with a single build command—keeps field tools alive across projects."
tags: ["FieldToProduct", "Harness", "AgentSkills", "Orchestration", "Catalog"]
og: /blog/og/toolkit-en.png
pair: /blog/posts/field-to-product-toolkit-catalog.html
brief:
  question: "How do you turn one-off field scripts into a reusable catalog a whole team can run?"
  answer: "ai-dev-toolkit v3.58.0 separates 48 skills (32 runnable, 16 guides) from 22 engines (11 offline, 12 free) and 14 libraries in JSON registries, compiled into a zero-CDN page with 5/5 doctor checks."
  audience:
    - "Engineers tired of rewriting media and doc scripts across repos"
    - "Tech leads turning field workflows into repeatable products"
    - "Architects routing tasks across paid APIs and offline engines"
  layers:
    - "L1 — Why field scripts rot"
    - "L2 — Skills vs. engine registry"
    - "L3 — Static catalog & doctor"
hook: "We stopped copying old automation scripts across folders and compiled 48 skills and 22 engines into one zero-CDN catalog."
linkedin_problem: "One-off scripts mix workflow rules, model pricing, and machine-specific paths in one file—so the next project ends up rewriting everything from scratch."
linkedin_points:
  - "ai-dev-toolkit v3.58.0 indexes 48 skills (32 runnable, 16 guides) separately from 22 engines (11 offline, 12 zero-cost) and 14 local libraries."
  - "build_catalog.py compiles both JSON registries into a single self-contained HTML page with zero external CDNs for air-gapped or offline inspection."
  - "route_model.py doctor verifies 5 routing checks with 0 problems, keeping docs and live counts aligned."
linkedin_lesson: "Field-to-product engineering starts when you decouple what a workflow requires from which engine pays for or runs it."
hashtags: ["#FieldToProduct", "#AIAgents", "#PlatformEngineering", "#DeveloperTools", "#Automation"]
---

Every engineer knows the feeling of starting a new project and hunting down a script you wrote three weeks ago. You remember slicing PDFs or running an `ffmpeg` pass, you copy the file over, and ten minutes later you are editing hardcoded model names and local paths just to make it run again.

`ai-dev-toolkit` was built to stop that copy-paste cycle. As of December 16, 2026 (`VERSION` `3.58.0`), the repository tracks 48 skills in `skills/index.json` alongside 22 engines and 14 libraries in `models/registry.json` for local and cloud runs.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">Measured baseline</span>

All counts below were verified on December 16, 2026 in `ai-dev-toolkit` `v3.58.0` by running `python3 scripts/build_catalog.py --check --portfolio /workspace/work/changgi-portfolio` and `python3 scripts/route_model.py doctor` in the workspace.
</aside>

## Why folders of scripts never become a product

Ad-hoc scripts usually tangle three separate concerns inside one file: the task workflow (steps and quality gates), the execution engine (API pricing, latency, and offline capability), and environment readiness (whether local binaries exist on this machine).

When those three concerns stay fused, moving a script to an air-gapped VPC or switching from a paid API to a local binary forces a rewrite. Splitting task workflows from engine metadata lets the same skill run on a cloud model today and an offline binary tomorrow without touching the skill specification.

<svg viewBox="0 0 720 220" width="100%" role="img" aria-label="Registry architecture separating skills and engines in ai-dev-toolkit">
  <rect x="0" y="0" width="720" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="34" font-size="15" font-weight="700" fill="#0f172a">ai-dev-toolkit v3.58.0 Registry Architecture</text>

  <rect x="24" y="54" width="205" height="142" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="80" font-size="13" font-weight="700" fill="#1e293b">skills/index.json</text>
  <text x="40" y="106" font-size="12" fill="#334155">- Total skills: 48</text>
  <text x="40" y="128" font-size="12" fill="#334155">- Runnable (run): 32</text>
  <text x="40" y="150" font-size="12" fill="#334155">- Reference (guide): 16</text>
  <text x="40" y="174" font-size="12" fill="#475569">Intents, outputs, and steps</text>

  <rect x="257" y="54" width="205" height="142" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="273" y="80" font-size="13" font-weight="700" fill="#1e293b">models/registry.json</text>
  <text x="273" y="106" font-size="12" fill="#334155">- Total engines: 22</text>
  <text x="273" y="128" font-size="12" fill="#334155">- Offline capable: 11</text>
  <text x="273" y="150" font-size="12" fill="#334155">- Zero-cost (0.0 USD): 12</text>
  <text x="273" y="174" font-size="12" fill="#475569">- Libraries: 14</text>

  <line x1="229" y1="125" x2="257" y2="125" stroke="#475569" stroke-width="2"/>
  <line x1="462" y1="125" x2="490" y2="125" stroke="#475569" stroke-width="2"/>
  <polygon points="490,120 500,125 490,130" fill="#475569"/>

  <rect x="500" y="54" width="196" height="142" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="516" y="80" font-size="13" font-weight="700" fill="#1e3a8a">build_catalog.py</text>
  <text x="516" y="106" font-size="12" fill="#1e40af">- Zero-CDN static HTML</text>
  <text x="516" y="128" font-size="12" fill="#1e40af">- Synced to /toolkit/</text>
  <text x="516" y="150" font-size="12" fill="#1e40af">- route_model doctor: 5/5</text>
  <text x="516" y="174" font-size="12" fill="#1d4ed8">- Reported problems: 0</text>
</svg>

## Separating runnable skills from reference guides and routers

Inside `skills/index.json`, the 48 skills split by `kind` into 32 `run` skills and 16 `guide` skills. Runnable skills invoke deterministic scripts and produce concrete artifacts; guide skills encode design gates, copy checks, and verification rules. That single distinction prevents an automated runner from trying to execute a style guide as a shell command.

Engine selection lives in `scripts/route_model.py`. Out of 22 registered engines, 11 work completely offline and 12 carry zero per-call cost (`cost.usd == 0.0`). Given a task intent—video, audio, document parsing, or verification—plus constraints such as offline-only execution, the router ranks eligible candidates without hardcoding vendor names inside every skill.

<!--code:scripts/build_catalog.py-->
```python
    return {
        "version": version,
        "built": datetime.now().strftime("%Y-%m-%d"),
        "skills": skills, "engines": engines, "libraries": libs,
        "counts": {
            "skills": len(skills),
            "run": sum(1 for s in skills if s["kind"] == "run"),
            "engines": len(engines),
            "free": sum(1 for e in engines if e["free"]),
            "libs": len(libs),
        },
    }
```

## Keeping catalog numbers and routing checks in sync

| Check Item | Source or Command | Measured Today | Purpose |
|---|---|---|---|
| Toolkit version | `VERSION` | `3.58.0` | Pins release baseline |
| Skill inventory | `skills/index.json` | 48 (`run` 32, `guide` 16) | Distinguishes CLI tools vs. guides |
| Engine registry | `models/registry.json` | 22 (11 offline, 12 free) | Enables cost and VPC routing |
| Helper libraries | `models/registry.json` | 14 | Tracks local pipeline dependencies |
| Catalog sync check | `build_catalog.py --check` | 5 JSON counts match (exit 0) | Keeps `/toolkit/` page accurate |
| Router self-check | `route_model.py doctor` | `routing_checks: 5`, `problems: []` | Catches broken or missing paths |

`build_catalog.py` compiles both JSON registries and `VERSION` into a single static HTML page (`/toolkit/index.html`) with zero external CDNs or remote fonts. Opening the file locally without network access still renders the full filterable table.

## What makes a field script safe to hand to another engineer

Copying a working script from one repository to another fails for predictable reasons. The original author remembers which environment variables must be exported, which directory holds intermediate assets, and which flags avoid overwriting production files. A new teammate—or an autonomous sub-agent running weeks later—has none of that unwritten context.

Packaging a field workflow into a toolkit skill forces those hidden assumptions into explicit metadata. Every entry in `skills/index.json` declares its intent tags, expected inputs, produced artifacts, and ordered steps. When a workflow involves side effects such as publishing to a live repository or pushing a production build, the skill separates dry-run verification from the final write step so an automated gate or human reviewer can inspect the diff before anything changes externally.

Engine routing follows the same discipline. When a task specifies an offline constraint—common in public-sector or regulated VPC deployments—`route_model.py` filters out cloud-only APIs and selects among the 11 offline-capable engines without requiring edits to the calling script. When cost sensitivity matters, the 12 zero-cost engines surface first, while paid video or image models remain available behind explicit selection. That separation means a workflow tested on a local laptop with free binaries keeps the same interface when promoted to higher-tier cloud engines.

## Preventing documentation drift with automated checks

The fastest thing to rot in any internal toolkit is a hand-typed count in a README. Someone adds two skills and forgets to update the overview page. Giving `build_catalog.py` a `--check` flag and pairing it with `route_model.py doctor` turns inventory hygiene into a fast command that exits with zero problems only when skills, engines, and routing paths align.

In our daily workflow, that same verification habit sits upstream of deployment. Rather than trusting that a new skill or engine entry was copied correctly into the portfolio site, `build_catalog.py --check` compares the live registry counts against the generated output and prints the exact JSON summary (`skills: 48`, `run: 32`, `engines: 22`, `free: 12`, `libs: 14`). If a file goes missing or a routing rule breaks, `route_model.py doctor` flags it before any downstream pipeline depends on it.

Turning field scripts into a durable product takes two habits: keeping workflow definitions separate from execution engines, and letting a build check verify the inventory instead of trusting memory.
