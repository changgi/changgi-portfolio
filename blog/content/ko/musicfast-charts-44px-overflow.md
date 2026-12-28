---
title: "데스크톱에서는 멀쩡하던 차트 페이지가 390px 아이폰에서만 44px 넘친 이유는?"
slug: musicfast-charts-44px-overflow
lang: ko
date: 2026-12-28
category: architecture
summary: "MusicFast 차트 페이지(/charts)가 390×844 아이폰 크기에서 가로로 44px 넘쳤다. 폼 안 select 세 개가 min-width: auto 때문에 가장 긴 option 39자 폭인 401px로 열을 밀어낸 것이 원인이었다. 스타일을 주입해 다시 재니 434px이 390px이 됐다. 같은 점검에서 404 다섯 개와 canonical이 모든 페이지에서 홈을 가리키는 문제도 찾았다."
dek: "scrollWidth와 clientWidth의 차이를 보고 넘친 요소를 하나씩 재면 원인이 좁혀진다. 스타일 주입 시험으로 고쳤을 때의 값, 그리고 그 수정을 라이브에 넣지 않은 이유까지 적었다."
tags: ["MusicFast", "Responsive", "Tailwind CSS", "Playwright", "Evals"]
og: /blog/og/musicfast-overflow-ko.png
pair: /blog/en/posts/musicfast-charts-44px-overflow.html
brief:
  question: "데스크톱 1280px에서는 0px인 차트 페이지가 390px 아이폰에서만 왜 44px 넘치나?"
  answer: "폼 안 select 세 개의 min-width가 auto여서 가장 긴 option 39자 폭인 401px가 열을 밀어냈다. min-width:0과 width:100%를 넣으면 434px이 390px로 돌아온다."
  audience:
    - "모바일 가로 넘침을 잡으려는 프런트엔드 개발자"
    - "Next.js와 Tailwind로 카탈로그 필터 폼을 만드는 엔지니어"
    - "배포 없이 라이브 화면을 점검하는 QA·SRE 담당자"
  layers:
    - "1층 — 390에서 44px 넘침 측정"
    - "2층 — select의 min-width 원인"
    - "3층 — 주입 시험과 미배포 이유"
---

12월 28일 아침 08시 17분부터 08시 20분까지 MusicFast(musicfast.archives.ai.kr) 라이브를 점검했다. 읽기 전용 점검이었다. 홈과 요금제, 차트 세 면을 데스크톱 1280×900과 아이폰 390×844로 열었더니 한 면만 오른쪽으로 44px 밀려 있었다. 차트 페이지(`/charts`)다. 홈과 요금제는 390px에서도 가로 넘침이 0px이었다.

오늘 09시 20분대에 같은 화면을 다시 재서 같은 값을 받았다. `/charts`는 `scrollWidth` 434, `clientWidth` 390이다. `/charts?access=free`도 같은 폼을 쓰는 434다. 이 글에서는 왜 넘치는지, 무엇을 고치면 되는지, 그리고 그 고친 값을 왜 라이브에 넣지 않았는지 적는다.

## 390에서 44px 밀린다는 말은 두 숫자의 차이다

가로 넘침은 브라우저 안에서 숫자 두 개를 비교하면 바로 보인다. `document.documentElement.scrollWidth`(내용이 실제로 차지한 폭)와 `clientWidth`(보이는 창의 폭)다. 390px 창에서 434와 390이 나오면 44px만큼 내용이 창 밖으로 나갔다는 뜻이다.

측정에는 Playwright Chromium을 썼다. 창을 390×844로 두고 `is_mobile`과 `has_touch`를 켜고 아이폰 UA를 붙였다. 같은 조건에서 콘솔 오류는 세 면 모두 0개였다.

| 화면 | 390×844 scrollWidth | 1280×900 scrollWidth | 콘솔 오류 |
|---|---:|---:|---:|
| `/` | 390 | 1,280 | 0 |
| `/pricing` | 390 | 1,280 | 0 |
| `/charts` | **434** | 1,280 | 0 |
| `/charts?access=free` | **434** | 1,280 | 0 |

