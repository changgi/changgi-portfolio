---
title: "앞표지는 넣었다는데, 부크크는 왜 '로고 누락'이라고 했을까?"
slug: bookk-cover-page-raster-300dpi
lang: ko
date: 2026-12-30
category: architecture
summary: "부크크의 판권지 수정 요청에 맞춰 ISBN을 채운 EPUB을 보냈더니 13시간 만에 '원고 1페이지에 앞표지 파일이 누락됐다'는 답이 왔다. 부크크의 앞표지.pdf는 1600×2560 내장 JPEG 위에 BOOKK 벡터 로고 7개를 겹쳐 그린 파일이었다. 내장 JPEG만 뽑아 비교한 탓에 로고 빠진 옛 표지가 남았고, PDF 1쪽 전체를 300dpi PNG(2481×3508)로 렌더해 cover.png에 넣은 수정본(2,749,529B)을 epubcheck 5.4.0 0/0/0/0으로 통과시켜 12월 30일 06:56:49 KST에 다시 보냈다."
dek: "PDF 한 장에는 내장 이미지와 벡터 두 층이 겹쳐 있다. 이미지 추출로 비교하면 벡터가 사라진다. 같은 EPUB이 epubcheck를 통과하고도 반려된 까닭은 검사기가 무엇을 비교하느냐에 있었다."
tags: ["EPUB", "PDF", "부크크", "출판", "Auditability"]
og: /blog/og/bookk-cover-ko.png
pair: /blog/en/posts/bookk-cover-page-raster-300dpi.html
brief:
  question: "EPUB 1페이지에 앞표지를 넣었다고 했는데 부크크가 '앞표지 누락'이라며 반려한 이유는?"
  answer: "앞표지.pdf는 내장 JPEG 1600×2560 위에 BOOKK 벡터 로고 7개를 겹쳐 그린 파일이었다. 내장 JPEG만 비교해 로고 빠진 옛 표지가 남았고, 1쪽 전체를 300dpi PNG(2481×3508)로 넣어 다시 보냈다."
  audience:
    - "EPUB·PDF를 납품하며 출판사 검수를 받는 개발자"
    - "PDF에서 이미지·벡터·텍스트 층을 다루는 도구 제작자"
    - "자동 검사가 무엇을 비교하는지 점검하려는 QA 엔지니어"
  layers:
    - "1층 — PDF에 겹친 이미지와 벡터"
    - "2층 — 내장 JPEG만 비교한 검사"
    - "3층 — 300dpi 래스터와 재회신"
---

12월 29일 오전 10시 48분, 부크크로 전자책 원고 한 부를 보냈다. 전날 받은 판권지 수정 요청에 맞춰 ISBN을 채우고 앞표지를 맨 앞 페이지에 둔 EPUB이었다. 13시간 뒤인 오후 5시 21분, 답장이 이렇게 돌아왔다. "보내주신 원고 1페이지에 당사에서 보내드린 앞표지파일이 누락된 것으로 확인됩니다."

1페이지에는 앞표지가 분명히 있었다. 원인은 EPUB이 아니라 부크크가 보내온 `앞표지.pdf`에 있었다. 그 PDF 한 장에는 이미지와 벡터 두 층이 겹쳐 있었고, 나는 그중 한 층만 보고 "이미 같은 표지"라고 판단했다.

이 글은 사흘 사이에 오간 세 통의 메일에서 무엇을 놓쳤는지, PDF의 어느 층이 사라졌는지, 그리고 같은 EPUB이 epubcheck를 통과하고도 반려된 까닭을 적는다.

## 회신 13시간 만에 돌아온 '앞표지 누락'

12월 28일 오후 5시 56분, 부크크 원고검수팀이 `[판권지수정요청]` 메일을 보냈다. 발행일을 2026년 12월 28일로, ISBN을 `979-11-12-42720-5`로, 저작권 표시를 `ⓒ 송창기 2026`으로 고치고 첨부한 앞표지 파일을 원고 맨 앞에 넣으라는 요청이었다.

