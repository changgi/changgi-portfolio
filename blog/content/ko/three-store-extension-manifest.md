---
title: "Chrome 한도 2/2에 막혔을 때, 같은 확장을 Edge와 Firefox에 올리려면 무엇이 바뀌나?"
slug: three-store-extension-manifest
lang: ko
date: 2026-12-23
category: architecture
summary: "Chrome 웹 스토어 게시 한도 2/2와 상향 거절 뒤에 남은 확장 2종을 Microsoft Edge와 Firefox AMO로 보냈다. 같은 소스에서 Firefox용 매니페스트 키 4~7개와 sidePanel 호출 2곳을 바꿔 세 스토어에 올렸고 매니페스트 감사 416검사·단위 309건·E2E 250건이 실패 0으로 통과했다. 그 과정은 74쪽 책이 됐다."
dek: "확장 하나를 세 스토어에 올린다는 말은 같은 코드를 세 번 올린다는 뜻이 아니다. 한도에 막힌 자리에서 매니페스트가 무엇을 바꿔야 하는지, 그리고 그 약속을 416개 검사로 어떻게 고정했는지 기록한다."
tags: ["크롬 확장", "Manifest V3", "Edge 확장", "Firefox AMO", "Field-to-Product"]
og: /blog/og/ext-three-stores-ko.png
pair: /blog/en/posts/three-store-extension-manifest.html
brief:
  question: "Chrome 웹 스토어 한도가 2/2에서 막혔을 때, 같은 확장을 Edge와 Firefox에 올리려면 매니페스트와 코드에서 무엇을 바꿔야 하나?"
  answer: "한 소스에서 Firefox용 매니페스트 키 4~7개를 바꾸고 sidePanel 호출 2곳을 sidebarAction으로 옮기면 된다. 확장 4종은 세 스토어에 올라가고 매니페스트 감사 416검사와 E2E 250건이 실패 0으로 통과했다."
  audience:
    - "Chrome·Edge·Firefox에 확장을 동시에 배포하려는 개인 개발자"
    - "Manifest V3 권한과 CSP를 최소화해 심사를 통과하려는 엔지니어"
    - "심사·제출 과정을 문서와 책으로 남기려는 실무자"
  layers:
    - "1층 — 한도 2/2와 세 스토어"
    - "2층 — Firefox에서 바꾼 9항목"
    - "3층 — 416검사와 74쪽 책"
---

12월 15일 Chrome 개발자 계정 등록에 5달러를 냈고 일주일 뒤인 12월 22일 오전에는 확장 4종이 세 스토어에 올라가 있었다. Chrome에 공개된 2종과, Edge와 Firefox에서 심사를 기다리는 2종이다.

세 번째 확장을 Chrome에 올리려던 12월 20일 저녁 대시보드가 한도 2/2를 보여 줬다. 상향 요청을 눌렀지만 기간과 활동 요구사항이 모자란다는 답이 왔다. 남은 확장 2종은 Chrome 밖으로 나가야 했다.

같은 소스를 쓰는 확장을 Edge와 Firefox에 올리려면 매니페스트에서 무엇이 바뀌나. 실제로 바꾼 키와, 그 변경이 권한 약속을 깨지 않았음을 확인한 416개 검사의 기록이다.

## Chrome 한도 2/2에서 막히자 남은 2종이 Edge와 Firefox로 갔다

닷새 동안 움직인 순서를 표로 적는다. 손으로 누르는 일은 하루면 끝나고 나머지는 심사 대기였다.

| 시각 (KST) | 한 일 | 결과 |
|---|---|---|
| 12-15 | Chrome 개발자 등록(US$5), Zero-Leak v1.0.0 제출 | 공개 |
| 12-19 07:22 | Korea Archive 43 v1.1.0 키워드 스팸 거부, 17:10 재제출 | 12-20 11:13 공개 |
| 12-20 16:39 | Microsoft Edge 파트너 센터 등록 | Authorized |
| 12-20 16:58 / 17:14 | Edge에 NextSAST PR Guard, 공공문체·Humanizer 제출 | 둘 다 In review |
| 12-20 17:15 | Chrome 한도 2/2 확인, 상향 요청 | 거절 (기간·활동 요구사항 미충족) |
| 12-22 09:27 / 09:39 | Firefox CAPTCHA 해결, Mozilla 계정 가입, TOTP 2단계 인증 | 백업 코드 8개 |
| 12-22 09:42 / 09:44 | Firefox AMO에 NextSAST PR Guard, 공공문체·Humanizer 제출 | 둘 다 검토 대기중 |

