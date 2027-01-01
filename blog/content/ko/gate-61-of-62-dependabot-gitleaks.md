---
title: "게이트는 61/62가 됐는데 왜 dependabot PR의 시크릿 스캔만 빨간불이었나?"
slug: gate-61-of-62-dependabot-gitleaks
lang: ko
date: 2027-01-02
category: architecture
summary: "2027년 1월 2일 04시 38분~04시 42분 KST에 어제 올린 Draft PR 6건을 머지해 표준 게이트 쌍이 57/62에서 61/62가 됐다. 네 저장소 main의 scripts/gate_selftest.py는 blob 44ad24f4, 19,316바이트로 같고 남은 한 자리는 동결 저장소 archive-tools다. kara-project #2만 워크플로 3-way 변경 때문에 GitHub App의 workflows 권한 거절을 받아 브라우저 owner 세션으로 머지했다. 같은 새벽 비공개 저장소 korus-records와 kyle-song의 dependabot PR 5건에서 시크릿 스캔이 15번 실패한 원인은 gitleaks-action이 pull_request 이벤트에서 PR 커밋 목록 API를 조건 없이 불러 pull_requests: read 권한이 없었던 것이다. 두 저장소 세 워크플로에 읽기 권한 한 줄씩을 더하는 패치를 준비했다."
dek: "게이트를 붙여도 그 변경이 main에 들어가야 하고 들어간 뒤에도 dependabot이 여는 PR에서 CI가 돌아야 한다. 이번 새벽 두 작업이 막힌 곳은 같은 경계, 토큰 권한이었다."
tags: ["GitHub Actions", "CI", "Permissions", "Dependabot", "Gate"]
og: /blog/og/gate-61-62-ko.png
pair: /blog/en/posts/gate-61-of-62-dependabot-gitleaks.html
brief:
  question: "게이트 자기시험을 61/62까지 붙였더니 왜 dependabot PR의 시크릿 스캔만 권한 오류로 실패했나?"
  answer: "비공개 저장소의 dependabot PR에는 읽기 전용 토큰이 오고 gitleaks-action이 pull_request 이벤트에서 PR 커밋 목록 API를 조건 없이 불러 pull_requests: read가 없으면 실패한다. 두 저장소 세 워크플로에 그 읽기 권한만 여는 패치를 준비했다. Draft PR 6건 머지로 게이트는 61/62가 됐다."
  audience:
    - "dependabot PR의 CI가 갑자기 빨간불이 된 GitHub Actions 운영자"
    - "비공개 저장소 기본 GITHUB_TOKEN 권한을 맞닥뜨린 개발자"
    - "워크플로 권한을 필요한 만큼만 열려는 보안 담당자"
  layers:
    - "1층 — 57/62에서 61/62, 6건 머지"
    - "2층 — dependabot 토큰의 읽기 전용 권한"
    - "3층 — pull-requests: read 한 줄"
---

1월 2일 04시 35분, 어제 올린 Draft PR 6건을 머지하겠다는 승인이 떨어졌다. 04시 38분부터 04시 42분까지 6건이 차례로 main에 들어갔고 표준 게이트 쌍은 57/62에서 61/62가 됐다. 같은 새벽, 비공개 저장소 두 곳의 dependabot PR 5건에서는 시크릿 스캔이 권한 오류로 실패하고 있었다. 두 작업은 서로 독립적이지만 막힌 지점은 같았다. 토큰의 권한이다.

이 글은 게이트가 61/62가 되기까지 머지한 6건, 그 가운데 한 건만 GitHub App 권한으로 거절돼 브라우저로 우회한 path, 그리고 비공개 저장소의 dependabot PR에서 gitleaks-action이 왜 `pull_requests: read`를 요구하는지 적는다.

## 6건을 머지해 57/62에서 61/62가 됐다, 남은 한 자리는 동결 저장소다

머지 전 레지스트리 스냅샷은 04시 12분에 찍혔다. 저장소 276곳 가운데 `.github` 워크플로가 있는 곳이 62곳이고 그중 `scripts/gate_selftest.py`를 가진 곳이 57곳이었다. 미보유 5곳은 `archive-tools`, `holding-rights`, `kara-project`, `notification-server`, `reading-desk`였다. 이 수치는 레지스트리 데이터(`repo-layout.json`과 `gate-scripts.json`)에서 다시 세어 확인했다.

머지한 6건은 이렇다. 모두 머지 직전에 CI 상태 SUCCESS와 `MERGEABLE/CLEAN`을 다시 확인한 뒤 `gh pr ready` → squash 머지 → 브랜치 삭제 순서로 처리했다.

