---
title: "오탐 12건을 지운 스캐너, 5,000파일을 14초에 돌리려면 무엇부터 고쳐야 했나?"
slug: nextsast-scan-speedup
lang: ko
date: 2026-12-23
category: architecture
summary: "NextSAST에서 오탐 12건을 0으로 줄인 토너먼트 패치(ecf5761) 뒤 성능 회귀가 없음을 확인하고 cProfile이 찾은 줄별 _is_comment와 정규식 컴파일 반복을 캐시로 바꿨다. --workers 4 파일 샤딩까지 넣어 5,000파일을 64.02초에서 49.43초(단일), 14.15초(4워커, 3.49×)로 줄였다. 탐지 지문 SHA-256은 100% 같고 CI도 통과했다."
dek: "정확도를 올리면 느려진다는 말은 흔하다. 그 비용이 정말 있는지 쟀고 없으면 다음 병목은 어디인지 cProfile로 다시 쟀다. 캐시 네 군데와 워커 옵션 하나로 5,000파일 스캔은 4.5배 빨라졌고 탐지 결과는 지문까지 같았다."
tags: ["NextSAST", "정적분석", "성능", "cProfile", "병렬처리"]
og: /blog/og/nextsast-speedup-ko.png
pair: /blog/en/posts/nextsast-scan-speedup.html
brief:
  question: "오탐 12건을 0으로 줄인 스캐너는 성능이 그대로였을까, 5,000파일을 14초에 돌리려면 무엇부터 고쳤을까?"
  answer: "오탐 필터 뒤 골든 코퍼스 비용은 +0.96ms(+3.35%)로 노이즈 범위였다. cProfile이 찾은 줄별 _is_comment·정규식 컴파일 반복을 캐시로 바꾸고 --workers 4 샤딩을 넣어 5,000파일을 64.02초에서 49.43초(단일), 14.15초(4워커, 3.49×)로 줄였다. 탐지 지문 SHA-256은 100% 같았다."
  audience:
    - "정적 분석·보안 스캔 도구의 속도를 직접 재는 엔지니어"
    - "룰 기반 스캐너의 병목을 cProfile로 찾아 고치려는 개발자"
    - "병렬화 뒤에도 탐지 결과가 같은지 증명해야 하는 팀"
  layers:
    - "1층 — 오탐 패치의 성능 비용"
    - "2층 — cProfile이 찾은 병목"
    - "3층 — 캐시와 4워커 샤딩"
    - "4층 — 지문으로 확인한 동일성"
---

12월 23일 오전, NextSAST에서 오탐 12건을 0으로 줄인 패치(`ecf5761`)를 올렸다. 토너먼트에서 이긴 CRYPTO-BS-005 문맥 필터를 붙인 결과다. 정확도가 바뀌었으니 다음 질문은 속도였다. 같은 스캔이 느려지지 않았는지부터 120표본과 7회 반복으로 쟀다.

결과는 골든 코퍼스 중앙값 29.45ms, 자기 스캔 213파일 16.15초다. 패치 전과 견주면 +0.96ms와 −0.38초다. 회귀는 없었다. 대신 프로파일러가 다른 자리를 가리켰다. 줄마다 `_is_comment`를 다시 부르고 룰과 패턴마다 `re.compile`을 되풀이하는 자리였다.

그 자리를 같은 날 오후에 고쳤다. 5,000파일 스캔은 64.02초에서 49.43초가 됐고 `--workers 4`에서는 14.15초가 됐다. 탐지 결과는 한 건도 달라지지 않았다. 지문 SHA-256이 패치 전과 같다.

## 오탐 12건을 지운 대가는 0.96ms였다

먼저 정확도 패치 자체가 비용을 만들었는지 확인했다. 골든 코퍼스 26항목(TP 14 · FP 12)을 40라운드×5회 반복×3회 독립 실행으로 120표본 뽑았다. 자기 스캔은 213파일을 7회씩 돌렸다.

| 항목 | 패치 전 `cfbf8cd` | 패치 후 `ecf5761` | 차이 |
|---|---:|---:|---:|
| 골든 TP / FP | 14/14 · 12/12 | 14/14 · **0/12** | FP −12 |
| 골든 스캔 ms 중앙값 (n=120) | 28.492 | 29.447 | +0.955ms (+3.35%) |
| 골든 스캔 ms p95 | 30.642 | 32.066 | +1.424ms (+4.65%) |
| 자기 스캔 213파일 s 중앙값 (n=7) | 16.536 | 16.154 | −0.382s (−2.31%) |
| 자기 스캔 벽시계 s 중앙값 | 16.606 | 16.214 | −0.392s (−2.36%) |
| 자기 스캔 files/s 중앙값 | 12.88 | 13.19 | +2.4% |
| 자기 스캔 피크 RSS 중앙값 | 38.5 MB | 38.4 MB | −0.1 MB |
| 5,000파일 스캔 s (단일 회차 비교) | 69.96 | 64.02 | −5.6% |