> * 첨부된 '앞표지' 파일은 맨앞에 넣어주시고
> * 원고의 판권지 정보는 아래와 같이 수정 해주시기 바랍니다.
>   발행 → 2026년 12월 28일 / ISBN → 979-11-12-42720-5 / ⓒ → 송창기 2026

12월 29일 오전 10시 48분 36초에 판권지와 메타데이터를 고친 EPUB을 같은 스레드에 붙여 회신했다. 크기 2,036,290바이트, sha256 `d4a32600cca3…`, ZIP 엔트리 56개. `epubcheck 5.4.0`은 `0 fatals / 0 errors / 0 warnings / 0 infos`로 통과했다. 앞표지는 이미 `OEBPS/images/cover.png`(1600×2560, 113,713바이트)에 있었고, 커버 페이지 `OEBPS/text/cover.xhtml`(558바이트)이 책의 첫 항목이었다.

그리고 오후 5시 21분 4초, 반려 답장이 왔다.

> 보내주신 원고 1페이지에 당사에서 보내드린 앞표지파일이 누락된 것으로 확인됩니다. 앞표지에 로고작업하여 첨부드린 파일이오니 각 도서 원고 1페이지에 보내드린 앞표지 파일 삽입하여 다시 보내주시기 바랍니다.

첨부된 `앞표지.pdf`는 218,268바이트, sha256 `da3475c7ad59…`였다. 12월 28일 첨부와 바이트까지 같은 파일이다. 내가 오전에 본 표지와 부크크가 오후에 말한 표지는 서로 다른 파일이 아니었다. 같은 파일에서 어느 층을 보느냐가 달랐다.

## 앞표지.pdf에는 JPEG와 벡터가 겹쳐 있었다

다음 날 아침 PDF를 열어 페이지를 세었다. 1쪽, 크기는 595.28×841.89포인트로 A4다. 내장 이미지는 하나다. 1600×2560, JPEG(DCTDecode), 스트림 207,718바이트.

그 위에 그리기 명령이 한 겹 더 얹혀 있었다. 벡터 패스 7개, 선분 90개다. 위치는 가로 263.8~344.0포인트, 세로 800.1~813.5포인트로 페이지 아래쪽 가운데다. 모두 짙은 검정 한 가지 색으로 채워져 있고 글자는 0자다. 이 7개 패스가 BOOKK 글자 다섯 개와 연필 마크, 밑줄 하나를 이룬다. 로고가 글자로 적혀 있지 않고 도형으로 그려져 있어 텍스트 추출로도 잡히지 않는다.

