---
title: "11MB 사진 스캔 대신 92KB Rust로 표면을 기를 수 있을까?"
slug: mapsynth-92kb-pbr
lang: ko
date: 2026-12-27
category: architecture
summary: "사진 스캔 대신 껍질 갈라짐·암석 절리·낙엽 썩음을 시뮬레이션해 PBR 4맵을 굽는 Rust 도구 MapSynth를 4 vCPU 컨테이너에서 빌드하고 실행했다. 1024px 네 소재를 5.76초에 16 PNG 26.2MB로 만들었고 같은 씨앗 두 번에 16/16 해시가 같았고 이음새 비는 0.826~1.422로 기준 2.5 아래였다. C 컴파일러가 없어 막힌 빌드는 zig cc 래퍼로 83초에 통과했다."
dek: "표면이 만들어지는 과정을 시뮬레이션한다는 말을 숫자로 확인했다. 빌드 83초, 생성 5.76초, 재현 16/16, 이음새 비 0.826~1.422, 그리고 산출 PNG가 스캔 JPEG보다 크다는 사실까지."
tags: ["MapSynth", "Rust", "PBR", "절차적 텍스처", "Three.js"]
og: /blog/og/mapsynth-92kb-ko.png
pair: /blog/en/posts/mapsynth-92kb-pbr.html
brief:
  question: "사진 스캔 11MB 대신 92KB Rust 코드로 PBR 텍스처를 만들 수 있을까?"
  answer: "네 소재를 시뮬레이션하는 MapSynth를 4 vCPU에서 빌드해 1024px 4맵 16장을 5.76초·26.2MB로 구웠다. 같은 씨앗 두 번에 16/16 해시가 같았고 이음새 비는 0.826~1.422로 기준 2.5 아래였다."
  audience:
    - "게임·3D 전시관용 텍스처 파이프라인을 만드는 개발자"
    - "절차적 생성과 재현 가능한 자산 빌드에 관심 있는 엔지니어"
    - "Rust CLI를 실제로 빌드·검증해 보려는 리더"
  layers:
    - "1층 — 92KB 소스와 11MB 스캔"
    - "2층 — 5.76초 생성과 16/16 재현"
    - "3층 — 이음새 비와 빌드 실패"
---

12월 27일, xirtus/Mapsynth(구 Matsynth, MPL-2.0, Rust)를 이 컨테이너에서 클론해 빌드하고 실제로 돌렸다. 업스트림 README는 이 도구를 사진 한 장 없이 수학으로 기른 PBR 소재라고 소개한다. 신디사이저가 녹음을 재생하는 대신 줄과 울림판을 시뮬레이션하듯, 나무껍질이 굵어지며 갈라지는 과정, 바위가 절리로 쪼개지고 풍화되는 과정, 낙엽이 쌓여 썩는 과정을 계산해 PBR 4맵(albedo·OpenGL normal·roughness·16-bit height)으로 굽는다.

README가 내세운 비교는 숫자 두 개다. 사진 스캔(1k JPEG) 네 소재가 11.0MB이고 MapSynth는 92KB의 Rust 코드와 피팅 곡선으로 같은 네 소재를 만든다. 이 숫자를 그대로 믿지 않고 클론에서 직접 빌드·생성·검수까지 돌렸다.

<figure>
<img src="/blog/assets/2026-12-27/mapsynth-4x4-ko-1227.jpg" alt="콘택트시트: MapSynth 내장 4소재 1024×1024 seed 7의 4맵. forest_floor→forrest_ground_01, bark→bark_willow, rock_face→rock_face_04, mud_leaves→brown_mud_leaves_01 순으로 albedo(diff, sRGB), normal(OpenGL +Y), roughness(8-bit), height(16-bit)를 나란히 놓았다. xirtus/Mapsynth f214b8ba, 2026-12-27 실측, 생성 5.8초, 16 PNG, 26.2 MB, 같은 씨앗 두 번에 16/16 해시 동일." width="1244" height="1466" loading="lazy" decoding="async">
<figcaption>그림 1. 내장 4소재 1024px·seed 7의 16장. 맨 위 열이 albedo, 두 번째가 OpenGL 노멀, 세 번째가 거칠기, 맨 오른쪽이 16-bit 높이다.</figcaption>
</figure>

