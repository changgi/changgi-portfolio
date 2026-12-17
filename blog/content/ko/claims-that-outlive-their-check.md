---
title: "강의에 적은 「검사 417개」를 오늘 다시 돌리면 몇 개일까"
slug: claims-that-outlive-their-check
lang: ko
date: 2026-12-17
category: agents
summary: "12월 21일 특강 자료와 포털에는 「검사 417개 통과」가 적혀 있다. 오늘 같은 명령을 돌리면 526이 나온다. 약속한 숫자가 아직 맞는지 재는 검사 30개를 돌려 보고, 그 검사가 잡지 못하는 세 구멍을 찾았다."
dek: "회귀 검사는 어제 코드와 오늘 코드를 비교한다. 약속 검사는 페이지에 적은 숫자와 오늘 출력을 비교한다. 둘 사이에 총계·속도·문장 속 수치가 빠져 있다. 오늘 그 구멍을 20줄로 메워 봤고, 첫 실행이 FAIL이었다."
tags: ["Evals", "감사 추적", "회귀 검사", "수치 관리", "공공AI"]
og: /blog/og/claims-drift-ko.png
pair: /blog/en/posts/claims-that-outlive-their-check.html
brief:
  question: "강의 자료에 적어 둔 「검사 417개 통과」는 오늘도 맞는 숫자인가?"
  answer: "오늘 같은 명령을 돌리면 526검사가 통과한다. 페이지의 항목별 합은 347이라 417도 재현되지 않는다. 약속 검사 30개는 이 총계를 재지 않았고, 20줄 대조 스크립트가 첫 실행에서 MISMATCH를 냈다."
  audience:
    - "강의·제안서·README에 성능 수치를 적는 개발자"
    - "에이전트가 만든 문서의 근거를 확인해야 하는 검토자"
    - "공공기관에 도구를 배포하는 실무 담당"
  layers:
    - "1층 — 회귀와 약속"
    - "2층 — 30개가 잰 것"
    - "3층 — 새는 세 구멍"
---

12월 21일 금융정보분석원 특강 자료에는 「검사 417개 통과」가 들어 있다. 오늘 아침 같은 명령을 돌렸더니 526검사가 통과했다.

둘 중 어느 쪽이 틀렸는지 판정하는 코드는 없었다. 페이지에 적힌 숫자와 오늘 출력을 나란히 놓고 보는 검사가 아직 없었기 때문이다.

이 글은 `kofiu-harness`에서 「약속한 숫자가 아직 맞는가」를 재는 검사 30개를 돌려 본 기록이다. 그 30개가 실제로 잰 것과, 잡지 못한 세 가지를 함께 적는다.

## 숫자는 코드보다 페이지에서 오래 산다

코드는 매일 바뀐다. 검사를 하나 추가하면 총계가 늘고, 규칙 하나를 지우면 변형 수가 줄어든다. 그런데 사람이 읽는 숫자는 다른 곳에 있다.

- 강의 슬라이드의 `검사 417개`
- 포털 첫 화면의 `417/417`
- README 와 확장 가이드의 `회귀 417개`
- 검사 스크립트 자신의 주석 첫머리