PDF는 페이지에 그리는 순서를 그대로 저장한다. 먼저 A4를 덮는 JPEG을 그리고, 그 위에 벡터 7개를 덮어 그린다. 화면에서는 "BOOKK" 로고가 찍힌 표지 한 장이다. 그러나 `get_images()`나 `extract_image()`로 내장 이미지만 뽑으면 첫 번째 층, 즉 로고가 빠진 JPEG만 나온다.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="도해: 앞표지.pdf 1쪽은 A4 크기 595.28×841.89포인트에 내장 JPEG 1600×2560(DCTDecode, 207,718바이트)을 깔고, 그 위에 BOOKK 로고 벡터 패스 7개(선분 90개, 가로 263.8~344.0포인트, 세로 800.1~813.5포인트, 텍스트 0자)를 덮어 그린 파일이다. 12월 29일 비교는 extract_image로 내장 JPEG만 뽑아 cover.png와 픽셀을 맞댔고 평균 차 0.39/255, 10 초과 0.9%라서 같다고 판정했다. 12월 30일 조치는 get_pixmap(dpi=300)으로 1쪽 전체를 2481×3508 PNG로 렌더한 것이다.">
  <rect x="0" y="0" width="900" height="430" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">앞표지.pdf 1쪽 — 내장 JPEG 위에 벡터 로고 7개가 덮여 있다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">218,268 B · 1쪽 · 595.28×841.89 pt (A4) · 내장 이미지 1 · 벡터 패스 7 · 텍스트 0자</text>

  <rect x="24" y="72" width="200" height="286" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <rect x="32" y="80" width="184" height="270" rx="2" fill="#cbd5e1"/>
  <text x="124" y="206" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">내장 JPEG</text>
  <text x="124" y="224" font-size="10.5" fill="#334155" text-anchor="middle">1600×2560 · DCTDecode</text>
  <text x="124" y="240" font-size="10.5" fill="#334155" text-anchor="middle">207,718 B</text>
  <rect x="100" y="320" width="48" height="16" rx="2" fill="#231f20"/>
  <text x="124" y="332" font-size="8.5" font-weight="700" fill="#f1f5f9" text-anchor="middle">BOOKK</text>
  <text x="24" y="378" font-size="10.5" fill="#475569">PDF 1쪽 렌더 = 두 층을 합친 그림</text>
  <text x="24" y="394" font-size="10" fill="#64748b">벡터 위치 x 263.8–344.0 pt · y 800.1–813.5 pt</text>

  <line x1="224" y1="240" x2="262" y2="240" stroke="#475569" stroke-width="1.4"/>
  <polygon points="262,234 272,240 262,246" fill="#475569"/>

  <rect x="276" y="72" width="600" height="58" rx="9" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="290" y="94" font-size="12" font-weight="700" fill="#0f766e">③ 페이지 렌더 (get_pixmap dpi=300)</text>
  <text x="290" y="112" font-size="11" fill="#0f172a">두 층을 합친 2481×3508 RGB → PNG 846,200 B</text>
  <text x="700" y="104" font-size="10.5" fill="#64748b">12-30 대조 대상</text>

  <rect x="276" y="138" width="600" height="54" rx="9" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="290" y="160" font-size="12" font-weight="700" fill="#b45309">② 벡터 로고 7 paths · 90 segments</text>
  <text x="290" y="178" font-size="11" fill="#0f172a">BOOKK 글자 5 + 연필 + 밑줄 · 면 #231F20 · text 0자 · 추출해도 안 보임</text>

  <rect x="276" y="200" width="600" height="54" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="290" y="222" font-size="12" font-weight="700" fill="#0f172a">① 내장 JPEG 1600×2560</text>
  <text x="290" y="240" font-size="11" fill="#0f172a">extract_image로 나오는 층 · 207,718 B</text>
  <text x="700" y="232" font-size="10.5" fill="#64748b">12-29 대조 대상</text>

  <rect x="276" y="274" width="292" height="84" rx="9" fill="#fff7ed" stroke="#b45309"/>
  <text x="290" y="296" font-size="11.5" font-weight="700" fill="#b45309">12-29 비교: 내장 JPEG만</text>
  <text x="290" y="314" font-size="10.5" fill="#0f172a">cover.png와 평균 차 0.39/255</text>
  <text x="290" y="330" font-size="10.5" fill="#0f172a">10 초과 0.9% → "같음"</text>
  <text x="290" y="347" font-size="10.5" fill="#b45309">→ 로고 빠진 옛 표지가 그대로 남음</text>

  <rect x="584" y="274" width="292" height="84" rx="9" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="598" y="296" font-size="11.5" font-weight="700" fill="#0f766e">12-30 조치: 1쪽 전체 렌더</text>
  <text x="598" y="314" font-size="10.5" fill="#0f172a">get_pixmap(dpi=300) → 2481×3508</text>
  <text x="598" y="330" font-size="10.5" fill="#0f172a">cover.png 113,713 → 846,200 B</text>
  <text x="598" y="347" font-size="10.5" fill="#0f766e">→ 바뀐 엔트리 2/56 · 나머지 바이트 동일</text>

  <text x="24" y="416" font-size="10" fill="#64748b">출처: deliverables/bookk-757966-20261229/README.md · 2026-12-30 08:43 KST 재측정 (work/blog-1230/measure.py)</text>
</svg>
<figcaption>그림 1. PDF 1쪽은 두 층으로 그려진다. 내장 이미지만 뽑으면 위에 덮어 그린 BOOKK 로고가 사라진다.</figcaption>
</figure>