스토어 배치는 이렇게 갈렸다. Chrome에는 Zero-Leak AI Guard v1.1.0과 Korea Archive 43 v1.1.0이 공개 상태다. 나머지 두 확장은 Edge와 Firefox AMO에서 심사 중이다. 같은 두 확장이 두 스토어에 동시에 들어갔고 패키지 하나가 두 곳의 검사를 같은 날 통과한 셈이다.

Chrome의 한도는 편집자 계정마다 게시 항목 수로 걸린다. 상향 요청 문구는 "기간 및 활동 요구사항 미충족"이었고 재신청은 2027년 1월 5일로 잡아 두었다. 한도에 막혔을 때 남는 선택지가 다른 브라우저 스토어 두 곳이었다.

Chrome 심사에서 반려를 한 번 받은 일도 있다. Korea Archive 43 v1.1.0이 12월 19일 07:22에 `키워드 스팸`으로 게시 거부가 됐다. 설명문에 검색어를 나열한 것이 원인이었고 설명을 카테고리 요약으로 고쳐 같은 날 17:10에 다시 올렸다. 다음 날 11:13에 공개됐다. 설명을 그대로 두었다면 지금도 대기 중이었을 것이다.

현재 세 스토어 모두 심사 결과를 기다리는 항목이 있다. Edge는 12월 30일, Firefox AMO는 12월 23일, Chrome 한도 상향은 2027년 1월 5일에 결과를 확인할 예약을 걸어 두었다. 심사 결과는 아직 확인하지 못했다.

## 한 소스에서 Firefox용은 키 4개만 바뀐다 — 사이드패널이 있으면 7개

세 브라우저 모두 Manifest V3를 받는다. 소스 한 벌을 두고 Firefox용 사본에서 일부 키만 바꿔 zip을 따로 만든다. Chrome과 Edge는 같은 zip을 그대로 쓴다.

실제로 두 확장의 Chrome용 매니페스트와 Firefox용 매니페스트를 비교한 결과다.

| 키 | Chrome·Edge | Firefox 사본 |
|---|---|---|
| `background` | `service_worker: src/background.js` | `scripts: [src/background.js]` |
| `browser_specific_settings` | 없음 | `gecko.id`, `strict_min_version 140.0`, `data_collection_permissions {required: [none]}` |
| `minimum_chrome_version` | `116` | 삭제 |
| `offline_enabled` | `true` | 삭제 |
| `side_panel` → `sidebar_action` | 사이드패널 경로 | 사이드바 경로 (Humanizer만) |
| `permissions` | `sidePanel` 포함 | `sidePanel` 제거 (Humanizer만) |

NextSAST PR Guard는 위 표의 처음 네 줄만 바뀌었고 소스 파일은 Chrome용과 한 바이트도 다르지 않았다. 차이는 `manifest.json` 하나다. 사이드패널을 쓰는 공공문체·Humanizer는 세 줄이 더해져 매니페스트 키 7개가 바뀌었고 `background.js`와 `popup.js` 두 파일에서 `chrome.sidePanel.open(...)` 호출을 `browser.sidebarAction.open()`으로 옮겼다.

`data_collection_permissions`는 2025년 11월 3일 이후 AMO에 새로 제출하는 부가 기능에 필수다. 데이터를 수집하지 않으면 `{"required": ["none"]}`을 적는다. 이 키가 빠지면 업로드 단계에서 멈춘다.

