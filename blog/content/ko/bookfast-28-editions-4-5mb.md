---
title: "책 16종 28판 2,751쪽, 서버리스 응답 4.5MB 아래로 어떻게 눌렀나?"
slug: bookfast-28-editions-4-5mb
lang: ko
date: 2026-12-28
category: architecture
summary: "출간한 책 16종 28판(2,751쪽)을 BookFast 전자책 스토어에 올렸다. 원본 EPUB·PDF 292.5MB를 47.1MB로 눌러 최대 파일을 EPUB 2.87MB·PDF 1.23MB로 내렸다. 목차 518개 절과 1장 도입부, 10쪽 미리보기는 자동으로 뽑았다. 라이브 200과 390px 가로 넘침 0을 확인했고 전체 다운로드는 401과 402로 막았다."
dek: "파일 56개 45.0MiB는 250MB 함수 번들 안에 들어간다. 그래도 하나하나가 4.5MB 응답 한도 아래여야 함수가 직접 내려준다. EPUB 이미지 재압축과 PDF 72 dpi 재작성, 제목·목차 추출, 권한 게이트를 한 번에 적었다."
tags: ["BookFast", "EPUB", "PyMuPDF", "Vercel", "Field-to-Product"]
og: /blog/og/bookfast-editions-ko.png
pair: /blog/en/posts/bookfast-28-editions-4-5mb.html
brief:
  question: "책 28판 292.5MB를 서버리스 함수가 내려주려면 파일을 얼마나 줄여야 하나?"
  answer: "EPUB은 이미지를 JPEG로 다시 눌러 113.9MB에서 29.4MB로, PDF는 72 dpi로 다시 써서 178.6MB에서 17.8MB로 줄였다. 최대 파일은 EPUB 2.87MB·PDF 1.23MB로 4.5MB 한도 아래다."
  audience:
    - "전자책·PDF를 유료로 내려주는 다운로드 API를 만드는 개발자"
    - "서버리스 함수 응답 4.5MB 한도에 파일을 맞춰야 하는 엔지니어"
    - "EPUB 목차·미리보기·맛보기 본문을 자동으로 뽑으려는 출판 실무자"
  layers:
    - "1층 — 250MB 번들 대신 4.5MB 응답"
    - "2층 — EPUB·PDF 압축과 401/402 게이트"
    - "3층 — 목차·도입부 추출과 라이브 점검"
---

12월 28일 아침 BookFast(bookfast.archives.ai.kr)에 책이 16종 28판으로 늘었다. 12월 27일 오전에 마친 프로젝트 네 갈래 신간 4종 8판을 더한 숫자다. 판을 모두 합하면 2,751쪽이고, 원본 EPUB과 PDF를 그대로 더하면 292.5MB다.

이 파일들은 서버리스 함수 번들 안에 들어 있다. 어제 MusicFast에서 4.9GB 음원을 250MB 함수 번들 밖 Storage로 옮긴 것과 반대 선택인데, 56개 파일 45.0MiB가 250MB 한도 아래라서 굳이 밖으로 보낼 이유가 없었다. 대신 다른 한도가 걸렸다. Vercel 함수 응답 본문 4.5MB다. 함수가 파일을 직접 돌려주려면 판본마다 이 숫자 아래로 내려와야 했다.

## 250MB 번들이 아니라 응답 본문 4.5MB에서 막힌다

BookFast의 다운로드 라우트는 `/api/download/[id]` 하나다. `next.config.ts`의 `outputFileTracingIncludes`가 `private-books/`의 EPUB 28개와 PDF 28개를 이 라우트에 함께 묶는다. 합계 47.1MB라 함수 크기 한도 250MB의 5분의 1도 되지 않는다. 번들 문제는 없었다.

한도는 응답 쪽에 있었다. Vercel은 스트리밍하지 않는 함수 응답 본문을 4.5MB로 제한한다. 원본 28판을 보면 EPUB은 113.9MB, PDF는 178.6MB였고, 가장 큰 EPUB은 13.81MB, 가장 큰 PDF는 22.92MB였다. 28판 가운데 4.5MB를 넘는 파일이 EPUB 9개, PDF 14개다. 어제 MusicFast에서 4.5MiB를 넘는 곡 46개를 다른 길로 보내느니 전곡을 같은 302 경로로 보낸 것처럼, 여기서는 파일 자체를 줄이는 길을 택했다.