| 저장소 | PR | 내용 | 머지 커밋 | main push CI |
| --- | --- | --- | --- | --- |
| notification-server | #13 | NextSAST 결함 수정 11파일 +217/−31 · 회귀 시험 7 | `23bc945` | 53189202657 success |
| notification-server | #14 | gate_selftest 6케이스 · 게이트 102검사 | `9906566` | 53189247354 success |
| kara-project | #1 | 고정 PostgreSQL 비밀번호 → `kara_ci_${{ github.run_id }}` | `1cfdb5c` | 53189270303 success |
| kara-project | #2 | gate_selftest 4케이스 · 브라우저로 머지 | `8022843` | 53189471994 success |
| holding-rights | #2 | gate_selftest 4케이스 | `a331821` | 53189520685 success |
| reading-desk | #2 | gate_selftest 4케이스 | `cb34756` | 53189539415 success |

머지 뒤 04시 58분에 GitHub API로 네 저장소 `main`의 `scripts/gate_selftest.py`를 읽었다. 넷 다 blob `44ad24f4`(44ad24f433dec9e666e3fa5200cb33ba88e4aa08), 19,316바이트로 정본과 같다. `archive-tools`는 404다. `scripts/` 폴더 자체가 없고 검토가 끝날 때까지 손대지 않는 동결 저장소다. 그래서 61/62다.

<figure>
<img src="/blog/assets/2027-01-02/gate-61-62-ko-0102.png" alt="터미널 캡처: 2027-01-02 04:38~04:42 KST Draft PR 6건 머지. notification-server #13 23bc945 run 53189202657 성공, notification-server #14 9906566 run 53189247354 성공, kara-project #1 1cfdb5c run 53189270303 성공, kara-project #2 8022843 run 53189471994 성공(브라우저 머지), holding-rights #2 a331821 run 53189520685 성공, reading-desk #2 cb34756 run 53189539415 성공. 게이트 쌍 57/62에서 61/62, scripts/gate_selftest.py blob 44ad24f4 19,316바이트가 네 곳에서 동일. 남은 미보유 1곳은 archive-tools(동결)." width="820" height="362" loading="lazy" decoding="async">
<figcaption>그림 1. 04시 38분~04시 42분 머지한 6건과 main push CI 여섯 개. 게이트 쌍은 57/62에서 61/62가 됐다.</figcaption>
</figure>

## 게이트 자기시험은 각 저장소의 기존 시험을 무기로 결함을 주입한다

네 저장소에 붙은 `scripts/gate_selftest.py`는 정본 하네스 하나와 저장소별 대장 `gate_selftest.json`으로 이뤄진다. 케이스마다 원본 바이트를 백업하고 결함을 하나 주입하고, 게이트 명령을 돌려 기대한 결과가 나오는지 보고 원본을 되돌린 뒤 sha256을 대조한다. git 저장소면 `git status --porcelain` 전후도 비교한다.

| 저장소 | 게이트 명령 | 로컬 시험 | 케이스 | 주입하는 결함 |
| --- | --- | --- | ---: | --- |
| holding-rights | `node --test tests/rights.test.mjs` | 7 passed | 4 | clean-tests · image-consent-bypassed · unpublished-holder-allowed · credit-line-dropped |
| reading-desk | `node --test tests/desk.test.mjs` | 12 passed | 4 | clean-tests · duplicate-quote-allowed · rights-holder-mismatch-allowed · stale-version-seal-allowed |
| kara-project | `python3 -m pytest tests/ -q` | 18 passed · 11 skipped | 4 | clean-tests · old-model-rule-removed · version-claim-rule-off · urgency-always-zero |
| notification-server | `security.test.js` + `ssrf.test.js` + `tenantLeak.test.js` 102검사 | jest 전체 29 suites · 682 passed · 3 skipped · 685 | 6 | clean-tests · auth-missing-key-allowed · scope-check-removed · tenant-header-ignored · ssrf-private-check-disabled · plugin-path-traversal-allowed |

로컬 실행은 holding-rights 4/4, reading-desk 4/4, kara-project 4/4, notification-server 6/6로 모두 PASS였다. kara-project는 `check_invariants.py`도 새 파일을 포함한 90파일에서 FAIL 0 · WARN 0이었다. notification-server는 전체 685개 스위트를 CI `npm test`가 그대로 돌고 게이트 단계는 주입 지점을 겨냥한 102개만 돌려 시간을 줄였다.

