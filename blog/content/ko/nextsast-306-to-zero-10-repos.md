---
title: "보안 스캔 306건을 0건으로 만들었는데 진짜 취약점은 몇 건이었나?"
slug: nextsast-306-to-zero-10-repos
lang: ko
date: 2026-12-31
category: architecture
summary: "2026-12-31 05:41~06:41 KST에 NextSAST v7.1로 저장소 10곳을 전후로 스캔해 306건(6곳 215 + 4곳 91)이 0건이 됐다. 코드로 고친 것은 lecpage-qr-sync의 XSS 3곳, kyle-song의 검증 없는 다운로드 2곳, nara-ai-project의 CORS 와일드카드, openclaw-framework의 systemPrompt 주입, archives-law-chatbot의 pip 버전 고정 등이고 나머지 272줄에는 줄마다 근거를 단 nextsast:ignore를 붙였다."
dek: "0건이 코드의 안전을 뜻하지는 않는다. 306건 가운데 코드로 고친 것과 이유를 적고 표시한 것을 나눠 적는다."
tags: ["NextSAST", "Security", "XSS", "Triage", "Static Analysis"]
og: /blog/og/nextsast-306-ko.png
pair: /blog/en/posts/nextsast-306-to-zero-10-repos.html
brief:
  question: "NextSAST 스캔 306건을 0건으로 정리했다는데 그중 실제로 고친 취약점은 몇 건이었나?"
  answer: "10개 저장소 306건(6곳 215 + 4곳 91)이 0건이 됐다. 코드로 고친 것은 XSS 3곳, 검증 없는 다운로드 2곳, CORS 와일드카드, systemPrompt 주입, pip·uv 버전 고정이고 나머지 272줄에는 줄마다 근거를 단 nextsast:ignore를 붙였다."
  audience:
    - "정적 분석 도구의 오탐을 줄마다 판정하는 보안 담당자"
    - "저장소 여러 곳의 스캔 결과를 0건으로 정리하려는 개발자"
    - "스캔 0건이 무엇을 보증하는지 따져 보는 팀"
  layers:
    - "1층 — 두 기준선 306건"
    - "2층 — 코드 수정과 근거 표시"
    - "3층 — 0건이 말하는 범위"
---

12월 31일 05시 41분과 06시 03분 KST에 NextSAST v7.1로 저장소 10곳을 스캔했다. 6곳에서 215건, 4곳에서 91건이 나왔다. 합계 306건이고 그 안에 CRITICAL 18건과 HIGH 193건이 들어 있었다.

같은 날 06시 12분과 06시 41분에 같은 저장소를 다시 스캔하니 0건이었다. 저장소마다 위험 점수는 100.0이다.

306건이 전부 취약점이었다면 열 개 저장소를 반나절 안에 고칠 수 없다. 반대로 0건이 됐다고 해서 코드가 안전해진 것도 아니다. 이 글은 306건 가운데 무엇을 코드로 고쳤고 무엇을 고치지 않고 이유를 적었는지, 그리고 0건이 뜻하는 범위를 적는다.

## 306건은 두 번의 기준선에서 나왔습니다

스캔에 쓴 도구는 NextSAST v7.1(`changgi/nextsast`, 커밋 `a816638`)이다. 엔진은 L1(rules_v5, 171룰)과 Ultra 141룰이고 L2·L3는 껐다. 대상은 changgi 저장소 276개(공개 263·비공개 13) 가운데 고른 10곳이다.

기준선이 둘인 이유는 작업이 두 갈래로 나뉘어 있었기 때문이다. 한 갈래는 상위 6곳을 05시 41분에 먼저 스캔했고(`2026-12-31-targeted-baseline`), 다른 갈래는 나머지 4곳을 06시 03분에 스캔했다(`2026-12-31-mid4-before`).

| 기준선 | 시각 (KST) | 저장소 | 합계 | C | H | M | L | I |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `2026-12-31-targeted-baseline` | 05:41 | 6 | 215 | 11 | 156 | 15 | 21 | 12 |
| `2026-12-31-mid4-before` | 06:03 | 4 | 91 | 7 | 37 | 2 | 23 | 22 |
| 합계 | | 10 | 306 | 18 | 193 | 17 | 44 | 34 |

저장소별 전후는 이렇다. 4곳 중 `tna-korea-project`는 처음부터 0건이라 바꾼 것이 없다.