| 자산 | 파일 수 | 합계 | 최소~최대 | 어디에 |
|---|---:|---:|---:|---|
| 원본 EPUB (압축 전) | 28 | 113.9 MB | 0.24–13.81 MB | 출판 패키지 |
| 원본 PDF (압축 전) | 28 | 178.6 MB | 0.28–22.92 MB | 출판 패키지 |
| 압축 EPUB | 28 | 29.4 MB | 0.11–2.87 MB | `private-books/` (함수 번들) |
| 압축 PDF | 28 | 17.8 MB | 0.24–1.23 MB | `private-books/` (함수 번들) |
| 미리보기 PDF (10쪽) | 28 | 5,178,387 B | 43,143–359,070 B | `public/previews/` (공개) |
| 도서별 OG 카드 | 16 | 50,030–92,823 B | 1200×630 | `public/og/books/` (공개) |

합계 292.5MB가 47.1MB가 됐다. 원본의 16.1%다. EPUB은 25.8%, PDF는 9.9%로 남았다.

## EPUB은 그림을 다시 JPEG로 굽고 참조를 고친다

EPUB은 zip이다. 부피의 대부분은 안에 든 PNG 그림이다. 압축 함수는 이미지 항목을 꺼내 JPEG 품질 72, 긴 변 1100px 아래로 다시 굽는다. 투명 채널이 있으면 흰 배경 위에 합쳐 RGB로 만든다. 확장자가 `.png`에서 `.jpg`로 바뀌면 컨테이너 안의 참조도 같이 바뀌어야 한다.

`xhtml`·`html`·`htm`·`opf`·`ncx`·`css`·`svg` 파일을 하나씩 열어 바뀐 파일 이름을 문자열 치환한 뒤 OPF의 `<item media-type="image/png">`도 `image/jpeg`로 고친다. 그다음 zip을 다시 쓴다. `mimetype`은 압축하지 않는 첫 항목으로 두고 나머지는 deflate 9로 묶는다. EPUB 규격이 요구하는 순서라서 이 순서를 지키지 않으면 epubcheck가 첫 줄에서 막는다.

<!--code:deliverables/bookfast/_work/prep_content.py · compress_epub-->
```python
# 1) 이미지 → JPEG (긴 변 1100px, quality 72)
if name.lower().endswith(IMAGE_EXT):
    im = Image.open(io.BytesIO(raw)); im.load()
    jpeg = _jpeg_bytes(im)
    if len(jpeg) < len(raw) or name.lower().endswith(".png"):
        new_name = re.sub(r"\.(png|jpe?g|webp|gif)$", ".jpg", name, flags=re.I)
        new_raw = jpeg
# 2) 텍스트 참조 → 바뀐 파일 이름 (+ OPF media-type)
for old, new in renames.items():
    txt = txt.replace(old, new)
if name.lower().endswith(".opf"):
    txt = re.sub(r"<item\b[^>]*>", fix_item, txt)   # media-type="image/jpeg"
# 3) mimetype은 압축 없이 첫 항목, 나머지는 deflate 9
```

이 과정으로 EPUB 28판이 113.9MB에서 29.4MB로 줄었다. 판본 하나당 평균 4.1MB에서 1.05MB가 됐다. 압축 결과는 12월 26일 20판이 epubcheck에서 0 fatals·0 errors·0 warnings·0 infos를 기록했다. 12월 28일 신간 8판은 같은 파이프라인을 탔고, 이 8판의 epubcheck 재검 기록은 아직 없다.

