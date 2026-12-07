#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""retro-2026.html 생성기 — 2026 회고 티켓 롤 (한·영).

데이터 원칙
  · 모든 문장은 확인 가능한 근거에서만 나온다.
    - `gh repo list changgi` 의 저장소 생성일·공개 메타데이터, 월별 공개 커밋
    - changgi-portfolio 자체 자산(index.html·public-ax.html)의 실측 수치
    - 제7회 서울기록페어 공개 안내(서울기록원·한국기록전문가협회·펀서울)
  · 근거가 없는 달은 비워 둔다(1·5·6·10월의 커밋 0은 실제 값).
  · 12월의 2026-12-07 항목은 그날 실측한 값만 적는다 —
    공개 저장소 37개 중 34곳 About(설명·홈페이지·토픽), KoFIU 특강 포털 12화면 100.0 A+,
    기록관리 데모 4종 라이브 10페이지 100.0 A+ (ui-craft-harness v1.2.1 strict).

표기 원칙
  · 화면의 모든 글자는 한·영 두 벌로 낸다(.i-ko / .i-en + html[data-lang]).
    언어는 메인 포트폴리오·공공AX 허브와 같은 저장 키(song-lang)를 쓴다.
  · aria-label·placeholder·alt 처럼 속성에만 사는 글자는 retro.js 가 언어에 맞춰 바꾼다.

사용
  cd repos/changgi-portfolio && python3 tools/retro-2026/build.py
  → retro-2026.html 을 저장소 루트에 쓴다.
