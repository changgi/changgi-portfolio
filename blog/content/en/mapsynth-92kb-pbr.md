---
title: "Can 92 KB of Rust Grow the PBR Maps That 11 MB of Photo Scans Deliver?"
slug: mapsynth-92kb-pbr
lang: en
date: 2026-12-27
category: architecture
summary: "MapSynth is a Rust tool that skips photo scans and simulates how a surface formed — bark splitting, rock jointing, leaves rotting — then bakes the result into four PBR maps. Built and run on a 4 vCPU container, it produced 16 PNG files at 1024 px for four materials in 5.76 s (26.2 MB). The same seed twice gave 16/16 identical hashes, and the seam ratio stayed between 0.826 and 1.422 against a 2.5 limit. With no C compiler in the container, zig cc got the build through in 83 s."
dek: "A claim about simulating how a surface grows, checked in numbers: an 83 s build, 5.76 s generation, 16/16 repeatability, a seam ratio of 0.826 to 1.422, and the fact that the output PNGs are bigger than the scan JPEGs."
tags: ["MapSynth", "Rust", "PBR", "Procedural Textures", "Three.js"]
og: /blog/og/mapsynth-92kb-en.png
pair: /blog/posts/mapsynth-92kb-pbr.html
brief:
  question: "Can 92 KB of Rust grow PBR textures where a photo scan needs 11 MB?"
  answer: "MapSynth simulates four materials and baked 16 maps at 1024 px in 5.76 s and 26.2 MB on 4 vCPU. The same seed twice gave 16/16 identical hashes, and the seam ratio stayed between 0.826 and 1.422 against a 2.5 limit."
  audience:
    - "Developers building texture pipelines for games or 3D galleries"
    - "Engineers interested in procedural generation and reproducible assets"
    - "Leaders who want a Rust CLI built and verified end to end"
  layers:
    - "L1 — 92 KB source vs 11 MB scans"
    - "L2 — 5.76 s and 16/16 hashes"
    - "L3 — seam ratio and the build"
hook: "11 MB of photo scans, or 92 KB of Rust? MapSynth simulates how bark, rock and soil form and bakes four PBR maps. We built it and measured it: 5.76 s, 16 PNG, 26.2 MB, 16/16 identical hashes."
linkedin_problem: "Texture libraries ship megabytes of photo scans with fixed resolution and one look per scan. MapSynth simulates how a surface formed and bakes the same four PBR maps from a seed."
linkedin_points:
  - "Built from xirtus/Mapsynth f214b8ba on a 4 vCPU container: 83 s release build, 2,523,720 B binary. With no C compiler, the musl path failed on a missing cc and a zig cc wrapper got it through."
  - "Four built-in materials at 1024 px, seed 7: 5.76 s, 16 PNG, 26.2 MB. Same seed twice gave 16/16 identical SHA-256; seed 7 vs 8 differs. pine_bark at 2048 took 9.06 s, at 4096 60.59 s."
  - "Verification is numeric: albedo std 12.3-23.7, normal B mean 231.01-248.46, 16-bit height levels 40,219-58,590, seam ratio 0.826-1.422 against a 2.5 limit. All 16 files passed."
linkedin_lesson: "A generator becomes an asset pipeline only when the same seed gives the same bytes and the quality gate is a number."
hashtags: ["#Rust", "#PBR", "#ProceduralTextures", "#ThreeJS", "#3D"]
---

On December 27 we cloned xirtus/Mapsynth (formerly Matsynth, MPL-2.0, Rust) into this container, built it and ran it for real. The upstream README introduces the tool as PBR materials grown from math, with no photo in the loop. The way a synthesizer simulates a string and a soundboard instead of playing back a recording, MapSynth computes how tree bark splits as the trunk widens, how rock breaks along joints and weathers, and how leaves pile up and rot, then bakes the result into four PBR maps: albedo, OpenGL normal, roughness and 16-bit height.

The comparison the README leads with comes down to two numbers. Four photo scans at 1k JPEG weigh 11.0 MB, while MapSynth grows the same four materials from 92 KB of Rust and fitted curves. Rather than take that on faith, we built the clone, generated textures and ran the verification.

