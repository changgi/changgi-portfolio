#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""공공AX UC137 현장 배포용 A4 1쪽 핸드아웃 — KO/EN PDF 빌더 (2026-12-07).

이 파일 하나가 국문판·영문판의 내용과 조판의 원본입니다.
  python3 -m pip install segno playwright && python3 -m playwright install chromium
  python3 assets/docs/build-handout.py

- 인쇄용 CSS(@page A4, 여백 11/12mm)로 HTML을 만들고 Chromium이 PDF로 뽑습니다(벡터).
- QR은 segno(순수 파이썬)로 페이지 안에 SVG로 심습니다 — 외부 요청 0.
- 결과: assets/docs/public-ax-handout-20261218.pdf(국문) · -en.pdf(영문). 각 A4 1쪽.
- 내용을 고치면 COPY 사전을 고치고 다시 돌린 뒤, pymupdf로 쪽 수가 1인지 확인하세요.
- 리눅스에서 chromium이 libnspr4를 못 찾으면 LD_LIBRARY_PATH에 번들 라이브러리를 지정합니다.
"""
import io
import pathlib

import segno

ROOT = pathlib.Path(__file__).resolve().parent / "src"
REPO = pathlib.Path(__file__).resolve().parents[2]  # changgi-portfolio 루트
OUT = REPO / "assets" / "docs"

URL_HUB = "https://changgi.archives.ai.kr/public-ax.html"
URL_STUDIO = "https://archive-tools-web.archives.ai.kr/presentation/studio.html?tour=1"
URL_CH = "https://korea-archive-mcp.vercel.app/channels"
URL_BM = "https://archive-bm-tools-web.archives.ai.kr/promo/#demo"


def qr_svg(data: str) -> str:
    q = segno.make(data, error="m")
    buf = io.BytesIO()
    q.save(buf, kind="svg", scale=1, border=2, dark="#111", light="#fff",
           xmldecl=False, svgns=True, svgclass=None, lineclass=None, omitsize=True)
    return buf.getvalue().decode("utf-8")


CSS = """
@page { size: A4 portrait; margin: 10mm 11mm 8mm 11mm; }
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{
  font-family:"Noto Sans KR","Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;
  font-size:8.6pt;line-height:1.44;color:#191510;letter-spacing:-.012em;word-break:keep-all;
  -webkit-print-color-adjust:exact;print-color-adjust:exact;background:#fff;
}
a{color:inherit;text-decoration:none}
.mono{font-family:"Noto Sans Mono CJK KR",ui-monospace,Menlo,Consolas,monospace;letter-spacing:0}

