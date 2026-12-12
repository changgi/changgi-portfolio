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
├── blog.css · blog.js    두 언어가 함께 쓰는 스타일·동작 (외부 요청 0)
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

## 규칙

- **영문판 한글 0건** — `build_blog.py` 가 `/[\uac00-\ud7a3]/` 로 막는다. 코드 주석·캡션·alt 까지 포함.
- **수치는 실측만** — 확인하지 못한 값은 "확인 불가"로 쓴다.
- **도해는 인라인 SVG** — 외부 이미지·CDN 요청 없이 한국어/영어 두 벌.
- **좁은 화면** — 도해와 표는 상자 안에서만 옆으로 넘긴다. 페이지 가로 넘침은 0.
- **링크드인** — 자동 게시 여부는 창기님 결정(2026-12-12 현재: 영문 글은 묻지 않고 자동 게시).
  스크립트는 초안·이력만 다루고, 게시 후 `--mark-posted <slug> --url <주소>` 로 기록한다.
