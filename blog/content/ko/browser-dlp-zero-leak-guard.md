---
title: "직원들이 ChatGPT에 데이터를 붙여넣기 전에, 브라우저 확장은 무엇을 어떻게 잡나"
slug: browser-dlp-zero-leak-guard
lang: ko
date: 2026-12-22
category: architecture
summary: "생성형 AI 웹 채팅창에 민감정보가 들어가기 직전 브라우저 안에서만 탐지·치환하는 Chrome 확장 Zero-Leak AI Guard v1.1.0의 설계와 실측 기록이다. 원문 외부 전송 0바이트 원칙 아래 13종 기본 탐지, Pro 4종 컴플라이언스 프리셋, Polar.sh 유료화(월 $4.99·평생권 $29), 그리고 Python 매니페스트·네트워크 감사 95항목 통과(실패 0) 결과를 정리했다."
dek: "프롬프트 유출 사고는 대개 거창한 해킹이 아니라 바쁜 실무자의 Ctrl+V 한 번에서 시작된다. 서버로 한 글자도 보내지 않고 브라우저 입력창 위에서 민감정보를 멈춰 세우는 Zero-Leak AI Guard v1.1.0을 코드와 감사 수치로 해부한다."
tags: ["브라우저 DLP", "Zero-Leak", "Chrome 확장", "Polar.sh", "개인정보보호"]
og: /blog/og/zero-leak-dlp-ko.png
pair: /blog/en/posts/browser-dlp-zero-leak-guard.html
brief:
  question: "AI 채팅창에 민감정보를 붙여넣는 실수를 서버 전송 없이 브라우저 안에서 막을 수 있나요?"
  answer: "Zero-Leak AI Guard v1.1.0은 4개 AI 도메인 입력창 위에서 13종 식별자·4종 프리셋을 로컬로 탐지하고 가명 치환·부분 마스킹하며, 매니페스트·네트워크 감사 95개 항목을 실패 0으로 통과했다."
  audience:
    - "사내 AI 활용과 데이터 유출 방지(DLP) 경계를 함께 설계하는 보안 담당자"
    - "Manifest V3 기반 최소 권한 Chrome 확장을 만드는 개발자"
    - "로컬 우선 AI 도구를 Polar.sh 등으로 유료화하려는 1인 메이커"
  layers:
    - "1층 — 입력창 위 0바이트 탐지·치환"
    - "2층 — 최소 권한과 95개 자동 감사"
    - "3층 — Polar.sh Pro 유료화와 한계"
---

회사에서 생성형 AI를 쓰지 말라고 막으면 직원들은 개인 스마트폰이나 집 PC로 옮겨 간다. 반대로 무작정 열어 두면 바쁜 실무자가 요약이나 번역을 시키려다 주민등록번호, 계좌번호, `.env` API 키, 대외비 기안문까지 한꺼번에 `Ctrl+V`로 붙여 넣는다.

문제의 핵심은 "어디서 막을 것인가"다. 기업용 프록시나 서버 기반 DLP(Data Loss Prevention)는 도입 비용이 크고, 중소 팀이나 개인 실무자에게는 닿지 않는다. 그렇다고 탐지용 브라우저 확장이 입력창 텍스트를 자기 서버로 보내 검사한다면, 유출을 막겠다고 또 다른 유출 통로를 여는 셈이 된다.

그래서 만든 것이 **Zero-Leak AI Guard v1.1.0**(한글명: 제로 전송 AI 프롬프트 가드)다. ChatGPT(`chatgpt.com`), Claude(`claude.ai`), Gemini(`gemini.google.com`), Perplexity(`www.perplexity.ai`) 입력창에 텍스트가 들어가는 순간 **브라우저 메모리 안에서만** 민감정보를 잡아 가명 치환하거나 부분 마스킹한다.

## 입력창 바로 위에서 가명 치환과 부분 마스킹을 선택한다