## 내장 JPEG만 뽑아 비교하면 로고가 사라진다

12월 29일 오전, 나는 두 표지가 같은지 확인하려고 `앞표지.pdf`에서 내장 JPEG을 뽑아 기존 `cover.png`와 픽셀을 맞댔다. 평균 절대 차이는 0.39/255였고, 10을 넘게 다른 픽셀은 0.9%였다. JPEG 압축 오차 범위라며 표지를 그대로 두고 ISBN만 고쳐 보냈다.

비교 자체는 틀리지 않았다. 틀린 것은 비교한 대상이었다. 내가 비교한 것은 "PDF 안에 들어 있는 이미지"였고, 부크크가 요구한 것은 "PDF 1쪽이 인쇄될 때 보이는 그림"이었다. 두 대상은 로고 7개 패스만큼 달랐다.

평가(Evals)의 말로 하면 이 검사는 미탐(false negative)이다. 확인해야 할 차이, 그러니까 로고 누락이 있었는데 "같음"으로 지나갔다. 반대로 부크크의 반려 문구도 정확하지만은 않다. 표지는 있었고 로고 층만 빠져 있었다. 같은 파일을 두고 한쪽은 "넣었다", 다른 쪽은 "누락됐다"고 말한 까닭은 간단하다. 둘 다 자기가 비교한 층만 보고 판정했다.

검사가 무엇을 비교하는지 기록하지 않으면 통과와 반려는 대상의 이름만큼 쉽게 갈린다.

## 1쪽 전체를 300dpi PNG로 굽고 여백을 없앴다

조치는 단순했다. 내장 이미지를 뽑는 대신 PDF 1쪽 전체를 300dpi로 렌더링했다. PyMuPDF의 `get_pixmap(dpi=300, colorspace=csRGB, alpha=False)`가 그린 결과는 2481×3508 RGB다. A4 595.28×841.89포인트를 300dpi로 계산하면 2480.3×3507.9픽셀이라 2481×3508이 나온다. 이 이미지를 PNG(optimize=True)로 저장하니 846,200바이트였다. 원래 `cover.png`(113,713바이트)의 7.4배다.

표지 페이지에도 한 줄을 더했다. 기존 `cover.xhtml`은 본문 CSS의 `body{margin:0 5%}`를 물려받아 표지 좌우에 흰 여백이 생기고 있었다. `<head>` 끝에 `<style type="text/css">body{margin:0;padding:0;}</style>`를 한 줄 넣어 표지가 페이지에 꽉 차게 했다. `cover.xhtml`은 558바이트에서 614바이트로 56바이트 늘었다.

<!--code:work/bookk-757966-20261230/build_fixed.py · 1쪽 전체를 300dpi로 렌더-->
```python
doc = pymupdf.open(PDF)
assert len(doc) == 1
page = doc[0]
assert len(page.get_drawings()) == 7        # BOOKK 벡터 패스 7개
pix = page.get_pixmap(dpi=300, colorspace=pymupdf.csRGB, alpha=False)
img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
assert img.size == (2481, 3508)
img.save(COVER_PNG, optimize=True)           # 846,200 B
```

새 EPUB에서 바뀐 엔트리는 56개 중 2개뿐이다. `OEBPS/images/cover.png`와 `OEBPS/text/cover.xhtml`다. 나머지 54개는 12월 29일 회신본과 바이트가 같다. 파일 크기는 2,036,290바이트에서 2,749,529바이트(2.62MiB)가 됐고, 부크크 전자책 상한 20MB 아래다. sha256은 `912293cf821b…30fbd`다. `mimetype`이 첫 항목에 무압축으로 들어가고 `testzip()`이 None인 것도 그대로다.

<figure>
<img src="/blog/assets/2026-12-30/bookk-logo-crop-prev.png" alt="렌더 비교 캡처: 12월 29일 회신본 cover.png의 아래쪽 가운데를 잘라 확대한 그림. 짙은 검정 배경만 보이고 BOOKK 로고는 없다." width="672" height="153" loading="lazy" decoding="async">
<figcaption>그림 2. 12월 29일 회신본의 아래쪽 가운데. BOOKK 로고가 빠진 옛 표지다.</figcaption>
</figure>

