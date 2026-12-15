---
title: "일회성 스크립트가 마흔여덟 개 스킬이 되기까지 무엇이 달랐나"
slug: field-to-product-toolkit-catalog
lang: ko
date: 2026-12-16
category: architecture
summary: "현장 문제를 풀고 끝나는 스크립트는 다음 프로젝트에서 다시 처음부터 짜게 된다. ai-dev-toolkit v3.58.0이 48개 스킬(실행형 32·안내형 16), 22개 엔진(오프라인 11·무료 12), 14개 라이브러리를 단일 JSON 레지스트리와 외부 CDN 0건의 정적 카탈로그로 묶어 재사용 제품으로 바꾼 과정을 정리한다."
dek: "코드를 모아 두는 것과 제품으로 굴리는 것은 다르다. 스킬 목록과 엔진 가격·오프라인 조건을 분리해 두고, 빌드 검사 한 번으로 정합을 확인해야 현장의 도구가 자산으로 남는다."
tags: ["하네스", "스킬카탈로그", "FieldToProduct", "AI에이전트", "오케스트레이션"]
og: /blog/og/toolkit-ko.png
pair: /blog/en/posts/field-to-product-toolkit-catalog.html
brief:
  question: "현장에서 만든 일회성 AI 스크립트를 어떻게 해야 팀 전체가 다시 쓰는 도구로 바꾸나요?"
  answer: "ai-dev-toolkit v3.58.0은 48개 스킬(실행 32·안내 16)과 22개 엔진(오프라인 11·무료 12), 14개 라이브러리를 단일 레지스트리로 묶어 외부 CDN 0건 카탈로그와 5건 라우팅 자가진단으로 관리한다."
  audience:
    - "매번 비슷한 AI 자동화 스크립트를 새로 짜는 실무 엔지니어"
    - "현장 해결책(Field)을 재사용 하네스(Product)로 묶으려는 팀 리더"
    - "유료 API와 오프라인 로컬 엔진을 조건별로 분기해야 하는 아키텍트"
  layers:
    - "1층 — 흩어진 스크립트의 한계"
    - "2층 — 스킬과 엔진의 분리"
    - "3층 — 정적 카탈로그와 자가진단"
---

새 프로젝트를 시작할 때마다 어딘가에서 본 듯한 스크립트를 다시 짜게 되는 순간이 있다. 지난주에는 PDF를 이미지로 잘라 자막을 붙였고, 이번 주에는 다른 폴더에서 같은 ffmpeg 옵션을 검색해 복사한다. 동작은 하지만 다음 달에 누가 이어받으려면 어느 파일이 최신인지부터 물어야 한다.

`ai-dev-toolkit`은 바로 그 반복을 끊기 위해 만든 저장소다. 2026년 12월 16일 기준 `VERSION`은 `3.58.0`이며, `skills/index.json`에 48개 스킬, `models/registry.json`에 22개 엔진과 14개 라이브러리가 등록돼 있다.

<aside class="callout callout--principle" markdown="1">
<span class="callout__label">측정 조건</span>

아래 수치는 2026년 12월 16일 `ai-dev-toolkit` `v3.58.0` 저장소에서 `python3 scripts/build_catalog.py --check --portfolio /workspace/work/changgi-portfolio`와 `python3 scripts/route_model.py doctor`를 직접 실행해 확인한 값이다.
</aside>

## 파일이 쌓여도 제품이 되지 않는 까닭

현장에서 급하게 짠 스크립트에는 세 가지 정보가 한 파일 안에 뒤엉켜 있다. 첫째는 무엇을 할 것인가(작업 절차와 품질 게이트), 둘째는 어떤 모델이나 도구로 돌릴 것인가(비용과 오프라인 여부), 셋째는 지금 이 컴퓨터에 실행 준비가 돼 있는가(환경 검사)다.

이 셋이 섞여 있으면 모델 가격이 바뀌거나 폐쇄망 환경으로 옮길 때마다 스크립트 본문을 뜯어고쳐야 한다. 반대로 작업 절차(스킬)와 실행 수단(엔진 레지스트리)을 갈라 두면, 같은 스킬을 온라인 유료 모델로 돌릴 수도 있고 오프라인 무료 엔진으로 넘길 수도 있다.

