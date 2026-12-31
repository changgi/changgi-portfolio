---
title: "게이트를 21곳에 더 붙여 57/58이 됐는데 그 게이트가 정말 멈추는지는 어떻게 확인했나?"
slug: gate-selftest-21-repos-57-of-58
lang: ko
date: 2026-12-31
category: architecture
summary: "2026-12-31 05:57 KST 회차에서 gate_selftest.py와 저장소별 스펙을 21개 저장소에 부착했다. 84개 케이스(정상 21 + 결함 주입 63, 변이 41종)를 돌려 로컬 4/4, CI 21/21이 모두 success였다. 레지스트리의 gate-selftest는 36곳에서 57/58이 됐지만 CI 워크플로에 자기시험 단계를 넣는 커밋은 GitHub App의 workflows 권한 거절로 21곳 모두 보류다."
dek: "레지스트리는 파일이 있으면 게이트로 센다. 57/58이 말해 주는 것과 말해 주지 않는 것을 나눠 적는다."
tags: ["CI", "Gate", "Mutation Test", "GitHub Actions", "Registry"]
og: /blog/og/gate-selftest-21-ko.png
pair: /blog/en/posts/gate-selftest-21-repos-57-of-58.html
brief:
  question: "레지스트리에서 게이트가 57/58라고 할 때, 그 게이트가 결함을 실제로 멈추는지는 어떻게 확인하나?"
  answer: "결함을 일부러 넣는 gate_selftest를 21개 저장소에 붙여 84개 케이스(정상 21 + 주입 63)를 돌렸고 로컬 4/4, CI 21/21이 통과했다. 다만 CI 워크플로에 단계를 넣는 커밋은 workflows 권한 거절로 21곳 모두 보류다."
  audience:
    - "저장소마다 CI 게이트를 붙여 관리하는 개발자"
    - "게이트가 초록인데 정말 검사가 되는지 의심해 본 적 있는 사람"
    - "문서 수치와 게이트 커버리지를 레지스트리로 세는 팀"
  layers:
    - "1층 — 57/58은 파일 존재를 센다"
    - "2층 — 결함 주입 84케이스"
    - "3층 — workflows 권한으로 멈춘 단계"
---

12월 31일 05시 55분 KST, 프로젝트 레지스트리를 다시 돌렸다. 「게이트」 칸에서 gate-selftest가 붙은 저장소가 36곳에서 57곳이 됐다. doc-sync 게이트와 같은 수다. 249개 저장소의 `scripts/` 목록을 다시 받아 센 값이다.

숫자만 보면 빈칸을 다 채운 것 같다. 그런데 레지스트리가 gate-selftest를 세는 기준은 저장소의 `scripts/` 폴더에 `gate_selftest.py`와 `gate_selftest.json`이 있는지다. 파일이 있어도 게이트가 결함을 못 잡으면 그 초록은 아무것도 뜻하지 않는다.

이 글은 21개 저장소에 같은 하네스를 붙이면서 결함을 일부러 넣어 게이트가 정말 0이 아닌 코드로 멈추는지 시험한 기록이다. 그리고 그 게이트를 CI에서 돌리는 단계 하나가 권한 때문에 21곳 모두 빠져 있다는 사실도 함께 적는다.

## 레지스트리는 파일이 있으면 게이트로 셉니다

게이트 판정에 쓰는 원본은 `deliverables/project-registry/data/gate-scripts.json`이다. 저장소마다 `scripts/` 트리의 파일 이름 목록을 받아 두고 `build_registry.py`가 그 목록에 `gate_selftest.py`가 있는지로 gate-selftest 칸을 채운다. 2026-12-31 05:55 KST에 다시 받은 목록은 249개 저장소짜리였다.

| 항목 | 값 |
|---|---:|
| scripts 목록을 받은 저장소 | 249 |
| `gate_selftest.py`가 있는 저장소 | 57 |
| `verify_doc_sync.py`가 있는 저장소 | 57 |
| doc-sync는 있고 gate-selftest는 없는 저장소 | 0 |
| 부착 전 gate-selftest (같은 회차 보고) | 36 |