## 92KB는 어디서 나온 숫자인가

업스트림 README의 표는 네 소재의 크기를 11.0 MB(1k JPEG)와 92 KB of Rust and fitted curves로 적는다. 정확한 집계 범위는 README에 없다. 클론에서 직접 세 보면 네 소재를 기르는 엔진 파일이 `bark.rs` 32,298 B, `ground.rs` 25,583 B(forest_floor와 mud_leaves가 함께 쓴다), `rock.rs` 14,325 B이고 피팅 곡선 `fits/*.calib` 네 개가 2,614 B다. 두 지면 소재가 함께 쓰는 `noise.rs`·`field.rs`·`material.rs` 13,522 B를 더하면 88,342 B, `lib.rs`까지 넣으면 93,200 B다. 어느 쪽이든 92KB 안팎이다.

저장소 전체 `src/`는 그 숫자와 다르다. `.rs` 파일 22,780줄, 1.0MB이고 solid·masonry·object·events·people처럼 다른 엔진이 함께 들어 있다. 92KB는 내장 네 소재를 기르는 코드의 크기이지 저장소 전체의 크기가 아니다.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="도해: 사진 스캔과 MapSynth 비교. 왼쪽 사진 스캔은 1k JPEG 4종 11.0MB, 해상도 고정, 스캔 하나에 변주 하나. 오른쪽 MapSynth는 bark.rs 32,298 B, ground.rs 25,583 B, rock.rs 14,325 B, fits 2,614 B에 공용 13,522 B를 더해 88,342 B, lib.rs 포함 93,200 B, 업스트림 표기는 92 KB. seed로 4맵 diff·nor_gl·rough·disp(16-bit)을 굽고 해상도 512~4096, 변주는 seed 하나, 프리셋 120개. 아래에 4 vCPU 빌드 83초, 바이너리 2.5 MB, 1024 4소재 5.76초, 16 PNG 26.2 MB를 적었다.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">사진을 자르는가, 표면이 자라는 과정을 굽는가</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">MapSynth 2026-12-27 실측 · xirtus/Mapsynth 커밋 f214b8ba · MPL-2.0 · Rust</text>

  <rect x="16" y="68" width="418" height="204" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="30" y="94" font-size="13" font-weight="700" fill="#334155">사진 스캔 (Poly Haven 등)</text>
  <text x="30" y="120" font-size="11.5" fill="#0f172a">1k JPEG 4종 = 11.0 MB 다운로드</text>
  <text x="30" y="142" font-size="11.5" fill="#0f172a">해상도 고정 · 스캔 하나에 변주 하나</text>
  <text x="30" y="164" font-size="11.5" fill="#0f172a">표면을 사진으로 찍어 diff·nor·rough·disp 로 분해</text>
  <text x="30" y="196" font-size="11.5" fill="#64748b">파일 이름: &lt;scan&gt;_diff_1k.jpg · _nor_gl_1k.jpg · _rough_1k.jpg</text>
  <text x="30" y="226" font-size="11.5" fill="#64748b">용량은 산출물 기준 — JPEG 이라 작다</text>
  <text x="30" y="252" font-size="11.5" fill="#64748b">변주를 늘리면 스캔을 더 받아야 한다</text>

  <rect x="466" y="68" width="418" height="204" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="480" y="94" font-size="13" font-weight="700" fill="#0f766e">MapSynth — 표면이 만들어진 과정을 시뮬레이션</text>
  <text x="480" y="120" font-size="11.5" fill="#0f172a">bark.rs 32,298 · ground.rs 25,583 · rock.rs 14,325 · fits 2,614 B</text>
  <text x="480" y="140" font-size="11.5" fill="#0f172a">+ 공용 noise·field·material 13,522 B = 88,342 B (lib.rs 포함 93,200 B)</text>
  <text x="480" y="162" font-size="11.5" fill="#0f766e">seed → 4맵: diff · nor_gl · rough · disp(16-bit)</text>
  <text x="480" y="184" font-size="11.5" fill="#0f172a">해상도 512~4096 · 변주는 seed 하나 · 프리셋 120개</text>
  <text x="480" y="214" font-size="11.5" fill="#64748b">파일 이름은 Poly Haven 스캔 규칙 그대로 → 경로만 바꿔 끼운다</text>
  <text x="480" y="238" font-size="11.5" fill="#64748b">용량은 코드 기준 — 산출 PNG 는 1024 4소재 26.2 MB</text>
  <text x="480" y="262" font-size="11.5" fill="#64748b">업스트림 README 표기: 92 KB of Rust and fitted curves</text>

  <rect x="16" y="286" width="868" height="58" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="308" font-size="11.5" fill="#0f172a">우리 빌드: 4 vCPU · cargo build 83초 · 바이너리 2,523,720 B · 1024 4소재 5.76초 → 16 PNG 26.2 MB · 프리셋 120 (bark 22 · ground 35 · masonry 28 · rock 35)</text>
  <text x="30" y="330" font-size="10.5" fill="#64748b">출처: deliverables/mapsynth-test-20261227/README.md · benchmark.json · _src/Mapsynth 소스 크기 wc -c 실측</text>