골든 코퍼스에서는 +3.35%, 자기 스캔에서는 −2.31%로 부호가 갈린다. 폭은 ±3.4% 안이다. 이 크기는 동시 부하를 뺀 같은 컨테이너에서도 세션이 바뀌면 나오는 변동과 맞먹는다. 그래서 오탐 12건을 지운 값은 노이즈 범위로 적었다.

5,000파일 쪽도 확인했다. 패치 전 `cfbf8cd`는 69.96초(71.47 files/s), 패치 후 첫 회차는 66.04초(75.71 files/s)였고 탐지 1,777건과 심각도 분포가 같았다. 대규모 스캔에서도 회귀는 관찰되지 않았다. 참고로 지금 기준선으로 쓰는 `ecf5761`의 5,000파일 값은 세 번 중앙값 64.018초다.

<figure>
<img src="/blog/assets/2026-12-23/perf-ledger-ko-1223.png" alt="터미널 화면: 2026-12-23 NextSAST 속도 실측 원본 JSON 재집계. 1단계 오탐 패치(cfbf8cd에서 ecf5761)에서 골든 FP 12/12가 0/12로 줄고 TP 14/14가 유지됐으며, 골든 중앙값 28.492에서 29.447ms(+3.35%), 자기 스캔 213파일 16.536에서 16.154초(−2.31%)였다. 2단계 병목은 cProfile 500파일에서 _is_comment 자체 시간 2.0496초, analyze 1.8301초, scan_text 2.5269초였다. 3단계 가속 패치(ecf5761에서 8bbfb92)에서 골든 29.942에서 14.531ms(−51.47%), p95 31.840에서 15.653ms, 자기 스캔 15.649에서 13.760초(−12.07%), 처리량 13.61에서 15.48 files/s, 탐지 0건이었다." width="820" height="303" loading="lazy" decoding="async">
<figcaption>그림 1. 오늘 원본 JSON에서 다시 집계한 세 단계. 오탐 패치의 비용은 노이즈 안이었고 속도는 가속 패치 뒤에야 크게 움직였다.</figcaption>
</figure>

## cProfile이 가리킨 것은 룰이 아니라 함수 호출 횟수였다

비용이 없다면 다음 질문은 원래 어디가 느린가다. 합성 코퍼스 500파일(0.856MB)을 cProfile로 돌렸다. 프로파일러는 함수 호출이 많은 L1 경로를 약 3.1배(2.86→8.98초), Ultra를 약 1.36배(3.13→4.25초) 부풀린다. 그래서 순위와 핫스팟을 고르는 데만 썼고 실제 시간은 프로파일 없이 잰 분해(L1 2.858초 · Ultra 3.132초 · 합 6.023초)를 쓴다.

| 순위 | 함수 (자체 시간 tottime) | s |
|---:|---|---:|
| 1 | `ultra_rules_engine.py:1382 scan_text` | 2.5269 |
| 2 | `hybrid_runner.py:171 _is_comment` | 2.0496 |
| 3 | `hybrid_runner.py:196 analyze` | 1.8301 |
| 4 | `re.Pattern.search` (C) | 1.6670 |
| 5 | `str.startswith` (C) | 1.0979 |

누적 시간 상위는 `scan_files` 8.9748초, `analyze` 8.5617초, `scan_file` 4.2490초, `scan_text` 3.8705초, `_is_comment` 3.8025초 순이다. 참고로 `suppression.non_code_lines` 0.8752초, `_python_docstring_lines` 0.7788초, `re._compile` 0.5939초, `re.finditer` 0.5435초가 뒤를 이었다.

핫스팟의 정체는 룰×패턴×파일 곱 연산이다. 활성 L1 룰은 171개다. L1 Python은 룰 99개에 패턴 214개, JavaScript는 99개에 194개다. Ultra는 Python 109개에 475개, JavaScript 94개에 425개, JSON 5개에 19개다.

