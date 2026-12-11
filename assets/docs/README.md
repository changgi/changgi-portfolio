# 공공AX UC137 현장 배포용 A4 핸드아웃 (2026-12-07)

행사장에서 한 장씩 나눠 드리고, 발표 뒤에 참석자가 그대로 스캔해 열 수 있게 만든 인쇄물입니다.

| 파일 | 판 | 크기 |
|---|---|---|
| `public-ax-handout-20261218.pdf` | 국문 | A4 1쪽 · 555KB |
| `public-ax-handout-20261218-en.pdf` | 영문 | A4 1쪽 · 152KB |

`public-ax.html`의 헤더·현장 자료·주소 일람 세 곳에서 내려받습니다. 화면 언어가 EN이면 영문판이 열립니다(`assets/public-ax.js`의 `syncHandout`).

## 담은 것

1. **표지** — 송창기 · 국가기록원 기록관리교육센터 공업연구사 / UC137 · 12.18(금) 13:00–18:00 · 스페이스쉐어 서울역3센터 / `#t/56`·`#t/58` 각 30분
2. **① 세 서버 한눈에** — archive-tools 13 · korea-archive-mcp 20 · archive-bm-tools 12 = **45개 도구**, 규모·검증·POST 엔드포인트
3. **② 지켜 온 네 가지** — 원문 불변 · 모르면 모른다 · 읽기 전용 · 같은 질문 같은 답, 12-05 Opus 5.5 470회 실호출
4. **③ 저작권 · 정확성 · 망분리** — 각각 ‘우리가 정한 것 / 아직 정하지 못한 것’ + 사례 셋
5. **④ 현장에서 바로** — QR 4종(발제 허브 · 1분 체험실 · 43채널 상태판 · 기준표 체험) + MCP 주소 3개
6. **숫자 띠** — 45 도구 · 28곳 ui-craft v1.2(26곳 100.0 A+) · 저서 10권 862쪽(12.11 압화 장식 재조판 · epubcheck 5.4.0 오류·경고 0) · 8개국 43채널

QR은 `segno`로 만든 SVG를 페이지 안에 심었습니다(외부 요청·이미지 파일 없음, 인쇄 해상도 무관 벡터).

## 다시 만들기

```bash
python3 -m pip install segno playwright
python3 -m playwright install chromium
python3 assets/docs/build-handout.py          # → 이 폴더의 PDF 2개 + src/ 인쇄용 HTML
```

- 내용·조판의 원본은 `build-handout.py`의 `COPY`(국문/영문)와 `CSS`입니다.
- 인쇄 CSS는 `@page { size: A4; margin: 10mm 11mm 8mm 11mm }`이고, **두 판 모두 1쪽**이어야 합니다.
  만든 뒤 쪽 수를 확인하세요:
  ```bash
  python3 -c "import pymupdf;[print(f, pymupdf.open(f).page_count) for f in ['assets/docs/public-ax-handout-20261218.pdf','assets/docs/public-ax-handout-20261218-en.pdf']]"
  ```
- 영문판은 같은 조판에서 글자만 바꾸므로 국문판보다 줄이 길어집니다. 문구를 늘리면 1쪽을 넘길 수 있습니다
  (`.lang-en` 규칙이 QR 크기·표 행간을 조금 줄여 맞춥니다).
- `src/handout-ko.html`·`src/handout-en.html`은 그대로 브라우저에서 열어 인쇄(Ctrl/Cmd+P → A4, 여백 없음)해도 같은 결과가 나옵니다.

## 수치의 출처

- 도구 수·검증: 각 저장소(2026-12-04~07). archive-bm-tools의 12번째 도구는 `bm_batch_judge`(50건 0.30초).
- ui-craft v1.2: `tools/ui-craft-harness/tests/<br>verify_all.py` 실행 결과(2026-12-07) — 전시장 28곳 전수 통과, 26곳 100.0 A+, 평균 99.5.
- 저서: 포트폴리오 `index.html#books`(5종 한·영 10권, 합계 862쪽(12.11 재조판), epubcheck 5.4.0 오류·경고 0, 권당 삽화 8점).
- 세션 시간·순서는 12.11(금) 편성 발표로 확정되므로, 확정되면 이 문서와 핸드아웃의 표지 줄을 함께 갱신합니다.

---

# 이력서 · 경력기술서 (2026-12-09)

국가기록원 인사·성과 기록(직무경력, 상훈·수상 6건, 근무성적평가 2020–2025)에 **2003년부터의 전체 경력·학력·논문 2편·강연·언론·사업 운영**과 **저서 특별전(5종 10권 862쪽)** 을 더한 판입니다. 두 문서 머리에 사이트의 흑백 프로필(`../img/profile-bw.webp`)을 넣었습니다. 「기록융합 강연회」(2024.5~9, 5회)와 RMS 실습교구 대학 개방·대학(원)생 실습(3기 54명 — 1기 8·2기 32·3기 14)은 **직접 기획·운영 총괄**로 적었습니다.

| 파일 | 내용 | 크기 |
|---|---|---|
| `../송창기_이력서_20261210.pdf` | 이력서 A4 **1쪽** — 흑백 프로필·한 줄 소개·지표 6개·경력·상훈·학력·저서·연도별 성과·역량·검증 띠 | 1p |
| `../docs/song-changgi-resume-20261210-en.pdf` | 같은 판 영문 | 1p |
| `../송창기_포트폴리오_20261204.pdf` | 옛 링크 호환용 — 위 이력서와 같은 파일(바이트 동일) | 1p |
| `송창기_경력기술서_20261210.pdf` | 경력기술서 A4 **4쪽** — 1쪽: 인적사항(흑백 프로필)·요약·국가기록원 8자리·상훈·숫자 6개·역량·검증 띠 / 2쪽: 전체 경력 2003~·학력·논문·강연·언론·사업 운영 / 3쪽: 저서 특별전·연도별 성과·지금 만드는 것 | 3p |
| `song-changgi-career-record-20261210-en.pdf` | 같은 판 영문 | 4p |
| `송창기_경력기술서_20261210.doc` · `song-changgi-career-record-20261210-en.doc` | 워드에서 고쳐 쓰는 판(Word HTML · UTF-8 BOM · 글자 편집용 — 프로필 사진은 PDF 판에) | 약 22KB |

## 다시 만들기

```bash
python3 assets/docs/build-resume.py     # 6개 파일을 한 번에 다시 만든다
```

- 내용과 조판의 원본은 `build-resume.py`의 `TIMELINE`·`AWARDS`·`YEARS`·`CTX`·`BOOKS`·`KPIS`와 `build_onepage()`·`build_career()`입니다.
- 머리 프로필은 `../img/profile-bw.webp`(빌더가 290dpi JPEG로 줄여 넣음)입니다. .doc은 Word HTML이라 그림을 품지 못해(Word는 WebP·data URI를 읽지 않음) 글자만 두고, 사진이 필요하면 `../img/profile-bw.jpg`를 문서에 끌어다 놓습니다.
- 빌더가 만든 뒤 스스로 잰다 — 글자 상자가 여백을 넘거나 상자끼리 겹치면 `문제 n`으로 보고한다(현재 0).
- 내부 공문서 번호·민원인 실명·시스템 접속정보는 넣지 않는다. 기관·건수·기간·정량 지표만 싣는다.
