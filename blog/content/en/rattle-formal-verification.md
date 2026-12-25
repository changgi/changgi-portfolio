---
title: "If a Machine Proves the AI's Code, What Is Still Left to Trust?"
slug: rattle-formal-verification
lang: en
date: 2026-12-25
category: agents
summary: "Anthropic published Rattle on December 17 as a research preview: a Rust-like language whose functions carry requires and ensures contracts, proved down to x86-64 bytes. Before that we had split 17 rules across 5 amendments with Z3 in 0.43 to 0.71 seconds and run 1,827 tests through a 93-stage release gate."
dek: "Formal verification works as far as the contract is right. Here is where Rattle's own README draws the trust boundary, next to what we measured with Z3 and a 93-stage gate."
tags: ["Rattle", "Formal Verification", "Z3", "AI Agents", "Release Gates"]
og: /blog/og/rattle-en.png
pair: /blog/posts/rattle-formal-verification.html
brief:
  question: "How far can a machine prove the code an AI wrote?"
  answer: "Rattle proves a contract to x86-64 bytes, while its front end and the contract stay a human review task. We split 17 rules across 5 amendments with Z3 in 0.43 to 0.71 seconds and ran 1,827 tests through a 93-stage gate."
  audience:
    - "Engineers verifying code written by agents"
    - "Practitioners who receive AI verdicts in audit and security work"
    - "Leaders bringing formal verification and release gates into a team"
  layers:
    - "L1 — contract to bytes"
    - "L2 — where trust begins"
    - "L3 — Z3 and a 93-stage gate"
    - "L4 — who signs the contract"
hook: "Anthropic released Rattle on December 17: a Rust-like language that proves function contracts down to x86-64 bytes. Its own README lists where the proof stops. We put that list next to a Z3 run and a 93-stage gate from the same morning."
linkedin_problem: "When an agent writes the code, tests only cover the inputs we thought of. Rattle shows how far a machine can prove a contract, and where a human still has to sign it."
linkedin_points:
  - "Rattle is a research preview, Apache-2.0, x86-64 Linux only, and not security audited. Contracts use requires and ensures in AnTT, and verified backends carry the proof to the bytes. The front end is trusted and the x86/Linux model is tested, not proved."
  - "Same morning, our Z3 semantic diff ran 17 rules across 5 amendments in 0.43 to 0.71 seconds. A CTR threshold change from 10M to 20M KRW flipped R4 for 9,000,000 KRW twice: alert before, clear after, a missed detection. sha256 was identical on three runs and 0 bytes left the machine."
  - "Doc AI RAG Ops closed stage 93 at 08:29 with 1,827 tests: 1,824 passed, 0 failed, 3 skipped, coverage 96.27%. Skipped is not counted as passed. NextSAST has 171 L1 rules and 1,581 collected tests, with its gate self-test at 4 of 4."
linkedin_lesson: "Write the contract first, make the machine check what it can, and put every assumption you cannot prove at the top of the report."
hashtags: ["#FormalVerification", "#AIagents", "#Rattle", "#Z3", "#ReleaseGates"]
---

On December 17, Anthropic published Rattle on GitHub, a language that aims at "prove it right" more than "write it well". Every function carries a `requires` and an `ensures` contract, the contracts are checked by a proof assistant called AnTT, and the chain runs down to the bytes of an x86-64 executable. The first line of the repository says the project is a research preview: not maintained, and not accepting contributions.

We had been circling the same question before it appeared. On December 14 we used Z3 to ask which verdicts one amended rule would flip, and at 08:29 on December 25 a 93-stage release gate finished a run of 1,827 tests. This morning I read the Rattle README and the coverage that followed the release on December 19 to 21, and set its promises and its limits next to our own numbers.

## A contract turns into a proof obligation at compile time

Rattle shares its syntax, type system and standard library with Rust and adds dependent types. The difference sits on the function signature. `requires` states what the caller must guarantee, and `ensures` states what the function promises on return. One example from the README:

<!--code:rattle/README.md example-->
```rattle
#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}
```

This is a `Vec` accessor with no bounds check. Every caller proves that the index is in range, so the function does not check again. The safety check is removed while safety is kept.

The machinery lives at MIR, the compiler's intermediate representation. Rattle defines a full formal semantics for MIR and lifts each function's contract into proof obligations over it. Verified backends then lower MIR to an x86 Linux executable, and each backend proves that it preserves the original semantics. The compiler itself is bootstrapped from AnTT.