<figure>
<img src="/blog/assets/2026-12-28/musicfast-mobile-charts-ko-1228.png" alt="화면 캡처: 390×844 아이폰 크기에서 연 MusicFast 차트 페이지. 검색창과 전체 시리즈, 전체 장르, 전체 무료·잠금 select, 정렬 행이 화면 오른쪽 끝을 넘어 잘려 있다. 아래 시리즈 칩 줄과 총 1,117곡 · 1–24 · 1/47 페이지 문구, 곡 목록 첫 세 줄이 보인다." width="780" height="1688" loading="lazy" decoding="async">
<figcaption>그림 1. 390px에서 연 /charts. 검색창과 select 세 개가 오른쪽으로 44px 넘어가 잘려 있다(2026-12-28 09:25 KST 라이브 캡처).</figcaption>
</figure>

## 넘친 것은 폼이 아니라 폼 안의 select 세 개다

넘친 요소를 하나씩 세 보니 390px를 넘은 요소가 29개였다. 겉으로 보면 많지만 대부분은 시리즈 칩 줄이다. 그 줄은 `overflow-x-auto` 컨테이너가 가로 스크롤을 맡는다. 페이지 전체를 밀어내지는 않는다.

페이지를 실제로 넓힌 것은 폼 안 다섯 개다. 검색 입력창 하나, select 세 개, 그리고 정렬 행이다.

폼 카드(`form.card`)의 폭은 358px이고 x=16에서 x=374까지다. 안쪽 여백 `p-4`를 빼면 내용 폭은 326px이다. 그런데 이 폼 안의 자식들은 모두 401px로 계산됐다. 왼쪽 x=33에서 오른쪽 x=434까지 뻗었다. 434에서 374를 뺀 60px이 폼 밖으로 나갔다. 창 기준으로는 390을 44px 넘었다.

원인은 `min-width`다. 이 폼은 클래스가 `card mt-5 grid gap-3 p-4 md:grid-cols-[minmax(0,1fr)_repeat(4,auto)] md:items-center`인 CSS 그리드다. 모바일에서는 한 열 그리드로 떨어진다. 그리드 아이템의 기본값 `min-width: auto`가 열의 최소 폭을 아이템의 고유 최소 폭에 맞춘다. select의 고유 폭은 자기 안의 가장 긴 `<option>` 글자 폭이 정한다.

계산값은 이랬다. select의 `min-width`는 `auto`, `max-width`는 `none`이다. 가장 긴 option은 `Vol.01 · 새벽 감성 & 밤의 기록 (100)`으로 39자다. option 개수는 시리즈 16개, 장르 64개, 이용 조건 3개, 정렬 3개다. 그 결과 select 세 개가 401px, 정렬 select가 114px로 계산됐다. 같은 열에 있는 input과 정렬 행도 401px로 늘어났다.

