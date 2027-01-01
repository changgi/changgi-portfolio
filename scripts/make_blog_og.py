#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""make_blog_og.py — 기술 블로그 공유 카드(1200×630) 생성

  python3 scripts/make_blog_og.py            # blog/og/*.png 전부 다시 만든다
  python3 scripts/make_blog_og.py --only zero-leak-en

폰트는 저장소의 woff2를 base64로 인라인해 외부 요청 없이 렌더한다.
카드 한 장은 1200×630 픽셀 — LinkedIn·X가 쓰는 1.91:1 규격과 메타 선언값이 일치한다.
"""
from __future__ import annotations

import argparse
import base64
import pathlib

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
FONTS = ROOT / "assets" / "fonts"
OUT = ROOT / "blog" / "og"
OUT.mkdir(parents=True, exist_ok=True)

CARDS = [
    dict(name="home-ko", lang="ko", kicker="Technical notes · 2026",
         title="기록과 추론", sub="공공 기록과 AI 사이에서 실제로 돌아가는 것",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="home-en", lang="en", kicker="Technical notes · 2026",
         title="Records & Reasoning", sub="What actually runs between public archives and AI",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="zero-leak-ko", lang="ko", kicker="아키텍처 & 보안 · 8분",
         title="「이 엑셀을 AI에\n붙여넣어도 되나요?」", size=72,
         sub="폐쇄망에서 원문이 나가는 경로를 없앤 두 현장",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="zero-leak-en", lang="en", kicker="Architecture & Security · 8 min",
         title="“Can I Paste This\nInto an AI?”", size=76,
         sub="Closing the route out of two air-gapped projects",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="harness-ko", lang="ko", kicker="에이전트 & 하네스 · 8분",
         title="모델에 결정을 더\n맡기면 왜 조용히\n틀리는가", size=60,
         sub="경계를 코드로 고정한 다섯 계층과 회귀 시험 1,322건",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="harness-en", lang="en", kicker="Agents & Harnesses · 8 min",
         title="Why Agents Fail Quietly\nWhen You Hand Them\nMore Decisions", size=52,
         sub="Five boundaries pinned in code, strategy left to the model",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="tracker-ko", lang="ko", kicker="Community contributions · 2026.12.12",
         title="공개 기여 기록",
         sub="강연 · 집필 · 오픈소스 · Microsoft 학습",
         foot="changgi.archives.ai.kr/blog/mvp-tracker.html"),
    dict(name="tracker-en", lang="en", kicker="Community contributions · 2026.12.12",
         title="Public Contribution Record",
         sub="Talks · writing · open source · Microsoft learning",
         foot="changgi.archives.ai.kr/blog/en/mvp-tracker.html"),
    dict(name="retention-ko", lang="ko", kicker="공공 AX · 9분",
         title="법령의 보존기간은\n'영구·30년·5년'이 아니다",
         sub="116가지 표기를 판정 규칙으로 옮긴 기록",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="retention-en", lang="en", kicker="Public AX · 10 min",
         title="Retention Periods Are\nNot Clean Numbers",
         sub="Turning 116 spellings into a disposition engine",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="lacuna-ko", lang="ko", kicker="에이전트 & 하네스 · 7분",
         title="빈칸은 지우지 않고\n가설로만 남긴다", size=66,
         sub="고문서 756자리의 근거·신뢰도·미해결 코드",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="lacuna-en", lang="en", kicker="Agents & Harnesses · 8 min",
         title="Never Fill the Gap",
         sub="An evidence layer for 756 damaged characters",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="lecture-sync-ko", lang="ko", kicker="아키텍처 & 보안 · 9분",
         title="발표자가 넘기면\n17밀리초 뒤 따라온다", size=72,
         sub="교재 5형식 변환 · QR 입장 · 공개 릴레이 30회 실측",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="lecture-sync-en", lang="en", kicker="Architecture & Security · 9 min",
         title="Thirty Screens,\nOne Page", size=82,
         sub="Seventeen milliseconds behind the presenter, p50 over 30 rounds",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="lawdiff-ko", lang="ko", kicker="공공 AX · 8분",
         title="규정을 바꾸면\n무엇이 뒤집히는가", size=72,
         sub="Z3로 반례를 찾고, '바뀌지 않음'을 증명한 기록",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="lawdiff-en", lang="en", kicker="Public AX · 9 min",
         title="What Falls Over\nWhen You Change a Rule", size=72,
         sub="Counterexamples with Z3, equivalence by proof",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="chfail-ko", lang="ko", kicker="아키텍처 · 7분",
         title="기관이 429를\n돌려주면", size=74,
         sub="43채널 회귀 181건 — 우리 몫과 기관 몫을 가른 기록",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="chfail-en", lang="en", kicker="Architecture · 7 min",
         title="When an Archive\nReturns 429", size=76,
         sub="181 cases, three kinds of failure, one missing bucket",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="gate-ko", lang="ko", kicker="공공 AX · 7분",
         title="같은 파일을 두 번\n채점해도", size=72,
         sub="결정론 · 범위 · 서명된 증적",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="gate-en", lang="en", kicker="Public AX · 7 min",
         title="Same File,\nSame Score?", size=84,
         sub="Determinism, scope and signed evidence",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="check-ko", lang="ko", kicker="에이전트 & 하네스 · 8분",
         title="AI를 잘 쓰는 사람과\n판정을 맡길 수 있는\n사람은 무엇이 다른가", size=50,
         sub="빈칸 383자리 기권 · 규칙 101개 게이트 · 경계 시험 35건",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="check-en", lang="en", kicker="Agents & Harnesses · 8 min",
         title="Who Can You\nHand a Verdict\nto?", size=80,
         sub="383 declined slots, a 101-rule gate, 35 boundary checks",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="pii-eval-ko", lang="ko", kicker="에이전트·DLP · 6분",
         title="개인정보를 100% 가리면\n사업자번호까지 227건 지워집니다", size=72,
         sub="300건 합성 표본 · 0.05초 처리 · 과잉 가림 227건 · 미탐 0.0% 공개",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="pii-eval-en", lang="en", kicker="Agents & DLP · 6 min",
         title="Mask 100% of Accounts\nand You Over-Redact\n227 Business Numbers", size=68,
         sub="300 synthetic docs · 6,420 docs/s · 227 FP · explicit 0.0% FN rows",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="toolkit-ko", lang="ko", kicker="아키텍처·하네스 · 6분",
         title="일회성 스크립트가\n마흔여덟 개 스킬이 되기까지", size=76,
         sub="ai-dev-toolkit v3.58.0 · 48스킬 · 22엔진 · 외부 CDN 0건 카탈로그",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="toolkit-en", lang="en", kicker="Architecture & Harness · 6 min",
         title="How Field Scripts\nBecame a 48-Skill\nZero-CDN Catalog", size=74,
         sub="ai-dev-toolkit v3.58.0 · 48 skills · 22 engines · 5/5 doctor checks",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="claims-drift-ko", lang="ko", kicker="에이전트·Evals · 7분",
         title="강의에 적은 417개를\n오늘 세면 526개다", size=74,
         sub="약속 검사 30건 · 회귀 검사 526건 · 20줄 대조가 첫 실행에 MISMATCH",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="claims-drift-en", lang="en", kicker="Agents & Evals · 7 min",
         title="The Slide Says 417\nTests Pass. Today It\nPrints 526", size=76,
         sub="30 claim checks · 526 regression checks · a 20-line comparison fails",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="audit-check-ko", lang="ko", kicker="아키텍처·운영 · 7분",
         title="39쪽이 전부 200인데\n감사기는 깨진 링크\n4개라고 했다", size=72,
         sub="사이트맵 39쪽 · 내부 링크 66개 · 오탐 4건 · 놓친 카드 404 6건",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="audit-check-en", lang="en", kicker="Architecture & Ops · 7 min",
         title="All 39 Pages\nReturned 200. The\nAuditor Said 4 Broke", size=74,
         sub="39 pages · 66 internal paths · 4 false positives · 6 cards missed",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="scanner-fix-ko", lang="ko", kicker="정적분석·오탐 · 9분",
         title="내 저장소 239개에서\n22,562건이 잡혔을 때", size=60,
         sub="239개 저장소 · 22,562 → 2,856건 · 오탐 확정 6,932 → 137 · 실탐 70 → 71",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="scanner-fix-en", lang="en", kicker="SAST & Evals · 9 min",
         title="My Scanner Flagged\n22,562 Findings. I Fixed\nthe Scanner First.", size=54,
         sub="239 repos · 22,562 to 2,856 findings · real findings 70 to 71",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="five-calls-ko", lang="ko", kicker="음성AI·실통화 · 8분",
         title="테스트 191건이\n초록인 채로 건 전화", size=64,
         sub="통화 5건 649초 · 결함 6건 · 테스트 191 → 229",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="five-calls-en", lang="en", kicker="Voice AI & Agents · 8 min",
         title="191 Green Tests,\nThen One Phone Call\nBroke Four Things", size=56,
         sub="5 calls · 649 seconds · 6 defects · tests 191 to 229",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="seven-tools-ko", lang="ko", kicker="실전 가이드 · 도구 7개 · 11분",
         title="AI에 넣어도 되는지\n묻는 일은 일곱 번\n멈춘다", size=70,
         sub="42채널 37정상 · 52건 23경보 · 회귀 1,396건 · 18일에 다시 쟀다",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="seven-tools-en", lang="en", kicker="Field guide · 7 tools · 12 min",
         title="Seven Places Where\n'Can I Put This in an AI?'\nGets Answered", size=62,
         sub="42 channels · 52 transactions · 1,396 tests, measured again",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="domain-arch-ko", lang="ko", kicker="도메인 아키텍처 · 11분",
         title="「이 기록, 언제까지\n보관하나요?」에 답하려다\n239개 저장소", size=64,
         sub="116가지 표기 · 0바이트 경계 · 43개 기관 · 22,562 → 2,821건",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="domain-arch-en", lang="en", kicker="Domain architecture · 11 min",
         title="“How Long Must This\nRecord Be Kept?”\nA Domain, 239 Repositories", size=58,
         sub="116 spellings · zero-byte boundary · 43 institutions · 22,562 to 2,821",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="agent-gates-ko", lang="ko", kicker="AI 에이전트 · 평가 · 11분",
         title="에이전트가 「다 됐습니다」\n라고 할 때 우리는\n무엇을 검사하나", size=60,
         sub="19강 → 게이트 5종 · 88테스트 · pass@2 83.3% vs 50%",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="agent-gates-en", lang="en", kicker="AI agents · Evaluation · 11 min",
         title="When an Agent Says\n'Done', What Do\nYou Check?", size=68,
         sub="19 lectures · 5 gates · 88 tests · pass@2 83.3% vs 50%",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="astranomy-ko", lang="ko", kicker="AI 에이전트 · 로보틱스 · 12분",
         title="GPT-6 Astra의 74.8%\n이긴 건 모델일까\n하네스일까?", size=62,
         sub="66.3% → 74.8% · 18.56초/호출 · 3,090만 토큰 · 태스크당 5회",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="astranomy-en", lang="en", kicker="AI agents · Robotics · 12 min",
         title="GPT-6 Astra Scored\n74.8%. The Model,\nor the Harness?", size=64,
         sub="66.3% → 74.8% · 18.56 s/call · 30.9M tokens · 5 episodes per task",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="data-moat-ko", lang="ko", kicker="데이터 아키텍처 · 12분",
         title="데이터를 가장 많이\n모은 회사가 이긴다는 말,\n지금도 맞을까?", size=60,
         sub="40,000 시연 · DROID 350시간 공개 · Cosmos 3 · 평가가 남는 자산",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="data-moat-en", lang="en", kicker="Data architecture · 12 min",
         title="Does the Company\nWith the Most Data\nStill Win?", size=68,
         sub="40,000 demos · DROID 350 h open · Cosmos 3 · evaluation remains",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="det-rule-gate-ko", lang="ko", kicker="탐지 규칙 · 보안 자동화 · 9분",
         title="탐지 규칙을 에이전트가\n만들 때, 누가 검증하나", size=62,
         sub="룰 325 · 오탐 회귀 337 · 전체 1,396 · 결함 주입 4/4",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="det-rule-gate-en", lang="en", kicker="Detection rules · Security automation · 9 min",
         title="When an Agent Writes\nDetection Rules, Who Checks?", size=56,
         sub="325 rules · 337 FP/TP pair tests · 1,396 tests · 4/4 mutations",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="ai-draft-gate-ko", lang="ko", kicker="공공 AX · 출판 게이트 · 8분",
         title="AI가 쓴 공문서를\n출판처럼 점검하면", size=70,
         sub="교정 89 + AI투 12 · 자동 수정 44 · D01~D10 · L01~L10",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="ai-draft-gate-en", lang="en", kicker="Public AX · Publishing gate · 8 min",
         title="What Does a Publishing\nGate Catch in an AI Draft?", size=58,
         sub="101 rules · 44 auto-fixes · D01–D10 · L01–L10",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="fiu-fallback-ko", lang="ko", kicker="현장 운영 · 폐쇄망 · 8분",
         title="강의 44분 만에 화면 공유가\n막혔을 때, 무엇이 살렸나", size=60,
         sub="고유 50명 · 53장 66.3MB · 캡처 6장 · 퀴즈 11명 동시 응답",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="fiu-fallback-en", lang="en", kicker="Field Ops · Air-Gapped · 8 min",
         title="When Screen Sharing Failed\n44 Minutes Into a Live Class", size=56,
         sub="50 attendees · 53-slide 66.3MB deck · 6 captures · 11 quiz replies",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="zero-leak-dlp-ko", lang="ko", kicker="브라우저 DLP · Zero-Leak · 8분",
         title="AI 입력창으로 나가기 전에\n브라우저 확장은 무엇을 잡나", size=60,
         sub="13종+4프리셋 · 원문 0바이트 · 감사 통과 95/95 · Polar 유료화",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="zero-leak-dlp-en", lang="en", kicker="Browser DLP · Zero-Leak · 8 min",
         title="What Can a Browser Extension\nCatch Before Paste Hits AI?", size=56,
         sub="13 types + 4 presets · 0-byte egress · 95/95 audit · Polar Live",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="fn-ledger-ko", lang="ko", kicker="정적 분석 · 평가 · 8분",
         title="스캔에서 테스트와 데이터를\n빼면 함께 사라진 취약점은\n몇 건인가", size=54,
         sub="볼 만한 것 83건 → 130건 · 같은 614건, 두 판정표",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="fn-ledger-en", lang="en", kicker="Static analysis · Evals · 8 min",
         title="Exclude Tests and Data Dumps.\nHow Many Real Findings\nVanish With Them?", size=50,
         sub="worth a look 83 → 130 · same 614 findings, two label tables",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="ext-three-stores-ko", lang="ko", kicker="확장 배포 · Manifest V3 · 8분",
         title="Chrome 한도 2/2에 막혔을 때\n같은 확장을 Edge와 Firefox에\n올리려면 무엇이 바뀌나", size=46,
         sub="키 4~7개 변경 · 매니페스트 감사 416 · E2E 250 · 975검사 0실패",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="ext-three-stores-en", lang="en", kicker="Extensions · Manifest V3 · 8 min",
         title="Chrome Stopped at 2/2.\nWhat Changes to Ship to\nEdge and Firefox?", size=54,
         sub="4–7 manifest keys · 416 audit checks · 250 E2E · 975 checks, 0 fail",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="nextsast-speedup-ko", lang="ko", kicker="정적 분석 · 성능 · 8분",
         title="오탐 12건을 지운 스캐너,\n5,000파일을 14초에\n돌리려면 무엇부터 고쳤나", size=52,
         sub="골든 −51.5% · 5,000파일 49.43초(단일) · 14.15초(4워커) · 지문 동일",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="nextsast-speedup-en", lang="en", kicker="Static analysis · Performance · 8 min",
         title="After 12 False Positives,\nHow Does a 5,000-File Scan\nGet 4.5x Faster?", size=54,
         sub="golden −51.5% · 49.43 s single · 14.15 s with 4 workers · digest identical",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="agent-retro-ko", lang="ko", kicker="회고 · 에이전트 운영 · 9분",
         title="게이트 74단계를 지나며\n알게 된 것 — 에이전트를 믿는 일은\n실패 목록을 쓰는 일이다", size=44,
         sub="51일 · 일기 1,375편 · NextSAST 22,562→2,856 · 73단계 1,660중 1,657 통과",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="agent-retro-en", lang="en", kicker="Retrospective · Agent operations · 9 min",
         title="After 74 Release Gates,\nTrusting an Agent Came Down\nto a Failure List", size=54,
         sub="51 days · 1,375 entries · NextSAST 22,562 → 2,856 · stage 73: 1,657 of 1,660 pass",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="rattle-ko", lang="ko", kicker="에이전트 & 정형 검증 · 9분",
         title="AI가 쓴 코드를 수학으로\n증명하면 끝일까? — Rattle이\n계약을 바이트까지 내려보낸 이유", size=44,
         sub="Z3 규칙 17개·개정 5개 0.43초 · 93단계 게이트 1,827 시험 · 외부 전송 0 bytes",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="rattle-en", lang="en", kicker="Agents & Formal verification · 9 min",
         title="If a Machine Proves the AI's Code,\nWhat Is Still Left to Trust?", size=56,
         sub="Z3: 17 rules, 5 amendments, 0.43 s · 93-stage gate, 1,827 tests · 0 bytes sent out",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="repostd-ko", lang="ko", kicker="에이전트 & 저장소 표준 · 9분",
         title="에이전트에게 저장소를 맡기기 전에,\nPRODUCT.md와 verify는 왜\n강제 게이트여야 하나", size=52,
         sub="RS-1~RS-10 · 100점 · 단위 46 · 자체 시험 14/14 · 루프백 준비 208ms",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="repostd-en", lang="en", kicker="Agents & Repository standard · 9 min",
         title="Handing a Repository to an Agent?\nWhy PRODUCT.md and verify\nHave to Be Gates", size=56,
         sub="RS-1 to RS-10 · 100 points · 46 unit tests · 14/14 self-test · ready 208 ms",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="threeway-core-ko", lang="ko", kicker="보안 스캐너 & 벤치마크 · 9분",
         title="스캐너를 Rust와 Rattle로\n다시 쓰면 정말 25배\n빨라지나", size=56,
         sub="같은 5,000파일 · 같은 1,015건 · 스캔 7.973 → 0.328초 (24.3×) · RSS 22.4 → 10.3 MB",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="threeway-core-en", lang="en", kicker="Security scanner & benchmark · 9 min",
         title="Is a Rust and Rattle Rewrite\nReally 25× Faster?", size=56,
         sub="Same 5,000 files · 1,015 findings · scan 7.973 → 0.328 s (24.3×) · RSS 10.3 MB",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="drama-qc-ko", lang="ko", kicker="숏드라마 & 검수 · 8분",
         title="AI로 만든 1분 세로 드라마,\n자막 44개가 소리와\n맞다는 걸 어떻게 확인했나", size=48,
         sub="57컷 · 자막 44/44 대조 · −15.6 LUFS · black 0 · freeze 0 · Vidu 437크레딧",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="drama-qc-en", lang="en", kicker="Short drama & QC · 8 min",
         title="How Do You Check That 44\nSubtitles Line Up\nWith the Sound?", size=56,
         sub="57 cuts · subtitles 44/44 · −15.6 LUFS · black 0 · freeze 0 · 437 Vidu credits",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="musicfast-signed-url-ko", lang="ko", kicker="아키텍처 & 스토리지 · 9분",
         title="4.9GB 음원 1,117곡,\n서버리스에 넣을 수\n없다면 어디에 두나", size=56,
         sub="250MB 번들 → Supabase Storage 3버킷 · 서명 URL 900초 · 업로드 1,117/1,117",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="musicfast-signed-url-en", lang="en", kicker="Architecture & storage · 9 min",
         title="1,117 Songs, 4.9 GB,\nNo Room in the\nServerless Bundle", size=58,
         sub="250 MB cap → three Supabase buckets · 900 s signed URL · 1,117/1,117 uploaded",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="mapsynth-92kb-ko", lang="ko", kicker="절차적 텍스처 & Rust · 8분",
         title="11MB 사진 스캔 대신\n92KB Rust로 표면을\n기를 수 있을까", size=58,
         sub="1024 4소재 5.76초 · 16 PNG 26.2 MB · 16/16 해시 동일 · 이음새 0.826~1.422 (≤2.5)",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="mapsynth-92kb-en", lang="en", kicker="Procedural textures & Rust · 8 min",
         title="Can 92 KB of Rust\nGrow What 11 MB of\nScans Deliver?", size=66,
         sub="5.76 s for 4 materials · 16 PNG 26.2 MB · 16/16 identical · seam ≤ 1.422",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="bookfast-editions-ko", lang="ko", kicker="전자책 스토어 & 압축 · 9분",
         title="책 28판 292.5MB,\n4.5MB 응답 한도\n아래로 어떻게 눌렀나", size=58,
         sub="16종 28판 2,751쪽 · EPUB 113.9→29.4MB · PDF 178.6→17.8MB · 최대 2.87MB",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="bookfast-editions-en", lang="en", kicker="Ebook store & compression · 9 min",
         title="28 Editions, 292.5 MB.\nHow Do Books Fit\nUnder 4.5 MB?", size=64,
         sub="16 titles · 2,751 pages · EPUB 113.9→29.4 MB · PDF 178.6→17.8 MB",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="musicfast-overflow-ko", lang="ko", kicker="반응형 & 라이브 점검 · 8분",
         title="390px 아이폰에서만\n44px 넘친 차트 페이지", size=62,
         sub="scrollWidth 434/390 · select min-width auto · 주입 시험 390 · 넘침 0",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="musicfast-overflow-en", lang="en", kicker="Responsive & live audit · 8 min",
         title="Fits at 1280 px,\n44 px Wide at\n390 px. Why?", size=56,
         sub="scrollWidth 434/390 · select min-width auto · injected fix 390 · 0 overflow",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="shipfast-core-ko", lang="ko", kicker="언어 비교 & 벤치마크 · 9분",
         title="같은 백엔드를\nPython·Rust·Rattle로\n다시 쓰면?", size=58,
         sub="42개 요청 42/42 일치 · 콜드 223.41→2.62ms · RSS 50.6→0.83MB (60.8×)",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="shipfast-core-en", lang="en", kicker="Language benchmark · 9 min",
         title="Same Backend,\nThree Languages.\nWhat Gets Faster?", size=64,
         sub="42/42 byte-identical · cold 85.3× · RSS 60.8× · warm 1.73×",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="dramafast-finale-ko", lang="ko", kicker="페이월 & 데이터 권한 · 9분",
         title="4화 최종화는 잠금,\n코인은 무엇이\n지키나?", size=62,
         sub="8테이블 쓰기 정책 0개 · RPC 8종 service_role · 웹훅 멱등 2겹",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="dramafast-finale-en", lang="en", kicker="Paywall & data access · 9 min",
         title="The Finale Is Locked.\nWho Can Create\nCoins?", size=64,
         sub="8 tables, 0 write policies · service_role RPCs · 2-layer idempotency",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="bookk-cover-ko", lang="ko", kicker="출판 & PDF · 8분",
         title="앞표지는 넣었다는데\n왜 '로고 누락'일까?", size=68,
         sub="앞표지.pdf 1쪽 300dpi PNG · 바뀐 엔트리 2/56 · epubcheck 0/0/0/0",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="bookk-cover-en", lang="en", kicker="Publishing & PDF · 8 min",
         title="The Cover Was in the EPUB.\nWhy Call It Missing?", size=56,
         sub="300 dpi page render 2481×3508 · 2 of 56 entries · epubcheck 0/0/0/0",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="supabase-quota-ko", lang="ko", kicker="클라우드 & 비용 · 9분",
         title="대시보드 1.63GB,\n실제 저장소는\n왜 5.38GB였나?", size=60,
         sub="3,351개 5.376GB · 기간 평균 · $49.46 → $27.50",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="supabase-quota-en", lang="en", kicker="Cloud & Cost · 9 min",
         title="Dashboard: 1.63 GB.\nThe Real Storage\nWas 5.38 GB.", size=62,
         sub="3,351 objects · 5.376 GB · $49.46 → $27.50 a month (−44%)",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="gate-selftest-21-ko", lang="ko", kicker="CI 게이트 & 자기시험 · 9분",
         title="게이트는 57/58,\n그 게이트가 정말\n멈추는지는?", size=64,
         sub="84케이스 = 정상 21 + 주입 63 · CI 21/21 success · CI 단계는 권한 대기",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="gate-selftest-21-en", lang="en", kicker="CI gates & self-test · 9 min",
         title="The Gate Sits in\n57 of 58 Repos.\nDoes It Stop?", size=64,
         sub="84 cases = 21 clean + 63 injected · 21/21 CI success · workflow step blocked",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="nextsast-306-ko", lang="ko", kicker="보안 스캔 & 오탐 정리 · 9분",
         title="스캔 306건이 0건,\n진짜 취약점은\n몇 건이었나?", size=66,
         sub="10곳 306 → 0 · XSS 3곳·검증 다운로드 2곳 코드 수정 · nextsast:ignore 추가 272줄",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="nextsast-306-en", lang="en", kicker="Security scan & triage · 9 min",
         title="306 Findings.\nZero Left.\nHow Many Were Real?", size=62,
         sub="10 repos 306 → 0 · 3 XSS, 2 verified downloads fixed · 272 ignore lines with reasons",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="bookk-listing-ko", lang="ko", kicker="출판 & 입점 · 8분",
         title="승인 메일이 온 뒤에도\n서점에 책이 없었다", size=64,
         sub="승인 14:10 → 입점 16:22:13 → 유통 5곳 16:22:34 · 지출 0원",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="bookk-listing-en", lang="en", kicker="Publishing & listing · 8 min",
         title="The Approval Email Came.\nThe Store Was Empty.", size=58,
         sub="Approved 14:10 · listed 16:22:13 · 5 distributors 16:22:34 · 0 won spent",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="health-boundary-ko", lang="ko", kicker="장애 분류 & 자동 종료 · 9분",
         title="자동 이슈 세 개,\n왜 하나만 닫혔나?", size=66,
         sub="오분류 2/4 · 시험 41→44 · 30,647건 복원 · #557만 CLOSED",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="health-boundary-en", lang="en", kicker="Observability & triage · 9 min",
         title="Three Issues Open.\nWhy Did Only One\nClose Itself?", size=64,
         sub="2 of 4 false positives · tests 41 → 44 · 30,647 records restored · only #557 closed",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="supabase-average-ko", lang="ko", kicker="클라우드 & 비용 · 8분",
         title="지워도 1GB 밑으로\n안 내려가는 2.54GB,\n무엇을 옮겼나", size=60,
         sub="기간 평균 2.54GB · 삭제로 못 막는 1월 3일 402 · 04:26 Pro 이전 · $49.09 → $68.70",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="supabase-average-en", lang="en", kicker="Cloud & Cost · 8 min",
         title="Delete Every File.\nThe Average Is\nStill 2.4 GB.", size=64,
         sub="Cycle average 2.54 GB · delete can't stop 402 · 04:26 transfer · $49.09 → $68.70",
         foot="changgi.archives.ai.kr/blog/en"),
    dict(name="gate-61-62-ko", lang="ko", kicker="CI 게이트 & 권한 · 9분",
         title="게이트는 61/62,\n왜 dependabot PR만\n빨간불이었나?", size=58,
         sub="PR 6건 머지 · kara-project #2 브라우저 머지 · pull_requests: read · 실패 15건",
         foot="changgi.archives.ai.kr/blog"),
    dict(name="gate-61-62-en", lang="en", kicker="CI gates & permissions · 9 min",
         title="61 of 62 Repos.\nWhy Did Dependabot\nPRs Fail?", size=62,
         sub="6 merges · kara-project #2 browser merge · pull_requests: read · 15 failed runs",
         foot="changgi.archives.ai.kr/blog/en"),
]

FONT_FACE = """
@font-face{font-family:"Noto Serif KR";font-weight:200 900;font-display:block;
  src:url(data:font/woff2;base64,__SERIF__) format("woff2");}