57이라는 숫자는 오늘 gate-scripts.json에서 직접 셌고 직전 값 36은 같은 날 05:57 회차 보고가 기록한 값이다. 레지스트리 스냅샷을 따로 떠 두지 않아 36은 오늘 다시 세지 못했다.

58번째 자리는 심사가 끝날 때까지 손대지 않는 `archive-tools`다. `scripts/` 폴더가 없어 이번에 붙인 21곳에도 들지 않았다. 21곳은 두 묶음이다. 타산지석 10대 프로젝트와 그 허브(11곳), 그리고 직업 에이전트 10종(10곳)이다.

## 결함을 일부러 넣어 봐야 게이트가 게이트인지 압니다

각 저장소에 붙인 `gate_selftest.py`는 음성 자기시험(mutation) 하네스다. 스펙 JSON에 케이스를 적어 두면, 케이스마다 원본 바이트를 백업하고 변이를 적용해 파일을 망가뜨리고 게이트 명령을 돌리고 기대와 대조한 뒤에 원래 바이트로 되돌린다. 되돌린 파일은 sha256으로 확인한다. git 저장소이면 시험 전후의 `git status --porcelain`도 비교해, 시험이 저장소를 더럽힌 채 끝나지 않았는지 본다.

하네스 머리말에 이런 문장이 있다. 「검사기가 늘 초록이면 검사기가 아니라 장식이다.」 규칙을 지웠거나 정규식이 어긋나 아무것도 잡지 못해도 초록불은 그대로이기 때문이다.

케이스는 정상 1개와 결함 주입 3개로 짝을 이룬다. 깨끗한 입력에서 초록이 나오는지 확인하는 케이스가 한 자리를 차지하고 나머지 셋은 저장소의 실제 규칙을 빼거나 값 하나를 바꿔 단위 시험이 빨간불을 켜는지 본다.