동작 흐름은 단순하다. 사용자가 4개 AI 사이트의 입력창(`textarea` 또는 `contenteditable`)에 글을 붙여넣으면, `src/content.js`(439줄)가 입력을 감지해 Shadow DOM 배너를 입력창 바로 위에 띄운다. 배너에는 무엇이 몇 건 걸렸는지만 숫자·유형으로 보여주고 원문은 띄우지 않는다.

여기서 사용자는 두 가지 중 하나를 한 번의 클릭으로 고른다.

- **가명 치환**: 예를 들어 `900101-1234568`을 `[주민번호_1]`로 바꾼다. AI가 `[주민번호_1]`을 포함한 답변을 돌려주면, 확장 팝업의 「가명 복원」 탭에 답변을 붙여넣어 브라우저 세션 메모리(`chrome.storage.session`, 최대 500건, 브라우저 종료 시 소멸)에 보관된 원문으로 되돌린다.
- **부분 마스킹**: 복원이 필요 없을 때는 `900101-1******`처럼 앞자리만 남기고 즉시 가린다.

<figure>
<img src="/blog/assets/zero-leak-banner.png" alt="AI 입력창 바로 위에 뜬 Zero-Leak AI Guard 탐지 배너 스크린샷">
<figcaption>Zero-Leak AI Guard v1.1.0이 AI 입력창 바로 위에 띄운 Shadow DOM 배너. 원문을 밖으로 보내지 않고 탐지 유형·건수와 가명 치환/부분 마스킹 버튼을 보여준다.</figcaption>
</figure>

<figure>
<img src="/blog/assets/zero-leak-restore.png" alt="Zero-Leak AI Guard 팝업의 가명 복원 탭 스크린샷">
<figcaption>팝업 「가명 복원」 탭. AI 답변에 포함된 [주민번호_1] 같은 토큰을 세션 메모리 대응표로 로컬에서 복원한다.</figcaption>
</figure>

## 13종 기본 탐지와 Pro 4종 프리셋은 우선순위 충돌을 해소한다

탐지 엔진 `src/detector.js`(479줄)는 단순 정규식 나열로 오탐을 쌓지 않기 위해 체크섬과 문맥 검사를 함께 돌린다. 기본 13종은 다음과 같다.

1. **주민등록번호**: 생년월일 유효성 + 성별코드 + 가중치 체크섬
2. **외국인등록번호**: 성별코드 5~8 + 체크섬(+2 보정)
3. **여권번호** · **운전면허번호**(지역코드 11~28 + 형식)
4. **계좌번호**: 은행별 10가지 형식 + ISO 날짜 오탐 배제
5. **카드번호**: Luhn 알고리즘(13~19자리)
6. **휴대/일반전화**(`+82` 포함) · **이메일**
7. **사업자등록번호**(가중치 `1,3,7,1,3,7,1,3,5` + 보정 체크섬) · **법인등록번호**(1,2 교차 체크섬)
8. **API 키·토큰**: `sk-`, `sk-ant-`, `ghp_`, `github_pat_`, `AIza`, `AKIA`, `xox*-`, `glpat-`, `hf_`, `npm_`, JWT, PEM 개인키, `key=value` 문맥까지 잡는다
9. **내부망 주소**: 사설 IPv4(`10/172.16-31/192.168/127`), 내부 URL, `*.internal|corp|lan|local`, UNC
10. **사용자 지정 키워드**: Free 최대 3개, Pro 무제한

여기에 Pro 플랜에서는 사용자 정규식 룰(`/패턴/gi`, 엔진 평가 최대 200개)과 컴플라이언스 프리셋 4종(`public` 공공기관·지자체, `finance` 금융·AML, `medical` 의료·임상, `dev` 개발·DevOps)이 열린다. 한 문자열에 여러 규칙이 겹칠 때는 **우선순위 → 시작 위치 → 길이** 순으로 정리해 한 구간이 두 번 치환되는 사고를 막는다(기본 유형 54~100 > 사용자 룰 63 > 프리셋 62 > 이메일 60).