Firefox용 zip 두 개는 `addons-linter`로 먼저 검증했다. 결과는 각각 오류 0건, 경고 9건과 11건이었다. 경고는 대부분 `innerHTML` 대입을 지적하는 `UNSAFE_VAR_ASSIGNMENT`이고 나머지는 Android용 키를 아직 선언하지 않았다는 안내다. 오류가 아니므로 제출은 그대로 진행됐다.

<figure>
<img src="/blog/assets/2026-12-23/ext-crossbrowser-ko-1223.png" alt="터미널 화면: Chrome용과 Firefox용 매니페스트의 차이와 addons-linter 결과. background service_worker가 scripts로, browser_specific_settings.gecko.id와 strict_min_version 140.0, data_collection_permissions required none이 추가되고 minimum_chrome_version과 offline_enabled가 빠진다. Humanizer는 side_panel이 sidebar_action으로 바뀌고 sidePanel 권한이 빠지며 JS 2개 파일이 바뀐다. addons-linter는 NextSAST 오류 0 경고 9, Humanizer 오류 0 경고 11이다." width="820" height="429" loading="lazy" decoding="async">
<figcaption>그림 1. 실제 매니페스트 비교와 Firefox 제출본의 addons-linter 요약. NextSAST는 manifest.json만, Humanizer는 JS 두 파일도 바뀐다.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 380" role="img" aria-label="도해: 한 소스에서 세 스토어로 가는 구조. 왼쪽 확장 소스 한 벌에서 Chrome은 Manifest V3를 그대로, Edge는 같은 압축본을 그대로, Firefox는 매니페스트 키 4~7개와 사이드패널 호출 2곳을 바꿔 제출한다. Chrome은 한도 2/2에 게시 2종, Edge는 2종 In review, Firefox AMO는 2종 검토 대기중이다.">
  <rect x="0" y="0" width="900" height="380" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">한 소스, 세 스토어 — 바뀌는 것은 매니페스트와 사이드패널 호출뿐</text>

  <rect x="26" y="70" width="250" height="240" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="44" y="98" font-size="13" font-weight="700" fill="#0f172a">확장 소스 한 벌</text>
  <text x="44" y="126" font-size="11.5" fill="#475569">manifest.json · _locales</text>
  <text x="44" y="148" font-size="11.5" fill="#475569">src/ · popup/ · icons/</text>
  <text x="44" y="170" font-size="11.5" fill="#475569">privacy.html</text>
  <rect x="44" y="192" width="214" height="94" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="58" y="218" font-size="11" font-weight="700" fill="#334155">검증 3층</text>
  <text x="58" y="240" font-size="11" fill="#475569">매니페스트 감사 416</text>
  <text x="58" y="260" font-size="11" fill="#475569">단위 시험 309 · E2E 250</text>
  <text x="58" y="280" font-size="10.5" fill="#64748b">합계 975검사 · 실패 0</text>

  <rect x="330" y="58" width="270" height="92" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="346" y="82" font-size="12.5" font-weight="700" fill="#1e40af">Chrome Web Store · 2/2</text>
  <text x="346" y="104" font-size="11" fill="#334155">MV3 그대로 · 공개 2종</text>
  <text x="346" y="124" font-size="11" fill="#334155">Zero-Leak 1.1.0 · KA43 1.1.0</text>
  <text x="346" y="142" font-size="10.5" fill="#64748b">상향 요청 거절 · 2027-01-05 재신청</text>

  <rect x="330" y="164" width="270" height="92" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="346" y="188" font-size="12.5" font-weight="700" fill="#065f46">Microsoft Edge Add-ons</text>
  <text x="346" y="210" font-size="11" fill="#334155">Chrome zip 그대로 · 2종 In review</text>
  <text x="346" y="230" font-size="11" fill="#334155">NextSAST PR Guard · Humanizer</text>
  <text x="346" y="248" font-size="10.5" fill="#64748b">short_name 17자 경고 · URL 스킴 수정</text>

  <rect x="330" y="270" width="270" height="92" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="346" y="294" font-size="12.5" font-weight="700" fill="#9a3412">Firefox Add-ons (AMO)</text>
  <text x="346" y="316" font-size="11" fill="#334155">키 4~7개 변경 · 2종 검토 대기중</text>
  <text x="346" y="336" font-size="11" fill="#334155">addons-linter 오류 0 (경고 9·11)</text>
  <text x="346" y="354" font-size="10.5" fill="#64748b">network_check·sidePanel 제거</text>

  <text x="290" y="110" font-size="16" fill="#94a3b8">→</text>
  <text x="290" y="216" font-size="16" fill="#94a3b8">→</text>
  <text x="290" y="322" font-size="16" fill="#94a3b8">→</text>