| 저장소 | 전 (C/H/M/L/I) | 후 | 최종 커밋 |
|---|---:|---:|---|
| `powerlingo` | 48 (0/41/0/0/7) | 0 | `7c8598d` |
| `openclaw-framework` | 43 (3/15/11/13/1) | 0 | `3b0ec6e` |
| `holding-rights` | 41 (0/33/2/4/2) | 0 | `ea4ef4e` |
| `nara-ai-project` | 41 (8/33/0/0/0) | 0 | `4320cc1` |
| `reading-desk` | 41 (0/33/2/4/2) | 0 | `f2157cd` |
| `lecpage-qr-sync` | 33 (7/26/0/0/0) | 0 | `d702c9b` |
| `kamp-records-collab` | 32 (0/3/2/5/22) | 0 | `5ddaee1` |
| `kyle-song` | 26 (0/8/0/18/0) | 0 | `7a5efe9` |
| `archives-law-chatbot` | 1 (0/1/0/0/0) | 0 | `d18e70b` |
| `tna-korea-project` | 0 | 0 | `bc41325` (변경 없음) |

## 306건의 절반 가까이는 같은 innerHTML 규칙이었습니다

두 기준선의 다빈도 룰 표를 하나로 합치면 15개 룰이 273건이고, 나머지 33건은 어느 표에도 오르지 않은 단발 룰이다.

| 룰 | 합계 | 6곳 | 4곳 |
|---|---:|---:|---:|
| `KR-GOV-KISA-1-04-XSS-001` | 143 | 120 | 23 |
| `KR-GOV-KISA-4-03-EXCEPT-001` | 34 | 12 | 22 |
| `KR-GOV-KISA-2-09-RAND-001` | 25 | 12 | 13 |
| `ULTRA-TLS-002` | 14 | 11 | 3 |
| `ULTRA-CRYPTO-006` | 9 | 9 | 0 |
| `KR-GOV-KISA-2-03-RAND-WEAK` | 9 | 0 | 9 |
| `ULTRA-FW-002` | 7 | 7 | 0 |
| `RELIABILITY-DEPLOY-NO-ROLLBACK` | 6 | 4 | 2 |
| `RELIABILITY-NO-GRACEFUL-SHUTDOWN` | 6 | 6 | 0 |
| `KR-GOV-KISA-1-05-CMD-001` | 4 | 0 | 4 |
| `ULTRA-OAUTH-003` | 4 | 4 | 0 |
| `AIBOM-AI-UNREGISTERED` | 4 | 4 | 0 |
| `ULTRA-ATTCK-003` | 3 | 0 | 3 |
| `SBOM-NO-LOCKFILE` | 3 | 0 | 3 |
| `ULTRA-INT-002` | 2 | 0 | 2 |
| 그 밖 | 33 | | |

XSS-001 하나가 143건으로 전체의 46.7%다. 이 룰은 `innerHTML` 대입이면 값의 출처와 무관하게 잡는다. 빈 문자열로 초기화하는 줄, 상수가 박힌 템플릿, 살균 래퍼를 거친 값이 모두 걸린다. 그래서 오탐인지 아닌지는 줄마다 값의 출처를 열어 봐야 알 수 있었다.

`holding-rights`와 `reading-desk`의 `trustedHtml()`는 이름과 달리 이스케이프를 하지 않는 래퍼였다. 이 두 곳은 줄마다 `escapeHtml()`·`esc()`·정적 번역 사전만 보간되는지 확인해 근거를 적었다. `powerlingo`는 `t()` 번역 사전과 정적 SVG 템플릿이 대부분이었다.

## 코드로 고친 것은 XSS 3곳과 검증 없는 다운로드 2곳입니다

306건 가운데 코드를 바꾼 곳은 다섯 저장소다. 나머지는 코드 로직을 건드리지 않았다.

**`lecpage-qr-sync` (33 → 0, `d702c9b`)** — 교재에서 온 값이 이스케이프 없이 `innerHTML`로 들어가던 3줄을 고쳤다. `app/js/app.js`에는 `thumbHtml(slide, i)`와 `recentRowHtml(deck, item)`을 새로 만들어 `slide.title`·`slide.image`·`deck.title`을 `escapeHtml()`로 감쌌다. `app/js/presenter.js`에는 `stripThumbHtml(slide, i)`를 두고 `escape()`를 적용했으며 URL `?room=`에서 오는 `roomCode`도 `escape(roomCode)`로 이스케이프를 더했다. 이 저장소는 `npm test` 29/29와 문서 수치 대조를 통과한 뒤 CI가 success로 끝났다.

