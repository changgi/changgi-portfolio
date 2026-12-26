---
title: "스캐너를 Rust와 Rattle로 다시 쓰면 정말 25배 빨라지나 — 같은 탐지 1,015건을 세 언어로 대조했다"
slug: nextsast-three-way-core
lang: ko
date: 2026-12-26
category: architecture
summary: "12월 25일 보안 스캐너 NextSAST의 공통 코어(21룰·119패턴)를 Python·Rust·Rattle 세 언어로 구현하고 12월 26일 오전 같은 5,000파일 코퍼스로 다시 쟀다. 세 구현이 낸 1,015건의 지문이 모두 같았고 스캔 시간은 7.973초에서 0.328초로 24.3배 줄었다. Rattle은 dev 빌드로 컴파일·실행됐지만 증명 단계는 2 GiB 메모리 한도에서 막혔다."
dek: "같은 입력에서 같은 결과가 나온다는 것까지가 비교의 전제다. 속도·메모리·바이너리 크기를 나란히 놓고, Rattle의 정형 검증이 어디서 멈추는지 실패 로그와 함께 적었다."
tags: ["NextSAST", "Rust", "Rattle", "정적 분석", "벤치마크"]
og: /blog/og/threeway-core-ko.png
pair: /blog/en/posts/nextsast-three-way-core.html
brief:
  question: "보안 스캐너를 Rust와 Rattle로 다시 쓰면 정말 25배 빨라지나?"
  answer: "같은 5,000파일에서 세 구현이 같은 1,015건을 냈고 스캔 시간이 7.973초에서 0.328초로 24.3배 줄었다. Rattle은 컴파일·실행까지 갔지만 계약 증명은 2 GiB 메모리 한도에서 막혔다."
  audience:
    - "보안 스캐너 성능을 재는 개발자"
    - "언어 포팅과 동일성 검증을 설계하는 엔지니어"
    - "Rattle 같은 정형 검증 도구의 실효를 읽으려는 리더"
  layers:
    - "1층 — 같은 결과라는 전제"
    - "2층 — 속도와 메모리"
    - "3층 — Rattle의 정직한 실패"
---

12월 25일 보안 스캐너 NextSAST(v7.3.0)의 공통 코어를 세 언어로 세 번 구현했다. Python 기준선(21룰·119패턴), 같은 규칙을 옮긴 Rust, 계약으로 다시 쓴 Rattle이다. 하루 지난 12월 26일 오전, 같은 5,000파일 코퍼스로 세 구현을 다시 돌려 속도·메모리·탐지 결과를 맞대었다.

먼저 확인한 숫자는 속도가 아니라 탐지 결과였다. 세 구현이 낸 1,015건의 지문(SHA-256)이 하나도 다르지 않을 때만 그 뒤의 시간과 메모리를 비교할 수 있다. 결과가 같다는 조건을 세우고 나서 스캔 시간 24.3배와 피크 RSS 2.2배를 쟀고, Rattle의 정형 검증이 어디서 멈추는지도 실패 로그에 남겼다.

## 비교의 전제는 같은 결과를 낸다는 조건이었다

공통 조건부터 고정했다. 코퍼스는 12월 23일 가속 측정과 같은 생성기(`common/gen_corpus.py`, 시드 20261223)로 만든 합성 코드다. 5,000파일 8.579 MB, 구성은 Python 40%·JavaScript 20%·TypeScript 20%·JSON 20%이고 평균 크기는 1.7 KB다. 약 8%의 파일에 취약 코드가 한 줄씩 심겨 있다.

룰셋은 Python 기준선(커밋 `8bbfb92`)의 `ALL_ULTRA_RULES`에서 21룰·119패턴을 원문 그대로 떼어 냈다. 코퍼스에서 실제로 발화하는 6룰에 대표 취약 유형 15룰을 더한 것이다. 21룰 각각의 양성·음성 한 쌍인 42개 픽스처로 룰이 헛발질하지 않는지도 함께 봤다.