<figure>
<img src="/blog/assets/2026-12-28/bookfast-compress-ko-1228.png" alt="표 캡처: BookFast 압축 전후. 12-pressed-leaves-ko EPUB 7.73 MB에서 0.88 MB, PDF 22.92 MB에서 0.59 MB. 15-ai-media-studio-602-ko EPUB 13.81 MB에서 2.87 MB, PDF 13.75 MB에서 1.17 MB. 06-vibe-coding-ko PDF 14.00 MB에서 1.08 MB. 01-aim-mv-production-ko PDF 8.00 MB에서 1.23 MB. 13-shipfast-4-platforms-ko EPUB 9.45 MB에서 1.49 MB. 10-harness-7tools-en EPUB 0.28 MB에서 0.11 MB, PDF 0.28 MB에서 0.24 MB. 28판 합계 EPUB 113.9 MB에서 29.4 MB, PDF 178.6 MB에서 17.8 MB. 최대 EPUB 2.87 MB, 최대 PDF 1.23 MB, 28/28 통과." width="820" height="453" loading="lazy" decoding="async">
<figcaption>그림 1. 판본별 압축 전후. 가장 큰 감소는 12-pressed-leaves-ko PDF의 22.92MB에서 0.59MB다.</figcaption>
</figure>

## PDF 22.92MB는 0.59MB가 됐다

PDF은 PyMuPDF의 `rewrite_images`로 안에 든 사진을 다시 인코딩한다. 기준 해상도가 90 dpi를 넘는 그림은 72 dpi로 낮추고 JPEG 품질 65로 굽는다. 저장할 때 `garbage=4, deflate=True, clean=True`를 주어 안 쓰는 객체까지 걷어낸다. 이 과정을 거친 PDF 28판이 178.6MB에서 17.8MB로 줄었다. 10분의 1이다.

결과가 4,300,000바이트를 넘으면 한 번 더 돌린다. 문턱을 60 dpi로 낮추고 목표를 56 dpi, 품질 50으로 다시 굽는다. 그래도 넘으면 `assert`로 멈춘다. 상한을 4.5MB가 아니라 4.3MB로 잡은 건 헤더와 여유를 남기려는 것이다.

<!--code:deliverables/bookfast/_work/prep_content.py · compress_pdf-->
```python
MAX_BYTES = 4_300_000  # Vercel serverless response body limit is 4.5 MB

doc.rewrite_images(dpi_threshold=90, dpi_target=72, quality=65, lossy=True, lossless=True)
doc.save(dst, garbage=4, deflate=True, clean=True)
if out > MAX_BYTES:  # 2차: 56 dpi · q50
    doc.rewrite_images(dpi_threshold=60, dpi_target=56, quality=50, lossy=True, lossless=True)
assert out <= MAX_BYTES, f"{dst.name} still {out} bytes (> {MAX_BYTES})"
```