</svg>
<figcaption>그림 2. 한 소스에서 세 스토어로 가는 길. Chrome·Edge는 같은 압축본을 쓰고 Firefox만 매니페스트와 사이드패널 호출을 바꾼다.</figcaption>
</figure>

## Edge는 Chrome 압축본을 그대로 받는다 — 막는 것은 이름 길이와 URL 표기

Edge의 파트너 센터에 올린 패키지는 Chrome용 zip과 같았다. 두 확장 모두 패키지 검증에서 Verified 1.0.0을 받았고 따로 고친 파일은 없다. 그런데도 등록 화면에서 두 가지가 걸렸다.

첫째, `short_name` "NextSAST PR Guard"가 17자로 Edge 한도 12자를 넘었다. 차단되지는 않고 경고만 붙어 패키지가 수락됐다. 심사에서 문제가 되면 `short_name`만 줄여 다시 올리면 된다.

둘째, 스토어 리스팅 설명에 있던 `https://github.com/*` 문자열이 URL 검증에서 "깨졌거나 잘못된 URL"로 막혔다. 두 언어 설명에서 스킴만 떼어 `github.com/*`로 바꾸니 통과했다. 같은 문장이 Chrome에서는 통과했고 Edge에서는 걸린 예다.

파트너 센터의 제출 단계는 Packages, Availability, Properties, Privacy, Store listings, Certification test notes, Publish 일곱 개다. 이 중에서 시간이 걸리는 자리는 심사자 안내문(Certification test notes)이었다. "심사자가 계정이나 자격 증명이 필요한가"에서 Yes를 골라야 안내문 입력란이 열린다. 표면상 하나의 체크박스가 실제 입력 가능 여부를 가르는 구조다.

## 매니페스트 감사 416검사가 지키는 선은 권한과 외부 통신이다

확장의 약속은 코드가 아니라 매니페스트에 적힌다. 어떤 권한을 요청했고 어떤 도메인에만 접근하며, 원격 코드를 불러오지 않는지가 그 한 장에 모여 있다. 그래서 확장마다 `tools/verify_manifest.py`가 있다.

오늘 네 확장에서 다시 돌린 결과는 네 줄로 요약된다. Zero-Leak AI Guard 95검사, Korea Archive 43 130검사, NextSAST GitHub PR Guard 67검사, 공공문체·Humanizer 124검사가 각각 통과했고 실패는 0건이다. 합계 416검사다.

<figure>
<img src="/blog/assets/2026-12-23/ext-audit-ko-1223.png" alt="터미널 화면: 2026-12-23 오전 네 확장에서 verify_manifest.py를 실행한 요약. Zero-Leak AI Guard v1.1.0 95 통과 0 실패 permissions storage host 5 hosts, Korea Archive 43 v1.1.0 130 통과 0 실패 permissions contextMenus sidePanel storage host api.polar.sh, NextSAST GitHub PR Guard v1.0.0 67 통과 0 실패 permissions storage host github.com, Public Style Humanizer v1.1.0 124 통과 0 실패 permissions contextMenus sidePanel storage host none, 합계 416검사 실패 0." width="820" height="240" loading="lazy" decoding="async">
<figcaption>그림 3. 네 확장에서 다시 돌린 매니페스트 감사 요약. 권한 목록과 호스트 범위, 통과 검사 수가 한 줄씩 나온다.</figcaption>
</figure>