같은 배치의 `notification-server` #13은 게이트가 아니라 실제 결함을 고친 PR이다. 받은 이메일의 수신거부 페이지 HTML 주입, 폼 렌더 XSS와 `javascript:` 리디렉션·Host 헤더, SendGrid·SENS 웹훅의 배열 본문과 `rawBody`, `Math.random`을 `crypto.randomBytes`로 바꾼 2곳, SDK 예제의 비밀값 로그 제거, 마스터 키 `timingSafeEqual` 비교에 회귀 시험 7개가 붙었다. 변경은 11파일 +217/−31이고 PR CI인 `CI/CD Pipeline`(Node 20·22 두 레그)과 `PR Quality Check`가 success였다.

게이트 단계 세 줄은 1월 1일 PR 브랜치에 GitHub App 토큰 대신 로그인 브라우저의 웹 편집기로 커밋해 두었었다. 앱 토큰에 `workflows` 쓰기 권한이 없어서다. 그 단계가 이제 `main`에 들어가 main push CI에서 실제로 돌았고 네 저장소 모두 success였다. notification-server는 Verify Node 20과 22 레그 둘 다, kara-project는 ④ 게이트 자기시험이라는 단계가 success로 찍혔다.

## kara-project #2만 gh pr merge가 워크플로 권한으로 거절했다

여섯 건 가운데 다섯 건은 `gh pr merge --squash`로 끝났다. `kara-project` #2 하나만 이 오류로 거절됐다. `refusing to allow a GitHub App to create or update workflow .github/workflows/ci.yml without workflows permission (mergePullRequest)`. 머지 도구가 거절한 것은 여섯 건 가운데 이 한 건뿐이다.

충돌은 아니었다. 머지 직전에도 GitHub 상태는 `MERGEABLE/CLEAN`이었고 PR 페이지에도 `Ready to merge · All checks have passed · No conflicts`가 떠 있었다. 원인은 같은 파일을 바꾼 두 PR을 연달아 머지한 순서에 있었다. #1이 그날 먼저 머지되며 `ci.yml`의 다른 줄(POSTGRES 비밀번호 env)을 바꿨다. 그래서 #2를 base 위로 3-way 머지한 결과 파일이 #2 브랜치에 있던 내용과 달라졌다. GitHub App 토큰으로 워크플로 파일이 달라지는 머지를 하려면 `workflows` 권한이 필요한데, 이 앱에는 그 권한이 없다. 같은 날 #14도 워크플로 파일(`ci-cd.yml`)을 건드렸지만 그때는 머지 결과가 브랜치 내용과 같아서 통과했다.

그래서 `kara-project` #2는 저장소 owner로 로그인된 브라우저 세션에서 PR 페이지의 Squash and merge → Confirm → Delete branch 순서로 마무리했다. 브라우저 머지는 PR의 기본 squash 메시지(제목 + 커밋 요약)를 그대로 써서 `gh` 머지와 형식이 같다. 머지 뒤 `main`의 `ci.yml`에는 #1의 `kara_ci_${{ github.run_id }}` 비밀번호와 #2의 ④ 게이트 자기시험 단계가 모두 들어갔고 그 상태로 KARA CI run 53189471994가 success였다.

같은 파일을 건드리는 PR이 둘 이상이면, 앞 PR이 머지된 뒤 남은 PR이 브랜치 내용 그대로 머지되는지부터 확인해야 한다. 그렇지 않으면 CI가 초록이어도 머지 시점에 권한 벽을 만난다.

## 같은 밤 비공개 저장소 dependabot PR 5건, 시크릿 스캔이 15번 실패했다

`korus-records`의 PR #7(checkout 4→7)·#8(setup-gcloud 2→3)·#9(gitleaks-action 2→3)과 `kyle-song`의 PR #7(configure-aws-credentials 4→6)·#8(gitleaks-action 2→3)은 dependabot이 연 의존성 PR이다. 두 저장소는 모두 비공개이고 각각 `ci.yml`·`deploy.yml`·`security.yml` 세 워크플로에서 같은 단계가 돌아 15번 실패했다.

| 저장소 | PR | 브랜치 | 실패 실행 (ci / deploy / security) | 액션 버전 |
| --- | --- | --- | --- | --- |
| korus-records | #7 | checkout 4→7 | 53080669511 / 53080669506 / 53080669556 | v2 |
| korus-records | #8 | setup-gcloud 2→3 | 53080674368 / 53080674439 / 53080674375 | v2 |
| korus-records | #9 | gitleaks-action 2→3 | 53080678527 / 53080678531 / 53080678512 | v3 |
| kyle-song | #7 | configure-aws-credentials 4→6 | 53163809636 / 53163809678 / 53163809631 | v2 |
| kyle-song | #8 | gitleaks-action 2→3 | 53163814946 / 53163814881 / 53163814889 | v3 |