@font-face{font-family:"Noto Sans KR";font-weight:100 900;font-display:block;
  src:url(data:font/woff2;base64,__SANS__) format("woff2");}
@font-face{font-family:"JetBrains Mono";font-weight:100 800;font-display:block;
  src:url(data:font/woff2;base64,__MONO__) format("woff2");}
"""


def data_uri(p: pathlib.Path) -> str:
    return base64.b64encode(p.read_bytes()).decode("ascii")


def title_size(text: str) -> int:
    n = max(len(line) for line in text.split("\n"))
    if n <= 14:
        return 96
    if n <= 24:
        return 82
    if n <= 40:
        return 66
    if n <= 56:
        return 56
    return 48


def build_html(card: dict) -> str:
    ko = card["lang"] == "ko"
    mark = "기록과 추론" if ko else "RECORDS &amp; REASONING"
    sub_mark = "RECORDS &amp; REASONING" if ko else "ARCHIVES × AI"
    size = card.get("size") or title_size(card["title"])
    faces = (FONT_FACE
             .replace("__SERIF__", data_uri(FONTS / "noto-serif-kr.woff2"))
             .replace("__SANS__", data_uri(FONTS / "noto-sans-kr.woff2"))
             .replace("__MONO__", data_uri(FONTS / "jetbrains-mono.woff2")))
    return f"""<!DOCTYPE html><html lang="{card['lang']}"><head><meta charset="utf-8">