네 곳 모두 코드가 아니다. 그래서 코드가 바뀌어도 아무 테스트도 실패하지 않는다. 실패해야 할 대상이 코드 밖에 있다.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="도해: 왼쪽은 어제 코드와 오늘 코드를 비교하는 회귀 검사 526개, 오른쪽은 페이지에 적힌 숫자와 오늘 출력을 비교하는 약속 검사 30개다. 두 비교 사이에 있는 총계·속도·문장 속 수치는 어느 쪽도 재지 않아 점선 상자로 남는다.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">두 검사는 서로 다른 두 쌍을 비교한다</text>

  <rect x="26" y="58" width="250" height="64" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="42" y="84" font-size="12" font-weight="700" fill="#1e293b">회귀 검사 · 526개</text>
  <text x="42" y="106" font-size="11" fill="#475569">어제 되던 것이 오늘도 되는가</text>

  <rect x="26" y="140" width="118" height="52" rx="8" fill="#eef6ff" stroke="#93c5fd"/>
  <text x="85" y="162" font-size="11" fill="#1e3a8a" text-anchor="middle">어제의 코드</text>
  <text x="85" y="180" font-size="11" fill="#1e3a8a" text-anchor="middle">출력</text>

  <rect x="158" y="140" width="118" height="52" rx="8" fill="#eef6ff" stroke="#93c5fd"/>
  <text x="217" y="162" font-size="11" fill="#1e3a8a" text-anchor="middle">오늘의 코드</text>
  <text x="217" y="180" font-size="11" fill="#1e3a8a" text-anchor="middle">출력</text>

  <line x1="146" y1="166" x2="156" y2="166" stroke="#1d4ed8" stroke-width="2"/>
  <text x="85" y="212" font-size="10" fill="#475569">같은가? → 같으면 통과</text>

  <rect x="624" y="58" width="250" height="64" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="640" y="84" font-size="12" font-weight="700" fill="#1e293b">약속 검사 · 30개</text>
  <text x="640" y="106" font-size="11" fill="#475569">적어 둔 숫자가 지금도 맞는가</text>

  <rect x="624" y="140" width="118" height="52" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="683" y="162" font-size="11" fill="#9a3412" text-anchor="middle">페이지의 숫자</text>
  <text x="683" y="180" font-size="11" fill="#9a3412" text-anchor="middle">417</text>

  <rect x="756" y="140" width="118" height="52" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="815" y="162" font-size="11" fill="#9a3412" text-anchor="middle">오늘의 출력</text>
  <text x="815" y="180" font-size="11" fill="#9a3412" text-anchor="middle">526</text>

  <line x1="744" y1="166" x2="754" y2="166" stroke="#c2410c" stroke-width="2"/>
  <text x="683" y="212" font-size="10" fill="#475569">같은가? → 30개는 526을 안 잰다</text>

  <rect x="300" y="244" width="300" height="120" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-dasharray="6 4"/>
  <text x="450" y="272" font-size="12" font-weight="700" fill="#7f1d1d" text-anchor="middle">점선 안쪽은 비어 있다</text>
  <text x="450" y="298" font-size="11" fill="#7f1d1d" text-anchor="middle">총계 417 → 526</text>
  <text x="450" y="320" font-size="11" fill="#7f1d1d" text-anchor="middle">속도 2.6초 → 5.1초</text>
  <text x="450" y="342" font-size="11" fill="#7f1d1d" text-anchor="middle">문장 속 수치(52→23 등)</text>

  <line x1="276" y1="150" x2="300" y2="290" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="624" y1="150" x2="600" y2="290" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
</svg>
<figcaption>회귀 검사는 코드와 코드를 비교하고, 약속 검사는 페이지와 출력을 비교한다. 두 비교 사이에 총계·속도·문장 속 수치가 빠져 있다.</figcaption>
</figure>

## 회귀 검사와 약속 검사는 서로 다른 질문에 답한다

같은 저장소에 두 종류의 검사가 있고, 이름이 비슷해서 자주 섞인다. 오늘의 결과를 나란히 두면 차이가 선명하다.

| | 회귀 검사 `run_all_tests.py` | 약속 검사 `verify_brief_integrity.py` |
|---|---|---|
| 질문 | 어제 되던 것이 오늘도 되는가 | 적어 둔 숫자가 지금도 맞는가 |
| 비교 대상 | 어제 출력과 오늘 출력 | 페이지의 문장과 오늘 출력 |
| 오늘 결과 | 526검사 통과 | 30검사 통과 |
| 실패하면 | 방금 고친 코드가 의심된다 | 지난달에 쓴 문장이 의심된다 |
| 검사 항목을 늘리면 | 총계가 는다 | 검사 정의를 다시 써야 한다 |

마지막 줄이 함정이다. 회귀 검사는 항목을 늘리면 총계가 늘어난다. 약속 검사는 항목이 아니라 「문장이 참인가」를 보므로, 항목을 늘려도 총계 약속은 그대로다.

## 검사 30개가 실제로 잰 것