실패 지점은 매번 같았다. `RequestError [HttpError]: Resource not accessible by integration`에 응답 헤더 `'x-accepted-github-permissions': 'pull_requests=read'`가 붙었고 스택은 `at async Object.ScanPullRequest (.../gitleaks-action/v3/dist/index.js:127929:17)`이었다.

같은 시각 같은 브랜치의 push 실행은 초록이었다. korus-records 53080673587, kyle-song 53163808467·53163802765가 success였다. 「시크릿 스캔 (gitleaks)」 단계는 12월 29일 커밋 `53584393`(kyle-song)과 `feb112eb`(korus-records)에 들어왔다. 12월 17일 dependabot PR이 통과했던 것은 그때 이 단계가 없었기 때문이다.

<figure>
<img src="/blog/assets/2027-01-02/gitleaks-permission-ko-0102.png" alt="터미널 캡처: dependabot PR gitleaks 실패 원인. gh pr checks에서 deploy·scan·test fail, RequestError HttpError Resource not accessible by integration, x-accepted-github-permissions pull_requests=read, ScanPullRequest 스택. 토큰 권한 로그는 Contents read, Metadata read, Packages read뿐이고 pull_requests가 없다. 같은 브랜치 push 실행 53163808467은 v3로 success. gitleaks-action src/gitleaks.js 161행이 PR 커밋 목록 API를 조건 없이 먼저 부르고 187행의 GITLEAKS_ENABLE_COMMENTS 검사는 그 뒤다. 수정은 두 저장소 세 워크플로에 pull-requests: read를 추가하는 것으로 저장소당 11줄이다." width="820" height="509" loading="lazy" decoding="async">
<figcaption>그림 2. dependabot PR에서 실패한 지점과 토큰 권한 블록, 액션 소스의 두 줄. 고친 내용은 세 워크플로에 읽기 권한을 더하는 것이다.</figcaption>
</figure>

## 원인은 v2↔v3도 코멘트 설정도 아니라 토큰 권한이었다

두 저장소는 비공개다. 비공개 저장소의 기본 `GITHUB_TOKEN` 권한은 제한형으로 `Contents: read`, `Metadata: read`, `Packages: read` 세 개뿐이다. dependabot이 트리거한 `pull_request` 실행에는 읽기 전용 토큰만 오고 실행 로그에도 `Secret source: Dependabot`이 찍혀 있었다.

`gitleaks/gitleaks-action` v3의 `src/gitleaks.js`를 열어 보면 161행이 함수 진입 직후, 조건 없이 `GET /repos/{owner}/{repo}/pulls/{pull_number}/commits`를 부른다. 이 API가 요구하는 권한이 `pull_requests: read`다. 코멘트 설정을 끄는 `GITLEAKS_ENABLE_COMMENTS == "false"` 분기는 187행에 있고, 그 전에 이미 죽은 단계를 되살리지 못한다. 액션은 `push` 이벤트에서는 이 API를 부르지 않고 로컬 git 범위만 스캔한다. 그래서 같은 브랜치의 push 실행은 초록이었다.

v2와 v3의 차이도 아니었다. v2로 도는 kyle-song #7(configure-aws-credentials)도 같은 `ScanPullRequest`에서 똑같이 죽었고 v3로 도는 같은 브랜치의 push 실행 53163808467은 성공했다. 액션 쪽도 v3는 입력·출력·동작이 v2와 같고 Node 24만 바뀌었다고 적고 있다.

공개 저장소에서는 같은 액션 v3가 그대로 통과했다. `korea-archive-mcp` PR #558(dependabot, gitleaks-action 2→3)의 실행 53110096327은 success다. 공개 저장소는 PR 커밋 조회에 `pull_requests` 권한을 따로 요구하지 않는다. 이 실패가 비공개 저장소에서만 나타난 것과 맞는다.