<figure>
<svg viewBox="0 0 900 350" role="img" aria-label="도해: Zero-Leak AI Guard v1.1.0의 0바이트 데이터 경계. 좌측 브라우저 입력창에서 detector.js(479줄)와 masker.js(166줄)가 로컬 치환을 수행하고, 가명 대응표는 chrome.storage.session 메모리에만 머문다. 외부 네트워크는 오직 Pro 라이선스 키 검증 시에만 api.polar.sh로 연결되며, 입력창 원문과 탐지 결과는 0바이트도 나가지 않는다.">
  <rect x="0" y="0" width="900" height="350" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">Zero-Leak AI Guard v1.1.0 — 브라우저 0바이트 경계와 Polar.sh 분리 구조</text>
  <rect x="26" y="58" width="560" height="264" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="44" y="86" font-size="13" font-weight="700" fill="#065f46">브라우저 로컬 영역 (입력창 원문 0바이트 외부 전송)</text>
  <rect x="44" y="106" width="164" height="90" rx="8" fill="#ffffff" stroke="#a7f3d0"/>
  <text x="56" y="130" font-size="12" font-weight="700" fill="#0f172a">content.js (439줄)</text>
  <text x="56" y="150" font-size="11" fill="#475569">4개 AI 입력창 감시</text>
  <text x="56" y="168" font-size="11" fill="#475569">Shadow DOM 배너 표시</text>
  <rect x="224" y="106" width="168" height="90" rx="8" fill="#ffffff" stroke="#a7f3d0"/>
  <text x="236" y="130" font-size="12" font-weight="700" fill="#0f172a">detector.js (479줄)</text>
  <text x="236" y="150" font-size="11" fill="#475569">13종 체크섬·문맥 탐지</text>
  <text x="236" y="168" font-size="11" fill="#475569">Pro 4종 프리셋·정규식</text>
  <rect x="408" y="106" width="160" height="90" rx="8" fill="#ffffff" stroke="#a7f3d0"/>
  <text x="420" y="130" font-size="12" font-weight="700" fill="#0f172a">masker.js (166줄)</text>
  <text x="420" y="150" font-size="11" fill="#475569">가명 치환 / 부분 마스킹</text>
  <text x="420" y="168" font-size="11" fill="#475569">세션 메모리 가명 복원</text>
  <rect x="44" y="214" width="524" height="90" rx="8" fill="#ffffff" stroke="#a7f3d0"/>
  <text x="58" y="238" font-size="12" font-weight="700" fill="#047857">chrome.storage (background.js 235줄)</text>
  <text x="58" y="260" font-size="11.5" fill="#334155">• storage.session: 가명 대응표 최대 500건 (메모리 전용, 브라우저 종료 시 소멸)</text>
  <text x="58" y="280" font-size="11.5" fill="#334155">• storage.local: 보호 건수(60일) · Pro 감사 로그 최근 500건 (원문 0건, 시각·모드·건수만)</text>

  <rect x="608" y="58" width="266" height="264" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="626" y="86" font-size="13" font-weight="700" fill="#1e40af">유일한 네트워크 출구 (Pro 전용)</text>
  <text x="626" y="114" font-size="12" fill="#334155">• src/license.js (597줄)</text>
  <text x="626" y="136" font-size="12" fill="#334155">• 엔드포인트: api.polar.sh</text>
  <text x="626" y="158" font-size="12" fill="#334155">• credentials: omit / no-referrer</text>
  <text x="626" y="180" font-size="12" fill="#334155">• 오프라인 유예 7일 · 기기 최대 3대</text>
  <rect x="626" y="214" width="230" height="90" rx="8" fill="#ffffff" stroke="#bfdbfe"/>
  <text x="640" y="238" font-size="12" font-weight="700" fill="#1d4ed8">매니페스트·소스 감사</text>
  <text x="640" y="260" font-size="11.5" fill="#475569">verify_manifest.py: 95 통과 / 0 실패</text>
  <text x="640" y="280" font-size="11.5" fill="#475569">XHR·WebSocket·eval 전부 0건</text>