`verify_brief_integrity.py`는 특강에서 말하는 다섯 묶음을 실물로 확인한다. 오늘 오전 실행 결과는 30검사 전부 통과였다.

<figure>
<img src="../assets/2026-12-17/brief-integrity.png" alt="터미널 화면: kofiu-harness의 verify_brief_integrity.py 실행 출력. 규칙 16개 변형, 법령 7종, 조문 63개, 3기관 프리셋 52건에서 23경보, 마스킹 8건에서 5쌍, 통과 30 실패 0이 보인다." width="820" height="1029" loading="lazy" decoding="async">
<figcaption>2026-12-17 오전 실행한 실제 출력. 마지막 줄이 `통과 30 / 실패 0 (총 30검사)`다.</figcaption>
</figure>

검사가 잰 값은 다음과 같다.

- 규칙 13개 번호(R1~R13), 변형 16개, 임계값 32개, CTR 기준 1,000만원
- 모든 규칙에 근거 조문과 대응 절차가 붙어 있는지 — 누락 0건
- 법령 7종, 조문 63개(법 45 + 시행령·규정 18), 원문 인용 13건, 빠른 조회 17키
- 기관 프리셋 3종 — 금융정보분석원 52건→23경보(위험도 100), 관세청 9건→3경보(24), 공정위 10건→3경보(28)
- 경보마다 근거 조문이 연결됐는지 — 23/23, 3/3, 3/3
- 마스킹 8건(성명 3·계좌 5), 가명 5쌍, 원문 잔존 0건, 역복원 1건 동작
- 브라우저 자산이 포털과 같은 MD5인지, Windows·macOS 실행기가 있는지, 콘솔 UTF-8 고정인지

문제는 판정 문턱이다. 출력에 이렇게 찍힌다.

```text
✓ 법령·시행령 조문 60개 이상(문서 표기 63조문)  — 법 45 + 시행령·규정 18 = 63조문
```

검사는 `60개 이상`을 본다. 조문이 63에서 61로 줄어도 통과한다. 약속한 숫자는 63인데, 검사가 지키는 숫자는 60이다. 조문 두 개가 사라지는 동안 아무 검사도 울지 않는다.

## 417은 어디에서 왔나

오늘 오전 9시 30분, 라이브 포털 `kofiu.archives.ai.kr/harness/`는 HTTP 200으로 열렸고 `417/417`을 두 번 보여 줬다. 저장소 쪽 출처는 네 곳이다.

- `417/417` — `portal/index.html` 547행과 572행
- `portal/lecture_deck.html` 2885행 — `검사 417개`, 2907행 — `417개 검사`
- `portal/docs-EXTENDING_FOR_YOUR_AGENCY.html` 474행 — 항목별 내역
- `scripts/verify_brief_integrity.py` 5행·7행 — 검사기 자신의 주석

474행의 내역을 더하면 46 + 41 + 37 + 20 + 121 + 46 + 36 = 347이다. 오늘 출력의 총계는 526이다. 세 숫자가 모두 다르다.

어느 쪽도 거짓말은 아니다. 페이지는 어느 시점의 총계를 적어 둔 것이고, 코드는 그 뒤로 자랐다. 다만 그 사이에 아무도 다시 세지 않았다.

<figure>
<img src="../assets/2026-12-17/run-all-tests.png" alt="터미널 화면: run_all_tests.py 마지막 12줄. 합성 거래 50,000건 처리에 5.14초가 걸려 9,719건/초였고, 전체 통과 총계는 46+41+37+28+121+46+51+47+17+14+78=526 검사다." width="820" height="301" loading="lazy" decoding="async">
<figcaption>같은 날 두 번 돌린 출력의 끝. 총계 526과 5만 건 처리 5.14초가 함께 찍힌다.</figcaption>
</figure>

## 숫자가 새는 세 구멍

첫째 구멍은 총계다. 페이지에 적힌 값과 오늘 출력을 비교하는 코드가 없다.