"""
from __future__ import annotations

import html
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "retro-2026.html"

MONTH_NAMES = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
               "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"]

ARIA_TICKET = ("{n}월 티켓 — 아래로 당겨 찢으면 다음 달로 넘어갑니다",
               "Ticket for month {n} — drag it down and tear it to open the next month")

GRIP_IDLE = ("아래로 당겨 찢기", "Drag down to tear")
GRIP_READY = ("놓으면 찢어집니다", "Release to tear")
GRIP_TEARING = ("찢는 중 · {p}%", "Tearing · {p}%")
GRIP_LAST = ("마지막 티켓입니다", "This is the last ticket")

MEMO_A_LABEL = ("이 달 가장 기억에 남는 장면은?", "The scene you will remember from this month?")
MEMO_B_LABEL = ("잘한 것 / 다음 달로 이어갈 것은?", "What went well — what carries into next month?")
MEMO_A_PH = ("한 줄이면 충분합니다.", "One line is enough.")
MEMO_B_PH = ("이어갈 것 하나, 접을 것 하나.", "One thing to carry, one to drop.")

FOIL_NO_SHOT = ("이 달의 화면 기록은 남아 있지 않습니다.", "No screen record survives from this month.")

MONTHS = [
    dict(
        n=1,
        chip=("01 · 공백", "01 · Blank"),
        line=("아직 아무것도 걸리지 않은 달.", "The month nothing was hung on yet."),
        ev=("0 커밋", "0 commits"),
        theme=("공백", "Blank"),
        h2=("올해의 첫 커밋은 2월 23일이었다.", "The year's first commit came on 23 February."),
        lead=("1월에 공개 저장소에 남은 커밋은 0건입니다. 이 티켓 롤은 확인되지 않는 일을 채우지 않습니다. "
              "열두 장 가운데 첫 장은 비어 있는 채로 둡니다 — 기록이 없는 달도 기록이니까요.",
              "Not one commit was left in a public repository in January. This ticket roll does not fill in what "
              "cannot be verified. The first of the twelve stays empty — a month without a record is still a record."),
        empty=("이 달의 공개 기록은 없습니다. 저장소에 남은 것이 없으므로 채우지 않았습니다.",
               "No public record for this month. Nothing was left in the repositories, so nothing is filled in."),
        near=[(2, ("다음 기록 — 2월 23일, 첫 커밋", "Next record — 23 Feb, the first commit"))],
        strip=("foil", [("0", ("공개 커밋", "public commits"), FOIL_NO_SHOT)]),
        evidence=("공개 커밋 0 · 2026년 첫 공개 커밋은 02-23",
                  "0 public commits · the year's first public commit was 23 Feb"),
    ),
    dict(
        n=2,
        chip=("02 · 작은 도구", "02 · Small tools"),
        line=("100일을 세는 체크리스트.", "A checklist that counted a hundred days."),
        ev=("7 커밋", "7 commits"),
        theme=("작은 도구", "Small tools"),
        h2=("새해의 첫 커밋은 기도 체크리스트였다.", "The year's first commit was a prayer checklist."),
        lead=("아침·점심·저녁 7항목, 진행률과 100일 히트맵, 연속 일수. 2월 23일 시작한 작은 PWA는 6월 3일까지 "
              "100일을 셌습니다. 공개 저장소의 2026년은 그렇게 열렸습니다.",
              "Seven items at morning, noon and evening, a progress rate, a hundred-day heatmap and a streak. "
              "The little PWA started on 23 February and counted to 3 June. That is how 2026 opened in public."),
        ms=[
            ("02.23", ("prayer-checklist-app — 첫 커밋", "prayer-checklist-app — first commit"),
             ("100일 기도 체크리스트. 하루 세 번 7항목, 진행률·100일 히트맵·연속 기록, PWA 설치. 02-23~06-03.",
              "A hundred-day prayer checklist: seven items three times a day, progress, a hundred-day heatmap, "
              "a streak record, installable as a PWA. 23 Feb – 3 Jun.")),
            ("02.26", ("archives-law-chatbot — 비공개 착수", "archives-law-chatbot — started privately"),
             ("기록관리 법령을 묻는 챗봇. 공개하지 않은 저장소에서 시작해 12월까지 손을 댔습니다.",
              "A chatbot for records-management law. It began in a repository not made public and was picked up "
              "again through December.")),
            ("02.26", ("pptxformoroco — 두 번째 도구", "pptxformoroco — the second tool"),
             ("PPTX를 다루는 작은 실험. 이 해의 발표 자료 자동화는 여기서 출발했습니다.",
              "A small experiment with PPTX files. This year's slide automation started here.")),
        ],
        strip=("foil", [("7", ("2월 공개 커밋", "public commits in February"), FOIL_NO_SHOT)]),
        evidence=("공개 커밋 7 · 첫 커밋 02-23", "7 public commits · first commit 23 Feb"),
    ),
    dict(
        n=3,
        chip=("03 · 해외 기록", "03 · Records abroad"),
        line=("유럽 47개국, 6,336만 건.", "Forty-seven countries, 63.36 million records."),
        ev=("6,336만 건", "63.36M records"),
        theme=("해외 기록", "Records abroad"),
        h2=("3월, 유럽의 기록을 한 장에 펼쳤다.", "In March, Europe's records unfolded on one page."),
        lead=("3월 4일 global-archive-research-monitor를 열었습니다. Europeana 6,336만 건을 키워드로 훑고 두 "
              "검색어를 나란히 비교합니다. 같은 달 차량 운행 일지를 만들고, 냉장고 재고 앱에는 사진에서 유통기한을 "
              "읽는 OCR을 붙였습니다 — 거창한 AI보다 매일 쓰는 쪽이었습니다.",
              "On 4 March global-archive-research-monitor opened: 63.36 million Europeana records swept by keyword, "
              "with two queries compared side by side. The same month brought a vehicle logbook, and a fridge "
              "inventory app learned OCR that reads expiry dates off a photo — things used every day rather than "
              "showy AI."),
        ms=[
            ("03.04", ("global-archive-research-monitor", "global-archive-research-monitor"),
             ("Europeana 6,336만 건 공개 메타데이터 — 실시간 키워드 검색·두 검색어 비교·국가/시대/유형 분포, "
              "CSV·BibTeX·RIS·A4 .doc 내보내기.",
              "63.36 million public Europeana metadata records — live keyword search, two-query comparison, "
              "country, period and type distribution, and export to CSV, BibTeX, RIS and a one-page A4 .doc.")),
            ("03.25", ("차량 운행 일지 · 빌라 재고", "Vehicle logbook and fridge inventory"),
             ("운행 일지와 재고 앱. 촬영→분석 흐름을 줄이고 유통기한 OCR 정확도를 두 단계로 올렸습니다.",
              "A logbook and a stock app. The capture-to-analysis flow was shortened and expiry-date OCR improved "
              "in two steps.")),
            ("03.30", ("records-ai-workspace — 비공개 착수", "records-ai-workspace — started privately"),
             ("기록 AI 워크스페이스. 4월의 수집기와 11단계 파이프라인으로 이어지는 출발점입니다.",
              "A records AI workspace: the starting point that led to April's collector and the eleven-stage pipeline.")),
        ],
        strip=("shots", [
            ("assets/img/shots/global-archive-research-monitor.webp", 960, 604, None,
             "global-archive-research-monitor — 3월에 시작한 모니터. 화면은 12.06 촬영.",
             "global-archive-research-monitor — the monitor started in March; the screen was captured on 6 Dec",
             "global-archive-research-monitor — 3월에 시작한 모니터. 화면은 12.06 촬영.",
             "global-archive-research-monitor — the monitor started in March. Screen captured 6 Dec."),
        ]),
        evidence=("공개 커밋 45 · 3개 저장소 시작 (03-04·03-25·03-30)",
                  "45 public commits · 3 repositories started (4, 25 and 30 Mar)"),
    ),
    dict(
        n=4,
        chip=("04 · 수집", "04 · Collecting"),
        line=("112만 건의 공개 판정을 다시 계산하다.", "1.12 million disclosure rulings, recomputed."),
        ev=("112만 건", "1.12M records"),
        theme=("수집", "Collecting"),
        h2=("4월, 수집기 다섯 개를 한꺼번에 세웠다.", "April raised five collectors at once."),
        lead=("4월 3일 open.go.kr 수집기, 이튿날 국가기록물 AI 11단계 파이프라인, 그다음 복원 아카이브와 은평 "
              "기관변천사. 한 달에 다섯 개 저장소를 열었고 공개 커밋은 100건을 넘었습니다(검색 상한 100건).",
              "On 3 April an open.go.kr collector, the next day an eleven-stage AI pipeline for national records, "
              "then a restoration archive and the Eunpyeong institutional history. Five repositories in one month, "
              "and more than a hundred public commits (the search ceiling was 100)."),
        ms=[
            ("04.03", ("open-go-kr-archive", "open-go-kr-archive"),
             ("open.go.kr 원문정보 자동 수집 — SQLite 우선 수집기 · Next.js 대시보드 · MCP · Supabase · Vercel. "
              "112만 건 공개 판정을 다시 계산합니다.",
              "Automated collection of open.go.kr records — SQLite-first collector, Next.js dashboard, MCP, Supabase, "
              "Vercel — and a recalculation of 1.12 million disclosure rulings.")),
            ("04.04", ("nara-ai-project", "nara-ai-project"),
             ("판독에서 이관까지 11단계 — MCP 5서버 47도구 · BRM 17,634노드 · 라이브 데모.",
              "Eleven stages from reading to transfer — five MCP servers with 47 tools, 17,634 BRM nodes, a live demo.")),
            ("04.07", ("archives-restore-kr · project-eun", "archives-restore-kr · project-eun"),
             ("복원 45사례 Before/After와 은평 20년 기관사 24연혁. 둘 다 Next.js 16 인터랙티브 웹입니다.",
              "Forty-five restoration cases before and after, and twenty years of Eunpyeong's institutional history "
              "in twenty-four turns. Both are Next.js 16 interactive sites.")),
        ],
        strip=("shots", [
            ("assets/img/shots/open-go-kr-archive.webp", 960, 604, None,
             "open-go-kr-archive — 4월에 시작. 화면은 12.06 촬영.",
             "open-go-kr-archive — started in April; the screen was captured on 6 Dec",
             "open-go-kr-archive — 4월에 시작. 화면은 12.06 촬영.",
             "open-go-kr-archive — started in April. Screen captured 6 Dec."),
            ("assets/img/shots/nara-ai-project.webp", 960, 604, None,
             "nara-ai-project — 11단계 파이프라인. 화면은 12.06 촬영.",
             "nara-ai-project — the eleven-stage pipeline; the screen was captured on 6 Dec",
             "nara-ai-project — 11단계 파이프라인. 화면은 12.06 촬영.",
             "nara-ai-project — the eleven-stage pipeline. Screen captured 6 Dec."),
            ("assets/img/shots/project-eun.webp", 960, 604, None,
             "project-eun — 은평 기관변천사. 화면은 12.06 촬영.",
             "project-eun — the Eunpyeong institutional history; the screen was captured on 6 Dec",
             "project-eun — 은평 기관변천사. 화면은 12.06 촬영.",
             "project-eun — the Eunpyeong institutional history. Screen captured 6 Dec."),
            ("assets/img/shots/archives-restore-kr.webp", 960, 604, None,
             "archives-restore-kr — 복원 45사례. 화면은 12.06 촬영.",
             "archives-restore-kr — 45 restoration cases; the screen was captured on 6 Dec",
             "archives-restore-kr — 복원 45사례. 화면은 12.06 촬영.",
             "archives-restore-kr — 45 restoration cases. Screen captured 6 Dec."),
        ]),
        evidence=("공개 커밋 100+ · 5개 저장소 시작 (04-03·04-04·04-07·04-09·04-16)",
                  "100+ public commits · 5 repositories started (3, 4, 7, 9 and 16 Apr)"),
    ),
    dict(
        n=5,
        chip=("05 · 공백", "05 · Blank"),
        line=("커밋이 멈춘 두 달.", "Two months without a commit."),
        ev=("0 커밋", "0 commits"),
        theme=("공백", "Blank"),
        h2=("4월 25일 이후, 커밋이 멈췄다.", "After 25 April, the commits stopped."),
        lead=("5월의 공개 커밋은 0건입니다. 마지막 커밋은 4월 25일 반도체 대시보드였고, 다음 커밋은 7월 7일 "
              "마켓플레이스였습니다. 두 달 남짓 저장소 밖에서 일했습니다. 이 페이지는 그 공백도 지우지 않습니다.",
              "May has no public commits. The last was a semiconductor dashboard on 25 April; the next came on "
              "7 July with the marketplace. For a little over two months the work happened outside the repositories. "
              "This page does not erase that gap either."),
        empty=("이 달의 공개 기록은 없습니다. 마지막 커밋 04-25, 다음 커밋 07-07.",
               "No public record this month. Last commit 25 Apr, next commit 7 Jul."),
        near=[(4, ("앞의 기록 — 4월 25일, 마지막 커밋", "Previous record — 25 Apr, the last commit")),
              (7, ("다음 기록 — 7월 7일, 첫 커밋", "Next record — 7 Jul, the first commit"))],
        strip=("foil", [("0", ("공개 커밋", "public commits"), FOIL_NO_SHOT)]),
        evidence=("공개 커밋 0 · 마지막 커밋 04-25, 다음 커밋 07-07",
                  "0 public commits · last 25 Apr, next 7 Jul"),
    ),
    dict(
        n=6,
        chip=("06 · 100일의 끝", "06 · The hundredth day"),
        line=("기도 체크리스트의 마지막 날.", "The last day of the prayer checklist."),
        ev=("100일", "100 days"),
        theme=("100일의 끝", "The hundredth day"),
        h2=("100일을 세던 앱이 6월 3일에 멈췄다.", "The app that counted a hundred days stopped on 3 June."),
        lead=("2월 23일 시작한 100일 체크리스트가 6월 3일에 끝났습니다. 100일을 채운 앱은 스스로 조용해졌고, "
              "6월의 공개 기록은 그 기간 표기와 비공개 실험 몇 줄이 전부입니다.",
              "The hundred-day checklist begun on 23 February ended on 3 June. Having filled its hundred days, "
              "the app fell quiet by itself, and June's public record is that span and a few lines from private "
              "experiments."),
        ms=[
            ("06.03", ("prayer-checklist-app — 100일 완주", "prayer-checklist-app — a hundred days completed"),
             ("02-23에 시작해 06-03에 마지막 날. 아침·점심·저녁 7항목, 100일 히트맵, 연속 일수 기록.",
              "Started 23 Feb, last day 3 Jun. Seven items at morning, noon and evening, a hundred-day heatmap, "
              "a streak record.")),
        ],
        strip=("foil", [("100", ("일의 체크리스트", "days on the checklist"), FOIL_NO_SHOT)]),
        evidence=("공개 커밋 0 · 체크리스트 100일 02-23~06-03",
                  "0 public commits · the checklist's 100 days, 23 Feb – 3 Jun"),
    ),
    dict(
        n=7,
        chip=("07 · 43개 문서고", "07 · 43 archives"),
        line=("한 문장으로 43개 채널.", "Forty-three channels in one sentence."),
        ev=("43채널", "43 channels"),
        theme=("43개 문서고", "43 archives"),
        h2=("7월, 43개 문서고를 한 문장으로 열었다.", "In July, forty-three archives opened with one sentence."),
        lead=("7월 7일 마켓플레이스, 이틀 뒤 원격 MCP. 8개국 43채널(국내 20·국외 21·자체 2)을 한국어 한 문장으로 "
              "동시에 검색하는 서버가 이때 태어났습니다. 한 달에 43커밋, 그 대부분이 이 두 저장소였습니다.",
              "The marketplace on 7 July, the remote MCP two days later. A server that searches 43 channels in eight "
              "countries at once — 20 domestic, 21 foreign, 2 of my own — from a single Korean sentence was born "
              "here. Forty-three commits in a month, most of them in these two repositories."),
        ms=[
            ("07.07", ("korea-archive-marketplace", "korea-archive-marketplace"),
             ("Claude 플러그인 — 검색 도구 20종 + 스킬 11종(MIT). v1.0에서 v1.10까지 한 달에 열 번 넘게 "
              "올라갔습니다.",
              "A Claude plugin — twenty search tools and eleven skills (MIT). It rose from v1.0 to v1.10, more than "
              "ten releases in a month.")),
            ("07.09", ("korea-archive-mcp", "korea-archive-mcp"),
             ("공개 원격 MCP — 8개국 43채널, 원문·이용 권리·3종 인용(KCI·BibTeX·RIS)까지 한 번에 정리합니다.",
              "A public remote MCP — 43 channels in eight countries, gathering the record, its rights and three "
              "citation formats (KCI, BibTeX, RIS) in one pass.")),
            ("07.27", ("champion_green", "champion_green"),
             ("행정안전부 대변인실 정책 브리핑을 빠르게 찾는 단일 HTML 도구.",
              "A single HTML tool for finding Ministry of the Interior policy briefings quickly.")),
        ],
        strip=("shots", [
            ("assets/img/shots/korea-archive-marketplace.webp", 960, 604, None,
             "korea-archive-marketplace — 7월에 시작. 화면은 12.06 촬영.",
             "korea-archive-marketplace — started in July; the screen was captured on 6 Dec",
             "korea-archive-marketplace — 7월에 시작. 화면은 12.06 촬영.",
             "korea-archive-marketplace — started in July. Screen captured 6 Dec."),
            ("assets/img/shots/korea-archive-mcp.webp", 960, 604, None,
             "korea-archive-mcp — 43채널 원격 MCP. 화면은 12.06 촬영.",
             "korea-archive-mcp — the 43-channel remote MCP; the screen was captured on 6 Dec",
             "korea-archive-mcp — 43채널 원격 MCP. 화면은 12.06 촬영.",
             "korea-archive-mcp — the 43-channel remote MCP. Screen captured 6 Dec."),
        ]),
        evidence=("공개 커밋 43 · 3개 저장소 시작 (07-07·07-09·07-27)",
                  "43 public commits · 3 repositories started (7, 9 and 27 Jul)"),
    ),
    dict(
        n=8,
        chip=("08 · 카드뉴스", "08 · Card news"),
        line=("찾은 기록을 카드뉴스로.", "Found records became card news."),
        ev=("1080px", "1080px"),
        theme=("카드뉴스", "Card news"),
        h2=("8월, 발굴이 카드뉴스가 되었다.", "In August, discovery became card news."),
        lead=("8월 11일 insta-carousel-skill v1.0. 발굴조사에서 라이선스 확인, 디자인 시스템, 헤드리스 Chrome PNG "
              "렌더, 캡션까지 — 1080×1080 카드뉴스를 만드는 에이전트 스킬입니다. 같은 달 마켓플레이스는 "
              "v1.13~v1.14로 올라갔습니다.",
              "On 11 August insta-carousel-skill v1.0: from the research hunt through licence checks, a design "
              "system, headless-Chrome PNG rendering and captions — an agent skill that produces 1080×1080 card "
              "news. That month the marketplace rose to v1.13 and v1.14."),
        ms=[
            ("08.11", ("insta-carousel-skill v1.0", "insta-carousel-skill v1.0"),
             ("발굴조사→인스타 카드뉴스. 라이선스 이미지 수집 · 디자인 시스템 · headless-Chrome PNG · 캡션.",
              "From the research hunt to Instagram card news: licence-cleared images, a design system, "
              "headless-Chrome PNGs and captions.")),
            ("08", ("korea-archive-marketplace v1.13", "korea-archive-marketplace v1.13"),
             ("carousel 스킬 쇼케이스 — 실전 캐러셀 6장. 이어 v1.14에서 발굴 후속 영상·이미지 분석 "
              "파이프라인.",
              "A showcase for the carousel skill — six real carousels — followed by a pipeline in v1.14 for "
              "analysing the video and images that follow a discovery.")),
            ("08", ("그로스터 연대 캐러셀 8장", "The Geuroseuteo solidarity carousel, 8 cards"),
             ("카드뉴스 8장과 PDF 합본, Canva 편집본 소스까지 공개했습니다.",
              "Eight cards, a combined PDF and the Canva source were published.")),
        ],
        strip=("shots", [
            ("assets/img/shots/insta-carousel-skill.webp", 960, 604, None,
             "insta-carousel-skill — 8월에 시작. 화면은 12.06 촬영.",
             "insta-carousel-skill — started in August; the screen was captured on 6 Dec",
             "insta-carousel-skill — 8월에 시작. 화면은 12.06 촬영.",
             "insta-carousel-skill — started in August. Screen captured 6 Dec."),
        ]),
        evidence=("공개 커밋 100+ · 마켓플레이스 v1.13–v1.14 · insta-carousel-skill 08-11",
                  "100+ public commits · marketplace v1.13–v1.14 · insta-carousel-skill, 11 Aug"),
    ),
    dict(
        n=9,
        chip=("09 · 업무 영어", "09 · Work English"),
        line=("단어장에 목소리를 붙이다.", "A wordbook found its voice."),
        ev=("4 커밋", "4 commits"),
        theme=("업무 영어", "Work English"),
        h2=("9월, 단어장이 소리로 말했다.", "In September, the wordbook spoke aloud."),
        lead=("9월 16일 powerlingo. 업무 영어 표현 단어장에 Supabase로 단어를 두고, ElevenLabs TTS로 소리를 "
              "입히고, AI가 예문을 만들어 줍니다. 9월 공개 커밋은 4건 — 한 달의 기록이 이 몇 줄에 다 들어 있습니다.",
              "powerlingo, on 16 September. A wordbook of office English keeps its words in Supabase, gives them "
              "voice with ElevenLabs TTS, and lets AI write the example sentences. Four public commits in "
              "September — the month's whole record sits in these few lines."),
        ms=[
            ("09.16", ("powerlingo — 마이링고", "powerlingo — Mylingo"),
             ("업무 영어 표현 단어장. Supabase + ElevenLabs TTS + AI 문장 생성, Vercel 서버리스.",
              "A wordbook of office English: Supabase, ElevenLabs TTS, AI sentence generation, on Vercel serverless.")),
            ("09.25", ("kyle-song — 비공개", "kyle-song — private"),
             ("공개하지 않은 실험 저장소. 기록에는 이름만 남깁니다.",
              "An experimental repository kept private. Only the name is recorded here.")),
        ],
        strip=("foil", [("4", ("9월 공개 커밋", "public commits in September"), FOIL_NO_SHOT)]),
        evidence=("공개 커밋 4 · powerlingo 09-16 · kyle-song 09-25",
                  "4 public commits · powerlingo, 16 Sep · kyle-song, 25 Sep"),
    ),
    dict(
        n=10,
        chip=("10 · 서울기록페어", "10 · Seoul Records Fair"),
        line=("도시를 기록하는 AI.", "An AI that records the city."),
        ev=("10.23", "10.23"),
        theme=("서울기록페어", "Seoul Records Fair"),
        h2=("10월 23일, 서울기록원 무대에 섰다.", "On 23 October I stood on the Seoul Metropolitan Archives stage."),
        lead=("제7회 서울기록페어(10.23–24, 서울기록원) 강연자로 이름을 올렸습니다 — 「도시 서울을 기록하다: AI와 "
              "아카이브로 추적하는 과거와 현재」. 공개 저장소에는 이 달 커밋이 없습니다. 무대는 저장소 밖에 "
              "있었습니다.",
              "I was listed as a speaker at the 7th Seoul Records Fair (23–24 October, Seoul Metropolitan "
              "Archives) — “Recording the city of Seoul: tracing past and present with AI and archives.” The public "
              "repositories have no commits this month. The stage was outside them."),
        ms=[
            ("10.23", ("제7회 서울기록페어 — 강연", "The 7th Seoul Records Fair — a talk"),
             ("서울기록원(은평) · 주제 「우리가 기록하는 도시」 · 17개 기록 팀과 부스·강연·영화 상영. 발표자 명단에 "
              "송창기(국가기록원)로 올랐습니다.",
              "Seoul Metropolitan Archives in Eunpyeong; the theme “the city we record”; seventeen records teams "
              "with booths, talks and film screenings. Song Chang-gi (National Archives of Korea) was on the "
              "speaker list.")),
            ("10.23", ("「도시 서울을 기록하다」", "“Recording the city of Seoul”"),
             ("AI와 아카이브로 도시의 과거와 현재를 추적하는 강연. 발표 자료는 12월 6일 488장 덱으로 "
              "공개했습니다.",
              "A talk tracing the city's past and present with AI and archives. The slides were published on "
              "6 December as a 488-slide deck.")),
        ],
        strip=("shots", [
            ("assets/img/shots/chosen-joseon-lecture.webp", 960, 604, None,
             "그 발표 자료 — 12.06에 488장 덱으로 공개. 화면은 12.06 촬영.",
             "The slide deck — published on 6 Dec with 488 slides; the screen was captured on 6 Dec",
             "그 발표 자료 — 12.06에 488장 덱으로 공개. 화면은 12.06 촬영.",
             "The slide deck — published on 6 Dec as 488 slides. Screen captured 6 Dec."),
        ]),
        evidence=("공개 커밋 0 · 서울기록페어 2026.10.23–24 (서울기록원 공개 안내)",
                  "0 public commits · Seoul Records Fair, 23–24 Oct 2026 (per the Archives' public notice)"),
    ),
    dict(
        n=11,
        chip=("11 · 다시 쓰기", "11 · Rewriting"),
        line=("200편을 다시 쓰고, 공모전에 섰다.", "Two hundred episodes rewritten, then a competition."),
        ev=("200편", "200 episodes"),
        theme=("다시 쓰기", "Rewriting"),
        h2=("11월, 기록이 다시 쓰이기 시작했다.", "In November, the record began to be rewritten."),
        lead=("11월 4일 개인 AI 비서와의 첫 대화로 이 달이 열렸습니다. 11월 14일 고문서 MCP, 11월 18일 "
              "《그 빛나는 기록》 200부작 공식 리부트(27세×20세·7개년·3트랙), 11월 19일 보존기간 10,084행, "
              "11월 26일 실사 100부작 완주. 11월 28일 「비 마이 에이전트」 출품을 선언했습니다.",
              "November opened on the 4th with a first conversation with a personal AI assistant. Then an old-"
              "document MCP on the 14th, the official reboot of The Shining Record into 200 episodes on the 18th "
              "(age 27 × 20, seven years, three tracks), 10,084 retention rows on the 19th, and the hundredth "
              "live-action episode on the 26th. On the 28th came the decision to enter Be My Agent."),
        ms=[
            ("11.14", ("archive-tools — 고문서 한 장", "archive-tools — a single old document"),
             ("13개 MCP 도구 · 옛 문서 726건 · 빈칸(□) 추정 엔진. 12월 공모전 출품작이 됩니다.",
              "Thirteen MCP tools, 726 old documents, and an engine that infers missing characters (□). It becomes "
              "December's competition entry.")),
            ("11.18", ("《그 빛나는 기록》 200부작 리부트", "The Shining Record — a 200-episode reboot"),
             ("27세 남주 × 20세 여주, 7개년, 고린도전서 13장. 3트랙(11컷·33컷·66컷) 규격으로 전편을 다시 "
              "씁니다.",
              "A 27-year-old man, a 20-year-old woman, seven years, 1 Corinthians 13. Every episode is rewritten to "
              "three tracks — 11 cuts, 33 cuts, 66 cuts.")),
            ("11.26", ("실사 100부작 완주", "A hundred live-action episodes completed"),
             ("4시즌 676컷. 같은 대본에서 웹툰·웹드라마·웹영화 각 100편과 웹뮤직비디오까지 파생했습니다.",
              "Four seasons, 676 shots. From the same scripts came 100 webtoon episodes, 100 web-drama episodes, "
              "100 web-film episodes and a web music video.")),
        ],
        strip=("shots", [
            ("assets/img/shots/archive-tools.webp", 960, 604, None,
             "archive-tools — 11월에 시작한 고문서 MCP. 화면은 12.06 촬영.",
             "archive-tools — the old-document MCP started in November; the screen was captured on 6 Dec",
             "archive-tools — 11월에 시작한 고문서 MCP. 화면은 12.06 촬영.",
             "archive-tools — the old-document MCP started in November. Screen captured 6 Dec."),
            ("assets/img/shots/archive-bm-tools.webp", 960, 604, None,
             "archive-bm-tools — 보존기간 10,084행. 화면은 12.06 촬영.",
             "archive-bm-tools — 10,084 retention rows; the screen was captured on 6 Dec",
             "archive-bm-tools — 보존기간 10,084행. 화면은 12.06 촬영.",
             "archive-bm-tools — 10,084 retention rows. Screen captured 6 Dec."),
            ("assets/img/gallery-mobile.webp", 560, 1212, "contain",
             "203편 3D 전시관 — 모바일. 11.30 촬영.",
             "The 203-work 3D gallery on mobile, captured on 30 Nov",
             "203편 3D 전시관 — 모바일. 11.30 촬영.",
             "The 203-work 3D gallery — mobile. Captured 30 Nov."),
        ]),
        evidence=("공개 커밋 100+ · archive-tools 11-14 · archive-bm-tools 11-19",
                  "100+ public commits · archive-tools, 14 Nov · archive-bm-tools, 19 Nov"),
    ),
    dict(
        n=12,
        chip=("12 · 마감", "12 · Closing"),
        line=("접수번호 0381, 그리고 다시 잰 증거들.", "Ticket 0381, and the evidence measured once more."),
        ev=("0381 · 1,031 · 15/15", "0381 · 1,031 · 15/15"),
        theme=("마감", "Closing"),
        h2=("12월, 접수하고 출간하고 걸었다.", "In December: entered, published, hung on the wall."),
        lead=("12월 1일 「비 마이 에이전트」에 팀 창기창기로 archive-tools를 접수했습니다. 12월 4일 포트폴리오를 "
              "열고 바이브 코딩 페스타에 두 작품을 냈으며, 공공AX 언컨퍼런스 UC137 발제를 등록했습니다. 12월 "
              "5일 신간 두 권을 한·영으로 완고했고, 12월 6일 라이브 28점과 44초 소개 영상, 488장 강연 덱을 "
              "공개했습니다. 12월 7일에는 그 증거를 다시 쟀고, 낮에는 「화룡진군」 1분 54초 영상과 1,031개 "
              "테스트, 정본 15/15 재현을 더했습니다.",
              "On 1 December team Changgi-Changgi entered archive-tools in Be My Agent 2026. On 4 December the "
              "portfolio opened, two works went into the Vibe Coding Festa and the Public AX UC137 talk was "
              "registered. On 5 December two new titles were completed in Korean and English; on 6 December "
              "twenty-eight live works, a 44-second introduction film and a 488-slide deck were published. On "
              "7 December that evidence was measured again, and by midday a 1 min 54 s film, 1,031 passing tests "
              "and a 15/15 reproduction had joined it."),
        ms=[
            ("12.01", ("「2026 비 마이 에이전트」 접수 — 0381", "Be My Agent 2026 — entry 0381"),
             ("팀 창기창기 · 출품작 archive-tools · 12-11 15:00 마감. ①기획서 ②시연 영상 ③운영 엔드포인트 "
              "④증빙.",
              "Team Changgi-Changgi; the work is archive-tools; the deadline is 11 December, 15:00. Four parts: "
              "proposal, demonstration video, live endpoint and evidence.")),
            ("12.05", ("신간 2종 완고 — 한·영 4종", "Two new titles completed — four volumes in Korean and English"),
             ("『고문서 한 장으로 읽는 조선의 일상』 65쪽 · 『공무원을 위한 망분리·0바이트 AI 업무 하네스』 47쪽. "
              "영문 84·54쪽까지 PDF·EPUB로 조판했습니다.",
              "Everyday Joseon Through a Single Old Document, 65 pages, and An Air-Gapped, Zero-Byte AI Work "
              "Harness for Public Servants, 47 pages — set as PDF and EPUB up to 84 and 54 pages in English.")),
            ("12.06", ("라이브 28점 · 감사 100.0 A+", "28 live works · audits at 100.0 A+"),
             ("28개 서비스 라이브 · 44초 소개 영상 · UI 감사 28쪽 100.0 A+ · 488장 강연 덱 · 103쪽 논문.",
              "Twenty-eight services live, a 44-second introduction film, twenty-eight pages of UI audit at "
              "100.0 A+, a 488-slide lecture deck and a 103-page paper.")),
            ("12.07", ("다시 잰 숫자 — 34곳 · KoFIU 12화면 · 데모 10쪽",
                       "Measured again — 34 repositories, 12 KoFIU screens, 10 demo pages"),
             ("공개 저장소 37개 가운데 34곳에 설명·홈페이지·토픽을 채웠고, KoFIU 특강 포털 12개 화면과 기록관리 "
              "데모 4종의 라이브 10개 페이지를 UI Craft v1.2.1 strict로 다시 재어 모두 100.0 A+였습니다.",
              "Thirty-four of the thirty-seven public repositories now carry a description, a homepage and topics. "
              "Twelve screens of the KoFIU lecture portal and ten live pages across the four records demos were "
              "re-measured at UI Craft v1.2.1 strict — every one 100.0 A+.")),
            ("12.07 낮", ("한 편의 영상, 1,031개의 테스트, 15/15 재현",
                          "One film, 1,031 tests, 15/15 reproduced"),
             ("KoFIU 포털 #intro에 「화룡진군」 102 BPM 다운비트 1분 54초 개조식 영상(14장·자막 16큐)을 더했고, "
              "nextsast는 크래시 세 갈래를 고쳐 pytest 1,031개가 통과했으며, 논문 v20은 ./verify.sh로 정본 "
              "15항을 15 PASS / 0 FAIL로 확인했습니다. EduZoom v3.1.1은 한글 경로에서도 설정이 남게 고쳤고, "
              "semi-dashboard의 CBOE 옵션 API 3종이 200으로 돌아왔습니다.",
              "The KoFIU portal's #intro gained a 1 min 54 s cut of fourteen cards (16-cue captions) on the "
              "downbeat of “Huolong Jinjun” at 102 BPM; nextsast fixed three crashes and passes 1,031 pytest "
              "cases; paper v20 confirmed its fifteen canonical figures through ./verify.sh at 15 passed, "
              "0 failed. EduZoom v3.1.1 makes settings survive Korean paths, and three CBOE option APIs on "
              "semi-dashboard are back at 200.")),
        ],
        strip=("shots", [
            ("assets/img/books/olddoc-cover.webp", 760, 1216, "contain",
             "『고문서 한 장으로 읽는 조선의 일상』 표지 — 12.05 완고.",
             "Cover of Everyday Joseon Through a Single Old Document, completed on 5 Dec",
             "『고문서 한 장으로 읽는 조선의 일상』 표지 — 12.05 완고.",
             "Everyday Joseon Through a Single Old Document — cover, completed 5 Dec."),
            ("assets/img/books/harness-cover.webp", 760, 1216, "contain",
             "『공무원을 위한 망분리·0바이트 AI 업무 하네스』 표지 — 12.05 완고.",
             "Cover of An Air-Gapped, Zero-Byte AI Work Harness for Public Servants, completed on 5 Dec",
             "『공무원을 위한 망분리·0바이트 AI 업무 하네스』 표지 — 12.05 완고.",
             "An Air-Gapped, Zero-Byte AI Work Harness for Public Servants — cover, completed 5 Dec."),
            ("assets/img/submissions/bma-01-proposal.webp", 1600, 781, None,
             "비 마이 에이전트 ①기획서 — 12.04 제출본.",
             "Be My Agent, part one: the proposal submitted on 4 Dec",
             "비 마이 에이전트 ①기획서 — 12.04 제출본.",
             "Be My Agent, part one — the proposal submitted 4 Dec."),
            ("assets/img/submissions/publicax-uc137.webp", 1600, 828, None,
             "공공AX UC137 발제 허브 — 12.04 실측.",
             "The Public AX UC137 talk hub, measured on 4 Dec",
             "공공AX UC137 발제 허브 — 12.04 실측.",
             "The Public AX UC137 talk hub — captured 4 Dec."),
        ]),
        evidence=("공개 커밋 100+ · 접수 0381(12-01) · 신간 4권(12-05) · 라이브 28점(12-06) · 34곳·12화면·10쪽 "
                  "100.0 A+(12-07) · 화룡진군 1:54·1,031 테스트·15/15(12-07 낮)",
                  "100+ public commits · entry 0381 (1 Dec) · 4 new volumes (5 Dec) · 28 live works (6 Dec) · "
                  "34 repos, 12 screens, 10 pages at 100.0 A+ (7 Dec) · a 1:54 film, 1,031 tests and 15/15 "
                  "reproduced (midday, 7 Dec)"),
    ),
]

ARROW = ('<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">'
         '<path d="M5 12h13M12 5.5 18.5 12 12 18.5"/></svg>')
CHEV_L = ('<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">'
          '<path d="M14 6l-6 6 6 6"/></svg>')
CHEV_R = ('<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">'
          '<path d="M10 6l6 6-6 6"/></svg>')


def esc(s):
    return html.escape(str(s), quote=True)


def bi(ko, en, tag="span", cls=""):
    """요소 하나를 통째로 내는 경우 — 감싸는 태그까지 함께."""
    c = (' class="%s"' % cls) if cls else ""
    return ('<%s%s><span class="i-ko">%s</span><span class="i-en">%s</span></%s>'
            % (tag, c, esc(ko), esc(en), tag))


def bare(ko, en):
    """이미 요소 안에 들어가는 경우 — 감싸는 태그 없이 두 언어만."""
    return '<span class="i-ko">%s</span><span class="i-en">%s</span>' % (esc(ko), esc(en))


def ticket(m):
    n = m["n"]
    nn = "%02d" % n
    aria_ko = esc(ARIA_TICKET[0].format(n=n))
    return f"""      <div class="ticket" data-state="idle" data-month="{n}" role="group"
           aria-roledescription="티켓" aria-label="{aria_ko}">
        <div class="ticket-top" aria-hidden="true">
          <span class="tk-year">2026</span>
          <span class="tk-brand">RETRO TICKET</span>
          <span class="tk-no">{nn}</span>
          <span class="tk-mo">{MONTH_NAMES[n - 1]}</span>
          <span class="tk-gloss"></span>
        </div>
        <div class="ticket-bot">
          {bi(m['chip'][0], m['chip'][1], 'span', 'tk-chip')}
          {bi(m['line'][0], m['line'][1], 'p', 'tk-line')}
          {bi(m['ev'][0], m['ev'][1], 'span', 'tk-ev')}
        </div>
        <div class="ticket-grip" aria-hidden="true">
          <span class="grip-bar"><i></i></span>
          <span class="grip-text">{esc(GRIP_IDLE[0])}</span>
        </div>
      </div>"""


def strip_block(m):
    kind, items = m["strip"]
    if kind == "foil":
        num, label, note = items[0]
        return f"""        <div class="strip strip-foil">
          <div class="foil-card">
            <span class="fc-num">{esc(num)}</span>
            {bi(label[0], label[1], 'span', 'fc-label')}
            {bi(note[0], note[1], 'span', 'fc-note')}
          </div>
        </div>"""
    figs = []
    for src, w, h, fit, alt_ko, alt_en, cap_ko, cap_en in items:
        fitattr = ' data-fit="contain"' if fit else ""
        figs.append(f"""          <figure class="shot">
            <img src="{src}" alt="{esc(alt_ko)}" data-alt-en="{esc(alt_en)}" width="{w}" height="{h}"{fitattr} loading="lazy" decoding="async">
            <figcaption>{bare(cap_ko, cap_en)}</figcaption>
          </figure>""")
    return '        <div class="strip">\n' + "\n".join(figs) + "\n        </div>"


def panel(m):
    n = m["n"]
    nn = "%02d" % n
    parts = [f"""      <article class="month-panel" data-month="{n}" aria-labelledby="h{nn}">
        <header class="panel-head">
          <p class="panel-tag"><span class="tag-no">{nn}</span> / 12 · <span class="tag-theme">{bare(m['theme'][0], m['theme'][1])}</span></p>
          <h2 id="h{nn}">{bare(m['h2'][0], m['h2'][1])}</h2>
          <p class="lead">{bare(m['lead'][0], m['lead'][1])}</p>
        </header>