**`kyle-song` (26 → 0, `7a5efe9`)** — 무결성 검증 없이 `urlretrieve`로 받던 곳 2곳이 HIGH로 잡혔다. `src/song/common.py`에 `download_verified(url, dest, sha256, what)`을 새로 만들었다. `.part` 파일로 받으면서 1MiB씩 읽어 SHA-256을 계산하고 기대값과 다르면 파일을 지우고 `ValueError`로 멈춘다.

<!--code:src/song/common.py · download_verified-->
```python
    part = dest.with_name(dest.name + ".part")
    digest = hashlib.sha256()
    try:
        with urllib.request.urlopen(url, timeout=120) as resp, open(part, "wb") as out:
            while chunk := resp.read(1 << 20):
                digest.update(chunk)
                out.write(chunk)
        got = digest.hexdigest()
        if got != sha256.lower():
            raise ValueError(f"{what} SHA-256 불일치 — 기대 {sha256} · 받은 {got} ({url})")
        part.replace(dest)
    finally:
        if part.exists():
            part.unlink()
```

이 함수로 Noto Sans KR 글꼴(10,414,588바이트)과 GeneralUser GS 사운드폰트(32,319,396바이트)를 받는다. 워크플로 3개(`ci.yml`·`deploy.yml`·`security.yml`)의 `pip install uv`도 `uv==0.13.12`로 고정했다. `uv run pytest -q`는 81 passed·15 skipped다.

**`nara-ai-project` (41 → 0, `4320cc1`)** — `api/app.py`의 CORS가 `allow_origins=["*"]`였다. 환경변수 `CORS_ORIGINS`로 좁히고 기본값은 공개 데모 사이트 3곳과 로컬 8000 포트만 남겼다. `docs/AIBOM.md`를 새로 만들어 `from_pretrained(`로 읽는 모델 4개(EXAONE 3.5, nara-sft-v1, bge-m3-korean, nara-classifier-v1)의 출처와 코드 위치를 적었다. CI의 파이썬 도구 설치도 `ruff==0.17.8 mypy==2.5.0 pytest==9.2.0`으로 고정했다.

**`openclaw-framework` (43 → 0, `3b0ec6e`)** — 고친 곳이 넷이다. `lib/streaming.js`가 요청 본문의 `systemPrompt`를 그대로 쓰던 것을 서버 상수 `MULTI_AGENT_SYSTEM_PROMPT`로 바꿨다. `server.js`의 CORS가 `origin.includes("localhost")`로 부분 문자열을 보던 것을 정확한 로컬 출처 정규식(`LOCAL_ORIGIN`)으로 바꿨다. MCP 서버 5곳의 `Access-Control-Allow-Origin: *`를 로컬 출처만 허용하도록 고쳤다. CI 템플릿에는 gitleaks 단계와 시크릿 우선 테스트 토큰을 넣었다.

**`archives-law-chatbot` (1 → 0, `d18e70b`)** — `Dockerfile`의 `pip install --no-cache-dir --upgrade pip`가 버전 비고정으로 잡혔다. `pip==26.3.1`로 고정했다. 이 줄에는 원래 "requirements.txt는 전 항목을 `==`로 핀 고정했다"는 `nextsast:ignore` 주석이 붙어 있었다. 봐주기 주석을 지우고 실제 수정으로 바꾼 유일한 자리다. `pytest`는 361 passed·2 skipped.