의미론도 Python의 `scan_text`를 그대로 따라갔다. `re.IGNORECASE|re.MULTILINE` 전역 `finditer`, 주석·docstring 줄 제외, `nextsast:ignore`·`ignore-file` 마커, 문맥 필터 3종, 룰당 파일 최초 1건, 같은 줄 중복 제거(`overlap_dedupe`)까지다. 지문은 세 구현이 같은 공식으로 만든다.

<!--code:common/fingerprint.py-- (Python hashlib · Rust · Rattle 동일)-->
```
FID = "FID-" + SHA-256("{relpath}:{line}:{rule_id}")[:12].upper()
# backend/pkg00/service_0000.py : 86 : ULTRA-LOG-002  ->  FID-AB9A2EDE18CE
```

## 같은 입력에서 세 구현이 같은 1,015건을 냈다

12월 26일 재실행에서 세 구현은 5,000파일에서 각각 1,015건을 냈다. 지문 집합까지 같았고 한쪽에만 있는 건은 0건이었다. 500파일 103건, 2,000파일 407건, 픽스처 42파일 23건도 Python과 Rust가 모두 같다.

Rattle은 발화 룰 6개 패밀리만 리터럴 매처로 구현했기 때문에 픽스처에서는 23건 중 8건만 냈다. 나머지 15건은 구현하지 않은 14개 룰이다. 이 코퍼스에서는 Ultra 141룰 중 실제로 발화하는 룰이 6개뿐이라, 500·2,000·5,000파일에서는 Rattle도 103·407·1,015건으로 전부 맞았다.

| 코퍼스 | Python | Rust | Rattle | 공통 | 판정 |
|---|---:|---:|---:|---:|---|
| 픽스처 42파일 | 23 | 23 | 8(6패밀리) | 8 | 6패밀리 일치 · 14룰 미구현 |
| 500파일 | 103 | 103 | 103 | 103 | IDENTICAL |
| 2,000파일 | 407 | 407 | 407 | 407 | IDENTICAL |
| 5,000파일 | 1,015 | 1,015 | 1,015 | 1,015 | IDENTICAL |

5,000파일의 1,015건은 룰 6종에 나뉜다. `CRYPTO-BS-005`가 245건이고 `ULTRA-LOG-002`·`ULTRA-DESER-001`·`CRYPTO-BS-004`·`ULTRA-ATTCK-003`·`ULTRA-CMD-001`이 각각 154건이다. 심각도는 HIGH 553건, CRITICAL 462건이다.

비교 키는 (filepath, line, rule_id, severity, fingerprint) 다섯 필드다. Rust 출력에는 `rule_name`이 하나 더 붙지만 비교 집합에는 넣지 않았다. 같은 룰을 같은 줄에서 잡았다는 사실은 다섯 필드로 확인된다.

<figure>
<img src="/blog/assets/2026-12-26/threeway-parity-ko-1226.png" alt="표 캡처: NextSAST 세 언어 동일성 대조. 코퍼스 500파일은 Python·Rust·Rattle 모두 103건, 2,000파일은 407건, 5,000파일은 1,015건으로 공통 1,015건에 판정 IDENTICAL. 픽스처 42파일은 Python 23·Rust 23·Rattle 8(6개 룰 패밀리). 5,000파일 1,015건 분포는 ULTRA-LOG-002 154, ULTRA-DESER-001 154, CRYPTO-BS-004 154, ULTRA-ATTCK-003 154, ULTRA-CMD-001 154, CRYPTO-BS-005 245, HIGH 553, CRITICAL 462." width="820" height="352" loading="lazy" decoding="async">
<figcaption>그림 1. 12월 26일 재실행에서 세 구현이 낸 결과. Rattle이 픽스처에서 8건인 것은 미구현 룰이 있어서이고, 코퍼스 세 크기에서는 1,015건까지 전부 맞는다.</figcaption>
</figure>

## 8.185초가 0.403초가 되기까지

12월 26일 08:45 KST에 세 구현을 같은 조건에서 다시 돌렸다. 프로세스를 `fork/exec`하고 `wait4`로 바깥에서 잰 벽시계(wall)와 피크 RSS, 엔진 내부 타이머(scan)를 함께 기록했다. 페이지 캐시는 미리 데운 상태이고 표는 중앙값이다.