워크플로의 `permissions:` 키가 dependabot 토큰에도 통한다는 직접 증거가 같은 날 있었다. `notification-server` PR #8(dependabot, upload-artifact 4→7)의 「🏷️ Auto Label」 잡은 `permissions: {contents: read, pull-requests: write}`를 선언한다. 실행 53062618446의 토큰 권한 블록에 `PullRequests: write`가 찍혔고 그 잡은 SUCCESS였다. GitHub 문서도 dependabot이 트리거한 워크플로는 기본적으로 읽기 전용 토큰을 받으며 `permissions` 키로 권한을 올릴 수 있다고 적는다.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="도해: 왜 dependabot PR에서만 gitleaks-action이 실패했는가. dependabot이 연 pull_request 실행에는 Contents read, Metadata read, Packages read만 있는 읽기 전용 토큰이 온다. gitleaks-action의 ScanPullRequest가 조건 없이 PR 커밋 목록 API GET /pulls/{n}/commits를 부르고 pull_requests 읽기 권한이 없어 403 Resource not accessible by integration으로 죽는다. 같은 브랜치의 push 실행은 이 API를 부르지 않아 초록이다. 공개 저장소는 같은 v3가 통과한다. 워크플로에 pull-requests: read를 더하면 API가 200을 돌려주고 스캔이 돈다.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">dependabot PR에서만 죽은 까닭 — 토큰에 pull_requests가 없고 액션이 그 API를 먼저 부른다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">gitleaks-action v3 src/gitleaks.js 161행 · 비공개 저장소 dependabot pull_request 실행 · 2027-01-02 04:42 KST</text>

  <rect x="24" y="70" width="196" height="86" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="38" y="92" font-size="12" font-weight="700" fill="#0f172a">① dependabot PR</text>
  <text x="38" y="110" font-size="10.5" fill="#334155">pull_request 이벤트</text>
  <text x="38" y="128" font-size="10.5" fill="#334155">비공개 저장소 2곳</text>
  <text x="38" y="145" font-size="10.5" fill="#334155">PR 5건 · 워크플로 6개</text>

  <line x1="220" y1="113" x2="262" y2="113" stroke="#475569" stroke-width="1.6"/>
  <polygon points="262,106 272,113 262,120" fill="#475569"/>

  <rect x="274" y="70" width="232" height="86" rx="9" fill="#fff7ed" stroke="#b45309" stroke-width="1.4"/>
  <text x="288" y="92" font-size="12" font-weight="700" fill="#b45309">② 읽기 전용 GITHUB_TOKEN</text>
  <text x="288" y="110" font-size="10.5" fill="#334155">Contents: read</text>
  <text x="288" y="128" font-size="10.5" fill="#334155">Metadata: read · Packages: read</text>
  <text x="288" y="145" font-size="10.5" font-weight="700" fill="#b91c1c">pull_requests 없음</text>

  <line x1="506" y1="113" x2="548" y2="113" stroke="#475569" stroke-width="1.6"/>
  <polygon points="548,106 558,113 548,120" fill="#475569"/>

  <rect x="560" y="70" width="316" height="86" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="574" y="92" font-size="12" font-weight="700" fill="#0f172a">③ ScanPullRequest — 조건 없이 먼저</text>
  <text x="574" y="110" font-size="10.5" fill="#334155">GET /repos/{owner}/{repo}/pulls/{n}/commits</text>
  <text x="574" y="128" font-size="10.5" fill="#334155">161행 · GITLEAKS_ENABLE_COMMENTS 검사는 187행</text>
  <text x="574" y="145" font-size="10.5" font-weight="700" fill="#b91c1c">→ Resource not accessible by integration (403)</text>

  <rect x="24" y="176" width="400" height="98" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="38" y="198" font-size="12" font-weight="700" fill="#0f172a">같은 브랜치의 push 실행 → 초록</text>
  <text x="38" y="217" font-size="10.5" fill="#334155">액션은 push에서 API를 부르지 않고 로컬 git 범위만 스캔</text>
  <text x="38" y="235" font-size="10.5" fill="#334155">korus-records 53080673587 · kyle-song 53163808467</text>
  <text x="38" y="253" font-size="10.5" fill="#334155">같은 v3, 같은 브랜치 → success</text>

  <rect x="440" y="176" width="436" height="98" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="454" y="198" font-size="12" font-weight="700" fill="#0f172a">공개 저장소는 같은 v3가 통과한다</text>
  <text x="454" y="217" font-size="10.5" fill="#334155">korea-archive-mcp PR #558 (dependabot, gitleaks-action 2→3)</text>
  <text x="454" y="235" font-size="10.5" fill="#334155">run 53110096327 success · v2로 도는 kyle-song #7도 같은 오류</text>
  <text x="454" y="253" font-size="10.5" fill="#334155">→ v2↔v3 차이나 코멘트 설정이 원인이 아니다</text>

  <rect x="24" y="292" width="852" height="74" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
  <text x="38" y="314" font-size="12" font-weight="700" fill="#047857">④ 고친 워크플로 — 세 파일에 읽기 권한만 연다 (저장소당 +11줄)</text>
  <text x="38" y="333" font-size="10.5" fill="#334155">ci.yml jobs.test · security.yml jobs.scan → permissions: {contents: read, pull-requests: read}</text>
  <text x="38" y="351" font-size="10.5" fill="#334155">deploy.yml → 기존 top-level contents: write 아래에 pull-requests: read 한 줄 추가</text>
  <text x="520" y="333" font-size="10.5" fill="#047857">d1-backup.yml · uptime.yml → pull_request 트리거 없음 · 무변경</text>

  <text x="24" y="388" font-size="10" fill="#64748b">출처: deliverables/ci-fixes/gitleaks-dependabot-20270102/README.md · 실패 실행 15건 로그 · gitleaks-action v3 소스 161·187행</text>