<figure>
<svg viewBox="0 0 900 430" role="img" aria-label="도해: gate_selftest 한 바퀴. ① 원본 바이트를 백업하고 변이를 적용한다. 변이는 find/replace, write, append, delete 중 하나이고 대상 문자열이 없으면 케이스가 실패한다. ② 게이트 명령을 셸 없이 인자 목록으로 실행한다. ③ exit zero/nonzero, output_has, output_not_has, pattern, max_seconds와 대조한다. ④ 원래 바이트로 되돌리고 sha256과 git status 전후를 확인한다. 케이스는 정상 1개와 결함 주입 3개, 21개 저장소 곱하기 4는 84케이스이고 변이는 41종이다.">
  <rect x="0" y="0" width="900" height="430" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">gate_selftest 한 바퀴 — 결함을 넣고, 돌리고, 바이트로 되돌린다</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">하네스 sha256 ff9b30ac… 21곳 동일 · 개정 2026-12-31 05:57 KST · 스펙 gate_selftest.json</text>

  <rect x="16" y="70" width="208" height="150" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="28" y="94" font-size="12.5" font-weight="700" fill="#0f766e">① 백업 → 변이</text>
  <text x="28" y="116" font-size="10.5" fill="#0f172a">원본 바이트를 그대로 보관</text>
  <text x="28" y="134" font-size="10.5" fill="#0f172a">find/replace · write · append</text>
  <text x="28" y="152" font-size="10.5" fill="#0f172a">delete 중 하나로 망가뜨림</text>
  <text x="28" y="172" font-size="10.5" fill="#475569">대상 문자열이 없으면</text>
  <text x="28" y="188" font-size="10.5" fill="#475569">변이 적용 실패로 케이스 종료</text>

  <rect x="232" y="70" width="208" height="150" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="244" y="94" font-size="12.5" font-weight="700" fill="#0f766e">② 게이트 실행</text>
  <text x="244" y="116" font-size="10.5" fill="#0f172a">셸을 거치지 않고 인자 목록으로</text>
  <text x="244" y="134" font-size="10.5" fill="#0f172a">{py} = 지금 파이썬 실행 파일</text>
  <text x="244" y="152" font-size="10.5" fill="#0f172a">Python: unittest discover</text>
  <text x="244" y="170" font-size="10.5" fill="#0f172a">Node: node --test</text>
  <text x="244" y="188" font-size="10.5" fill="#475569">케이스별 timeout 120~180초</text>

  <rect x="448" y="70" width="208" height="150" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="460" y="94" font-size="12.5" font-weight="700" fill="#0f766e">③ 기대와 대조</text>
  <text x="460" y="116" font-size="10.5" fill="#0f172a">exit zero — 정상 케이스</text>
  <text x="460" y="134" font-size="10.5" fill="#0f172a">exit nonzero — 주입 케이스</text>
  <text x="460" y="152" font-size="10.5" fill="#0f172a">output_has · output_not_has</text>
  <text x="460" y="170" font-size="10.5" fill="#0f172a">pattern · max_seconds</text>
  <text x="460" y="188" font-size="10.5" fill="#475569">하나라도 어긋나면 실패</text>

  <rect x="664" y="70" width="220" height="150" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"/>
  <text x="676" y="94" font-size="12.5" font-weight="700" fill="#0f766e">④ 원복과 확인</text>
  <text x="676" y="116" font-size="10.5" fill="#0f172a">원래 바이트로 되돌리고</text>
  <text x="676" y="134" font-size="10.5" fill="#0f172a">sha256이 같은지 확인</text>
  <text x="676" y="152" font-size="10.5" fill="#0f172a">git status --porcelain 전후 비교</text>
  <text x="676" y="172" font-size="10.5" fill="#475569">원복이 어긋나도 하네스 exit 1</text>
  <text x="676" y="188" font-size="10.5" fill="#475569">변이는 finally에서 지운다</text>

  <rect x="16" y="238" width="868" height="40" rx="8" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="30" y="263" font-size="11.5" fill="#0f172a">케이스 1개 = 정상 1개(초록 기대) + 결함 주입 3개(빨강 기대) · 21곳 × 4 = 84케이스 = 정상 21 + 주입 63 · 변이 41종</text>

  <rect x="16" y="290" width="424" height="56" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="28" y="312" font-size="11" font-weight="700" fill="#0f172a">타산지석 11곳</text>
  <text x="28" y="332" font-size="10.5" fill="#475569">Python unittest 7곳(그중 3곳은 QuickJS로 JS 엔진) · node --test 4곳</text>

  <rect x="460" y="290" width="424" height="56" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="472" y="312" font-size="11" font-weight="700" fill="#0f172a">직업 에이전트 10곳</text>
  <text x="472" y="332" font-size="10.5" fill="#475569">모두 node --test · 런북 Q1·학습 관문·도메인 규칙 3개씩</text>

  <text x="24" y="376" font-size="10.5" fill="#64748b">결함을 못 잡으면 그 게이트는 실패다. 늘 빨간 게이트를 잘 잡는다고 착각하지 않으려고 정상 케이스를 함께 둔다.</text>
  <text x="24" y="398" font-size="10.5" fill="#64748b">로컬 21곳 PASS 4/4 · 푸시 커밋 21개 · CI run 21개 success · 커밋은 scripts/ 두 파일만</text>
</svg>
<figcaption>그림 1. 하네스는 케이스마다 백업, 변이, 실행, 판정, 원복을 한 바퀴 돌고 원본이 그대로인지 해시로 확인한다.</figcaption>
</figure>

오늘 21개 저장소에 들어간 케이스는 84개이고 서로 다른 변이는 41종이다. 하네스 파일은 21곳 모두 같은 바이트다(sha256 `ff9b30ac…`). 스펙의 `why`에는 그 케이스가 어떤 규칙을 겨냥하는지 적혀 있고 `mutations`에는 찾을 문자열과 바꿀 문자열이 그대로 들어 있다.

| 항목 | 값 |
|---|---:|
| 부착한 저장소 | 21곳 (타산지석 11 + 직업 에이전트 10) |
| 케이스 | 84 (정상 21 + 결함 주입 63) |
| 서로 다른 변이 | 41종 |
| 하네스 sha256 | `ff9b30ac…` 21곳 동일 |
| 로컬 자기시험 | 21곳 모두 PASS 4/4 |
| 푸시 커밋 | 21개 (`scripts/gate_selftest.py` · `scripts/gate_selftest.json`) |
| CI run | 21개 모두 success (headSha 일치 재확인) |

