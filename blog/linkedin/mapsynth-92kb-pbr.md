---
title: Can 92 KB of Rust Grow the PBR Maps That 11 MB of Photo Scans Deliver?
slug: mapsynth-92kb-pbr
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/mapsynth-92kb-pbr.html
image: https://changgi.archives.ai.kr/blog/og/mapsynth-92kb-en.png
status: drafted
generated_at: '2026-12-27T09:14:09+09:00'
---

11 MB of photo scans, or 92 KB of Rust? MapSynth simulates how bark, rock and soil form and bakes four PBR maps. We built it and measured it: 5.76 s, 16 PNG, 26.2 MB, 16/16 identical hashes.

Texture libraries ship megabytes of photo scans with fixed resolution and one look per scan. MapSynth (xirtus/Mapsynth f214b8ba, MPL-2.0) simulates how a surface formed and bakes the same four PBR maps from a seed.

👉 Build: 83 s release build on a 4 vCPU container, 2,523,720 B binary. With no C compiler, the musl path failed on a missing cc and a zig cc wrapper got it through.

👉 Speed and repeatability: four built-in materials at 1024 px, seed 7 — 5.76 s, 16 PNG, 26.2 MB. The same seed twice gave 16/16 identical SHA-256; seed 7 vs 8 differs. pine_bark at 2048 took 9.06 s, at 4096 60.59 s.

👉 The gate is numeric: albedo std 12.3-23.7, normal B mean 231.01-248.46, 16-bit height levels 40,219-58,590, seam ratio 0.826-1.422 against a 2.5 limit. All 16 files passed. The 26.2 MB of output PNG is heavier than the 11.0 MB of scans it replaces.

🔗 Full post: https://changgi.archives.ai.kr/blog/en/posts/mapsynth-92kb-pbr.html
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/mapsynth-92kb-pbr.html
🔗 xirtus/Mapsynth: https://github.com/xirtus/Mapsynth

#Rust #PBR #ProceduralTextures #ThreeJS #3D