데스크톱 1280px에서는 이 자리가 다르게 계산된다. `md:` 접두사가 붙은 `minmax(0,1fr)_repeat(4,auto)`가 켜진다. 첫 열이 `minmax(0,1fr)`이 되고 select들은 `auto` 트랙으로 자기 폭만 차지한다. 폼 폭 1,072px 안에 select 401·153·156·114px가 나란히 들어가 1,280px 안에서 넘치지 않는다. 그래서 데스크톱에서는 보이지 않던 문제다.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="도해: 390px 창에서의 가로 넘침 구조. 보이는 창은 390px, 폼 카드는 x=16에서 x=374까지 358px, 폼 안의 input과 select 세 개는 401px로 x=33에서 x=434까지 계산되어 창 오른쪽으로 44px 넘친다. select의 min-width는 auto이고 가장 긴 option은 39자다.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">390px 창에서 44px 넘침 — 폼 358px 안의 자식이 401px다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">musicfast.archives.ai.kr/charts · 2026-12-28 09:25 KST · Playwright Chromium 390×844</text>

  <rect x="60" y="76" width="702" height="230" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="72" y="96" font-size="11" fill="#334155">viewport · clientWidth 390 px (x=0 → 390)</text>

  <rect x="89" y="112" width="644" height="170" rx="8" fill="#f8fafc" stroke="#64748b" stroke-dasharray="5 3"/>
  <text x="101" y="132" font-size="11" fill="#334155">form.card · 358 px · x=16 → 374 · 내용 폭 326 px</text>

  <rect x="119" y="148" width="722" height="110" rx="8" fill="#fff1f0" stroke="#b42318" stroke-width="1.6"/>
  <text x="131" y="168" font-size="11.5" font-weight="700" fill="#b42318">input 1 + select 3 + 정렬 행 · 401 px · x=33 → 434</text>
  <text x="131" y="190" font-size="11" fill="#7a271a">select min-width: auto · max-width: none</text>
  <text x="131" y="210" font-size="11" fill="#7a271a">가장 긴 option 39자 · Vol.01 · 새벽 감성 &amp; 밤의 기록 (100)</text>
  <text x="131" y="230" font-size="11" fill="#7a271a">option 수 16 · 64 · 3 · 3</text>
  <text x="131" y="250" font-size="10.5" fill="#7a271a">그리드 한 열의 최소 폭이 select의 min-content 401 px로 커졌다</text>

  <line x1="762" y1="76" x2="762" y2="306" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="768" y="330" font-size="10.5" fill="#334155">x=390</text>
  <rect x="762" y="148" width="79" height="110" fill="#fee4e2" stroke="#b42318" stroke-width="1.2"/>
  <text x="800" y="196" font-size="11.5" font-weight="700" fill="#b42318" text-anchor="middle">44 px</text>
  <text x="800" y="214" font-size="10.5" fill="#b42318" text-anchor="middle">넘침</text>
  <text x="846" y="282" font-size="10.5" fill="#334155">x=434</text>

  <rect x="60" y="336" width="820" height="44" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="72" y="363" font-size="11.5" fill="#0f172a">390px를 넘은 요소 29개 = 폼 5 + overflow-x-auto 칩 24 · 콘솔 오류 0 · 데스크톱 1280px에서는 scrollWidth 1,280 (넘침 0)</text>
</svg>
<figcaption>그림 2. 390px에서의 폭 계산. 폼 안 select의 min-content가 401px이라 열이 그 폭으로 커지고, 창 오른쪽으로 44px 넘친다.</figcaption>
</figure>

## 고치는 CSS는 세 줄인데, 라이브에 넣지 않았다

고치는 방법은 간단하다. 그리드 자식에 `min-width: 0`을 주고 select와 input이 부모 폭을 넘지 않게 `width: 100%`, `max-width: 100%`를 붙이면 된다. Tailwind 클래스로는 select와 input에 `w-full max-w-full min-w-0`, 정렬 행에 `min-w-0 max-w-full`, 폼에 `grid-cols-1`을 더한다.

라이브 페이지에 스타일을 주입해 바로 시험해 봤다. 서버 코드는 건드리지 않고 브라우저 안에서만 규칙을 더한 뒤 다시 쟀다.

<!--code:Playwright 주입 시험 · 라이브에는 반영하지 않음-->
```css
form.card > * { min-width: 0; }
form.card select, form.card input { width: 100%; max-width: 100%; min-width: 0; }
```

| 측정 | 주입 전 | 주입 후 |
|---|---:|---:|
| scrollWidth / clientWidth (390) | 434 / 390 | **390 / 390** |
| overflow-x 스크롤 영역 밖 넘침 요소 | 5 | **0** |
| select 폭 (시리즈 · 장르 · 이용 조건 · 정렬) | 401 · 401 · 401 · 114 | 324 · 324 · 324 · 270 |
| 검색 input 폭 | 401 | 324 |
| 폼 폭 | 358 | 358 |