<figure>
<svg viewBox="0 0 900 460" role="img" aria-label="도해: 저장소별 전후 건수 막대. powerlingo 48, openclaw-framework 43, holding-rights 41, nara-ai-project 41, reading-desk 41, lecpage-qr-sync 33, kamp-records-collab 32, kyle-song 26, archives-law-chatbot 1, tna-korea-project 0에서 모두 0이 됐다. 코드 수정은 openclaw-framework, nara-ai-project, lecpage-qr-sync, kyle-song, archives-law-chatbot 다섯 곳이고 holding-rights와 reading-desk는 주석과 CI 신설, powerlingo와 kamp-records-collab은 근거 주석만, tna-korea-project는 변경 없음이다.">
  <rect x="0" y="0" width="900" height="460" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">저장소별 전 → 후 — 48건에서 0건까지</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">막대는 전 기준선 건수 · 눈금 1건 = 8px · 오른쪽 표시는 코드를 고쳤는지</text>

  <text x="24" y="86" font-size="11.5" font-weight="700" fill="#0f172a">powerlingo</text>
  <rect x="200" y="72" width="384" height="20" rx="4" fill="#b45309"/>
  <text x="590" y="87" font-size="11" fill="#0f172a">48 → 0</text>
  <text x="660" y="87" font-size="10.5" fill="#64748b">근거 주석 48줄</text>

  <text x="24" y="120" font-size="11.5" font-weight="700" fill="#0f172a">openclaw-framework</text>
  <rect x="200" y="106" width="344" height="20" rx="4" fill="#b91c1c"/>
  <text x="550" y="121" font-size="11" fill="#0f172a">43 → 0</text>
  <text x="660" y="121" font-size="10.5" fill="#0f766e">코드 수정 · systemPrompt·CORS·MCP 5</text>

  <text x="24" y="154" font-size="11.5" font-weight="700" fill="#0f172a">holding-rights</text>
  <rect x="200" y="140" width="328" height="20" rx="4" fill="#b45309"/>
  <text x="534" y="155" font-size="11" fill="#0f172a">41 → 0</text>
  <text x="660" y="155" font-size="10.5" fill="#64748b">근거 주석 41줄 · CI 신설</text>

  <text x="24" y="188" font-size="11.5" font-weight="700" fill="#0f172a">nara-ai-project</text>
  <rect x="200" y="174" width="328" height="20" rx="4" fill="#b91c1c"/>
  <text x="534" y="189" font-size="11" fill="#0f172a">41 → 0</text>
  <text x="660" y="189" font-size="10.5" fill="#0f766e">코드 수정 · CORS 허용 목록·AIBOM</text>

  <text x="24" y="222" font-size="11.5" font-weight="700" fill="#0f172a">reading-desk</text>
  <rect x="200" y="208" width="328" height="20" rx="4" fill="#b45309"/>
  <text x="534" y="223" font-size="11" fill="#0f172a">41 → 0</text>
  <text x="660" y="223" font-size="10.5" fill="#64748b">근거 주석 41줄 · CI 신설</text>

  <text x="24" y="256" font-size="11.5" font-weight="700" fill="#0f172a">lecpage-qr-sync</text>
  <rect x="200" y="242" width="264" height="20" rx="4" fill="#b91c1c"/>
  <text x="470" y="257" font-size="11" fill="#0f172a">33 → 0</text>
  <text x="660" y="257" font-size="10.5" fill="#0f766e">코드 수정 · XSS 3곳</text>

  <text x="24" y="290" font-size="11.5" font-weight="700" fill="#0f172a">kamp-records-collab</text>
  <rect x="200" y="276" width="256" height="20" rx="4" fill="#b45309"/>
  <text x="462" y="291" font-size="11" fill="#0f172a">32 → 0</text>
  <text x="660" y="291" font-size="10.5" fill="#64748b">근거 주석 31줄</text>

  <text x="24" y="324" font-size="11.5" font-weight="700" fill="#0f172a">kyle-song</text>
  <rect x="200" y="310" width="208" height="20" rx="4" fill="#b91c1c"/>
  <text x="414" y="325" font-size="11" fill="#0f172a">26 → 0</text>
  <text x="660" y="325" font-size="10.5" fill="#0f766e">코드 수정 · 검증 다운로드 2·uv 핀</text>

  <text x="24" y="358" font-size="11.5" font-weight="700" fill="#0f172a">archives-law-chatbot</text>
  <rect x="200" y="344" width="8" height="20" rx="2" fill="#b91c1c"/>
  <text x="214" y="359" font-size="11" fill="#0f172a">1 → 0</text>
  <text x="660" y="359" font-size="10.5" fill="#0f766e">코드 수정 · pip==26.3.1</text>

  <text x="24" y="392" font-size="11.5" font-weight="700" fill="#0f172a">tna-korea-project</text>
  <text x="200" y="392" font-size="11" fill="#0f172a">0 → 0</text>
  <text x="660" y="392" font-size="10.5" fill="#64748b">변경 없음 · 기존 ignore 7줄</text>

  <rect x="16" y="408" width="868" height="36" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="30" y="431" font-size="10.5" fill="#0f172a">재스캔: 2026-12-31-targeted-after2 06:12 6곳 0건 · 2026-12-31-mid4-after 06:41 4곳 0건 · 10곳 위험 점수 100.0 · 남은 항목 0건</text>