The README's demo list is long. A verified compiler from a small expression language to x86 executables. A verified zlib with three implementations that meet the same 500-line specification; the README reports whole-file decompression about 1.5x as fast as libdeflate in a preliminary benchmark, with inline AVX-512 assembly proved. A verified ray tracer, proved from physics over real numbers down to floating point, SIMD and threads.

| Item | Value (README and repository, morning of Dec 25, 2026) |
|---|---|
| Release | Dec 17, 2026 (repository created 15:10 UTC) |
| License | Apache-2.0 |
| Repository | 32,934 stars · 2,755 forks · 701 open issues |
| Status | research preview · not maintained · no contributions |
| Target | x86-64 Linux, no glibc, one user-space process |
| Warning | not security audited · do not verify untrusted code with it |
| For agents | two Agent Skills in the Agent Skills format (rattle, antt) |

On the AnTT side the README reports over 230,000 theorems from nearly all of Lean's Mathlib translated and checked, and a Lean proof of the Generalized Riemann Hypothesis translated into 1.4 GB of AnTT proof terms (not peer-reviewed). The x86 model is executable: Linux boots on it from reset to a shell on four processors, and GCC, Python, Java with its JIT, nginx and Doom run on it. The Register reported that Anthropic had AnTT check the 230,000 Mathlib theorems in about six minutes on 16 CPU cores.

The README gives one sentence for why the language exists: "We believe formal verification of programs is a critical technology for enabling the correct and secure development of software when LLMs write most code." That sentence makes the agent the reader. The two Agent Skills in the repository point the same way.

## The proof chain changes into trust in four places