</svg>
<figcaption>그림 2. 스캔은 완성된 표면의 사진이고 MapSynth는 표면이 자라는 규칙을 코드로 들고 있다. 그래서 해상도와 변주가 씨앗과 크기 인자로 정해진다.</figcaption>
</figure>

## C 컴파일러가 없어 막힌 빌드를 zig cc로 83초에 통과했다

빌드 명령은 `cargo build --release --bin mapsynth` 하나다. 요구 Rust 1.95, edition 2024이고 이 컨테이너의 rustc·cargo 1.101.0으로 통과했다. 의존성은 `image 0.25.10`(png 0.18.1·zune-jpeg 0.5.17·flate2 1.1.11·moxcms 0.8.2)뿐이고 `bytemuck`은 선택 피처 `gpu`에만 붙는다. 기본 빌드에는 GPU가 필요 없다.

첫 시도는 다른 컨테이너에서 흔한 벽에 걸렸다. 이 환경에는 C 컴파일러(`cc`)가 없다. 그래서 musl 타깃에 `rust-lld`를 링커로 지정했는데 크레이트 자신은 musl로 링크되지만 호스트용 빌드 스크립트(`crc32fast` 등)는 gnu 타깃으로 링크되고 그 자리에서 `error: linker cc not found`로 멈췄다. 시스템에 `crt1.o`와 `libc.so` 링커 스크립트도 없었다.

해결은 `pip install --target <폴더> ziglang`(0.17.1, wheel 101.1MB, 푼 크기 413MB)으로 `zig cc`를 받아 `cc`로 감싼 래퍼를 PATH 앞에 두는 것이었다. 이때 `/tmp`가 128MB tmpfs라 pip이 먼저 `No space left on device`로 터졌고 TMPDIR을 작업 폴더로 바꿔 통과했다. 첫 빌드는 의존성 다운로드와 컴파일을 포함해 83초였고 `target/`은 64MB, 바이너리는 2,523,720 B(2.5MB, ELF PIE stripped, libm·libc만 동적 링크)다. 빌드 뒤 `target/`·ziglang·zig 캐시는 지웠다.

<figure>
<img src="/blog/assets/2026-12-27/mapsynth-build-ko-1227.png" alt="터미널 캡처: rustc 1.101.0, cargo 1.101.0. cargo build --release --bin mapsynth 는 Finished release profile [optimized] target(s) in 1m 22s, 83초, target 64 MB 삭제, 바이너리 2,523,720 B ELF 64-bit PIE stripped libm+libc. musl 타깃에 rust-lld 링커를 주면 error: linker cc not found, 호스트 빌드 스크립트가 gnu 호스트로 링크하고 crt1.o와 libc.so가 없다. pip install --target &lt;dir&gt; ziglang 0.17.1 wheel 101.1 MB, unpacked 413 MB 후 zig cc 래퍼를 cc로 두고 PATH 앞에 두면 1m 22s에 빌드 OK. TMPDIR=/tmp tmpfs 128 MB에서 No space left on device가 났고 작업 폴더로 옮겨 해결. 의존성 image 0.25.10, png 0.18.1, zune-jpeg 0.5.17, flate2 1.1.11, moxcms 0.8.2, bytemuck gpu feature only." width="820" height="488" loading="lazy" decoding="async">
<figcaption>그림 3. 빌드 로그 요약. C 컴파일러가 없는 리눅스 컨테이너에서 zig cc 래퍼로 통과한 과정이다.</figcaption>
</figure>