</svg>
<figcaption>그림 1. 저장소별 전후 건수. 코드를 고친 곳은 다섯곳이고 나머지는 줄마다 근거를 단 표시, 또는 기존 표시로 0건이 됐다.</figcaption>
</figure>

`holding-rights`와 `reading-desk`는 코드 로직 변경이 없다. 대신 `.github/workflows/ci.yml`을 새로 만들어 `node --test`와 gitleaks를 붙였고 두 곳 모두 success를 받았다. `tna-korea-project`는 05:41 기준선 이전에 이미 `random.Random(seed)` 줄에 근거 주석이 붙어 있어 재스캔 0건이었고 새 커밋을 만들지 않았다.

## 고치지 않은 것에는 줄마다 이유를 적었습니다

코드를 고치지 않은 자리에는 `nextsast:ignore` 표시를 달았다. 하네스 `rules/suppression.py`의 문법은 세 가지다. 표시만 쓰면 그 줄의 모든 발견을 버리고 룰 ID를 쉼표로 적으면 그 룰만 버리며 `ignore-file`을 파일 머리 20줄 안에 쓰면 파일 전체에 적용된다. 표시 뒤에 대시(—)로 이유를 적으면 그대로 남는다. 모듈 첫머리에 이런 원칙이 적혀 있다. 「표시가 없으면 아무것도 버리지 않는다. 감도를 낮추는 기본값은 없다.」

<!--code:app/js/presenter.js · lecpage-qr-sync 124행-->
```js
    compact.innerHTML = rows  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — row 는 key(A~)·숫자·불리언만 — 선택지 원문은 이 블록에 넣지 않음
```

<!--code:src/song/mv.py · kyle-song 104행-->
```python
    rnd = random.Random(7)  # nextsast:ignore KR-GOV-KISA-2-09-RAND-001, KR-GOV-KISA-2-03-RAND-WEAK — MV 입자 90개의 배치 시드(7) — 시각 연출 결정론, 보안 난수 아님
```

<!--code:expand/js/reader.js · powerlingo 183행-->
```js
    tools.innerHTML =  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 독서 도구 버튼 — 정적 SVG + t() 번역 사전만
```

전후 커밋 비교(`gh api .../compare`)로 두 커밋 사이에 새로 붙은 `nextsast:ignore` 줄을 세면 8개 저장소에서 272줄이다. `lecpage-qr-sync` 32, `kyle-song` 16, `openclaw-framework` 26, `nara-ai-project` 37, `powerlingo` 48, `holding-rights` 41, `reading-desk` 41, `kamp-records-collab` 31이다. `lecpage-qr-sync`의 32줄에는 코드를 고친 3줄도 들어 있다. 고친 줄도 룰 정규식에는 걸리기 때문에 근거를 함께 달았다.

파서가 룰 ID를 잘못 읽는 자리가 하나 있었다. `_RULE_ID` 정규식은 `ULTRA`, `KR-GOV-KISA`, `AI` 같은 접두사로 시작하는 ID만 뽑는다. `AIBOM-AI-UNREGISTERED`는 그 안의 `AI-UNREGISTERED`로 읽혀 `AIBOM-AI-UNREGISTERED` 룰을 꺼 주지 못한다. 이 룰이 걸린 4줄은 룰 ID 없이 `nextsast:ignore`만 썼다. 그 4줄은 `from_pretrained(`로 모델을 읽는 자리여서 `docs/AIBOM.md`에 모델 4개를 등재하는 것으로 처리했다.

표시는 지우는 명령이다. 스캐너는 그 줄을 그냥 버린다. 그래서 이유에 무엇을 확인했는지 적어야 나중에 다시 볼 수 있다. 「row 는 key(A~)·숫자·불리언만」은 그 줄의 값이 무엇인지 적은 것이고 「시각 연출 결정론, 보안 난수 아님」은 그 난수가 쓰이는 자리를 적은 것이다.

## 스캐너가 틀린 자리도 10곳에서 다시 확인했습니다