둘째 구멍은 속도다. 슬라이드는 5만 건 합성 거래를 2.6초라고 적고, 6개 기관 52건을 0.31초라고 적는다. 오늘 이 기기에서 5만 건은 5.14초(9,719건/초)와 5.17초(9,663건/초)였다.

측정 조건이 같은지 확인할 수 없어서 2.6초가 틀렸다고 말할 수는 없다. 확실한 것은 어느 검사도 이 숫자를 재지 않는다는 점이다.

셋째 구멍은 문장 속 수치다. 「52건 → 23경보」는 검사가 잰다. 「0.31초」는 안 잰다. 같은 문장 안에서 한 수치는 지켜지고 다른 수치는 방치된다.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="도해: 표기값을 측정값에서 만드는 순서. 검사를 실행해 총계를 파싱하고, claims.json 한 곳에 적고, 페이지를 빌드할 때 그 값을 주입하며, 커밋 전 검사가 표기값과 측정값을 비교해 다르면 실패한다. 아래쪽에 오늘 20줄 대조 스크립트의 첫 실행 결과 MISMATCH 417 대 526이 적힌다.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">표기값을 측정값에서 만들면 새지 않는다</text>

  <rect x="26" y="66" width="150" height="76" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="101" y="92" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">1. 검사 실행</text>
  <text x="101" y="112" font-size="10" fill="#475569" text-anchor="middle">run_all_tests.py</text>
  <text x="101" y="130" font-size="10" fill="#475569" text-anchor="middle">총계 526</text>

  <rect x="206" y="66" width="150" height="76" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="281" y="92" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">2. 한 곳에 적기</text>
  <text x="281" y="112" font-size="10" fill="#475569" text-anchor="middle">claims.json</text>
  <text x="281" y="130" font-size="10" fill="#475569" text-anchor="middle">tests: 526</text>

  <rect x="386" y="66" width="150" height="76" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="461" y="92" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">3. 페이지 주입</text>
  <text x="461" y="112" font-size="10" fill="#475569" text-anchor="middle">빌드가 숫자를 넣는다</text>
  <text x="461" y="130" font-size="10" fill="#475569" text-anchor="middle">손으로 안 쓴다</text>

  <rect x="566" y="66" width="150" height="76" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="641" y="92" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">4. 커밋 전 대조</text>
  <text x="641" y="112" font-size="10" fill="#475569" text-anchor="middle">표기 == 측정</text>
  <text x="641" y="130" font-size="10" fill="#475569" text-anchor="middle">아니면 exit 1</text>

  <line x1="176" y1="104" x2="204" y2="104" stroke="#475569" stroke-width="2"/>
  <polygon points="197,100 206,104 197,108" fill="#475569"/>
  <line x1="356" y1="104" x2="384" y2="104" stroke="#475569" stroke-width="2"/>
  <polygon points="377,100 386,104 377,108" fill="#475569"/>
  <line x1="536" y1="104" x2="564" y2="104" stroke="#475569" stroke-width="2"/>
  <polygon points="557,100 566,104 557,108" fill="#475569"/>

  <rect x="716" y="66" width="158" height="76" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="795" y="92" font-size="11" font-weight="700" fill="#14532d" text-anchor="middle">5. 페이지</text>
  <text x="795" y="112" font-size="10" fill="#14532d" text-anchor="middle">검사 526개</text>
  <text x="795" y="130" font-size="10" fill="#14532d" text-anchor="middle">강의·포털·README</text>
  <line x1="716" y1="104" x2="708" y2="104" stroke="#475569" stroke-width="2"/>
  <polygon points="716,100 707,104 716,108" fill="#475569"/>

  <rect x="26" y="176" width="848" height="88" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="202" font-size="11" fill="#c9d5e1">$ python3 claims_check.py run-all-tests.txt portal/index.html</text>
  <text x="44" y="224" font-size="11" fill="#c9d5e1">measured  526   (run_all_tests 출력의 총계)</text>
  <text x="44" y="246" font-size="11" fill="#ff7b72">MISMATCH — 페이지를 고치거나, 약속을 코드에서 만든다</text>

  <rect x="26" y="286" width="848" height="52" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="44" y="308" font-size="11" fill="#9a3412">417을 손으로 고치면 다음에 또 낡는다. 숫자를 만드는 곳을 하나로 두고, 페이지는 그것을 읽는다.</text>
  <text x="44" y="328" font-size="11" fill="#9a3412">이 글에서 그 배선은 제안까지다. 저장소에는 아직 커밋하지 않았다.</text>