| 구현 (5,000파일 · 1워커) | 벽시계 | 스캔 | 피크 RSS | 탐지 |
|---|---:|---:|---:|---:|
| Python 3.12 · 21룰 | 8.185 s | 7.973 s | 22.4 MB | 1,015 |
| Rust · regex 크레이트 | 0.403 s | 0.328 s | 10.3 MB | 1,015 |
| Rattle · dev · unproved | 0.138 s | — | 10.3 MB | 1,015 |
| Python · 4워커 | 2.674 s | 2.405 s | 25.9 MB | 1,015 |
| Rust · 4워커 | 0.914 s | 0.834 s | 15.3 MB | 1,015 |

같은 5,000파일에서 Python의 스캔은 7.973초, Rust는 0.328초였다. 24.3배다. 벽시계로는 8.185초에서 0.403초로 20.3배 줄었다. 피크 RSS는 22.4 MB에서 10.3 MB로 2.2배 낮아졌다.

하루 전 12월 25일 첫 측정은 스캔 8.412초에서 0.337초(24.96배), 벽시계 8.657초에서 0.411초, 피크 RSS 22.1 MB에서 10.7 MB였다. 오늘 숫자가 조금 다르지만 배율은 같은 자리에 있다. 공유 컨테이너라 실행마다 편차가 있고 첫 실행은 디스크 I/O로 더 느리다. 오늘 Python 세 번의 벽시계는 12.424·8.185·7.687초였다. 첫 값이 페이지 캐시가 식은 직후의 값이다. 그래서 표에는 중앙값만 적었다.

Rattle은 0.138초, 피크 RSS 10.3 MB였다. Python보다 59배 빠른 벽시계지만 룰 6패밀리만 리터럴로 매칭하는 dev 빌드이므로 같은 조건의 비교가 아니다. Rust와 Rattle의 3배 차이도 룰 수와 빌드 종류가 달라서 생긴 차이고 속도 결론에 쓰지 않는다.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="도해: 2026-12-26 재측정 스캔 시간과 피크 RSS 막대 비교. 5,000파일 1워커에서 Python 21룰은 스캔 7.973초·RSS 22.4MB, Rust는 0.328초·10.3MB, Rattle dev는 0.138초·10.3MB. Python 대비 Rust 스캔 24.3배, 벽시계 20.3배, RSS 2.2배. 4워커에서 Python 2.674초, Rust 0.914초로 Rust가 1워커보다 느리다.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">같은 5,000파일, 오늘 다시 잰 세 구현 — 스캔 시간과 피크 RSS</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-26 08:45 KST · 4 vCPU · warm page cache · 중앙값 (Python 3회 · Rust·Rattle 5회)</text>
  <text x="24" y="188" font-size="12" font-weight="700" fill="#0f766e">스캔 시간 (초) — 1워커</text>
  <text x="150" y="122" font-size="12" fill="#0f172a">Python 21룰</text>
  <rect x="150" y="108" width="379" height="22" rx="4" fill="#94a3b8"/>
  <text x="537" y="124" font-size="12" font-weight="700" fill="#0f172a">7.973 s</text>
  <text x="150" y="154" font-size="12" fill="#0f172a">Rust</text>
  <rect x="150" y="140" width="16" height="22" rx="3" fill="#0f766e"/>
  <text x="174" y="156" font-size="12" font-weight="700" fill="#0f766e">0.328 s · 24.3×</text>
  <text x="150" y="186" font-size="12" fill="#0f172a">Rattle dev</text>
  <rect x="150" y="172" width="7" height="22" rx="2" fill="#b45309"/>
  <text x="165" y="188" font-size="12" font-weight="700" fill="#b45309">0.138 s</text>
  <text x="560" y="110" font-size="11.5" font-weight="700" fill="#0f766e">피크 RSS (MB)</text>
  <text x="560" y="132" font-size="11.5" fill="#0f172a">Python</text>
  <rect x="650" y="120" width="168" height="18" rx="3" fill="#94a3b8"/>
  <text x="824" y="134" font-size="11.5" font-weight="700" fill="#0f172a">22.4</text>
  <text x="560" y="160" font-size="11.5" fill="#0f172a">Rust</text>
  <rect x="650" y="148" width="77" height="18" rx="3" fill="#0f766e"/>
  <text x="733" y="162" font-size="11.5" font-weight="700" fill="#0f766e">10.3</text>
  <text x="560" y="188" font-size="11.5" fill="#0f172a">Rattle</text>
  <rect x="650" y="176" width="77" height="18" rx="3" fill="#b45309"/>
  <text x="733" y="190" font-size="11.5" font-weight="700" fill="#b45309">10.3</text>
  <rect x="24" y="212" width="852" height="1" fill="#cbd5e1"/>
  <text x="24" y="240" font-size="12" font-weight="700" fill="#0f172a">오늘 수치와 어제 수치</text>
  <text x="24" y="262" font-size="11.5" fill="#334155">12-26 · 스캔 7.973 → 0.328 s (24.3×) · 벽시계 8.185 → 0.403 s (20.3×) · RSS 22.4 → 10.3 MB (2.2×)</text>
  <text x="24" y="282" font-size="11.5" fill="#334155">12-25 · 스캔 8.412 → 0.337 s (24.96×) · 벽시계 8.657 → 0.411 s · RSS 22.1 → 10.7 MB · Rattle 0.208 s · 7.9 MB</text>
  <text x="24" y="306" font-size="12" font-weight="700" fill="#0f172a">4워커는 Python을 빠르게, Rust를 느리게 했다</text>
  <text x="24" y="328" font-size="11.5" fill="#334155">12-26 · Python 1워커 8.185 s → 4워커 2.674 s (3.06×) · Rust 1워커 0.403 s → 4워커 0.914 s (2.27× 느림)</text>
  <text x="24" y="350" font-size="11.5" fill="#b45309">8.58 MB 코퍼스에서는 스레드 생성과 동시 읽기 비용이 계산 시간보다 크다 · 수십 MB 코퍼스는 미측정</text>
  <text x="24" y="376" font-size="11" fill="#64748b">Rattle 수치는 dev·unproved 빌드, 룰 6패밀리 리터럴 매처 기준 — 속도 결론에 쓰지 않는다</text>