<style>
{faces}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:1200px;height:630px;background:#14110f}}
.desk{{position:relative;width:1200px;height:630px;overflow:hidden;background:
  radial-gradient(90% 70% at 78% -10%, rgba(230,189,114,.16), transparent 60%),
  radial-gradient(70% 60% at 4% 110%, rgba(168,174,90,.10), transparent 60%),
  #14110f;color:#f2ecdf;font-family:"Noto Sans KR",sans-serif}}
.frame{{position:absolute;inset:28px;border:1px solid rgba(230,189,114,.28)}}
.grid{{position:absolute;right:-60px;top:-40px;width:520px;height:520px;opacity:.5}}
.grid circle{{fill:none;stroke:rgba(230,189,114,.18)}}
.grid line{{stroke:rgba(230,189,114,.12)}}
.content{{position:absolute;left:76px;right:76px;top:86px}}
.brand{{display:flex;align-items:baseline;gap:18px}}
.brand b{{font-family:"Noto Serif KR",serif;font-size:26px;font-weight:700;letter-spacing:-.02em;color:#f2ecdf}}
.brand span{{font-family:"JetBrains Mono",monospace;font-size:12px;letter-spacing:.22em;color:#aa9f8c}}
.kicker{{margin-top:64px;font-family:"JetBrains Mono",monospace;font-size:15px;letter-spacing:.16em;
  text-transform:uppercase;color:#e6bd72}}
h1{{margin-top:18px;max-width:960px;white-space:pre-line;font-family:"Noto Serif KR",serif;font-weight:600;
  font-size:{size}px;line-height:1.18;letter-spacing:-.035em;color:#f7f1e4}}
.sub{{margin-top:20px;max-width:820px;font-size:22px;line-height:1.5;color:#c9bfad}}
.rule{{margin-top:34px;width:132px;height:2px;background:#e6bd72}}
.foot{{position:absolute;left:76px;right:76px;bottom:58px;display:flex;align-items:center;
  justify-content:space-between;font-family:"JetBrains Mono",monospace;font-size:14px;color:#aa9f8c}}
.foot .who{{color:#e6bd72}}
</style></head>
<body><div class="desk">
  <svg class="grid" viewBox="0 0 520 520" aria-hidden="true">
    <circle cx="300" cy="240" r="250"/><circle cx="300" cy="240" r="196"/>
    <circle cx="300" cy="240" r="142"/><circle cx="300" cy="240" r="88"/>
    <line x1="0" y1="240" x2="520" y2="240"/><line x1="300" y1="0" x2="300" y2="520"/>
  </svg>
  <div class="frame"></div>
  <div class="content">
    <div class="brand"><b>{mark}</b><span>{sub_mark}</span></div>
    <div class="kicker">{card['kicker']}</div>
    <h1>{card['title']}</h1>
    <p class="sub">{card['sub']}</p>
    <div class="rule"></div>
  </div>
  <div class="foot"><span class="who">{'송창기 · 기록과 추론' if ko else 'CHANG-GI SONG · RECORDS &amp; REASONING'}</span><span>{card['foot']}</span></div>
</div></body></html>"""


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default=None)
    args = ap.parse_args()
    cards = [c for c in CARDS if args.only is None or c["name"] == args.only]
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--font-render-hinting=none"])
        page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        for card in cards:
            page.set_content(build_html(card), wait_until="load")
            page.wait_for_timeout(350)
            path = OUT / f"{card['name']}.png"
            page.screenshot(path=str(path), clip={"x": 0, "y": 0, "width": 1200, "height": 630})
            print(f"og  {path.relative_to(ROOT)}")
        browser.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