</svg>
<figcaption>표기값을 측정값에서 주입하고, 커밋 전에 두 값을 대조한다. 오늘 20줄 대조 스크립트의 첫 실행은 MISMATCH였다.</figcaption>
</figure>

## 20줄로 대조하는 코드

글에 실을 수 있는 크기로 대조 스크립트를 만들었다. 페이지에서 「검사」 문맥에 붙은 `N/N`만 골라 오늘 총계와 비교한다.

<!--code:scripts/claims_check.py-->
```python
import re, sys

out = open(sys.argv[1], encoding="utf-8").read()
page = open(sys.argv[2], encoding="utf-8").read()

measured = int(re.search(r"=\s*([\d,]+)\s*검사", out).group(1).replace(",", ""))

claimed = set()
for m in re.finditer(r"(\d[\d,]*)\s*/\s*\1", page):
    ctx = page[max(0, m.start() - 60): m.end() + 30]
    if "검사" in ctx or "테스트" in ctx or "회귀" in ctx:
        claimed.add(int(m.group(1).replace(",", "")))

print(f"measured  {measured}")
print(f"claimed   {sorted(claimed)}")
ok = sorted(claimed) == [measured]
sys.exit(0 if ok else 1)
```

첫 실행에서 `measured 526`, `claimed [417]`, `MISMATCH`, 종료코드 1이 나왔다. 3주 전에 쓴 문장이 오늘 처음으로 실패한 셈이다.

이 스크립트는 페이지를 고치지 않는다. 고칠 곳을 알려 줄 뿐이다. 417을 526으로 바꾸는 일은 배포본 동기화와 강의 자료 수정을 거쳐야 하므로 이 글에서는 손대지 않았다.

## 판정 문턱을 약속에 맞추는 일

`60개 이상` 같은 문턱은 검사를 느슨하게 만든다. 약속이 63이라면 문턱도 63이어야 한다. 62로 줄면 조문 하나가 사라진 것을 잡아야 한다.

느슨한 문턱을 쓰는 이유는 분명하다. 조문을 하나 추가할 때마다 검사를 고치기 싫어서다. 그래서 문턱을 `claims.json` 에서 읽게 한다. 약속이 바뀌면 그 파일 한 줄만 고친다.

- 검사는 `claims.json` 의 값을 읽는다
- 페이지도 같은 값을 읽는다
- 둘 중 하나만 바뀌면 커밋 전 대조가 실패한다

## 오늘 확인한 것과 확인하지 못한 것

확인한 값은 모두 오늘 실행한 출력에서 가져왔다.

- 약속 검사 30/30 통과, 회귀 검사 526/526 통과
- 50,000건 처리 5.14초와 5.17초(두 번 측정), 9,663~9,719건/초
- 라이브 포털의 `417/417` 표기, 저장소 네 곳의 표기 위치
- 페이지 항목별 합 347, 출력 총계 526, 표기 417

확인하지 못한 값도 적는다.

- 417이 어느 시점의 총계였는지 — 그때의 출력을 보관하지 않았다
- 2.6초와 0.31초의 측정 조건 — 기기·데이터·버전 기록이 없다
- 다른 기관 배포본의 표기 — 이 글에서는 저장소 사본만 확인했다

숫자를 지키는 일은 검사를 늘리는 일과 다르다. 검사는 코드를 지키고, 약속은 문장을 지킨다. 문장을 지키려면 문장과 출력을 같은 자리에 놓고 비교해야 한다.

---

- kofiu-harness — https://github.com/changgi/kofiu-harness
- 라이브 포털 — https://kofiu.archives.ai.kr/harness/
- 마스킹 벤치마크(정밀도·재현율) 글 — https://changgi.archives.ai.kr/blog/posts/pii-eval-precision-recall.html