"""]
    if m.get("empty"):
        parts.append(f"""        <p class="empty-note">{bare(m['empty'][0], m['empty'][1])}</p>
        <div class="empty-rule" aria-hidden="true"></div>
""")
    if m.get("ms"):
        items = []
        for when, title, body in m["ms"]:
            items.append(f"""          <li class="ms">
            <span class="ms-when">{when}</span>
            <div class="ms-body">
              <h3>{bare(title[0], title[1])}</h3>
              <p>{bare(body[0], body[1])}</p>
            </div>
          </li>""")
        parts.append('        <ol class="ms-list">\n' + "\n".join(items) + "\n        </ol>\n")
    if m.get("near"):
        for target, label in m["near"]:
            parts.append(f'          <button type="button" class="near-link" data-month="{target}">'
                         f'{bare(label[0], label[1])}{ARROW}</button>\n')
    parts.append(strip_block(m) + "\n")
    parts.append(f"""        <div class="memo">
          <div class="field">
            <label for="a{nn}">{bare(MEMO_A_LABEL[0], MEMO_A_LABEL[1])}</label>
            <textarea id="a{nn}" data-month="{n}" data-field="a" rows="3" data-ph-ko="{esc(MEMO_A_PH[0])}" data-ph-en="{esc(MEMO_A_PH[1])}"
                      placeholder="{esc(MEMO_A_PH[0])}"></textarea>
          </div>
          <div class="field">
            <label for="b{nn}">{bare(MEMO_B_LABEL[0], MEMO_B_LABEL[1])}</label>
            <textarea id="b{nn}" data-month="{n}" data-field="b" rows="3" data-ph-ko="{esc(MEMO_B_PH[0])}" data-ph-en="{esc(MEMO_B_PH[1])}"
                      placeholder="{esc(MEMO_B_PH[0])}"></textarea>
          </div>
          <p class="memo-status" data-status="{n}" role="status" aria-live="polite"></p>
        </div>

        <p class="panel-evidence">{bare(m['evidence'][0], m['evidence'][1])}</p>
      </article>