## 4 vCPU에서 1024 네 소재를 5.76초에 구웠다

빌드한 release 바이너리로 내장 소재 네 개(forest_floor·bark·rock_face·mud_leaves)를 1024px·seed 7로 구웠다. 소재별로 forest_floor 0.96초, bark 2.36초, rock_face 1.72초, mud_leaves 0.72초, 합계 5.76초였다. 같은 명령을 다시 돌리면 6.23초가 걸렸고 이 컨테이너는 공유 환경이라 실행마다 조금씩 흔들린다. 산출은 16 PNG, 26.2MB다.

2048px로 올리면 네 소재 합계가 23.02초, 87MB가 된다. 프리셋 `pine_bark`는 2048px에서 9.06초(재차 8.62초)·17.9MB, 4096px에서 60.59초·56.6MB였다. 조각돌 프리셋 `cobblestone_01`에 `--stack`을 주면 1024px에서 기본 4맵에 곡률·공동·틈·조각돌 id·부호 거리(sdf)를 더해 9 PNG를 2.17초에 11.7MB로 낸다. `cards rock_face`는 마름·젖음·웅덩이·마모·이끼·오래된 젖음을 여섯 표정으로 렌더해 1548×1030 시트 한 장을 10초에 만든다.

업스트림 README는 같은 네 소재를 4코어에서 약 2.8초로 적는다. 이 컨테이너의 4 vCPU 측정은 5.76초로 그보다 두 배쯤 길었다. CPU 모델과 캐시 상태가 다르므로 배율을 일반화하지 않는다.

<figure>
<img src="/blog/assets/2026-12-27/mapsynth-bench-ko-1227.png" alt="표 캡처: MapSynth 생성 실측. gen 1024 seed 7 내장 4소재 5.76초 재차 6.23초 16 PNG 26.2 MB, gen 2048 seed 7 23.02초 16 PNG 87 MB, preset pine_bark 2048 9.06초 재차 8.62초 4 PNG 17.9 MB, preset pine_bark 4096 60.59초 4 PNG 56.6 MB, preset cobblestone_01 1024 --stack masonry 조각돌 9개 2.17초 9 PNG 11.7 MB, cards rock_face 1024 6가지 표정 10.00초 시트 1장 3.8 MB. AMD EPYC 9R45 4 vCPU, RAM 3.9 GiB, 첫 빌드 83초, 바이너리 2,523,720 B." width="820" height="398" loading="lazy" decoding="async">
<figcaption>그림 4. 생성 시간과 산출. 같은 seed 두 번에 16/16·4/4·9/9 해시가 같았고 seed 7과 8은 다른 해시였다.</figcaption>
</figure>

## 같은 씨앗이면 바이트까지 같다 — 변주는 seed 하나로

가장 눈에 띈 성질은 재현성이다. `gen --size 1024 --seed 7`을 임시 폴더에 한 번 더 돌려 16개 PNG의 sha256을 비교했더니 16/16이 같았다. `preset pine_bark --size 2048`은 4/4, `cobblestone_01 --stack`은 9/9가 같았다. 반대로 seed 7과 seed 8은 bark diff 해시가 달랐다. 씨앗이 곧 소재의 정체성이고 같은 씨앗은 빌드 캐시처럼 다룰 수 있다는 뜻이다.