<figure>
<img src="/blog/assets/2026-12-27/mapsynth-4x4-en-1227.jpg" alt="Contact sheet: the four built-in MapSynth materials at 1024×1024, seed 7. forest_floor to forrest_ground_01, bark to bark_willow, rock_face to rock_face_04, mud_leaves to brown_mud_leaves_01, each across albedo (diff, sRGB), normal (OpenGL +Y), roughness (8-bit) and height (16-bit). xirtus/Mapsynth f214b8ba, measured 2026-12-27, grown in 5.8 s, 16 PNG, 26.2 MB, same seed twice gives 16/16 identical hashes." width="1244" height="1466" loading="lazy" decoding="async">
<figcaption>Figure 1. The 16 maps from the four built-in materials at 1024 px, seed 7. The columns are albedo, OpenGL normal, roughness and 16-bit height.</figcaption>
</figure>

## Where the 92 KB number comes from

The table in the upstream README lists the size of the four surfaces as 11.0 MB (1k JPEGs) against 92 KB of Rust and fitted curves. It does not say exactly what was counted. Counting the clone directly, the engines that grow the four materials are `bark.rs` at 32,298 B, `ground.rs` at 25,583 B (shared by forest_floor and mud_leaves) and `rock.rs` at 14,325 B, plus four calibration files in `fits/` at 2,614 B. Add the shared `noise.rs`, `field.rs` and `material.rs` at 13,522 B and the total is 88,342 B; include `lib.rs` and it is 93,200 B. Either way it lands near 92 KB.

The whole `src/` tree is a different figure: 22,780 lines of `.rs`, 1.0 MB, because it also carries solid, masonry, object, events and people engines. The 92 KB describes the code that grows the four built-in materials, not the repository.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="Diagram comparing a photo scan with MapSynth. Left: a photo scan ships four 1k JPEGs at 11.0 MB, fixed resolution, one variation per scan, surface photographed and split into diff, nor, rough and disp maps. Right: MapSynth uses bark.rs 32,298 B, ground.rs 25,583 B, rock.rs 14,325 B, fits 2,614 B plus shared noise, field and material 13,522 B, totalling 88,342 B, 93,200 B with lib.rs, listed upstream as 92 KB. A seed bakes four maps (diff, nor_gl, rough, 16-bit disp), resolution 512 to 4096, variation per seed, 120 presets. Bottom band: 4 vCPU build 83 s, binary 2,523,720 B, 1024 four materials 5.76 s, 16 PNG 26.2 MB, presets 120 (bark 22, ground 35, masonry 28, rock 35).">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Crop a photo, or bake the process by which a surface grows?</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">MapSynth measured 2026-12-27 · xirtus/Mapsynth commit f214b8ba · MPL-2.0 · Rust</text>

  <rect x="16" y="68" width="418" height="204" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="30" y="94" font-size="13" font-weight="700" fill="#334155">Photo scan (Poly Haven etc.)</text>
  <text x="30" y="120" font-size="11.5" fill="#0f172a">Four 1k JPEGs = 11.0 MB download</text>
  <text x="30" y="142" font-size="11.5" fill="#0f172a">Fixed resolution · one variation per scan</text>
  <text x="30" y="164" font-size="11.5" fill="#0f172a">Surface photographed, split into diff, nor, rough, disp</text>
  <text x="30" y="196" font-size="11.5" fill="#64748b">File names: &lt;scan&gt;_diff_1k.jpg · _nor_gl_1k.jpg · _rough_1k.jpg</text>
  <text x="30" y="226" font-size="11.5" fill="#64748b">Size is the output — JPEG keeps it small</text>
  <text x="30" y="252" font-size="11.5" fill="#64748b">More variation needs more scans</text>

  <rect x="466" y="68" width="418" height="204" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="480" y="94" font-size="13" font-weight="700" fill="#0f766e">MapSynth — simulate how the surface formed</text>
  <text x="480" y="120" font-size="11.5" fill="#0f172a">bark.rs 32,298 · ground.rs 25,583 · rock.rs 14,325 · fits 2,614 B</text>
  <text x="480" y="140" font-size="11.5" fill="#0f172a">+ shared noise, field, material 13,522 B = 88,342 B (93,200 B with lib.rs)</text>
  <text x="480" y="162" font-size="11.5" fill="#0f766e">seed → four maps: diff · nor_gl · rough · disp (16-bit)</text>
  <text x="480" y="184" font-size="11.5" fill="#0f172a">Resolution 512–4096 · variation per seed · 120 presets</text>
  <text x="480" y="214" font-size="11.5" fill="#64748b">Poly Haven file names → swap a scan by changing the path</text>
  <text x="480" y="238" font-size="11.5" fill="#64748b">Size is the code — output PNG at 1024, four materials: 26.2 MB</text>
  <text x="480" y="262" font-size="11.5" fill="#64748b">Upstream README: 92 KB of Rust and fitted curves</text>

  <rect x="16" y="286" width="868" height="58" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="308" font-size="11.5" fill="#0f172a">Our build: 4 vCPU · cargo build 83 s · binary 2,523,720 B · 1024 four materials 5.76 s → 16 PNG 26.2 MB · presets 120 (bark 22 · ground 35 · masonry 28 · rock 35)</text>
  <text x="30" y="330" font-size="10.5" fill="#64748b">Source: deliverables/mapsynth-test-20261227/README.md · benchmark.json · source sizes from wc -c on the clone</text>