감사가 확인하는 항목은 아홉 갈래다. MV3와 필수 키, 버전 형식, `permissions`의 최소 구성, `host_permissions`의 정확한 도메인, content script의 범위가 호스트 권한 안에 있는지, 원격 코드의 흔적(`eval`, `new Function`, CDN import, 외부 script), CSP의 `script-src 'self'`, 아이콘 네 종의 실제 픽셀 크기, `_locales`의 빈 메시지 키, 그리고 패키지 안의 네트워크 호출이다.

```text
# 네 확장의 매니페스트 권한 (오늘 verify_manifest.py 출력의 일부)
Zero-Leak AI Guard v1.1.0      permissions=[storage] · host=5 hosts
Korea Archive 43 v1.1.0        permissions=[contextMenus, sidePanel, storage] · host=api.polar.sh
NextSAST GitHub PR Guard v1.0  permissions=[storage] · host=github.com
Public Style & Humanizer v1.0  permissions=[contextMenus, sidePanel, storage] · host=none
```

외부로 나가는 통신은 Zero-Leak AI Guard와 Korea Archive 43에서는 `src/license.js` 한 파일로 좁혀 두었다. 통신은 Polar.sh 라이선스 API와 체크아웃 주소 세 접두사에만 허용한다. 공공문체·Humanizer는 호스트 권한 자체가 없다. "호스트 권한이 없으면 심사가 짧아진다"는 설명보다, 검사기가 매번 "호스트 권한 0개"를 확인해 줄 때 약속이 유지된다고 보는 편이 맞다.

이 감사는 Chrome·Edge·Firefox 세 스토어의 제출 직전에 돌렸고 오늘 다시 돌려도 같은 416검사가 통과했다.

## 단위 309건과 E2E 250건, 합쳐 975검사가 실패 0이다

매니페스트만 검사해서는 확장이 실제로 동작하는지 알 수 없다. 확장마다 단위 시험과 실제 Chromium에 로드해 확인하는 E2E가 있다.

| 확장 | 매니페스트 감사 | 단위 시험 | E2E | 합계 |
|---|---:|---:|---:|---:|
| Zero-Leak AI Guard 1.1.0 | 95 | 116 | 35 | 246 |
| Korea Archive 43 1.1.0 | 130 | 70 | 105 | 305 |
| NextSAST PR Guard 1.0.0 | 67 | 102 | 52 | 221 |
| 공공문체·Humanizer 1.0.0 | 124 | 21 | 58 | 203 |
| **합계** | **416** | **309** | **250** | **975** |

단위 시험은 Node로 돌리는 확장 세 개와 QuickJS 임베드 러너로 돌리는 NextSAST 확장 하나를 합친 값이다. 오늘 이 가운데 NextSAST 단위 시험 102건을 직접 다시 돌려 102/102 통과를 확인했고 매니페스트 감사 416검사도 모두 오늘 값이다. E2E 250건은 각 확장의 `tests/e2e/e2e-report.json`에 저장된 12월 19일~20일 실행 결과다. E2E는 확장을 실제 Chromium에 로드해 서비스 워커 기동, 배너 표시, 치환, 복원까지 누른다.

975검사 중 하나라도 실패하면 패키지를 올리지 않는다는 규칙은 한 파일에 모여 있지 않다. 확장마다 다른 시험을 돌리되 "실패 0"부터 통과로 볼지를 좁게 잡아 둔 것이 전부다.