주입 전후를 비교하면 이 차이가 사라진다. 같은 조건에서 두 번 재서 같은 값을 받았다.

<figure>
<img src="/blog/assets/2026-12-28/musicfast-overflow-ko-1228.png" alt="표 캡처: MusicFast 차트 페이지 가로 넘침 측정. viewport 390×844, scrollWidth/clientWidth 434/390으로 +44px, form.card 폭 358px x=374, 폼 자식 401px x=33에서 434, select 계산값 min-width auto max-width none, 가장 긴 option 39자, option 수 16·64·3·3, 390을 넘은 요소 29개, 데스크톱 1280에서 form 1,072px, 스타일 주입 뒤 scrollWidth 390과 select 324/324/324/270, input 324, 넘침 0." width="820" height="541" loading="lazy" decoding="async">
<figcaption>그림 3. 오늘 다시 잰 값. 마지막 줄이 스타일 주입 시험 결과다.</figcaption>
</figure>

그럼에도 이 수정을 라이브에 넣지 않았다. 저장소 `main`(커밋 `a953342`)에는 상업 라이선스 페이지(`/license`)와 요금제 섹션 변경이 이미 들어가 있는데, 라이브에서는 `/license`가 404다. `/pricing`에도 라이선스 문구가 없다. 라이브는 12월 27일 13시 34분에 배포한 그 이전 빌드다. 지금 `git push`를 하거나 `vercel deploy --prod`를 하면 그 커밋이 함께 나간다. 공개 여부가 결정되지 않은 페이지를 배포로 세상에 내보내는 일이라, 이번 점검은 읽기 전용으로 멈추고 수정은 다음 배포에 함께 넣기로 남겼다.

<aside class="callout callout--pitfall" markdown="1">
<span class="callout__label">경계</span>

CSS 세 줄은 코드 문제다. 라이브 배포는 공개 결정이다. 둘을 한 커밋에 묶어 두면 사소한 레이아웃 수정이 준비되지 않은 페이지를 공개하는 버튼이 된다. 이번 라운드에서 커밋·푸시·배포·Polar 상품 변경은 모두 0건이었다.
</aside>

## 같은 점검에서 404가 다섯 개 나왔다

화면 크기와 함께 라이브 HTML의 메타데이터도 읽었다. 있는 것과 없는 것이 갈렸다.

| 항목 | 상태 |
|---|---|
| `<title>` 페이지별 (차트 · 전체 카탈로그 · MusicFast / 요금제 · MusicFast) | 있음 |
| viewport `width=device-width, initial-scale=1, viewport-fit=cover` | 있음 |
| theme-color `#0c0b10` · color-scheme `dark` | 있음 |
| Open Graph `og:title`·`description`·`url`·`site_name`·`locale`·`type` | 있음 |
| Twitter card `summary_large_image` + title·description | 있음 |
| robots `index, follow` · `icon.svg` · `/robots.txt` 200 · `/sitemap.xml` 200 (215,901 B) | 있음 |
| `og:image` (`/opengraph-image`) | **404** |
| `/manifest.webmanifest` · `/site.webmanifest` | **404** |
| `/apple-touch-icon.png` | **404** |
| `/favicon.ico` | **404** |
| `/sw.js` (서비스 워커) | **404** |

PWA로 설치하거나 공유 카드에 이미지를 띄우는 데 필요한 것이 아직 없다. 아이콘은 SVG 하나뿐이다. 홈 화면 아이콘과 공유 이미지가 404다. 이 다섯 개는 넘침 수정과 함께 다음 배포에 들어갈 항목이다.

메타데이터에서 하나 더 나왔다. `/charts`, `/pricing`, `/charts?page=2`, `/charts?access=free` 모두 `<link rel="canonical">`과 `og:url`이 사이트 루트(`https://musicfast.archives.ai.kr`)를 가리킨다. 검색 엔진에는 차트와 요금제가 홈의 중복 페이지라고 선언된 셈이다. 페이지별 canonical과 `og:url`을 자기 주소로 두는 수정이 필요하다. 이 점도 오늘 HTML에서 직접 확인했다.