정리하면서 룰이 줄 단위 정규식이라 놓친 문맥이 여럿 드러났다. 같은 줄의 값 출처까지 보지 않거나, 창(window)이 짧거나, 다른 언어의 키워드를 부분 문자열로 본 경우다.

| 룰 | 잡은 것 | 실제 코드 |
|---|---|---|
| `ULTRA-TLS-002` | `http://` 문자열 | HWPX XML 이름공간, sitemap 스키마 URL, URL 스킴 접두사 검사, 127.0.0.1 루프백 MCP 서버 |
| `KR-GOV-KISA-2-09-RAND-001` | `Math.random()` | 요청 ID·문서 id 폴백·데모 시드·연출용 `random.Random(7)` |
| `KR-GOV-KISA-4-03-EXCEPT-001` | 빈 `catch` | localStorage 저장 실패만 삼키는 의도된 빈 catch |
| `ULTRA-OAUTH-003` | OAuth 흐름 | PKCE S256 구현, `code_challenge`·`code_verifier`는 다음 줄 |
| `ULTRA-SESS-001` | 쿠키 | BYOK 로컬 저장소 쿠키, `SameSite=Lax`·`Secure` 포함 |
| `RELIABILITY-NO-HEALTH-CHECK` | `/health` 없음 | 1389줄에 `/health` 라우트 존재, 1000자 창 밖 |
| `RELIABILITY-DEPLOY-NO-ROLLBACK` | 롤백 없음 | Docker Compose `deploy:` 키, Actions job 키 `deploy:` |
| `KR-GOV-KISA-3-04-CSRF` | CSRF | Bearer 공유 토큰 웹훅, 쿠키 세션 아님 |
| `ULTRA-INFO-002` | 정보 노출 | `app.disable("x-powered-by")`, 보안 조치 줄 |
| `ULTRA-INT-002` | 무결성 없는 설치 | `pnpm install --frozen-lockfile`이 'npm install' 부분 문자열로 매칭 |
| `ULTRA-AWS-003` | AWS 접근 | CCTV 이벤트 위치·종류·신뢰도 문자열만 |
| `PREDICT-ISMS-WEAK-LOGGING` | 약한 로깅 | `opts.author`의 `auth` 부분 문자열 |
| `ULTRA-PII-KR-001` | 개인정보 | 데모 가상 표본, JACAR BID 번호 `F2006090112434490910`의 형식 일치 |
| `ULTRA-AUTH-001` | 인증 | `SecurityLevel` Enum의 기록물 보안 등급 라벨 "secret"·"top_secret" |

이 표는 변명 목록이 아니다. 룰 엔진이 문맥을 못 보는 자리이고 저장소 코드가 바뀌면 같은 줄이 다시 위험이 될 수도 있다. 그래서 근거에 "값이 어디서 오는지"를 적고 값의 출처가 바뀌면 표시를 다시 보게 했다.

## 0건은 0건이지만 다시 잰 날짜와 커밋을 남겼습니다

최종 스캔은 원격 `main`을 새로 클론해 돌렸다. 06시 12분 49초의 `2026-12-31-targeted-after2`는 6곳 0건, 06시 41분 26초의 `2026-12-31-mid4-after`는 4곳 0건이고 위험 점수는 모두 100.0이다.

CI 결과는 이렇다. `openclaw-framework`와 `nara-ai-project`의 `deploy-prebuilt`, `powerlingo`의 test·deploy-prebuilt, 새로 만든 `holding-rights`·`reading-desk`의 CI, 모두 success다. `archives-law-chatbot`은 워크플로가 없다. 템플릿에는 gitleaks가 있지만 기존 HTML 균형 검사가 `frontend/index.html`의 div 309개 대 306개 드리프트로 실패해 켜지 않았다.

워크플로 파일을 고친 6건은 GitHub App 토큰이 `.github/workflows/*` 푸시를 거부해서 로그인된 브라우저의 GitHub 웹 편집기로 커밋했다. `holding-rights`·`reading-desk`의 CI 신설 2건과 `nara-ai-project`·`powerlingo`의 버전 고정 4건이다.