이 검사들이 보지 못하는 것도 적어 둔다. 매니페스트 감사는 권한과 외부 통신 같은 정적 사실만 본다. E2E는 실제 Chromium에 확장을 로드하지만, 로그인이 필요한 ChatGPT·Claude 화면은 같은 구조의 목업으로 대신했다. Zero-Leak은 로그인 없이 열리는 Gemini(gemini.google.com)에서 주민등록번호를 입력해 배너 표시와 가명 치환까지 직접 확인했다. Firefox에서 확장을 실제로 로드하는 시험은 이 환경에 Firefox 바이너리가 없어 하지 못했다.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="도해: 확장 4종의 검사 975개 구성. Zero-Leak은 매니페스트 95 단위 116 E2E 35, Korea Archive 43은 130 70 105, NextSAST GitHub PR Guard는 67 102 52, Public Style Humanizer는 124 21 58이다. 합계는 매니페스트 416 단위 309 E2E 250으로 975검사, 실패 0이다.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">확장 4종, 검사 975개 — 매니페스트 감사 416 · 단위 309 · E2E 250</text>

  <text x="26" y="70" font-size="11" font-weight="700" fill="#64748b">확장</text>
  <text x="330" y="70" font-size="11" font-weight="700" fill="#64748b">매니페스트 감사</text>
  <text x="500" y="70" font-size="11" font-weight="700" fill="#64748b">단위 시험</text>
  <text x="640" y="70" font-size="11" font-weight="700" fill="#64748b">E2E</text>
  <text x="740" y="70" font-size="11" font-weight="700" fill="#64748b">합계</text>

  <rect x="26" y="82" width="848" height="44" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="38" y="109" font-size="12" font-weight="700" fill="#0f172a">Zero-Leak AI Guard 1.1.0</text>
  <rect x="330" y="94" width="57" height="20" rx="4" fill="#93c5fd"/><text x="392" y="109" font-size="11" fill="#334155">95</text>
  <rect x="500" y="94" width="70" height="20" rx="4" fill="#6ee7b7"/><text x="575" y="109" font-size="11" fill="#334155">116</text>
  <rect x="640" y="94" width="21" height="20" rx="4" fill="#fdba74"/><text x="666" y="109" font-size="11" fill="#334155">35 · 246</text>

  <rect x="26" y="132" width="848" height="44" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="38" y="159" font-size="12" font-weight="700" fill="#0f172a">Korea Archive 43 1.1.0</text>
  <rect x="330" y="144" width="78" height="20" rx="4" fill="#93c5fd"/><text x="413" y="159" font-size="11" fill="#334155">130</text>
  <rect x="500" y="144" width="42" height="20" rx="4" fill="#6ee7b7"/><text x="547" y="159" font-size="11" fill="#334155">70</text>
  <rect x="640" y="144" width="63" height="20" rx="4" fill="#fdba74"/><text x="708" y="159" font-size="11" fill="#334155">105 · 305</text>

  <rect x="26" y="182" width="848" height="44" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="38" y="209" font-size="12" font-weight="700" fill="#0f172a">NextSAST GitHub PR Guard 1.0.0</text>
  <rect x="330" y="194" width="40" height="20" rx="4" fill="#93c5fd"/><text x="375" y="209" font-size="11" fill="#334155">67</text>
  <rect x="500" y="194" width="61" height="20" rx="4" fill="#6ee7b7"/><text x="566" y="209" font-size="11" fill="#334155">102</text>
  <rect x="640" y="194" width="31" height="20" rx="4" fill="#fdba74"/><text x="676" y="209" font-size="11" fill="#334155">52 · 221</text>

  <rect x="26" y="232" width="848" height="44" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="38" y="259" font-size="12" font-weight="700" fill="#0f172a">Public Style &amp; Humanizer 1.0.0</text>
  <rect x="330" y="244" width="74" height="20" rx="4" fill="#93c5fd"/><text x="409" y="259" font-size="11" fill="#334155">124</text>
  <rect x="500" y="244" width="13" height="20" rx="4" fill="#6ee7b7"/><text x="518" y="259" font-size="11" fill="#334155">21</text>
  <rect x="640" y="244" width="35" height="20" rx="4" fill="#fdba74"/><text x="680" y="259" font-size="11" fill="#334155">58 · 203</text>

  <rect x="26" y="292" width="848" height="48" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="38" y="321" font-size="12.5" font-weight="700" fill="#065f46">합계: 매니페스트 감사 416 · 단위 309 · E2E 250 = 975검사 · 실패 0</text>
  <text x="560" y="321" font-size="11" fill="#065f46">Firefox addons-linter: 오류 0 (경고 9 · 11)</text>