L1은 패턴마다 파일의 모든 줄을 `line.search`로 훑으면서, 줄마다 `_is_comment`(strip + startswith)를 다시 불렀다. Ultra는 룰 패턴마다 전문에 `re.finditer`를 걸었다. 전역 `re` 캐시가 512개인데 L1과 Ultra의 패턴을 합치면 그보다 많아, 컴파일 캐시가 미스로 새로 컴파일될 수 있었다. `non_code_lines`는 Python docstring 파싱을 포함해 L1과 Ultra가 파일마다 각각 한 번씩 계산했다.

프로파일 없이 잰 실제 시간도 파일 수에 정확히 선형이다. 500파일 6.023초에서 파일당 12.8ms였고 L1이 47.5%(2.858초), Ultra가 52.0%(3.132초)로 비슷하게 나뉘었다.

<figure>
<svg viewBox="0 0 900 380" role="img" aria-label="도해: 오탐 패치부터 가속 패치까지 세 단계. 1단계 cfbf8cd에서 ecf5761 오탐 필터로 골든 FP 12/12가 0/12가 됐고 골든 28.49에서 29.45ms, 자기 스캔 16.54에서 16.15초로 노이즈 범위였다. 2단계 cProfile로 500파일에서 _is_comment 2.05초, scan_text 2.53초, re.compile 반복, non_code 이중 계산을 찾았다. 3단계 ed7fb2f와 8bbfb92에서 캐시와 워커 샤딩을 넣어 골든 14.53ms(−51.5%), 자기 스캔 13.76초(−12.1%), 5,000파일 49.43초(단일)와 14.15초(4워커, 3.49배)가 됐다.">
  <rect x="0" y="0" width="900" height="380" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">오탐 12건을 지운 날, 같은 스캔은 얼마나 빨라졌나 (NextSAST, 2026-12-23)</text>

  <rect x="26" y="58" width="196" height="132" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="82" font-size="11" font-weight="700" fill="#334155">1단계 · 오탐 패치 cfbf8cd → ecf5761</text>
  <text x="40" y="112" font-size="19" font-weight="700" fill="#334155">FP 12/12 → 0/12</text>
  <text x="40" y="138" font-size="10.5" fill="#475569">TP 14/14 유지</text>
  <text x="40" y="158" font-size="10.5" fill="#475569">골든 28.49 → 29.45 ms (+3.35%)</text>
  <text x="40" y="176" font-size="10.5" fill="#475569">자기 스캔 16.54 → 16.15 s (−2.31%)</text>

  <text x="230" y="130" font-size="16" fill="#94a3b8">›</text>

  <rect x="252" y="58" width="196" height="132" rx="8" fill="#fff7ed" stroke="#fb923c"/>
  <text x="266" y="82" font-size="11" font-weight="700" fill="#9a3412">2단계 · cProfile 병목 (500파일)</text>
  <text x="266" y="112" font-size="19" font-weight="700" fill="#9a3412">호출 횟수가 원인</text>
  <text x="266" y="138" font-size="10.5" fill="#9a3412">_is_comment tottime 2.05 s</text>
  <text x="266" y="158" font-size="10.5" fill="#9a3412">scan_text tottime 2.53 s</text>
  <text x="266" y="176" font-size="10.5" fill="#9a3412">re.compile 반복 · non_code 이중 계산</text>

  <text x="456" y="130" font-size="16" fill="#94a3b8">›</text>

  <rect x="478" y="58" width="396" height="132" rx="8" fill="#ecfdf5" stroke="#34d399"/>
  <text x="492" y="82" font-size="11" font-weight="700" fill="#065f46">3단계 · 가속 패치 ed7fb2f → 8bbfb92</text>
  <text x="492" y="112" font-size="19" font-weight="700" fill="#065f46">캐시 4곳 + --workers 파일 샤딩</text>
  <text x="492" y="138" font-size="10.5" fill="#065f46">골든 29.94 → 14.53 ms (−51.5%) · 자기 스캔 15.65 → 13.76 s (−12.1%)</text>
  <text x="492" y="158" font-size="10.5" fill="#065f46">5,000파일 64.02 → 49.43 s (단일, −22.8%) · RSS 44.9 → 25.4 MB</text>
  <text x="492" y="176" font-size="10.5" fill="#065f46">같은 5,000파일 --workers 4 → 14.15 s (3.49×) · 지문 SHA-256 동일</text>

  <rect x="26" y="210" width="848" height="146" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="44" y="238" font-size="12.5" font-weight="700" fill="#0f172a">룰×패턴×파일 곱 연산 (활성 L1 룰 171)</text>
  <text x="44" y="266" font-size="12" fill="#334155">· L1 Python 룰 99 · 패턴 214 — 패턴마다 모든 줄 line.search, 줄마다 _is_comment 재호출</text>
  <text x="44" y="290" font-size="12" fill="#334155">· L1 JavaScript 룰 99 · 패턴 194 — 같은 방식</text>
  <text x="44" y="314" font-size="12" fill="#334155">· Ultra Python 룰 109 · 패턴 475 — 룰 패턴마다 전문 re.finditer (JS 94/425 · JSON 5/19)</text>
  <text x="44" y="340" font-size="10.5" fill="#64748b">출처: perf_benchmark.json · perf_benchmark_after_opt.json · deliverables/nextsast-tournament-20261223</text>