The words "formal verification" invite the reading "proved, so there are no bugs". Rattle's README ends that reading on its first line. The project is not security audited, AnTT and Rattle both have known holes, there may be more, and the README says not to use either in production.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="Diagram: Rattle's proof chain. Rattle source and contracts pass through the front end into MIR semantics as proof obligations, then a verified backend builds an x86-64 executable. The front end, AnTT, the x86/Linux model, build caches and C FFI contracts remain outside the proof.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Rattle's proof chain: where the machine checks, where trust begins</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">contract (requires, ensures) → MIR proof obligations → verified backend → x86-64 bytes · source: anthropics/rattle README (Dec 17, 2026)</text>
  <rect x="24" y="74" width="146" height="82" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="97" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Rattle source</text>
  <text x="97" y="118" text-anchor="middle" font-size="11" fill="#334155">+ requires · ensures</text>
  <text x="97" y="136" text-anchor="middle" font-size="11" fill="#334155">contract on the signature</text>
  <polygon points="170,115 186,115 186,109 196,119 186,129 186,123 170,123" fill="#64748b"/>
  <rect x="196" y="74" width="150" height="82" rx="8" fill="#fff7ed" stroke="#b45309" stroke-dasharray="5 3"/>
  <text x="271" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Front end</text>
  <text x="271" y="118" text-anchor="middle" font-size="11" fill="#334155">surface → MIR</text>
  <text x="271" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">TRUSTED</text>
  <polygon points="346,115 362,115 362,109 372,119 362,129 362,123 346,123" fill="#64748b"/>
  <rect x="372" y="74" width="156" height="82" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="450" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">MIR semantics</text>
  <text x="450" y="118" text-anchor="middle" font-size="11" fill="#334155">contract → obligations</text>
  <text x="450" y="136" text-anchor="middle" font-size="11" fill="#334155">checked by AnTT</text>
  <polygon points="528,115 544,115 544,109 554,119 544,129 544,123 528,123" fill="#64748b"/>
  <rect x="554" y="74" width="150" height="82" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="629" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Verified backend</text>
  <text x="629" y="118" text-anchor="middle" font-size="11" fill="#334155">preserves semantics</text>
  <text x="629" y="136" text-anchor="middle" font-size="11" fill="#334155">self-hosted O3</text>
  <polygon points="704,115 720,115 720,109 730,119 720,129 720,123 704,123" fill="#64748b"/>
  <rect x="730" y="74" width="146" height="82" rx="8" fill="#e0f2f1" stroke="#0f766e"/>
  <text x="803" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">x86-64 executable</text>
  <text x="803" y="118" text-anchor="middle" font-size="11" fill="#334155">byte level</text>
  <text x="803" y="136" text-anchor="middle" font-size="11" fill="#334155">x86 Linux</text>
  <text x="24" y="196" font-size="12" font-weight="700" fill="#b45309">The proof stops here: what assumptions and tests cover instead</text>
  <rect x="24" y="210" width="200" height="86" rx="8" fill="#fef2f2" stroke="#b45309"/>
  <text x="36" y="232" font-size="12" font-weight="700" fill="#0f172a">AnTT unverified</text>
  <text x="36" y="252" font-size="10.5" fill="#334155">rattle statically links AnTT and</text>
  <text x="36" y="268" font-size="10.5" fill="#334155">musl, so theorems do not carry</text>
  <text x="36" y="286" font-size="10.5" fill="#334155">over · Rust toolchain below</text>
  <rect x="240" y="210" width="200" height="86" rx="8" fill="#fef2f2" stroke="#b45309"/>
  <text x="252" y="232" font-size="12" font-weight="700" fill="#0f172a">x86 · Linux model</text>
  <text x="252" y="252" font-size="10.5" fill="#334155">match with real hardware is</text>
  <text x="252" y="268" font-size="10.5" fill="#334155">tested, never proved · assumes</text>
  <text x="252" y="286" font-size="10.5" fill="#334155">no CPU bug, no debugger, no /proc</text>
  <rect x="456" y="210" width="200" height="86" rx="8" fill="#fef2f2" stroke="#b45309"/>
  <text x="468" y="232" font-size="12" font-weight="700" fill="#0f172a">Build files · caches</text>
  <text x="468" y="252" font-size="10.5" fill="#334155">hostile builds and forged caches</text>
  <text x="468" y="268" font-size="10.5" fill="#334155">sit outside the proof · a program</text>
  <text x="468" y="286" font-size="10.5" fill="#334155">built without proofs has none</text>
  <rect x="672" y="210" width="204" height="86" rx="8" fill="#fef2f2" stroke="#b45309"/>
  <text x="684" y="232" font-size="12" font-weight="700" fill="#0f172a">FFI · out of reach</text>
  <text x="684" y="252" font-size="10.5" fill="#334155">C calls take the contract as an</text>
  <text x="684" y="268" font-size="10.5" fill="#334155">axiom · not proved: liveness,</text>
  <text x="684" y="286" font-size="10.5" fill="#334155">timing, side channels, overflow</text>
  <text x="24" y="330" font-size="12" font-weight="700" fill="#0f172a">Measured scale reported in the README</text>
  <text x="24" y="354" font-size="11.5" fill="#334155">Over 230,000 theorems from Lean's Mathlib translated and checked · GRH proof: 1.4 GB of proof terms (not peer reviewed)</text>
  <text x="24" y="376" font-size="11.5" fill="#334155">The x86 model is executable: Linux boots to a shell on four processors; GCC, Python, Java (JIT), nginx, Doom run</text>
  <text x="24" y="398" font-size="11.5" fill="#334155">zlib: 3 implementations meet one ~500-line spec · whole-file decompression ~1.5x libdeflate (preliminary)</text>
</svg>
<figcaption>Figure 1. The chain Rattle proves and where it stops. Shaded boxes are the part the machine checks; the four red boxes below are covered by assumption and test.</figcaption>
</figure>

The README also names the trust boundary in prose. The surface language has no defined semantics yet, so the frontend's compilation to MIR is trusted. AnTT is currently unverified, and the `rattle` executable statically links AnTT and musl, so theorems about the compiler do not strictly carry over to that file.

Proofs end at a model of x86 and Linux. Whether the model matches real hardware was tested, not proved. The model assumes the processor and kernel have no bugs, no debugger is attached, and nobody writes the process memory through `/proc`; nothing checks those assumptions at run time. Build files and caches sit outside the proof. A program built without proofs comes with no guarantee, and a call to C takes its declared contract as an axiom.

The README's open questions list what the system cannot do yet: liveness, timing and side channels are out of reach; abort-freedom under stack and heap overflow has no mechanism; targets are limited to x86-64 Linux without glibc; there is no package registry, and the build assumes a monorepo driven by Bazel.

Public reaction was cool. On December 21 The Register reported that a formal-verification expert opened a tongue-in-cheek pull request titled "No Thanks" that would delete the project's 13 million lines of code; it had nearly 5,000 upvotes at press time. The same article quoted Rust developer Francesco Ciulla on X: "Rust and C++ developers are finally about to agree on something. Hating Rattle." I read that reaction as fatigue with the way formal methods are being pushed, more than as advice to ignore the proof.