""")
    return "".join(parts)


HEAD = """<!DOCTYPE html>
<html lang="ko" data-lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>2026, 열두 장의 티켓 — 송창기 회고</title>
<meta name="description" content="2026년 1월부터 12월까지, 확인되는 기록만 담은 회고 티켓 롤. 홀로그램 티켓을 아래로 당겨 찢으면 다음 달이 열립니다. 공개 커밋·저장소 생성일·공개 행사 안내로 확인한 사실만 적었습니다. 회고는 이 브라우저에 저장되고 .md·.json으로 내려받을 수 있습니다.">
<meta name="author" content="송창기">
<link rel="canonical" href="https://changgi.archives.ai.kr/retro-2026.html">
<link rel="alternate" hreflang="ko" href="https://changgi.archives.ai.kr/retro-2026.html">
<link rel="alternate" hreflang="en" href="https://changgi.archives.ai.kr/retro-2026.html?lang=en">
<link rel="alternate" hreflang="x-default" href="https://changgi.archives.ai.kr/retro-2026.html">
<meta name="theme-color" content="#0b0a09">
<meta property="og:type" content="website">
<meta property="og:title" content="2026, 열두 장의 티켓 — 송창기 회고">
<meta property="og:description" content="찢어서 넘기는 2026 회고. 기록이 있는 달은 채우고, 없는 달은 비워 두었습니다.">
<meta property="og:url" content="https://changgi.archives.ai.kr/retro-2026.html">
<meta property="og:image" content="https://changgi.archives.ai.kr/assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="ko_KR">
<meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&family=Noto+Serif+KR:wght@400;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/retro.css">
<script>
/* 언어는 화면을 그리기 전에 정한다(깜빡임 없음): ?lang=en|ko → 저장값 → 기본 ko.
   저장 키는 메인 포트폴리오·공공AX 허브와 같은 song-lang 이다 — 페이지를 옮겨도 언어가 따라간다. */