</svg>
<figcaption>그림 2. 오탐 패치의 비용은 노이즈 안에서 끝났고 실제 이득은 cProfile이 찾은 호출 횟수를 줄이면서 나왔다.</figcaption>
</figure>

## 캐시 네 군데와 워커 옵션 하나로 충분했다

가속 패치는 두 덩어리다. L1과 Ultra가 파일마다 되풀이하던 계산을 캐시로 바꿨고 파일 단위 멀티프로세스 옵션 `--workers N`을 새로 넣었다. 손댄 파일은 여섯 개와 시험 하나다.

| 파일 | 변경 |
|---|---|
| `scanner/hybrid_runner.py` | `_PATTERN_CACHE`와 `_compiled_pattern()`로 L1 룰 패턴을 모듈 전역 캐시. 파일당 주석 줄 집합을 1회만 계산. `scan_core(filepaths, workers=…)`로 스캔 핵심 경로 통합 |
| `rules/suppression.py` | `comment_profile(language)` — 주석 스타일과 파이썬 docstring 여부를 프로파일로 반환 |
| `rules/world_class/ultra_rules_engine.py` | 엔진별 `self._pat_cache`로 패턴 캐시. `scan_text`·`scan_file`이 `non_code`를 인자로 받아 재계산 생략 |
| `main.py` | `scan`에 `--workers N` 추가 (기본 1). 핵심 경로를 `scan_core`로 호출하고 실패 시 기존처럼 L1 폴백 |
| `tournament/selfscan.py` | 자기탐지 게이트도 `scan_core(files, workers=1)` 경로 사용 |
| `tests/test_perf_cache_workers.py` | 신규 16건 — 캐시 재사용, 비정규식 `None` 캐시, 주석 사전 계산 동치, 단일/4워커/L2 정합성, `non_code` 공유 조건, CLI `--workers` 파서 |

동치 조건을 코드에 못 박았다. L1이 건너뛰는 줄 집합은 기존의 `non_code | {_is_comment(line)}`와 같은 함수·같은 의미를 파일당 한 번만 계산한다. 정규식 캐시는 `(pattern, re.IGNORECASE | re.MULTILINE)` 고정이라 기존 `re.compile(pat, flags)`와 같은 결과를 낸다. 컴파일이 실패한 패턴도 `None`으로 캐시해서 기존처럼 건너뛴다.