</svg>
<figcaption>그림 4. 확장 4종의 검사 975개 구성. 매니페스트 감사 416개는 오늘 다시 실행한 값이다.</figcaption>
</figure>

## 닷새의 콘솔 화면 51장이 74쪽 책과 59쪽 매뉴얼이 됐다

이 과정은 화면과 함께 남겼다. Chrome 20장, Edge 12장, Firefox 19장, 모두 51장의 콘솔 캡처다. 그중 개인 연락처가 보이는 11장은 회색 상자로 가려 출판용 사본을 만들었다. 영문판에는 영문 UI로 20장을 다시 찍어 넣었다.

그 51장과 절차를 묶어 책 한 권과 무료 매뉴얼 한 벌을 만들었다.

| 산출물 | 규격 | 쪽수 | 검증 |
|---|---|---|---|
| 국문 책 내지 | A5 148×210mm | 74 | 차례 55/55 · 겹침 0 · 넘침 0 |
| 영문 책 내지 | 6×9in 152.4×228.6mm | 71 | 차례 55/55 · 한글 0자 |
| 국문 매뉴얼 | A5 | 59 | 차례 52/52 |
| 영문 매뉴얼 | 6×9in | 58 | 차례 53/53 · 한글 0자 |
| 국문·영문 EPUB | EPUB 3.0 · XHTML 20 | — | epubcheck 5.4.0 오류 0 · 경고 0 |

<figure>
<img src="/blog/assets/2026-12-23/ext-book-ko-1223.png" alt="터미널 화면: 책과 매뉴얼 검증 결과. book_ko 74쪽 A5 148x210mm 차례 55/55 겹침 0 넘침 0, book_en 71쪽 6x9 152.4x228.6mm 차례 55/55 한글 0, manual_ko 59쪽 차례 52/52, manual_en 58쪽 한글 0, epubcheck 5.4.0 오류 0 경고 0, 스크린샷 51장 중 11장 마스킹, 영문 UI 재촬영 20장." width="820" height="177" loading="lazy" decoding="async">
<figcaption>그림 5. 책과 매뉴얼의 검증 결과. 차례 쪽번호 55/55 일치, 낱말 상자 겹침 0, 영문판 한글 0자.</figcaption>
</figure>

책 이름은 「크롬·엣지·파이어폭스 스토어에 내 확장 등록하기」, 영문 제목은 *Ship Your Extension to Chrome, Edge & Firefox*다. 부크크와 Amazon KDP 업로드는 아직 하지 않았고 파일과 검증까지만 끝난 상태다. 검증하지 못한 것도 하나 있다. 이 환경에 Firefox 바이너리가 없어 Firefox에서 확장을 실제로 로드하는 시험은 하지 못했다. 책 본문에도 그대로 적었다.

## 다시 확인하는 명령

```bash
# 네 확장의 매니페스트·권한·CSP 감사 (오늘 다시 돌린 416검사)
for d in zero-leak korea-archive-43 nextsast-pr-guard public-style-humanizer; do
  (cd deliverables/chrome-extension-$d && python3 tools/verify_manifest.py | tail -1)
done

# Firefox용 사본의 매니페스트 차이
diff chrome-extension-nextsast-pr-guard/manifest.json \
     firefox-addons-20261220/nextsast-pr-guard-firefox/manifest.json

# 책·매뉴얼 검증
python3 deliverables/extension-store-manual-book-20261222/scripts/verify.py
```

---

**참고 자료**

- Chrome 웹 스토어 — Zero-Leak AI Guard: https://chromewebstore.google.com/detail/kiabeiceafhgbcpaaajammnglaedepfb
- Chrome 웹 스토어 — Korea Archive 43: https://chromewebstore.google.com/detail/nddokpjpcjcahbnoolmkbefdkfploldk
- 매뉴얼·책 검증 기록 — `deliverables/extension-store-manual-book-20261222/reports/verify.json`
- Edge·Firefox 제출 기록 — `deliverables/edge-firefox-store-submission-20261220/STATUS.md`
- Firefox용 사본 — `deliverables/firefox-addons-20261220/`