</svg>
<figcaption>Figure 2. A scan is a photograph of a finished surface; MapSynth carries the rules by which the surface grows. Resolution and variation then follow from a size argument and a seed.</figcaption>
</figure>

## With no C compiler in the container, zig cc got the build through in 83 s

The build is one command, `cargo build --release --bin mapsynth`. It requires Rust 1.95 and edition 2024, and passed with the installed rustc and cargo 1.101.0. The dependencies are `image 0.25.10` (png 0.18.1, zune-jpeg 0.5.17, flate2 1.1.11, moxcms 0.8.2); `bytemuck` is tied to the optional `gpu` feature. The default build needs no GPU.

The first attempt hit a wall common to slim containers: this environment has no C compiler (`cc`). Pointing the musl target at `rust-lld` as the linker got past the crate itself, but host build scripts such as `crc32fast` still link for the gnu host, and that step stopped with `error: linker cc not found`. There were no `crt1.o` or `libc.so` linker scripts on the system either.

The workaround was `pip install --target <dir> ziglang` (0.17.1, a 101.1 MB wheel that unpacks to 413 MB) and a wrapper that exposes `zig cc` as `cc` ahead of PATH. On the way, `/tmp` turned out to be a 128 MB tmpfs, so pip failed first with `No space left on device`; moving TMPDIR into the work folder cleared it. The first build, including dependency downloads and compilation, took 83 seconds. `target/` came to 64 MB and the binary to 2,523,720 B (2.5 MB, ELF PIE stripped, linking only libm and libc). After the build, `target/`, ziglang and the zig cache were removed.

<figure>
<img src="/blog/assets/2026-12-27/mapsynth-build-en-1227.png" alt="Terminal capture: rustc 1.101.0, cargo 1.101.0. cargo build --release --bin mapsynth finished the release profile in 1m 22s, 83 s; target 64 MB removed; binary 2,523,720 B ELF 64-bit PIE stripped, libm and libc. Building for the musl target with rust-lld failed with error: linker cc not found because host build scripts link for the gnu host and crt1.o and libc.so are missing. pip install --target ziglang 0.17.1, wheel 101.1 MB, unpacked 413 MB, then a zig cc wrapper named cc on PATH finishes the build OK in 1m 22s. TMPDIR at /tmp, a 128 MB tmpfs, caused No space left on device; moved TMPDIR to the work folder. Dependencies: image 0.25.10, png 0.18.1, zune-jpeg 0.5.17, flate2 1.1.11, moxcms 0.8.2, bytemuck gpu feature only." width="820" height="488" loading="lazy" decoding="async">
<figcaption>Figure 3. Build log summary. On a Linux container without a C compiler, the zig cc wrapper was what made the release build pass.</figcaption>
</figure>

## Four materials at 1024 px grew in 5.76 s on 4 vCPU