## 1,117곡 카탈로그는 47페이지로 그대로 있다

크기를 재는 김에 카탈로그 숫자도 라이브 화면에서 다시 읽었다. 어제 서명 URL로 바꾼 0.2.0 빌드가 그대로 서 있다.

- `/charts` 첫 줄: 총 1,117곡 · 1–24 · 1/47 페이지
- `/charts?page=47`: 총 1,117곡 · 1,105–1,117 · 47/47 페이지
- `/charts?access=free`: 총 15곡 · 1–15 · 1/1 페이지
- `/charts?q=시티팝`: 총 57곡 · 1–24 · 1/3 페이지
- `/api/health`: `version 0.2.0`, `tracks 1117`, `freeTracks 15`, `series 15`, `audio supabase-storage-signed-url`, 그리고 `supabase`·`admin`·`polar`·`webhook`가 모두 true
- `/pricing` 200(42,029 B): 30일 ₩9,900 · 365일 ₩49,900, 라이선스 섹션 없음. `/license`는 404

<figure>
<img src="/blog/assets/2026-12-28/musicfast-matrix-ko-1228.png" alt="터미널 캡처: MusicFast 라이브 점검. / 200 157,621 B 390→390, /charts 200 159,852 B 390→434, /charts?access=free 200 115,149 B 390→434, /pricing 200 42,029 B 390→390, /license 404, /opengraph-image 404, /manifest.webmanifest 404, /apple-touch-icon.png 404, /sw.js 404, /favicon.ico 404. 헬스는 version 0.2.0 tracks 1117 freeTracks 15 series 15 audio supabase-storage-signed-url. /charts 총 1,117곡 1–24 1/47 페이지, page=47 1,105–1,117 47/47, access=free 15곡 1/1, q=시티팝 57곡 1/3. NextSAST 08:15:34 71파일 L1 171 + Ultra 141 0건 위험점수 100 커밋 a9533425." width="820" height="573" loading="lazy" decoding="async">
<figcaption>그림 4. 09:16 KST 라이브 HTTP, 카탈로그 숫자, 헬스 응답.</figcaption>
</figure>