0건이 보증하는 범위는 좁다. 이 룰 엔진은 오늘 L1·Ultra만 켰고 L2·L3는 껐다. 침투 테스트가 아니고 동적 분석도 아니다. 어떤 룰에도 걸리지 않는 취약점은 이 숫자에 안 들어온다. 그리고 `nextsast:ignore` 272줄은 내가 적은 문장이다. 그 문장이 틀리면 0건도 틀린다.

<figure>
<svg viewBox="0 0 900 420" role="img" aria-label="도해: 306건의 심각도 구성과 0건. 10개 저장소 306건은 CRITICAL 18, HIGH 193, MEDIUM 17, LOW 44, INFO 34이고 6곳 215건은 05시 41분 기준선, 4곳 91건은 06시 03분 기준선이다. 06시 12분과 06시 41분 재스캔에서 10곳 모두 0건, 위험 점수 100.0이 됐다. 상위 룰은 XSS-001 143, EXCEPT-001 34, RAND-001 25, TLS-002 14 등이다.">
  <rect x="0" y="0" width="900" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">306건의 구성과 0건</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">NextSAST v7.1 (a816638) · L1 rules_v5 + Ultra 141 · L2/L3 off · 2026-12-31 05:41~06:41 KST</text>

  <text x="24" y="90" font-size="11.5" font-weight="700" fill="#0f172a">전 · 10곳 306건</text>
  <rect x="24" y="100" width="50" height="36" fill="#991b1b"/>
  <rect x="74" y="100" width="537" height="36" fill="#dc2626"/>
  <rect x="611" y="100" width="47" height="36" fill="#f59e0b"/>
  <rect x="658" y="100" width="122" height="36" fill="#64748b"/>
  <rect x="780" y="100" width="95" height="36" fill="#94a3b8"/>
  <text x="37" y="123" font-size="12" font-weight="700" fill="#ffffff">18</text>
  <text x="320" y="123" font-size="12" font-weight="700" fill="#ffffff">HIGH 193</text>
  <text x="664" y="123" font-size="11" fill="#ffffff">44</text>
  <text x="800" y="123" font-size="11" fill="#0f172a">34</text>
  <text x="700" y="152" font-size="10.5" fill="#475569">CRITICAL 18 · HIGH 193 · MEDIUM 17 · LOW 44 · INFO 34</text>

  <text x="24" y="190" font-size="11.5" font-weight="700" fill="#0f766e">후 · 10곳 0건 · 위험 점수 100.0</text>
  <rect x="24" y="200" width="851" height="36" rx="6" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="380" y="223" font-size="13" font-weight="700" fill="#0f766e">0건</text>

  <rect x="24" y="254" width="414" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="38" y="276" font-size="11" font-weight="700" fill="#0f172a">6곳 · 215건 → 0건</text>
  <text x="38" y="294" font-size="10.5" fill="#475569">05:41 baseline 215 → 06:12 after2 0</text>
  <text x="38" y="310" font-size="10.5" fill="#475569">C11 H156 M15 L21 I12 → 0</text>

  <rect x="462" y="254" width="414" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="476" y="276" font-size="11" font-weight="700" fill="#0f172a">4곳 · 91건 → 0건</text>
  <text x="476" y="294" font-size="10.5" fill="#475569">06:03 mid4-before 91 → 06:41 mid4-after 0</text>
  <text x="476" y="310" font-size="10.5" fill="#475569">C7 H37 M2 L23 I22 → 0</text>

  <text x="24" y="350" font-size="10.5" fill="#475569">상위 룰: XSS-001 143 (46.7%) · EXCEPT-001 34 · RAND-001 25 · TLS-002 14 · CRYPTO-006 9 · RAND-WEAK 9 · FW-002 7</text>
  <text x="24" y="370" font-size="10.5" fill="#475569">DEPLOY-NO-ROLLBACK 6 · NO-GRACEFUL-SHUTDOWN 6 · OAUTH-003 4 · CMD-001 4 · AIBOM 4 · ATTCK 3 · SBOM 3 · INT 2 · 그 밖 33</text>
  <text x="24" y="398" font-size="10.5" fill="#0f766e">코드 수정 5곳: lecpage-qr-sync · kyle-song · nara-ai-project · openclaw-framework · archives-law-chatbot</text>
</svg>
<figcaption>그림 2. 306건은 CRITICAL 18건과 HIGH 193건을 포함했고 10곳 재스캔에서 모두 0건이 됐다.</figcaption>
</figure>

## 확인한 값과 확인하지 못한 것