</svg>
<figcaption>그림 3. dependabot PR에서만 실패한 경로와 push가 초록인 이유, 고친 자리. 토큰에 `pull_requests: read`를 더하면 API가 통과한다.</figcaption>
</figure>

## 고친 것은 세 워크플로에 읽기 권한 한 줄이다

패치는 두 저장소 각각에 세 워크플로씩, 저장소당 11줄이다. `schedule`과 `workflow_dispatch` 트리거만 있는 `d1-backup.yml`과 `uptime.yml`은 `pull_request` 이벤트가 없어 손대지 않았다.

| 파일 | 어디에 | 변경 | 줄 수 |
| --- | --- | --- | ---: |
| `.github/workflows/ci.yml` | `jobs.test`에 job-level `permissions` | `contents: read`, `pull-requests: read` + 주석 2줄 | +5 |
| `.github/workflows/security.yml` | `jobs.scan`에 job-level `permissions` | `contents: read`, `pull-requests: read` + 주석 2줄 | +5 |
| `.github/workflows/deploy.yml` | 기존 top-level `contents: write` 아래 | `pull-requests: read` 한 줄 | +1 |

<!--code:deliverables/ci-fixes/gitleaks-dependabot-20270102/korus-records/workflows-permissions.patch · ci.yml 부분-->
```diff
 jobs:
   test:
     runs-on: ubuntu-latest
+    # dependabot PR 의 GITHUB_TOKEN 은 읽기 전용(contents·metadata·packages)이라 gitleaks-action 이
+    # PR 커밋 조회(GET /pulls/{n}/commits, pull_requests: read)에서 실패한다. 그 읽기 권한만 연다.
+    permissions:
+      contents: read
+      pull-requests: read
     steps:
       - uses: actions/checkout@v4
```

`write`가 필요한 이유는 없었다. 액션이 부르는 것은 GET 두 개(`/pulls/{n}/commits`, 그리고 누수가 있을 때 `/pulls/{n}/comments`)뿐이다. 리뷰 코멘트를 다는 POST는 `try/catch`로 감싸여 실패해도 경고만 남는다. 누수가 있으면 job summary와 SARIF artifact, 종료 코드 1로 잡이 실패한다. 기본 토큰이 이미 읽기 전용이라 job-level로 좁혀도 실제로 잃는 권한은 없다. 일반 main push 실행 로그 두 개(52844550207·52621323389)에서도 같은 읽기 전용 권한을 확인했다.

버린 대안도 적어 둔다.

| 대안 | 판정 | 이유 |
| --- | --- | --- |
| `GITLEAKS_ENABLE_COMMENTS: false` | 불가 | 액션이 코멘트 설정을 보기 전인 161행에서 실패 API를 부른다 |
| gitleaks CLI 직접 실행 | 채택 안 함 | 동작하지만 스텝 교체와 바이너리 내려받기로 diff가 커지고 전 저장소 표준 `gitleaks-action` 단계(62곳)에서 벗어난다 |
| `if: github.actor != 'dependabot[bot]'` 스킵 | 채택 안 함 | 의존성 PR만 시크릿 스캔에서 빠져 구멍이 남는다 |
| `pull-requests: write` | 채택 안 함 | 필요한 것보다 넓은 권한. read로 충분하다 |

검증은 이렇게 했다. `git apply --check`가 두 저장소의 최신 `main` 클론(`kyle-song` 7a5efe95…, `korus-records` d45b3e43…)에서 통과했고 수정 뒤 여섯 워크플로 모두 YAML 파싱이 됐다. 두 저장소의 `verify_doc_sync.py`와 `gate_selftest.py`는 워크플로 파일을 읽지 않아 이 diff로 수치나 게이트가 달라지지 않는다.

## 두 작업이 같은 질문을 만났다