(function () {
  try {
    var q = location.search.match(/[?&]lang=(en|ko)\\b/);
    var saved = null;
    try { saved = localStorage.getItem('song-lang'); } catch (e) {}
    var lang = q ? q[1] : (saved === 'en' ? 'en' : 'ko');
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
  } catch (e) {}
})();
</script>
<script>document.documentElement.className += ' js';</script>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "2026, 열두 장의 티켓 — 송창기 회고",
  "description": "2026년 12개월을 확인되는 기록만으로 정리한 회고 페이지. 한국어·영어 전환과 .md·.json 내보내기를 지원합니다.",
  "inLanguage": ["ko", "en"],
  "author": {"@type": "Person", "name": "송창기", "alternateName": "Song Chang-gi", "url": "https://changgi.archives.ai.kr/"},
  "datePublished": "2026-12-07",
  "dateModified": "2026-12-07",
  "isPartOf": {"@type": "WebSite", "name": "송창기 — 기록관리 × AI", "url": "https://changgi.archives.ai.kr/"}
}
</script>
</head>
<body>
<a class="skip" href="#main">__SKIP__</a>

<header class="bar">
  <div class="bar-inner">
    <a class="brand" href="index.html" aria-label="송창기 포트폴리오로">
      <span class="brand-mark" aria-hidden="true">송</span>
      <span class="brand-text"><b>__BRAND__</b><em>RETRO TICKET ROLL</em></span>
    </a>
    <div class="bar-right">
      <nav class="bar-links" id="barLinks" aria-label="관련 링크">
        <a href="index.html">__NAV1__</a>
        <a href="public-ax.html">공공AX UC137</a>
        <a href="https://github.com/changgi" target="_blank" rel="noopener">GitHub</a>
      </nav>
      <div class="lang-toggle" role="group" id="langToggle" aria-label="언어 선택">
        <button type="button" data-lang-set="ko" aria-pressed="true">KO</button>
        <button type="button" data-lang-set="en" aria-pressed="false">EN</button>
      </div>
    </div>
  </div>