With the release binary we grew the four built-in materials (forest_floor, bark, rock_face, mud_leaves) at 1024 px and seed 7. Per material the times were forest_floor 0.96 s, bark 2.36 s, rock_face 1.72 s and mud_leaves 0.72 s, 5.76 s in total. Running the same command again took 6.23 s; this is a shared container and timings move a little between runs. The output was 16 PNG files, 26.2 MB.

At 2048 px the four materials take 23.02 s and 87 MB. The `pine_bark` preset takes 9.06 s at 2048 px (8.62 s on a rerun) for 17.9 MB, and 60.59 s at 4096 px for 56.6 MB. The cobblestone preset `cobblestone_01` with `--stack` adds curvature, cavity, porosity, stone id and signed distance to the four base maps, producing 9 PNG files at 1024 px in 2.17 s, 11.7 MB. `cards rock_face` renders six looks (dry, damp, puddles, worn, mossy, old and wet) into one 1548×1030 sheet in 10 seconds.

The upstream README lists about 2.8 s for the same four materials on four cores. Our 4 vCPU container measured 5.76 s, roughly twice as long. CPU model and cache state differ, so the ratio does not generalize.

<figure>
<img src="/blog/assets/2026-12-27/mapsynth-bench-en-1227.png" alt="Table capture: MapSynth generation runs. gen 1024 seed 7, four built-in materials: 5.76 s, rerun 6.23 s, 16 PNG, 26.2 MB. gen 2048 seed 7: 23.02 s, 16 PNG, 87 MB. preset pine_bark 2048: 9.06 s, rerun 8.62 s, 4 PNG, 17.9 MB. preset pine_bark 4096: 60.59 s, 4 PNG, 56.6 MB. preset cobblestone_01 1024 --stack, masonry with 9 stones: 2.17 s, 9 PNG, 11.7 MB. cards rock_face 1024, 6 looks: 10.00 s, 1 sheet, 3.8 MB. AMD EPYC 9R45 4 vCPU, 3.9 GiB RAM, first build 83 s, binary 2,523,720 B." width="820" height="398" loading="lazy" decoding="async">
<figcaption>Figure 4. Generation time and output. The same seed twice gave 16/16, 4/4 and 9/9 identical hashes, while seed 7 and seed 8 differed.</figcaption>
</figure>

## The same seed reproduces the bytes; variation is one argument

The property that stood out is repeatability. Running `gen --size 1024 --seed 7` again into a temporary folder and comparing SHA-256 for all 16 PNGs gave 16/16 identical. `preset pine_bark --size 2048` gave 4/4 and `cobblestone_01 --stack` gave 9/9. Seed 7 against seed 8 produced a different bark diff hash. A seed is the identity of a material, and the same seed can be treated like a build cache.

`mapsynth_manifest.json` keeps the role, size, hash and verification metrics for every file. The hash of `bark_willow_diff_1k.png`, for example, starts with `e761df59d065…`. Presets carry their seed inside the preset file (seed 7), so `--seed` does not move them; `--seed` applies to the four built-in materials.

<!--code:src/lib.rs (grow -- same name, size and seed give the same pixels)-->
```rust
// Grow a 1024² rock face with its fitted tone curve; deterministic per seed, tileable.
let rock = mapsynth::grow("rock_face", 1024, 7).unwrap();
rock.write(std::path::Path::new("out"), "rock_face_04")?;
```

On the command line a preset is selected by name, and a `gen --mats bark,rock_face` run limits the built-in materials to the ones listed. Resolution is an argument from 512 to 4096. At 4K, bark alone took 60.59 seconds.

## Whether a tile shows a seam is decided by a number

Tiling texture quality tends to stay a matter of taste. This tool pins verification to numbers. The wrapper `mapsynth_gen.py verify` checks that each material has all four maps (diff, nor_gl, rough, disp), that they are square, that albedo brightness has a standard deviation of at least 3, roughness std at least 0.8, OpenGL normal blue mean at least 150 with red and green means between 110 and 146, and 16-bit height has at least 256 distinct levels. The tile seam ratio must also be 2.5 or below.