</svg>
<figcaption>그림 2. 12월 26일 재측정. Python 대비 Rust의 스캔 24.3배, 벽시계 20.3배, 피크 RSS 2.2배다.</figcaption>
</figure>

<figure>
<img src="/blog/assets/2026-12-26/threeway-bench-ko-1226.png" alt="표 캡처: nextsast 3종 재측정 2026-12-26 08:45 KST. 5,000파일 8.579 MB, AMD EPYC 9R45 4 vCPU, RAM 3.9 GiB, warm page cache. Python 21룰 1워커 벽시계 8.185초·스캔 7.973초·피크 RSS 22.4 MB, Rust 1워커 0.403초·0.328초·10.3 MB, Rattle dev 1워커 0.138초·10.3 MB, Python 4워커 2.674초·2.405초·25.9 MB, Rust 4워커 0.914초·0.834초·15.3 MB. 전부 탐지 1,015건, 지문 SHA-256 집합 일치." width="820" height="362" loading="lazy" decoding="async">
<figcaption>그림 3. 오늘 다시 잰 원시 표. 다섯 줄이 모두 같은 1,015건을 냈다.</figcaption>
</figure>

## 4워커는 Python을 3.1배 빠르게 했고 Rust를 느리게 했다

같은 코퍼스에서 워커 수를 1에서 4로 올렸다. Python은 벽시계가 8.185초에서 2.674초로 줄어 3.06배 빨라졌다. 스캔 시간은 7.973초에서 2.405초였고 피크 RSS는 25.9 MB, CPU 시간은 중앙값 8.377초였다.

Rust는 반대로 갔다. 1워커 0.403초에서 4워커 0.914초로 2.27배 느려졌다. 스캔 시간도 0.834초, CPU 시간은 2.624초였다. 12월 25일 첫 측정에서도 Rust 4워커는 0.411초에서 0.528초로 느려졌고 CPU 시간은 0.410초에서 1.489초로 늘었다.

