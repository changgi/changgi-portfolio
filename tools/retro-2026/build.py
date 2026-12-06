#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""retro-2026.html 생성기 — 2026 회고 티켓 롤.

데이터 원칙
  · 모든 문장은 확인 가능한 근거에서만 나온다.
    - `gh repo list changgi` 의 저장소 생성일, `gh search commits --author=changgi` 의 월별 커밋
    - changgi-portfolio 자체 자산(index.html·public-ax.html)의 실측 수치
    - 제7회 서울기록페어 공개 안내(서울기록원·한국기록전문가협회·펀서울)
  · 근거가 없는 달은 비워 둔다(1·5·6·10월의 커밋 0은 실제 값).

사용
  cd repos/changgi-portfolio && python3 tools/retro-2026/build.py
  → retro-2026.html 을 저장소 루트에 쓴다.
"""
from __future__ import annotations

import html
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]

IMG = "assets/img/"

# ── 월별 기록 ────────────────────────────────────────────────────────────────
# photos: (파일, 설명, width, height)
MONTHS = [
    {
        "no": 1,
        "tk_ev": "0 커밋",
        "en": "JANUARY",
        "ko": "1월",
        "theme": "공백",
        "line": "아직 아무것도 걸리지 않은 달.",
        "headline": "올해의 첫 커밋은 2월 23일이었다.",
        "lead": "1월에 공개 저장소에 남은 커밋은 0건입니다. 이 티켓 롤은 확인되지 않는 일을 채우지 않습니다. "
                "열두 장 가운데 첫 장은 비어 있는 채로 둡니다 — 기록이 없는 달도 기록이니까요.",
        "milestones": [],
        "empty_note": "이 달의 공개 기록은 없습니다. 저장소에 남은 것이 없으므로 채우지 않았습니다.",
        "near": [(2, "다음 기록 — 2월 23일, 첫 커밋")],
        "evidence": "공개 커밋 0 · 2026년 첫 공개 커밋은 02-23",
        "photos": [],
        "foil": ("0", "공개 커밋"),
    },
    {
        "no": 2,
        "tk_ev": "7 커밋",
        "en": "FEBRUARY",
        "ko": "2월",
        "theme": "작은 도구",
        "line": "100일을 세는 체크리스트.",
        "headline": "새해의 첫 커밋은 기도 체크리스트였다.",
        "lead": "아침·점심·저녁 7항목, 진행률과 100일 히트맵, 연속 일수. 2월 23일 시작한 작은 PWA는 "
                "6월 3일까지 100일을 셌습니다. 공개 저장소의 2026년은 그렇게 열렸습니다.",
        "milestones": [
            ("02.23", "prayer-checklist-app — 첫 커밋",
             "100일 기도 체크리스트. 하루 세 번 7항목, 진행률·100일 히트맵·연속 기록, PWA 설치. 02-23~06-03."),
            ("02.26", "archives-law-chatbot — 비공개 착수",
             "기록관리 법령을 묻는 챗봇. 공개하지 않은 저장소에서 시작해 12월까지 손을 댔습니다."),
            ("02.26", "pptxformoroco — 두 번째 도구",
             "PPTX를 다루는 작은 실험. 이 해의 발표 자료 자동화는 여기서 출발했습니다."),
        ],
        "evidence": "공개 커밋 7 · 첫 커밋 02-23",
        "photos": [],
        "foil": ("7", "2월 공개 커밋"),
    },
    {
        "no": 3,
        "tk_ev": "6,336만 건",
        "en": "MARCH",
        "ko": "3월",
        "theme": "해외 기록",
        "line": "유럽 47개국, 6,336만 건.",
        "headline": "3월, 유럽의 기록을 한 장에 펼쳤다.",
        "lead": "3월 4일 global-archive-research-monitor를 열었습니다. Europeana 6,336만 건을 키워드로 훑고 "
                "두 검색어를 나란히 비교합니다. 같은 달 차량 운행 일지를 만들고, 냉장고 재고 앱에는 사진에서 "
                "유통기한을 읽는 OCR을 붙였습니다 — 거창한 AI보다 매일 쓰는 쪽이었습니다.",
        "milestones": [
            ("03.04", "global-archive-research-monitor",
             "Europeana 6,336만 건 공개 메타데이터 — 실시간 키워드 검색·두 검색어 비교·국가/시대/유형 분포, "
             "CSV·BibTeX·RIS·A4 .doc 내보내기."),
            ("03.25", "차량 운행 일지 · 빌라 재고",
             "운행 일지와 재고 앱. 촬영→분석 흐름을 줄이고 유통기한 OCR 정확도를 두 단계로 올렸습니다."),
            ("03.30", "records-ai-workspace — 비공개 착수",
             "기록 AI 워크스페이스. 4월의 수집기와 11단계 파이프라인으로 이어지는 출발점입니다."),
        ],
        "evidence": "공개 커밋 45 · 3개 저장소 시작 (03-04·03-25·03-30)",
        "photos": [("shots/global-archive-research-monitor.webp",
                    "global-archive-research-monitor — 3월에 시작한 모니터. 화면은 12.06 촬영.", 960, 604)],
        "foil": ("45", "3월 공개 커밋"),
    },
    {
        "no": 4,
        "tk_ev": "112만 건",
        "en": "APRIL",
        "ko": "4월",
        "theme": "수집",
        "line": "112만 건의 공개 판정을 다시 계산하다.",
        "headline": "4월, 수집기 다섯 개를 한꺼번에 세웠다.",
        "lead": "4월 3일 open.go.kr 수집기, 이튿날 국가기록물 AI 11단계 파이프라인, 그다음 복원 아카이브와 "
                "은평 기관변천사. 한 달에 다섯 개 저장소를 열었고 공개 커밋은 100건을 넘었습니다"
                "(검색 상한 100건).",
        "milestones": [
            ("04.03", "open-go-kr-archive",
             "open.go.kr 원문정보 자동 수집 — SQLite 우선 수집기 · Next.js 대시보드 · MCP · Supabase · Vercel. "
             "112만 건 공개 판정을 다시 계산합니다."),
            ("04.04", "nara-ai-project",
             "판독에서 이관까지 11단계 — MCP 5서버 47도구 · BRM 17,634노드 · 라이브 데모."),
            ("04.07", "archives-restore-kr · project-eun",
             "복원 45사례 Before/After와 은평 20년 기관사 24연혁. 둘 다 Next.js 16 인터랙티브 웹입니다."),
        ],
        "evidence": "공개 커밋 100+ · 5개 저장소 시작 (04-03·04-04·04-07·04-09·04-16)",
        "photos": [
            ("shots/open-go-kr-archive.webp", "open-go-kr-archive — 4월에 시작. 화면은 12.06 촬영.", 960, 604),
            ("shots/nara-ai-project.webp", "nara-ai-project — 11단계 파이프라인. 화면은 12.06 촬영.", 960, 604),
            ("shots/project-eun.webp", "project-eun — 은평 기관변천사. 화면은 12.06 촬영.", 960, 604),
            ("shots/archives-restore-kr.webp", "archives-restore-kr — 복원 45사례. 화면은 12.06 촬영.", 960, 604),
        ],
        "foil": ("112만", "다시 계산한 판정"),
    },
    {
        "no": 5,
        "tk_ev": "0 커밋",
        "en": "MAY",
        "ko": "5월",
        "theme": "공백",
        "line": "커밋이 멈춘 스물세 달의 첫 달.",  # placeholder, replaced below
        "headline": "4월 25일 이후, 커밋이 멈췄다.",
        "lead": "5월의 공개 커밋은 0건입니다. 마지막 커밋은 4월 25일 반도체 대시보드였고, 다음 커밋은 7월 7일 "
                "마켓플레이스였습니다. 두 달 남짓 저장소 밖에서 일했습니다. 이 페이지는 그 공백도 지우지 않습니다.",
        "milestones": [],
        "empty_note": "이 달의 공개 기록은 없습니다. 마지막 커밋 04-25, 다음 커밋 07-07.",
        "near": [(4, "앞의 기록 — 4월 25일, 마지막 커밋"), (7, "다음 기록 — 7월 7일, 첫 커밋")],
        "evidence": "공개 커밋 0 · 마지막 커밋 04-25, 다음 커밋 07-07",
        "photos": [],
        "foil": ("0", "공개 커밋"),
    },
    {
        "no": 6,
        "tk_ev": "100일",
        "en": "JUNE",
        "ko": "6월",
        "theme": "100일의 끝",
        "line": "기도 체크리스트의 마지막 날.",
        "headline": "100일을 세던 앱이 6월 3일에 멈췄다.",
        "lead": "2월 23일 시작한 100일 체크리스트가 6월 3일에 끝났습니다. 100일을 채운 앱은 스스로 조용해졌고, "
                "6월의 공개 기록은 그 기간 표기와 비공개 실험 몇 줄이 전부입니다.",
        "milestones": [
            ("06.03", "prayer-checklist-app — 100일 완주",
             "02-23에 시작해 06-03에 마지막 날. 아침·점심·저녁 7항목, 100일 히트맵, 연속 일수 기록."),
        ],
        "evidence": "공개 커밋 0 · 체크리스트 100일 02-23~06-03",
        "photos": [],
        "foil": ("100", "일의 체크리스트"),
    },
    {
        "no": 7,
        "tk_ev": "43채널",
        "en": "JULY",
        "ko": "7월",
        "theme": "43개 문서고",
        "line": "한 문장으로 43개 채널.",
        "headline": "7월, 43개 문서고를 한 문장으로 열었다.",
        "lead": "7월 7일 마켓플레이스, 이틀 뒤 원격 MCP. 8개국 43채널(국내 20·국외 21·자체 2)을 한국어 "
                "한 문장으로 동시에 검색하는 서버가 이때 태어났습니다. 한 달에 43커밋, 그 대부분이 이 두 "
                "저장소였습니다.",
        "milestones": [
            ("07.07", "korea-archive-marketplace",
             "Claude 플러그인 — 검색 도구 20종 + 스킬 11종(MIT). v1.0에서 v1.10까지 한 달에 열 번 넘게 올라갔습니다."),
            ("07.09", "korea-archive-mcp",
             "공개 원격 MCP — 8개국 43채널, 원문·이용 권리·3종 인용(KCI·BibTeX·RIS)까지 한 번에 정리합니다."),
            ("07.27", "champion_green",
             "행정안전부 대변인실 정책 브리핑을 빠르게 찾는 단일 HTML 도구."),
        ],
        "evidence": "공개 커밋 43 · 3개 저장소 시작 (07-07·07-09·07-27)",
        "photos": [
            ("shots/korea-archive-marketplace.webp", "korea-archive-marketplace — 7월에 시작. 화면은 12.06 촬영.", 960, 604),
            ("shots/korea-archive-mcp.webp", "korea-archive-mcp — 43채널 원격 MCP. 화면은 12.06 촬영.", 960, 604),
        ],
        "foil": ("43", "연결한 채널"),
    },
    {
        "no": 8,
        "tk_ev": "1080px",
        "en": "AUGUST",
        "ko": "8월",
        "theme": "카드뉴스",
        "line": "찾은 기록을 카드뉴스로.",
        "headline": "8월, 발굴이 카드뉴스가 되었다.",
        "lead": "8월 11일 insta-carousel-skill v1.0. 발굴조사에서 라이선스 확인, 디자인 시스템, 헤드리스 "
                "Chrome PNG 렌더, 캡션까지 — 1080×1080 카드뉴스를 만드는 에이전트 스킬입니다. 같은 달 "
                "마켓플레이스는 v1.13~v1.14로 올라갔습니다.",
        "milestones": [
            ("08.11", "insta-carousel-skill v1.0",
             "발굴조사→인스타 카드뉴스. 라이선스 이미지 수집 · 디자인 시스템 · headless-Chrome PNG · 캡션."),
            ("08", "korea-archive-marketplace v1.13",
             "carousel 스킬 쇼케이스 — 실전 캐러셀 6장. 이어 v1.14에서 발굴 후속 영상·이미지 분석 파이프라인."),
            ("08", "그로스터 연대 캐러셀 8장",
             "카드뉴스 8장과 PDF 합본, Canva 편집본 소스까지 공개했습니다."),
        ],
        "evidence": "공개 커밋 100+ · 마켓플레이스 v1.13–v1.14 · insta-carousel-skill 08-11",
        "photos": [
            ("shots/insta-carousel-skill.webp", "insta-carousel-skill — 8월에 시작. 화면은 12.06 촬영.", 960, 604),
        ],
        "foil": ("1080", "카드뉴스 한 장"),
    },
    {
        "no": 9,
        "tk_ev": "4 커밋",
        "en": "SEPTEMBER",
        "ko": "9월",
        "theme": "업무 영어",
        "line": "단어장에 목소리를 붙이다.",
        "headline": "9월, 단어장이 소리로 말했다.",
        "lead": "9월 16일 powerlingo. 업무 영어 표현 단어장에 Supabase로 단어를 두고, ElevenLabs TTS로 "
                "소리를 입히고, AI가 예문을 만들어 줍니다. 9월 공개 커밋은 4건 — 한 달의 기록이 이 몇 줄에 "
                "다 들어 있습니다.",
        "milestones": [
            ("09.16", "powerlingo — 마이링고",
             "업무 영어 표현 단어장. Supabase + ElevenLabs TTS + AI 문장 생성, Vercel 서버리스."),
            ("09.25", "kyle-song — 비공개",
             "공개하지 않은 실험 저장소. 기록에는 이름만 남깁니다."),
        ],
        "evidence": "공개 커밋 4 · powerlingo 09-16 · kyle-song 09-25",
        "photos": [],
        "foil": ("4", "9월 공개 커밋"),
    },
    {
        "no": 10,
        "tk_ev": "10.23",
        "en": "OCTOBER",
        "ko": "10월",
        "theme": "서울기록페어",
        "line": "도시를 기록하는 AI.",
        "headline": "10월 23일, 서울기록원 무대에 섰다.",
        "lead": "제7회 서울기록페어(10.23–24, 서울기록원) 강연자로 이름을 올렸습니다 — 「도시 서울을 기록하다: "
                "AI와 아카이브로 추적하는 과거와 현재」. 공개 저장소에는 이 달 커밋이 없습니다. 무대는 "
                "저장소 밖에 있었습니다.",
        "milestones": [
            ("10.23", "제7회 서울기록페어 — 강연",
             "서울기록원(은평) · 주제 「우리가 기록하는 도시」 · 17개 기록 팀과 부스·강연·영화 상영. "
             "발표자 명단에 송창기(국가기록원)로 올랐습니다."),
            ("10.23", "「도시 서울을 기록하다」",
             "AI와 아카이브로 도시의 과거와 현재를 추적하는 강연. 발표 자료는 12월 6일 488장 덱으로 공개했습니다."),
        ],
        "evidence": "공개 커밋 0 · 서울기록페어 2026.10.23–24 (서울기록원 공개 안내)",
        "photos": [
            ("shots/chosen-joseon-lecture.webp",
             "그 발표 자료 — 12.06에 488장 덱으로 공개. 화면은 12.06 촬영.", 960, 604),
        ],
        "foil": ("17", "기록 팀과 한 무대"),
    },
    {
        "no": 11,
        "tk_ev": "200편",
        "en": "NOVEMBER",
        "ko": "11월",
        "theme": "다시 쓰기",
        "line": "200편을 다시 쓰고, 공모전에 섰다.",
        "headline": "11월, 기록이 다시 쓰이기 시작했다.",
        "lead": "11월 4일 개인 AI 비서와의 첫 대화로 이 달이 열렸습니다. 11월 14일 고문서 MCP, 11월 18일 "
                "《그 빛나는 기록》 200부작 공식 리부트(27세×20세·7개년·3트랙), 11월 19일 보존기간 "
                "10,084행, 11월 26일 실사 100부작 완주. 11월 28일 「비 마이 에이전트」 출품을 선언했습니다.",
        "milestones": [
            ("11.14", "archive-tools — 고문서 한 장",
             "13개 MCP 도구 · 옛 문서 726건 · 빈칸(□) 추정 엔진. 12월 공모전 출품작이 됩니다."),
            ("11.18", "《그 빛나는 기록》 200부작 리부트",
             "27세 남주 × 20세 여주, 7개년, 고린도전서 13장. 3트랙(11컷·33컷·66컷) 규격으로 전편을 다시 씁니다."),
            ("11.26", "실사 100부작 완주",
             "4시즌 676컷. 같은 대본에서 웹툰·웹드라마·웹영화 각 100편과 웹뮤직비디오까지 파생했습니다."),
        ],
        "evidence": "공개 커밋 100+ · archive-tools 11-14 · archive-bm-tools 11-19",
        "photos": [
            ("shots/archive-tools.webp", "archive-tools — 11월에 시작한 고문서 MCP. 화면은 12.06 촬영.", 960, 604),
            ("shots/archive-bm-tools.webp", "archive-bm-tools — 보존기간 10,084행. 화면은 12.06 촬영.", 960, 604),
            ("gallery-mobile.webp", "203편 3D 전시관 — 모바일. 11.30 촬영.", 560, 1212),
        ],
        "foil": ("200", "다시 쓴 편"),
    },
    {
        "no": 12,
        "tk_ev": "0381",
        "en": "DECEMBER",
        "ko": "12월",
        "theme": "마감",
        "line": "접수번호 0381, 그리고 28개의 라이브.",
        "headline": "12월, 접수하고 출간하고 걸었다.",
        "lead": "12월 1일 「비 마이 에이전트」에 팀 창기창기로 archive-tools를 접수했습니다. 12월 4일 "
                "포트폴리오를 열고 바이브 코딩 페스타에 두 작품을 냈으며, 공공AX 언컨퍼런스 UC137 발제를 "
                "등록했습니다. 12월 5일 신간 두 권을 한·영으로 완고했고, 12월 6일 라이브 28점과 44초 "
                "소개 영상, 488장 강연 덱을 공개했습니다.",
        "milestones": [
            ("12.01", "「2026 비 마이 에이전트」 접수 — 0381",
             "팀 창기창기 · 출품작 archive-tools · 12-11 15:00 마감. ①기획서 ②시연 영상 ③운영 엔드포인트 ④증빙."),
            ("12.05", "신간 2종 완고 — 한·영 4종",
             "『고문서 한 장으로 읽는 조선의 일상』 65쪽 · 『공무원을 위한 망분리·0바이트 AI 업무 하네스』 47쪽. "
             "영문 84·54쪽까지 PDF·EPUB로 조판했습니다."),
            ("12.06", "라이브 28점 · 감사 100.0 A+",
             "28개 서비스 라이브 · 44초 소개 영상 · UI 감사 28쪽 100.0 A+ · 488장 강연 덱 · 103쪽 논문."),
        ],
        "evidence": "공개 커밋 100+ · 접수 0381(12-01) · 신간 2종 4권(12-05) · 라이브 28점(12-06)",
        "photos": [
            ("books/olddoc-cover.webp", "『고문서 한 장으로 읽는 조선의 일상』 표지 — 12.05 완고.", 760, 1216),
            ("books/harness-cover.webp", "『공무원을 위한 망분리·0바이트 AI 업무 하네스』 표지 — 12.05 완고.", 760, 1216),
            ("submissions/bma-01-proposal.webp", "비 마이 에이전트 ①기획서 — 12.04 제출본.", 1600, 781),
            ("submissions/publicax-uc137.webp", "공공AX UC137 발제 허브 — 12.04 실측.", 1600, 828),
        ],
        "foil": ("0381", "접수번호"),
    },
]

MONTHS[4]["line"] = "커밋이 멈춘 두 달."


def esc(s: str) -> str:
    return html.escape(s, quote=True)


def tickets() -> str:
    out = []
    for m in MONTHS:
        no = f'{m["no"]:02d}'
        out.append(f'''      <div class="ticket" data-state="idle" data-month="{m["no"]}" role="group"
           aria-roledescription="티켓" aria-label="{m["ko"]} 티켓 — 아래로 당겨 찢으면 다음 달로 넘어갑니다">
        <div class="ticket-top" aria-hidden="true">
          <span class="tk-year">2026</span>
          <span class="tk-brand">RETRO TICKET</span>
          <span class="tk-no">{no}</span>
          <span class="tk-mo">{m["en"]}</span>
          <span class="tk-gloss"></span>
        </div>
        <div class="ticket-bot">
          <span class="tk-chip">{no} · {esc(m["theme"])}</span>
          <p class="tk-line">{esc(m["line"])}</p>
          <span class="tk-ev">{esc(m["tk_ev"])}</span>
        </div>
        <div class="ticket-grip" aria-hidden="true">
          <span class="grip-bar"><i></i></span>
          <span class="grip-text">아래로 당겨 찢기</span>
        </div>
      </div>''')
    return "\n".join(out)


def milestones(m) -> str:
    if not m["milestones"]:
        near = ""
        for target, label in m.get("near", []):
            near += (f'\n          <button type="button" class="near-link" data-month="{target}">'
                     f'{esc(label)}<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">'
                     '<path d="M5 12h13M12 5.5 18.5 12 12 18.5"/></svg></button>')
        return (f'        <p class="empty-note">{esc(m["empty_note"])}</p>\n'
                '        <div class="empty-rule" aria-hidden="true"></div>'
                f'{near}')
    rows = []
    for when, title, body in m["milestones"]:
        rows.append(f'''          <li class="ms">
            <span class="ms-when">{esc(when)}</span>
            <div class="ms-body">
              <h3>{esc(title)}</h3>
              <p>{esc(body)}</p>
            </div>
          </li>''')
    return '        <ol class="ms-list">\n' + "\n".join(rows) + "\n        </ol>"


def photos(m) -> str:
    if not m["photos"]:
        num, label = m["foil"]
        return f'''        <div class="strip strip-foil">
          <div class="foil-card">
            <span class="fc-num">{esc(num)}</span>
            <span class="fc-label">{esc(label)}</span>
            <span class="fc-note">이 달의 화면 기록은 남아 있지 않습니다.</span>
          </div>
        </div>'''
    cards = []
    for src, cap, w, h in m["photos"]:
        fit = ' data-fit="contain"' if h > w else ''
        cards.append(f'''          <figure class="shot">
            <img src="{IMG}{src}" alt="{esc(cap)}" width="{w}" height="{h}"{fit} loading="lazy" decoding="async">
            <figcaption>{esc(cap)}</figcaption>
          </figure>''')
    return '        <div class="strip">\n' + "\n".join(cards) + "\n        </div>"


def panels() -> str:
    out = []
    for m in MONTHS:
        out.append(f'''      <article class="month-panel" data-month="{m["no"]}" aria-labelledby="h{m["no"]:02d}">
        <header class="panel-head">
          <p class="panel-tag"><span class="tag-no">{m["no"]:02d}</span> / 12 · <span class="tag-theme">{esc(m["theme"])}</span></p>
          <h2 id="h{m["no"]:02d}">{esc(m["headline"])}</h2>
          <p class="lead">{esc(m["lead"])}</p>
        </header>

{milestones(m)}

{photos(m)}

        <div class="memo">
          <div class="field">
            <label for="a{m["no"]:02d}">이 달 가장 기억에 남는 장면은?</label>
            <textarea id="a{m["no"]:02d}" data-month="{m["no"]}" data-field="a" rows="3"
                      placeholder="한 줄이면 충분합니다."></textarea>
          </div>
          <div class="field">
            <label for="b{m["no"]:02d}">잘한 것 / 다음 달로 이어갈 것은?</label>
            <textarea id="b{m["no"]:02d}" data-month="{m["no"]}" data-field="b" rows="3"
                      placeholder="이어갈 것 하나, 접을 것 하나."></textarea>
          </div>
          <p class="memo-status" data-status="{m["no"]}" role="status" aria-live="polite"></p>
        </div>

        <p class="panel-evidence">{esc(m["evidence"])}</p>
      </article>''')
    return "\n\n".join(out)


def month_buttons() -> str:
    out = []
    for m in MONTHS:
        out.append(f'''        <a class="mbtn" href="#m{m["no"]:02d}" data-month="{m["no"]}" aria-label="{m["ko"]} 회고로 이동">{m["no"]:02d}</a>''')
    return "\n".join(out)


PAGE = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>2026, 열두 장의 티켓 — 송창기 회고</title>
<meta name="description" content="2026년 1월부터 12월까지, 확인되는 기록만 담은 회고 티켓 롤. 홀로그램 티켓을 아래로 당겨 찢으면 다음 달이 열립니다. 공개 커밋·저장소 생성일·공개 행사 안내로 확인한 사실만 적었습니다.">
<meta name="author" content="송창기">
<link rel="canonical" href="https://changgi.archives.ai.kr/retro-2026.html">
<meta name="theme-color" content="#0b0a09">
<meta property="og:type" content="website">
<meta property="og:title" content="2026, 열두 장의 티켓 — 송창기 회고">
<meta property="og:description" content="찢어서 넘기는 2026 회고. 기록이 있는 달은 채우고, 없는 달은 비워 두었습니다.">
<meta property="og:url" content="https://changgi.archives.ai.kr/retro-2026.html">
<meta property="og:image" content="https://changgi.archives.ai.kr/assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="ko_KR">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&family=Noto+Serif+KR:wght@400;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/retro.css">
<script>document.documentElement.className += ' js';</script>
<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "2026, 열두 장의 티켓 — 송창기 회고",
  "description": "2026년 12개월을 확인되는 기록만으로 정리한 회고 페이지.",
  "inLanguage": "ko",
  "author": {{"@type": "Person", "name": "송창기", "url": "https://changgi.archives.ai.kr/"}},
  "datePublished": "2026-12-07",
  "isPartOf": {{"@type": "WebSite", "name": "송창기 — 기록관리 × AI", "url": "https://changgi.archives.ai.kr/"}}
}}
</script>
</head>
<body>
<a class="skip" href="#main">본문으로 바로 가기</a>

<header class="bar">
  <div class="bar-inner">
    <a class="brand" href="index.html" aria-label="송창기 포트폴리오로">
      <span class="brand-mark" aria-hidden="true">송</span>
      <span class="brand-text"><b>2026 회고</b><em>RETRO TICKET ROLL</em></span>
    </a>
    <nav class="bar-links" aria-label="관련 링크">
      <a href="index.html">포트폴리오</a>
      <a href="public-ax.html">공공AX UC137</a>
      <a href="https://github.com/changgi" target="_blank" rel="noopener">GitHub</a>
    </nav>
  </div>
</header>

<main id="main">
  <section class="intro">
    <div class="intro-inner">
      <p class="kicker"><span class="dot" aria-hidden="true"></span>2026 · TWELVE TICKETS</p>
      <h1>2026, 열두 장의 티켓.</h1>
      <p class="intro-lead">홀로그램 티켓을 아래로 당겨 찢으면 다음 달이 열립니다. 기록이 있는 달은 채웠고,
        확인되지 않는 달은 비워 두었습니다. 열두 장을 다 찢으면 이 해의 회고가 남습니다.</p>
      <ul class="facts">
        <li><b>12</b><span>개월</span></li>
        <li><b>400+</b><span>공개 커밋</span></li>
        <li><b>28</b><span>라이브 작품</span></li>
        <li><b>10</b><span>권 · 5종</span></li>
        <li><b id="retroProgress">0 / 12</b><span>쓴 회고</span></li>
      </ul>
    </div>
  </section>

  <section class="stage" aria-label="월별 회고">
    <div class="roll-wrap">
      <div class="roll" id="roll" tabindex="0" aria-label="티켓 롤 — 좌우 화살표로 달을 바꿀 수 있습니다">
{tickets()}
      </div>
      <div class="roll-nav">
        <button class="rnav" type="button" id="prevMonth" aria-label="이전 달">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg>이전
        </button>
        <p class="roll-hint" aria-hidden="true">끌어서 찢기 · ← →</p>
        <button class="rnav" type="button" id="nextMonth" aria-label="다음 달">
          다음<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M10 6l6 6-6 6"/></svg>
        </button>
      </div>
    </div>

    <div class="panel" id="panel">
{panels()}
    </div>
  </section>

  <p class="sr-only" id="liveMonth" role="status" aria-live="polite"></p>

  <section class="outro">
    <div class="outro-inner">
      <div>
        <h2>열두 장을 다 찢었습니다.</h2>
        <p>이 롤은 매달 두 칸을 남겨 둡니다 — 가장 기억에 남는 장면, 그리고 다음 달로 이어갈 것.
          쓴 회고는 이 브라우저에만 저장되고, 필요하면 파일 하나로 내려받을 수 있습니다.</p>
      </div>
      <div class="outro-act">
        <button class="btn btn-gold" type="button" id="exportMemo">회고 내보내기 (.md)</button>
        <a class="btn btn-line" href="index.html">포트폴리오로</a>
      </div>
    </div>
  </section>
</main>

<nav class="months" id="months" aria-label="월 선택">
  <div class="months-inner">
{month_buttons()}
  </div>
</nav>

<footer class="foot">
  <div class="foot-inner">
    <div class="foot-brand">
      <span class="brand-mark" aria-hidden="true">송</span>
      <div><b>송창기</b><p>국가기록원 기록관리교육센터 · 인공지능 담당</p></div>
    </div>
    <div class="foot-links">
      <a href="index.html">포트폴리오</a>
      <a href="https://github.com/changgi" target="_blank" rel="noopener">GitHub</a>
      <a href="mailto:warpies@gmail.com">warpies@gmail.com</a>
      <a href="public-ax.html">공공AX UC137</a>
    </div>
    <div class="foot-source">
      <b>출처</b>
      <span>각 저장소의 커밋 기록과 생성일, changgi-portfolio 실측 수치, 제7회 서울기록페어 공개 안내.</span>
      <span>사진은 2026.12.04–12.06에 촬영한 실제 화면입니다.</span>
    </div>
    <p class="foot-legal">© 2026 송창기 · 이 페이지는 2026-12-07에 만들어졌습니다. 기록이 없는 달은 비워 두었습니다.</p>
  </div>
</footer>

<script src="assets/retro.js" defer></script>
</body>
</html>
'''

if __name__ == "__main__":
    out = ROOT / "retro-2026.html"
    out.write_text(PAGE, encoding="utf-8")
    print(f"wrote {out} ({len(PAGE):,} chars) · {len(MONTHS)} months")