<svg viewBox="0 0 720 220" width="100%" role="img" aria-label="ai-dev-toolkit 스킬과 엔진 분리 아키텍처">
  <rect x="0" y="0" width="720" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="34" font-size="15" font-weight="700" fill="#0f172a">ai-dev-toolkit v3.58.0 레지스트리 구조</text>

  <rect x="24" y="54" width="205" height="142" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="80" font-size="13" font-weight="700" fill="#1e293b">skills/index.json</text>
  <text x="40" y="106" font-size="12" fill="#334155">· 전체 스킬: 48개</text>
  <text x="40" y="128" font-size="12" fill="#334155">· 실행형(run): 32개</text>
  <text x="40" y="150" font-size="12" fill="#334155">· 안내형(guide): 16개</text>
  <text x="40" y="174" font-size="12" fill="#475569">의도·산출물·단계 정의</text>

  <rect x="257" y="54" width="205" height="142" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="273" y="80" font-size="13" font-weight="700" fill="#1e293b">models/registry.json</text>
  <text x="273" y="106" font-size="12" fill="#334155">· 전체 엔진: 22개</text>
  <text x="273" y="128" font-size="12" fill="#334155">· 오프라인(offline): 11개</text>
  <text x="273" y="150" font-size="12" fill="#334155">· 무료(cost 0.0): 12개</text>
  <text x="273" y="174" font-size="12" fill="#475569">· 라이브러리: 14개</text>

  <line x1="229" y1="125" x2="257" y2="125" stroke="#475569" stroke-width="2"/>
  <line x1="462" y1="125" x2="490" y2="125" stroke="#475569" stroke-width="2"/>
  <polygon points="490,120 500,125 490,130" fill="#475569"/>

  <rect x="500" y="54" width="196" height="142" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="516" y="80" font-size="13" font-weight="700" fill="#1e3a8a">build_catalog.py</text>
  <text x="516" y="106" font-size="12" fill="#1e40af">· 외부 CDN 0건 HTML 생성</text>
  <text x="516" y="128" font-size="12" fill="#1e40af">· /toolkit/ 정적 배포</text>
  <text x="516" y="150" font-size="12" fill="#1e40af">· route_model doctor 5/5</text>
  <text x="516" y="174" font-size="12" fill="#1d4ed8">· problems: 0건 유지</text>
</svg>

## 실행형과 안내형을 나누고 엔진은 라우터가 고른다

`skills/index.json` 안의 48개 스킬은 `kind` 값으로 `run`(32개)과 `guide`(16개)로 나뉜다. 실행형은 스크립트를 직접 돌려 결과물을 만드는 도구이고, 안내형은 디자인이나 문체 점검처럼 판단 기준을 제공하는 규칙 문서다. 이렇게 갈라 놓아야 `run_skill.py` 같은 실행기가 어떤 스킬을 셸에서 바로 호출할 수 있는지 헷갈리지 않는다.

엔진 선택은 `scripts/route_model.py`가 맡는다. 22개 엔진 중 오프라인에서 바로 도는 것은 11개, 비용이 `0.0`인 무료 엔진은 12개다. 작업 종류(영상·음성·문서·검수)와 제약 조건(오프라인 필수, 예산 상한)을 주면 라우터가 등록된 엔진 가운데 조건에 맞는 후보를 순서대로 고른다.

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

## 빌드 검사와 카탈로그 숫자를 한곳에 묶는다

| 점검 항목 | 명령 또는 파일 | 오늘 확인한 값 | 역할 |
|---|---|---|---|
| 툴킷 버전 | `VERSION` | `3.58.0` | 배포판 기준선 고정 |
| 전체 스킬 수 | `skills/index.json` | 48개 (`run` 32 · `guide` 16) | 실행 가능 여부 구분 |
| 등록 엔진 수 | `models/registry.json` | 22개 (오프라인 11 · 무료 12) | 환경·비용 조건별 분기 |
| 보조 라이브러리 | `models/registry.json` | 14개 | 로컬 파이프라인 의존성 명시 |
| 카탈로그 정합 검사 | `build_catalog.py --check` | JSON 5항목 일치 (종료 0) | 포트폴리오 `/toolkit/` 동기화 |
| 라우터 자가진단 | `route_model.py doctor` | `routing_checks: 5`, `problems: []` | 경로 깨짐·누락 0건 확인 |

카탈로그 페이지(`/toolkit/index.html`)는 `build_catalog.py`가 JSON 두 개와 `VERSION` 파일을 읽어 한 장의 정적 HTML로 굽는다. 외부 CDN이나 외부 폰트를 부르지 않기 때문에 인터넷이 끊긴 로컬 파일 뷰어에서도 표와 검색이 그대로 열린다.

## 문서와 실제 숫자가 어긋나지 않게 막는 장치

툴킷이 커질수록 가장 먼저 낡는 것은 README에 손으로 적어 둔 숫자다. 스킬을 두 개 더 추가했는데 소개 글에는 여전히 옛날 숫자가 남는다. 그래서 `build_catalog.py`에 `--check` 옵션을 두어 생성 데이터와 포트폴리오 쪽 카탈로그 사이의 숫자를 JSON으로 바로 뱉게 했고, `route_model.py doctor`가 5가지 라우팅 경로를 매번 검사해 `problems: []`를 확인하도록 묶었다.

현장에서 만든 스크립트가 한 번 쓰고 버려지지 않으려면 두 가지가 필요하다. 첫째는 작업 절차와 실행 엔진을 서로 다른 파일로 분리하는 일이고, 둘째는 지금 몇 개가 살아 있고 어디가 비어 있는지를 사람이 세지 않고 스크립트가 스스로 점검하게 만드는 일이다. 오늘 48개 스킬과 22개 엔진이 한 표 안에서 `problems: []`로 떨어지는 이유도 그 분리와 자가진단 덕분이다.
