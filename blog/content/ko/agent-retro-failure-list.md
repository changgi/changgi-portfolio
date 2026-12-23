---
title: "게이트 74단계를 지나며 알게 된 것 — 에이전트를 믿는 일은 실패 목록을 쓰는 일이다"
slug: agent-retro-failure-list
lang: ko
date: 2026-12-24
category: agents
summary: "51일 동안 에이전트의 게이트를 세우고 실패 목록을 다시 쟀다. Meta Muse의 Doc AI RAG Ops는 12월 24일 06:17에 73단계를 끝냈고 시험 1,660개 중 1,657개가 통과했다(커버리지 96.38%). NextSAST 전 조직 스캔은 22,562건에서 여섯 번의 재측정 끝에 2,856건이 됐다."
dek: "이수진 님의 AI 에이전트 회고를 읽고 우리 51일을 겹쳐 봤다. 동작하지 않던 목록의 재검증, 답 너머의 의도·탐색·도구·근거, 도메인 지식, 그리고 목표의 크기까지 네 갈래를 우리가 실제로 잰 숫자로 적는다."
tags: ["AI 에이전트", "릴리스 게이트", "회고", "하네스", "기록관리"]
og: /blog/og/agent-retro-ko.png
pair: /blog/en/posts/agent-retro-failure-list.html
brief:
  question: "에이전트가 만든 결과를 어떻게 믿고 내보내며, 틀린 것들은 어디에 남기나요?"
  answer: "실패 유형마다 게이트를 하나씩 세웠다. Doc AI RAG Ops 73단계는 1,660개 시험 중 1,657개를 통과하고 커버리지 96.38%로 끝났고, NextSAST는 22,562건을 판정표로 여섯 번 다시 재 2,856건까지 줄였다."
  audience:
    - "에이전트를 운영하며 품질 기준을 세우는 개발자"
    - "공공·금융 현장에서 AI 검증을 맡은 실무자"
    - "회고와 기록으로 팀의 기준을 남기려는 리더"
  layers:
    - "1층 — 실패 목록이 게이트가 된다"
    - "2층 — 답 말고 과정을 잰다"
    - "3층 — 도메인이 규칙을 정한다"
    - "4층 — 목표를 다시 정의한다"
---