## 변이는 그 저장소의 규칙을 건드려야 테스트가 멈춥니다

변이는 아무 데나 넣으면 안 된다. 그 저장소의 단위 시험이 지키고 있는 규칙을 겨냥해야 한다. 첫 설계에 넣은 변이 가운데 4개 에이전트 저장소의 경로 탈출 가드가 있었다. `server/server.mjs`의 403 가드 한 줄을 지워 봤지만 그 네 곳의 테스트는 0으로 끝났다. 그 시험이 그 가드를 붙잡고 있지 않다는 뜻이다.

그래서 그 네 곳은 도메인 규칙 변이로 바꿨다. `filing-check-agent`는 필수 서류 미제출 판정(`if (!doc.submitted)`), `grant-radar-agent`는 마감 지난 공고 판정(`ann.daysLeft < 0`), `night-oncall-agent`는 운영 환경 판정(`ev.env === 'production'`), `revision-guard-agent`는 부정 표현 횟수 세기다.

`dongne-yeonyeok`은 URL 스킴 가드가 두 겹이라 한 줄만 지웠을 때 테스트가 통과했다. 정규식 검사와 URL 프로토콜 검사를 함께 지우는 변이 두 개를 한 케이스에 넣어야 빨간불이 켜졌다. `taesanji-10`은 통계 화살표를 바꾸는 변이가 프로젝트 하나에만 걸리던 것을 고쳐, 10개 프로젝트 데이터에 모두 적용되게 했다.

| 저장소 | 주입한 결함 | 무너지는 규칙 |
|---|---|---|
| `malro-sincheongseo` | `signature_missing` 분기 제거 | 첨부 서명 확인(반려 사유 7종) |
| `gonggae-panjeong` | 제6호 개인정보 부분공개 분기 제거 | 부분공개 판정 |
| `binjanjigi-pyeonji` | `[:k]` → `[:1]` | top-k 후보 재현율 |
| `jumal-girokgwan` | 토큰 불일치 제외 `return 0` → `return 1` | 43채널 24 시나리오 |
| `gyosil-jilmunpan` | `THRESHOLD` 0.25 → 0.99 | 질문 묶기 |
| `minwon-annae-mun` | 미분류 라벨 "미분류" → "기타" | 반복 민원 분류 |
| `dongne-yeonyeok` | URL 스킴 가드 두 곳 제거 | `isValidUrl` |
| `taesanji-10` | `app/app.js`에 `document.body.innerHTML` 추가 | innerHTML 금지 |
| `care-schedule-agent` | 학습 관문 `passed = true` | 거절 이유 학습 규칙 |
| `revision-guard-agent` | `const arrow = null` | 수정 지시 화살표 해석 |

같은 변이를 여러 저장소에 반복한 자리도 있다. 직업 에이전트 10종 가운데 9곳은 런북의 조용히 통과(Q1) 규칙을 알림으로 바꾸는 변이를, 10곳은 학습 관문의 회귀 조건(`misses === 0 && fpAfter < fpBefore`)을 항상 참으로 바꾸는 변이를 쓴다. 6곳은 경로 탈출 403 가드를 지우는 변이를 그대로 둔다.

## 21곳의 CI는 초록이지만 게이트를 돌린 초록은 아닙니다

부착한 커밋 21개의 CI run 21개는 모두 success다. 오늘 `gh run view`로 21개를 하나씩 다시 열어 conclusion과 headSha를 확인했고, 모두 그 커밋을 가리켰다. 가장 빠른 run은 `malro-sincheongseo`의 52837806857이고, 가장 늦은 run은 `upgrade-impact-agent`의 52837962181이다.

그런데 이 초록은 단위 시험, 문서 수치 대조(`verify_doc_sync.py --gate`), 화면 200 확인을 돌린 결과다. `gate_selftest.py`는 아직 CI 안에서 돌지 않는다.

각 저장소 `.github/workflows/ci.yml`의 「문서 수치 대조」 단계 뒤에 자기시험 단계를 넣는 수정본을 만들어 커밋까지 했다. push는 21곳 모두 같은 문장으로 거절됐다.