</svg>
</figure>

## 최소 권한과 95개 자동 감사로 「0바이트」를 코드로 증명한다

보안 확장은 말보다 `manifest.json`의 권한 목록이 먼저 신뢰를 가른다. Zero-Leak AI Guard v1.1.0의 `permissions`는 오직 `["storage"]` 하나뿐이다. `<all_urls>`, `tabs`, `webRequest`, `clipboardRead`, `activeTab`, `cookies`, `history`는 전혀 요구하지 않는다.

실제로 오늘(12월 22일) 저장소에서 `python3 tools/verify_manifest.py`를 직접 실행해 95개 항목을 다시 확인한 결과는 **통과 95 / 실패 0**이었다. 이 감사 스크립트는 단순히 매니페스트 키만 보지 않고, `src/`와 `popup/`의 모든 JS·HTML·CSS 파일을 훑어 `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `eval`, `new Function`이 0건인지 확인하고, `fetch` 호출이 오직 `src/license.js`의 내부 요청 헬퍼 한 곳에만 존재하는지 검증한다.

```javascript
// manifest.json (v1.1.0) — 최소 권한과 CSP 고정
{
  "manifest_version": 3,
  "permissions": ["storage"],
  "host_permissions": [
    "https://chatgpt.com/*",
    "https://claude.ai/*",
    "https://gemini.google.com/*",
    "https://www.perplexity.ai/*",
    "https://api.polar.sh/*"
  ],
  "content_security_policy": {
    "extension_pages": "script-src 'self'; object-src 'self'"
  }
}
```

## Polar.sh Pro 유료화 연동과 솔직한 한계

v1.1.0에서는 **Polar.sh**를 연동해 Pro 유료 플랜(월 US$4.99 / 평생권 US$29)을 붙였다. 12월 19일 `changgi.archives.ai.kr` 도메인 DNS TXT 검증(`_polar-challenge.changgi`)과 신원·정산 계좌 심사를 마쳐 Polar 라이브 결제(`Live mode`)가 열렸고, Chrome 웹 스토어에는 v1.0.0이 게시된 상태에서 v1.1.0 초안(`kiabeiceafhgbcpaaajammnglaedepfb`)을 인앱 구매 포함으로 제출해 심사를 기다리고 있다.

설계상 솔직하게 남겨 둔 한계도 있다. 첫째, Pro 기능은 팝업 UI와 `detector.js` 엔진 이중 게이트로 제한하지만 브라우저 확장 구조상 완전한 서버 강제는 아니다(유료 가치는 라이선스 유효 시에만 열리도록 분리했다). 둘째, `license.js`(597줄)는 24시간마다 서버를 재확인하되 오프라인 환경에서는 마지막 확인일로부터 최대 7일(`grace period`)까지 Pro 상태를 유지한다. 셋째, 현재 기본 13종은 주민번호·사업자번호 등 한국 제도권 식별자에 맞춰져 있어 해외 신분증 형식은 Pro 사용자 정규식 룰로 보완해야 한다.

직원에게 "AI에 민감정보 넣지 마세요"라고 공문 한 장 돌리는 것으로는 실수를 막기 어렵다. 붙여넣기 직전 입력창 위에서 0바이트로 한 번 세워 주는 가드, 그리고 그 약속을 95개 자동 감사로 매번 확인하는 구조가 현실적인 출발점이다.

---

**참고 자료**

- [Zero-Leak AI Guard Chrome 웹 스토어 · kiabeiceafhgbcpaaajammnglaedepfb](https://chromewebstore.google.com/detail/kiabeiceafhgbcpaaajammnglaedepfb)
- [Zero-Leak AI Guard 개인정보처리방침 (v1.1.0)](https://changgi.archives.ai.kr/zero-leak/privacy.html)
- [송창기 포트폴리오 — 보안·크롬 확장 4종 아카이브](https://changgi.archives.ai.kr/)