/* ── 머리 ───────────────────────────────── */
.head{display:flex;align-items:center;gap:4mm;padding-bottom:2.8mm;border-bottom:1.8pt solid #7d5a20}
.mark{width:12mm;height:12mm;border:1pt solid #7d5a20;display:flex;align-items:center;justify-content:center;
  font-family:"Noto Serif KR","Noto Serif CJK KR",serif;font-size:15pt;color:#7d5a20;flex:0 0 auto}
.who b{font-family:"Noto Serif KR","Noto Serif CJK KR",serif;font-size:12.6pt;letter-spacing:-.02em}
.who span{display:block;font-size:8pt;color:#5d5546;margin-top:.4mm}
.event{text-align:right;margin-left:auto}
.event .uc{font-size:7.2pt;letter-spacing:.18em;color:#7d5a20;font-weight:700;margin:0}
.event .date{font-family:"Noto Serif KR","Noto Serif CJK KR",serif;font-size:11.4pt;margin:.6mm 0 0}
.event .place{font-size:7.4pt;color:#5d5546;margin:.3mm 0 0}

/* ── 제목 ───────────────────────────────── */
.kick{font-size:7.4pt;letter-spacing:.15em;color:#7d5a20;font-weight:700;margin:3.4mm 0 0}
h1{font-family:"Noto Serif KR","Noto Serif CJK KR",serif;font-size:16.2pt;line-height:1.24;
   margin:1.8mm 0 1.4mm;letter-spacing:-.035em;font-weight:700}
h1 .thin{font-weight:400;color:#3f362b}
.sub{font-size:9.6pt;color:#2c261e;margin:0 0 1.4mm}
.lead{margin:0;font-size:8.4pt;color:#3a3228;line-height:1.42}
.lead b{color:#191510}

/* ── 섹션 ───────────────────────────────── */
h2{font-family:"Noto Serif KR","Noto Serif CJK KR",serif;font-size:10.2pt;margin:2.6mm 0 1.2mm;
   padding-bottom:1mm;border-bottom:.7pt solid #c9a05a;display:flex;align-items:baseline;gap:2mm;font-weight:700}
h2 i{font-style:normal;font-size:7.6pt;letter-spacing:.06em;color:#7d5a20}
h2 em{font-style:normal;font-family:"Noto Sans KR",sans-serif;font-size:7.6pt;font-weight:400;color:#5d5546;margin-left:auto}

table{width:100%;border-collapse:collapse;margin:0 0 1.2mm}
th,td{border:.5pt solid #b8ab97;padding:.95mm 1.3mm;vertical-align:top;text-align:left;font-size:7.4pt;line-height:1.36}
thead th{background:#f0e9dc;font-weight:700;font-size:7.6pt;color:#3a3228}
td.k{font-weight:700;white-space:nowrap}
td .n{font-family:"Noto Serif KR","Noto Serif CJK KR",serif;font-size:10.2pt;font-weight:700;color:#7d5a20}
.note{font-size:7.2pt;color:#5d5546;line-height:1.42;margin:0 0 .6mm}

/* 원칙 4 */
.rules{display:grid;grid-template-columns:1fr 1fr;gap:1.4mm 3.6mm;margin:0 0 1.4mm}
.rule{display:flex;gap:1.8mm}
.rule b{font-family:"Noto Serif KR","Noto Serif CJK KR",serif;color:#7d5a20;font-size:8.4pt;flex:0 0 auto}
.rule p{margin:0;font-size:7.5pt;line-height:1.4}
.rule p i{font-style:normal;font-weight:700}
.live{margin:.8mm 0 0;padding:1.5mm 2mm;background:#f7f2e7;border-left:1.8pt solid #c9a05a;font-size:7.5pt;line-height:1.42}

/* QR */
.qrrow{display:grid;grid-template-columns:repeat(4,1fr);gap:2.4mm;margin:1mm 0 0}
.qr{text-align:center;border:.5pt solid #d6cab6;padding:1.5mm 1.2mm 1.4mm}
.qr svg{display:block;width:17.2mm;height:17.2mm;margin:0 auto .9mm}
.qr b{display:block;font-size:8pt;font-family:"Noto Serif KR","Noto Serif CJK KR",serif}
.qr span{display:block;font-size:6.8pt;color:#5d5546;line-height:1.32;margin-top:.4mm;word-break:keep-all}

.endpoints{display:grid;grid-template-columns:repeat(3,1fr);gap:2.4mm;margin:1.6mm 0 0;font-size:6.9pt}
.endpoints div{border-top:.5pt solid #d6cab6;padding-top:1mm}
.endpoints b{display:block;font-size:7pt;color:#7d5a20;margin-bottom:.2mm}
.endpoints code{font-size:6.5pt;word-break:break-all}

/* 숫자 띠 */
.nums{display:grid;grid-template-columns:repeat(4,1fr);margin:1.6mm 0 0;border-top:.7pt solid #c9a05a;border-bottom:.7pt solid #c9a05a}
.nums div{padding:1.4mm 2mm 1.6mm;border-right:.4pt solid #d6cab6}
.nums div:last-child{border-right:0}
.nums b{display:block;font-family:"Noto Serif KR","Noto Serif CJK KR",serif;font-size:13.4pt;line-height:1;color:#7d5a20}
.nums b small{font-size:8pt;font-weight:400}
.nums span{display:block;font-size:6.9pt;color:#3a3228;margin-top:.9mm;line-height:1.3}
.nums em{display:block;font-style:normal;font-size:6.3pt;color:#5d5546;margin-top:.3mm;line-height:1.28}

.foot{margin-top:1.0mm;padding-top:1.0mm;border-top:.6pt solid #b8ab97;display:flex;gap:4mm;
  font-size:6.7pt;color:#5d5546;line-height:1.42}
.foot .r{margin-left:auto;text-align:right;white-space:nowrap}
.lang-en .qr svg{width:17.2mm;height:17.2mm}
.lang-en .live{padding:.8mm 1.8mm;font-size:7.2pt}
.lang-en table th,.lang-en table td{line-height:1.28;padding:.75mm 1.2mm}
"""

COPY = dict(
    ko=dict(
        who="국가기록원 기록관리교육센터 · 공업연구사",
        date="UC137 · 12.18 금", place="13:00–18:00 · 스페이스쉐어 서울역3센터",
        kick="경험 나눔 #t/56 · 고민 상담 #t/58 — 각 30분",
        h1a="고문서부터 기록물관리기준표까지", h1b="공무원이 만든 기록관리 MCP 3종 실전 운영기",
        sub="그리고 이어지는 고민 상담 — 저작권 · 정확성 · 망분리",
        lead="기획서가 아니라 <b>오늘 접속되는 주소</b>로 말합니다. 세 서버 모두 공개 원격 MCP이고 쓰기·삭제 도구는 0개입니다. 옛 문서 726건, 8개국 43개 채널, 법정 보존기간 10,084건이 지금 이 주소에서 응답합니다.",
        s1="세 서버 한눈에", s1m="#t/56 · 경험 나눔 30분",
        th=["서버", "도구", "규모 · 검증", "접속 (클라이언트 POST)"],
        rows=[
            ["archive-tools", "13", "고문서 200편 · 문서 726건 · 소장처 131곳 · 판독 한자 44,093자 · 인용 763곳<br>라이브 39/39 · 골든 20/20 · 엣지 84/84 · Python↔JS 불일치 0", "archive-tools.archives.ai.kr/api/mcp"],
            ["korea-archive-mcp", "20", "8개국 43채널 (국내 20 · 국외 21 · 자체 2) · 프롬프트 6 · 리소스 2<br>랜딩·콘솔·안내·i18n 정합(CI 재발 검사) · 골든 181케이스 오류 0", "korea.archives.ai.kr/api/mcp"],
            ["archive-bm-tools", "12", "법정 보존기간 10,084건 · 28법령 · 위임 11,805행 · 연혁 216행<br>시험 183/183 · 정적 136/136 · 라이브 22/22 · 데이터 지문 health 고정", "archive-bm-tools-mcp.vercel.app/api/mcp"],
        ],
        total="합계 <b>45개 도구</b>. archive-bm-tools의 12번째가 다건 일괄 판정 <b>bm_batch_judge</b>(50건 0.30초)이고, 데이터 지문(SHA-256)은 health 응답에 고정돼 있습니다.",
        s2="지켜 온 네 가지", s2m="같은 원칙 위의 세 서버",
        rules=[
            ("01", "원문은 고치지 않는다", "훼손된 □를 한 글자도 덮지 않고, 추정은 별도 가설 층에 후보·신뢰도·근거로 둡니다."),
            ("02", "모르면 모른다고 답한다", "후보가 없는 383자리에 이유 6종을 붙여 공개합니다. 억지 추측은 0건입니다."),
            ("03", "읽기 전용으로 좁게 연다", "쓰기·삭제 도구 0개. 밖으로 나가면 안 되는 계산은 브라우저 안에서 끝냅니다."),
            ("04", "같은 질문에는 같은 답", "같은 질의 5회 39/39 바이트 일치, Python↔JS 808자리 불일치 0 — 감사할 수 있는 시스템."),
        ],
        live="<b>실전 운영</b> — 배포한 에이전트를 12-04~10에 <b>3,762회</b> 호출해 실패 0(성공률 100%). 12-05 Opus 5.5 470회가 EP.01–200 전 편에 3줄 해설 600줄 · 발문 400개 · 원문↔현대어 200쌍을 붙이고 270건을 교차검증했으며, 도슨트 987회 · 수업·소장처·어휘 797회 · 심사 전 509회(빈칸 659자리 · 대표 110편 · Q&amp;A 24장)를 더했습니다. 지원 크레딧은 1,200,000원 중 <b>779,585원</b> 집행 · <b>420,415원</b> 잔여(12-10 23:29 실측 · 1회 72원).",
        s3="저작권 · 정확성 · 망분리", s3m="#t/58 · 고민 상담 30분",
        s3h=["쟁점", "우리가 정한 것", "아직 정하지 못한 것"],
        s3rows=[
            ["저작권 · 공개 범위", "텍스트 CC BY 4.0 · 코드 MIT, 원문 인용 763곳 검증, 이미지 권리는 소장처(IIIF로 연결)", "AI 요약문이 2차적저작물인지 / 기관 협약을 어디까지 표준화할지"],
            ["정확성", "후보 373자리에 근거 9종·신뢰도, 383자리는 이유 6종 공개. 결재 문서에는 근거 조문을 함께 남김", "저신뢰 327자리의 우선순위 / AI 초안이 결재에 오를 최소 조건"],
            ["망분리", "브라우저 무전송 계산(0바이트 · 417/417), 0바이트 개인정보 마스킹과 3단계 재식별, MCP는 질의만 받음", "MCP 허용 범위 / 0바이트를 누가 검증하나 / 가명키 관리 주체"],
        ],
        cases="사례 넷 — kofiu-harness #masker (마스킹·재식별) · veil (공개 전 문서 가림·원본 무전송) · nara-ai-project #batch (다건 문서) · open-go-kr-archive #verdict (5단계 공개 판정)",
        s4="현장에서 바로", s4m="찍으면 열립니다",
        qr=[("발제 허브", "이 페이지 · 수치·토론 카드·메모"), ("고문서 1분 체험실", "문서 한 장 → 빈칸 추정 → A4 카드"),
            ("43채널 상태판", "8개국 43곳 실시간 상태"), ("기준표 1클릭 체험", "보존기간·폐기/이관 판정")],
        nums=[("45", "", "MCP 도구 합계", "3서버 · 전부 읽기 전용"),
              ("218", "점", "전시장 · 14조합 100.0 A+", "218/218 HTTP 200 · 실무 도구 167종"),
              ("10", "권", "저서 5종 한·영 · 862쪽", "압화 표본 장식 · epubcheck 0 · Kindle 2종 공개"),
              ("43", "채널", "8개국 연합검색", "국내 20 · 국외 21 · 자체 2")],
        f1="수치는 2026-12-04 ~ 12-10 각 저장소의 시험·실호출과 빌더 모니터링 실측으로 확인한 값입니다. 세션 시간·순서는 12.11(금) 편성 발표로 확정됩니다.",
        f2="문의 warpies@gmail.com · changgi.archives.ai.kr · 구조도 /architecture.html", f3="UC137 · 판 1.4 · 2026-12-11",
    ),
    en=dict(
        who="Song Chang-gi · Senior Researcher, National Archives of Korea",
        date="UC137 · 18 DEC FRI", place="13:00–18:00 · SpaceShare Seoul Station 3",
        kick="SHARING #t/56 · CLINIC #t/58 — THIRTY MINUTES EACH",
        h1a="From old documents to retention schedules", h1b="Three records MCPs built by a civil servant, running in production",
        sub="Followed by a clinic — copyright, accuracy, air gaps",
        lead="Not a proposal — <b>addresses you can open today</b>. All three are public remote MCP servers, read-only with zero write or delete tools: 726 old documents, 43 channels in eight countries, and 10,084 statutory retention periods.",
        s1="Three servers at a glance", s1m="#t/56 · sharing · 30 min",
        th=["Server", "Tools", "Scale · verification", "Endpoint (POST, for a client)"],
        rows=[
            ["archive-tools", "13", "200 volumes · 726 documents · 131 holdings · 44,093 characters<br>live 39/39 · golden 20/20 · edge 84/84", "archive-tools.archives.ai.kr/api/mcp"],
            ["korea-archive-mcp", "20", "43 channels · 8 countries (20 domestic, 21 overseas, 2 own)<br>landing, console, help and i18n reconciled · golden 181, zero errors", "korea.archives.ai.kr/api/mcp"],
            ["archive-bm-tools", "12", "10,084 retention periods · 28 statutes · 11,805 delegation rows<br>tests 183/183 · static 136/136 · live 22/22 · fingerprint in health", "archive-bm-tools-mcp.vercel.app/api/mcp"],
        ],
        total="<b>45 tools</b> in total. The twelfth on archive-bm-tools is the batch judge <b>bm_batch_judge</b> (50 rows in 0.30 s); its data fingerprint sits in the health response.",
        s2="Four rules kept", s2m="one foundation for three servers",
        rules=[
            ("01", "The source is never rewritten", "not one damaged □ is overwritten; inference sits in a separate layer with candidates, confidence and evidence."),
            ("02", "“I don’t know” is an answer", "the 383 slots with no candidate carry one of six published reasons. Forced guesses: zero."),
            ("03", "A narrow, read-only door", "no write or delete tools; work that must not leave the PC runs inside the browser."),
            ("04", "The same question, the same answer", "39/39 byte-identical over five calls; zero mismatch across 808 Python↔JS slots."),
        ],
        live="<b>In production</b> — <b>3,762</b> calls to the deployed agent, 4–10 Dec, zero failures (100%). The 470 Opus 5.5 calls of 5 Dec put 600 commentary lines, 400 prompts and 200 source-to-modern pairs on every volume EP.01–200 and cross-checked 270 documents; docent (987), class/holding/glossary (797), pre-review (509) and three rounds over the 191 damaged records (573) followed — 659 gaps, 110 volumes, 24 Q&amp;A cards. Support credit: <b>779,585 won</b> spent of <b>1,200,000</b>, <b>420,415 won</b> left (monitor, 10 Dec 23:29; 72 won per call).",
        s3="Copyright · accuracy · air gap", s3m="#t/58 · clinic · 30 min",
        s3h=["Issue", "What we settled", "What remains open"],
        s3rows=[
            ["Copyright & disclosure", "Text CC BY 4.0 · code MIT; 763 quotations checked; image rights stay with the holding institution (linked by IIIF)", "Whether an AI summary is a derivative work / how far to standardise institutional agreements"],
            ["Accuracy", "373 candidates with nine evidence types and confidence; 383 slots publish six reasons; the statute goes up with the approval", "Priority among 327 low-confidence slots / the minimum for an AI draft to enter an approval"],
            ["Air gap", "Browser-only computation (0 bytes · 417/417), zero-byte PII masking with three-step re-identification, MCP receives queries only", "MCP scope / who verifies the zero / who holds the pseudonym key"],
        ],
        cases="Four cases — kofiu-harness #masker (masking) · veil (redaction, original never sent) · nara-ai-project #batch (batch documents) · open-go-kr-archive #verdict (disclosure decision)",
        s4="From the room", s4m="one scan away",
        qr=[("Talk hub", "figures, debate cards, notes"), ("One-minute studio", "a document → gaps → A4 card"),
            ("43-channel board", "live status, eight countries"), ("Schedules demo", "retention, transfer, disposal")],
        nums=[("45", "", "MCP tools in total", "three servers · read-only"),
              ("218", "", "works · 14 combos at A+", "218/218 HTTP 200 · 167 practical tools"),
              ("10", "vols", "5 titles, KO+EN · 862 pp.", "pressed-leaf ornaments · epubcheck 0 · 2 on Kindle"),
              ("43", "", "channels, eight countries", "20 domestic · 21 overseas")],
        f1="Figures verified by each repository’s tests, live calls and the builder monitor, 4–10 December 2026. Session times and order are confirmed with the 11 December programme.",
        f2="warpies@gmail.com · changgi.archives.ai.kr · plates /architecture.html", f3="UC137 · sheet 1.4 · 11 Dec 2026",
    ),
)


def render(lang: str) -> str:
    t = COPY[lang]
    qrs = [qr_svg(u) for u in (URL_HUB, URL_STUDIO, URL_CH, URL_BM)]
    qr_html = "".join(
        f'<div class="qr">{s}<b>{i:02d} · {n}</b><span>{d}</span></div>'
        for i, (s, (n, d)) in enumerate(zip(qrs, t["qr"]), start=1)
    )
    rows_html = "".join(
        f'<tr><td class="k">{r[0]}</td><td><span class="n">{r[1]}</span></td><td>{r[2]}</td><td class="mono">{r[3]}</td></tr>'
        for r in t["rows"]
    )
    rules_html = "".join(f'<div class="rule"><b>{a}</b><p><i>{b}</i> — {c}</p></div>' for a, b, c in t["rules"])
    s3_html = "".join(f'<tr><td class="k">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>' for r in t["s3rows"])
    nums_html = "".join(
        f'<div><b>{a}<small>{u}</small></b><span>{b}</span><em>{c}</em></div>' for a, u, b, c in t["nums"]
    )
    endpoints = [
        ("archive-tools", "https://archive-tools.archives.ai.kr/api/mcp"),
        ("korea-archive-mcp", "https://korea.archives.ai.kr/api/mcp"),
        ("archive-bm-tools", "https://archive-bm-tools-mcp.vercel.app/api/mcp"),
    ]
    ep_html = "".join(f'<div><b>{n}</b><code>{u}</code></div>' for n, u in endpoints)
    th = "".join(f"<th>{c}</th>" for c in t["th"])
    s3h = "".join(f"<th>{c}</th>" for c in t["s3h"])

    return f"""<!DOCTYPE html><html lang="{lang}"><head><meta charset="utf-8">
<title>UC137 {'현장 배포용 A4 핸드아웃' if lang == 'ko' else 'A4 handout'} — 송창기 · 공공AX 2026</title>
<style>{CSS}</style></head>
<body class="lang-{lang}">
<div class="head">
  <div class="mark">송</div>
  <div class="who"><b>송창기</b><span>{t['who']}</span></div>
  <div class="event">
    <p class="uc">PUBLIC AX UNCONFERENCE 2026</p>
    <p class="date">{t['date']}</p>
    <p class="place">{t['place']}</p>
  </div>
</div>

<p class="kick">{t['kick']}</p>
<h1><span class="thin">{t['h1a']}</span><br>{t['h1b']}</h1>
<p class="sub">{t['sub']}</p>
<p class="lead">{t['lead']}</p>

<h2><i>①</i>{t['s1']}<em>{t['s1m']}</em></h2>
<table><colgroup><col style="width:17%"><col style="width:6%"><col style="width:50%"><col style="width:27%"></colgroup><thead><tr>{th}</tr></thead><tbody>{rows_html}</tbody></table>
<p class="note">{t['total']}</p>

<h2><i>②</i>{t['s2']}<em>{t['s2m']}</em></h2>
<div class="rules">{rules_html}</div>
<p class="live">{t['live']}</p>

<h2><i>③</i>{t['s3']}<em>{t['s3m']}</em></h2>
<table><thead><tr>{s3h}</tr></thead><tbody>{s3_html}</tbody></table>
<p class="note">{t['cases']}</p>

<h2><i>④</i>{t['s4']}<em>{t['s4m']}</em></h2>
<div class="qrrow">{qr_html}</div>
<div class="endpoints">{ep_html}</div>

<div class="nums">{nums_html}</div>

<div class="foot">
  <p style="margin:0;max-width:120mm">{t['f1']}</p>
  <p class="r" style="margin:0">{t['f2']}<br>{t['f3']}</p>
</div>
</body></html>"""


def main():
    from playwright.sync_api import sync_playwright

    OUT.mkdir(parents=True, exist_ok=True)
    ROOT.mkdir(parents=True, exist_ok=True)
    targets = []
    for lang, name in (("ko", "public-ax-handout-20261218.pdf"), ("en", "public-ax-handout-20261218-en.pdf")):
        html = render(lang)
        src = ROOT / f"handout-{lang}.html"
        src.write_text(html, encoding="utf-8")
        targets.append((lang, src, OUT / name))

    with sync_playwright() as p:
        b = p.chromium.launch()
        for lang, src, pdf in targets:
            page = b.new_page(viewport={"width": 794, "height": 1123})
            page.goto(src.as_uri())
            page.wait_for_timeout(500)
            # 인쇄 폭(704px ≈ 186mm)으로 다시 재서 한 장에 들어가는지 본다
            page.emulate_media(media="print")
            h = page.evaluate("document.body.getBoundingClientRect().height")
            page.pdf(path=str(pdf), prefer_css_page_size=True, print_background=True,
                     margin={"top": "0", "bottom": "0", "left": "0", "right": "0"})
            print(f"{lang}: print-height={h:.1f}px (A4 usable ≈ 1057px) → {pdf.name} {pdf.stat().st_size}B")
            page.emulate_media(media="screen")
        b.close()


if __name__ == "__main__":
    main()