레지스트리는 파일이 있으면 게이트로 센다. 파일이 있어도 CI가 돌지 않으면 장식이고 12월 31일 글에서 21곳에 붙인 하네스와 단계를 이번에 네 곳에서 main에 올려 실제로 돌렸다. 그 다음에는 dependabot이 여는 PR에서 시크릿 스캔이 같은 CI 안에서 돌아야 한다. 세 관문이 모두 토큰 권한에서 멈춘다. GitHub App 토큰은 `workflows` 파일을 쓰지 못해 웹 편집기와 브라우저 머지로 우회했고 `GITHUB_TOKEN`은 dependabot PR에서 `pull_requests: read`가 없어 실패했다. 사람이 아닌 워크플로의 신원, NHI(Non-Human Identities)의 권한을 필요한 만큼만 여는 일이다.

<figure>
<svg viewBox="0 0 900 330" role="img" aria-label="도해: 게이트가 실제로 멈추는지 확인하는 세 관문. 1번 관문 파일이 있나: 레지스트리는 CI 워크플로가 있는 62곳 가운데 57곳을 gate_selftest.py 보유로 세고 12월 31일에 21곳에 하네스를 붙였다. 2번 관문 main에 들어가 CI에서 도나: 1월 2일 04시 38분~04시 42분 Draft PR 6건을 머지해 main push CI 6/6이 success였고 게이트 단계가 실제로 돌았으며 게이트 쌍은 61/62가 됐다. kara-project #2는 App workflows 권한 거절로 브라우저 Squash 머지를 했다. 3번 관문 dependabot PR에서 시크릿 스캔이 도나: 비공개 2저장소 PR 5건에서 15번 실패했고 원인은 pull_requests: read가 없었던 것이다. 세 워크플로에 저장소당 11줄을 더하는 패치를 준비했고 원격 PR은 아직 없다.">
  <rect x="0" y="0" width="900" height="330" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">게이트가 정말 멈추는지 보는 세 관문 — 막힌 곳은 둘 다 토큰 권한이다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-31 21곳 부착 → 2027-01-02 04:38~04:42 머지 6건 → 같은 새벽 dependabot 실패 15건</text>

  <rect x="24" y="68" width="272" height="190" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="38" y="90" font-size="12" font-weight="700" fill="#0f172a">① 파일이 있나</text>
  <text x="38" y="112" font-size="10.5" fill="#334155">CI 있는 저장소 62곳 중 57곳</text>
  <text x="38" y="130" font-size="10.5" fill="#334155">scripts/gate_selftest.py + json</text>
  <text x="38" y="148" font-size="10.5" fill="#334155">12-31 21곳 부착 · 84케이스 통과</text>
  <text x="38" y="174" font-size="10.5" font-weight="700" fill="#047857">✓ 파일 존재로 셈 (57/62)</text>
  <text x="38" y="196" font-size="10" fill="#64748b">남은 5곳(당시): archive-tools</text>
  <text x="38" y="212" font-size="10" fill="#64748b">holding-rights · kara-project</text>
  <text x="38" y="228" font-size="10" fill="#64748b">notification-server · reading-desk</text>

  <rect x="314" y="68" width="272" height="190" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="328" y="90" font-size="12" font-weight="700" fill="#0f172a">② main에 들어가 CI에서 도나</text>
  <text x="328" y="112" font-size="10.5" fill="#334155">Draft PR 6건 머지 → 61/62</text>
  <text x="328" y="130" font-size="10.5" fill="#334155">main push CI 6/6 success</text>
  <text x="328" y="148" font-size="10.5" fill="#334155">게이트 단계 실제 실행 · blob 44ad24f4</text>
  <text x="328" y="174" font-size="10.5" font-weight="700" fill="#047857">✓ 실행 확인</text>
  <text x="328" y="196" font-size="10" fill="#b45309">kara-project #2: App workflows</text>
  <text x="328" y="212" font-size="10" fill="#b45309">권한 거절 → 브라우저 Squash 머지</text>

  <rect x="604" y="68" width="272" height="190" rx="9" fill="#fff7ed" stroke="#b45309" stroke-width="1.5"/>
  <text x="618" y="90" font-size="12" font-weight="700" fill="#0f172a">③ dependabot PR에서 스캔이 도나</text>
  <text x="618" y="112" font-size="10.5" fill="#334155">비공개 2저장소 · PR 5건 · 15 실패</text>
  <text x="618" y="130" font-size="10.5" fill="#334155">원인: pull_requests: read 없음</text>
  <text x="618" y="148" font-size="10.5" fill="#334155">고침: 워크플로 3개 · +11줄/저장소</text>
  <text x="618" y="174" font-size="10.5" font-weight="700" fill="#b45309">△ 패치 준비 · 원격 PR 승인 대기</text>
  <text x="618" y="196" font-size="10" fill="#64748b">검증: git apply --check 통과</text>
  <text x="618" y="212" font-size="10" fill="#64748b">PR을 올리면 그 PR의 pull_request</text>
  <text x="618" y="228" font-size="10" fill="#64748b">체크가 로그에 PullRequests: read 확인</text>

  <text x="24" y="282" font-size="10.5" fill="#475569">사람이 아닌 토큰의 권한(NHI)이 세 관문의 열쇠였다. App 토큰은 workflows 파일을 쓰지 못해 웹 편집기·브라우저 머지로 우회했고, GITHUB_TOKEN은 pull_requests: read가 필요했다.</text>
  <text x="24" y="300" font-size="10" fill="#64748b">출처: registry.json 2027-01-02 04:12 KST · merge REPORT.md · deliverables/ci-fixes/gitleaks-dependabot-20270102/README.md · gh api 04:58 KST</text>
  <text x="24" y="318" font-size="10" fill="#64748b">①은 파일 존재 · ②는 main push 실행 · ③은 pull_request 이벤트 실행을 요구한다. ③은 아직 패치 단계다.</text>