<figure>
<img src="/blog/assets/2026-12-30/bookk-logo-crop-new.png" alt="렌더 비교 캡처: 12월 30일 수정본 cover.png의 같은 위치를 잘라 확대한 그림. 짙은 검정 배경 위에 BOOKK 글자와 연필 마크 로고가 보인다." width="820" height="166" loading="lazy" decoding="async">
<figcaption>그림 3. 12월 30일 수정본의 같은 자리. PDF 1쪽을 300dpi로 렌더하니 BOOKK 로고가 들어왔다.</figcaption>
</figure>

## epubcheck 0/0/0/0은 구조를 본다

새 EPUB도 `epubcheck 5.4.0`에서 `0 fatals / 0 errors / 0 warnings / 0 infos`로 통과했다. 그런데 12월 29일 회신본도 같은 `0/0/0/0`이었고, 반려됐다. epubcheck는 컨테이너와 OPF, 스파인, 매니페스트, XHTML, 내부 링크 같은 패키지 구조를 검사한다. 1페이지 표지에 부크크 로고가 보이는지는 검사 항목에 없다. 구조 검사 통과는 내용이 요구와 맞다는 뜻까지 담지 못한다.

epubcheck 출력에서도 한 가지를 새로 봤다. 기본 실행으로 돌리면 `[Fatal Error] control.xml` 줄이 수백 개 찍혔다. Java `user.home`가 `?`라서 `/workspace/?/.xmlresolver.org/cache/control.xml`이라는 깨진 캐시 파일을 읽은 탓이었다. `-Duser.home=/tmp/xr-home-757966`를 주면 잡음이 사라지고 위 네 줄만 남는다. 같은 EPUB을 같은 epubcheck로 돌렸는데 실행 환경에 따라 오류 줄 수가 달라진 것이다. 자동 검사의 출력도 어떤 환경에서 돌렸는지와 함께 읽어야 한다.