</header>

<main id="main">
  <section class="intro">
    <div class="intro-inner">
      <p class="kicker"><span class="dot" aria-hidden="true"></span>2026 · TWELVE TICKETS</p>
      <h1>__H1__</h1>
      <p class="intro-lead">__LEAD__</p>
      <ul class="facts">
        <li><b>12</b>__F_MONTHS__</li>
        <li><b>400+</b>__F_COMMITS__</li>
        <li><b>28</b>__F_LIVE__</li>
        <li><b>10</b>__F_BOOKS__</li>
        <li><b id="retroProgress">0 / 12</b><span id="progressLabel">쓴 회고</span></li>
      </ul>
    </div>
  </section>

  <section class="stage" aria-label="월별 회고">
    <div class="roll-wrap">
      <div class="roll" id="roll" tabindex="0" aria-label="티켓 롤 — 좌우 화살표로 달을 바꿀 수 있습니다">
__TICKETS__
      </div>
      <div class="roll-nav">
        <button class="rnav" type="button" id="prevMonth" aria-label="이전 달">
          __CHEV_L____BTN_PREV__
        </button>
        <p class="roll-hint" aria-hidden="true">__HINT__</p>
        <button class="rnav" type="button" id="nextMonth" aria-label="다음 달">
          __BTN_NEXT____CHEV_R__
        </button>
      </div>
    </div>

    <div class="panel" id="panel">
__PANELS__
    </div>
  </section>

  <p class="sr-only" id="liveMonth" role="status" aria-live="polite"></p>

  <section class="outro">
    <div class="outro-inner">
      <div>
        <h2>__OUTRO_H__</h2>
        <p>__OUTRO_P__</p>
      </div>
      <div class="outro-act">
        <button class="btn btn-gold" type="button" id="exportMemo">__BTN_MD__</button>
        <button class="btn btn-line" type="button" id="exportJson">__BTN_JSON__</button>
        <button class="btn btn-line" type="button" id="importJson">__BTN_IMPORT__</button>
        <input type="file" id="importFile" accept="application/json,.json" hidden>
        <a class="btn btn-line" href="index.html">__BTN_BACK__</a>
        <p class="io-status" id="ioStatus" role="status" aria-live="polite"></p>
      </div>
    </div>
  </section>
</main>

<nav class="months" id="months" aria-label="월 선택">
  <div class="months-inner">
__MBTNS__
  </div>
</nav>

<footer class="foot">
  <div class="foot-inner">
    <div class="foot-brand">
      <span class="brand-mark" aria-hidden="true">송</span>
      <div><b>__FOOT_NAME__</b><p>__FOOT_ROLE__</p></div>
    </div>
    <div class="foot-links">
      <a href="index.html">__NAV1__</a>
      <a href="https://github.com/changgi" target="_blank" rel="noopener">GitHub</a>
      <a href="mailto:warpies@gmail.com">warpies@gmail.com</a>
      <a href="public-ax.html">공공AX UC137</a>
    </div>
    <div class="foot-source">
      <b>__FOOT_SRC__</b>
      <span>__FOOT_SRC1__</span>
      <span>__FOOT_SRC2__</span>
    </div>
    <p class="foot-legal">__FOOT_LEGAL__</p>
  </div>
</footer>

<script src="assets/retro.js" defer></script>
</body>
</html>
"""


def main():
    tickets = "\n".join(ticket(m) for m in MONTHS)
    panels = "\n".join(panel(m) for m in MONTHS)
    mbtns = "\n".join(
        f'        <a class="mbtn" href="#m{n:02d}" data-month="{n}" aria-label="{n}월 회고로 이동">{n:02d}</a>'
        for n in range(1, 13))

    rep = {
        "__SKIP__": bare("본문으로 바로 가기", "Skip to content"),
        "__BRAND__": bare("2026 회고", "2026 Retro"),
        "__NAV1__": bare("포트폴리오", "Portfolio"),
        "__H1__": bare("2026, 열두 장의 티켓.", "2026, twelve tickets."),
        "__LEAD__": bare(
            "홀로그램 티켓을 아래로 당겨 찢으면 다음 달이 열립니다. 기록이 있는 달은 채웠고, 확인되지 않는 달은 "
            "비워 두었습니다. 열두 장을 다 찢으면 이 해의 회고가 남습니다.",
            "Drag a holographic ticket down and tear it, and the next month opens. Months with a record are "
            "filled in; months I cannot verify are left empty. Tear all twelve and the year's retrospective "
            "remains."),
        "__F_MONTHS__": bare("개월", "months"),
        "__F_COMMITS__": bare("공개 커밋", "public commits"),
        "__F_LIVE__": bare("라이브 작품", "live works"),
        "__F_BOOKS__": bare("권 · 5종", "books · 5 titles"),
        "__TICKETS__": tickets,
        "__PANELS__": panels,
        "__CHEV_L__": CHEV_L,
        "__CHEV_R__": CHEV_R,
        "__BTN_PREV__": bare("이전", "Prev"),
        "__BTN_NEXT__": bare("다음", "Next"),
        "__HINT__": bare("끌어서 찢기 · ← →", "Drag to tear · ← →"),
        "__OUTRO_H__": bare("열두 장을 다 찢었습니다.", "All twelve tickets are torn."),
        "__OUTRO_P__": bare(
            "이 롤은 매달 두 칸을 남겨 둡니다 — 가장 기억에 남는 장면, 그리고 다음 달로 이어갈 것. 쓴 회고는 이 "
            "브라우저에만 저장됩니다. .md 한 장으로 내려받거나, .json 백업으로 다른 기기에서 그대로 이어 쓸 수 "
            "있습니다.",
            "This roll keeps two blanks for every month — the scene you remember, and what carries into the next. "
            "What you write is kept in this browser only. Download it as a single .md, or carry it to another "
            "device as a .json backup and keep writing there."),
        "__BTN_MD__": bare("회고 내보내기 (.md)", "Export (.md)"),
        "__BTN_JSON__": bare("백업 (.json)", "Backup (.json)"),
        "__BTN_IMPORT__": bare("불러오기 (.json)", "Restore (.json)"),
        "__BTN_BACK__": bare("포트폴리오로", "To the portfolio"),
        "__MBTNS__": mbtns,
        "__FOOT_NAME__": bare("송창기", "Song Chang-gi"),
        "__FOOT_ROLE__": bare("국가기록원 기록관리교육센터 · 인공지능 담당",
                              "National Archives of Korea, Records Education Center · AI"),
        "__FOOT_SRC__": bare("출처", "Sources"),
        "__FOOT_SRC1__": bare(
            "각 저장소의 커밋 기록과 생성일, changgi-portfolio 실측 수치(UI Craft v1.2.1 strict), "
            "제7회 서울기록페어 공개 안내.",
            "Commit histories and creation dates of each repository, figures measured on changgi-portfolio "
            "(UI Craft v1.2.1 strict), and the public notice for the 7th Seoul Records Fair."),
        "__FOOT_SRC2__": bare(
            "사진은 2026.12.04–12.06에 촬영한 실제 화면입니다.",
            "Photographs are real screens captured 4–6 December 2026."),
        "__FOOT_LEGAL__": "© 2026 " + bare(
            "송창기 · 이 페이지는 2026-12-07에 만들어졌습니다. 기록이 없는 달은 비워 두었습니다.",
            "Song Chang-gi · This page was built on 7 December 2026. Months without a record are left empty."),
    }
    page = HEAD
    for k, v in rep.items():
        page = page.replace(k, v)
    OUT.write_text(page, encoding="utf-8")
    print(f"wrote {OUT} ({len(page)} chars)")


if __name__ == "__main__":
    main()