## If the side that edits the contract is wrong, what does the proof protect?

On December 19 The New Stack pointed at a gap outside the proof. An agent asked to fix a bug in a function could amend the function's contract to exclude the conditions where the bug occurs; the original code would then pass verification without the bug being fixed. The Register's report on a flag that lets agents skip proving their code watches the same spot. Rattle's skill files include wording against sneaky moves such as rewriting unit tests, which shows the team knows the hole is there.

The lesson is short. A proof protects what the contract says, and something else has to check that the contract is right. When an agent writes the contract, a human reading the prose is not enough on its own. A machine has to surface that the contract changed and which way it changed.

For us the contract is a statute clause and a detection rule. That is why an amendment runs old and new side by side and lets Z3 search for an input where the verdicts diverge. An amended rule is an amended contract, and a contract nobody reviews becomes the verdict standard by default. Recording who changed the contract and why is half of auditability.

## We split rule amendments by counterexample first

Since December 14, `z3_semantic_diff.py` has taken one amendment and asked whether the verdict changes for any of 17 rules (R1 to R13 plus three sub-rules). The answer falls three ways: a verdict change when Z3 finds an input where the verdicts diverge; equivalent when Z3 proves (unsat) that no such input exists; needs review when the rule cannot fire at all and the domain cannot decide it.

This morning we ran the five amendment presets again.

| Amendment (synthetic) | Changed | Equivalent | Needs review |
|---|---|---|---|
| `ctr_20m` — CTR threshold 10M to 20M KRW | 3 | 14 | 0 |
| `near_ctr_ratio_95` — near-threshold ratio 90 to 95% | 2 | 15 | 0 |
| `split_tighten` | 3 | 14 | 0 |
| `travel_rule_500k` | 1 | 16 | 0 |
| `no_change` (control) | 0 | 17 | 0 |

The clearest counterexample came from `R4_CTR_THRESHOLD_HUGGING`. Two cash withdrawals of 9,000,000 KRW were an alert before the amendment and become clear after it: a missed detection. In the same rule, 18,000,000 KRW twice moves from clear to alert: a new detection. Raising one threshold creates both kinds of change inside one rule.

<figure>
<img src="/blog/assets/2026-12-25/rattle-z3-en-1225.png" alt="Terminal output: z3_semantic_diff.py --all on kofiu-harness, morning of December 25. The ctr_20m amendment reports 3 changed, 14 equivalent, 0 needs review. R4 at 9,000,000 KRW twice goes alert to clear (missed detection); 18,000,000 KRW twice goes clear to alert (new detection). The five preset summary reads ctr_20m 3/14, near_ctr_ratio_95 2/15, no_change 0/17, split_tighten 3/14, travel_rule_500k 1/16 with needs review 0 everywhere. sha256 c4f41355287d846f identical on 3 runs, 0.43 to 0.71 s, 0 bytes sent out." width="820" height="535" loading="lazy" decoding="async">
<figcaption>Figure 2. The Z3 semantic diff re-run on the morning of December 25. One amendment reports how many of the 17 rules it flips, with counterexamples.</figcaption>
</figure>

Three runs produced the same JSON sha256, `c4f41355287d846f...`; the runs took 0.43 to 0.71 seconds, and `meta.external_send` read `0 bytes`. No rule and no amount leaves the machine. The tool's own test suite passed 82 of 82 today.

A test suite replays inputs a developer thought of. Z3 asks whether the verdicts diverge on inputs nobody listed. A counterexample such as 9,000,000 KRW twice might otherwise have surfaced only after a complaint arrived. When a counterexample appears, we write it down with the amount and the count.

## A 93-stage gate ends with five numbers

`Doc AI RAG Ops`, built stage by stage by the Meta Muse agent "Horongi", pins one failure type per stage as a test. Stage 93 closed at 08:29 on December 25. The report carries five numbers: 1,827 total, 1,824 passed, 0 failed, 3 skipped, and 96.27% coverage (12,917 of 13,418 lines against a 96.0% floor). It also lists 320 files, a candidate zip of 13,753,356 bytes and 1,377 files, and every gate up to stage 93 at PASS with exit 0.