원인은 코퍼스 크기에 있다. 8.58 MB는 스레드를 만들고 동시에 파일을 읽는 비용이 계산 시간보다 큰 입력이다. 더 큰 코퍼스(수십 MB 이상)에서 순위가 뒤집힐 여지는 있지만 그 크기는 재지 않았다.

## Rattle은 컴파일되고 실행됐지만 증명되지 않았다

Rattle은 Anthropic이 12월 17일 연구 프리뷰로 공개한 의존 타입 언어다. 공식 릴리스·태그·액션 아티팩트는 없었다. 그래서 같은 커밋 `3237c14`를 `./bootstrap.sh`로 빌드한 커뮤니티 프리빌드(sha256 `f33002fb…`, 독립 빌더 3곳 해시 일치)를 썼다. 컨테이너에 gcc가 없어 Bazel 경로는 52.7초 만에 `Cannot find gcc or CC`로 멈췄고, 대신 `rattle/bazel/*.bzl`이 실행하는 `interface`·`bodies`·`object`·`link` 스텝을 CLI로 그대로 재현했다. 컴파일러에 박힌 logic 해시 37개는 소스에서 다시 계산해 37/37이 맞았다.

`nextsast_rattle` 크레이트는 380줄의 Rust 다이얼렉트다. 정규식 크레이트가 없어 6개 룰 패밀리를 리터럴 매처로 구현했고 SHA-256도 직접 넣었다. 컴파일 네 스텝 합계는 약 0.04초, 바이너리는 217,176 B다. `object -O3`는 9 GiB 주소공간을 요구해 불가라서 dev 생성기로 빌드했다. dev 빌드는 unproved 링크이고 안전성 보장이 없다.

정형 검증은 통과하지 못했다. `rattle contracts`는 준비한 std 계약·checked_logic 3,118모듈·logic 41개까지 다 읽고 AnTT 세션을 여는 자리에서 죽었다. term 아레나 기본값이 536,870,912 노드(27.0 GiB 주소공간)인데, 컨테이너는 프로세스당 RLIMIT_DATA 2 GiB·RLIMIT_FSIZE 512 MiB·RAM 3.9 GiB·스왑 0이다. `cannot commit 35 MiB for an interner index: Out of memory (os error 12)`, 16초·RSS 265 MB로 끝났다. RLIMIT_AS를 4 GiB로 줄여 아레나를 27,366,493 노드로 낮춰도 같은 OOM이었다.

`verdict`도 막혔다. 표준 라이브러리 정리 파일 `core.theorem` 881,076,865 B와 `std.theorem` 863,632,267 B를 읽어야 하는데 512 MiB 파일 한도보다 크다. 업스트림 문서가 밝힌 컴파일러 요구는 16 GiB RAM, 부트스트랩은 32 GiB·12코어·4~6시간이다. 정형 검증 통과는 아직 아니다.

<figure>
<img src="/blog/assets/2026-12-26/threeway-rattle-ko-1226.png" alt="터미널 캡처: nextsast-rattle feasibility/06_proof_attempt.log. rattle contracts 실행은 cannot open a session's term arena(536,870,912 term nodes, 27.0 GiB of address space), cannot commit 35 MiB for an interner index: Out of memory (os error 12), exit=1, 16 s, RSS 265 MB로 실패. RLIMIT_DATA 2 GiB, RLIMIT_FSIZE 512 MiB, RAM 3.9 GiB. verdict는 core.theorem 881,076,865 B와 std.theorem 863,632,267 B가 512 MiB 한도를 넘는다. 통과한 것은 실제 rattle 컴파일러(커밋 3237c14, 프리빌드 sha256 f33002fb, dev·unproved)로 interface·bodies·object·link 각 0.01초, 바이너리 217,176 B, 5,000파일 0.138초·RSS 10.3 MB·발견 1,015/1,015 일치." width="820" height="467" loading="lazy" decoding="async">
<figcaption>그림 4. Rattle 증명 단계의 실패 로그(12-25)와 오늘 다시 잰 실행 수치. 컴파일과 실행은 통과했고 계약 증명은 컨테이너 한도에서 막혔다.</figcaption>
</figure>

## 범위가 다른 숫자를 나란히 놓지 않았다