The seam ratio divides the mean difference across the edge by the mean difference between neighbouring interior columns. When the first and last columns, which meet when the texture wraps, differ no more than two adjacent columns inside the image already do, the seam is not visible. A ratio of 1.0 means a perfect wrap; above 2.5 the image fails.

In the measurement, the 12 judged files out of 16 at 1024 px and seed 7 (albedo, normal_gl and height16, four each) had a seam ratio from 0.826 (bark_willow normal, y direction) up to 1.422 (rock_face height, y direction). All 16 files returned `ok: true` and `problems: []`. Albedo brightness std ranged from 12.3 to 23.7, normal blue mean from 231.01 to 248.46, roughness std from 2.47 to 12.68, and 16-bit height levels from 40,219 to 58,590.

<figure>
<img src="/blog/assets/2026-12-27/mapsynth-verify-en-1227.png" alt="Table capture: mapsynth_gen.py verify at 1024, seed 7. bark_willow: albedo std 12.3, normal B 235.94, rough std 2.47, height levels 58,590, max seam 1.226. brown_mud_leaves_01: 18.4, 231.01, 12.68, 40,219, 1.075. forrest_ground_01: 17.16, 234.11, 7.56, 46,841, 1.094. rock_face_04: 23.7, 248.46, 10.21, 40,873, 1.422. Limits: albedo std at least 3, normal B at least 150, R/G 110-146, rough std at least 0.8, height levels at least 256, seam at most 2.5. 16 files ok true, problems empty." width="820" height="345" loading="lazy" decoding="async">
<figcaption>Figure 5. Verification metrics per material. All four materials passed every limit.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="Diagram: the tile seam ratio formula and a bar chart of the 12 judged files. seam_x is the mean difference between the first and last columns divided by the mean difference between neighbouring columns, and seam_y does the same along rows. 1.0 means a perfect wrap and the limit is 2.5. Albedo 0.925, 1.055, 1.094, 1.120; normal_gl 1.091, 1.075, 1.016, 1.012; height16 1.226, 1.046, 0.925, 1.422, all below 2.5. Minimum 0.826 bark normal y, maximum 1.422 rock height y.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">Seam ratio = edge difference ÷ interior neighbour difference — all 12 files under 2.5</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">1024 · seed 7 · judged: albedo, normal_gl and height16, four each · min 0.826 (bark normal y) · max 1.422 (rock height y)</text>

  <rect x="16" y="68" width="330" height="314" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="30" y="94" font-size="12.5" font-weight="700" fill="#0f766e">Formula</text>
  <text x="30" y="120" font-size="11" fill="#0f172a">seam_x = mean |a[:, 0] − a[:, −1]|</text>
  <text x="30" y="140" font-size="11" fill="#0f172a">            ÷ mean |a[:, i+1] − a[:, i]|</text>
  <text x="30" y="164" font-size="11" fill="#0f172a">seam_y = the same along rows</text>
  <text x="30" y="192" font-size="11.5" font-weight="700" fill="#0f766e">1.0 = perfect wrap · above 2.5 = fail</text>
  <text x="30" y="220" font-size="11" fill="#334155">Judged: albedo · normal_gl · height16</text>
  <text x="30" y="240" font-size="11" fill="#334155">roughness (4 files) is outside the seam limit (std only)</text>
  <text x="30" y="268" font-size="11" fill="#334155">The cobblestone --stack stone_id 2.552 is an</text>
  <text x="30" y="286" font-size="11" fill="#334155">extra map and not part of the seam judgement</text>
  <text x="30" y="316" font-size="11.5" font-weight="700" fill="#0f766e">16 files · ok true · problems []</text>
  <text x="30" y="344" font-size="10.5" fill="#64748b">limits: diff_std ≥ 3 · rough_std ≥ 0.8</text>
  <text x="30" y="362" font-size="10.5" fill="#64748b">normal_blue ≥ 150 · height_levels ≥ 256 · seam ≤ 2.5</text>

  <rect x="360" y="68" width="524" height="314" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="374" y="92" font-size="12.5" font-weight="700" fill="#0f172a">Seam ratio of the 12 judged files (bar height = ratio)</text>
  <text x="374" y="110" font-size="10.5" fill="#64748b">Bar order: bark_willow · brown_mud_leaves_01 · forrest_ground_01 · rock_face_04</text>
  <line x1="390" y1="140" x2="874" y2="140" stroke="#b45309" stroke-width="1.4" stroke-dasharray="5 3"/>
  <text x="872" y="134" font-size="10.5" font-weight="700" fill="#b45309" text-anchor="end">limit 2.5</text>
  <line x1="390" y1="320" x2="874" y2="320" stroke="#94a3b8"/>
  <text x="384" y="323" font-size="9.5" fill="#64748b" text-anchor="end">0</text>
  <line x1="390" y1="248" x2="394" y2="248" stroke="#94a3b8"/>
  <text x="384" y="251" font-size="9.5" fill="#64748b" text-anchor="end">1.0</text>
  <line x1="390" y1="176" x2="394" y2="176" stroke="#94a3b8"/>
  <text x="384" y="179" font-size="9.5" fill="#64748b" text-anchor="end">2.0</text>

  <rect x="400" y="253" width="24" height="67" rx="2" fill="#0f766e"/>
  <text x="412" y="248" font-size="9" fill="#334155" text-anchor="middle">.925</text>
  <rect x="430" y="244" width="24" height="76" rx="2" fill="#0f766e"/>
  <text x="442" y="239" font-size="9" fill="#334155" text-anchor="middle">1.055</text>
  <rect x="460" y="241" width="24" height="79" rx="2" fill="#0f766e"/>
  <text x="472" y="236" font-size="9" fill="#334155" text-anchor="middle">1.094</text>
  <rect x="490" y="239" width="24" height="81" rx="2" fill="#0f766e"/>
  <text x="502" y="234" font-size="9" fill="#334155" text-anchor="middle">1.12</text>
  <text x="457" y="338" font-size="11" font-weight="700" fill="#0f766e" text-anchor="middle">albedo</text>

  <rect x="560" y="241" width="24" height="79" rx="2" fill="#475569"/>
  <text x="572" y="236" font-size="9" fill="#334155" text-anchor="middle">1.091</text>
  <rect x="590" y="243" width="24" height="77" rx="2" fill="#475569"/>
  <text x="602" y="238" font-size="9" fill="#334155" text-anchor="middle">1.075</text>
  <rect x="620" y="247" width="24" height="73" rx="2" fill="#475569"/>
  <text x="632" y="242" font-size="9" fill="#334155" text-anchor="middle">1.016</text>
  <rect x="650" y="247" width="24" height="73" rx="2" fill="#475569"/>
  <text x="662" y="242" font-size="9" fill="#334155" text-anchor="middle">1.012</text>
  <text x="617" y="338" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">normal_gl</text>

  <rect x="720" y="232" width="24" height="88" rx="2" fill="#b45309"/>
  <text x="732" y="227" font-size="9" fill="#334155" text-anchor="middle">1.226</text>
  <rect x="750" y="245" width="24" height="75" rx="2" fill="#b45309"/>
  <text x="762" y="240" font-size="9" fill="#334155" text-anchor="middle">1.046</text>
  <rect x="780" y="253" width="24" height="67" rx="2" fill="#b45309"/>
  <text x="792" y="248" font-size="9" fill="#334155" text-anchor="middle">.925</text>
  <rect x="810" y="218" width="24" height="102" rx="2" fill="#b45309"/>
  <text x="822" y="213" font-size="9" fill="#334155" text-anchor="middle">1.422</text>
  <text x="777" y="338" font-size="11" font-weight="700" fill="#b45309" text-anchor="middle">height16</text>

  <text x="374" y="370" font-size="10.5" fill="#64748b">Source: deliverables/mapsynth-test-20261227/verify_gen_1024_seed7.json · limits copied from verify output</text>