<figure>
<img src="/blog/assets/2026-12-25/rattle-gate-en-1225.png" alt="Terminal output: Doc AI RAG Ops stage 93 release gate report, December 25, 08:29 KST. 1827 total, 1824 passed, 0 failed, 3 skipped, coverage 96.27% (12917 of 13418 lines, floor 96.0% PASS), 320 files, candidate zip 13,753,356 bytes and 1377 files. Stage 93 adds indirect_prompt_injection.py and eval_drift_monitor.py: hijacked instructions 0, unapproved tool calls 0, drift missed 0, false alarms 0. Stage 94 was issued at 08:44." width="820" height="240" loading="lazy" decoding="async">
<figcaption>Figure 3. The stage 93 release gate report. Three of the 1,827 tests were skipped, and a skip is not counted as a pass.</figcaption>
</figure>

1,827 is 1,824 passed plus 3 skipped. Counting the skipped tests as passed would turn this report into 1,827 of 1,827; we write passed 1,824. Stage 73 closed at 06:17 on December 24 with 1,660 total, 1,657 passed and 96.38% coverage. Twenty stages were added in a little over 26 hours.

Stage 93 pinned two contracts: indirect prompt injection defence and an evaluation drift monitor. The pass line reads 0 hijacked instructions, 0 unapproved tool calls, 0 false alarms on normal queries, 0 missed drift and 0 false drift alarms. Stage 94 was issued at 08:44, with a latency budget for rerank timeout fallback and a feedback-loop regression test.

The same morning, `measure_facts.py` ran on the NextSAST v7.3.0 working copy. It counted 160 rules (141 Ultra, 19 multi-language), 171 L1 rules from `get_all_rules()` (CRITICAL 52, HIGH 90, MEDIUM 28, INFO 1) and 1,581 collected tests. On December 23 `pytest` on the same repository passed 1,579 and skipped 2. `gate_selftest.py` passed 4, failed 0 and skipped 0 today; it breaks one rule file at a time in a copy and checks that the gate catches the break.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="Diagram: three layers of checking. Layer 1, Rattle contract and proof: does the function meet its contract, down to x86-64 bytes. Layer 2, Z3: does an amendment flip the verdict on some input, answered with counterexamples. Layer 3, release gate: did this stage pass every stage before it, with 1,827 tests. Each layer lists today's numbers and where it stops.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Three layers of checking: what each asks, what it returned today, where it stops</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">From left: contract and proof, counterexample and equivalence, release gate. No layer replaces another.</text>
  <rect x="24" y="72" width="272" height="324" rx="10" fill="#ffffff" stroke="#0f766e"/>
  <text x="38" y="98" font-size="13" font-weight="700" fill="#0f766e">Layer 1 · Contract and proof</text>
  <text x="38" y="122" font-size="11.5" fill="#0f172a">asks: does the function meet</text>
  <text x="38" y="140" font-size="11.5" fill="#0f172a">its contract, to the bytes?</text>
  <text x="38" y="168" font-size="11.5" font-weight="700" fill="#0f172a">Rattle · AnTT</text>
  <text x="38" y="192" font-size="11" fill="#334155">today</text>
  <text x="38" y="210" font-size="11.5" fill="#0f766e">zlib ~1.5x · Mathlib 230,000+ theorems</text>
  <text x="38" y="226" font-size="11.5" fill="#0f766e">GRH proof: 1.4 GB of proof terms</text>
  <text x="38" y="252" font-size="11" fill="#334155">stops at</text>
  <text x="38" y="270" font-size="11" fill="#b45309">front end and AnTT unverified</text>
  <text x="38" y="286" font-size="11" fill="#b45309">a wrong contract still passes</text>
  <text x="38" y="302" font-size="11" fill="#b45309">model tested only · skip flag</text>
  <text x="38" y="330" font-size="11" fill="#334155">research preview · not maintained</text>
  <text x="38" y="350" font-size="11" fill="#334155">x86-64 Linux only · not audited</text>
  <rect x="314" y="72" width="272" height="324" rx="10" fill="#ffffff" stroke="#b45309"/>
  <text x="328" y="98" font-size="13" font-weight="700" fill="#b45309">Layer 2 · Counterexample</text>
  <text x="328" y="122" font-size="11.5" fill="#0f172a">asks: does an amendment flip</text>
  <text x="328" y="140" font-size="11.5" fill="#0f172a">a verdict on some input?</text>
  <text x="328" y="168" font-size="11.5" font-weight="700" fill="#0f172a">Z3 · z3_semantic_diff.py</text>
  <text x="328" y="192" font-size="11" fill="#334155">today (Dec 25)</text>
  <text x="328" y="210" font-size="11.5" fill="#b45309">17 rules · 5 amendments · changes 3/2/3/1/0</text>
  <text x="328" y="226" font-size="11.5" fill="#b45309">0.43-0.71 s · same sha256 on 3 runs</text>
  <text x="328" y="242" font-size="11.5" fill="#b45309">0 bytes sent out · self-tests 82/82</text>
  <text x="328" y="268" font-size="11" fill="#334155">stops at</text>
  <text x="328" y="286" font-size="11" fill="#b45309">as far as the predicate goes</text>
  <text x="328" y="302" font-size="11" fill="#b45309">reading of the law is outside it</text>
  <text x="328" y="318" font-size="11" fill="#b45309">constants and weights chosen by hand</text>
  <rect x="604" y="72" width="272" height="324" rx="10" fill="#ffffff" stroke="#334155"/>
  <text x="618" y="98" font-size="13" font-weight="700" fill="#334155">Layer 3 · Release gate</text>
  <text x="618" y="122" font-size="11.5" fill="#0f172a">asks: did this stage pass</text>
  <text x="618" y="140" font-size="11.5" fill="#0f172a">every stage before it?</text>
  <text x="618" y="168" font-size="11.5" font-weight="700" fill="#0f172a">Doc AI RAG Ops · NextSAST</text>
  <text x="618" y="192" font-size="11" fill="#334155">today</text>
  <text x="618" y="210" font-size="11.5" fill="#334155">stage 93 PASS · 1,827 total · 1,824 passed</text>
  <text x="618" y="226" font-size="11.5" fill="#334155">3 skipped (not passed) · coverage 96.27%</text>
  <text x="618" y="242" font-size="11.5" fill="#334155">NextSAST 171 rules · 1,581 tests · self-test 4/4</text>
  <text x="618" y="268" font-size="11" fill="#334155">stops at</text>
  <text x="618" y="286" font-size="11" fill="#b45309">a pass does not prove the contract</text>
  <text x="618" y="302" font-size="11" fill="#b45309">failure types no test covers go uncounted</text>
  <text x="618" y="318" font-size="11" fill="#b45309">skipped tests are not counted</text>