Python 기준선에는 공통 코어 말고 범위가 다른 실행도 있다. 12월 25일 측정에서 Python 전체 코어(L1 171룰 + Ultra 141룰)는 5,000파일을 50.667초에 1,777건으로 훑었다. L1 20.14초, Ultra 30.35초였다. Ultra 141룰만 돌린 30.35초의 결과가 1,015건으로 공통 21룰 결과와 같았고, 그래서 이 코퍼스에서 발화하는 Ultra 룰이 6개뿐이라는 사실을 따로 확인했다.

전체 CLI(`main.py scan --report json`)는 1워커 132.99초, 4워커 114.66초였다. 워커를 늘려도 줄지 않는 시간이 스캔 뒤 리포트·컴플라이언스·DB·에이전트 단계에 깔려 있다. 피크 RSS도 93.7 MB(1워커)·91.2 MB(4워커)로 공통 코어와 무게가 다르다.

그래서 공정한 비교는 같은 범위의 줄끼리만 한다. 8.185초 대 0.403초의 20.3배, 스캔 7.973초 대 0.328초의 24.3배는 21룰 공통 코어 안의 숫자다. 전체 코어 50.667초나 전체 CLI 132.99초를 Rust 0.403초와 붙여 123배·324배로 읽는 비교는 작업 범위가 달라 이 글의 결론으로 쓰지 않았다.

<figure>
<svg viewBox="0 0 900 340" role="img" aria-label="도해: 세 가지 비교 범위. 왼쪽 공통 코어 21룰은 Python 8.185초·Rust 0.403초·Rattle 0.138초로 공정 비교가 성립한다. 가운데 Python 전체 코어(L1 171룰+Ultra 141룰)는 50.667초·44.7MB·1,777건, 오른쪽 전체 CLI scan --report json은 132.99초·93.7MB로 범위가 달라 결론에 쓰지 않는다.">
  <rect x="0" y="0" width="900" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">비교 범위 세 가지 — 결론에 쓸 수 있는 줄은 왼쪽뿐이다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">5,000파일 · 12월 25일 전체 경로 측정, 12월 26일 공통 코어 재측정</text>
  <rect x="24" y="70" width="272" height="196" rx="10" fill="#ffffff" stroke="#0f766e"/>
  <text x="38" y="96" font-size="13" font-weight="700" fill="#0f766e">공통 코어 · 21룰</text>
  <text x="38" y="118" font-size="11.5" fill="#0f172a">Python 8.185 s · 22.4 MB</text>
  <text x="38" y="138" font-size="11.5" fill="#0f766e">Rust 0.403 s · 10.3 MB</text>
  <text x="38" y="158" font-size="11.5" fill="#b45309">Rattle 0.138 s · 10.3 MB</text>
  <text x="38" y="186" font-size="11" fill="#334155">탐지 1,015건 · 지문 동일</text>
  <text x="38" y="206" font-size="11" fill="#334155">스캔 24.3× · 벽시계 20.3×</text>
  <text x="38" y="232" font-size="11.5" font-weight="700" fill="#0f766e">공정 비교 · 이 글의 결론</text>
  <text x="38" y="252" font-size="10.5" fill="#64748b">Rattle은 dev·unproved 6패밀리</text>
  <rect x="314" y="70" width="272" height="196" rx="10" fill="#ffffff" stroke="#64748b" stroke-dasharray="5 3"/>
  <text x="328" y="96" font-size="13" font-weight="700" fill="#334155">Python 전체 코어</text>
  <text x="328" y="116" font-size="11" fill="#475569">L1 171룰 + Ultra 141룰</text>
  <text x="328" y="140" font-size="11.5" fill="#0f172a">50.667 s (L1 20.14 + Ultra 30.35)</text>
  <text x="328" y="160" font-size="11.5" fill="#0f172a">피크 RSS 44.7 MB · 1,777건</text>
  <text x="328" y="186" font-size="11" fill="#334155">Ultra만 30.35 s → 1,015건</text>
  <text x="328" y="206" font-size="11" fill="#334155">발화 Ultra 룰 6개 확인</text>
  <text x="328" y="232" font-size="11.5" font-weight="700" fill="#b45309">범위가 다름 · 결론 아님</text>
  <text x="328" y="252" font-size="10.5" fill="#64748b">L1·리포트 포함</text>
  <rect x="604" y="70" width="272" height="196" rx="10" fill="#ffffff" stroke="#64748b" stroke-dasharray="5 3"/>
  <text x="618" y="96" font-size="13" font-weight="700" fill="#334155">Python 전체 CLI</text>
  <text x="618" y="116" font-size="11" fill="#475569">main.py scan --report json</text>
  <text x="618" y="140" font-size="11.5" fill="#0f172a">132.99 s (1워커) · 114.66 s (4워커)</text>
  <text x="618" y="160" font-size="11.5" fill="#0f172a">피크 RSS 93.7 / 91.2 MB</text>
  <text x="618" y="186" font-size="11" fill="#334155">워커를 늘려도 안 줄어드는</text>
  <text x="618" y="206" font-size="11" fill="#334155">리포트·DB·에이전트 단계</text>
  <text x="618" y="232" font-size="11.5" font-weight="700" fill="#b45309">범위가 다름 · 결론 아님</text>
  <text x="618" y="252" font-size="10.5" fill="#64748b">컴플라이언스·DB 포함</text>
  <text x="24" y="298" font-size="11.5" fill="#0f172a">전체 경로 50.667초·132.99초를 Rust 0.403초와 붙여 123배·324배로 읽지 않는다 — 같은 21룰 코어끼리만 비교한다.</text>
  <text x="24" y="320" font-size="11" fill="#64748b">출처: deliverables/nextsast-3way-benchmark/COMPARISON_REPORT.md · raw/bench_results.json · 2026-12-26 재측정 verify_1226.json</text>