</svg>
<figcaption>Figure 6. A ratio near 1 means the tile wraps cleanly. The 12 judged files range from 0.826 to 1.422, all under the 2.5 limit.</figcaption>
</figure>

## Dropping it into the floor of the 3D gallery

The practical advantage of the tool is its file names. Output PNGs follow the same rule as Poly Haven scans (`bark_willow_diff_1k.png`, `bark_willow_nor_gl_1k.png`), so an engine swaps a scan for a grown material by changing the path.

The wrapper's `snippet` command emits Three.js glue. It sets `map` (diff, sRGB), `normalMap` (nor_gl, linear) and `roughnessMap` (rough) on a `MeshStandardMaterial`, with `roughness: 1.0` and `metalness: 0.0`. The 16-bit `disp` map is not used as a `displacementMap`, because a flat plane splits; real displacement comes from the `relief3d` command, and a normal map is enough for an ordinary material. A Three.js r149 bundle sets `map.encoding = THREE.sRGBEncoding`; r152 and later spell it `map.colorSpace = THREE.SRGBColorSpace` instead.

<!--code:assets/tex/mapsynth_three.js (excerpt)-->
```js
const t = (suffix) => {
  const tex = new THREE.TextureLoader().load(`assets/tex/cobblestone_01_${suffix}_2k.png`);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 14);              // floor: [10, 14] · wall: [4, 2]
  tex.anisotropy = 8;
  return tex;
};
const floorMat = new THREE.MeshStandardMaterial({
  map: t("diff"),
  normalMap: t("nor_gl"),
  roughnessMap: t("rough"),
  roughness: 1.0,
  metalness: 0.0,
  normalScale: new THREE.Vector2(1.0, 1.0),
});
```