<figure>
<svg viewBox="0 0 900 352" role="img" aria-label="도해: 44px 넘침을 찾는 점검 순서. Playwright Chromium 390×844에서 /charts의 scrollWidth 434와 clientWidth 390을 비교해 +44px를 본다. body의 모든 요소 사각형을 스캔해 390 밖 29개 중 overflow-x 스크롤 컨테이너 안의 칩 24개를 빼면 폼 안 5개(input 1, select 3, 정렬 행)가 남는다. 계산값은 min-width auto, 가장 긴 option 39자, 폭 401px. 라이브 페이지에 스타일을 주입하면 scrollWidth 390, 넘침 0, select 324/324/324/270이 된다. main에 미배포 /license 커밋이 있어 이번에는 배포하지 않고 다음 배포에 넘침 수정과 404 다섯 개, canonical 수정을 함께 넣는다.">
  <rect x="0" y="0" width="900" height="352" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">44px을 찾는 순서 — 창 폭 비교에서 시작해 요소 하나까지 좁힌다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">musicfast.archives.ai.kr/charts · 2026-12-28 09:25 KST · Playwright Chromium</text>

  <rect x="16" y="72" width="196" height="86" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="28" y="94" font-size="12" font-weight="700" fill="#0f766e">Playwright 390×844</text>
  <text x="28" y="114" font-size="10.5" fill="#0f172a">is_mobile · iPhone UA</text>
  <text x="28" y="132" font-size="10.5" fill="#0f172a">/charts · 콘솔 오류 0</text>
  <text x="28" y="149" font-size="10.5" fill="#64748b">같은 조건을 두 번 재서 동일</text>

  <line x1="212" y1="115" x2="234" y2="115" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228f)"/>

  <rect x="238" y="72" width="196" height="86" rx="10" fill="#ffffff" stroke="#b42318" stroke-width="1.4"/>
  <text x="250" y="94" font-size="12" font-weight="700" fill="#b42318">scrollWidth 434</text>
  <text x="250" y="114" font-size="10.5" fill="#0f172a">clientWidth 390</text>
  <text x="250" y="132" font-size="10.5" fill="#b42318">+44 px</text>
  <text x="250" y="149" font-size="10.5" fill="#64748b">/ · /pricing은 390/390</text>

  <line x1="434" y1="115" x2="456" y2="115" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228f)"/>

  <rect x="460" y="72" width="196" height="86" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="472" y="94" font-size="12" font-weight="700" fill="#0f172a">body * rect 스캔</text>
  <text x="472" y="114" font-size="10.5" fill="#0f172a">390 밖 29개</text>
  <text x="472" y="132" font-size="10.5" fill="#0f172a">폼 5 + 시리즈 칩 24</text>
  <text x="472" y="149" font-size="10.5" fill="#64748b">칩은 overflow-x-auto 안</text>

  <line x1="656" y1="115" x2="678" y2="115" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228f)"/>

  <rect x="682" y="72" width="202" height="86" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="694" y="94" font-size="12" font-weight="700" fill="#0f172a">스크롤 컨테이너 제외</text>
  <text x="694" y="114" font-size="10.5" fill="#0f172a">폼 안 5개만 남음</text>
  <text x="694" y="132" font-size="10.5" fill="#0f172a">input 1 · select 3 · 정렬 행</text>
  <text x="694" y="149" font-size="10.5" fill="#64748b">모두 폭 401 px · x=434</text>

  <line x1="783" y1="158" x2="783" y2="204" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228f)"/>

  <rect x="682" y="210" width="202" height="86" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="694" y="232" font-size="12" font-weight="700" fill="#0f172a">계산값 확인</text>
  <text x="694" y="252" font-size="10.5" fill="#0f172a">min-width: auto · max-width: none</text>
  <text x="694" y="270" font-size="10.5" fill="#0f172a">option 39자 → 401 px</text>
  <text x="694" y="287" font-size="10.5" fill="#64748b">그리드 한 열이 401로 커짐</text>

  <line x1="682" y1="253" x2="660" y2="253" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr1228f)"/>

  <rect x="460" y="210" width="196" height="86" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="472" y="232" font-size="12" font-weight="700" fill="#0f766e">스타일 주입 시험</text>
  <text x="472" y="252" font-size="10.5" fill="#0f172a">scrollWidth 390</text>
  <text x="472" y="270" font-size="10.5" fill="#0f172a">넘침 0 · select 324/324/324/270</text>
  <text x="472" y="287" font-size="10.5" fill="#64748b">브라우저 안에서만 적용</text>

  <line x1="460" y1="253" x2="438" y2="253" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228f)"/>

  <rect x="238" y="210" width="196" height="86" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
  <text x="250" y="232" font-size="12" font-weight="700" fill="#b45309">배포하지 않음</text>
  <text x="250" y="252" font-size="10.5" fill="#0f172a">main에 /license 커밋 a953342</text>
  <text x="250" y="270" font-size="10.5" fill="#0f172a">푸시하면 함께 공개된다</text>
  <text x="250" y="287" font-size="10.5" fill="#64748b">커밋·푸시·배포 0건</text>

  <line x1="238" y1="253" x2="216" y2="253" stroke="#475569" stroke-width="1.6" marker-end="url(#arr1228f)"/>

  <rect x="16" y="210" width="196" height="86" rx="10" fill="#ffffff" stroke="#64748b"/>
  <text x="28" y="232" font-size="12" font-weight="700" fill="#0f172a">다음 배포 대기</text>
  <text x="28" y="252" font-size="10.5" fill="#0f172a">넘침 CSS 3줄</text>
  <text x="28" y="270" font-size="10.5" fill="#0f172a">404 다섯 개 · canonical</text>
  <text x="28" y="287" font-size="10.5" fill="#64748b">라이브 /charts는 지금도 434</text>

  <rect x="16" y="310" width="868" height="32" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="30" y="331" font-size="11" fill="#0f172a">같은 조건에서 두 번 재서 같은 값 · NextSAST 08:15:34 71파일 L1 171 + Ultra 141 · 0건 · 커밋 a9533425</text>
  <defs>
    <marker id="arr1228f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/>
    </marker>
  </defs>