압축 후 가장 큰 PDF는 01-aim-mv-production-ko의 1.23MB이고 가장 큰 EPUB은 15-ai-media-studio-602-ko의 2.87MB다. 원본에서 가장 컸던 12-pressed-leaves-ko PDF는 22.92MB에서 0.59MB가 됐다. 그림이 많던 책일수록 줄어든 폭이 컸다.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="도해: BookFast 압축 파이프라인. 원본 EPUB 113.9MB와 원본 PDF 178.6MB가 두 갈래로 나뉜다. EPUB은 이미지 JPEG q72 최대 1100px로 다시 굽고 참조와 media-type을 고쳐 deflate 9로 다시 묶는다. PDF는 PyMuPDF rewrite_images로 72 dpi q65로 다시 쓰고 4.3MB를 넘으면 56 dpi q50으로 한 번 더 돌린다. 결과물 56파일 47.1MB는 함수 번들 안 private-books에 들어가고, /api/download/[id]가 401 비로그인, 402 잠금, 200 첨부파일로 응답한다. 응답 본문 한도 4.5MB, 최대 EPUB 2.87MB, 최대 PDF 1.23MB.">
  <rect x="0" y="0" width="900" height="430" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">292.5MB를 47.1MB로 — 파일마다 4.5MB 응답 한도 아래로</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">BookFast 2026-12-28 · prep_content.py · 16종 28판 2,751쪽 · 최대 EPUB 2.87MB · 최대 PDF 1.23MB</text>

  <rect x="16" y="76" width="190" height="150" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="30" y="100" font-size="12.5" font-weight="700" fill="#0f172a">원본 패키지 28판</text>
  <text x="30" y="122" font-size="11" fill="#334155">EPUB 113.9 MB</text>
  <text x="30" y="142" font-size="11" fill="#334155">최대 13.81 MB</text>
  <text x="30" y="166" font-size="11" fill="#334155">PDF 178.6 MB</text>
  <text x="30" y="186" font-size="11" fill="#334155">최대 22.92 MB</text>
  <text x="30" y="210" font-size="10.5" fill="#64748b">합계 292.5 MB</text>

  <line x1="206" y1="120" x2="250" y2="120" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr1228a)"/>
  <line x1="206" y1="180" x2="250" y2="290" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr1228a)"/>

  <rect x="252" y="76" width="330" height="100" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="266" y="98" font-size="12.5" font-weight="700" fill="#0f766e">EPUB · compress_epub</text>
  <text x="266" y="118" font-size="11" fill="#0f172a">이미지 → JPEG q72 · 긴 변 1100px · 흰 배경 합성</text>
  <text x="266" y="137" font-size="11" fill="#0f172a">xhtml·opf·css 참조 치환 · media-type → image/jpeg</text>
  <text x="266" y="156" font-size="11" fill="#0f172a">mimetype 무압축 첫 항목 · deflate 9</text>
  <text x="266" y="170" font-size="10.5" fill="#64748b">113.9 → 29.4 MB (25.8%)</text>

  <rect x="252" y="240" width="330" height="100" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="266" y="262" font-size="12.5" font-weight="700" fill="#0f766e">PDF · compress_pdf (PyMuPDF)</text>
  <text x="266" y="282" font-size="11" fill="#0f172a">rewrite_images 90→72 dpi · q65 · garbage=4 deflate clean</text>
  <text x="266" y="301" font-size="11" fill="#0f172a">4.3MB 초과 → 2차 60→56 dpi · q50</text>
  <text x="266" y="320" font-size="11" fill="#0f172a">assert bytes ≤ 4,300,000</text>
  <text x="266" y="334" font-size="10.5" fill="#64748b">178.6 → 17.8 MB (9.9%)</text>

  <line x1="582" y1="126" x2="626" y2="126" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228a)"/>
  <line x1="582" y1="290" x2="626" y2="220" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228a)"/>

  <rect x="628" y="86" width="256" height="120" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="642" y="108" font-size="12.5" font-weight="700" fill="#0f172a">private-books · 함수 번들</text>
  <text x="642" y="130" font-size="11" fill="#334155">56파일 · 47.1 MB (45.0 MiB)</text>
  <text x="642" y="150" font-size="11" fill="#334155">EPUB 28 · PDF 28</text>
  <text x="642" y="170" font-size="11" fill="#334155">250MB 번들 한도 아래</text>
  <text x="642" y="192" font-size="10.5" fill="#64748b">outputFileTracingIncludes</text>

  <rect x="628" y="226" width="256" height="112" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="642" y="248" font-size="12.5" font-weight="700" fill="#b45309">/api/download/[id]</text>
  <text x="642" y="268" font-size="11" fill="#0f172a">401 비로그인 · 402 잠금</text>
  <text x="642" y="286" font-size="11" fill="#0f172a">200 attachment · EPUB / PDF</text>
  <text x="642" y="304" font-size="11" fill="#0f172a">book_log_download 기록</text>
  <text x="642" y="324" font-size="10.5" fill="#64748b">응답 본문 한도 4.5 MB</text>

  <rect x="16" y="356" width="868" height="58" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="378" font-size="11.5" fill="#0f172a">압축 전 292.5 MB → 후 47.1 MB (16.1%) · EPUB 최대 2.87 MB · PDF 최대 1.23 MB · 미리보기 10쪽 28파일 5.18 MB</text>
  <text x="30" y="400" font-size="10.5" fill="#64748b">출처: deliverables/bookfast/app/src/data/catalog.json · _work/content_report.json (2026-12-28 07:57:57 KST) · Vercel Functions Limits</text>
  <defs>
    <marker id="arr1228a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>그림 2. 압축 파이프라인. EPUB은 안의 그림을, PDF는 쪽 안의 사진을 다시 굽는다. 결과물은 함수 번들에 들어가고 게이트를 지나야 내려온다.</figcaption>