</svg>
<figcaption>그림 5. 세 범위의 숫자는 서로 다른 질문에 답한다. 25배는 왼쪽 공통 코어 안의 결론이다.</figcaption>
</figure>

## 속도 숫자 옆에 조건 다섯 개를 붙였다

오늘 재측정 환경은 4 vCPU(AMD EPYC 9R45, AVX2), RAM 3.9 GiB, Python 3.12.16, rustc/cargo 1.101.0이다. 표의 모든 값은 페이지 캐시를 데운 뒤의 중앙값이고, 측정 명령과 원시 JSON을 산출물 폴더에 함께 남겼다.

이 숫자를 읽을 때 함께 볼 조건은 다섯이다. 하나, 21룰은 Ultra 141룰의 15%다. 둘, 50.667초·132.99초 같은 전체 경로 수치는 범위가 다르다. 셋, Rattle 수치는 unproved dev 빌드이고 룰 6패밀리만 구현했다. 넷, 공유 컨테이너라 실행마다 편차가 있다. 다섯, 측정일이 12월 25일과 26일로 나뉜다.

다음에 같은 질문을 다시 받으면 수십 MB 코퍼스에서 병렬화의 순위가 바뀌는지와, 16 GiB 이상인 기계에서 `rattle contracts`·`theorem`·`typing`·`verdict`를 끝까지 돌려 계약 증명이 실제로 통과하는지를 재면 된다. 25배는 아직 공통 코어 하나의 숫자이고, 증명은 아직 문 앞에 서 있다.

---

**참고 자료**

- 영문판 — Is a Rust and Rattle Rewrite Really 25× Faster?: https://changgi.archives.ai.kr/blog/en/posts/nextsast-three-way-core.html
- anthropics/rattle — https://github.com/anthropics/rattle
- 지난 글 — AI가 쓴 코드를 수학으로 증명하면 끝일까? — Rattle이 계약을 바이트까지 내려보낸 이유: https://changgi.archives.ai.kr/blog/posts/rattle-formal-verification.html
- 지난 글 — 오탐 12건을 지운 스캐너, 5,000파일을 14초에 돌리려면 무엇부터 고쳐야 했나?: https://changgi.archives.ai.kr/blog/posts/nextsast-scan-speedup.html
- 지난 글 — 스캔에서 테스트와 데이터를 빼면, 함께 사라진 취약점은 몇 건인가?: https://changgi.archives.ai.kr/blog/posts/excluded-findings-relabeled.html
