# blog/ — 기록과 추론 · Records & Reasoning

국문판 `/blog/` 와 영문판 `/blog/en/` 은 **별개의 사이트**입니다. 같은 사실·같은 도해·같은 수치를 쓰지만
메뉴도, 태그도, 저자 소개도 각 언어로만 씁니다. 영문판에는 한글을 한 자도 남기지 않습니다(빌드가 검사).

```
blog/
├── index.html            국문 홈 — 카드 구역(<!-- POSTS:START --> … END)은 빌드가 채운다
├── en/index.html         영문 홈
├── posts/<slug>.html     국문 글 (생성물)
├── en/posts/<slug>.html  영문 글 (생성물)
├── content/ko/*.md       국문 원고 (front matter + Markdown) ← 사람이 쓰는 곳
├── content/en/*.md       영문 원고
├── mvp-tracker.html      MVP 기여 트래커 (국문)
├── en/mvp-tracker.html   MVP 기여 트래커 (영문)
├── feed.xml · en/feed.xml  RSS 2.0
├── linkedin/<slug>.md    LinkedIn 포스트 초안 (스크립트 생성)
├── linkedin-history.json 초안·게시 이력
├── og/*.png              1200×627 공유 카드
├── blog.css · blog.js    두 언어가 함께 쓰는 스타일·동작 (평소 외부 요청 0, 댓글 구역만 giscus)
└── scripts/              (저장소 루트 scripts/ 참고)
```

## 글 한 편 추가하기

1. `content/ko/` 와 `content/en/` 에 같은 `slug` 로 `.md` 를 만든다.

```yaml
---
title: "제목"
slug: my-new-post
lang: ko                # en 파일은 en
date: 2026-12-13
category: architecture  # architecture | agents | publicax | cloud
summary: "목록 카드와 메타 설명에 쓰는 1~2문장"
dek: "글 머리에서 한 번 더 풀어 쓰는 문단"
tags: ["MCP", "보안"]
og: /blog/og/my-new-post-ko.png
pair: /blog/en/posts/my-new-post.html   # 반대 언어 글 주소
hook: "LinkedIn 첫 두 줄"                # 영문 원고에만
linkedin_problem: "…"                    # 영문 원고에만
linkedin_points: ["…", "…", "…"]         # 영문 원고에만
linkedin_lesson: "…"                     # 영문 원고에만
hashtags: ["#MCP", "#AIAgents"]          # 영문 원고에만
---
```

2. 본문은 Markdown. 상자는 원시 HTML 로:

```html
<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

본문…

</aside>
```

3. 코드 블록은 바로 앞 줄에 파일 이름을 주석으로:

```
<!--code:src/app.js-->
```js
...
```
```

4. 빌드·검증:

```bash
python3 scripts/build_blog.py          # 글·목록·RSS 다시 생성 + 영문 한글 0건·깨진 링크 검사
python3 scripts/make_blog_og.py        # 공유 카드 8장 다시 생성 (LD_LIBRARY_PATH 필요할 수 있음)
python3 scripts/publish-and-share-linkedin.py   # 새 영문 글의 LinkedIn 초안 생성
```

5. 실브라우저 검사(넘침·콘솔 오류·h1):

```bash
LD_LIBRARY_PATH=/workspace/.libs/chromerun python3 scripts/check_blog_visual.py
python3 tools/ui-craft-harness/tests/verify_ui_craft.py --file blog/posts/my-new-post.html --strict
```

## 댓글 (giscus · GitHub Discussions)

글 하단의 `댓글과 리액션` 구역은 [giscus](https://giscus.app) 로 GitHub Discussions 에 붙습니다.
정적 HTML 에는 설정값만 두고, 실제 `client.js` 는 `blog.js` 가 그 구역에 스크롤이 닿을 때
(`IntersectionObserver`, rootMargin 600px) 한 번만 끼웁니다. 그래서 글을 처음 열 때는 외부 요청이 없고,
댓글이 보이는 자리에서만 giscus·GitHub 이 호출됩니다.

| 항목 | 값 |
| --- | --- |
| 저장소 | `changgi/changgi-portfolio` (public, Discussions 켜짐) |
| repoId | `R_kgDOWGg2yw` |
| 카테고리 | `Blog Comments` (Announcement 형식, 💬) |
| categoryId | `DIC_kwDOWGg2y84DNQrt` |
| 매핑 | `data-mapping="pathname"` — 국문 `/blog/posts/x.html` 과 영문 `/blog/en/posts/x.html` 이 각각 별 토론 |
| 리액션 | `data-reactions-enabled="1"` |
| 언어 | 글의 `lang` 그대로 (`ko` / `en`) |
| 테마 | `blog/theme/giscus-light.css` · `giscus-dark.css` — giscus 기본 테마를 `@import` 하고 블로그 팔레트로 덮어씀. 라이트/다크 토글에 맞춰 `postMessage({giscus:{setConfig:{theme}}})` 로 동기화 |

- 값은 `scripts/build_blog.py` 의 `GISCUS` 상수 한 곳에만 있습니다. 저장소·카테고리를 바꾸면 그곳만 고칩니다.
- 테마 파일은 공개 주소로 열려야 giscus 가 읽습니다(`https://changgi.archives.ai.kr/blog/theme/*.css`).
  색을 바꾸려면 두 파일의 `main{…}` 변수만 블로그 `blog.css` 팔레트에 맞춰 고칩니다. 읽지 못하면 giscus 기본 light 로 떨어집니다.
- **giscus GitHub App 이 저장소에 설치돼 있어야 댓글 상자가 뜹니다.** 설치: https://github.com/apps/giscus →
  계정 `changgi` → Only select repositories 에서 `changgi-portfolio` 만 선택.
  미설치 상태에서는 iframe 에 `giscus is not installed on this repository` 라는 오류 문구가 뜹니다
  (2026-12-12 확인: Discussions 는 켜짐, 앱은 미설치).
- 댓글은 이 사이트가 아니라 Discussions 에 저장됩니다. 글 하단 문구가 그 사실을 밝히고,
  Discussions 카테고리로 가는 링크를 함께 둡니다(스크립트가 꺼진 브라우저의 `<noscript>` 포함).
- 검사: `LD_LIBRARY_PATH=/workspace/.libs/chromerun python3 scripts/check_blog_comments.py`
  (지연 로드 → 스크롤 후 iframe 생성 → iframe 안 문구 확인, 스크린샷 `.tmp-blog-shots/comments-*.png`).

## 규칙

- **영문판 한글 0건** — `build_blog.py` 가 `/[\uac00-\ud7a3]/` 로 막는다. 코드 주석·캡션·alt 까지 포함.
- **수치는 실측만** — 확인하지 못한 값은 "확인 불가"로 쓴다.
- **도해는 인라인 SVG** — 외부 이미지·CDN 요청 없이 한국어/영어 두 벌.
- **좁은 화면** — 도해와 표는 상자 안에서만 옆으로 넘긴다. 페이지 가로 넘침은 0.
- **링크드인** — 자동 게시 여부는 창기님 결정(2026-12-12 현재: 영문 글은 묻지 않고 자동 게시).
  스크립트는 초안·이력만 다루고, 게시 후 `--mark-posted <slug> --url <주소>` 로 기록한다.