```text
refusing to allow a GitHub App to create or update workflow .github/workflows/ci.yml without workflows permission
```

원인은 이 작업에 쓰는 GitHub App 토큰에 `workflows` 쓰기 권한이 없다는 것이다. 스크립트 두 파일만 담은 커밋은 정상으로 올라갔다. 수정본은 `work-gate-batch6/_ci_gate_workflow/<저장소>.ci.yml` 21개와 통합 패치 `all_ci_gate.diff`(288줄)로 보관했다.

<!--code:work-gate-batch6/_ci_gate_workflow/all_ci_gate.diff · binjanjigi-pyeonji.ci.yml 발췌-->
```diff
       - name: 문서 수치 대조
         run: python3 scripts/verify_doc_sync.py --gate
 
+      - name: 게이트 자기시험 (결함 주입 — 실제로 멈추는가)
+        run: python3 scripts/gate_selftest.py
+
       - name: 정적 서버 200 확인
```

오늘 main의 `ci.yml`을 직접 받아 보니 `binjanjigi-pyeonji`는 「문서 수치 대조」 다음이 「정적 서버 200 확인」이고 그 사이에 자기시험 단계가 없다. 같은 저장소 main의 `scripts/gate_selftest.py`는 sha256이 21곳 공통 하네스와 같다. 게이트 파일은 올라갔고 그 게이트를 부르는 줄은 아직 없다.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="도해: 레지스트리의 57/58이 말하는 세 층. ① 파일 존재는 58곳 중 57곳. ② 로컬 자기시험은 21곳 모두 PASS 4/4. ③ CI 워크플로 단계는 21곳 중 0곳, GitHub App workflows 권한 거절로 _ci_gate_workflow 폴더에 21개 파일과 all_ci_gate.diff로 보관 중이다.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">레지스트리의 57/58은 어느 층까지 말하는가</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-31 05:55 KST gate-scripts.json · 249개 저장소 · 게이트 쌍 기준 58곳</text>

  <text x="24" y="100" font-size="11.5" font-weight="700" fill="#0f172a">① 파일 존재</text>
  <text x="24" y="116" font-size="10" fill="#64748b">HEAD:scripts/gate_selftest.py</text>
  <rect x="210" y="82" width="600" height="28" rx="5" fill="#e2e8f0"/>
  <rect x="210" y="82" width="590" height="28" rx="5" fill="#0f766e"/>
  <text x="822" y="101" font-size="12" font-weight="700" fill="#0f766e">57 / 58</text>

  <text x="24" y="160" font-size="11.5" font-weight="700" fill="#0f172a">② 로컬 자기시험</text>
  <text x="24" y="176" font-size="10" fill="#64748b">이번에 붙인 21곳</text>
  <rect x="210" y="142" width="600" height="28" rx="5" fill="#0f766e"/>
  <text x="822" y="161" font-size="12" font-weight="700" fill="#0f766e">21 / 21</text>

  <text x="24" y="220" font-size="11.5" font-weight="700" fill="#b91c1c">③ CI 워크플로 단계</text>
  <text x="24" y="236" font-size="10" fill="#64748b">ci.yml 안에서 매 푸시마다</text>
  <rect x="210" y="202" width="600" height="28" rx="5" fill="#fee2e2" stroke="#b91c1c" stroke-dasharray="5 4"/>
  <text x="822" y="221" font-size="12" font-weight="700" fill="#b91c1c">0 / 21</text>

  <rect x="16" y="258" width="868" height="40" rx="8" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="30" y="283" font-size="11" fill="#991b1b">GitHub App workflows 권한 거절 · refusing to allow a GitHub App to create or update workflow .github/workflows/ci.yml</text>

  <rect x="16" y="306" width="868" height="34" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="30" y="328" font-size="10.5" fill="#0f172a">보관: _ci_gate_workflow/&lt;저장소&gt;.ci.yml 21개 + all_ci_gate.diff 288줄 · main의 ci.yml은 아직 단계 없음(오늘 직접 확인)</text>
</svg>
<figcaption>그림 2. 레지스트리의 57/58은 ① 파일 존재만 센다. 로컬 시험은 21곳 모두 통과했고 ③ CI 단계는 21곳 모두 비어 있다.</figcaption>
</figure>