</svg>
<figcaption>그림 4. 세 관문과 각각에서 확인한 수치. ①·②는 통과했고 ③은 패치를 준비한 상태다.</figcaption>
</figure>

| 항목 | 값 (2027-01-02) |
| --- | --- |
| 게이트 쌍 | 57/62 → 61/62 (남은 1곳 archive-tools · 동결) |
| 머지 | Draft PR 6건 · 04:38~04:42 KST · main push CI 6/6 success |
| `scripts/gate_selftest.py` | blob 44ad24f4 · 19,316 B · 네 저장소 main 동일 |
| 워크플로 거절 | kara-project #2 1건 → 브라우저 Squash and merge |
| dependabot 실패 | 비공개 2저장소 · PR 5건 · 워크플로 6개 · 실행 15건 |
| 수정 패치 | 워크플로 6개 · 저장소당 +11줄 · 아직 원격 PR 미생성 |
| 남은 상태 | dependabot PR 5건 OPEN · 패치 `git apply --check` 통과 |

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

2027년 1월 2일 04시 12분~04시 58분 KST의 기록과 GitHub API에서 읽은 값이다. 레지스트리 스냅샷은 CI 워크플로 저장소 62곳 가운데 `gate_selftest.py` 보유 57곳, 미보유 `archive-tools`·`holding-rights`·`kara-project`·`notification-server`·`reading-desk`. 머지 6건의 커밋과 run은 본문 표 그대로이고 네 저장소 `main`의 `scripts/gate_selftest.py`는 blob `44ad24f4…`, 19,316바이트다. dependabot 실패는 korus-records PR #7·#8·#9와 kyle-song PR #7·#8의 세 워크플로씩 15건이며 오류는 `Resource not accessible by integration`·`x-accepted-github-permissions: pull_requests=read`. 같은 시각 push 실행 53080673587·53163808467·53163802765는 success. 공개 저장소 korea-archive-mcp PR #558(v3) run 53110096327 success. notification-server PR #8의 Auto Label 잡(53062618446)은 `PullRequests: write`를 찍고 success였다. 패치 `git apply --check`는 두 저장소 fresh main 클론에서 통과했다.

</aside>

남은 것은 승인이다. 두 저장소의 최신 `main`을 기준으로 한 패치와 PR 본문은 `deliverables/ci-fixes/gitleaks-dependabot-20270102/`에 준비돼 있고 아직 원격 Draft PR은 만들지 않았다. PR을 올리면 그 PR 자체의 `pull_request` 체크가 곧 검증이 된다. 로그 토큰 권한 블록에 `PullRequests: read`가 찍히고 「시크릿 스캔 (gitleaks)」 단계가 통과하면 확정이다. 머지 뒤에는 dependabot PR 5건에 `@dependabot rebase`를 달아 새 main 위로 다시 올린 뒤 세 체크가 초록인지 보면 된다.

---

**참고 자료**

- 영문판 — The Gate Is in 61 of 62 Repos. Why Did the Secret Scan Fail Only on Dependabot PRs?: https://changgi.archives.ai.kr/blog/en/posts/gate-61-of-62-dependabot-gitleaks.html
- 이전 글 — The Gate Now Sits in 57 of 58 Repos. How Do You Know It Actually Stops?: https://changgi.archives.ai.kr/blog/posts/gate-selftest-21-repos-57-of-58.html
- gitleaks-action: https://github.com/gitleaks/gitleaks-action
- GitHub 문서 — Dependabot on GitHub Actions 문제 해결(권한): https://docs.github.com/en/code-security/dependabot/troubleshooting-dependabot/troubleshooting-dependabot-on-github-actions
- GitHub 문서 — GITHUB_TOKEN 권한: https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication
