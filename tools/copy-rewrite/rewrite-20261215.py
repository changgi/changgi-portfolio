#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""rewrite-20261215.py — 포트폴리오 상단 카피에서 AI 말투를 걷고 현업 표준 용어로 바꾼다.

창기님 12.15 지적: "AI 말투 좀 고쳐줘. 상단에 있는 글들과 제목은 사람들은 쓰지 않는 내용과 말투얌"
  · 12.09–14, 삼천삼십사. 무엇을 들었고, 무엇이 가능해졌는지.
  · 아홉 기관, 3,034건을 한 줄에 하나씩.
  · 다섯 종, 열 권을 세웠습니다. 그리고 오늘, 시집 한 권.

바꾸는 법 (ai-dev-toolkit/skills/humanizer/references/headline-ko.md)
  숫자를 앞으로 · 동사를 명사로 · 질문을 결과로 · 감정은 빼고 무엇이 몇 개인지.

용어 (토스 JD + 6대 기업 공통 표준)
  AI 거버넌스 · 모델 리스크 관리 · 규제 준수(Compliance) · 내부 기준 번역
  외부 LLM 데이터 반출 통제(Zero-Leak) · 설명가능성(XAI) · 안전성 평가
  End-to-End · 과제 발굴 · 타당성 검증(PoC) · 문제 정의 → 가설 → 지표(Metric) → 검증
  Agentic AI 보안관리(AI SPM) · MCP/Agent 보안 아키텍처 · DevSecOps / AI SAST
  데이터 거버넌스 · ECM(기업 콘텐츠·기록관리)

없는 사실은 만들지 않는다 — 바꾸는 문장은 모두 이미 사이트에 있던 실적(43채널·13도구·63조문·
R1–R13·0바이트·154 SAST 룰·법정 보존기간 12도구)을 표준 용어로 다시 부른 것이다.

    python3 tools/copy-rewrite/rewrite-20261215.py --dry     # 무엇이 바뀔지 센다
    python3 tools/copy-rewrite/rewrite-20261215.py           # 적용
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

# (파일, 옛 문장, 새 문장, 기대 횟수)
EDITS: list[tuple[str, str, str, int]] = [
    # ── 01 전시장 ─────────────────────────────────────────────
    ("index.html",
     '<span class="i-ko">이백스물네 점, 전부<br>지금 열려 있습니다.</span>'
     '<span class="i-en">Two hundred and twenty-four works,<br>every one open now.</span>',
     '<span class="i-ko">작품 224점 · 5개 제품군</span>'
     '<span class="i-en">224 works, five suites</span>', 1),
    ("index.html",
     '<span class="i-ko">12.08에 마흔네 점이던 벽이 12.14 <b>224점</b>이 됐습니다. 다섯 제품군으로 나눠 걸었고, 카드를 누르면 작품이 그 자리에서 열립니다.</span>',
     '<span class="i-ko">12.08 44점에서 12.14 <b>224점</b>. 5개 제품군으로 나눠 걸었고, 카드를 누르면 작품이 그 자리에서 열립니다.</span>', 1),
    ("index.html",
     '<span class="i-en">The wall held forty-four works on 8 December and <b>224</b> by 14 December. They are hung in five suites; press a card and the work opens where it stands.</span>',
     '<span class="i-en">44 works on 8 December, <b>224</b> on 14 December, in five suites. Press a card and the work opens where it stands.</span>', 1),
    # ── 02 오늘의 전시 ────────────────────────────────────────
    ("index.html",
     '<span class="i-ko">이번 주, 새로 걸린 것들.</span><span class="i-en">Hung this week.</span>',
     '<span class="i-ko">이번 주 추가된 작품</span><span class="i-en">Added this week</span>', 1),
    # ── 03 필름 ───────────────────────────────────────────────
    ("index.html",
     '<span class="i-ko">51.6초, 하루의 기록.</span><span class="i-en">Fifty-one seconds of one day.</span>',
     '<span class="i-ko">메이킹 필름 51.6초</span><span class="i-en">Making film, 51.6 s</span>', 1),
    # ── 04 의뢰 ───────────────────────────────────────────────
    ("index.html",
     '<span class="i-ko">이런 일로 부릅니다.</span><span class="i-en">What people call me for.</span>',
     '<span class="i-ko">맡는 일 — 강의 · 자문 · 구축</span><span class="i-en">What I take on — teaching, advisory, build</span>', 1),
    # ── 05 경력 ───────────────────────────────────────────────
    ("index.html",
     '<span class="i-ko">기록을 다루는 공무원이<br>AI를 만드는 이유.</span>'
     '<span class="i-en">Why a records officer<br>builds AI.</span>',
     '<span class="i-ko">규정을 내부 기준으로 번역하고,<br>AI로 운영합니다.</span>'
     '<span class="i-en">Regulation turned into internal standards,<br>then run with AI.</span>', 1),
    ("index.html",
     '<span class="i-ko">기록관리는 “무엇을 남길지”, AI는 “누가 다시 읽을 수 있는지”를 정합니다. 둘을 같은 사람이 하면 규정을 지키면서 실제로 쓰이는 시스템이 나옵니다.</span>'
     '<span class="i-en">Records decide what is kept; AI decides who can read it again. One person doing both produces systems that are used — without breaking the rules.</span>',
     '<span class="i-ko">AI 기본법·금융분야 AI 가이드라인·개인정보 규제를 실무 체크리스트로 번역하고, 그 기준 안에서 도는 AI를 기획·검증·운영해 왔습니다. 외부 반출 0바이트(Zero-Leak)와 망분리를 지키는 하네스가 그 결과입니다.</span>'
     '<span class="i-en">I translate rules — the AI Framework Act, financial-sector AI guidelines, privacy law — into working checklists, then plan, test and run AI inside them. A harness that keeps zero bytes leaving an air-gapped office PC is what that looks like.</span>', 1),
    ("index.html",
     '<span class="i-ko">기록관리 현업 9년 9개월과 AI 개발을 겸해 왔습니다. 규정을 지키면서도 실제로 쓰이는 시스템을 만들었고, 그 결과가 스물여덟 개의 라이브 주소로 남아 있습니다.</span>',
     '<span class="i-ko">기록관리 현업 9년 9개월과 AI 개발을 겸해 왔습니다. 규제 준수(Compliance)와 모델 리스크 관리 기준을 세우는 일, 과제 발굴과 타당성 검증(PoC)을 같은 손으로 해 왔고, 결과가 28개 라이브 주소로 남아 있습니다.</span>', 1),
    ("index.html",
     '<span class="i-en">Nine years and nine months of records work, alongside the engineering. Systems that keep the rules and are actually used — twenty-eight of them live at their own addresses.</span>',
     '<span class="i-en">Nine years and nine months of records work alongside the engineering: setting compliance and model-risk standards, then running discovery and proof-of-concept work — with 28 of the results live at their own addresses.</span>', 1),
    # ── 06 AI 자격·수료 (창기님이 캡처로 지적한 바로 그 제목) ──
    ("index.html",
     '<h2 class="sec-title"><span class="i-ko">12.09–14, 삼천삼십사.<br>무엇을 들었고, 무엇이 가능해졌는지.</span>'
     '<span class="i-en">Three thousand and thirty-four, 9–14 December —<br>what was studied, and what it now makes possible.</span></h2>',
     '<h2 class="sec-title"><span class="i-ko">2026.12.09–14 · 9개 기관<br>수료·자격 3,050건</span>'
     '<span class="i-en">9–14 December 2026 · 9 institutions<br>3,050 credentials</span></h2>', 1),
    ("index.html",
     '<h3 class="cl-title"><span class="i-ko">아홉 기관, 3,034건을 <em>한 줄에 하나씩.</em></span>'
     '<span class="i-en">Nine institutions, 3,034 credentials — <em>one line each.</em></span></h3>',
     '<h3 class="cl-title"><span class="i-ko">9개 기관 수료·자격 3,050건 — <em>한 줄 한 건</em></span>'
     '<span class="i-en">9 institutions, 3,050 credentials — <em>one line each</em></span></h3>', 1),
    ("index.html",
     '<p class="cl-lede"><span class="i-ko">어느 기관에서 무엇을 마쳤는지 먼저 목록으로 봅니다. 한 줄을 누르면 그 기관의 수료증 화면과 들은 내용이 있는 카드로 내려갑니다. 3,034건 가운데 3,001건이 Microsoft Learn 모듈 배지입니다.</span>'
     '<span class="i-en">First the list — which institution, what was finished. Press a line to drop to the card holding that credential’s screen and what was studied. Three thousand and one of the 3,034 are Microsoft Learn module badges.</span></p>',
     '<p class="cl-lede"><span class="i-ko">기관별로 무엇을 마쳤는지 목록으로 먼저 봅니다. 한 줄을 누르면 그 기관의 수료증 화면과 들은 내용이 있는 카드로 내려갑니다. 3,050건 가운데 3,017건이 Microsoft Learn 모듈 배지입니다.</span>'
     '<span class="i-en">First the list: which institution, what was finished. Press a line to drop to the card holding that credential’s screen and what was studied. 3,017 of the 3,050 are Microsoft Learn module badges.</span></p>', 1),
    # ── 07 저서 ───────────────────────────────────────────────
    ("index.html",
     '<span class="i-ko">다섯 종, 열 권을 세웠습니다.<br><em class="bk-lit-h">그리고 오늘, 시집 한 권.</em></span>'
     '<span class="i-en">Five titles, ten volumes.<br><em class="bk-lit-h">And today, a book of poems.</em></span>',
     '<span class="i-ko">실무서 5종(한·영 10권) · 시집 1종</span>'
     '<span class="i-en">5 practical titles in 10 volumes · 1 poetry collection</span>', 1),
    ("index.html",
     '그 끝에 압화 표본과 시 23편을 묶은 문학 단행본 『계절이 남긴 흔적』 한 종(한 83·영 84쪽)을 따로 세웠습니다.',
     '그 끝에 압화 표본과 시 23편을 묶은 문학 단행본 『계절이 남긴 흔적』(한 83·영 84쪽)을 함께 냈습니다.', 1),
    ("index.html",
     'Beyond them stands one literary standalone, <i>What the Season Left Behind</i> — pressed specimens and twenty-three poems, 83 and 84 pages.',
     'Beyond them, one literary standalone: <i>What the Season Left Behind</i> — pressed specimens and 23 poems, 83 and 84 pages.', 1),
    # ── 09 자료 ───────────────────────────────────────────────
    ("index.html",
     '<span class="i-ko">한 장으로 보는 이력서.</span><span class="i-en">The résumé on one page.</span>',
     '<span class="i-ko">이력서 · 경력기술서</span><span class="i-en">Résumé · career record</span>', 1),
    # ── 문의 ─────────────────────────────────────────────────
    ("index.html",
     '<span class="i-ko">메일 한 통으로<br>시작합니다.</span><span class="i-en">It starts with<br>one email.</span>',
     '<span class="i-ko">메일로 상담을<br>시작합니다</span><span class="i-en">Start with<br>an email</span>', 1),
    # ── 카드: 표준 용어 (AI SPM · MCP/Agent 보안 · DevSecOps/AI SAST · 데이터 거버넌스 · ECM) ──
    ("index.html",
     '<span class="i-ko">SAST·ISMS-P 99통제·포렌식·SBOM을 한 플랫폼에 묶은 보안 분석기.</span>'
     '<span class="i-en">SAST, ISMS-P controls, forensics and SBOM in one security platform.</span>',
     '<span class="i-ko">DevSecOps용 AI SAST — 24개 언어 정적 분석·ISMS-P 99통제·포렌식·SBOM을 한 플랫폼에.</span>'
     '<span class="i-en">AI SAST for DevSecOps — static analysis for 24 languages, ISMS-P controls, forensics and SBOM in one platform.</span>', 1),
    ("index.html",
     '<span class="i-ko">설치·계정 없이 HTML 한 장, 인수인계는 주소 한 줄(0원). v1.4.0 — 63조문 · 회귀 417/417 · 448검사.</span>'
     '<span class="i-en">One page, no install: a handover is one address. v1.4.0 — 63 articles, 417/417, 448 checks.</span>',
     '<span class="i-ko">외부 LLM 반출 통제(Zero-Leak)를 지키는 AI 거버넌스 하네스. 63조문 근거 · 회귀 417/417 · 448검사.</span>'
     '<span class="i-en">An AI-governance harness that enforces zero-leak LLM usage: 63 statutory articles as evidence, 417/417 regression, 448 checks.</span>', 1),
    # ── MS Learn 205차 ────────────────────────────────────────
    ("index.html", "트로피 806 · 성취 3,807 · 수준 20 · 4,631,200 / 50,000,000 XP, 12.14 21:25 실측",
     "트로피 810 · 성취 3,827 · 수준 20 · 4,657,600 / 50,000,000 XP, 205차 실적 12.15 기준", 1),
    ("index.html", "(806 path trophies, 3,807 achievements, level 20, 4,631,200 of 50,000,000 XP, measured at 21:25 on 14 December)",
     "(810 path trophies, 3,827 achievements, level 20, 4,657,600 of 50,000,000 XP; 205th reading, 15 December)", 1),
    ("index.html", "모듈 배지 3,001 · 트로피 806", "모듈 배지 3,017 · 트로피 810", 1),
    ("index.html", "배지 3,001 · 트로피 806 · 성취 3,807 · 4,631,200 / 50,000,000 XP",
     "배지 3,017 · 트로피 810 · 성취 3,827 · 4,657,600 / 50,000,000 XP", 1),
    ("index.html", "3,001 module badges", "3,017 module badges", 1),
    ("index.html", "level 20 · 3,807 achievements", "level 20 · 3,827 achievements", 1),
    # ── 갤러리 증빙 목록 제목 ─────────────────────────────────
    ("gallery.html",
     '<h3 class="cl-title"><span class="i-ko">아홉 기관, 3,034건을 <em>한 줄에 하나씩.</em></span>'
     '<span class="i-en">Nine institutions, 3,034 credentials — <em>one line each.</em></span></h3>',
     '<h3 class="cl-title"><span class="i-ko">9개 기관 수료·자격 3,050건 — <em>한 줄 한 건</em></span>'
     '<span class="i-en">9 institutions, 3,050 credentials — <em>one line each</em></span></h3>', 1),
    # ── books.html ───────────────────────────────────────────
    ("books.html",
     '<h1><span class="i-ko">다섯 종, 열 권.<br>한 장씩 미리 읽습니다.</span>'
     '<span class="i-en">Five titles, ten volumes.<br>Read a chapter first.</span></h1>',
     '<h1><span class="i-ko">저서 5종 · 10권<br>+ 시집 1종</span>'
     '<span class="i-en">5 titles in 10 volumes<br>+ 1 poetry collection</span></h1>', 1),
    ("books.html",
     '<span class="i-ko">고문서 교양서에서 망분리 AI 실무서, 금융 컴플라이언스, MCP 아카이브, 1인 개발기까지 — 2026년 12월에 기획·집필·조판한 다섯 종 열 권입니다. 왼쪽 차례에서 부와 장, 쪽수를 확인하고, 책마다 한 장을 그대로 실었습니다. 그 끝에 오늘 만든 문학 단행본 한 종을 따로 세웠습니다.</span>',
     '<span class="i-ko">고문서 교양서에서 망분리 AI 실무서, 금융 컴플라이언스, MCP 아카이브, 1인 개발기까지 — 2026년 12월에 기획·집필·조판한 5종 10권입니다. 왼쪽 차례에서 부·장·쪽수를 확인하고, 책마다 1장을 그대로 실었습니다. 그 끝에 문학 단행본 1종을 함께 냈습니다.</span>', 1),
    ("books.html",
     '<span class="i-en">From a history of old Korean documents to an air-gapped AI handbook, finance compliance, archive MCP and solo shipping — five titles and ten volumes written, typeset and translated in December 2026. The contents on the left give parts, chapters and page numbers; one full chapter from each book is printed below. At the end of the shelf stands one more, a literary standalone made today.</span>',
     '<span class="i-en">From a history of old Korean documents to an air-gapped AI handbook, finance compliance, archive MCP and solo shipping — 5 titles in 10 volumes written, typeset and translated in December 2026. The contents on the left give parts, chapters and page numbers; one full chapter from each book is printed below, with one literary standalone at the end of the shelf.</span>', 1),
    # ── books-exhibition.html ────────────────────────────────
    ("books-exhibition.html",
     '<h2><span class="i-ko">다섯 종, 열 권을 한 벽에 세웠습니다.</span><span class="i-en">Five titles, ten volumes on one wall.</span></h2>',
     '<h2><span class="i-ko">실무서 5종 10권 · 시집 1종</span><span class="i-en">5 titles, 10 volumes, and 1 poetry collection</span></h2>', 1),
    ("books-exhibition.html",
     '<h2><span class="i-ko">전시는 네 개의 PART로 이어집니다.</span><span class="i-en">The exhibition runs in four parts.</span></h2>',
     '<h2><span class="i-ko">전시 구성 — 4개 PART</span><span class="i-en">The exhibition in four parts</span></h2>', 1),
    ("books-exhibition.html",
     '<span class="i-ko">다섯 종, 한·영 열 권 — 서가와 진열장, 그리고 책이 시작된 자리까지. 2026년 12월에 기획·집필·조판한 886쪽(12.11 압화 장식 재조판)을 한자리에서 봅니다. 서가 끝에는 같은 압화에서 나온 문학 단행본 한 종을 따로 세웠습니다.</span>',
     '<span class="i-ko">5종 10권(한·영) — 서가와 진열장, 그리고 책이 시작된 자리까지. 2026년 12월에 기획·집필·조판한 886쪽(12.11 압화 장식 재조판)을 한자리에서 봅니다. 서가 끝에는 같은 압화에서 나온 문학 단행본 1종이 있습니다.</span>', 1),
    ("books-exhibition.html",
     '<span class="i-en">Five titles, ten Korean and English volumes — the shelf, the display case, and the places the books began. Eight hundred and eighty-six pages written, typeset and set in December 2026, in one room — with one literary standalone set apart at the end of the shelf.</span>',
     '<span class="i-en">5 titles in 10 volumes, Korean and English — the shelf, the display case, and the places the books began: 886 pages written, typeset and set in December 2026, in one room, with one literary standalone at the end of the shelf.</span>', 1),
    # ── public-ax.html ──────────────────────────────────────
    ("public-ax.html",
     '<h2 class="slide-title"><span class="i-ko">세션이 던진 세 질문 —<br>바뀐 담당자, 예산 0원, 그리고 실패담</span><span class="i-en">The three questions the sessions raise —<br>a new owner, a zero budget, and failure</span></h2>',
     '<h2 class="slide-title"><span class="i-ko">발제에서 다룬 3가지 쟁점 —<br>인수인계 · 예산 0원 · 실패 사례</span><span class="i-en">Three issues from the session —<br>handover, zero budget, failure</span></h2>', 1),
    ("public-ax.html",
     '<h2 class="slide-title"><span class="i-ko">하나는 만들어진 것을 보여 주고,<br>하나는 아직 정하지 못한 것을 꺼냅니다</span><span class="i-en">One shows what has been built.<br>The other opens what is still unsettled.</span></h2>',
     '<h2 class="slide-title"><span class="i-ko">만들어진 것과,<br>아직 정하지 못한 것</span><span class="i-en">What is built,<br>and what is still undecided</span></h2>', 1),
    ("public-ax.html",
     '<span class="i-ko">기관 데이터를 AI에 잇는 일은,<br>모델을 바꾸는 일이 아니었습니다</span>'
     '<span class="i-en">Connecting institutional data to AI<br>was never about changing the model</span>',
     '<span class="i-ko">기관 데이터를 AI에 잇기 —<br>모델 교체가 아니었습니다</span>'
     '<span class="i-en">Connecting institutional data to AI —<br>not a model swap</span>', 1),
]

# 파일 전체에서 숫자만 바꾸는 치환 (문장은 그대로)
NUMBERS: list[tuple[str, list[tuple[str, str]]]] = [
    ("index.html", [("3,034", "3,050"), ("3,001", "3,017"), ("3,807", "3,827"), ("4,631,200", "4,657,600"),
                    ("Three thousand and thirty-four", "three thousand and fifty"),
                    ("Three thousand and one", "Three thousand and seventeen"),
                    ("thirty-four, 9–14 December", "fifty, 9–14 December")]),
    ("gallery.html", [("3,034", "3,050"), ("3,001", "3,017"), ("3,807", "3,827"), ("4,631,200", "4,657,600"),
                      ("Three thousand and thirty-four", "three thousand and fifty")]),
]



# 통째로 다시 쓰는 블록 — 정규식으로 연다 (문장이 길어 한 줄 대조가 어렵다)
BLOCKS: list[tuple[str, str, str, str]] = [
    ("index.html",
     r'<p class="sec-sub"><span class="i-ko">2026\.12\.09–14 —.*?</p>',
     '<p class="sec-sub"><span class="i-ko">2026.12.09–14 — OpenAI Academy·Claude Academy·Google Skills·AWS·Kaggle·Hugging Face·Microsoft Learn·IBM SkillsBuild, 그리고 Coursera의 Google AI 전문 인증서까지 9개 기관에서 받은 수료·배지·인증서 3,050건입니다. 이 가운데 3,017건이 Microsoft Learn 모듈 배지(트로피 810 · 성취 3,827 · 수준 20 · 4,657,600 / 50,000,000 XP — 205차 실적, 12.15 기준)이고, 나머지 33건이 8개 기관의 수료증·배지입니다. 12.13에는 Coursera 「Google AI」 4강(②·③·⑤·⑥) 수료증 4장과 Credly 배지 4종(지갑 6개)을 더했고, 1·4·7·8강은 본인이 치는 강좌 챌린지만 남았습니다. Coursera는 Coursera Plus(US$49)로, 나머지 8개 기관은 무료로 들었습니다. 카드마다 실제 수료증 화면과 들은 내용, 그리고 그 수료로 할 수 있는 일을 적었습니다.</span>'
     '<span class="i-en">9–14 December 2026 — 3,050 completions, badges and certificates from 9 institutions: OpenAI Academy, Claude Academy, Google Skills, AWS, Kaggle, Hugging Face, Microsoft Learn, IBM SkillsBuild and Google\'s AI Professional Certificate on Coursera. 3,017 of them are Microsoft Learn module badges (810 path trophies, 3,827 achievements, level 20, 4,657,600 of 50,000,000 XP — 205th reading, 15 December); the other 33 come from the remaining eight. On the 13th, four Coursera Google AI certificates (courses 2, 3, 5 and 6) and four Credly badges were added, taking the wallet to six; courses 1, 4, 7 and 8 await his own challenge exam. Coursera ran on Coursera Plus (US$49); the other eight institutions were free. Each card carries the real credential screen, what was studied, and what that credential now lets him do.</span></p>',
     "자격·수료 섹션 소개 — 삼천삼십사 문장을 수치와 사실로"),
]

def apply_text(path: Path, old: str, new: str, want: int) -> str:
    s = path.read_text(encoding="utf-8")
    n = s.count(old)
    if n != want:
        return f"  ✗ {path.name}: 기대 {want} · 실제 {n} — {old[:48]}"
    path.write_text(s.replace(old, new), encoding="utf-8")
    return f"  ✓ {path.name}: {n}곳"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry", action="store_true")
    args = ap.parse_args()
    files = {name: ROOT / name for name in {e[0] for e in EDITS} | {n[0] for n in NUMBERS}}
    missing = [n for n, p in files.items() if not p.exists()]
    if missing:
        print("없는 파일:", missing)
        return 2
    originals = {n: p.read_text(encoding="utf-8") for n, p in files.items()}
    log, bad = [], []
    for name, old, new, want in EDITS:
        msg = apply_text(files[name], old, new, want)
        (bad if msg.startswith("  ✗") else log).append(msg)
    for name, pat, new, why in BLOCKS:
        s = files[name].read_text(encoding="utf-8")
        s2, k = re.subn(pat, lambda m: new, s, count=1, flags=re.S)
        if k != 1:
            bad.append(f"  ✗ {name}: 블록 '{why}' 못 찾음")
        else:
            files[name].write_text(s2, encoding="utf-8")
            log.append(f"  ✓ {name}: 블록 1개 — {why}")
    for name, pairs in NUMBERS:
        s = files[name].read_text(encoding="utf-8")
        for a, b in pairs:
            if a in s:
                log.append(f"  ↻ {name}: {s.count(a)}× {a} → {b}")
                s = s.replace(a, b)
        files[name].write_text(s, encoding="utf-8")
    print("\n".join(log + bad))
    if bad:
        for name, txt in originals.items():
            files[name].write_text(txt, encoding="utf-8")
        print(f"\n되돌렸습니다 — 실패 {len(bad)}건. 파일은 원래대로.")
        return 1
    if args.dry:
        for name, txt in originals.items():
            files[name].write_text(txt, encoding="utf-8")
        print("\n(--dry: 적용하지 않았습니다)")
    print(f"\n교체 {len(log)}건 완료")
    return 0


if __name__ == "__main__":
    sys.exit(main())