</figure>

## 미리보기 10쪽은 공개, 전체 파일은 401과 402 뒤에 있다

미리보기는 압축한 PDF에서 첫 10쪽을 떼어 만든다. `public/previews/`에 두어 로그인 없이 열린다. 28파일 합계 5,178,387바이트이고 가장 작은 파일이 43,143바이트, 가장 큰 파일이 359,070바이트다. 책 상세 페이지에는 국문과 English 미리보기 PDF 링크가 나란히 걸린다.

전체 파일은 `/api/download/[id]?lang=ko&format=epub`로만 받는다. 라우트는 먼저 세션 쿠키로 사용자를 확인하고 `isBookEntitled()`로 권한을 본다. 로그인하지 않았으면 401, 로그인했지만 책을 해제하지 않았으면 402다. 권한이 있으면 EPUB이면 `application/epub+zip`, PDF이면 `application/pdf`로 응답하고 파일 이름은 RFC 5987 방식으로 한글 그대로 싣는다. 다운로드는 `book_log_download`로 남는다.

잠금 해제는 책 한 권에 50코인이다. 100코인 $4.99, 300코인+30 $12.99, 700코인+140 $24.99, 30일 패스 $9.99, 365일 패스 $49.99가 Polar에 붙어 있다. 패스가 끝나면 패스로 열었던 책은 다시 잠긴다. 코인으로 직접 해제한 책은 남는다. 이 규칙은 지갑 RPC 안에 있다. 12월 26일 DB 롤백 스모크 11단계가 기대값과 일치했다.

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

라이브 `bookfast.archives.ai.kr`는 12월 28일 09:16 KST에 `/` 200(103,234 B), `/books/13-shipfast-4-platforms` 200(86,615 B), `/og.jpg` 200(81,173 B, 1200×630), `/og/books/13-shipfast-4-platforms.jpg` 200(78,495 B, 1200×630), `/previews/13-shipfast-4-platforms-ko-sample.pdf` 200(295,280 B)를 돌려줬다. `/api/health`는 `{"status":"ok","service":"bookfast","version":"0.1.0","supabase":true,"admin":true,"polar":true,"webhook":true}`였다.
</aside>

## 목차는 EPUB의 nav에서, 1장 도입부는 쪽 모양 통계로 찾는다

책 상세 페이지에 들어가는 글은 두 곳에서 뽑는다. 목차는 EPUB에서, 맛보기 본문은 PDF에서 나온다. 원본 파일마다 구조가 달라도 같은 규칙으로 동작해야 했다.

목차는 EPUB 3의 `nav.xhtml`에서 `epub:type="toc"`인 `<nav>`의 첫 `<ol>` 아래 `<li>` 항목을 위에서부터 읽는다. 판본마다 7개에서 29개 절이 나왔고 28판을 합하면 518개, 평균 18.5개다. 절이 아예 없거나 0개인 판본은 없었다.

맛보기 본문은 더 손이 갔다. 첫 문단(`excerpt`)은 목차를 지난 첫 본문 쪽에서 520자 안팎을 자른다. 목차 쪽을 찾는 단서는 쪽 모양이다. 줄의 10줄 이상이 1~3자리 숫자로 끝나고 글자가 120자를 넘으면 목차로 본다. 판권면은 `ISBN`·`발행일`·`All rights reserved` 표지로 건너뛴다. 1장 도입부(`sample`)는 다시 760자를 목표로 잡는다. 쪽 글의 첫머리가 `1장`·`제1장`·`Chapter 1`인 쪽을 찾아 다음 쪽 한 장까지 붙인다. 결과는 28판 모두 361자에서 760자 사이이고, 500자에 못 미치는 판본이 2개다.

<!--code:deliverables/bookfast/_work/prep_content.py · _toc_last_index-->
```python
def _page_stats(page) -> tuple[str, int]:
    lines = [l.strip() for l in page.get_text().splitlines() if l.strip()]
    endnum = sum(1 for l in lines if re.search(r"\d{1,3}$", l))   # 숫자로 끝나는 줄
    return " ".join(page.get_text().split()), endnum

# 목차 쪽: 줄의 10줄 이상이 쪽 번호로 끝나고 글자가 120자 넘게 찬 쪽
if ("차례" in head or "Contents" in head) or (endnum >= 10 and len(flat) > 120):
    toc_last = i
```

<figure>
<img src="/blog/assets/2026-12-28/bookfast-toc-ko-1228.png" alt="화면 캡처: BookFast 책 상세의 이 책의 차례. 국문 목차 15개 절 92쪽 A5 148×210mm와 English 목차 15개 절 84쪽 6×9 in 152×228mm가 나란히 있고, 01 이 책을 30초에 판단하는 법부터 15 부록 C Polar 상품 22종 가격표까지 두 언어 목차가 보인다. 각 목차 아래에 국문 미리보기 PDF 10쪽 무료로 보기와 English 미리보기 PDF 10쪽 무료로 보기 링크가 있다." width="772" height="908" loading="lazy" decoding="async">
<figcaption>그림 3. 책 상세 페이지의 목차(라이브, 2026-12-28 09:20 KST). EPUB nav에서 뽑은 절 제목이 국문·영문 판본별로 나란히 선다.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 380" role="img" aria-label="도해: 한 판본에서 뽑는 네 가지. EPUB 28판의 nav.xhtml에서 목차 518개 절(판본당 7~29개, 평균 18.5)을 읽는다. PDF 28판은 쪽 모양 통계로 목차 쪽(줄 끝 숫자 10줄 이상, 120자 초과)을 찾아 첫 본문 쪽에서 excerpt 520자를, 1장 패턴 쪽에서 sample 361~760자를 뽑는다. 압축 PDF의 첫 10쪽은 미리보기 28파일 5.18MB로 공개된다. 네 결과는 catalog.json을 거쳐 책 상세의 이 책의 차례, 첫 문단, 1장 도입부, 미리보기 PDF로 나온다.">
  <rect x="0" y="0" width="900" height="380" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">한 판본에서 네 가지를 뽑는다 — EPUB은 목차, PDF는 맛보기와 미리보기</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">BookFast prep_content.py · 2026-12-28 · catalog.json 필드 toc · excerpt · sample · preview</text>

  <rect x="16" y="72" width="270" height="58" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="30" y="94" font-size="12.5" font-weight="700" fill="#0f766e">EPUB 28판 · nav.xhtml</text>
  <text x="30" y="113" font-size="11" fill="#0f172a">epub:type=toc → 첫 ol → li 텍스트</text>

  <line x1="151" y1="130" x2="151" y2="152" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228c)"/>

  <rect x="16" y="154" width="270" height="82" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="30" y="176" font-size="12.5" font-weight="700" fill="#0f172a">목차 518개 절</text>
  <text x="30" y="196" font-size="11" fill="#334155">판본당 7–29개 · 평균 18.5 · 빈 판본 0</text>
  <text x="30" y="220" font-size="11" fill="#0f766e">책 상세 · 이 책의 차례</text>

  <rect x="315" y="72" width="270" height="58" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="329" y="94" font-size="12.5" font-weight="700" fill="#0f766e">PDF 28판 · 쪽 모양 통계</text>
  <text x="329" y="113" font-size="11" fill="#0f172a">줄 끝 숫자 ≥10줄 &amp; 120자↑ = 목차 쪽</text>

  <line x1="450" y1="130" x2="450" y2="152" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228c)"/>

  <rect x="315" y="154" width="270" height="74" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="329" y="176" font-size="12.5" font-weight="700" fill="#0f172a">첫 본문 쪽 → excerpt 520자</text>
  <text x="329" y="196" font-size="11" fill="#334155">ISBN·발행일 쪽은 건너뛴다</text>
  <text x="329" y="218" font-size="11" fill="#0f766e">책 상세 · 첫 문단</text>

  <rect x="315" y="238" width="270" height="74" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="329" y="260" font-size="12.5" font-weight="700" fill="#0f172a">1장 패턴 쪽 → sample 361–760자</text>
  <text x="329" y="280" font-size="11" fill="#334155">Chapter 1 첫머리 쪽 + 다음 쪽</text>
  <text x="329" y="302" font-size="11" fill="#0f766e">책 상세 · 1장 도입부</text>

  <rect x="614" y="72" width="270" height="58" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="628" y="94" font-size="12.5" font-weight="700" fill="#0f766e">압축 PDF 28판 · 첫 10쪽</text>
  <text x="628" y="113" font-size="11" fill="#0f172a">미리보기는 압축본에서 잘라 낸다</text>

  <line x1="749" y1="130" x2="749" y2="152" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228c)"/>

  <rect x="614" y="154" width="270" height="74" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="628" y="176" font-size="12.5" font-weight="700" fill="#0f172a">미리보기 28파일 5.18 MB</text>
  <text x="628" y="196" font-size="11" fill="#334155">43,143–359,070 B · 로그인 없이 공개</text>
  <text x="628" y="218" font-size="11" fill="#0f766e">public/previews/ · 무료로 보기</text>

  <rect x="614" y="238" width="270" height="74" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="628" y="260" font-size="12.5" font-weight="700" fill="#0f172a">catalog.json</text>
  <text x="628" y="280" font-size="11" fill="#334155">toc · excerpt · sample · preview</text>
  <text x="628" y="302" font-size="11" fill="#64748b">책 상세 렌더의 입력</text>

  <rect x="16" y="326" width="868" height="42" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="352" font-size="11.5" fill="#0f172a">출처: deliverables/bookfast/app/src/data/catalog.json · 28판 재집계(2026-12-28 09:16 KST) · preview 28파일 5,178,387 B</text>
  <defs>
    <marker id="arr1228c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>그림 4. 목차와 맛보기를 어디서 뽑는지. EPUB은 nav를 읽고 PDF는 쪽 모양과 첫머리 패턴으로 찾는다.</figcaption>
</figure>

## 16종 28판이 한 화면에 서고 OG 카드도 1200×630이다

카탈로그는 16종이고 판본은 28개(국문 16, English 12)다. 분야는 성능 벤치마크 3, AI·클라우드 3, 개발 실무 3, 문학·에세이 2, AI 영상 제작 2, AI 도구 실무 1로 나뉜다. 쪽수는 61쪽에서 179쪽 사이이고 합계가 2,751쪽이다. 신간 4종은 하루 만에 유료 AI 플랫폼 4개를 런칭하는 법(92쪽·84쪽), 심사 기준 5개, 에이전트 10개(85쪽·86쪽), 혼자서 602곡, 26편의 릴스를 만든 AI 스튜디오(110쪽·102쪽), 혼자서 262개 저장소, 247개 서비스를 돌리는 법(76쪽·78쪽)이다.

공유 카드는 두 층이다. 사이트 대표 이미지 `/og.jpg`(1200×630, 81,173 B)에 최신 커버 네 장이 들어가고, 도서별 카드 16장이 `/og/books/<id>.jpg`로 있다. 16장 크기는 50,030–92,823 B이고 모두 1200×630이다. 책 상세의 `generateMetadata`가 도서별 카드와 canonical, `twitter:card=summary_large_image`를 붙인다.

| 검사 | 결과 |
|---|---|
| 라이브 4면 390×844 · 1280×900 | `/` `/books` `/books/13-…` `/pricing` 모두 scrollWidth = clientWidth, 콘솔 오류 0 |
| 책 상세 필수 문구 | "이 책의 차례" 있음 · "1장 도입부" 있음 · 미리보기 PDF 링크 6개 |
| 사이트 현황 문구 | "16종 28판" 6회 · "2,751쪽" 6회 |
| 빌드 기록(12-28 08:10) | `vitest run` 43/43 · `tsc --noEmit` 0 · `eslint .` 0 · 정적 페이지 33개 |
| 보안 스캔(08:12:16, NextSAST v7.1) | CRITICAL 0 · HIGH 0 · MEDIUM 0 · LOW 0 · 커밋 `11472d68` |
| 커밋·배포 | GitHub `main` `11472d6` · Vercel `bookfast-605o4ir5t-…` READY |