`mapsynth_manifest.json`에는 파일마다 역할·크기·해시와 검수 지표가 남는다. 예를 들어 `bark_willow_diff_1k.png`의 sha256은 `e761df59d065…`로 시작한다. 프리셋은 씨앗이 프리셋 파일 안에 `seed 7`로 박혀 있어서 `--seed`를 줘도 바뀌지 않고 `--seed`는 내장 네 소재에만 통한다.

<!--code:src/lib.rs (grow -- same name, size and seed give the same pixels)-->

```rust
// Grow a 1024² rock face with its fitted tone curve; deterministic per seed, tileable.
let rock = mapsynth::grow("rock_face", 1024, 7).unwrap();
rock.write(std::path::Path::new("out"), "rock_face_04")?;
```

CLI에서는 프리셋을 이름으로 부르고 여러 장을 한 번에 구울 때는 `gen --mats bark,rock_face`처럼 소재를 고른다. 해상도는 512부터 4096까지 인자 하나로 정하고 네 소재를 4K로 다 구우면 bark 한 소재에만 60.59초가 걸렸다.

## 이음새가 보이는지 감상이 아니라 숫자로 판정한다

타일링 텍스처의 품질은 취향 문제로 남기 쉽다. 이 도구는 검수를 숫자로 고정한다. 래퍼 `mapsynth_gen.py verify`는 소재마다 4맵 세트(diff·nor_gl·rough·disp)가 있는지, 정사각형인지, albedo 밝기 표준편차가 3 이상인지, roughness 표준편차가 0.8 이상인지, OpenGL 노멀의 B 평균이 150 이상이고 R·G 평균이 110~146인지, 16-bit 높이의 고유 레벨이 256 이상인지를 본다. 여기에 타일 이음새 비(seam ratio)가 2.5 이하여야 한다.

이음새 비는 가장자리 차의 평균을 안쪽 이웃 차의 평균으로 나눈 값이다. 세로로 이어 붙일 때 마주 닿는 첫 열과 마지막 열의 차이(가장자리 차)가, 이미지 안쪽에서 이웃한 두 열이 보통 차이 나는 정도(안쪽 이웃 차)보다 크지 않으면 이음새가 보이지 않는다. 1.0이면 완전히 이어지고 2.5를 넘으면 그 이미지는 탈락한다.

실측에서 1024px·seed 7의 16장 가운데 판정 대상 12장(albedo·normal_gl·height16 각 4장)의 이음새 비는 최소 0.826(bark_willow normal의 y방향), 최대 1.422(rock_face height의 y방향)였다. 16장 모두 `ok: true`, `problems: []`였다. albedo 밝기 표준편차는 12.3~23.7, 노멀 B 평균은 231.01~248.46, roughness 표준편차는 2.47~12.68, 16-bit 높이의 고유 레벨은 40,219~58,590이었다.