<figure>
<svg viewBox="0 0 900 260" role="img" aria-label="도해: 세 통의 메일과 재회신 시간선. 12월 28일 17시 56분 부크크 판권지 수정요청, 16시간 52분 뒤인 12월 29일 10시 48분 36초 ISBN 회신본(2,036,290바이트, sha256 d4a32600cca3), 6시간 32분 뒤인 17시 21분 4초 반려(앞표지 파일 누락, 앞표지.pdf 218,268바이트, sha256 da3475c7ad59), 13시간 36분 뒤인 12월 30일 06시 56분 49초 재회신(2,749,529바이트, sha256 912293cf821b, epubcheck 0/0/0/0). 두 첨부 PDF는 바이트까지 같은 파일이다.">
  <rect x="0" y="0" width="900" height="260" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">메일 네 통, 13시간 36분 만에 원인을 찾아 다시 보냈다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">Gmail thread 1a2ba643266128fd · 모든 시각 KST · 12-28 첨부와 12-29 첨부는 218,268 B · sha256 da3475c7…로 같은 파일</text>

  <line x1="70" y1="140" x2="840" y2="140" stroke="#475569" stroke-width="2"/>

  <circle cx="110" cy="140" r="8" fill="#64748b"/>
  <text x="110" y="120" font-size="10.5" fill="#64748b" text-anchor="middle">12-28 17:56:55</text>
  <text x="110" y="168" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">판권지 수정요청</text>
  <text x="110" y="186" font-size="10.5" fill="#334155" text-anchor="middle">ISBN 979-11-12-42720-5</text>
  <text x="110" y="202" font-size="10.5" fill="#334155" text-anchor="middle">앞표지.pdf 첨부</text>

  <rect x="177" y="126" width="76" height="20" rx="10" fill="#e2e8f0"/>
  <text x="215" y="140" font-size="10.5" fill="#334155" text-anchor="middle">16h 52m</text>

  <circle cx="340" cy="140" r="8" fill="#0f766e"/>
  <text x="340" y="120" font-size="10.5" fill="#0f766e" text-anchor="middle">12-29 10:48:36</text>
  <text x="340" y="168" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">회신 ① ISBN 수정본</text>
  <text x="340" y="186" font-size="10.5" fill="#334155" text-anchor="middle">2,036,290 B · 엔트리 56</text>
  <text x="340" y="202" font-size="10.5" fill="#334155" text-anchor="middle">epubcheck 0/0/0/0 · d4a32600…</text>

  <rect x="407" y="126" width="66" height="20" rx="10" fill="#e2e8f0"/>
  <text x="440" y="140" font-size="10.5" fill="#334155" text-anchor="middle">6h 32m</text>

  <circle cx="570" cy="140" r="8" fill="#b45309"/>
  <text x="570" y="120" font-size="10.5" fill="#b45309" text-anchor="middle">12-29 17:21:04</text>
  <text x="570" y="168" font-size="11.5" font-weight="700" fill="#b45309" text-anchor="middle">반려: 앞표지 파일 누락</text>
  <text x="570" y="186" font-size="10.5" fill="#334155" text-anchor="middle">앞표지.pdf 다시 첨부</text>
  <text x="570" y="202" font-size="10.5" fill="#334155" text-anchor="middle">218,268 B · da3475c7… (같은 파일)</text>

  <rect x="637" y="126" width="106" height="20" rx="10" fill="#e2e8f0"/>
  <text x="690" y="140" font-size="10.5" fill="#334155" text-anchor="middle">13h 35m 45s</text>

  <circle cx="800" cy="140" r="8" fill="#0f766e"/>
  <text x="800" y="120" font-size="10.5" fill="#0f766e" text-anchor="middle">12-30 06:56:49</text>
  <text x="800" y="168" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="middle">회신 ② 앞표지 삽입본</text>
  <text x="800" y="186" font-size="10.5" fill="#334155" text-anchor="middle">2,749,529 B · 엔트리 56</text>
  <text x="800" y="202" font-size="10.5" fill="#334155" text-anchor="middle">epubcheck 0/0/0/0 · 912293cf…</text>

  <text x="24" y="244" font-size="10" fill="#64748b">출처: deliverables/bookk-757966-20261229/README.md · Gmail 스레드 1a2ba643266128fd (메시지 1a2bbde03dad5596 · 1a2bf7c2ec036f78 · 1a2c0e38f5e7434b · 1a2c3ce57152aa43)</text>
</svg>
<figcaption>그림 4. 세 통의 메일과 재회신. 반려 메일에 다시 첨부된 PDF는 12월 28일 첨부와 바이트까지 같았다.</figcaption>
</figure>

## 다음에 표지를 대조할 때 남기는 다섯 줄

이번 일에서 다시 쓰게 될 순서를 적어 둔다.

1. 첨부 파일의 바이트 수와 sha256을 기록한다. 12월 28일과 29일 첨부는 218,268바이트, `da3475c7…`로 같았다.
2. PDF는 내장 이미지 추출이 아니라 페이지 렌더로 대조한다. 300dpi에서 2481×3508이 나오는지가 크기 검산이 된다.
3. 벡터와 텍스트 층을 센다. 이 PDF는 `get_drawings()` 7개, `get_text()` 0자다. 로고가 도형이면 텍스트 검사는 공백으로 지나간다.
4. EPUB은 바뀐 엔트리를 센다. 2/56, 나머지 54개는 바이트가 같다.
5. 검사 출력에는 무엇을 어떤 조건에서 비교했는지 함께 적는다. `epubcheck 0/0/0/0`만으로는 이번 반려를 막지 못했다.

Auditability의 말로는 해시·크기·엔트리 수·검사 출력 네 가지를 함께 남기는 일이 이번 회차의 결론이다. 다음에 같은 표지를 받으면 페이지 렌더부터 뜬다.

## 확인한 값과 남은 것