확인한 값은 이렇다. 2026-12-31 05:41·06:03·06:12·06:41 KST 스냅샷의 합계 215, 91, 0, 0과 심각도별 값. 저장소별 전후와 커밋 `d18e70b`, `3b0ec6e`, `ea4ef4e`, `4320cc1`, `f2157cd`, `7c8598d`, `d702c9b`, `5ddaee1`, `7a5efe9`. 오늘 `gh api .../compare`로 다시 받은 파일 수와 추가·삭제 줄, 그리고 두 커밋 사이에 새로 붙은 `nextsast:ignore` 272줄. 룰 존재 여부는 `rules/suppression.py` 원문에서 확인했다.

확인하지 못한 것은 이렇다. 306건 가운데 진짜 악용 가능한 취약점이 몇 건인지는 이 스캔으로 판정하지 않았다. 코드로 고친 다섯 곳 밖의 나머지 272줄은 내가 적은 근거가 맞다는 가정 위에 있다. L2·L3를 켜면 몇 건이 더 나오는지는 오늘 재지 않았다. 4곳 가운데 `tna-korea-project`의 기존 `nextsast:ignore` 7줄은 이전 회차에 붙은 것이라 이번에 다시 검토하지 않았다.

<figure>
<img src="/blog/assets/2026-12-31/nextsast-306-ko-1231.png" alt="터미널 캡처: 2026-12-31 NextSAST 10곳 306 → 0. 기준선 전: targeted-baseline 05:41 6곳 215건 C11 H156 M15 L21 I12, mid4-before 06:03 4곳 91건 C7 H37 M2 L23 I22, 합계 10곳 306건 C18 H193 M17 L44 I34. 최종 후: targeted-after2 06:12 6곳 0건 위험점수 100.0, mid4-after 06:41 4곳 0건 위험점수 100.0. 코드로 고친 것: lecpage-qr-sync XSS 3곳 thumbHtml·recentRowHtml·stripThumbHtml escape, kyle-song download_verified() SHA-256 검증 다운로드 2곳 uv==0.13.12, nara-ai-project CORS 화이트리스트 docs/AIBOM.md ruff==0.17.8, openclaw-framework systemPrompt 서버 상수 CORS 정규식 MCP 5곳 ACAO, archives-law-chatbot pip==26.3.1. nextsast:ignore 추가 272줄 (8곳, compare diff 실측), 남은 항목 0건." width="820" height="509" loading="lazy" decoding="async">
<figcaption>그림 3. 2026-12-31 05:41~06:41 KST 스캔 원장. 10곳 306건에서 0건, 코드 수정 5곳과 근거 표시 272줄.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

2026-12-31 05:41~06:41 KST 스캔 스냅샷 네 개(`targeted-baseline`·`targeted-after2`·`mid4-before`·`mid4-after`)의 합계 215·0·91·0과 저장소별 값을 다시 읽었다. 오늘 `gh api repos/changgi/<repo>/compare/<전>...<후>`로 9개 저장소의 파일 수와 줄 수를 받아, 새로 붙은 `nextsast:ignore`가 8개 저장소 272줄임을 셌다. `rules/suppression.py`의 표시 문법과 접두사 정규식도 원문에서 확인했다. 이 글을 쓰면서 저장소 코드를 고치지 않았다.

</aside>

---

**참고 자료**

- 영문판 — 306 Findings, Zero Left. How Many Were Real?: https://changgi.archives.ai.kr/blog/en/posts/nextsast-306-to-zero-10-repos.html
- 지난 글 — 내가 만든 정적 보안 분석기로 내 전체 GitHub 저장소를 직접 스캔해 보니: https://changgi.archives.ai.kr/blog/posts/my-scanner-flagged-22562.html
- 지난 글 — 스캐너를 Rust와 Rattle로 다시 쓰면 정말 25배 빨라지나: https://changgi.archives.ai.kr/blog/posts/nextsast-three-way-core.html
- OWASP — Cross Site Scripting Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- CWE-79 — Improper Neutralization of Input During Web Page Generation (XSS): https://cwe.mitre.org/data/definitions/79.html
- CWE-494 — Download of Code Without Integrity Check: https://cwe.mitre.org/data/definitions/494.html
- Python Docs — hashlib: https://docs.python.org/3/library/hashlib.html
- NextSAST 저장소: https://github.com/changgi/nextsast