<figure>
<img src="/blog/assets/2026-12-27/mapsynth-verify-ko-1227.png" alt="표 캡처: mapsynth_gen.py verify 1024 seed 7 결과. bark_willow albedo std 12.3 normal B 235.94 rough std 2.47 height levels 58,590 max seam 1.226. brown_mud_leaves_01 18.4, 231.01, 12.68, 40,219, 1.075. forrest_ground_01 17.16, 234.11, 7.56, 46,841, 1.094. rock_face_04 23.7, 248.46, 10.21, 40,873, 1.422. 기준 albedo std 3 이상, normal B 150 이상, R/G 110~146, rough std 0.8 이상, height levels 256 이상, seam 2.5 이하, 16 files ok true problems 비어 있음." width="820" height="345" loading="lazy" decoding="async">
<figcaption>그림 5. 소재별 검수 지표. 네 소재 모두 모든 기준을 통과했다.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="도해: 타일 이음새 비 공식과 판정 12장의 막대그래프. seam_x는 첫 열과 마지막 열 차의 평균을 이웃 열 차 평균으로 나눈 값이고 seam_y는 행 방향이다. 1.0이면 완전히 이어지고 기준은 2.5 이하다. albedo 4장 0.925·1.055·1.094·1.120, normal_gl 4장 1.091·1.075·1.016·1.012, height16 4장 1.226·1.046·0.925·1.422로 전부 2.5 아래다. 최소 0.826 bark normal y, 최대 1.422 rock height y.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">이음새 비 = 가장자리 차 ÷ 안쪽 이웃 차 — 12장 전부 기준 2.5 아래</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">1024 · seed 7 · 판정 대상 albedo · normal_gl · height16 각 4장 · 최소 0.826 (bark normal y) · 최대 1.422 (rock height y)</text>

  <rect x="16" y="68" width="330" height="314" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="30" y="94" font-size="12.5" font-weight="700" fill="#0f766e">공식</text>
  <text x="30" y="120" font-size="11" fill="#0f172a">seam_x = mean |a[:, 0] − a[:, −1]|</text>
  <text x="30" y="140" font-size="11" fill="#0f172a">            ÷ mean |a[:, i+1] − a[:, i]|</text>
  <text x="30" y="164" font-size="11" fill="#0f172a">seam_y = 행 방향으로 같은 식</text>
  <text x="30" y="192" font-size="11.5" font-weight="700" fill="#0f766e">1.0 = 완전히 이어짐 · 2.5 초과 = 탈락</text>
  <text x="30" y="220" font-size="11" fill="#334155">판정: albedo · normal_gl · height16</text>
  <text x="30" y="240" font-size="11" fill="#334155">roughness 4장은 이음새 기준 밖 (std 만 봄)</text>
  <text x="30" y="268" font-size="11" fill="#334155">조각돌 --stack 의 stone_id 2.552 는</text>
  <text x="30" y="286" font-size="11" fill="#334155">부가맵이라 판정 대상이 아니다</text>
  <text x="30" y="316" font-size="11.5" font-weight="700" fill="#0f766e">16 files · ok true · problems []</text>
  <text x="30" y="344" font-size="10.5" fill="#64748b">limits: diff_std ≥ 3 · rough_std ≥ 0.8</text>
  <text x="30" y="362" font-size="10.5" fill="#64748b">normal_blue ≥ 150 · height_levels ≥ 256 · seam ≤ 2.5</text>

  <rect x="360" y="68" width="524" height="314" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="374" y="92" font-size="12.5" font-weight="700" fill="#0f172a">판정 12장의 이음새 비 (막대 높이 = 비)</text>
  <text x="374" y="110" font-size="10.5" fill="#64748b">막대 순서: bark_willow · brown_mud_leaves_01 · forrest_ground_01 · rock_face_04</text>
  <line x1="390" y1="140" x2="874" y2="140" stroke="#b45309" stroke-width="1.4" stroke-dasharray="5 3"/>
  <text x="872" y="134" font-size="10.5" font-weight="700" fill="#b45309" text-anchor="end">기준 2.5</text>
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

  <text x="374" y="370" font-size="10.5" fill="#64748b">출처: deliverables/mapsynth-test-20261227/verify_gen_1024_seed7.json · limits 재기재</text>
</svg>
<figcaption>그림 6. 가장자리 차와 안쪽 이웃 차의 비가 1에 가까우면 타일이 이어진다. 판정 12장은 최소 0.826, 최대 1.422로 기준 2.5 아래에 머물렀다.</figcaption>
</figure>

## 3D 전시관 바닥에 끼우는 방법

이 도구의 실용적인 장점은 파일 이름이다. 산출 PNG는 `bark_willow_diff_1k.png`, `bark_willow_nor_gl_1k.png`처럼 Poly Haven 스캔과 같은 규칙을 쓴다. 그래서 엔진에서 텍스처 경로만 바꾸면 스캔을 합성으로 갈아 끼울 수 있다.

래퍼의 `snippet` 명령은 Three.js 연동 코드를 만들어 준다. `MeshStandardMaterial`에 `map`(diff, sRGB), `normalMap`(nor_gl, 선형), `roughnessMap`(rough)을 물리고 `roughness: 1.0`, `metalness: 0.0`을 준다. 16-bit `disp`는 `displacementMap`으로 쓰지 않는다(평면이 쪼개진다). 실제 변위는 `relief3d` 명령으로 따로 뽑고 일반 재질에는 노멀 맵만으로 충분하다. Three.js r149 번들은 `map.encoding = THREE.sRGBEncoding`, r152 이후는 `map.colorSpace = THREE.SRGBColorSpace`를 쓴다.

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