Ultra의 `non_code` 공유는 조건이 붙는다. Ultra가 읽은 내용(`errors="ignore"`)이 L1 내용(`errors="replace"`)과 같고, 두 엔진 언어의 `comment_profile`이 같을 때만 공유한다. `.yml`은 L1이 `iac`(주석 없음), Ultra가 `yaml`(# 주석)로 프로파일이 달라 각자 계산한다.

결과는 이렇다. 직전 기준선은 `ecf5761`이고, 패치 후는 `8bbfb92`다.

| 항목 | 직전 `ecf5761` | 패치 후 `8bbfb92` | 차이 |
|---|---:|---:|---:|
| 골든 TP / FP | 14/14 · 0/12 | 14/14 · 0/12 | 유지 |
| 골든 ms 중앙값 (n=120) | 29.942 | **14.531** | **−51.47%** |
| 골든 ms p95 | 31.840 | 15.653 | −50.84% |
| 자기 스캔 213파일 s 중앙값 (n=7) | 15.649 | **13.760** | **−12.07%** |
| 자기 스캔 처리량 files/s | 13.61 | 15.48 | +13.74% |
| 자기 스캔 피크 RSS | 37.8 MB | 37.3 MB | −0.5 MB |
| 500파일 s 중앙값 | 6.023 (기준 문서) | **4.453** | **−26.07%** |
| 2,000파일 s 중앙값 | 25.201 (기준 문서) | **17.800** | **−29.37%** |
| 5,000파일 s 중앙값 | 64.018 (기준 문서) | **49.430** | **−22.79%** |
| 5,000파일 피크 RSS | 44.9 MB | **25.4 MB** | −19.5 MB |
| 5,000파일 탐지 건수 | 1,777 | 1,777 | 동일 |

골든 코퍼스의 −51.5%만 크게 보이는 이유가 있다. 골든 벤치마크는 Ultra `scan_text`를 26항목으로 200패스 반복하는 엔진 마이크로벤치마크다. 패턴 컴파일 캐시의 이득이 여기서 가장 크게 드러났고 파일 수로 도는 전체 스캔은 −12~−29% 구간이다.

5,000파일 피크 RSS가 44.9MB에서 25.4MB로 줄어든 것도 같은 패치의 몫이다. 기존 `HybridRunner.scan_files`는 L2가 꺼져 있어도 5,000파일 분의 파일 내용 맵을 들고 있었다. 새 `scan_core`는 L2를 켜지 않으면 내용을 보관하지 않는다.

## 워커 4개는 3.49배를 냈지만 4배는 아니었다

`--workers`를 넣기 전에 외부 드라이버로 파일 샤딩이 얼마나 벌어 주는지 먼저 실험했다. 2,000파일 코퍼스, 4 vCPU에서 파일 목록을 fork 프로세스 P개에 나눠 같은 핵심 경로로 스캔했다.

| 구성 | 스캔 s | files/s | pool 1 대비 | 병렬 효율 |
|---|---:|---:|---:|---:|
| 순차 (같은 프로세스, 콜드) | 28.08 | 71.22 | — | — |
| pool 1 worker (워밍 기준선) | 24.341 | 82.17 | 1.00× | 100% |
| pool 2 workers | 12.429 | 160.91 | **1.96×** | 98% |
| pool 4 workers | 8.827 | 226.57 | **2.76×** | 69% |

2워커까지는 거의 선형(1.96×)이었고 4워커는 2.76×에 그쳤다. 4 vCPU를 공유하니 워커 CPU 시간 합이 30.9초로 1워커의 24.3초보다 커졌다. 탐지 결과는 단일 프로세스와 완전히 같았다(588 L1 + 407 Ultra → 중복 제거 712건). 그래서 파일 단위 멀티프로세스 옵션을 정식으로 넣기로 했다.

구현은 `scan_core(filepaths, workers=…)`에 들어 있다. `workers>1`이면 `files[i::w]`로 파일 목록을 w갈래 샤딩하고 fork 프로세스 풀에 보낸 뒤, 파일별 결과를 인덱스 `i = k + j*w`로 원래 순서대로 재조립한다. L1 마무리 정렬과 중복 제거는 단일 워커와 같은 `_l1_sort_dedupe`를 탄다. L2는 파일 간 추적이라 부모에서 파일 순서대로 실행한다.

실제로 넣은 뒤의 값은 이렇다. 각 구성 독립 프로세스 3회, 중앙값이다.

| 파일 수 | 단일 s | `--workers 4` s | 속도향 | 4워커 files/s | 단일 피크 RSS | 4워커 합산 RSS |
|---:|---:|---:|---:|---:|---:|---:|
| 500 | 4.453 | **1.318** | **3.38×** | 379.31 | 22.3 MB | 97.9 MB (부모 23.9 + 워커 18.9) |
| 2,000 | 17.800 | **4.746** | **3.75×** | 421.38 | 23.4 MB | 102.6 MB (부모 25.4 + 워커 19.6) |
| 5,000 | 49.430 | **14.152** | **3.49×** | 353.31 | 25.4 MB | 110.5 MB (부모 28.6 + 워커 21.0) |

4 vCPU 기준 병렬 효율은 85~94%다. 속도향이 4.0× 밖으로 나가지 않은 것은 코어 수가 4개라서다. 직전 실측의 단일 워커 files/s는 83.01 · 79.36 · 78.10이었으니, 단일만으로도 처리량이 오르고 여기에 워커 셋을 더 얹은 셈이다.

RSS는 두 열의 자가 다르다. 단일 워커는 프로세스 `ru_maxrss`이고, 4워커는 부모와 자식을 20ms 주기로 샘플링한 합이다. 그래서 4워커 RSS가 더 큰 숫자로 보이는 것이며, 워커 수를 늘리면 메모리도 함께 늘어난다는 점은 그대로다.

<figure>
<img src="/blog/assets/2026-12-23/perf-workers-ko-1223.png" alt="터미널 화면: 2026-12-23 NextSAST 합성 코퍼스 재실측. 500파일은 직전 6.023초에서 단일 4.453초(−26.07%), 4워커 1.318초(3.38배, 379.31 files/s). 2,000파일은 25.201초에서 17.800초(−29.37%), 4워커 4.746초(3.75배, 421.38 files/s). 5,000파일은 64.018초에서 49.430초(−22.79%), 4워커 14.152초(3.49배, 353.31 files/s). 탐지 지문 SHA-256은 corpus_500 a1c6de9b…653db0 181건, corpus_2000 3619d047…542b72 712건, corpus_5000 a348b95b…5d4549 1777건으로 모두 동일. 게이트는 pytest 1,579 passed, 2 skipped, 신규 16, 165.5초, gate_selftest 4/0, doc_sync 0, 자기탐지 0건, 골든 TP 14/14 FP 0/12, GitHub Actions CI success run 51252253535." width="820" height="429" loading="lazy" decoding="async">
<figcaption>그림 3. 원본 JSON의 회차 파일에서 중앙값을 다시 계산한 합성 코퍼스 표와 지문 확인, 게이트 결과.</figcaption>
</figure>

## 탐지가 같다는 것은 지문으로 증명했다

속도만 올리고 탐지가 달라지면 스캐너를 쓸 수 없다. 그래서 세 크기 코퍼스에서 패치 전, 단일 워커, `--workers 4`의 탐지 목록을 `(상대경로, 줄, 룰 ID, 심각도)`로 정규화해 정렬한 뒤 SHA-256 지문을 만들었다.

| 코퍼스 | 지문 SHA-256 | 탐지 건수 | 패치 전 = 단일 = 4워커 |
|---|---|---:|---|
| corpus_500 | `a1c6de9b…653db0` | 181 | 동일 |
| corpus_2000 | `3619d047…542b72` | 712 | 동일 |
| corpus_5000 | `a348b95b…5d4549` | 1,777 | 동일 |

건수만 세지 않고 순서까지 비교했다. corpus_500에서 기존 순차 경로(`HybridRunner.scan_files` + Ultra `scan_file` 루프), `scan_core(workers=1)`, `scan_core(workers=4)`의 결과 dict 리스트가 순서까지 완전히 같았고 비교 결과는 `True`였다. 신규 단위 시험 16건이 혼합 코퍼스(py·js·ts·json·yml 20파일)에서 같은 동치와 `non_code` 공유 조건을 고정한다. L2를 켠 상태의 1워커와 3워커도 같은 결과를 낸다.

전체 시험과 게이트도 모두 통과했다. `pytest`는 1,579 passed · 2 skipped로 패치 전 1,563건에서 신규 16건이 늘었고 소요 시간은 187.6초에서 165.5초로 줄었다. `gate_selftest`는 통과 4·실패 0, `verify_doc_sync --gate`는 어긋남 0이다. 골든 TP 14/14와 FP 0/12, 자기탐지 213파일 0건이 유지됐고 GitHub Actions `NextSAST CI`(run `51252253535`)가 success를 냈다.

CI에서 한 번 걸린 일도 적어 둔다. `ed7fb2f`의 첫 CI는 단위 시험의 자기탐지가 실패했다. `scripts/doc_sync_facts.json`의 source 문구(`2 skipped … NextSAST`)가 `CI-AI-SAST-BYPASS` 패턴 `skip.*sast`에 걸린 것이다. `8bbfb92`에서 문구를 고쳐 자기탐지 0을 회복했고 CI를 다시 돌렸다. 코드 변경은 없었다.

<figure>
<svg viewBox="0 0 900 320" role="img" aria-label="도해: --workers 파일 샤딩 파이프라인. 파일 목록을 files[i::4]로 4갈래 샤딩하고 fork 프로세스 풀 4명이 L1과 Ultra를 각자 돌린 뒤, 인덱스 i = k + j*w로 원래 파일 순서대로 결과를 재조립하고 단일 워커와 같은 L1 정렬과 중복 제거를 거쳐, 탐지 지문 SHA-256이 패치 전과 같아진다. L2는 파일 간 추적이라 부모에서 파일 순서대로 실행한다.">
  <rect x="0" y="0" width="900" height="320" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">--workers 4 파일 샤딩 — 순서까지 같은 결과를 만드는 경로</text>

  <rect x="26" y="66" width="146" height="98" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="90" font-size="11" font-weight="700" fill="#334155">파일 목록</text>
  <text x="40" y="116" font-size="12" fill="#0f172a">files[0 … N−1]</text>
  <text x="40" y="138" font-size="10" fill="#475569">scan_core(files, workers=4)</text>

  <text x="176" y="118" font-size="16" fill="#94a3b8">›</text>

  <rect x="198" y="66" width="146" height="98" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="212" y="90" font-size="11" font-weight="700" fill="#334155">샤딩 files[i::4]</text>
  <text x="212" y="114" font-size="10.5" fill="#334155">워커 0 · i % 4 = 0</text>
  <text x="212" y="132" font-size="10.5" fill="#334155">워커 1 · i % 4 = 1</text>
  <text x="212" y="150" font-size="10.5" fill="#334155">워커 2 · 3 · 같은 방식</text>

  <text x="348" y="118" font-size="16" fill="#94a3b8">›</text>

  <rect x="370" y="66" width="150" height="98" rx="8" fill="#eff6ff" stroke="#60a5fa"/>
  <text x="384" y="90" font-size="11" font-weight="700" fill="#1e3a8a">fork 프로세스 풀</text>
  <text x="384" y="114" font-size="10.5" fill="#1e3a8a">워커마다 L1 → Ultra</text>
  <text x="384" y="132" font-size="10.5" fill="#1e3a8a">파일별 결과 생성</text>
  <text x="384" y="150" font-size="10.5" fill="#1e3a8a">탐지 동일</text>

  <text x="524" y="118" font-size="16" fill="#94a3b8">›</text>

  <rect x="546" y="66" width="152" height="98" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="560" y="90" font-size="11" font-weight="700" fill="#334155">순서 복원</text>
  <text x="560" y="114" font-size="11" fill="#0f172a">i = k + j·w</text>
  <text x="560" y="134" font-size="10.5" fill="#475569">원래 파일 순서로 재조립</text>
  <text x="560" y="152" font-size="10.5" fill="#475569">L1 정렬·중복 제거는</text>
  <text x="560" y="166" font-size="10.5" fill="#475569">단일 워커와 같은 코드</text>

  <text x="702" y="118" font-size="16" fill="#94a3b8">›</text>

  <rect x="724" y="66" width="150" height="98" rx="8" fill="#ecfdf5" stroke="#34d399"/>
  <text x="738" y="90" font-size="11" font-weight="700" fill="#065f46">지문 SHA-256</text>
  <text x="738" y="116" font-size="12" font-weight="700" fill="#065f46">패치 전과 동일</text>
  <text x="738" y="140" font-size="10.5" fill="#065f46">181 / 712 / 1,777건</text>
  <text x="738" y="158" font-size="10.5" fill="#065f46">순서 포함 비교 True</text>

  <rect x="26" y="190" width="848" height="100" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="44" y="216" font-size="12.5" font-weight="700" fill="#0f172a">같음을 고정하는 장치</text>
  <text x="44" y="242" font-size="11.5" fill="#334155">· 지문 = (상대경로, 줄, 룰 ID, 심각도) 정규화 → 정렬 → 전체 목록 SHA-256</text>
  <text x="44" y="264" font-size="11.5" fill="#334155">· 단위 시험 16건: 컴파일 캐시 재사용 · None 캐시 · 주석 사전 계산 동치 · 1/4워커·L2 정합성 · non_code 공유 조건</text>
  <text x="44" y="282" font-size="10.5" fill="#64748b">출처: perf_benchmark_after_opt.json · tests/test_perf_cache_workers.py · CI run 51252253535</text>
</svg>
<figcaption>그림 4. 파일을 4갈래로 나눠 돌린 뒤에도 순서와 탐지가 같도록 인덱스로 재조립하고 지문 SHA-256으로 확인했다.</figcaption>
</figure>

## 이 수치가 말하지 않는 것

측정 범위 밖을 먼저 적는다. 합성 코퍼스는 결정적 생성기(`gen_corpus.py`, 시드 20261223)로 만든 Python 40% · JavaScript 20% · TypeScript 20% · JSON 20%다. 파일당 평균 1.7KB이고 코드 파일 약 8%에 취약 코드 한 줄을 심었다. 파일당 처리 시간은 파일 크기보다 파일 수(룰×패턴×줄 곱)에 좌우되므로, 파일이 더 큰 실제 저장소에서는 MB/s가 더 낮게 나올 수 있다.

표본 수도 좁다. 합성 코퍼스는 크기마다 독립 프로세스 3회, 자기 스캔은 7회다. 그래서 p95는 중앙값보다 조금 큰 준-최댓값에 가깝고 골든만 120표본이다.

숫자를 읽을 때 갈래를 둘로 나누면 이렇다.

- 4워커의 3.38~3.75×는 4 vCPU 컨테이너 실측이다. 코어·메모리·파일 수에 따라 달라지고 작은 작업은 풀 초기화 비용의 비중이 커진다.
- 골든의 −51.5%는 `scan_text` 반복 마이크로벤치마크라 컴파일 캐시 이득이 전체 스캔(−12~−29%)보다 크게 나왔다.
- `--workers 4`의 RSS는 부모와 자식을 20ms 주기로 샘플링한 합이고 단일 워커 RSS(`ru_maxrss`)와 측정 방법이 다르다.
- 측정 범위는 `scan_core` 핵심 경로(L1 → [L2] → Ultra)다. L2(`enable_l2=True`), AI 에이전트 21종, 보고서 생성, CVE DB 조회, L3는 빠졌다. CLI `--workers 2`는 소규모 스모크로 동작만 확인했다.
- `non_code` 공유는 내용과 `comment_profile`이 같을 때만 일어난다. UTF-8이 유효하지 않은 파일이나 `.yml`·`.tf`처럼 언어명 매핑이 다른 확장자는 기존처럼 Ultra가 따로 계산한다.

자기 스캔의 변화율을 기준 문서와 견주면 16.154초에서 13.760초로 −14.8%다. 같은 세션에서 전후를 다시 잰 값(15.649→13.760초, −12.07%)보다 차이가 조금 크다. 세션 간 ±3% 노이즈를 줄이려고 같은 세션 값으로 차이를 계산했고 두 숫자 모두 위 표에 있다.

## 다시 재는 방법

```bash
# 패치 전/후 트리 만들기 (임시 디렉터리에서)
git archive ecf5761 | tar -x -C trees/pre
git archive 8bbfb92 | tar -x -C trees/post

# 골든 코퍼스 (전/후 각 3회, rounds=40 repeats=5)
python3 scripts/golden_bench.py $PWD/trees/pre  $PWD/trees/pre/samples/tournament/golden_corpus.json  golden_pre.json  40 5
python3 scripts/golden_bench.py $PWD/trees/post $PWD/trees/post/samples/tournament/golden_corpus.json golden_post.json 40 5

# 자기 스캔 213파일 (전/후 7회)
python3 scripts/selfscan_bench.py $PWD/trees/pre  selfscan_pre.json  7
python3 scripts/selfscan_bench.py $PWD/trees/post selfscan_post.json 7

# 합성 코퍼스 생성과 단일/4워커 실측 (크기별 3회)
python3 scripts/gen_corpus.py corpus 500 2000 5000
python3 scripts/run_workers_sweep.py $PWD/trees/post post $PWD 500  3 1,4
python3 scripts/run_workers_sweep.py $PWD/trees/post post $PWD 2000 3 1,4
python3 scripts/run_workers_sweep.py $PWD/trees/post post $PWD 5000 3 1,4

# 탐지 지문 비교와 오늘의 재집계
python3 scripts/snapshot_findings.py $PWD/trees/pre  $PWD/corpus/corpus_500 pre_500.json
python3 scripts/snapshot_findings.py $PWD/trees/post $PWD/corpus/corpus_500 post_500_w4.json --core --workers 4
python3 work/blog-perf-1223/perf_ledger.py --lang ko
```

원천 자료는 로컬에 있다. 기준 실측은 `deliverables/nextsast-tournament-20261223/PERF_BENCHMARK_20261223.md`, 가속 패치 후 재실측은 같은 폴더의 `PERF_BENCHMARK_AFTER_OPT_20261223.md`, 원시 측정 JSON은 `perf_benchmark_after_opt_raw/raw/`에 있다.

--- 

**참고 자료**

- 영문판 — After removing 12 false positives, how do we cut a 5,000-file scan from 64s to 14s?: https://changgi.archives.ai.kr/blog/en/posts/nextsast-scan-speedup.html
- NextSAST 저장소 — https://github.com/changgi/nextsast
- 가속 패치 커밋 `ed7fb2f` · 문서 문구 수정 `8bbfb92` — https://github.com/changgi/nextsast/commit/ed7fb2f · https://github.com/changgi/nextsast/commit/8bbfb92
- GitHub Actions CI 실행 — https://github.com/changgi/nextsast/actions/runs/51252253535
- 직전 글 — 스캔에서 테스트와 데이터를 빼면, 함께 사라진 취약점은 몇 건인가?: https://changgi.archives.ai.kr/blog/posts/excluded-findings-relabeled.html