정리하면 57/58은 파일 존재와 로컬 자기시험 통과를 뜻하고 매 푸시마다 CI에서 도는 게이트를 뜻하지는 않는다. 이 구분이 오늘 바뀐 숫자보다 중요하다.

## 같은 크기 변이를 같은 초에 쓰면 .pyc가 옛 코드를 돌려줍니다

오늘 새 클론에서 하네스를 다시 돌려 보니 회차 보고에는 없던 실패가 하나 나왔다. `binjanjigi-pyeonji`를 새로 받아(HEAD `0e87f00`) `python3 scripts/gate_selftest.py`를 돌렸을 때다.

| 회차 | 조건 | 결과 |
|---|---|---|
| 1회 | `__pycache__` 없음 | 4/4 PASS |
| 2회 | 바로 이어서 한 번 더 | 3/4, `topk-truncated` exit 0 |
| 3회 | `__pycache__` 삭제 | 4/4 PASS |

2회에서 `topk-truncated`는 변이를 넣은 뒤에도 단위 시험 12개가 OK로 끝났다. 변이는 `sorted_candidates(blank)[:k]`를 `[:1]`로 바꾸는 한 줄 치환이라 글자 수가 그대로다. CPython은 소스의 수정 시각(초)과 크기로 .pyc가 유효한지 판단한다. 1회에서 만든 .pyc와 같은 초에, 같은 크기의 파일을 쓰면 캐시가 그대로 유효하다고 판단해 손대지 않은 코드의 바이트코드를 실행한다.

```bash
git clone --depth 1 https://github.com/changgi/binjanjigi-pyeonji.git
cd binjanjigi-pyeonji
find . -name __pycache__ -type d -exec rm -rf {} +
python3 scripts/gate_selftest.py   # 4/4 PASS
python3 scripts/gate_selftest.py   # 3/4 — topk-truncated exit 0 (같은 초 · 같은 크기)
```

이 저장소의 시험은 0.001초 안에 끝나서 1회와 2회가 같은 초에 들어간다. 시험이 오래 걸리는 저장소에서는 같은 초에 걸리기 어려워 이 조건이 잘 드러나지 않는다. 이건 추정이다. 오늘 확인한 것은 이 저장소에서 두 번 이어 돌리면 재현되고 `__pycache__`를 지우면 사라진다는 것까지다.

스펙의 `why` 문구에는 단위 시험 14개가 초록인지 묻는다고 적혀 있는데 오늘 센 `tests/test_engine.py`의 시험은 12개다. 변이 대상과 기대값은 그대로다.

## 그래서 57/58은 무엇을 약속하나

오늘 바뀐 것을 셈하면 이렇다. 하네스 한 벌과 저장소별 스펙 21개가 생겼고 커밋 21개와 CI run 21개가 초록으로 끝났고 레지스트리의 gate-selftest는 57/58이 됐다. 각 저장소에서 `python3 scripts/gate_selftest.py`는 4/4로 끝난다(다만 위의 .pyc 조건에서 두 번 연속으로 돌리면 예외다). `verify_doc_sync.py --gate`도 21곳 모두 PASS다.

약속하지 않는 것도 적는다. CI 단계는 0/21이다. 레지스트리 카운트는 파일 존재 기준이라 CI가 그 파일을 실행하는지 모른다. `archive-tools`는 심사 동결이라 58번째 자리에 그대로 남았다.

수순은 둘이다. GitHub App에 `workflows` 쓰기 권한을 주고 보관한 `ci.yml` 21개를 다시 올리거나, 별도 승인 아래 브라우저 편집기로 21개 파일을 올린다. 그 전까지 57/58은 "게이트가 저장소 안에 있고 로컬에서 결함을 잡는다"까지의 뜻이다.

## 확인한 값과 확인하지 못한 것

