---
title: "39쪽이 전부 200인데 내 감사기는 깨진 링크 4개라고 했다"
slug: audit-found-my-checker
lang: ko
date: 2026-12-17
category: architecture
summary: "사이트맵 39쪽을 전수 감사했더니 모두 HTTP 200이었고, 공유 카드도 39개 전부 살아 있었다. 그런데 같은 실행이 깨진 링크 4개를 보고했다. 그 4건은 내 감사기가 만든 오탐이었고, 어제 고친 공유 카드 404 6건은 빌드 검사가 구조적으로 볼 수 없는 자리에 있었다."
dek: "감사 결과가 0건일 때가 가장 위험하다. 오늘은 4건이 나왔고 4건 모두 내 쪽 실수였다. 경로 인코딩 하나를 빠뜨리면 검사기는 없는 고장을 만들고, href만 보는 빌드는 있는 고장을 놓친다. 두 방향을 같이 재야 감사가 감사가 된다."
tags: ["Auditability", "Observability", "LinkCheck", "OG이미지", "사이트운영"]
og: /blog/og/audit-check-ko.png
pair: /blog/en/posts/audit-found-my-checker.html
brief:
  question: "우리 사이트를 매일 전수 감사하면 깨진 것은 정말 0건일까?"
  answer: "사이트맵 39쪽과 공유 카드 39개는 오늘 모두 HTTP 200이었다. 감사기가 보고한 깨진 링크 4건은 한글 경로를 인코딩하지 않은 내 실수였고, 어제 고친 공유 카드 404 6건은 빌드 검사가 보지 않는 자리에 있었다."
  audience:
    - "자체 사이트를 정적 페이지로 운영하는 개발자"
    - "공유 카드·메타데이터까지 검수해야 하는 콘텐츠 담당"
    - "검사 결과를 근거로 보고하는 실무자"
  layers:
    - "1층 — 39쪽 상태"
    - "2층 — 오탐 4건"
    - "3층 — 놓친 404"
---

어제 저녁 공유 카드 404 6건을 고쳤다. 카드 경로가 실제 파일명과 달랐고, 빌드는 그 사실을 3주 동안 몰랐다.

오늘 아침 사이트 전체를 다시 쟀다. 사이트맵 39쪽이 전부 HTTP 200이었고, 공유 카드 39개도 모두 살아 있었다.

그런데 같은 실행이 깨진 링크 4개를 보고했다. 확인해 보니 4건 모두 내 감사기가 만든 고장이었다.

## 전수 감사는 네 층을 따로 잰다

200으로 열린 페이지라도 온전하지 않을 수 있다. 오늘 감사는 네 층을 따로 쟀다.

| 층 | 무엇을 재나 | 오늘 결과 |
|---|---|---|
| URL 상태 | 사이트맵에 실린 39개 주소의 HTTP 코드 | 39/39 200 |
| 내부 링크 | 페이지가 가리키는 같은 사이트 경로 66개 | 4건 보고 → 재확인 0건 |
| 공유 카드 | `og:image` 39개가 실제 파일인지 | 39/39 200 |
| 화면 | 1440·390 두 폭의 넘침·콘솔 오류·h1 | 넘침 0 · h1 하나 |

층을 나누는 이유는 실패 방식이 다르기 때문이다. 상태 코드는 서버가 답하고, 링크와 카드는 파일 시스템이 답하고, 화면은 브라우저가 답한다. 한 층이 초록이어도 다른 층은 빨강일 수 있다.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="도해: 전수 감사의 네 층. URL 상태는 서버가, 내부 링크와 공유 카드는 파일 시스템이, 화면은 브라우저가 답한다. 아래쪽에 각 층이 볼 수 없는 것을 적었다. 상태 코드는 카드 파일의 존재를 모르고, 링크 검사는 og:image 메타 태그를 읽지 않는다.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">한 층이 초록이어도 다른 층은 빨강일 수 있다</text>

  <rect x="26" y="58" width="196" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="124" y="84" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">1. URL 상태</text>
  <text x="124" y="106" font-size="10" fill="#475569" text-anchor="middle">서버가 답한다</text>
  <text x="124" y="128" font-size="11" font-weight="700" fill="#166534" text-anchor="middle">39/39 200</text>

  <rect x="242" y="58" width="196" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="340" y="84" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">2. 내부 링크</text>
  <text x="340" y="106" font-size="10" fill="#475569" text-anchor="middle">파일 시스템이 답한다</text>
  <text x="340" y="128" font-size="11" font-weight="700" fill="#b45309" text-anchor="middle">보고 4 → 실제 0</text>

  <rect x="458" y="58" width="196" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="556" y="84" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">3. 공유 카드</text>
  <text x="556" y="106" font-size="10" fill="#475569" text-anchor="middle">메타 태그가 답한다</text>
  <text x="556" y="128" font-size="11" font-weight="700" fill="#166534" text-anchor="middle">39/39 200</text>

  <rect x="674" y="58" width="200" height="96" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="774" y="84" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">4. 화면</text>
  <text x="774" y="106" font-size="10" fill="#475569" text-anchor="middle">브라우저가 답한다</text>
  <text x="774" y="128" font-size="11" font-weight="700" fill="#166534" text-anchor="middle">넘침 0 · h1 1</text>

  <rect x="26" y="180" width="420" height="186" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="44" y="206" font-size="12" font-weight="700" fill="#7f1d1d">이 층들이 보지 못하는 것</text>
  <text x="44" y="234" font-size="11" fill="#7f1d1d">· 상태 200은 카드 파일을 확인하지 않는다</text>
  <text x="44" y="258" font-size="11" fill="#7f1d1d">· 빌드 검사는 href 만 보고 src·og:image 는 안 본다</text>
  <text x="44" y="282" font-size="11" fill="#7f1d1d">· 화면 검사는 파일이 없어도 통과한다</text>
  <text x="44" y="306" font-size="11" fill="#7f1d1d">· 링크 검사는 인코딩을 모르면 오탐을 만든다</text>
  <text x="44" y="338" font-size="10" fill="#991b1b">어제의 404 6건이 이 틈에서 3주를 살았다</text>

  <rect x="466" y="180" width="408" height="186" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="484" y="206" font-size="12" font-weight="700" fill="#14532d">틈을 메우는 방법</text>
  <text x="484" y="234" font-size="11" fill="#14532d">1. 본문의 src·메타 content 도 대상에 넣는다</text>
  <text x="484" y="258" font-size="11" fill="#14532d">2. 경로를 항상 인코딩해 요청한다</text>
  <text x="484" y="282" font-size="11" fill="#14532d">3. status 0 은 '없음'과 '못 물어봄'을 나눈다</text>
  <text x="484" y="306" font-size="11" fill="#14532d">4. 0건이 나온 날에 감사기 자신을 시험한다</text>
  <text x="484" y="338" font-size="10" fill="#166534">고장을 만드는 쪽과 놓치는 쪽을 같이 잰다</text>
</svg>
<figcaption>상태 코드·파일 시스템·브라우저가 각각 답하는 층을 나눠 잰다. 오탐은 아래쪽 틈에서 생기고, 미탐도 같은 틈에서 생긴다.</figcaption>
</figure>

## 39쪽이 모두 200으로 돌아왔다

감사는 사이트맵에서 시작했다. 사이트맵이 200으로 열렸고 URL 39개를 돌려줬다.

39쪽을 차례로 열어 상태 코드, 응답 크기, h1 수, `og:image`, 이미지 수, 링크 수를 기록했다. 결과는 39/39 200이었다. 가장 느린 응답은 326ms였고, 나머지는 대부분 100~200ms 구간에 있었다.

<figure>
<img src="../assets/2026-12-17/audit-links.png" alt="터미널 화면: 사이트맵 39쪽 전수 감사 출력의 마지막 부분. 페이지들이 200으로 열리고 h1=1, og=200으로 찍히며, 그 아래 빨간색으로 깨진 링크 4건이 표시되고 마지막 줄에 페이지 200 39/39, 내부 링크 66개, 깨진 링크 4개로 요약된다." width="820" height="259" loading="lazy" decoding="async">
<figcaption>39쪽은 전부 200인데 마지막 줄이 깨진 링크 4개를 보고한다. 이 그림이 이 글의 출발점이다.</figcaption>
</figure>

첫 페이지인 포털 첫 화면에는 이미지 306개와 링크 906개가 걸려 있다. 그중 같은 사이트를 가리키는 고유 경로는 66개였다.

39쪽을 차례로 여는 데 걸린 요청 시간을 더하면 2.4초였다. 한 번에 하나씩 불렀고, 가장 느린 쪽은 포털 첫 화면의 326ms였다.

## 다섯째 층은 이미지 대체 텍스트였다

감사에 이미지 개수를 세는 칸을 넣었더니 507개가 나왔다. 그중 268개에 `alt`가 없었다.

- 포털 첫 화면 242개 — 프로젝트 스크린숏 카드
- 전시장 페이지 15개 — 책 표지
- 갤러리 페이지 10개 — 자격 배지
- 아키텍처 페이지 한 곳 — `alt=""` 빈 값

빈 `alt` 가 항상 잘못은 아니다. 장식용 이미지에는 화면 낭독기가 읽지 않도록 비워 두는 것이 맞다. 그래서 이 268건은 결함 판정이 아니라 확인 대기 목록이다. 확인이 끝나기 전에는 「0건」이라고 쓰지 않는다.

## 4건은 검사기가 만든 고장이었다

깨진 링크로 보고된 4건은 모두 한글 파일명 경로였다. 이력서와 경력기술서 PDF, DOC 파일이다.

같은 4개 경로를 퍼센트 인코딩해서 다시 요청하니 4건 모두 200이었다. 크기도 정상이었고 해시도 나왔다.

문제는 내 감사기가 경로를 인코딩하지 않고 요청한 데 있었다. 라이브러리가 예외를 던졌고, 나는 그 예외를 상태 코드 0으로 적은 뒤 「깨진 링크」로 셌다.

<figure>
<img src="../assets/2026-12-17/audit-recheck.png" alt="터미널 화면: 같은 네 개 경로를 퍼센트 인코딩해 다시 요청한 출력. 네 줄 모두 200으로 시작하고 파일 크기와 sha256 앞 12자리가 찍힌다. 이력서 PDF 두 개는 크기 123786바이트와 해시 3cb473756a5a로 같다." width="820" height="155" loading="lazy" decoding="async">
<figcaption>같은 4개 경로를 인코딩해 다시 부르면 모두 200이다. 아래 두 줄은 해시가 같다.</figcaption>
</figure>

상태 0은 두 가지 뜻을 함께 담고 있었다. 서버가 「없다」고 답한 경우와, 내가 「물어보지 못한」 경우다. 둘을 한 칸에 넣는 순간 감사는 거짓말을 시작한다.

## 초록 게이트가 공유 카드 404를 놓친 이유

어제 고친 결함은 반대 방향이었다. 빌드는 초록이었고 카드는 404였다.

`build_blog.py`의 검증 함수는 페이지의 `href`만 훑는다. 링크가 실제 파일을 가리키는지 본다. 그런데 공유 카드는 `<meta property="og:image" content="...">`에 들어 있다. `href` 자리에 `content`가 들어 있다.

검사 대상에 없으니 3주 동안 아무 일도 일어나지 않았다. 카드 경로 6개를 실제 파일명으로 고친 커밋은 어제 것이다. 오늘 감사에서 `og:image` 39개가 처음으로 전부 200으로 확인됐다.

## 이름만 최신인 파일

재확인 출력에서 눈에 걸린 것이 하나 더 있었다. 날짜만 다른 이력서 PDF 두 개가 같은 해시를 가졌다.

- `이력서_20261215.pdf` — 123,786바이트, sha256 `3cb473756a5a…`
- `이력서_20261216.pdf` — 123,786바이트, 같은 해시

이름이 하루 뒤를 가리키지만 바이트는 같다. 파일명은 최신성을 보장하지 않는다. 전수 감사가 파일 내용까지 비교하지 않으면 이 사실은 드러나지 않는다.

이 사본을 지우는 일은 이 글에서 하지 않았다. 공개 주소가 걸려 있어 링크를 확인한 뒤에 손대야 한다.

## 감사에도 오탐과 미탐이 있다

오늘 감사는 오탐 4건을 냈다. 같은 감사는 미탐도 하나 갖고 있다. `src`와 메타 태그를 아직 검사하지 않으므로, 어제 고친 카드 404와 같은 결함이 다시 생기면 또 놓친다.

고치는 일은 검사 대상을 넓히는 것에서 시작한다. `href`만 모으던 자리에 `src`와 `og:image`를 넣는다. 경로를 인코딩하고 상태 0을 별도 칸으로 분리한다.

<!--code:scripts/audit.py-->
```python
def get(url, timeout=25):
    try:
        with urllib.request.urlopen(Request(url, headers=UA), timeout=timeout) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, b""            # 서버가 답했다: 404·403
    except Exception as e:
        return "unreached", str(e)    # 물어보지 못했다: 인코딩·DNS·타임아웃

path = urllib.parse.quote(raw_path)   # 한글 경로는 항상 인코딩해서 부른다
status, body = get(SITE + path)
if status == "unreached":
    report("확인 불가", path)          # 깨진 링크로 세지 않는다
elif status != 200:
    report("깨짐", path)
```

이 20줄이 오늘의 오탐 4건을 0건으로 만든다. 「확인 불가」는 보고서에 따로 남는다. 다음 감사는 이 코드로 돌릴 생각이다.

<figure>
<svg viewBox="0 0 900 340" role="img" aria-label="도해: 감사기의 판정 흐름. 요청 결과가 200이면 통과, 서버가 답한 404나 403이면 깨짐, 물어보지 못한 경우는 확인 불가로 나눈다. 확인 불가를 깨짐으로 세면 오탐이 되고, src와 메타 태그를 검사에서 빼면 미탐이 된다.">
  <rect x="0" y="0" width="900" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="34" font-size="15" font-weight="700" fill="#0f172a">세 갈래로 나눠야 감사가 맞는다</text>

  <rect x="26" y="76" width="180" height="70" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="116" y="102" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">요청</text>
  <text x="116" y="124" font-size="10" fill="#475569" text-anchor="middle">경로는 인코딩해서</text>

  <line x1="206" y1="111" x2="256" y2="111" stroke="#475569" stroke-width="2"/>
  <polygon points="249,107 258,111 249,115" fill="#475569"/>

  <rect x="258" y="66" width="150" height="90" rx="8" fill="#eef6ff" stroke="#93c5fd"/>
  <text x="333" y="96" font-size="11" font-weight="700" fill="#1e3a8a" text-anchor="middle">응답 코드</text>
  <text x="333" y="120" font-size="10" fill="#1e3a8a" text-anchor="middle">200 / 404 / 없음</text>
  <text x="333" y="142" font-size="10" fill="#1e3a8a" text-anchor="middle">세 갈래</text>

  <rect x="470" y="40" width="180" height="56" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="560" y="64" font-size="11" font-weight="700" fill="#14532d" text-anchor="middle">200 → 통과</text>
  <text x="560" y="84" font-size="10" fill="#14532d" text-anchor="middle">39쪽</text>

  <rect x="470" y="112" width="180" height="56" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="560" y="136" font-size="11" font-weight="700" fill="#7f1d1d" text-anchor="middle">404·403 → 깨짐</text>
  <text x="560" y="156" font-size="10" fill="#7f1d1d" text-anchor="middle">서버가 답한 사실</text>

  <rect x="470" y="184" width="180" height="56" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="560" y="208" font-size="11" font-weight="700" fill="#9a3412" text-anchor="middle">없음 → 확인 불가</text>
  <text x="560" y="228" font-size="10" fill="#9a3412" text-anchor="middle">오늘 여기 4건이 숨었다</text>

  <line x1="408" y1="80" x2="468" y2="68" stroke="#475569" stroke-width="1.5"/>
  <line x1="408" y1="111" x2="468" y2="140" stroke="#475569" stroke-width="1.5"/>
  <line x1="408" y1="142" x2="468" y2="212" stroke="#475569" stroke-width="1.5"/>

  <rect x="676" y="40" width="198" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="5 4"/>
  <text x="692" y="64" font-size="11" font-weight="700" fill="#334155">검사 대상에 넣을 것</text>
  <text x="692" y="86" font-size="10" fill="#334155">href · src · og:image</text>
  <text x="692" y="106" font-size="10" fill="#334155">없으면 미탐이 남는다</text>
  <text x="692" y="122" font-size="10" fill="#334155">어제 404 6건이 그 예</text>

  <rect x="26" y="262" width="848" height="52" rx="8" fill="#0d1117" stroke="#334155"/>
  <text x="44" y="284" font-size="11" fill="#c9d5e1">페이지 200: 39/39 · 내부 링크 66개 · 깨진 링크 0개 · 확인 불가 4개 · og:image 실패 0개</text>
  <text x="44" y="304" font-size="10" fill="#7d8da3">이렇게 찍히면 4건은 사라지고, 확인하지 못한 사실은 남는다</text>
</svg>
<figcaption>200·404·없음을 세 갈래로 나누면 오탐이 사라지고 확인 불가가 보고서에 남는다. 검사 대상에 src와 메타 태그를 넣어야 미탐도 줄어든다.</figcaption>
</figure>

## 오늘 잰 값

- 사이트맵 URL 39개, 상태 200 39개
- 내부 링크 고유 경로 66개, 감사기가 보고한 깨짐 4건, 재확인 0건
- `og:image` 39개 중 200 39개, 어제까지 404 6건
- 화면 두 폭 넘침 0, h1 하나, 콘솔 오류 0
- 이미지 507개 중 `alt` 없음 268개(확인 대기), 이력서 PDF 두 개의 해시 동일, 123,786바이트
- 39쪽 요청 시간 합 2.4초, 최느린 326ms

확인하지 못한 값도 남긴다. 어제 고친 카드 6건이 실제로 몇 번 노출됐는지는 알 수 없다. 크롤러가 없는 카드를 몇 번 요청했는지 기록이 없다.

감사 결과가 0건으로 나오는 날이 가장 조심스러운 날이다. 오늘은 4건이 나와서 검사기를 고칠 수 있었다. 0건이 나오면 고칠 것이 없다는 뜻인지, 재는 방법이 틀렸다는 뜻인지 구분되지 않는다.

---

- 감사 스크립트 — `work/blog-audit-1217/audit.py` (이 글에서 처음 돌린 판)
- 공유 카드 경로 정정 커밋 — `f32b946`
- 지난 글: 같은 파일을 두 번 채점해도 점수가 같다는 걸 어떻게 증명하나 — https://changgi.archives.ai.kr/blog/posts/deterministic-release-gate.html