The 3D gallery in `archive-tools/presentation/gallery-3d.html` currently draws its floor with `stoneCanvas()` and its wall with `wallCanvas()` on a canvas. Swapping those for `cobblestone_large_01` (floor, 2048 px) and `plastered_stone_wall` (wall, 2048 px) keeps the same repeat counts, `[10, 14]` and `[4, 2]`. The 120 presets split by engine into bark 22, ground 35, masonry 28 and rock 35.

## The output PNGs are larger than the scan JPEGs

A fair comparison of file size goes the other way. Four Poly Haven 1k JPEGs weigh 11.0 MB, while our 16 lossless PNGs at 1024 px, including 16-bit height, take 26.2 MB. To ship bytes, convert to JPEG or WebP; the 16-bit height can drop to 8-bit when it will not drive displacement. The advantage of 92 KB lies in the size of the source rules and in the freedom over resolution and variation, not in the bytes of the generated files.

Other limits remain. Bark at 4K took 60.6 seconds on 4 vCPU and only one material is grown at a time. The default build has no GPU feature (`wgpu`). Preset seeds are fixed in the preset files, so `--seed` does not apply to them. The `--stack` extra maps exist only for masonry presets. The A/B comparison against scans (`ab`) and preset fitting (`fit`) need reference scans and were left out of the wrapper. The Python fallback is placeholder value noise with the same file names and tiling; the texture itself comes only from the built binary.

Upstream is candid in its README that at forest viewing distance the grown materials hold up, while at arm's length bark scales, grass blades and rock joints still read as synthetic. What we confirmed is not physical accuracy but that the measured gates — generation time, repeatability, seam ratio, normal encoding and 16-bit height — pass their limits. Even inside the passing set, the `stone_id` map from `cobblestone_01 --stack` has a seam ratio of 2.552; that extra map sits outside the albedo, normal and height seam judgement.

The wrapper skill's own tests passed 23/23, and the toolkit gate self-test 5/5. As the 5.76 s and 6.23 s runs show, timings on this container vary between runs; a measurement on another machine should record CPU cores and cache state alongside the time.

---

**References**

- Korean edition: https://changgi.archives.ai.kr/blog/posts/mapsynth-92kb-pbr.html
- xirtus/Mapsynth (formerly Matsynth, MPL-2.0, commit f214b8ba): https://github.com/xirtus/Mapsynth
- Three.js — MeshStandardMaterial: https://threejs.org/docs/#api/en/materials/MeshStandardMaterial
- Earlier post — Is a Rust and Rattle Rewrite Really 25× Faster?: https://changgi.archives.ai.kr/blog/en/posts/nextsast-three-way-core.html
- Earlier post — Never Fill the Gap: https://changgi.archives.ai.kr/blog/en/posts/lacuna-hypothesis-layer.html