</svg>
<figcaption>Figure 4. The three layers answer different questions. The bottom lines list where each one stops.</figcaption>
</figure>

## We write down what the proof cannot do

Seen together, the three layers answer different questions. Rattle's proof goes as far as "the function meets its contract". Z3 finds inputs where an amendment flips the verdict. The release gate counts whether stage 93 passed every stage before it. No layer proves that the contract itself is right.

So our reports put a condition beside every number. The run date and command, the skipped count, the budgets that were not measured and the over-redaction count sit in the same table. In a 300-document PII benchmark on December 16 we wrote 100% account recall next to 227 over-redacted business numbers and 73 missed unseparated accounts. Recall alone would make the tool look complete. False positives and false negatives (FP/FN) have to appear together before a verdict becomes reviewable.

Rattle's README puts "not security audited" on its first line. I do not read that sentence as a weakness. It is a document that says up front what was proved and what was assumed, which leaves the exact place where the person who owns the contract should look.

Who signs the contract? A machine does not answer that. Rattle's repository is a research preview, the front end is a trusted span, and a person reviews the contract. Writing those three sentences at the top of the report is how we left our reading of Rattle today.

---

**References**

- Korean edition of this article: https://changgi.archives.ai.kr/blog/posts/rattle-formal-verification.html
- anthropics/rattle — https://github.com/anthropics/rattle
- The New Stack — Anthropic built a programming language to verify AI-generated code — but there's a catch: https://thenewstack.io/anthropic-rattle-verified-language/
- The Register — Anthropic's AI-first language rattles suspicious programmers: https://www.theregister.com/devops/2026/12/21/anthropics-ai-first-language-rattles-suspicious-programmers/5318058
- Anthropic — LLMs are making formal software verification feasible at a much larger scale (Oct 22, 2026): https://www.anthropic.com/research/formal-verification
- Earlier post — What Falls Over When You Change a Rule: https://changgi.archives.ai.kr/blog/en/posts/law-semantic-diff.html
- Earlier post — After 74 Release Gates, Trusting an Agent Came Down to Writing a Failure List: https://changgi.archives.ai.kr/blog/en/posts/agent-retro-failure-list.html
