# 송창기 — 공식 포트폴리오 · 이력서

국가기록원 공업연구사 **송창기**의 공식 이력서·포트폴리오 웹사이트입니다.
강의 · 자문 · 개발 의뢰를 받기 위한 한 페이지 사이트이며, GitHub Pages로 배포됩니다.

- **사이트**: https://changgi.archives.ai.kr/
- **저장소**: https://github.com/changgi/changgi-portfolio
- **문의**: warpies@gmail.com
- **채널**: [GitHub](https://github.com/changgi) · [Instagram @changgisong](https://www.instagram.com/changgisong/) · [Threads @changgisong](https://www.threads.net/@changgisong)

## 구성

```
index.html                 한 페이지 사이트 (히어로 · 오늘의 실측(12.05, 저녁 실무 문서 4종·성과 요약서 .doc 포함) · 쇼케이스 3 · 전체 프로젝트 카탈로그 12종 + 라이브 상태 확인 · 메이킹 필름 · 맞춤 커리큘럼 제안기 · 의뢰 분야 4 · 경력 · 저술 · 저서·출판 원고 완고 2종 + 영문판 2종(12.05) · 아카이브 · 자료 · 증빙 · 의뢰 폼)
public-ax.html             공공AX 언컨퍼런스 UC137 발제 허브 — 발표 모드(← →) · 토론 카드 · 현장 메모 · 0바이트 QR
assets/styles.css          다크 에디토리얼 / 한지 라이트 테마 · KO/EN 표시 전환
assets/app.js              테마 · KO/EN 전환 · 맞춤 커리큘럼 제안기 · 의뢰 초안 생성/복사 · 영상 재생 · 스크롤 등장 · 카탈로그 라이브 상태 확인(방문자 브라우저가 12개 주소에 직접 요청해 HTTP 코드·Last-Modified 배포 시각 확인, GitHub API·서버 미사용)
assets/portfolio-summary.js 「📄 포트폴리오·성과 요약서(.doc)」 생성 — 12대 라이브 서비스·신간 4종·공모전/KoFIU/공공AX 지표를 A4 2쪽 Word 호환 HTML(UTF-8 BOM)로 브라우저에서 생성, 화면 언어 KO/EN 대응, 외부 전송 0건
assets/public-ax.css       발제 허브 전용 스타일 (같은 팔레트 · 발표 모드 · 인쇄)
assets/public-ax.js        발표 모드 · 섹션 이동 · 쟁점 카드 · 현장 메모 · 순수 JS QR
assets/media/making_film_web.mp4   51.6초 메이킹 필름 웹 압축본 (1280×720 H.264 · 4.4MB)
assets/송창기_포트폴리오_20261204.pdf   A4 1쪽 이력서·포트폴리오 (내려받기)
assets/img/                WebP 스크린샷 · OG 카드 · 필름 포스터(poster.webp)
assets/img/books/          저서 표지·내지 미리보기 WebP 16장 — 한국어 완고 2종(65·47쪽)과 영문판 2종(84·54쪽) 조판 PDF 캡처 · 표지 760×1216(1.6:1) · 내지 560px
CNAME                      changgi.archives.ai.kr
```

## 언어

같은 문서 안에 한국어·영어 문장을 함께 두고(`.i-ko` / `.i-en`), `html[data-lang]`에 따라 CSS로 표시만 바꿉니다.
헤더의 `KO | EN` 버튼과 `?lang=en` 딥링크가 같은 상태를 만들며, 전환할 때 네트워크 요청은 없습니다.

## 발제 허브 (`public-ax.html`)

2026-12-18 공공AX 언컨퍼런스(참가번호 UC137, `#t/56`·`#t/58`) 현장 발제용 페이지입니다.
세 기록관리 MCP의 실측 비교표, 저작권·정확성·망분리 토론 카드(현장 메모는 localStorage에만 저장),
행사장 QR 3종을 담았습니다. 발표 모드에서는 `←` `→`로 섹션을 넘기고 `P`/`Esc`로 켜고 끕니다.
QR은 외부 라이브러리 없이 페이지 안에서 SVG로 그립니다. 수치는 2026-12-04 실호출 기준입니다.

## 배포

`main` 브랜치 루트를 그대로 GitHub Pages로 올립니다(빌드 없음, 정적 파일).
`CNAME`이 커스텀 도메인을 지정하고, DNS는 `archives.ai.kr`(호스팅케이알)에서
`CNAME changgi → changgi.github.io`로 연결되어 있습니다.

수정은 `index.html`·`assets/styles.css`를 고쳐 `main`에 푸시하면 1분 안에 반영됩니다.

## 수치 표기 원칙

이 사이트의 모든 수치는 각 저장소의 테스트·측정 결과이며, 다음을 지킵니다.

- 수상·선정은 **확정된 것만** 표기하고, 접수·등록 단계는 "출품/접수"로 적습니다.
- 확인하지 못한 항목(빌더 운영 엔드포인트 발급, 언컨퍼런스 세션 편성 등)은 성과로 쓰지 않습니다.
- 개인 연락처는 이메일만 공개합니다.

## 출처

- 0바이트 하네스: `github.com/changgi/kofiu-ai-lecture-2026` — `run_all_tests.sh --fast` 362 통과/0 실패, 0B 모니터(6파일·52행·외부 전송 0B), v27 스탠드얼론 ZIP 40.9MB·2,107파일, 3기관 프리셋(금융정보분석원 52·23 / 관세청 9·3 / 공정위 10·3)
- 고문서 한 장: `github.com/changgi/archive-tools` — MCP 13도구, 문서 726건·200편·소장처 131곳, 빈칸 후보 373자리(규칙 86종), 라이브 39/39·골든 20/20·엣지 84/84
- 60만 원 크레딧: 2026-12-05 네 차례 실호출 누적 **2,268회·실패 0** — ① 배포 점검 14회·② 편 해설 470회는 10:45 실잔액 실측, ③ 도슨트 987회·④ 수업·소장처·어휘 797회는 건당 245원 추정. 집행 555,745원(92.6%) · 보존 44,255원(7.4%). 산출물 2,167건·공개 JSON 9종 2,909KB (`presentation/credit-report.html`)
- 저서·출판 원고 4종(2026-12-05): 『고문서 한 장으로 읽는 조선의 일상』 5부 20장·65쪽 A4 PDF·EPUB / 『공무원을 위한 망분리·0바이트 AI 업무 하네스』 4부 16장·47쪽 A4 PDF·EPUB, 같은 날 완역한 영문판 84쪽·54쪽 — 원고·조판 파일은 비공개 드라이브 폴더, 인용한 수치는 각 PDF와 기획서
- korea-archive-mcp: 문서고 30곳·9개국(공개 페이지 기준), 도구 20종
- 공공AX 언컨퍼런스 2026: 참가번호 UC137, 발제 주제 2건 등록(세션 편성은 12-11 발표 예정)
- Be My Agent Builder v1.0: 2026-12-04 18:05 KST 배포·운영 중 — `archive-tools-7cf830.agent.be-myagent.ai`(`/health` 무인증 200), MCP 도구 13종(읽기 전용), 대표 질의 10건 실호출 모두 성공·평균 16.7초, 공식 시연 영상 4분 14초(Google Drive 공개 링크)
- 바이브 코딩 페스타 2026: 2작품 접수(접수증 16:06·16:10) — ① `fe_1c36641e…` ② `fe_402744d1…`. 2026 비 마이 에이전트 MCP 공모전 접수번호 0381