`archive-tools/presentation/gallery-3d.html`의 3D 전시관은 지금 캔버스로 그린 `stoneCanvas()` 바닥과 `wallCanvas()` 벽을 쓴다. 그 자리를 `cobblestone_large_01`(바닥, 2048px)과 `plastered_stone_wall`(벽, 2048px)로 바꾸면 같은 반복 횟수 `[10, 14]`, `[4, 2]`에서 바로 붙는다. 120개 프리셋은 엔진별로 bark 22·ground 35·masonry 28·rock 35로 나뉜다.

## 한계 — 산출 PNG는 스캔 JPEG보다 크다

숫자를 정직하게 비교하면 산출물의 용량은 스캔보다 크다. Poly Haven의 1k JPEG 네 소재가 11.0MB인데, 우리가 구운 1024px 16장은 무손실 PNG에 16-bit 높이를 포함해 26.2MB다. 바이트를 줄이려면 JPEG나 WebP로 변환해 배포해야 하고 16-bit 높이는 변위에 쓰지 않는다면 8-bit로 줄여도 된다. 92KB의 이점은 원본 규칙의 크기와 해상도·변주를 고르는 자유도에서 나온다. 전송하는 파일의 크기는 오히려 스캔보다 크다.

다른 한계도 남는다. 4K bark는 4 vCPU에서 60.6초가 걸렸고 한 번에 한 소재만 구운다. 기본 빌드에는 GPU 피처(`wgpu`)가 없다. 프리셋의 씨앗은 파일에 고정돼 있어 `--seed`가 통하지 않는다. `--stack` 부가맵은 masonry 프리셋만 낼 수 있다. 스캔과의 A/B 비교(`ab`)와 새 프리셋 피팅(`fit`)은 참조 스캔이 필요해 래퍼에서 빼 두었다. 파이썬 폴백은 같은 파일 이름과 타일링만 맞춘 자리표시 값노이즈이고 질감은 빌드한 바이너리만의 것이다.

업스트림도 README에서 숲을 거리로 볼 때는 견디지만 팔 길이에서는 껍질 스케일과 풀잎, 암석 절리가 합성물로 읽힌다고 적는다. 우리가 확인한 것은 물리적인 정확성이 아니라, 생성 시간·재현성·이음새·노멀 인코딩·16-bit 높이라는 검수 지표가 기준을 통과한다는 것이다. 검수에는 `cobblestone_01 --stack`의 `stone_id` 부가맵 이음새 2.552처럼 판정 대상 밖에서 2.5를 넘는 값도 있다. 이 부가맵은 albedo·normal·height의 이음새 기준에 넣지 않았다.

래퍼 스킬의 자체 시험은 23/23, 툴킷 게이트 자체 시험은 5/5가 통과했다. 생성 시간 5.76초와 6.23초의 차이처럼 이 컨테이너의 수치는 실행마다 흔들리므로, 다른 기기에서 다시 잴 때는 CPU 코어 수와 캐시 상태를 함께 적어야 한다.

---

**참고 자료**

- 영문판 — Can 92 KB of Rust Grow the PBR Maps That 11 MB of Photo Scans Deliver?: https://changgi.archives.ai.kr/blog/en/posts/mapsynth-92kb-pbr.html
- xirtus/Mapsynth (구 Matsynth · MPL-2.0 · 커밋 f214b8ba): https://github.com/xirtus/Mapsynth
- Three.js — MeshStandardMaterial: https://threejs.org/docs/#api/en/materials/MeshStandardMaterial
- 지난 글 — 스캐너를 Rust와 Rattle로 다시 쓰면 정말 25배 빨라지나: https://changgi.archives.ai.kr/blog/posts/nextsast-three-way-core.html
- 지난 글 — 빈칸은 지우지 않고 가설로만 남긴다: https://changgi.archives.ai.kr/blog/posts/lacuna-hypothesis-layer.html