<figure>
<img src="/blog/assets/2026-12-28/bookfast-live-ko-1228.png" alt="터미널 캡처: BookFast 라이브 점검. /api/health는 status ok service bookfast version 0.1.0에 supabase admin polar webhook 모두 true. / 200 103,234 B, /books/13-shipfast-4-platforms 200 86,615 B, /og.jpg 200 81,173 B 1200×630, /og/books/13-shipfast-4-platforms.jpg 200 78,495 B 1200×630, /previews/13-shipfast-4-platforms-ko-sample.pdf 200 295,280 B. catalog.json 집계 books 16 editions 28 ko 16 en 12 pages 2,751, toc 518 entries 7~29 per edition mean 18.5, sample 361~760 chars, previews 28 files 5,178,387 B, private-books 56 files 45.0 MiB, epub max 2.87 MB, pdf max 1.23 MB, og/books 16 files. Playwright 390×844와 1280×900에서 네 면 scrollWidth와 clientWidth가 같고 콘솔 오류 0." width="820" height="551" loading="lazy" decoding="async">
<figcaption>그림 5. 2026-12-28 09:16 KST에 라이브에서 직접 잰 값과 catalog.json 재집계.</figcaption>
</figure>

책을 완성된 문서로 두면 끝난다. 스토어에 올리는 순간 상품이 된다. 목록과 표지, 목차, 맛보기, 미리보기 PDF, 공유 카드, 잠금과 다운로드 기록이 붙어야 판매 단위가 된다. 이번 라운드가 채운 자리가 앞의 다섯이고, 잠금과 기록은 12월 26~27일에 붙어 있었다. Field-to-Product라는 채용 키워드로 보면 "출판 파이프라인을 상품의 다운로드 게이트까지 잇는 일"에 해당한다.

## 확인한 것과 확인하지 못한 것

오늘 09:16 KST에 라이브 HTTP와 응답 크기, `/api/health`, 그리고 Playwright Chromium으로 네 면의 390px·1280px 가로 폭과 콘솔 오류를 직접 쟀다. `catalog.json`에서 16종 28판 2,751쪽, 목차 518개 절, 도입부 글자 수, 미리보기 28파일 5,178,387바이트, 도서별 OG 16장을 다시 집계했다.

`vitest run` 43/43과 `tsc`·`eslint` 0, NextSAST 0건은 08:10~08:12 배포 기록의 값이다. 이 작업 사본에는 `node_modules`가 없어 오늘 다시 돌리지 않았다. 실결제는 아직 0건이라 실제 카드 결제 뒤 코인 지급은 실측하지 않았다. 서명 웹훅 왕복과 DB 롤백 스모크 11단계로 지급 로직만 확인한 상태다. GitHub와 Vercel의 자동 배포는 연결되어 있지 않아 배포는 CLI로 올린다.

---

**참고 자료**

- 영문판 — 16 Titles, 28 Editions, 2,751 Pages: How Do 292.5 MB of Books Fit Under a 4.5 MB Response Cap?: https://changgi.archives.ai.kr/blog/en/posts/bookfast-28-editions-4-5mb.html
- BookFast 라이브 — https://bookfast.archives.ai.kr
- Vercel Functions Limits (함수 번들 250 MB · 응답 본문 4.5 MB): https://vercel.com/docs/functions/limitations
- PyMuPDF Documentation — Document.rewrite_images: https://pymupdf.readthedocs.io/en/latest/document.html
- EPUB 3.3 — Navigation Document (nav): https://www.w3.org/TR/epub-33/#sec-nav
- 지난 글 — 1,117곡 4.9GB를 서버리스에 넣을 수 없다면, 음원을 어디에 둬야 하나?: https://changgi.archives.ai.kr/blog/posts/musicfast-signed-url-1117.html