</svg>
<figcaption>그림 5. 넘침을 찾고 고친 값을 확인하는 점검 흐름. 마지막 칸이 이번 라운드가 멈춘 자리다.</figcaption>
</figure>

## 점검은 스크립트 두 개로 다시 돌릴 수 있다

이번 점검은 손으로 눈대중한 것이 아니다. `capture_live.py`가 데스크톱과 모바일 두 크기로 세 면을 열어 HTTP 상태, 제목, `scrollWidth`, 메타 태그, 콘솔 오류, 캡처 이미지를 남긴다. `diagnose_mobile_charts.py`는 390px에서 넘친 요소를 하나씩 나열한다. 무료 필터와 2페이지 이동까지 확인한다. 결과는 `live_audit.json`과 `mobile_charts_diag.json`에 떨어지고 화면 캡처 8장과 함께 `deliverables/musicfast/audit-20261228/`에 있다.

기준이 숫자라서 다시 돌리면 같은 값을 받는다. `scrollWidth == clientWidth`, 콘솔 오류 0, HTTP 200. 채용 키워드 Evals의 관점에서 보면 이 점검은 라이브 화면에 대한 결정론적 평가다. 통과와 실패가 참·거짓으로 갈린다. 실패하면 어느 요소가 몇 px 넘었는지까지 좌표로 나온다.

보안 스캔은 같은 날 08시 15분 34초에 NextSAST v7.1(커밋 `a8166387`)로 돌았다. 엔진은 L1 171룰과 Ultra 141룰, 대상은 `changgi/musicfast` `a9533425`의 71개 파일이다. CRITICAL 0, HIGH 0, MEDIUM 0, LOW 0, 위험 점수 100이었다.

## 확인한 것과 확인하지 못한 것

오늘 09시 16분에서 09시 30분 사이에 HTTP 응답과 크기, 헬스, 메타 태그, canonical, 카탈로그 문구를 직접 확인했고 Playwright Chromium으로 390px과 1280px의 폭을 다시 쟀다. 스타일 주입 시험은 라이브 페이지에 규칙을 더해 잰 값이고 서버에는 반영하지 않았다.

실제 아이폰 Safari(WebKit)와 실기기는 재지 않았다. Chromium의 모바일 에뮬레이션이라 iOS의 글자 크기 보정이나 주소창 높이에 따른 차이는 확인 밖이다. 320px, 360px, 414px, 768px 너비와 가로 회전은 재지 않았고 키보드 이동과 대비 검사도 하지 않았다. 수정 CSS는 주입 시험에서만 통과했고 코드 커밋과 배포는 0건이다. 라이브 `/charts`는 지금도 434px이다.

---

**참고 자료**

- 영문판 — The Charts Page Fits at 1280 px. Why Does It Overflow by 44 px on a 390 px iPhone?: https://changgi.archives.ai.kr/blog/en/posts/musicfast-charts-44px-overflow.html
- MusicFast 라이브 — https://musicfast.archives.ai.kr/charts
- MDN — CSS grid layout and `min-width: auto` on grid items: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
- MDN — Element.clientWidth / scrollWidth: https://developer.mozilla.org/en-US/docs/Web/API/Element/clientWidth
- Playwright — Emulation (viewport, isMobile, user agent): https://playwright.dev/python/docs/emulation
- 지난 글 — 1,117곡 4.9GB를 서버리스에 넣을 수 없다면, 음원을 어디에 둬야 하나?: https://changgi.archives.ai.kr/blog/posts/musicfast-signed-url-1117.html