| 항목 | 12-29 회신본 | 12-30 회신본 |
|---|---|---|
| 파일 크기 | 2,036,290 B | 2,749,529 B (2.62 MiB) |
| sha256 앞 12자 | `d4a32600cca3` | `912293cf821b` |
| ZIP 엔트리 | 56개 | 56개, 바뀐 것 2개 |
| cover.png | 1600×2560 · 113,713 B | 2481×3508 · 846,200 B |
| cover.xhtml | 558 B | 614 B (+56 B) |
| epubcheck 5.4.0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| 판권지 ISBN | 979-11-12-42720-5 | 그대로 |

<figure>
<img src="/blog/assets/2026-12-30/bookk-cover-ko-1230.png" alt="터미널 캡처: 2026년 12월 30일 08시 43분 KST에 다시 잰 값. 앞표지.pdf 218,268바이트 sha256 da3475c7ad59…. 1쪽 595.28×841.89포인트. 이미지 1개 JPEG 1600×2560 207,718바이트. 벡터 7 paths 90 segments x 263.8~344.0포인트 y 800.1~813.5포인트. text 0자. 내장 JPEG와 12-29 cover.png 평균 차 0.39/255, 10 초과 0.9%. EPUB 12-29 2,036,290바이트 엔트리 56 cover.png 1600×2560 113,713바이트 cover.xhtml 558바이트. EPUB 12-30 2,749,529바이트 엔트리 56 cover.png 2481×3508 846,200바이트 cover.xhtml 614바이트. 바뀐 엔트리 2/56. sha256 912293cf821bc0abaabed81ea418d0072e89364b0fe0461a907b635478c30fbd. epubcheck 5.4.0 Validating using EPUB version 2.0.1 rules. No errors or warnings detected. Messages: 0 fatals / 0 errors / 0 warnings / 0 infos. EPUBCheck completed exit 0." width="820" height="530" loading="lazy" decoding="async">
<figcaption>그림 5. 2026-12-30 08:43 KST 직접 다시 잰 값. 12월 29일 회신본도 epubcheck 0/0/0/0으로 통과했는데 반려됐다.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

2026년 12월 30일 08:43 KST에 `work/blog-1230/measure.py`로 파일을 다시 읽어 확인했다. `앞표지.pdf` 218,268바이트(sha256 `da3475c7…9170`), 1쪽 595.28×841.89포인트, 내장 JPEG 1600×2560, 벡터 패스 7개(90선분), 텍스트 0자. 12월 29일 회신본 2,036,290바이트(엔트리 56, `cover.png` 1600×2560 113,713바이트), 12월 30일 회신본 2,749,529바이트(엔트리 56, `cover.png` 2481×3508 846,200바이트, 바뀐 엔트리 2개). `epubcheck 5.4.0` 재실행 결과 `0 fatals / 0 errors / 0 warnings / 0 infos`, 종료 코드 0. 발송은 12월 30일 06:56:49 KST, Gmail 메시지 ID `1a2c3ce57152aa43`.

</aside>

재심사 결과는 글을 쓰는 시점까지 확인 전이다. 보낸 메일의 첨부를 다시 내려받아 sha256이 `912293cf…30fbd`로 로컬 파일과 같은 것까지는 확인했다. 수정본과 미리보기는 Google Drive `deliverables/bookk-757966-20261230`에도 올려 두었다.

---

**참고 자료**

- 영문판 — The Front Cover Was in the EPUB. Why Did the Review Say It Was Missing?: https://changgi.archives.ai.kr/blog/en/posts/bookk-cover-page-raster-300dpi.html
- 지난 글 — 책 16종 28판 2,751쪽, 서버리스 응답 4.5MB 아래로 어떻게 눌렀나? (BookFast): https://changgi.archives.ai.kr/blog/posts/bookfast-28-editions-4-5mb.html
- W3C EPUBCheck 저장소: https://github.com/w3c/epubcheck
- W3C EPUB 3.3 명세: https://www.w3.org/TR/epub-33/
- PyMuPDF Page 문서(get_pixmap·get_drawings·extract_image): https://pymupdf.readthedocs.io/en/latest/page.html