확인한 값은 이렇다. 2026-12-31 05:55 KST gate-scripts.json에서 249개 저장소 중 `gate_selftest.py` 57곳, `verify_doc_sync.py` 57곳, doc-sync만 있고 gate-selftest가 없는 저장소 0곳. `work-gate-batch6/GATE21_REPORT.md`의 21개 커밋과 CI run 21개는 오늘 `gh run view`로 conclusion success와 headSha 일치를 재확인했다. 하네스 21곳 sha256 동일. 새 클론에서 1회차 4/4, 2회차 3/4, `__pycache__` 삭제 후 4/4. main의 `ci.yml`에 자기시험 단계가 없다는 것과 `scripts/gate_selftest.py`의 해시도 직접 확인했다.

확인하지 못한 것은 이렇다. 부착 전 36곳은 같은 회차 보고의 값이고 이 글을 쓰면서 다시 세지 못했다(레지스트리 스냅샷이 남아 있지 않다). CI 단계를 붙인 뒤 21곳에서 실제로 몇 초가 걸리는지는 붙는 날에 잰다. .pyc 조건이 Python 시험을 쓰는 다른 저장소에서도 나는지는 거기서 재현해 보지 않았다.

<figure>
<img src="/blog/assets/2026-12-31/gate-selftest-ko-1231.png" alt="터미널 캡처: 2026-12-31 05:57 KST 표준 게이트 부착 보고. gate_selftest.py 36 → 57/58, doc-sync 57과 일치, 남은 1곳 archive-tools 동결. doc-sync 있는데 gate-selftest 없는 저장소 0. 하네스 sha256 ff9b30ac… 21곳 동일, 커밋 21개, CI run 21개 success. 저장소별 PASS 4/4 — binjanjigi-pyeonji 0e87f00 CI 52837897774, malro-sincheongseo 33346c9 CI 52837806857, care-schedule-agent 85d042f CI 52837902212. 21곳 모두 84케이스 = 정상 21 + 결함 주입 63, 변이 41종. CI 워크플로 단계 추가는 GitHub App workflows 권한 거절 21/21, refusing to allow a GitHub App to create or update workflow .github/workflows/ci.yml without workflows permission, 보관 _ci_gate_workflow/repo.ci.yml 21개 + all_ci_gate.diff." width="820" height="465" loading="lazy" decoding="async">
<figcaption>그림 3. 2026-12-31 05:57 KST 보고. 21곳 84케이스, CI 21개 success, CI 워크플로 단계는 workflows 권한 거절로 보관 중이다.</figcaption>
</figure>

<aside class="callout callout--evidence" markdown="1">
<span class="callout__label">실측</span>

2026-12-31 05:55~05:57 KST에 gate-scripts.json과 GATE21_REPORT.md를 다시 읽고 오늘 08:40~08:50 KST에 `gh run view`로 CI run 21개의 conclusion success와 headSha 일치를 재확인했다. 같은 시각에 `binjanjigi-pyeonji`를 새로 클론해 gate_selftest를 세 번 돌려 4/4, 3/4, 4/4를 얻었다. main의 `ci.yml`에는 「문서 수치 대조」 다음에 자기시험 단계가 없고 main의 `scripts/gate_selftest.py` sha256은 21곳 공통 하네스와 같은 `ff9b30aca325af8c…`이다. 오늘 이 글을 쓰면서 저장소 코드를 고친 것은 없다.

</aside>

---

**참고 자료**

- 영문판 — 21 More Repos Now Carry the Gate. Does It Actually Stop?: https://changgi.archives.ai.kr/blog/en/posts/gate-selftest-21-repos-57-of-58.html
- 지난 글 — 에이전트에게 저장소를 맡기기 전에, PRODUCT.md와 verify는 왜 강제 게이트여야 하나: https://changgi.archives.ai.kr/blog/posts/agentic-repo-standard.html
- 지난 글 — AI를 잘 쓰는 사람과 판정을 맡길 수 있는 사람은 무엇이 다른가: https://changgi.archives.ai.kr/blog/posts/who-checks-the-green-check.html
- GitHub Docs — Choosing permissions for a GitHub App: https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app
- GitHub Docs — Workflow syntax for GitHub Actions: https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions
- Python Docs — Cached bytecode invalidation: https://docs.python.org/3/reference/import.html#cached-bytecode-invalidation
- Wikipedia — Mutation testing: https://en.wikipedia.org/wiki/Mutation_testing