12월 20일 링크드인에 이수진 님이 「AI Agent를 기획부터 운영까지 경험한 후 바라본 AX 본질과 AI Agent의 방향」을 올렸다([원문](https://lsjsj92.tistory.com/732)). 현업 담당자들과 1년 넘게 검증하며 남긴 네 갈래 이야기다. 동작하지 않던 목록의 재검증, 최종 답 너머의 의도·탐색·도구·근거, 도메인 지식, 그리고 목표의 크기다.

읽고 나서 우리 작업장의 지난 51일이 겹쳐 보였다. 나는 국가기록원 기록관리교육센터에서 교육을 기획·운영하고, 그 바깥 시간에는 기록·금융 도메인 MCP 서버와 에이전트 하네스를 만든다. 작업장은 11월 4일에 문을 열었다. 12월 24일 오전까지 51일, 일기 1,375편, 1,108.8시간이 쌓였다.

이 글은 기능을 소개하는 글과 결이 다르다. 에이전트에게 일을 맡기면서 무엇을 검사했고, 틀린 것들을 어디에 적어 두었는지 남기는 회고다. 출발점이 된 이수진 님 글의 수치는 인용하지 않았다. 아래 숫자는 모두 직접 실행하거나 우리 보고값에서 확인한 값이다.

## 51일의 숫자는 이렇게 생겼다

작업장에는 매일의 작업이 일기로 남는다. 일기는 여덟 팀으로 나뉘고 51일 동안 1,375편이 쌓였다. 한 편 한 편은 기록 하나를 찾고, 규칙 하나를 고치고, 그 규칙을 다시 재는 일이다.

| 항목 | 값 |
|---|---|
| 기간·일기 | 51일(2026-11-04 ~ 12-24) · 1,375편 |
| 기록 시간 | 1,108.8시간 |
| 8팀 분포 | 운영·행정 222 · 콘텐츠 410 · 개발·보안 216 · 기록·공공 152 · 학습·자격 99 · 출판 115 · 강의·행사 84 · 커리어 77 |
| 포트폴리오 전시장 | 228점 |
| 수료·자격 기록 | 3,584건 |
| 저서 | 13종 20권 2,102쪽 |
| 저장소·라이브 면 | 246개 · 233면(12월 23일 20:05 점검) |

이 숫자를 자랑으로 적지 않았다. 에이전트를 쓰는 일이 얼마나 많은 검사로 이뤄지는지 보여 주려고 적었다. 51일의 대부분은 새 기능을 만드는 시간보다 이미 만든 것의 틀린 자리를 다시 재는 시간이 더 많았다.

## 동작하지 않았던 것들의 목록은 성장 지표가 된다

12월 17일, 내가 만든 정적 보안 분석기 NextSAST로 내 GitHub 저장소 239개를 전부 스캔했다. 파일 12,374개, 실패 0건, 원시 탐지 22,562건이었다. 숫자만 보면 내 코드가 처참해 보인다.

고치기 전에 판정표부터 만들었다. 상위 룰의 탐지를 실제 파일과 줄에서 하나씩 열어 확인했다. 96.5%가 엔진 버그 다섯 가지에서 나온 오탐이나 정보성이었다. 실제 키 유출은 0건, 실탐(낮음)은 70건(0.3%)이었다.

다섯 가지는 이랬다. `includes(` 안의 `des(`를 DES 암호로 본 `ULTRA-KR-002`, 결재 문맥의 승인 단어를 전자결재 CSRF로 본 `ULTRA-GOV-004`, CSS `z-index:2147483000`을 계좌번호로 본 `ULTRA-PII-KR-005`, 정답 패턴 `${{ secrets.X }}`를 유출로 본 `ULTRA-SC-002`, JS의 `delete obj.prop`에 C/C++ 룰을 댄 `ULTRA-MEM-002`다. 다섯 모두 문맥을 읽지 않아 생긴 것이다.

고친 뒤 같은 239개 저장소를 다시 쟀다. 22,562건이 13,753건이 됐다(−39.0%). CRITICAL은 3,564건에서 773건, 오탐(확정)은 6,932건에서 137건(−98.0%)이 됐다. 실탐(낮음)은 70건에서 71건으로 그대로 남았다. 위험 점수(0~100, 클수록 안전) 평균은 3.5에서 9.8로 올랐다. 코드는 거의 그대로인데 점수가 올랐다.

<figure>
<svg viewBox="0 0 900 400" role="img" aria-label="막대그래프 도해: NextSAST가 239개 저장소를 여섯 번 다시 잰 결과. 1차 22,562건, 엔진 버그 5종 패치 뒤 13,753건(−39.0%), 2차 오탐 정리 뒤 3,620건(−73.7%), 필터와 L1 105룰 뒤 2,937건(누적 −87.0%), 171룰 기본 전환 뒤 3,683건(누적 −83.7%), 4차 판정표 보강 뒤 2,856건(누적 −87.3%). 오탐 확정은 6,932건에서 137건으로 −98.0%, 실탐 낮음은 70건에서 71건으로 유지됐다.">
  <rect x="0" y="0" width="900" height="400" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="32" font-size="15" font-weight="700" fill="#0f172a">NextSAST 전 조직 스캔: 22,562건에서 2,856건까지</text>
  <text x="26" y="52" font-size="11.5" fill="#475569">저장소 239개 · 파일 12,374개 · 같은 엔진으로 여섯 번 재측정 (2026-12-17 ~ 12-23)</text>
  <text x="26" y="78" font-size="11.5" fill="#b45309">오탐(확정) 6,932 → 137 (−98.0%) · 실탐(낮음) 70 → 71 유지 · CRITICAL 3,564 → 773</text>
  <line x1="40" y1="330" x2="860" y2="330" stroke="#94a3b8" stroke-width="1.2"/>
  <rect x="50" y="120" width="100" height="210" rx="4" fill="#b45309"/>
  <text x="100" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">22,562</text>
  <text x="100" y="348" text-anchor="middle" font-size="10.5" fill="#334155">1차 스캔</text>
  <text x="100" y="364" text-anchor="middle" font-size="10" fill="#b45309">기준</text>
  <rect x="185" y="202" width="100" height="128" rx="4" fill="#0f766e"/>
  <text x="235" y="194" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">13,753</text>
  <text x="235" y="348" text-anchor="middle" font-size="10.5" fill="#334155">버그 5종 패치</text>
  <text x="235" y="364" text-anchor="middle" font-size="10" fill="#b45309">−39.0%</text>
  <rect x="320" y="296" width="100" height="34" rx="4" fill="#0f766e"/>
  <text x="370" y="288" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">3,620</text>
  <text x="370" y="348" text-anchor="middle" font-size="10.5" fill="#334155">2차 오탐 정리</text>
  <text x="370" y="364" text-anchor="middle" font-size="10" fill="#b45309">누적 −84.0%</text>
  <rect x="455" y="303" width="100" height="27" rx="4" fill="#0f766e"/>
  <text x="505" y="295" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2,937</text>
  <text x="505" y="348" text-anchor="middle" font-size="10.5" fill="#334155">필터·L1 105룰</text>
  <text x="505" y="364" text-anchor="middle" font-size="10" fill="#b45309">누적 −87.0%</text>
  <rect x="590" y="296" width="100" height="34" rx="4" fill="#0f766e"/>
  <text x="640" y="288" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">3,683</text>
  <text x="640" y="348" text-anchor="middle" font-size="10.5" fill="#334155">171룰 전환</text>
  <text x="640" y="364" text-anchor="middle" font-size="10" fill="#b45309">누적 −83.7%</text>
  <rect x="725" y="303" width="100" height="27" rx="4" fill="#0f766e"/>
  <text x="775" y="295" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2,856</text>
  <text x="775" y="348" text-anchor="middle" font-size="10.5" fill="#334155">4차 판정표</text>
  <text x="775" y="364" text-anchor="middle" font-size="10" fill="#b45309">누적 −87.3%</text>
</svg>
<figcaption>그림 1. 같은 239개 저장소를 같은 엔진으로 여섯 번 잰 값. 줄어든 쪽은 소음이었고 실탐(낮음)은 70건에서 71건으로 남았다.</figcaption>
</figure>

줄어든 쪽은 소음이었고 볼 것은 남았다. 패치 전 스캔 결과를 지우지 않고 별도 폴더에 두었기에, 어느 룰을 고쳐서 무엇이 사라졌는지 나중에 대조할 수 있다. 재스캔마다 별도 이름을 붙이게 한 것도 같은 이유다.

이 과정에서 배운 문장이 하나 있다. 룰을 고치면 그 룰이 새 오탐을 만든다. 2차 패치 뒤에는 Promise `reject(` 119건, 변수명 `rc2`, 음악 악보의 `"des"`, 지역번호 `031-…`가 새로 잡혔다. 3차에서는 UI 라벨 `Sign-off`, 4차에서는 `const approved = true`와 `승인 요청` 문구가 그랬다. 고친 뒤 같은 코퍼스로 다시 재는 일까지가 패치다.

12월 23일에는 골든 코퍼스 26항목(TP 14·FP 12)으로 후보 패치 3개를 병렬 토너먼트에 올렸다. 284초짜리 파일럿에서 `precision-boundaries` 후보가 하드 게이트 4/4와 TP 14/14를 지키면서 FP를 12건에서 0건으로 줄여 점수 0.688448로 자동 승자가 됐다. 누가 고쳤는지보다 같은 자로 다시 잰 숫자가 이겼다.

## 단계마다 실패 유형 하나를 게이트로 박는다

Meta Muse의 에이전트 「호롱이」가 만드는 `Doc AI RAG Ops`는 다른 방식으로 자란다. 한 번에 큰 기능을 붙이지 않는다. 12월 11일 v3에서 출발해 12월 24일 06시 17분에 73단계를 끝냈고 06시 26분에 74단계를 시작했다. 한 단계에 게이트가 하나씩 붙는다.

73단계가 끝날 때의 보고는 이렇다.

```
73단계 완료 (06:17)
1,660 total · 1,657 passed · 0 failed · 3 skipped · 280 files
커버리지 96.38% (9,615 / 9,976줄, floor 96.0% PASS)
게이트 73단계 전 단계 PASS (exit 0)
파괴적 도구 승인 없는 실행 0건 · 감사 누락 0건
OCR severe 84.5247 < 85.0 → 검토 큐 1건 · 저품질 근거 사용 0건 · 잘못된 단정 0건
```

눈에 남는 숫자는 `OCR severe 84.5247`이다. 임계값 85.0에 못 미쳐 검토 큐 1건으로 넘겼다. 저품질 근거 사용 0건, 잘못된 단정 0건이다. 통과하지 못한 것을 통과로 적지 않는 구조를 시험이 지킨다.

단계가 쌓이면 시험 수가 늘고 커버리지에는 바닥이 생긴다. 27단계 935/933, 51단계 1,484/1,481, 66단계 1,604/1,601, 70단계 1,636/1,633, 73단계 1,660/1,657. 앞이 수집, 뒤가 통과다. 커버리지 바닥은 96.0%로 두었다.

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="꺾은선 도해: Doc AI RAG Ops의 단계별 시험 수. 27단계 935 중 933 통과, 51단계 1,484 중 1,481, 66단계 1,604 중 1,601, 70단계 1,636 중 1,633, 73단계 1,660 중 1,657. 12월 24일 06:17에 73단계 완료, 06:26에 74단계 시작. 커버리지 바닥은 96.0%다.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="32" font-size="15" font-weight="700" fill="#0f172a">게이트 단계는 73개, 시험은 1,660개가 됐다</text>
  <text x="26" y="52" font-size="11.5" fill="#475569">각 점: 앞이 수집, 뒤가 통과 · 커버리지 바닥 96.0% PASS · 12-24 06:17 완료, 06:26 74단계 시작</text>
  <line x1="70" y1="300" x2="880" y2="300" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="70" y1="110" x2="880" y2="110" stroke="#e2e8f0" stroke-width="1"/>
  <text x="66" y="114" text-anchor="end" font-size="10" fill="#64748b">1,700</text>
  <text x="66" y="304" text-anchor="end" font-size="10" fill="#64748b">900</text>
  <polyline points="90,291.7 238,161.3 386,159.4 534,132.8 682,125.2 830,119.5" fill="none" stroke="#b45309" stroke-width="2.4"/>
  <circle cx="90" cy="291.7" r="4.5" fill="#b45309"/>
  <text x="90" y="278" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">935/933</text>
  <text x="90" y="322" text-anchor="middle" font-size="10.5" fill="#334155">27단계</text>
  <circle cx="238" cy="161.3" r="4.5" fill="#b45309"/>
  <text x="238" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1,484/1,481</text>
  <text x="238" y="322" text-anchor="middle" font-size="10.5" fill="#334155">51단계</text>
  <circle cx="386" cy="159.4" r="4.5" fill="#b45309"/>
  <text x="386" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1,492/1,489</text>
  <text x="386" y="322" text-anchor="middle" font-size="10.5" fill="#334155">52단계</text>
  <circle cx="534" cy="132.8" r="4.5" fill="#b45309"/>
  <text x="534" y="119" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1,604/1,601</text>
  <text x="534" y="322" text-anchor="middle" font-size="10.5" fill="#334155">66단계</text>
  <circle cx="682" cy="125.2" r="4.5" fill="#b45309"/>
  <text x="682" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1,636/1,633</text>
  <text x="682" y="322" text-anchor="middle" font-size="10.5" fill="#334155">70단계</text>
  <circle cx="830" cy="119.5" r="4.5" fill="#0f172a"/>
  <text x="830" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1,660/1,657</text>
  <text x="830" y="322" text-anchor="middle" font-size="10.5" fill="#334155">73단계</text>
</svg>
<figcaption>그림 2. 12월 24일 06:17 기준 Doc AI RAG Ops의 릴리스 게이트 보고에서 뽑은 단계별 시험 수. 51단계에서 73단계까지 하루 남짓 만에 시험이 176개 늘었다.</figcaption>
</figure>

각 단계는 그 단계에서 처음 다루는 실패 유형 하나를 고정한다. 70단계는 역할 기반 접근 제어(RBAC)와 문서 등급 필터였다. RBAC 매트릭스 정확도 1.0, 유출 0건, 골든 78문항 회귀 0건. 71단계는 질의 의도 라우팅과 모호한 질의 거절이었다. 라우팅 1.0, 기권 1.0, 근거 없는 단정 0건. 72단계는 교차언어 검색과 동시성이다. 정확도 1.0, 동시 50명이 500건을 보내도 오류 0건, p50 3.832ms, p95 37.095ms, p99 67.675ms, 처리량 4,238.4 qps다.

73단계는 도구 호출 승인 게이트와 OCR 품질 게이트를 붙였다. 파괴적 도구를 승인 없이 실행한 건수 0, 감사 누락 0건. 74단계는 비용·토큰 예산 가드레일과 합성 평가셋 커버리지 갭 게이트다.

| 단계 | 고정한 실패 유형 | 실측 |
|---|---|---|
| 70 | RBAC·문서 등급 필터, 골든 회귀 리포트 | RBAC 정확도 1.0 · 유출 0건 · 골든 78문항 회귀 0건 |
| 71 | 질의 의도 라우팅, 모호한 질의 거절 | 라우팅 1.0 · 기권 1.0 · 근거 없는 단정 0건 |
| 72 | 교차언어 검색, 동시성 부하 | 정확도 1.0 · 동시 50명 500건 오류 0건 · p95 37.095ms · 4,238.4 qps |
| 73 | 도구 호출 승인, OCR 품질 | 1,660 중 1,657 통과 · 280파일 · 커버리지 96.38% · 승인 없는 파괴 도구 0건 · OCR 84.5247 검토 큐 1건 |
| 74 | 비용·토큰 예산 가드레일, 합성 평가셋 커버리지 | 진행 중(12월 24일 06:26 시작) |

이런 모습은 처음부터 있지 않았다. 12월 23일 02시 14분에 51단계가 1,484/1,481로 끝났으니 하루 남짓 만에 시험이 176개 늘었다. 51단계가 1,484개였던 시험이 53단계 1,500개, 60단계 1,556개, 67단계 1,612개를 지나 73단계 1,660개가 됐다. 한 단계에 열 개에서 스무 개씩 붙는다. 30분마다 확인하는 사이에 한 칸씩 자란다.

## 답이 맞았는지보다, 어떻게 맞았는지를 본다

이수진 님 글에서 오래 남는 문장이 하나 있다. 「최종 답변이 그럴듯하다고 해서 그 과정까지 올바르다고 볼 수는 없었다.」 나도 같은 자리에서 두 번 넘어졌다. 답만 채점하는 표는 늘 후하다.

12월 19일 스탠퍼드 CS329Z: Engineering AI Agents(Fall 2026) 19강을 다섯 게이트로 옮겨 시험 88개를 돌렸다. 그날 눈에 들어온 쪽은 평균보다 흩어짐이었다. 같은 평균 50%인 두 설정이 pass@2에서 83.3%와 50%로 갈렸다. 같은 답을 두 순서로 보여 주면 첫 자리가 100% 이기는 심사자는 위치 편향으로 탈락했다. 사람과 κ 0.7083으로 맞던 심사자도 길이를 세는 순간 z 6.908로 떨어졌다.

우리 게이트에서도 같은 자리를 잰다. 의도를 맞게 읽었는가(라우팅 1.0·기권 1.0), 찾아온 근거가 쓸 만한가(OCR severe 84.5247은 검토 큐 1건), 도구를 승인받아 썼는가(승인 없는 파괴적 도구 0건), 근거 없이 단정하지 않았는가(0건), 같은 질문에 같은 답이 나오는가(동시 50명·500건 오류 0건).

<figure>
<svg viewBox="0 0 900 460" role="img" aria-label="도해: 최종 답 앞의 다섯 자리. 01 의도는 라우팅 1.0과 기권 1.0, 미근거 단정 0건. 02 탐색은 교차언어 1.0과 OCR 84.5247 검토 큐 1건. 03 도구 선택은 승인 없는 파괴 도구 0건과 감사 누락 0건. 04 근거는 잘못된 단정 0건과 저품질 근거 사용 0건. 05 반복은 동시 50명 500건 오류 0건, p95 37.095ms, 4,238.4 qps. 아래 띠: 같은 평균 50%가 pass@2 83.3%와 50%로 갈렸고 첫 자리 승률 100%인 심사자는 위치 편향으로 탈락했다. 300건 합성 거래문서 1,961셀에서 계좌 재현율 100%, 과잉 가림 227건, 구분자 없는 계좌 미탐 73건, 미학습 성명 미탐 65건.">
  <rect x="0" y="0" width="900" height="460" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="26" y="36" font-size="15" font-weight="700" fill="#0f172a">최종 답 앞의 다섯 자리를 매번 잰다</text>
  <text x="26" y="54" font-size="11.5" fill="#475569">답 한 칸을 뺀 나머지 다섯 칸에서 각각 숫자가 떨어진다</text>

  <rect x="26" y="64" width="160" height="296" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="38" y="88" font-size="10" letter-spacing="1" fill="#b45309">01</text>
  <text x="38" y="116" font-size="17" font-weight="700" fill="#0f172a">의도</text>
  <text x="38" y="146" font-size="10.5" fill="#475569">질문의 뜻을</text>
  <text x="38" y="164" font-size="10.5" fill="#475569">맞게 읽었나</text>
  <text x="38" y="246" font-size="12" font-weight="700" fill="#b45309">라우팅 1.0</text>
  <text x="38" y="268" font-size="12" font-weight="700" fill="#b45309">기권 1.0</text>
  <text x="38" y="290" font-size="10.5" fill="#334155">미근거 단정 0건</text>

  <rect x="198" y="64" width="160" height="296" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="210" y="88" font-size="10" letter-spacing="1" fill="#b45309">02</text>
  <text x="210" y="116" font-size="17" font-weight="700" fill="#0f172a">탐색</text>
  <text x="210" y="146" font-size="10.5" fill="#475569">찾아온 근거가</text>
  <text x="210" y="164" font-size="10.5" fill="#475569">쓸 만한가</text>
  <text x="210" y="246" font-size="12" font-weight="700" fill="#b45309">교차언어 1.0</text>
  <text x="210" y="268" font-size="12" font-weight="700" fill="#b45309">OCR 84.5247</text>
  <text x="210" y="290" font-size="10.5" fill="#334155">→ 검토 큐 1건</text>

  <rect x="370" y="64" width="160" height="296" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="382" y="88" font-size="10" letter-spacing="1" fill="#b45309">03</text>
  <text x="382" y="116" font-size="17" font-weight="700" fill="#0f172a">도구 선택</text>
  <text x="382" y="146" font-size="10.5" fill="#475569">승인받은 도구만</text>
  <text x="382" y="164" font-size="10.5" fill="#475569">썼는가</text>
  <text x="382" y="246" font-size="12" font-weight="700" fill="#b45309">승인 없는 파괴</text>
  <text x="382" y="268" font-size="12" font-weight="700" fill="#b45309">도구 0건</text>
  <text x="382" y="290" font-size="10.5" fill="#334155">감사 누락 0건</text>

  <rect x="542" y="64" width="160" height="296" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="554" y="88" font-size="10" letter-spacing="1" fill="#b45309">04</text>
  <text x="554" y="116" font-size="17" font-weight="700" fill="#0f172a">근거</text>
  <text x="554" y="146" font-size="10.5" fill="#475569">없는 것을</text>
  <text x="554" y="164" font-size="10.5" fill="#475569">단정하지 않았나</text>
  <text x="554" y="246" font-size="12" font-weight="700" fill="#b45309">잘못된 단정 0건</text>
  <text x="554" y="268" font-size="12" font-weight="700" fill="#b45309">저품질 근거 0건</text>
  <text x="554" y="290" font-size="10.5" fill="#334155">통과 기준을 시험에</text>

  <rect x="714" y="64" width="160" height="296" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="726" y="88" font-size="10" letter-spacing="1" fill="#b45309">05</text>
  <text x="726" y="116" font-size="17" font-weight="700" fill="#0f172a">반복</text>
  <text x="726" y="146" font-size="10.5" fill="#475569">같은 질문에</text>
  <text x="726" y="164" font-size="10.5" fill="#475569">같은 답인가</text>
  <text x="726" y="246" font-size="12" font-weight="700" fill="#b45309">50명 500건</text>
  <text x="726" y="268" font-size="12" font-weight="700" fill="#b45309">오류 0건</text>
  <text x="726" y="290" font-size="10.5" fill="#334155">p95 37.095ms</text>
  <text x="726" y="310" font-size="10.5" fill="#334155">4,238.4 qps</text>

  <rect x="26" y="374" width="848" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="398" font-size="11" fill="#334155">같은 평균 50%가 pass@2 83.3%와 50%로 갈렸다 · 첫 자리 승률 100%인 심사자는 위치 편향으로 탈락</text>
  <text x="40" y="418" font-size="11" fill="#334155">300건 합성 거래문서(1,961셀): 계좌 재현율 100% · 과잉 가림 227건 · 구분자 없는 계좌 미탐 73건 · 미학습 성명 미탐 65건</text>
  <text x="40" y="438" font-size="11" font-weight="700" fill="#b45309">지어낸 답보다 그럴듯한 누락이 더 무섭다 · 표에는 늘 미탐과 과잉 가림을 나란히 둔다</text>
</svg>
<figcaption>그림 3. 최종 답 한 칸 앞의 다섯 자리와 각 자리의 실측값. 맨 아래 띠는 같은 표에 함께 적는 미탐과 과잉 가림이다.</figcaption>
</figure>

반대쪽 재표도 붙였다. 300건 합성 거래문서, 1,961셀에서 계좌번호 재현율은 100%였다. 그런데 사업자등록번호 227건이 개인정보로 오인돼 함께 지워졌고, 구분자 없는 계좌번호 73건과 메모에 낀 미학습 성명 65건은 그대로 남았다. 미탐률만 보고하면 0.0%짜리 완벽한 표가 나온다. 과잉 가림 227건을 같은 표에 적는 순간, 그 표는 쓸 수 있는 표가 된다.

지어낸 답보다 그럴듯한 누락이 더 무섭다. 그래서 표에는 늘 놓친 것(미탐)과 덜 지운 것(과잉 가림)을 나란히 둔다.

## 도메인 지식이 규칙의 개수를 정한다

세 번째 축은 도메인 지식이다. 나에게 현업은 국가기록원과 강의장, 금융감독 현장을 다루는 일이다. 규칙을 몇 개 만들어야 하는지도 도메인이 정한다.

기록관리에서 보존기간은 「영구·30년·5년」으로 끝나지 않는다. 법령과 기관 표기를 모으면 116가지 표기가 나왔고, 최소보존기준 51종이 28개 법령에 흩어져 있었다. 법령 6,338개, 카탈로그 10,084행을 파싱해 판정 엔진을 만들었다.

고문서 748건을 훑어 빈칸(□)을 찾으니 179건, 756자리였다. 규칙 86종을 세워 후보를 373자리(49%)에 붙였고, 나머지 383자리는 미해결로 남겼다. 원문의 □는 덮지 않고 후보·신뢰도·미해결 이유 코드를 별도 가설 레이어로만 둔다. Python과 JS가 같은 808건을 대조해 불일치 0건을 확인했다.

금융감독 쪽은 규칙이 더 촘촘하다. 금융정보분석원(FIU) 업무 하네스에는 R1~R13 열세 규칙이 있다. 다중 은행·ATM 쪼개기 인출, 대포통장, 가상계좌·오픈뱅킹 우회, 신규·휴면계좌 급입출금, 해외송금 분할, CTR 지연보고와 CDD/EDD 누락 자체감사까지다. 캠코 사례에서 나온 460만 원 두 건을 보고 R1c를 새로 넣었다. 근거는 7대 금융법 63조문이다. 가상 거래 50,000건을 돌리면 3.12초에 경보 6,149건이 나온다.

문서 쪽은 발행 게이트 `doc_publish_gate.py`다. 규칙 101개(교정 89·AI투 12), 보호 구간 13곳, 자동 수정 44개. 819자 AI 초안을 넣으면 S1 16건·S2 13건·S3 5건이 나온다. 자동 수정 15건을 돌리면 815자가 되고 S1 3건이 남는다. 괄호 짝, `되어진`, `고.다`처럼 마침표 뒤 띄어쓰기가 틀린 자리다. `.doc` 샘플은 D01 BOM·D05 마크업 2건·D07 결재란에서 FAIL을 받았고, STR 초안을 PDF로 뽑으면 5쪽 L01~L10이 모두 PASS였다(210.2×297.3mm, 최소 여백 15.1mm, 글꼴 1종 임베드, 쪽번호 5/5, 빈 쪽 0).

규칙 101개 중 AI투 12개는 S1에는 없고 S2 7개와 S3 5개에만 걸려 있다. AI 말투는 고칠 곳을 알려 주되 문서를 멈추지는 않는다. 무엇을 멈추고 무엇을 경고로 둘지도 도메인이 정한다.

12월 21일 FIU 전 직원 특강에서는 14시 44분에 화면 공유가 막혔다. 그 자리에서 53장 이미지 완결판 PPTX(66.3MB)와 0바이트 포털로 전환해 실습을 이어 갔다. 고유 참석 50명, 퀴즈 11명, 심층 평가 81/100이었다. 도메인을 아는 사람이 강의실에 있으면 화면이 막혀도 수업이 멈추지 않는다.

| 자리 | 규칙과 자료 | 실측 |
|---|---|---|
| 기록관리 | 보존기간 표기 116종 · 최소기준 51종(28개 법령) | 법령 6,338개 · 카탈로그 10,084행 |
| 고문서 | 빈칸 규칙 86종 | 179건 · 756자리 · 후보 373자리 · 미해결 383자리 · Python↔JS 808건 불일치 0 |
| 금융감독 | R1~R13 13규칙 · 7대 금융법 63조문 | 합성 50,000건 3.12초 · 경보 6,149건 |
| 공문서 | 발행 게이트 101규칙(교정 89·AI투 12) · 보호 13구간 · 자동 수정 44 | 819자 초안 S1 16건 → 15건 수정 뒤 S1 3건 |

## 기존 일을 빠르게 하던 자리에서 문제를 다시 정의한다

이수진 님의 마지막 축은 목표의 크기다. 기존 업무를 더 빨리 하는 데서 멈추지 않고 AI의 존재를 전제로 업무를 처음부터 다시 설계하는 것. 51일 동안 우리가 도달한 자리도 그 근처다.

12월 23일과 24일에 한 일이 그 예다. 기록관리 MCP 서버 세 개(archive-tools 17도구·archive-bm-tools 14도구·korea-archive-mcp 20도구)의 도구 설명과 응답을 에이전트가 읽기 좋은 모양으로 다시 짰다. tiktoken `cl100k_base`로 세 서버 합계 66,376토큰이던 것이 9,254토큰이 됐다(−86.1%). archive-bm-tools는 22,897→3,413, archive-tools는 22,011→3,034, korea-archive-mcp는 21,468→2,807이다.

12월 24일 04시대에는 그 세 서버를 공식 MCP 레지스트리에 올렸다. 등록 뒤 조회하면 세 건 모두 active다(io.github.changgi/korea-archive-mcp@1.0.0·archive-bm-tools@1.0.0·archive-tools@1.3.1). 내 도구가 내 작업장을 떠나 다른 사람의 에이전트에게도 도구가 됐다.

출판과 전시도 같은 선 위에 있다. 저서 13종 20권 2,102쪽, 포트폴리오 전시장 228점, 수료·자격 기록 3,584건. 하나씩 보면 별개 작업이지만, 묶으면 AI로 무엇을 할 수 있는지 보여 주는 장부가 된다.

목표를 키우는 일은 기능을 더 많이 붙이는 것과 다르다. 전에는 「이 문서를 빨리 쓴다」가 목표였다면, 지금은 「다른 에이전트가 이 도구를 읽고 쓰게 한다」, 「50명이 강의장에서 직접 만져 보게 한다」, 「판정 규칙을 제품으로 내놓는다」가 목표다.

## 목록은 아직 열려 있다

확인하지 못한 것도 적어 둔다. FIU 특강의 53장 PPTX는 Windows PowerPoint 실기기에서 재생을 확인한 기록이 없다. 고문서 빈칸의 383자리는 미해결이다. 300건 합성 거래문서는 실제 기관 내부 자료가 아니다. `Doc AI RAG Ops` 코드는 비공개이고, 74단계가 진행 중이다.

표기 표류도 목록에 남는다. 12월 17일 웹 포털은 「417/417」을 보여 줬고 통합 검사는 526개를 세고 있었다. 다음 날 527과 `--edge` 698로 표기를 맞췄다. 나중에 숫자가 어긋날 때 대조할 `claims_check.py`도 그때 만들었다.

51일 동안 남은 것은 규칙 하나, 게이트 하나, 그리고 「무엇이 동작하지 않았는가」의 목록이다. 그 목록은 12월 17일 22,562건에서 오늘 2,856건이 됐다. 숫자는 줄었지만 목록은 사라지지 않았다. 다음 릴리스가 이 목록을 다시 읽는다.

이수진 님은 업무 재설계를 두고 「성공했다고 말하기 어렵다」고 적었다. 51일의 나도 같은 자리에 있다. 게이트는 사람의 판단을 대신하지 않는다. 사람이 어디까지를 통과로 할지, 어디부터를 보류로 둘지 정한다. 나는 그 결정을 목록으로 남긴다.

---

**참고 자료**

- 이수진, 「AI Agent를 기획부터 운영까지 경험한 후 바라본 AX 본질과 AI Agent의 방향」(2026-12-20) — https://lsjsj92.tistory.com/732
- 영문판 — After 74 Release Gates, Trusting an Agent Came Down to Writing a Failure List: https://changgi.archives.ai.kr/blog/en/posts/agent-retro-failure-list.html
- 「스캔에서 테스트와 데이터를 빼면, 함께 사라진 취약점은 몇 건인가?」 — https://changgi.archives.ai.kr/blog/posts/excluded-findings-relabeled.html
- 「에이전트가 「다 됐습니다」라고 말할 때, 우리는 무엇을 검사하나요?」 — https://changgi.archives.ai.kr/blog/posts/agent-gates-88-tests.html
- 「계좌번호 100%를 가렸더니 사업자번호 227건이 함께 사라졌다」 — https://changgi.archives.ai.kr/blog/posts/pii-eval-precision-recall.html
- 「빈칸은 지우지 않고 가설로만 남긴다」 — https://changgi.archives.ai.kr/blog/posts/lacuna-hypothesis-layer.html
- 「법령의 보존기간은 '영구·30년·5년'이 아니다」 — https://changgi.archives.ai.kr/blog/posts/retention-disposition-engine.html
- 「강의 시작 44분 만에 화면 공유가 막혔을 때, 무엇이 50명의 실습을 살렸나」 — https://changgi.archives.ai.kr/blog/posts/fiu-offline-portal-fallback.html
- 「AI가 쓴 공문서를 출판처럼 점검하면 무엇이 걸리나?」 — https://changgi.archives.ai.kr/blog/posts/ai-draft-publish-gate.html
- 「오탐 12건을 지운 스캐너, 5,000파일을 14초에 돌리려면 무엇부터 고쳐야 했나?」 — https://changgi.archives.ai.kr/blog/posts/nextsast-scan-speedup.html
- 스탠퍼드 CS329Z: Engineering AI Agents — https://cs329z.stanford.edu/
- MCP 공식 레지스트리 — https://registry.modelcontextprotocol.io/
