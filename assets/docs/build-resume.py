# -*- coding: utf-8 -*-
"""송창기 — 공식 이력서(A4 1쪽) · 경력기술서(A4 3쪽) PDF 빌더 (2026-12-10).

국가기록원 인사·성과 기록(직무경력·상훈·근무성적평가 2020–2025)과
2026-12-07 밤에 세운 저서 특별전(지금 15종 24권 2,446쪽)과 2026-12-16의 전시장 228점·AI 자격 3,584건·크롬 확장 2종 Chrome 웹 스토어 공개(Zero-Leak AI Guard v1.1.0·Korea Archive 43 v1.1.0)·NextSAST GitHub PR Guard v1.0.0 Edge 심사 제출·영상 공모전 4개 대회 6건 접수·NEXMUSE 2027 접수(NEX-2027-000264)·Dobogó 파운딩 디렉터 신청·경남관광·한국벤처투자·부산 AI 영상 출품, SIADAFF 출품권 결제, 아마존 KDP 영문 6종 판매(12.18 영문 신간 2종 포함)와 AI 캐럴 12곡을 반영한 판(2026-12-20).
2026-12-25 최신화 — 12.24~25의 쉽패스트 AI SaaS 스타터 P1~P6(공개 저장소 shipfast-ai·Vercel 라이브)·기록관리 MCP 3종 공식 MCP 레지스트리 게시·음저협 270곡 제출 키트·「전화 회화 코치」 미니앱 스토어 첫 게시·harness.archives.ai.kr·korea-archive-mcp #544/#554 종결을 반영.
2026-12-26 최신화 — 12.25~26의 타산지석 10대 에이전트 1~10호(10/10 라이브 · F1 0.980~0.981)·AiM MV 36~55호 20편(MV 55편)·AiM 스튜디오 532곡·Vol.04 100곡 완주·《ONE CREDIT》 최종 마스터·성탄 시리즈 EP16·「Kyle Morning」 위젯과 전시장 238점을 반영.
2026-12-29 최신화 — 12.28~29의 전시장 242점(4점 추가: archive-tools-stay3d 3D 360° 투어 · Firewall Map+ v5.0.0 · MusicFast · 「화면 밖」 EP01)·Blender 4.5.9 + skills/blender-3d-tour 하네스·NextSAST gitleaks 워크플로 50개 부착·대형 저장소 12곳 1,211→48건을 반영.
사이트의 흑백 프로필(assets/img/profile-bw.webp)을 두 문서 머리에 넣는다.
내부 공문서 번호·민원인 실명·시스템 접속정보는 넣지 않는다 — 기관·건수·기간·정량 지표만.

    python3 build-resume.py          # → repo/assets/*.pdf · assets/docs/*.pdf|doc

렌더링 뒤 각 페이지의 글자 상자를 재어 여백 밖·상자 겹침이 0인지 스스로 확인한다.
"""
import io
import pathlib

from PIL import Image as PILImage
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

HERE = pathlib.Path(__file__).resolve().parent


def _repo_root():
    """이 파일이 작업 폴더(../repo)에 있든 저장소 안(assets/docs)에 있든 저장소 뿌리를 찾는다."""
    for cand in (HERE / "repo", HERE, HERE.parents[1] if len(HERE.parents) > 1 else HERE):
        if (cand / "index.html").exists():
            return cand
    return HERE / "repo"


REPO = _repo_root()
OUT = REPO / "assets"
OUT_DOCS = OUT / "docs"
FD = pathlib.Path("/workspace/work/fonts")
PROFILE = OUT / "img" / "profile-bw.webp"      # 사이트 히어로의 흑백 프로필(1080×1350)

pdfmetrics.registerFont(TTFont("KR", FD / "NotoSansKR-400.ttf"))
pdfmetrics.registerFont(TTFont("KR-M", FD / "NotoSansKR-500.ttf"))
pdfmetrics.registerFont(TTFont("KR-B", FD / "NotoSansKR-700.ttf"))
pdfmetrics.registerFont(TTFont("SR", FD / "SerifKR-Semi.ttf"))
pdfmetrics.registerFont(TTFont("SR-B", FD / "SerifKR-Bold.ttf"))
pdfmetrics.registerFont(TTFont("SR-R", FD / "SerifKR-Reg.ttf"))
pdfmetrics.registerFont(TTFont("MONO", FD / "IBMPlexMono-Regular.ttf"))
pdfmetrics.registerFont(TTFont("MONO-M", FD / "IBMPlexMono-Medium.ttf")) if False else None

INK = HexColor("#16181B")
BODY = HexColor("#2E3338")
SOFT = HexColor("#4C535B")
MUTED = HexColor("#7A8088")
LINE = HexColor("#D3CCBF")
HAIR = HexColor("#E7E1D5")
ACC = HexColor("#8A5A2B")
BAND = HexColor("#F5F1E9")

W, H = A4
ML = MR = 40
CW = W - ML - MR
TOP = H - 36
BOTTOM = 30
DATE_DOT = "2026.12.29"
DATE_WORD = "2026-12-29"


def sw(t, f, s):
    return pdfmetrics.stringWidth(t, f, s)


def wrap(txt, font, size, width):
    lines, cur = [], ""
    for word in txt.split(" "):
        trial = word if not cur else cur + " " + word
        if sw(trial, font, size) <= width:
            cur = trial
            continue
        if cur:
            lines.append(cur)
            cur = ""
        buf = ""
        for ch in word:
            if sw(buf + ch, font, size) <= width:
                buf += ch
            else:
                lines.append(buf)
                buf = ch
        cur = buf
    if cur:
        lines.append(cur)
    return lines or [""]


class Doc:
    def __init__(self, path, title, subject, pages_label):
        self.c = canvas.Canvas(str(path), pagesize=A4)
        self.c.setTitle(title)
        self.c.setAuthor("송창기 (Song Chang-gi)")
        self.c.setSubject(subject)
        self.c.setCreator("songchanggi resume builder 2026-12-07")
        self.path = path
        self.y = TOP
        self.page = 1
        self.pages_label = pages_label
        self.used = []  # (page, x0, y0, x1, y1) — 겹침 검사용
        self.page_boxes = []

    # ── 기본 그리기 ────────────────────────────────────────────
    def text(self, s, x, y, font="KR", size=8, color=BODY, track=0):
        if not s:
            return
        if font.startswith("MONO") and any("\uac00" <= ch <= "\ud7a3" for ch in s):
            font = "KR"
        self.c.setFillColor(color)
        self.c.setFont(font, size)
        if track:
            cx = x
            for ch in s:
                self.c.drawString(cx, y, ch)
                cx += sw(ch, font, size) + track
        else:
            self.c.drawString(x, y, s)
        w = self.tw(s, font, size, track)
        self.used.append((self.page, x, y - size * 0.22, x + w, y + size * 0.82))

    @staticmethod
    def tw(s, font, size, track=0):
        return sw(s, font, size) + track * max(0, len(s) - 1)

    def rtext(self, s, xr, y, font="KR", size=8, color=BODY, track=0):
        self.text(s, xr - self.tw(s, font, size, track), y, font, size, color, track)

    def fit(self, s, x, y, width, font="KR-M", sizes=(8, 7.6, 7.2, 6.9, 6.6), color=INK):
        """폭에 맞는 가장 큰 크기로 한 줄에 그린다."""
        for size in sizes:
            if sw(s, font, size) <= width:
                self.text(s, x, y, font, size, color)
                return size
        self.text(s, x, y, font, sizes[-1], color)
        return sizes[-1]

    def photo(self, xr, ytop, w, h, frame=True):
        """흑백 프로필을 4:5 비율 그대로 놓는다(테두리는 헤어라인).

        PDF가 무거워지지 않도록 놓이는 크기의 4배(약 290dpi)로 줄여 JPEG로 넣는다.
        """
        im = PILImage.open(PROFILE).convert("RGB")
        target_w = max(160, int(w * 4))
        im = im.resize((target_w, int(target_w * h / w)), PILImage.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, format="JPEG", quality=88, optimize=True)
        buf.seek(0)
        self.c.drawImage(ImageReader(buf), xr - w, ytop - h, w, h, mask=None)
        if frame:
            self.c.setStrokeColor(LINE)
            self.c.setLineWidth(0.5)
            self.c.rect(xr - w, ytop - h, w, h, fill=0, stroke=1)
        self.used.append((self.page, xr - w, ytop - h, xr, ytop))

    def line(self, x1, y, x2, color=HAIR, lw=0.6):
        self.c.setStrokeColor(color)
        self.c.setLineWidth(lw)
        self.c.line(x1, y, x2, y)

    def rect(self, x, y, w, h, fill=None, stroke=None, lw=0.6):
        if fill is not None:
            self.c.setFillColor(fill)
        if stroke is not None:
            self.c.setStrokeColor(stroke)
            self.c.setLineWidth(lw)
        self.c.rect(x, y, w, h, fill=1 if fill is not None else 0,
                    stroke=1 if stroke is not None else 0)

    def break_page(self):
        self.page_boxes.append((self.page, min(self.y, BOTTOM)))
        self.c.showPage()
        self.page += 1
        self.y = TOP

    def ensure(self, h):
        if self.y - h < BOTTOM:
            self.break_page()
            return True
        return False

    def finish(self):
        self.page_boxes.append((self.page, self.y))
        self.c.showPage()
        self.c.save()


# ── 공통 내용 ──────────────────────────────────────────────────
TIMELINE = [
    ("2023.05.22 — now", "2023.05.22 — 현재", "2023.05.22 — now",
     "기록서비스부 기록관리교육센터", "Records Service Bureau · Records Management Education Center",
     "기록관리 전문교육 기획·운영 · 인공지능 담당", "Professional training design · AI"),
    ("2021.12.14 — 2023.05.21",) * 3 + (
     "기록관리부 특수기록과", "Records Management Bureau · Special Records Division",
     "해외기록 수집 · 특수유형 기록물 정리", "Overseas acquisition · special-format arrangement"),
    ("2020.08.05 — 2021.12.13",) * 3 + (
     "기록관리지원부 특수기록지원과", "Records Support Bureau · Special Records Support Division",
     "전자기록물 이관 · 폐쇄망 포렌식 기술지원", "Electronic records transfer · air-gapped forensics"),
    ("2019.01.01 — 2020.08.04",) * 3 + (
     "기록관리지원부 지원기준과", "Records Support Bureau · Standards Division",
     "기록관리 기준·지침", "Records management standards"),
    ("2018.10.25 — 2018.12.31",) * 3 + (
     "기록관리부 전자기록관리과", "Records Management Bureau · Electronic Records Division",
     "", ""),
    ("2018.09.17 — 2018.10.24",) * 3 + (
     "감사관실 조사담당관실", "Audit Office · Investigation Division", "", ""),
    ("2017.07.26 — 2018.09.16",) * 3 + (
     "기록관리부 전자기록관리과", "Records Management Bureau · Electronic Records Division", "", ""),
    ("2017.03.06 — 2017.07.25",) * 3 + (
     "행정자치부 국가기록원 기록관리부 전자기록관리과",
     "Ministry of Government Administration · Electronic Records Division",
     "공업연구사 임용", "Appointed senior researcher"),
]

AWARDS = [
    ("2022.12.30", "행정안전부 장관표창", "Minister's commendation, Ministry of the Interior and Safety",
     "혁신행정 유공 · 제 22-10648 호 · 국가기록원 기록관리부 특수기록과 재직 중",
     "Innovation in administration, No. 22-10648, while at the special records division"),
    ("2021.10.15", "한국지능정보사회진흥원(NIA) 우수상", "Excellence award, NIA",
     "2021년 공공 빅데이터 분석·시각화 교육과정 우수상",
     "2021 public big-data analysis and visualisation course"),
]

AWARDS_MORE = (
    "그 밖의 수상 — 2026.12.11 행정안전부 「2026년 말하는대로, 바이브 코딩 페스타」 예선 아차상(5~8위, 상품 10만 원 상당) · 2013.06.27 한국정보과학회 우수논문상(Xen 가상화 I/O 개선, 최대 40.45% 향상) · 2011.11.18 서울특별시장상 장려상 제1346호(제2회 서울시 공공앱 공모전, 작품 EcoSeed · 팀 6인) · 2009.01.29 군산대학교 교수·학습지원센터 튜터상 제8호(팀 Lusia)",
    "Also — runner-up, 5th to 8th, in MOIS “Vibe Coding Festa 2026” on 11 Dec 2026 · KIISE outstanding paper award, 27 Jun 2013 (Xen I/O work, up to 40.45% faster) · Seoul Mayor\'s encouragement prize No. 1346, 18 Nov 2011 (second Seoul public-app competition, entry EcoSeed, team of six) · Kunsan National University tutoring award No. 8, 29 Jan 2009 (team Lusia)",
)

AWARDS_MORE_SHORT = (
    "그 밖에 4건 — 2026 말하는대로 바이브 코딩 페스타 아차상(5~8위) · 2013 한국정보과학회 우수논문상 · 2011 서울특별시장상 장려상 · 2009 군산대 튜터상",
    "Four more — Vibe Coding Festa runner-up 2026 · KIISE paper award 2013 · Seoul Mayor's prize 2011 · Kunsan tutoring award 2009",
)

CAREER_ALL = [
    ("2017.03.06 — 현재",
     "국가기록원 · 공업연구사",
     "National Archives of Korea · Senior Researcher",
     "기록관리교육센터(2023.05~) · 특수기록과 · 특수기록지원과 · 지원기준과 · 전자기록관리과 · 감사관실 — 9년 9개월",
     "Records Management Education Center (from May 2023), special records, standards, electronic records, audit — 9 yrs 9 mo"),
    ("2014.08.04 — 2017.03.06",
     "한국저작권위원회 · 주임",
     "Korea Copyright Commission · Officer",
     "2년 7개월",
     "2 yrs 7 mo"),
    ("2013.07 — 2013.12",
     "코스콤(한국증권전산) · 교육생",
     "Koscom (Korea Securities Computing) · Trainee",
     "5개월",
     "5 months"),
    ("2012.03 — 2013.07",
     "고려대학교 국제어학원 · 조교",
     "Korea University Institute of International Language · Assistant",
     "1년 4개월",
     "1 yr 4 mo"),
    ("2012.07.01 — 2012.08.24",
     "AhnLab · R&D 인턴",
     "AhnLab · R&D Intern",
     "1개월",
     "1 month"),
    ("2010.08.27 — 2011.02.28",
     "링크제니시스 · 연구원",
     "Linkgenesis · Researcher",
     "6개월",
     "6 months"),
    ("2010.03.21 — 2010.08.26",
     "식품의약품안전처 · 행정인턴",
     "Ministry of Food and Drug Safety · Administrative Intern",
     "5개월",
     "5 months"),
    ("2007.09.01 — 2008.02.28",
     "국립군산대학교 · 학생 사이버홍보단원",
     "Kunsan National University · student cyber press corps",
     "5개월",
     "5 months"),
    ("2003.03.25 — 2005.04.10",
     "육군 3사단 백골부대 · 병장 만기전역",
     "ROK Army, 3rd Infantry Division · Sergeant, honourable discharge",
     "2년",
     "2 years"),
]

EDUCATION = [
    ("2013.08",
     "고려대학교 융합소프트웨어전문대학원 · 임베디드소프트웨어 석사",
     "Korea University, Graduate School of Convergence Software · M.S. Embedded Software",
     "학위논문 「Xen 가상화 환경에서의 I/O 전달 과정 개선을 통한 SSD 성능 향상」 — 지도 민성기 · 49p · 기존 기법 대비 최대 40.45% 향상",
     "Thesis: “Improving SSD performance by reworking I/O delivery under Xen virtualisation” — advised by Sung-Ki Min, 49 pp., up to 40.45% faster than prior methods",
     [("DBpia T13240386", "https://www.dbpia.co.kr/journal/detail?nodeId=T13240386"),  # nextsast:ignore ULTRA-PII-KR-002 — DBpia 논문 ID(T13240386) — 여권번호 아님
      ("dCollection 000000045586", "https://dcollection.korea.ac.kr/srch/srchDetail/000000045586")]),
    ("2012.06",
     "「모바일 응용 프로그램에서 XML 데이터를 JSON으로 변환 전송을 통한 성능 개선」 — 오진수 · 송창기",
     "“Performance improvement by converting XML to JSON for mobile applications” — Jin-Soo Oh, Chang-Gi Song",
     "한국정보과학회 2012 한국컴퓨터종합학술대회 논문집 제39권 제1호(D) pp.129–131",
     "KIISE 2012 Korea Computer Congress, Vol. 39 No. 1(D), pp. 129–131",
     [("DBpia NODE01907196", "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE01907196")]),
    ("—",
     "국립군산대학교 · 컴퓨터정보공학 · 영어영문학 학사",
     "Kunsan National University · B.S. Computer Information Engineering & English Language and Literature",
     "", "", []),
    ("2009.07 — 2009.08",
     "Tacoma Community College · 연수",
     "Tacoma Community College · study abroad",
     "", "", []),
]

PRESS_ALL = [
    ("2026.12.20",
     "제2회 대전국제AI영화제 — 《한 그릇 더 / ONE MORE BOWL》 AI Narrative Shorts 출품 · DIAIF2983",
     "2nd Daejeon International AI Film Festival — “One More Bowl”, AI Narrative Shorts, DIAIF2983",
     "FilmFreeway 대전국제AI영화제 · AI Narrative Shorts · 접수번호 DIAIF2983 · 주문 #31599818 · 3분 56초 · 1920×1080 · 영문 자막 · Higgsfield Muse Video 2.0 · 2026.12.20 22:33 KST 접수 · In Consideration(Undecided) · 선정 발표 2027.02.28 · 출품료 Gold Fee $15.00 + FilmFreeway Gold 월 $14.99 = $29.99",
     "FilmFreeway, Daejeon International AI Film Festival · AI Narrative Shorts · tracking number DIAIF2983 · order #31599818 · 3 min 56 s, 1920×1080, English subtitles · Higgsfield Muse Video 2.0 · filed 20 Dec 2026, 22:33 KST · In Consideration · notification 28 Feb 2027 · $29.99 in all",
     [("영화제 페이지", "https://filmfreeway.com/DaejeonAI")]),
    ("2026.12.20",
     "크롬 확장 2종 Chrome 웹 스토어 공개 · 영상 공모전 4개 대회 6건 접수 · KDP 영어판 2종 심사 제출",
     "Two Chrome extensions live on Chrome Web Store · six film entries at four festivals · two KDP editions in review",
     "Zero-Leak AI Guard v1.1.0 12.19·Korea Archive 43 v1.1.0 12.20 공개 · NextSAST GitHub PR Guard v1.0.0 Edge In review(Store ID 0RDCKDHZ4Q6C) · Flick 《첫눈의 온도》·《그 빛나는 기록》 EP02 · 제주 《할머니의 이름》(JEJU27-XRPZC)·《첫눈의 온도》(JEJU27-MG8PC) · Chicago 《빈칸》 · AARON 《첫눈의 온도》 · KDP MCP in the Real World·What the Season Left Behind In review",
     "Zero-Leak AI Guard v1.1.0 live 19 Dec · Korea Archive 43 v1.1.0 live 20 Dec · NextSAST GitHub PR Guard v1.0.0 in review on Edge (Store ID 0RDCKDHZ4Q6C) · Flick: The Temperature of First Snow, That Shining Record EP02 · Jeju: My Grandmother's Name, The Temperature of First Snow · Chicago: The Blank · AARON: The Temperature of First Snow · KDP MCP in the Real World and What the Season Left Behind in review",
     [("Zero-Leak AI Guard", "https://chromewebstore.google.com/detail/kiabeiceafhgbcpaaajammnglaedepfb")]),
    ("2026.12.14",
     "NEXMUSE 2027 글로벌 AI 뮤직비디오 콘테스트 — 《사라지지 않아 (STILL HERE)》 접수 완료",
     "NEXMUSE 2027 Global AI Music Video Contest — “Still Here” accepted",
     "접수번호 NEX-2027-000264 · 일반부문(개인) · 3분 02초 1920×1080 50컷 · 서식 1·2 PDF + 필수 동의 8/8 + AI 제작정보 고지 · 유튜브 공개 링크 등록 · 2026.12.14 접수",
     "Entry NEX-2027-000264 · general category (solo) · 3 min 02 s at 1920×1080, fifty shots · forms 1 and 2 as PDFs, eight consents and the AI production disclosure · public YouTube link filed · accepted 14 December 2026",
     [("영상", "https://youtu.be/ub0Sxlo-qsI")]),
    ("2026.12.14",
     "Dobogó AI Series Awards 2027 — 파운딩 디렉터 신청(활동명 창기 스튜디오)",
     "Dobogó AI Series Awards 2027 — founding-director application as Changgi Studio",
     "스튜디오명 「창기 스튜디오」 · 로맨스+드라마 · 현대 · 평균 5분 · 어워즈 참가 예 · 포트폴리오 링크는 《그 빛나는 기록》 파일럿 1화(유튜브 일부공개) · 2026.12.14 04:41 신청, 상태 검토 중(심사 3~5영업일) · 어워즈 접수 마감 12.30",
     "Studio name “Changgi Studio” · romance and drama, contemporary, five-minute episodes · awards entry: yes · the portfolio link is episode one of “That Shining Record” (unlisted on YouTube) · filed 14 December 2026 at 04:41, under review (three to five working days) · awards close 30 December",
     [("스튜디오", "https://studio.dobogo.app/awards/")]),
    ("2026.12.13",
     "2026 부산 미래 직업·평생교육 AI 영상 공모전 — 「다음 역은, 미래입니다」 제출",
     "2026 Busan future-jobs and lifelong-learning AI film contest — “The Next Stop Is the Future” submitted",
     "위스콘텐츠 운영 · 마감 12.23 · 58초 1920×1080 · 주제 ② 미래의 부산 평생교육(B-LiFE) · 이미지·영상·음악 AI 생성, 음성은 신경망 TTS, 편집은 FFmpeg · 구글폼 제출(12.13 22:16, 확인 화면 기록)",
     "With Contents · closes 23 December · 58 s at 1920×1080 · theme 2, Busan lifelong learning · AI images, video and music, neural TTS · filed 13 December, 22:16",
     [("영상·제출 증빙", "https://drive.google.com/drive/folders/1pzg3nZXJ_GoOVfjjmMAv7j9bQxV5yg1Z")]),
    ("2026.12.13",
     "제1회 서울국제AI광고영상제(SIADAFF) — 성인부 얼리버드 출품권 결제",
     "First Seoul International AI Ad Film Festival (SIADAFF) — adult early-bird entry pass paid",
     "출품권 49,900원 카드 결제(12.13 22:02, 주문 SIAD-51597860a0b146f5bdd3cb6e789854b1) · 출품권은 warpies@gmail.com에 연결, 상태 「작품 제출 전」 · 주최 SIADAFF·주관 한국미디어진흥원 · 작품 제출 마감 2027.01.07 23:59",
     "KRW 49,900 paid by card on 13 December at 22:02 · order SIAD-5159…4b1 · linked to warpies@gmail.com · closes 7 January 2027",
     [("대회 사이트", "https://www.siadaff.com/")]),
    ("2026.12.13",
     "한국벤처투자 「스타트업에 날개를!」 대국민 AI 숏폼 영상 공모전 — 「천 원의 날개」 제출",
     "KVIC “Give Startups Wings!” national AI short film — “Wings for a Thousand Won”",
     "한국벤처투자 주최 · 접수 12.02~12.29 · 총상금 500만 원 · 60초 9:16 세로형 · 주제 ① 모태펀드 · 모든 시각 장면 생성형 AI 제작 · 구글폼 접수(12.13 17:19, 응답 기록 확인) · 신청서류 4쪽 PDF",
     "Hosted by Korea Venture Investment Corporation, entries 2–29 December, KRW 5 M in prizes · a 60-second 9:16 vertical film on the mother-fund theme, every visual scene generated with AI; filed on 13 December at 17:19 with a four-page application PDF",
     [("영상·제작기록", "https://drive.google.com/drive/folders/10mYWnm3FgOcbrYfuUbXI7Vx8Z7W9vZs4")]),
    ("2026.12.13",
     "2026 경남관광 AI 콘텐츠 공모전 — 「경남, 30초에 담다」 출품",
     "2026 Gyeongnam tourism AI content contest — “Gyeongnam in 30 Seconds”",
     "AI 릴스 29.7초(1080×1920·30fps) + 카드뉴스 6장 · 사진은 공공누리 1유형·CC0·CC BY 2.0 경남 실사, 음악은 자체 생성 가야금·해금 · 인스타그램 @changgi2021 게시 + 필수 태그(#2026경남관광AI공모전·@gsnd_kr) + 공식 게시물 「참여했어요」 댓글 · 페이스북 교차 게시",
     "A 29.7-second AI reel (1080×1920, 30 fps) and six card-news slides · openly licensed Gyeongnam photographs with self-generated gayageum and haegeum music · posted on @changgi2021 with the required tags and the “참여했어요” (“I took part”) comment on the official post · cross-posted to Facebook",
     [("릴스", "https://www.instagram.com/reel/Dg4bLxAhPJv/"),
      ("카드뉴스", "https://www.instagram.com/p/Dg4cJXCEynZ/")]),
    ("2026.12.13",
     "Twilio Voice AI Hackathon — 「사관의 전화 (The Annals Line)」 프로토타입",
     "Twilio Voice AI Hackathon — “The Annals Line” prototype",
     "조선 사관이 전화를 받아 통화를 실록 기사로 쓰고, 통화 중 archive-tools MCP의 빈칸 추정 도구를 실호출하는 음성 에이전트 · FastAPI + Conversation Relay · 모의 릴레이 엔드투엔드 통과 · Devpost 참가 등록 · 마감 2027.01.25",
     "A voice agent in which a Joseon court historian answers the call, writes it up as a chronicle entry and calls the archive-tools MCP lacuna tool live during the call · FastAPI with Conversation Relay, end-to-end pass on a mock relay · registered on Devpost · closes 25 January 2027",
     []),
    ("2026.12.13",
     "제1회 매경 AladdinX AI 창업경진대회 — 대기 196번째 접수",
     "First Maeil AladdinX AI Startup Competition — waitlisted, 196th",
     "매일경제신문 주최·고투엑스(GotoX) 주관. 선착순 1,000명 정원이 마감돼 정식 참가가 아닌 대기자로 접수(196번째)했습니다. 공모 부문은 업무·생활 자동화 앱, 제출 아이디어는 공공기관 기록물의 보존기간·처분 판정과 정리·이관 서식 자동화입니다. 자리가 생기면 대기 순번대로 이메일·문자로 안내됩니다.",
     "Hosted by Maeil Business Newspaper and run by GotoX. The 1,000 first-come places had closed, so this is a waitlist place, 196th in line, not an entry. Category: work and life automation — judging retention periods and disposal for public records and generating the forms to arrange and transfer them.",
     [("대회 사이트", "https://challenge.aladdinx.app/"),
      ("알립니다", "https://www.mk.co.kr/news/notice/12229119")]),
    ("2026.10.09",
     "한강버스 AI 영상 공모전 출품 — 《강 위의 하루 (나는 당신을 기억하고 싶습니다)》",
     "Hangang Bus AI Film Competition — “A Day on the River (I Want to Remember You)”",
     "한강버스 1주년 기념 공모전 AI영상 부문, 주제 2 「AI로 상상하는 한강버스의 10년 뒤 모습」. 개인 참가 · 59.5초 · 9:16(1080×1920) 세로형 · 모든 시각 장면을 생성형 AI로 제작 · 이메일 접수(2026.10.09). 결과 발표 전입니다.",
     "AI film category of the operator’s first-anniversary competition, topic 2 — “Hangang Bus ten years from now”. Solo entry, 59.5 s, 9:16 (1080×1920), every visual scene generated with AI; filed by email on 9 Oct 2026. Results not yet announced.",
     [("영상", "https://naver.me/GHLHPcUd")]),
    ("2026.12.21",
     "금융정보분석원(KoFIU) 전 직원 특강",
     "KoFIU — training for all staff",
     "「FIU 맞춤형 생성형 인공지능(AI) 활용 역량 강화」 120분 · 상시학습 2시간 · 2026.12.21 14:00–15:07 완료 · 채팅 로그 입·퇴장 기록 기준 고유 참석 50명(청중 49명) · 퀴즈 당첨 제도운영과 정진구·심사분석1과 이현기 · 송출 PPTX 51장·오프라인 이미지 완결판 53장(영상 6편 내장) · 온나라 PC 영상회의 화면 공유 불가 시 오프라인 캡처 슬라이드·포털 QR로 전환 · 강의 포털·하네스·발표자 콘솔 직접 구축(kofiu.archives.ai.kr)",
     "“FIU generative AI capability” — 120 minutes, two accredited hours; held 21 Dec 2026, 14:00–15:07; 50 unique attendees in the chat log (49 in the audience); quiz winners Jeong Jin-gu (Policy & Operations) and Lee Hyeon-gi (Analysis Division 1); a 51-slide send deck and a 53-slide offline image-complete deck with six embedded videos; when screen sharing failed on the Onnara PC conference system, the session switched to offline capture slides and a portal QR; lecture portal, harness and presenter console built in-house (kofiu.archives.ai.kr)",
     [("kofiu.archives.ai.kr", "https://kofiu.archives.ai.kr/")]),
    ("2026.12.18",
     "공공AX 언컨퍼런스 · UC137 발제 제안 (2026.12.11 미선정)",
     "Public AX Unconference · UC137 proposal (not selected, 11 Dec 2026)",
     "「공무원이 만든 기록관리 MCP 3종 실전 운영기」와 고민 상담 세션을 제안(참가번호 UC137) — 예선 결과 미선정, 제안 자료는 public-ax.html에 공개",
     "Proposed “Three records MCPs built by a civil servant, in operation” and a clinic (attendee UC137) — not selected; the proposal stays public at public-ax.html",
     [("changgi.archives.ai.kr/public-ax.html", "https://changgi.archives.ai.kr/public-ax.html")]),
    ("2026.10.23",
     "제7회 서울기록페어 초청 강연 · 서울기록원",
     "7th Seoul Records Fair · invited lecture, Seoul Metropolitan Archives",
     "「도시 서울을 기록하다 — AI와 아카이브로 추적하는 과거와 현재」 : 해외 아카이브에 흩어진 기록으로 따라가는 세운상가 자리의 80년. 자료집 「기록으로 만나는 서울 — 송창기(국가기록원)」 수록, 언론 보도 5건(미디어이슈·얼리어답터뉴스·코리아이슈저널·충북뉴스넷·환경과조경), 한국기록전문가협회·숙명여대 문헌정보학과·아키비스트 뉴스레터 안내.",
     "“Recording the city” — eighty years of the Sewoon district traced through records scattered overseas. Featured in the Seoul Metropolitan Archives reader; five press reports.",
     [("이벤터스", "https://share.google/dNfTvFwROXVogxhwC"),
      ("서울기록원 자료집", "https://archives.seoul.go.kr/post/5989"),
      ("미디어이슈", "https://m.mediaissue.net/3576686"),
      ("얼리어답터뉴스", "https://www.eanews.kr/news/1015680"),
      ("코리아이슈저널", "https://koreaissuejournal.co.kr/news/newsview.php?ncode=1065568545279936"),
      ("환경과조경", "https://www.lak.co.kr/news/boardview.php?ca_id=102050&id=24106"),
      ("한국기록전문가협회", "https://www.archivists.or.kr/2227"),
      ("숙명여대 공고", "https://lis.sookmyung.ac.kr/bbs/lis/887/217315/artclView.do"),
      ("아키비스트", "https://maily.so/archivenews/posts/32z83pvjon4"),
      ("강연 패키지", "https://chosen-joseon-lecture.archives.ai.kr/")]),
    ("2024.05 — 09",
     "「기록융합 강연회」 5회 — 직접 기획·운영 총괄",
     "“Records Convergence Lectures”, five sessions — planned and ran end to end",
     "매월 마지막 주 목요일 전문가 초청강연 5회를 직접 기획하고 운영을 총괄(2024.05~09). 총 205명 수료, 계획 대비 1.7배. 행정안전부 보도자료(2024.05.30)와 국가기록원 관람후기로 공개.",
     "Five expert lectures on the last Thursday of each month, planned and run end to end (May–Sep 2024). 205 completions, 1.7× the plan; announced in a Ministry of the Interior and Safety release of 30 May 2024.",
     [("행안부 보도자료", "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=109575"),
      ("참가 후기", "https://www.archives.go.kr/next/newnews/tourDetail.do?board_seq=101686&keytype=&keyword=&orderby=cre_dt&page=1")]),
    ("2024.03 — 05",
     "국가기록관리 실습교구(RMS) 대학 개방 · 대학(원)생 실습 과정 — 직접 기획·운영 총괄",
     "RMS teaching kit opened to universities · student practicum — planned and ran end to end",
     "RMS 실습교구를 예비기록인에게 개방하고 대학(원)생 실습 과정을 3기 총 54명(1기 8·2기 32·3기 14) 규모로 직접 기획·운영 총괄(2024.03·05). 실습교구·실습장 6개 기관 공동활용. 행정안전부 보도자료(2024.03.21)·전북대 기록관리연구소 공고.",
     "Opened the records-management teaching kit and ran the student practicum across three cohorts, 54 people (8, 32 and 14); kit and lab shared with six institutions. Ministry release of 21 Mar 2024.",
     [("행안부 보도자료", "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=107970"),
      ("전북대 공고", "https://top.jbnu.ac.kr/bbs/archinst/5131/330177/artclView.do")]),
    ("2022.03.15",
     "국가기록원 해외기록 조사위원 공모 · 특수기록과",
     "National Archives overseas records research panel · Special Records Division",
     "해외기록 조사·수집 체계를 설계하는 조사위원 공모(2022.03.15).",
     "Public call for researchers shaping how overseas records are surveyed and acquired (15 Mar 2022).",
     [("공고", "https://www.archives.go.kr/next/newnews/wordsDetail.do?board_seq=98439&keytype=&keyword=&page=1")]),
]

CAREER_SUMMARY = [
    ("2017.03.06 — 현재", "국가기록원 · 공업연구사", "National Archives of Korea · Senior Researcher",
     "기록관리교육센터 · 특수기록과 · 특수기록지원과 · 지원기준과 · 전자기록관리과 — 9년 9개월",
     "Education Center, special records, standards, electronic records — 9 yrs 9 mo"),
    ("2014.08.04 — 2017.03.06", "한국저작권위원회 · 주임", "Korea Copyright Commission · Officer",
     "2년 7개월", "2 yrs 7 mo"),
    ("2010.03 — 2013.12", "코스콤 교육생 · 고려대 국제어학원 조교 · AhnLab R&D 인턴 · 링크제니시스 연구원 · 식약처 행정인턴",
     "Koscom trainee · Korea Univ. language institute assistant · AhnLab R&D intern · Linkgenesis researcher · MFDS intern",
     "경력의 출발점", "where the career started"),
    ("2003.03 — 2008.02", "육군 3사단 백골부대 병장 만기전역 · 군산대 학생 사이버홍보단원",
     "ROK Army 3rd Infantry Division, sergeant · Kunsan National Univ. cyber press corps",
     "", ""),
]

YEARS = [
    dict(y="2026", ko_t="전문교육 19개 가운데 3개를 AI 단독 과정으로 열었습니다",
         en_t="Three of nineteen professional courses became AI-only courses",
         ko=("AI 단독 과정 3종(인공지능 기술의 이해·생성형 인공지능 역량 강화·인공지능 기록관리 역량 강화) 기획·구성 — 6회 190명 수료, 만족도 92.0·91.4·90.3점",
             "AI 교과목 4과정 135명 · AI 정책해커톤 18명 — 2026년 AI 교육 11회·94.5시간·325명(해커톤 포함 343명) · 2024년부터 공공AI 과정 누적 15개 기수 468명(154·124·190)",
             "수강생이 자기 기관 도구를 직접 개발 — 임실교육지원청 학교앨범 수집도구 · 국가유산진흥원 국회 요구자료 작성 프로그램 · 태백시 AI 기록물 정보 안내 챗봇"),
         en=("Planned and built three AI-only courses (understanding AI, generative-AI capability, AI capability for records management) — six sessions, 190 completions, satisfaction 92.0 / 91.4 / 90.3",
             "Four courses carried AI modules for 135 completions, and an AI policy hackathon for 18 — 11 sessions, 94.5 hours and 325 trained in 2026 (343 with the hackathon); 15 cohorts and 468 people since 2024 (154, 124, 190)",
             "Students built tools for their own offices — a school-album collector (Imsil), a National Assembly request-document tool (Korea Heritage Service) and an AI records chatbot (Taebaek City)"),
         m="190명 · 94.5시간 · 325명", m_en="190 · 94.5 h · 325",
         short_ko="AI 단독 과정 3종 6회 190명(만족도 92.0·91.4·90.3점) · AI 교과목 4과정 135명 · 정책해커톤 18명 — AI 교육 11회·94.5시간·325명 · 공공AI 누적 468명(15기수)",
         short_en="Three AI-only courses, six sessions, 190 completions (satisfaction 92.0/91.4/90.3); AI modules in four courses, 135; policy hackathon, 18 — 11 sessions, 94.5 hours, 325 trained; 468 people over 15 cohorts since 2024"),
    dict(y="2025", ko_t="불난 뒤 이틀, 3등급을 가장 먼저 되살렸습니다",
         en_t="Two days after the fire, the lowest-priority system came back first",
         ko=("국정자원 화재로 멈춘 교육훈련시스템(복구 3등급)을 2일 만에 자체 복구 — 외부 연계 기능까지 자체 구현",
             "이러닝 자막 기능·DB 쿼리 튜닝 자체 개발, Q&A 231건 처리",
             "전문교육 8개 과정 295명 수료 · 평균 만족도 93.5점"),
         en=("Restored the training system stopped by the government data-centre fire in two days, though it was third-grade in the recovery queue; rebuilt its external links in-house",
             "Built the e-learning caption feature and query tuning in-house; handled 231 support tickets",
             "Eight professional courses, 295 completions, average satisfaction 93.5"),
         m="2일 / 295명 · 93.5", m_en="2 days / 295 · 93.5"),
    dict(y="2024", ko_t="같은 질문을 세 번 줄인 자동화",
         en_t="Automation that cut repeated questions by three",
         ko=("관리자 이수시간 자동화 스크립트·Q&A 화면 자체 개발 — 상반기 301건 → 하반기 96건(약 3배 감소)",
             "대학(원)생 복원·보존 실습 3기 54명(8·32·14) — 1기 만족도 100·효과 97.5점, 2·3기 효과 92.1점",
             "기록융합강연회 205명 수료(계획 대비 1.7배) · 실습교구·실습장 6개 기관 공동활용 · 4개국 국제연수"),
         en=("Wrote the completion-hours script and a new Q&A screen — 301 tickets in H1 fell to 96 in H2",
             "New restoration lab for students, three cohorts of 54 (8, 32, 14): cohort 1 satisfaction 100, efficacy 97.5; cohorts 2-3 efficacy 92.1",
             "205 completions in records-convergence lectures (1.7× plan); lab equipment shared with six institutions; training for four countries"),
         m="301→96 / 100점", m_en="301→96 / 100"),
    dict(y="2023", ko_t="278만 점의 해외기록을 세다",
         en_t="Counting 2.78 million records from abroad",
         ko=("2000~2023년 해외수집기록물 2,785,544점 수집 내역·연혁 분석 · 손상매체 203개 복구 점검",
             "해외기록물 정보공개청구 34건 대응",
             "교육훈련시스템 유지보수 177건 · SW 보안약점 85개 패치 · 대학원 실습 61명(만족도 88.3→90.4점)"),
         en=("Analysed the provenance of 2,785,544 records collected abroad since 2000; checked recovery of 203 damaged media",
             "Answered 34 freedom-of-information requests on overseas records",
             "177 maintenance items and 85 security patches; 61 graduate interns (satisfaction 88.3 → 90.4)"),
         m="2,785,544점 / 203개", m_en="2,785,544 / 203"),
    dict(y="2022", ko_t="116,078매를 국내로",
         en_t="116,078 items brought home",
         ko=("해외기록물 116,078매·점 수집 — 미국 NARA 6·25 영상·사진, 일본 동양척식주식회사 문서, 헝가리 외교문서 등",
             "특수유형 기록물 정리사업 144,054매 완수",
             "행정안전부 장관표창(혁신행정 유공) 수훈"),
         en=("116,078 items acquired — Korean War film and photographs from NARA, documents of the Oriental Development Company, Hungarian diplomatic papers",
             "Arrangement project completed for 144,054 special-format items",
             "Minister's commendation for innovation in administration"),
         m="116,078매 / 144,054매", m_en="116,078 / 144,054"),
    dict(y="2021", ko_t="26개 기관을 분석하고, 폐쇄망을 열었습니다",
         en_t="26 institutions analysed, air-gapped networks opened",
         ko=("26개 중앙행정기관 6,272철 시청각기록물 분석 · 40개 기관 전자기록물 포맷변환 관리",
             "국방부·방위사업청·대검찰청·국세청 등 폐쇄망 기관 포렌식 이관도구 기술지원 · 7개 기관 1,025권 이관",
             "NIA 우수상 — 2021년 공공 빅데이터 분석·시각화 교육과정"),
         en=("Analysed 6,272 audiovisual file series from 26 ministries; managed format conversion for 40 institutions",
             "Forensic transfer tooling for air-gapped bodies (Ministry of National Defense, DAPA, Supreme Prosecutors' Office, NTS); 1,025 volumes from seven institutions",
             "NIA excellence award — 2021 public big-data analysis and visualisation course"),
         m="6,272철 / 1,025권", m_en="6,272 / 1,025"),
    dict(y="2020", ko_t="101개 기관 270만 건을 옮기다",
         en_t="2.7 million records moved from 101 institutions",
         ko=("101개 기관 270만 건 전자기록물 이관 기술지원",
             "폐쇄망 기관 포렌식 이관 지원 — 매체 반입·검증 절차를 현장에서 함께 운영",
             "특수기록지원과로 이동해 특수유형 기록물 이관·기술지원 담당"),
         en=("Technical support for transferring 2.7 million electronic records from 101 institutions",
             "Forensic transfer for air-gapped bodies, running media intake and verification on site",
             "Moved to the special records support division for transfers of special-format records"),
         m="101개 기관 / 270만 건", m_en="101 bodies / 2.7 M"),
]

KPIS = [
    ("9년 9개월", "9 yrs 9 mo", "국가기록원 공직", "public service"),
    ("2,785,544", "2,785,544", "해외수집기록물 분석", "records analysed"),
    ("270만", "2.7 M", "전자기록물 이관 지원", "records transferred"),
    ("325명", "325", "2026 AI 교육 수료", "trained in AI, 2026"),
    ("2,446쪽", "2,446 pp.", "저서 15종·24권", "fifteen titles, 24 vols"),
    ("242점", "242", "공개 작품 · 전수 검증", "public works"),
]

SKILLS_KO = ("기록관리 도메인(해외수집·특수유형 정리·고문서 판독·전시·교육) · 전자기록물 이관·포맷변환·포렌식 지원 · "
             "MCP/JSON-RPC 서버 설계 · LLM 에이전트·하네스 설계 · Python / JS / TS · 브라우저 무전송 처리(SheetJS·Canvas) · "
             "three.js · 코드 기반 영상 제작(ffmpeg·Node·p5.js) · ReportLab 자동 조판 · GitHub Actions · Vercel · Supabase · 회귀·골든·엣지 테스트 · "
             "Agentic AI · Guardrails · Evals & E2E · 문서–코드 동기화")
SKILLS_EN = ("Records management (overseas acquisition, special-format arrangement, old-document reading, exhibitions, training) · "
             "electronic records transfer, format conversion, forensic support · MCP / JSON-RPC server design · LLM agent and harness design · "
             "Python / JS / TS · in-browser zero-egress processing (SheetJS, Canvas) · three.js · code-driven film (ffmpeg, Node, p5.js) · ReportLab typesetting · "
             "GitHub Actions · Vercel · Supabase · regression, golden and edge testing · "
             "agentic AI, guardrails, evals and end-to-end checks")

PRINCIPLES_KO = "원문 불변(□를 덮지 않음) · 근거·신뢰도·출처 없는 추측 금지 · 수치로 검증한 것만 표기"
PRINCIPLES_EN = "The original stays intact · no guess without evidence · only measured figures are published"

WORKS_KO = ("공개 작품 242점 — 2026-12-29 기준. Doc AI RAG Ops(996/999) · Zero-Leak v1.1.0(116·35) · Korea Archive 43 v1.1.0 · NextSAST PR Guard(Edge 심사 중) · 교재→참여형 강의(QR 20ms) · 기록관리 MCP 3종(도구 45 · 레지스트리 active 3) · 망분리 0바이트 AI 업무 하네스 · 판정 도구 98종 · 릴스 스킬 4종 · 강연 실시간 Q&A · 카톡 챗봇 @archive100(문서 748장) · ai-dev-toolkit v3.76.0(스킬 70종) · Agensi 스킬 배포 · 저서 24권 · 12.24~25: 쉽패스트 P1~P6(Vercel · RLS 8테이블 · Polar 웹훅 · Vitest 203/203) · 음저협 270곡 키트(봉인 270/270) · 「전화 회화 코치」 미니앱 스토어 첫 게시 · harness.archives.ai.kr · korea-archive-mcp #544/#554 종결 · 12.25~26: 타산지석 10대 에이전트(10/10 라이브 · F1 0.981 · lint 100.0) · AiM MV 55편 · AiM 스튜디오 532곡 · 《ONE CREDIT》 최종 마스터 · 성탄 시리즈 EP16 · 「Kyle Morning」 위젯 · 12.28~29: Blender 4.5.9 3D 투어 · Firewall Map+ v5.0.0 · MusicFast · 「화면 밖」 EP01 · NextSAST 1,211→48건")
WORKS_EN = ("242 public works, 29 Dec 2026 — Doc AI RAG Ops (996/999 tests), two Chrome extensions, NextSAST PR Guard, three records MCPs (3 active), a zero-byte AI harness, a SAST (171 rules, 1,579 tests), ai-dev-toolkit (70 skills), fifteen books. 24–25 Dec: ShipFast AI starter P1–P6 (Vercel, 8 RLS tables, Polar webhook, Vitest 203/203), KOMCA kit for 270 songs, “Phone Conversation Coach” mini-app listing, harness.archives.ai.kr, #544/#554 closed. 25–26 Dec: ten hackathon agents 1–10 (10/10 live, F1 0.981), 55 AiM music videos, 532 AiM studio songs, ONE CREDIT master (5:32), Christmas EP16, Kyle Morning widget · 28–29 Dec: Blender 4.5.9 3D tour, Firewall Map+ v5.0.0, MusicFast, Offscreen EP01")

CRED_KO = ("AI 자격·수료 3,584건 (2026.12.09–22) — Microsoft Learn 배지 3,541(성취 4,396 · 2026.12.17 실측) · Coursera Google AI 수료증 4 · AWS Skill Builder 10 · Google Skills 8 · "
           "Kaggle Learn 3 · Hugging Face 4(Agents Course Certificate of Excellence 75.0%) · OpenAI Academy 11(AI Foundations 1 + 학습 경로 배지 8종 + Pathway 수료증 2종 · 2026.12.21–22) · Claude Academy 1 · IBM SkillsBuild 2. "
           "공개 검증 주소: OpenAI · Anthropic · Google · Kaggle · Credly · Coursera · Microsoft Learn")
CRED_EN = ("3,584 AI credentials (9–22 Dec 2026) — Microsoft Learn 3,541 badges · Coursera Google AI 4 · AWS Skill Builder 10 · Google Skills 8 · Kaggle Learn 3 · Hugging Face 4 · "
           "OpenAI Academy 11 (AI Foundations + 8 path badges + 2 pathway certificates) · Claude 1 · IBM SkillsBuild 2. "
           "Seven public verification addresses")

CRED_TABLE = [
    ("AWS Skill Builder", "10", "Cloud Practitioner Essentials(13시간) · AI 비즈니스 전략가(최종평가 100) · 생성형 AI 솔루션 개발 · 프롬프트 엔지니어링 3종 · 머신러닝·AI 기초 · 기초 퀴즈 2종", "수료증 9장 · 2026.12.09"),
    ("Google Skills", "8", "생성형 AI·LLM·트랜스포머·어텐션·인코더-디코더·이미지 생성·캡셔닝·책임 있는 AI — 퀴즈 8/8 만점", "798 XP · 공개 프로필"),
    ("Coursera · Google", "4", "Google AI 전문 인증서 8강 가운데 4강 — ② 브레인스토밍·계획 · ③ 리서치·인사이트 · ⑤ 콘텐츠 제작 · ⑥ 데이터 분석. 동영상·읽기·설문과 강좌 챌린지(가중치 100%)를 통과해 개별 수료증 발급. 1·4·7·8강은 챌린지만 남음(4·7·8강 12.17 · 1강 12.19 마감)", "수료증 4장 · Credly 배지 4종 · 2026.12.13"),
    ("Microsoft Learn", "3,541", "Azure 네트워크·API·Static Web Apps·Terraform·App Service·Cosmos DB·Azure ML, Azure AI 에이전트 개발, AI 보안·AI 솔루션 설계, 에이전트형 DevOps 기초, Copilot Studio·지속가능성 에이전트, AI 인증·RBAC·거버넌스·DLP, Microsoft Purview(민감도 레이블·DLP·내부 위험·감사·Copilot 상호작용 보호), Microsoft 365 Copilot 구현·보안, GitHub Copilot·GitHub Actions·프로젝트 수명 주기, 접근성 기본 사항, VS Code 원격 개발, 자격 교육 준비(MB-920·PL-900·DP-900·SC-900·MS-900), 12.12~13에는 Azure·Copilot·AI·Power Platform·Dynamics 365·Purview·Security·Fabric 모듈로 넓히고, 12.13에는 Dynamics 365 인사·Business Central·AKS Windows 컨테이너·Business Central AL·Transact-SQL, 12.14 170~200회차에는 Microsoft Fabric·Entra AI ID 보호·조건부 액세스·Azure 가상 네트워크 보안 접속·인증·액세스 관리, Fabric Apps 앱 개발, Azure AI 애플리케이션·에이전트, Copilot Studio 기업 시스템 연계, Dynamics 365 Field Service, Power Automate 워크숍 경로까지 걸은 뒤, 201~204회차에는 C#·MS-102·Defender for Cloud·AZ-104·Java on Azure·GitHub Copilot 에이전트·Cost Management·Azure Arc·Sentinel 경로로 56개를 더했고, 12.15 205회차에는 Microsoft Fabric·Entra·Copilot Studio·Dynamics 365 경로로 16개를 더했고, 12.17 256차에는 카탈로그 모듈 3,535·경로 848을 모두 마쳐 미취득 0개, 배지 3,541개", "성취 4,396 · 2026.12.17 실측"),
    ("Kaggle Learn", "3", "Intro to AI Ethics · Intro to Machine Learning · Intro to Programming", "인증서 3장 · 공개 검증"),
    ("Hugging Face", "4", "Agents Course Unit 1 — Fundamentals of Agents · Agents Course Certificate of Excellence(최종 프로젝트 75.0% · 15/20 · 리더보드 #2007) · The MCP Course Unit 1 — Fundamentals of MCP · Unit 3 — MCP for Production Automation(100%)", "인증서 4장 · 2026.12.09"),
    ("OpenAI Academy", "11", "AI Foundations — 14레슨, 평가 19/20(95%) · 학습 경로 배지 8종 — Scope AI Solutions · Evaluate AI Applications · Design and Build Agentic Systems · Build with Retrieval-Augmented Generation · Optimize AI Application Performance · Get Started with Codex · Extend Codex Workflows · Scale Codex Across Teams and Systems, 과목 평가 80% 이상 · Pathway 수료증 2종 — Build With AI - OpenAI API(204871119) · Build with AI - Codex(204870760)", "공개 지갑 11자격 · 2026.12.21–22 · 2027.06까지"),
    ("Claude Academy", "1", "AI Fluency: Framework and Foundations — 4D 프레임워크, 퀴즈 10/10", "공개 검증 · 검증 코드"),
    ("IBM SkillsBuild", "2", "Getting Started with Generative AI — 생성형 AI 기초·AI 윤리·IBM AI Risk Atlas·IBM Granite, 모듈 5/5(100%) · AI Literacy — AI 원리·개념·윤리 원칙, 모듈 4/4(100%)", "Credly 공개 배지 2장 · 2026.12.10"),
]


CRED_TABLE_EN = [
    ("AWS Skill Builder", "10", "Cloud Practitioner Essentials (13 h) · AI Business Strategist (final assessment 100) · developing generative-AI solutions · three prompt-engineering courses · machine learning and AI foundations · two basics quizzes", "9 certificates · 9 Dec 2026"),
    ("Google Skills", "8", "Generative AI, LLMs, transformers, attention, encoder–decoder, image generation, captioning, responsible AI — quizzes 100%", "798 XP · public profile"),
    ("Coursera · Google", "4", "Four of the eight Google AI courses (2 brainstorming and planning, 3 research and insights, 5 content creation, 6 data analysis) with videos, readings, surveys and the challenge passed; courses 1, 4, 7 and 8 await it", "4 certificates · 4 Credly badges · 13 Dec 2026"),
    ("Microsoft Learn", "3,541", "Azure networking, API, Static Web Apps, Terraform, App Service, Cosmos DB and Azure ML; Azure AI agent development; AI security and AI solution design; agentic DevOps foundations; Copilot Studio and sustainability agents; AI certification, RBAC, governance and DLP; Microsoft Purview (sensitivity labels, DLP, insider risk, audit, Copilot interaction protection); Microsoft 365 Copilot deployment and security; GitHub Copilot, GitHub Actions and project lifecycle; accessibility fundamentals; VS Code remote development; certification preparation (MB-920, PL-900, DP-900, SC-900, MS-900); on 12–13 December extended across Azure, Copilot, AI, Power Platform, Dynamics 365, Purview, Security and Fabric, then AKS, Business Central AL and Transact-SQL on the 13th and Microsoft Fabric, Entra AI identity protection, Conditional Access, Azure virtual networking and authentication and access management across sweeps 170–200 on the 14th — Fabric Apps, AI applications and agents on Azure, Copilot Studio enterprise integration, Dynamics 365 Field Service and the Power Automate workshop among them, then fifty-six more across C#, MS-102, Defender for Cloud, AZ-104, Java on Azure, the GitHub Copilot agent, Cost Management, Azure Arc and Sentinel in sweeps 201–204, and sixteen more across Microsoft Fabric, Entra, Copilot Studio and Dynamics 365 in sweep 205 on 15 December — reaching 3,541 on 17 December", "4,396 achievements · measured 17 Dec 2026"),
    ("Kaggle Learn", "3", "Intro to AI Ethics · Intro to Machine Learning · Intro to Programming", "3 certificates · public"),
    ("Hugging Face", "4", "Agents Course Unit 1 — Fundamentals of Agents · Agents Course Certificate of Excellence (final project 75.0%, 15/20, leaderboard #2007) · MCP Course Unit 1 — Fundamentals of MCP · Unit 3 — MCP for Production Automation (100%)", "4 certificates · 9 Dec 2026"),
    ("OpenAI Academy", "11", "AI Foundations — 14 lessons, 19/20 (95%) · eight badges: Scope AI Solutions · Evaluate AI Applications · Design and Build Agentic Systems · Build with RAG · Optimize AI Application Performance · Get Started with Codex · Extend Codex Workflows · Scale Codex Across Teams and Systems · two pathway certificates: OpenAI API (204871119), Codex (204870760)", "public wallet · 21–22 Dec 2026 · to Jun 2027"),
    ("Claude Academy", "1", "AI Fluency: Framework and Foundations — the 4D framework, quiz 10/10", "public · verification code"),
    ("IBM SkillsBuild", "2", "Getting Started with Generative AI — foundations, AI ethics, IBM Risk Atlas and IBM Granite, 5/5 modules (100%) · AI Literacy — how AI works, its concepts and ethical principles, 4/4 (100%)", "2 public Credly badges · 10 Dec 2026"),
]


BOOKS = [
    ("『AI, 300년 전의 일기를 펼치다』", "The Secret Diaries of Old Joseon",
     "역사 교양 · 5부 20장 · 고문서 20장 해설", "History · five parts, 20 chapters of old documents", "KO 130 · EN 144 pp."),
    ("『내 책상 위 조용한 천재 비서』", "The Zero-Leak AI Playbook",
     "공공 AI 실무 · 4부 16장 · 회귀 시험 장 포함", "Public-sector AI · four parts, 16 chapters, a chapter on regression tests", "KO 92 · EN 106 pp."),
    ("『혼자서 28개 서비스를 만들었다』", "Solo Ship",
     "1인 개발 실전 · 10장 · 라이브 28점", "Solo shipping · 10 chapters · 28 live works", "KO 74 · EN 56 pp."),
    ("『108만 건의 의심거래, AI로 30분』", "Air-Gapped Finance",
     "금융 컴플라이언스 · 10장 · R1–R13 · 7대 금융법 63조문", "Finance compliance · 10 chapters · 13 rules · 63 statutory clauses", "KO 82 · EN 54 pp."),
    ("『43개 국가 기록을 내 AI 비서에게 연결하는 법』", "MCP in the Real World",
     "기록 연동 실무 · 10장 · 8개국 43채널", "Records integration · 10 chapters · 43 channels in eight countries", "KO 72 · EN 52 pp."),
    ("『Practical AI Starts with a Harness』", "Practical AI Starts with a Harness",
     "기록·금융·보안 실무 · 도구 7종 · 6×9 in · ISBN 979-8-1538-7889-8 · $12.99", "Records, finance and security · seven tools · 6×9 in · ISBN 979-8-1538-7889-8 · $12.99", "EN 113 pp."),
    ("『Do It Yourself: Step by Step』", "Do It Yourself: Step by Step",
     "1인 개발 워크플로 19개 · 19장 · 6×9 in · ISBN 979-8-1539-1347-6 · $16.99", "Solo workflows · 19 chapters · 6×9 in · ISBN 979-8-1539-1347-6 · $16.99", "EN 385 pp."),
]


RESEARCH = [
    ("논문 1호", "PAPER 1",
     "「Zero-Transmission Browser-Native AI Governance for Air-Gapped Financial and Public Institutions」",
     "“Zero-Transmission Browser-Native AI Governance for Air-Gapped Financial and Public Institutions”",
     "영문 5,220단어 · 표 3 · 참고문헌 14 · LaTeX 컴파일 11쪽 통과 · kofiu-harness 실측값만 인용(7대 금융법 63조문 · 외부 전송 0바이트 · 브라우저·CLI 231/231 일치) · arXiv cs.CY 프리프린트와 KCI 투고 준비, 투고는 하지 않음",
     "5,220 words, three tables, 14 references, LaTeX compiled to eleven pages; only measured values from kofiu-harness; prepared for an arXiv cs.CY preprint and a KCI submission — not submitted"),
    ("에세이", "ESSAY",
     "「왜 AI 에이전트에게 권한 대신 승인 게이트를 걸어야 하는가」",
     "“Why an AI agent needs an approval gate, not a permission”",
     "270만 건 이관과 2025년 화재 복구 현장에서 출발한 1인칭 글 · 국문 2,526자 · 영문 4,563자 · 기술블로그 연재와 LinkedIn 게시용, 발행 전",
     "First-person essay from the 2.7 million-record transfer and the 2025 fire recovery; 2,526 Korean characters and 4,563 English for the blog and LinkedIn — not yet published"),
    ("기고문", "OP-ED",
     "「망분리·규제 산업에서 AI를 실무에 붙이는 네 가지 결정」",
     "“Four decisions for putting AI to work in air-gapped, regulated industries”",
     "국문 2,031자 · 영문 요약 1,626자 · IT·공공 전문지 투고용, 투고 전",
     "2,031 Korean characters and a 1,626-character English summary for a trade outlet — not yet sent"),
    ("차기 저서", "NEXT BOOK",
     "『규제·망분리 환경의 AI 에이전트 아키텍처』 (Forward-Deployed AI Governance Playbook)",
     "“Agent Architecture under Regulation and Network Separation” (Forward-Deployed AI Governance Playbook)",
     "5부 21장 · 국문 320~360쪽 · 2027.03.02 탈고 목표 · 5~6장 초고 완료",
     "Five parts, 21 chapters, 320–360 Korean pages; chapters 5 and 6 drafted, targeting 2 March 2027"),
]

# ── 대표 프로젝트 4 — 30초 요약 + 사고 과정 (2026-12-23 · 카카오뱅크 영입 언박싱 기준) ──
REP_CASES = [
    dict(
        name="kofiu-harness",
        ko_tag="G2 망분리 워크벤치 · 금융 의심거래 분석 · 2026.12.21 기준",
        en_tag="G2 air-gapped workbench · transaction analysis · 21 Dec 2026",
        ko_line="파일이 밖으로 나가지 않는 금융 의심거래 분석 하네스",
        en_line="A financial transaction analysis harness that never sends the file out",
        ko_sum=(
            "외부 AI·SaaS로 파일을 보낼 수 없는 기관 환경에서 의심거래 분석, 개인정보 가림, 결재 문서 초안까지 한 흐름으로 처리할 도구가 없었습니다.",
            "7대 금융법 63조문과 룰 R1~R13을 코드로 고정하고, 엑셀·CSV를 서버로 보내지 않은 채 브라우저 안에서 계산하는 무전송 분석기(v12)·0바이트 마스킹기·결재용 .doc 생성기 3종을 만들었습니다.",
            "통합 검사 690(에지 포함 · 깨끗한 클론 565) 통과 · 가상 2만 건에서 브라우저와 CLI가 231/231 같은 결과 · 외부 전송 0바이트 실측 · 12.21 FIU 전 직원 특강(고유 참석 50명)에서 실습에 사용.",
        ),
        en_sum=(
            "Inside an office that cannot send files to outside AI or SaaS, there was no single flow for transaction analysis, PII masking and the draft review memo.",
            "I pinned 63 clauses from seven finance statutes and rules R1–R13 into code, and built a zero-transmission analyser (v12), a zero-byte PII masker and three review-document generators that run inside the browser without sending a spreadsheet anywhere.",
            "690 checks passed (edge suites included; 565 on a clean clone); browser engine and CLI agree on 231 of 231 cases over 20,000 synthetic rows; zero bytes sent out, measured; used in hands-on practice at the FIU all-staff lecture on 21 December (50 unique attendees).",
        ),
        ko_steps=(
            ("문제 현상 정의", "특강의 주제는 ‘생성형 AI 활용 역량 강화’였지만, 기관 PC에서는 공개 AI에 자료를 올릴 수 없었습니다. 슬라이드용 데모로는 강의가 끝나면 남는 것이 없었습니다."),
            ("원인 후보와 핵심 원인 판단 근거", "① 모델 성능 ② 법령 해석의 편차 ③ 데이터가 밖으로 나가는 구조 ④ 사용자 숙련도를 후보로 두었습니다. 핵심은 ③이었습니다. 클라우드 도구는 규정상 쓸 수 없고, 판단 기준인 법령과 룰도 문서에만 있으면 담당자마다 달라집니다."),
            ("해결책 후보와 선택 이유", "① 외부 SaaS 프롬프트 ② 로컬 LLM 설치 ③ 브라우저 안에서 계산하고 규칙은 코드로 고정 ④ 엑셀 매크로를 비교해 ③을 골랐습니다. 같은 입력에 같은 결과가 나와야 감사와 결재가 되고, 설치 없이 망분리 PC에서 열려야 했기 때문입니다."),
            ("결과 모니터링·검증 지표", "통합 회귀 690개, 가상 2만 건에서 브라우저 엔진과 Python CLI의 231/231 일치, 화면의 무전송 모니터가 파일 수·행 수·처리 시간과 외부 전송 0 bytes를 요청 기록으로 표시합니다. 특강 당일에는 50명이 같은 포털을 열었습니다."),
        ),
        en_steps=(
            ("Defining what was seen", "The lecture topic was generative-AI capability, yet the office PC could not upload material to a public AI. A slide deck of demos would leave nothing behind when the lecture ended."),
            ("Candidates and the evidence for the root cause", "Four candidates: model quality, inconsistent reading of the statutes, data leaving the building, and user skill. The central one was the third. However good a cloud model is, the rule forbids sending files out; and if the statutes and rules live only in a document, two officers reach two different answers."),
            ("Options and why this one", "Options on the table: prompts on an external SaaS; a locally installed LLM; a browser-native rule engine with the rules pinned in code; spreadsheet macros. I chose the third. Audit and approval need the same input to give the same output, and the tool had to open on an air-gapped PC without an install."),
            ("How the result was monitored", "Monitored by 690 regression checks, a 231-of-231 match between the browser engine and the Python CLI on 20,000 synthetic rows, and a no-transmission monitor on screen that reads request records to show files, rows, time and 0 bytes sent out. On the lecture day 50 people opened the same portal."),
        ),
        ko_note="규정·운영 — 결재용 문서는 STR 검토 의견서·개인정보 비식별 처리 확인서·현업 AI 적용 계획서 3종. 기관별 프리셋 3종(금융정보분석원 52건→23경보 · 관세청 9건→3 · 공정거래위원회 10건→3)과 Windows·Linux 오프라인 배포 패키지.",
        en_note="Rules and operations — three review documents (STR review memo, PII de-identification certificate, AI adoption plan); three agency presets (FIU 52→23 alerts, Korea Customs 9→3, Fair Trade Commission 10→3); an offline package for Windows and Linux.",
    ),
    dict(
        name="NextSAST",
        ko_tag="G4 개발·도구 · 전 조직 보안 스캔 · 2026.12.17~23 기준",
        en_tag="G4 utilities · organisation-wide security scan · 17–23 Dec 2026",
        ko_line="240개 저장소를 전수로 훑는 보안 스캐너 — 먼저 오탐을 고쳤습니다",
        en_line="A security scanner run across 240 repositories — starting by fixing its own false positives",
        ko_sum=(
            "240개 저장소를 릴리스마다 사람이 손으로 점검할 수 없었고, 첫 전수 스캔은 원시 탐지 22,562건을 냈습니다. 96.5%가 엔진 버그 다섯 가지가 만든 오탐·정보성이었습니다.",
            "단어 경계·문맥 필터·언어별 룰 적용을 고치고, 171룰 기본 전환과 오탐 정리 3라운드, 실탐 상위 저장소 5차 보안 강화, 28개 저장소 CI 게이트를 진행했습니다.",
            "원시 탐지 22,562 → 2,937건(누적 −87.0%) · 오탐 확정 6,932 → 137(−98.0%) · 자기탐지 484 → 0 · pytest 1,579 통과 · 실제 키 유출 0건. v7.3.0 병렬 후보 토너먼트가 오탐 12→0을 자동 채택(점수 0.688448)하고, 주석·정규식 캐시와 --workers 파일 샤딩으로 5,000파일을 64.02초 → 49.43초(단일) · 14.15초(4워커, 3.49×)에 돌렸습니다(골든 −51.5%).",
        ),
        en_sum=(
            "240 repositories could not be checked by hand at every release, and the first full scan returned 22,562 raw findings. 96.5% were false positives or informational hits traced to five engine bugs.",
            "I fixed the word-boundary, context-filter and language-rule logic, switched the default to 171 rules, ran three rounds of false-positive cleanup, hardened repositories with real findings over five rounds, and put a CI gate in 28 repositories.",
            "Raw findings 22,562 down to 2,937 (−87.0%); confirmed false positives 6,932 down to 137 (−98.0%); self-detections 484 down to 0; 1,579 tests passing; no leaked key found.",
        ),
        ko_steps=(
            ("문제 현상 정의", "권한과 언어가 다른 240개 저장소를 한 기준으로 점검해야 했는데, 스캐너의 첫 출력을 그대로 믿을 수 없었습니다. 원시 탐지의 96.5%가 오탐이었습니다."),
            ("원인 후보와 핵심 원인 판단 근거", "① 코드가 실제로 취약 ② 룰의 단어 경계가 틀림 ③ 주석·문자열·CSS를 구분하지 않음 ④ 룰셋이 일부만 돎 ⑤ 점검할 사람이 부족. 탐지 건을 코드와 한 줄씩 대조하니 핵심은 ②③④였고, L1 엔진이 171룰 가운데 66룰만 쓰고 있던 배선 문제까지 드러났습니다."),
            ("해결책 후보와 선택 이유", "① 룰을 더 붙인다 ② AI로 경고를 다시 판정한다 ③ 엔진의 오탐 원인을 먼저 고치고 CI에서 코드로 막는다 — ③을 골랐습니다. 오탐이 96.5%인 채로 CI에 세우면 경고가 무시되고, 사람이 모든 경고를 다시 보는 순간 게이트는 작동하지 않기 때문입니다."),
            ("결과 모니터링·검증 지표", "오탐 확정 6,932 → 137(−98.0%), 자기탐지 484 → 0, pytest 1,579 통과, 240개 저장소 전수 재스캔에서 탐지 2,937건·실제 키 유출 0건. 골든 코퍼스 26항목에서 오탐 12→0, 5,000파일 14.15초(4워커), 탐지 지문 SHA-256 100% 동일. 28개 저장소 CI 게이트가 같은 결함을 merge 전에 멈춥니다."),
        ),
        en_steps=(
            ("Defining what was seen", "240 repositories in different stacks had to be checked against one standard, but the scanner’s first output could not be trusted: 96.5% of raw findings were false."),
            ("Candidates and the evidence for the root cause", "Five candidates: the code really is vulnerable; the rule’s word boundaries are wrong; comments, strings and CSS are read as code; only part of the rule set runs; there are too few people. Checking findings line by line against code, the central causes were two, three and four — and the wiring that made the L1 engine run only 66 of 171 rules surfaced along the way."),
            ("Options and why this one", "Options: add more rules; let an AI re-judge every alert; fix the engine’s false-positive causes first and let CI block in code. I chose the third. A gate set on 96.5% false positives gets ignored, and if a person has to re-read every alert, the gate is not working."),
            ("How the result was monitored", "Measured: confirmed false positives 6,932 to 137 (−98.0%), self-detections 484 to 0, 1,579 tests passing, a full rescan of 240 repositories at 2,937 findings, and zero leaked keys. CI gates in 28 repositories stop the same defect before merge."),
        ),
        ko_note="운영 — 매일 20:00 정기 점검이 240개 저장소와 라이브 면을 다시 재고, CI 게이트 28개 저장소 · 활성 규칙 171 · HTTP API 213개 · 24개 언어.",
        en_note="Operations — a daily 20:00 check re-measures 240 repositories and the live pages; CI gates in 28 repositories · 171 active rules · 213 HTTP endpoints · 24 languages.",
    ),
    dict(
        name="archive-tools",
        ko_tag="G1 발굴 · 고문서 MCP · 2026.12.10 기준",
        en_tag="G1 discovery · old-document MCP · 10 Dec 2026",
        ko_line="고문서 726건을 AI가 읽고 인용하는 MCP — 빈칸은 덮지 않고 근거를 답니다",
        en_line="An MCP that lets an AI read and cite 726 old documents — gaps are kept, with evidence attached",
        ko_sum=(
            "고문서 726건의 판독문에 훼손으로 빈칸(□)이 373자리 남아 있었고, 한 장을 읽으려면 원문·국역·해제를 오가야 했습니다.",
            "빈칸 추정 엔진 curation_lacuna를 10개 근거 채널로 만들고, 원문 □는 덮지 않고 후보·근거·신뢰도·이유 코드를 별도 가설 층으로 붙였습니다. 공개 MCP (17도구)과 1분 체험실·3D 전시관·수업 활동지로 열었습니다.",
            "규칙 86종 · 후보 373자리(미해결 41건) · Python과 JS 엔진 808자리 불일치 0 · ci-verify 60/60 · selftest 100/100 · 골든 30/30 · 라이브 8면 100.0 A+.",
        ),
        en_sum=(
            "726 transcribed old documents carry 373 gaps (□) left by damage, and reading one meant moving back and forth between the original, a Korean translation and a commentary.",
            "I built the gap-inference engine curation_lacuna across ten evidence channels and kept the original □ intact, attaching candidates, evidence, confidence and a reason code as a separate hypothesis layer. It is open as a public MCP (17 tools), a one-minute studio, a 3D gallery and classroom worksheets.",
            "86 rules · candidates for 373 gaps (41 unresolved) · 0 mismatches between the Python and JS engines across 808 positions · ci-verify 60/60 · selftest 100/100 · golden 30/30 · eight live pages at 100.0 A+.",
        ),
        ko_steps=(
            ("문제 현상 정의", "사람은 문맥으로 빈칸을 짐작하지만, 그 추측을 원문과 구분해 두지 않으면 기록의 정확성이 무너집니다."),
            ("원인 후보와 핵심 원인 판단 근거", "① 글자를 못 읽음 ② 문맥을 모름 ③ 어디까지가 추측인지 표시가 없음 ④ 읽을 사람이 없음 — 핵심은 ③이었습니다. 도구가 빈칸을 그럴듯한 글자로 채우면 왜곡이 기록에 남습니다."),
            ("해결책 후보와 선택 이유", "① 빈칸을 채워 넣는다 ② 그대로 둔다 ③ 별도 가설 층에 후보·근거·신뢰도를 붙인다 — ③을 골랐습니다. 원문 □는 절대 덮지 않고, 관용구·연호·전거·코퍼스 교차·원문 잔획 같은 근거와 신뢰도, 미해결 이유를 함께 내면 읽는 사람이 채택 여부를 정할 수 있습니다."),
            ("결과 모니터링·검증 지표", "규칙 86종, 후보 373자리, Python과 JS 엔진의 808자리 불일치 0, 골든 30/30, ci-verify 60/60, selftest 100/100. 3중 게이트(근거·환각·안전)와 64자리 16진 0·입력 반사 0을 매 출력에서 확인합니다."),
        ),
        en_steps=(
            ("Defining what was seen", "A person guesses a gap from context, but unless the guess is kept apart from the source text, the accuracy of the record collapses."),
            ("Candidates and the evidence for the root cause", "Candidates: the characters cannot be read; the context is unknown; nothing marks where the guess begins; nobody is there to read it. The third was central — if a tool fills a gap with a plausible character, the distortion stays in the record."),
            ("Options and why this one", "Options: fill the gap in; leave it as it is; keep a separate hypothesis layer with candidates, evidence and confidence. I chose the third. The original □ is never overwritten, and each candidate carries its evidence — idiom, era, citation, cross-corpus match, surviving strokes — with a confidence and a reason it stayed unresolved, so the reader decides whether to accept it."),
            ("How the result was monitored", "Measured: 86 rules, candidates for 373 gaps, 0 mismatch between the Python and JS engines across 808 positions, golden 30/30, ci-verify 60/60, selftest 100/100. Every output passes a triple gate (evidence, hallucination, safety) and is checked for 64-character hex strings and input reflection — both 0."),
        ),
        ko_note="교육·전시 — 20개 테마 코스의 1분 도슨트·학생 퀴즈·교사 정답·발문 5장과 수업 활동지(.doc), 국립중앙박물관 스타일 3D 전시홀(4구역 15점). 읽기 전용 MCP라 도구 17종 모두 공개 주소에서 열립니다.",
        en_note="Teaching and exhibition — twenty themed courses with a one-minute docent, student quiz, teacher answer and five prompts, plus classroom worksheets (.doc), and a 3D exhibition hall in the National Museum style (four zones, 15 objects). The MCP is read-only; all 17 tools answer at a public address.",
    ),
    dict(
        name="FIU 전 직원 특강 · 교육 운영",
        en_name="FIU all-staff lecture · training operations",
        ko_tag="G3 교육·미디어 · 기관 특강 기획·운영 · 2026.12.21 기준",
        en_tag="G3 teaching · lecture design and delivery · 21 Dec 2026",
        ko_line="온나라 PC영상회의에서도 끊기지 않는 120분 — 53장 이미지 완결판과 QR 포털",
        en_line="120 minutes that held up on a government video conference — a 53-slide offline edition and a QR portal",
        ko_sum=(
            "금융정보분석원 전 직원 대상 120분 특강(상시학습 2시간, 「공공기록물 관리에 관한 법률」 제13조) — 온나라 PC영상회의에서 화면 공유가 막히거나 인터넷이 끊겨도 발표가 이어져야 했습니다.",
            "공문 기준으로 120분을 3부로 짜고, 53장 이미지 완결판 PPTX(66.3MB · 영상 6편 내장)와 56쪽 발표 스크립트, QR 동기화 포털, 강연자 콘솔을 만들었습니다. 당일 화면 공유가 막히자 캡처 슬라이드와 포털 QR로 즉시 전환했습니다.",
            "고유 참석 50명(청중 49명) · 퀴즈 응답 11명 · 심층 평가 81/100 · 14:00~15:07 진행(16:00까지 포털 접속을 상시학습으로 인정).",
        ),
        en_sum=(
            "A 120-minute lecture for all FIU staff, counted as two in-service hours under Article 13 of the Public Records Act — on a government video conference where screen sharing could fail or the internet could drop, the lecture had to go on.",
            "I planned 120 minutes in three parts from the official notice and built a 53-slide image-complete PPTX (66.3 MB, six videos embedded), a 56-page speaker script, a QR-synced portal and a presenter console. When screen sharing failed on the day, I switched to the captured slides and portal QR on the spot.",
            "50 unique attendees (49 in the audience) · 11 quiz responses · depth evaluation 81/100 · ran 14:00–15:07, with portal access counted to 16:00.",
        ),
        ko_steps=(
            ("문제 현상 정의", "처음 만든 덱은 개발자 용어가 많아 온라인 눈높이와 맞지 않았습니다. 대상은 전 직원이고, 송출 환경은 온나라 PC영상회의였습니다."),
            ("원인 후보와 핵심 원인 판단 근거", "① 내용이 어려움 ② 시간 배분 ③ 송출 환경 ④ 자료 배포 — 핵심은 ①과 ③이었습니다. 청중은 개발자가 아니고, 발표자 PC와 인터넷이 항상 정상이라는 보장이 없었습니다."),
            ("해결책 후보와 선택 이유", "① 개발자용 심화 덱 ② 텍스트 위주 덱 ③ 이미지·캡처 중심 + 오프라인 완결판 + 포털 QR — ③을 골랐습니다. 인터넷이 되면 포털에서 실습하고, 안 되면 이미지 완결판 PPTX만으로 영상까지 재생되게 하기 위해서입니다."),
            ("결과 모니터링·검증 지표", "공문 조건(120분 · 상시학습 2시간 · 전 직원)과 3부 시간표를 맞췄고, 리허설과 링크 점검(9개 주소 200), 당일 채팅 로그의 입·퇴장으로 고유 참석 50명을 셌습니다. 퀴즈 응답 11명, 심층 평가 81/100을 기록으로 남겼습니다."),
        ),
        en_steps=(
            ("Defining what was seen", "The first deck was full of developer vocabulary and did not fit an online audience. The room was all staff, and the delivery channel was a government PC video conference."),
            ("Candidates and the evidence for the root cause", "Candidates: the content is too hard; the time is badly split; the delivery environment; how materials reach people. The central two were the first and third — the audience are not developers, and neither the presenter’s PC nor the internet was guaranteed."),
            ("Options and why this one", "Options: a deep dive for developers; a text-heavy deck; image-and-capture first, plus an offline-complete edition and a portal QR. I chose the third. With a connection, staff practise on the portal; without one, the image-complete PPTX alone still plays the videos."),
            ("How the result was monitored", "I matched the official conditions — 120 minutes, two in-service hours, all staff — and the three-part timetable, checked links and rehearsal (nine addresses at 200), and counted 50 unique attendees from the day’s chat join and leave records. Eleven quiz responses and a depth evaluation of 81/100 were recorded."),
        ),
        ko_note="루틴 운영 — 관리자 이수시간 자동화로 같은 문의가 301건→96건으로 줄었고, 2026년에는 AI 단독 과정 3종을 새로 열어 6회 190명이 수료했습니다(만족도 92.0·91.4·90.3). 해마다 같은 방식으로 다시 쓰는 포털이 이 특강의 결과물입니다.",
        en_note="Routine operations — automating completion hours cut the same enquiry from 301 to 96, and in 2026 three new AI-only courses ran six sessions for 190 completions (satisfaction 92.0 / 91.4 / 90.3). The portal is the reusable part of this lecture, rebuilt the same way each time.",
    ),
]

REP_SHORT = [
    ("kofiu-harness",
     "망분리에서 외부 SaaS 불가 → 법령 63조문·R1~R13 코드 고정, 무전송 브라우저 분석기 → 690검사·0B·FIU 특강 50명",
     "air-gapped, no external SaaS → 63 statute clauses and R1–R13 pinned in code, zero-transmission analyser → 690 checks, 0 B, FIU lecture 50"),
    ("NextSAST",
     "오탐 96.5%(22,562건 중) → 엔진 버그 5개 수정·171룰 전환 → 탐지 −87.0%·자기탐지 0·CI 28곳 · v7.3.0 토너먼트 오탐 12→0·5,000파일 14.15초",
     "96.5% false positives of 22,562 → five engine bugs fixed, 171 rules on → findings −87.0%, self-detections 0, 28 CI gates"),
    ("archive-tools",
     "고문서 726건 빈칸 373자리 → 원문은 덮지 않고 후보·근거·신뢰도 가설 층, MCP 17도구 → 규칙 86종·A+ 100.0",
     "726 documents, 373 gaps → a hypothesis layer of candidates, evidence and confidence; 16 MCP tools → 86 rules, A+ 100.0"),
    ("FIU 특강",
     "온나라 영상회의 120분 → 53장 이미지 완결판·56쪽 스크립트·QR 포털 → 참석 50명·평가 81/100",
     "120 min on a government video conference → 53-slide offline edition, 56-page script, QR portal → 50 attendees, 81/100"),
]



# ── 1쪽 이력서 ────────────────────────────────────────────────
def build_onepage(path, en):
    d = Doc(path,
            "Song Chang-gi — Résumé" if en else "송창기 — 이력서",
            "2026-12-29 · 국가기록원 공식 경력·상훈 + 저서 특별전(15종 24권 2,446쪽 · 부크크 국문 5권·Amazon 영문 6권 판매 중) + AI 캐럴 12곡(AiM 차트 공개 출품) + 전시장 242점·AI 자격 3,584건 + 크롬 확장 2종 웹 스토어 공개(Zero-Leak v1.1.0 12.19·Korea Archive 43 v1.1.0 12.20) + NextSAST PR Guard v1.0.0 Edge 심사 중(12.20) + 논문 1호·에세이·기고문 원고 완성 + 대전국제AI영화제 《한 그릇 더》 출품(DIAIF2983)·OMNI: ERRATA ERRATA6155·에임무비 AA27-0006·AI 불씨 Track 2 v3·기록지기 3회차 + NEXMUSE 2027 접수·Dobogó 파운딩 신청·경남관광·한국벤처투자·부산 AI 영상 출품·SIADAFF 출품권 결제 + 매경 AladdinX 대기 접수 반영 · 12.17 밤 수치(MS Learn 256차 3,541·855·4,396 / 5,474,225 XP · kofiu 통합 690 · nextsast 171룰·1,579 · 툴킷 3.76.0) · 12.23 오후 NextSAST v7.3.0 토너먼트·가속(5,000파일 14.15초) · MCP 3종 토큰 −86.1% · Track B 작곡 키트 27편 270곡 · 새 책 3권 · 12.24~25 쉽패스트 AI 스타터 P1~P6 · MCP 레지스트리 3종 게시 · 음저협 270곡 제출 키트 · 전화 회화 코치 스토어 첫 게시 · harness.archives.ai.kr · korea-archive-mcp #544/#554 종결 · 12.25~26 타산지석 10대 에이전트 1~10호(10/10 라이브 · F1 0.980~0.981) · AiM MV 55편(36~55호 20편) · AiM 스튜디오 532곡·Vol.04 100곡 완주 · 《ONE CREDIT》 최종 마스터 · 성탄 시리즈 EP16 · Kyle Morning 위젯 · 12.28~29: 기록관 3D 360° 투어(Blender 4.5.9) · Firewall Map+ v5.0.0 · MusicFast · 「화면 밖」 EP01 · NextSAST 1,211→48건",
            "1")
    c, L = d.c, (lambda ko, e: e if en else ko)
    x0, xr = ML, ML + CW

    # 머리 — 왼쪽 이름, 오른쪽 흑백 프로필과 그 왼편 연락처
    d.text("RESUME · " + DATE_DOT, x0, d.y - 7, "MONO", 7, ACC, track=1.6)
    d.y -= 22
    d.text("Song Chang-gi" if en else "송창기", x0, d.y - 26, "SR", 30 if not en else 27, INK)
    d.y -= 32
    d.text("SONG CHANGGI", x0, d.y - 6, "MONO", 7, MUTED, track=3.2)

    d.photo(xr, TOP + 1, 64, 80)
    cx = xr - 64 - 12
    cy = TOP - 4
    for i, s in enumerate(["warpies@gmail.com", "github.com/changgi", "changgi.archives.ai.kr"]):
        d.rtext(s, cx, cy - i * 10, "MONO", 6.8, SOFT)
    d.rtext(L("국가기록원 기록관리교육센터", "National Archives of Korea"),
            cx, cy - 32, "KR", 6.8, MUTED)
    d.rtext(L("성남분원 · 인공지능 담당", "Seongnam · AI"),
            cx, cy - 41, "KR", 6.8, MUTED)

    d.y -= 24
    d.line(x0, d.y, xr, INK, 1.4)
    d.y -= 13

    # 신상 한 줄
    ident = L("국가기록원 기록관리교육센터 · 인공지능 담당 · 공업연구사  |  공직 9년 9개월 (2017.03.06~)  |  상훈·수상 6건",
              "National Archives of Korea · AI, Records Management Education Center · Senior Researcher  |  9 yrs 9 mo in public service  |  six awards and prizes")
    d.fit(ident, x0, d.y, CW)
    d.y -= 11.5
    d.fit(L("고려대 임베디드SW 석사 · 군산대 컴퓨터정보공학·영어영문학  |  前 한국저작권위원회 5급",
            "M.S. Korea University · B.S. Kunsan National University  |  Former Korea Copyright Commission"),
          x0, d.y, CW, "KR", (7.6, 7.2, 6.9, 6.6), SOFT)
    d.y -= 11 if en else 15

    intro = L("복잡한 규제·법규·내규와 대국민 절차를 체크리스트·화면·도구로 번역하고, 외부 SaaS를 쓸 수 없는 환경에서는 직접 만들어 개선해 온 실무자입니다. 국가기록원에서 9년 9개월 동안 전자기록 이관·해외기록 수집·전문교육을 맡았고, 지금은 그 기록을 AI가 읽고 인용할 수 있는 형태로 바꿉니다. 기획서 대신 지금 열리는 주소와 실측 수치로 증명합니다.",
              "I translate complex regulation, statutes, internal rules and public procedures into checklists, screens and tools — and where external SaaS is off limits, I build the tool myself. Nine years and nine months at the National Archives across transfer, overseas acquisition and training, now turning those records into what an AI can read and cite. Proven by live addresses and measured numbers, not by slides.")
    for ln in wrap(intro, "KR", 7.8, CW):
        d.text(ln, x0, d.y, "KR", 7.8, BODY)
        d.y -= 11.6
    d.y -= 3 if en else 6

    # 대표 프로젝트 4 — 30초 요약 (사고 과정 전문은 경력기술서 1-1)
    d.text(L("대표 프로젝트 4 — 30초 요약", "FOUR PROJECTS — 30-SECOND SUMMARY"), x0, d.y, "MONO", 6.6, ACC, track=1.0)
    d.rtext(L("사고 과정 — 경력기술서 1-1", "reasoning — career record 1-1"), xr, d.y, "MONO", 6.2, MUTED)
    d.y -= 9.6
    for idx, (nm, ko_s, en_s) in enumerate(REP_SHORT, 1):
        for ln in wrap(f"{idx:02d} {nm} — " + (en_s if en else ko_s), "KR", 6.9, CW):
            d.text(ln, x0, d.y, "KR", 6.9, BODY)
            d.y -= 8.8
    d.y -= 3 if en else 5

    # 지표 띠
    band_h = 34
    d.rect(x0, d.y - band_h, CW, band_h, fill=BAND)
    cell = CW / len(KPIS)
    for i, (ko, e, ko2, e2) in enumerate(KPIS):
        cx = x0 + cell * i + cell / 2
        big = ko if not en else e
        d.rtext(big, cx + sw(big, "SR", 13) / 2, d.y - 16, "SR", 13, ACC)
        lab = (ko2 if not en else e2)
        f, s = ("KR", 6.6)
        for ln in wrap(lab, f, s, cell - 10)[:1]:
            d.rtext(ln, cx + sw(ln, f, s) / 2, d.y - 26, f, s, MUTED)
    d.y -= band_h + (4 if en else 13)

    # AI 자격·수료 — 2026-12-09
    d.rect(x0, d.y - 2, CW, 0.7, fill=LINE)
    d.y -= 6 if en else 8
    d.text(L("AI 자격 · 수료 3,584건", "3,584 AI CREDENTIALS"), x0, d.y, "MONO", 6.4, ACC, track=1.0)
    d.rtext("2026.12.09–22", xr, d.y, "MONO", 6.2, MUTED)
    d.y -= 9
    for ln in wrap(CRED_KO if not en else CRED_EN, "KR", 6.9, CW):
        d.text(ln, x0, d.y, "KR", 6.9, BODY)
        d.y -= 9.2
    d.y -= 6 if en else 9

    # 직무경력 + 상훈
    colw = CW * 0.585
    ry = d.y
    d.text(L("경력", "Employment"), x0, ry, "SR", 11.5, INK)
    d.rtext(L("2003 — 현재", "2003 — now"), x0 + colw, ry, "MONO", 6.4, MUTED)
    ry -= 7
    d.line(x0, ry, x0 + colw, INK, 0.9)
    ry -= 10
    for (kd, ko_org, en_org, ko_role, en_role) in CAREER_SUMMARY:
        org = ko_org if not en else en_org
        role = ko_role if not en else en_role
        d.text(dd_fmt(kd, en), x0, ry, "MONO", 6.3, ACC if "현재" in kd or "now" in kd else MUTED)
        for ln in wrap(org, "KR-M", 7.4, colw - 96)[:2]:
            d.text(ln, x0 + 94, ry, "KR-M", 7.4, INK)
            ry -= 8.4
        if role:
            for ln in wrap(role, "KR", 6.5, colw - 96)[:2]:
                d.text(ln, x0 + 94, ry, "KR", 6.5, SOFT)
                ry -= 7.6
        ry -= 3
    ry -= 24
    d.text(L("논문 · 강연", "Papers & talks"), x0, ry, "SR", 10.5, INK)
    d.rtext(L("2012 — 2026", "2012 — 2026"), x0 + colw, ry, "MONO", 6.2, MUTED)
    ry -= 6
    d.line(x0, ry, x0 + colw, INK, 0.7)
    ry -= 9
    for ln in wrap(L("논문 1호 「Zero-Transmission Browser-Native AI Governance for Air-Gapped Financial and Public Institutions」 원고 완성(영문 5,220단어, arXiv cs.CY·KCI 투고 준비) · 석사학위논문 「Xen I/O 전달 개선을 통한 SSD 성능 향상」 (2013, 고려대, 49p, 최대 40.45% 향상) · 한국정보과학회 2012 논문 1편",
                     "Paper 1, “Zero-Transmission Browser-Native AI Governance for Air-Gapped Financial and Public Institutions”, complete (5,220 words, for an arXiv cs.CY preprint and KCI) · M.S. thesis on SSD I/O under Xen (Korea Univ., 2013, 49 pp., +40.45%) · KIISE 2012 paper"), "KR", 6.6, colw):
        d.text(ln, x0, ry, "KR", 6.6, SOFT)
        ry -= 7.4
    ry -= 2
    for ln in wrap(L("서울기록페어 초청 강연(2026.10.23) · 「기록융합 강연회」 5회 기획·운영 총괄(2024) · KoFIU 전 직원 특강(2026.12.21·50명) · 대전국제AI영화제 《한 그릇 더》 접수(DIAIF2983) · OMNI: ERRATA 《사진에 없는 사람》 접수(ERRATA6155) · 에임무비 《그 빛나는 기록》 제1화(AA27-0006) · AI 불씨 Track 2 v3 · 기록지기 3회차 · NEXMUSE 2027 《사라지지 않아》 접수(NEX-2027-000264) · Dobogó 파운딩 디렉터 신청(창기 스튜디오) · 경남관광·한국벤처투자·부산 AI 영상 출품(2026.12.13) · SIADAFF 출품권 결제 · 매경 AladdinX 대기 196번째",
                     "Seoul Records Fair lecture (23 Oct 2026) · records-convergence series, 5 sessions (2024) · KoFIU all-staff (21 Dec 2026, 50) · Daejeon International AI Film Festival entry DIAIF2983 · OMNI: ERRATA entry ERRATA6155 · Aim Movie episode 1 AA27-0006 · AI Spark Track 2 v3 · Archive Keeper, third submission · NEXMUSE 2027 entry NEX-2027-000264 · Dobogó founding-director application (Changgi Studio) · Gyeongnam, KVIC and Busan AI film entries (13 Dec 2026) · SIADAFF entry pass · Maeil AladdinX waitlist, 196th"), "KR", 6.6, colw):
        d.text(ln, x0, ry, "KR", 6.6, SOFT)
        ry -= 7.4
    left_end = ry

    # 오른쪽 — 상훈·학력·저서
    rx = x0 + colw + 26
    rw = xr - rx
    y2 = d.y
    d.text(L("상훈 · 수상", "Awards"), rx, y2, "SR", 11.5, INK)
    d.rtext("6", rx + rw, y2, "SR", 11.5, ACC)
    y2 -= 7
    d.line(rx, y2, rx + rw, INK, 0.9)
    y2 -= 11
    for (date, ko_a, en_a, ko_d, en_d) in AWARDS:
        d.text(date, rx, y2, "MONO", 6.3, ACC)
        y2 -= 9
        for ln in wrap(ko_a if not en else en_a, "KR-M", 7.4, rw)[:2]:
            d.text(ln, rx, y2, "KR-M", 7.4, INK)
            y2 -= 8.4
        for ln in wrap(ko_d if not en else en_d, "KR", 6.4, rw)[:2]:
            d.text(ln, rx, y2, "KR", 6.4, SOFT)
            y2 -= 7.4
        y2 -= 4
    y2 -= 1
    for ln in wrap(L(AWARDS_MORE_SHORT[0], AWARDS_MORE_SHORT[1]), "KR", 6.0, rw):
        d.text(ln, rx, y2, "KR", 6.0, MUTED)
        y2 -= 6.6
    y2 -= 8
    d.text(L("학력", "Education"), rx, y2, "SR", 11.5, INK)
    y2 -= 7
    d.line(rx, y2, rx + rw, INK, 0.9)
    y2 -= 11
    for ln in wrap(L("고려대 임베디드소프트웨어 석사(2013) · 군산대 컴퓨터정보공학·영어영문학 학사 · Tacoma CC 연수(2009)",
                     "M.S. Embedded Software, Korea University (2013) · B.S. Kunsan National University · Tacoma CC (2009)"), "KR", 6.6, rw):
        d.text(ln, rx, y2, "KR", 6.6, SOFT)
        y2 -= 7.6
    y2 -= 10
    d.text(L("저서 · 전시", "Books"), rx, y2, "SR", 11.5, INK)
    y2 -= 7
    d.line(rx, y2, rx + rw, INK, 0.9)
    y2 -= 11
    for ln in wrap(L("저서 15종 24권 2,446쪽(수록 11종 19권 1,712쪽 + 12.18 영문 신간 2종 113·385쪽) — 『AI, 300년 전의 일기를 펼치다』 외. 부크크 국문 5권 판매 중 · Amazon 영문 6권 판매 중 · AI 캐럴 12곡 · 온라인 특별전 books-exhibition.html",
                     "Fifteen titles, twenty-four volumes, 2,446 pages (11 titles in 19 volumes, 1,712 pages, plus two English titles of 18 December, 113 and 385 pages). Five Korean paperbacks at Bookk; six English titles on Amazon; 12 AI carols · books-exhibition.html"), "KR", 6.5, rw):
        d.text(ln, rx, y2, "KR", 6.5, SOFT)
        y2 -= 7.6
    right_end = y2

    d.y = min(left_end, right_end) - 12

    # 연도별 성과
    d.line(x0, d.y + 6, xr, HAIR, 0.6)
    d.y -= 8
    d.text(L("연도별 공직 성과", "Year by year"), x0, d.y, "SR", 12, INK)
    d.rtext(L("2023 — 2026 · 근무성적평가·교육실적 · 정량 지표만 (2020–2022 전문은 경력기술서)", "2023 — 2026 · appraisals and training records (2020–2022 in the career record)"),
            xr, d.y, "KR", 6.3, MUTED)
    d.y -= 14
    # 한 쪽 지면 — 최근 여섯 해만 싣고, 전문은 경력기술서 10항에 적는다.
    for rec in YEARS[:4]:
        d.ensure(28)
        d.text(rec["y"], x0, d.y, "SR", 10, ACC)
        d.text(rec["ko_t"] if not en else rec["en_t"], x0 + 30, d.y, "KR-M", 8.2, INK)
        d.rtext(rec["m"] if not en else rec["m_en"], xr, d.y, "MONO", 6.6, ACC)
        d.y -= 10.2
        body = (rec.get("short_ko") if not en else rec.get("short_en")) or " · ".join(rec["ko"] if not en else rec["en"])
        ysz, ystep = (7.0, 9.2) if not en else (6.9, 9.0)
        for ln in wrap(body, "KR", ysz, CW - 30):
            d.text(ln, x0 + 30, d.y, "KR", ysz, BODY)
            d.y -= ystep
        d.y -= 1.2
        d.line(x0 + 30, d.y + 1.2, xr, HAIR, 0.4)

    # 역량
    d.y -= 0
    d.text(L("보유 역량", "CAPABILITY"), x0, d.y, "MONO", 6.6, ACC, track=1.0)
    d.y -= 9 if en else 11
    for ln in wrap(SKILLS_KO if not en else SKILLS_EN, "KR", 7.0, CW):
        d.text(ln, x0, d.y, "KR", 7.0, BODY)
        d.y -= 8.4 if en else 9.2
    d.y -= 0
    d.text(L("공개 작업", "PUBLIC WORK"), x0, d.y, "MONO", 6.6, ACC, track=1.0)
    d.y -= 7 if en else 10
    for ln in wrap(WORKS_KO if not en else WORKS_EN, "KR", 6.9, CW):
        d.text(ln, x0, d.y, "KR", 6.9, SOFT)
        d.y -= 8.4 if en else 9.0
    d.y -= 0
    d.text(L("원칙", "PRINCIPLES"), x0, d.y, "MONO", 6.6, ACC, track=1.0)
    d.y -= 8.6 if en else 10
    for ln in wrap(PRINCIPLES_KO if not en else PRINCIPLES_EN, "KR", 7.0, CW):
        d.text(ln, x0, d.y, "KR", 7.0, MUTED)
        d.y -= 8.6 if en else 9.2

    # 검증 방식 띠 (자리가 남을 때만 — 영문판은 본문이 길어 띠 없이 꼬리로 끝난다)
    d.y -= 10
    vlines = wrap(L("라이브 주소 242곳 전수 PASS · 통합 검사 690 · 외부 전송 0B · 장애 복구 2일 · 문의 301→96 · 저서 15종 24권 2,446쪽",
                    "242 live addresses PASS · 690 checks (edge suites included) · 0 bytes out · outage 2 days · 301→96 enquiries · 2,446 pages"),
                  "KR", 7.4, CW - 100)
    bh = 20 + len(vlines) * 11
    if d.y - bh - 10 > BOTTOM + 14:
        d.rect(x0, d.y - bh, CW, bh, fill=BAND)
        d.text(L("검증 방식", "HOW IT IS CHECKED"), x0 + 12, d.y - 12, "KR-M", 7, ACC)
        for i, ln in enumerate(vlines):
            d.text(ln, x0 + 12, d.y - 24 - i * 11, "KR", 7.4, BODY)
        d.y -= bh + 8

    # 꼬리
    if d.y > BOTTOM + 14:
        d.line(x0, BOTTOM + 12, xr, HAIR, 0.6)
    d.rtext(L("송창기 · 이력서 " + DATE_DOT + " · 수치는 국가기록원 인사·성과 기록과 " + DATE_WORD + " 라이브 실측값",
              "Song Chang-gi · résumé, " + DATE_WORD + " · figures from National Archives records and live measurements"),
            xr, BOTTOM + 2, "KR", 6.2, MUTED)
    d.finish()
    return d


CTX = {
    "2026": ("범정부 AI 전환(AX)이 교육과정에도 걸린 해 — 전문교육 19개 가운데 AI를 정면으로 다루는 과정을 새로 짜야 했습니다.",
             "The year central-government AI transformation reached the curriculum; the training catalogue needed courses that face AI directly."),
    "2025": ("국정자원 화재로 정부 시스템 다수가 멈춘 해. 교육훈련시스템은 복구 우선순위 3등급으로 밀려 있었습니다.",
             "The year a fire at the government data centre stopped many systems; the training system sat in the third, lowest recovery tier."),
    "2024": ("집합교육이 돌아오고 같은 문의가 반복되던 해 — 운영 자동화와 새 실습 과정이 필요했습니다.",
             "In-person training returned and the same questions kept arriving — operations needed automating and a new lab course."),
    "2023": ("해외수집 20여 년치를 한 번에 정리해야 했고, 특수기록과로 자리를 옮긴 해.",
             "Two decades of overseas acquisitions had to be accounted for at once; the year I moved to the special records division."),
    "2022": ("해외기록 수집과 특수유형 기록물 정리가 같은 해에 걸려 있었습니다.",
             "Overseas acquisition and the arrangement of special-format records fell in the same year."),
    "2021": ("전자기록 이관이 폐쇄망 기관까지 넓어진 해 — 매체 반입과 검증을 현장에서 함께 해야 했습니다.",
             "Electronic records transfer reached air-gapped bodies; media intake and verification had to run on site."),
    "2020": ("101개 기관의 전자기록물을 한 해에 이관해야 했던 해.",
             "101 institutions had to move their electronic records within a single year."),
}


def build_career(path, en):
    d = Doc(path,
            "Song Chang-gi — Career Record" if en else "송창기 — 경력기술서",
            "2026-12-29 · 국가기록원 공식 경력·상훈·성과 + 저서 특별전(15종 24권 2,446쪽 · 부크크 국문 5권·Amazon 영문 6권 판매 중) + AI 캐럴 12곡(AiM 차트 공개 출품) + 전시장 242점·AI 자격 3,584건 + 크롬 확장 2종 웹 스토어 공개(Zero-Leak v1.1.0 12.19·Korea Archive 43 v1.1.0 12.20) + NextSAST PR Guard v1.0.0 Edge 심사 중(12.20) + 논문 1호·에세이·기고문 원고 완성 + 대전국제AI영화제 《한 그릇 더》 출품(DIAIF2983)·OMNI: ERRATA ERRATA6155·에임무비 AA27-0006·AI 불씨 Track 2 v3·기록지기 3회차 + NEXMUSE 2027 접수·Dobogó 파운딩 신청·경남관광·한국벤처투자·부산 AI 영상 출품·SIADAFF 출품권 결제 + 학술·강연·보도·공모 기록 반영 · 12.23 오후 NextSAST v7.3.0 토너먼트·가속(5,000파일 14.15초) · MCP 3종 토큰 −86.1% · Track B 작곡 키트 27편 270곡 · 새 책 3권 · 12.24~25 쉽패스트 AI 스타터 P1~P6 · MCP 레지스트리 3종 게시 · 음저협 270곡 제출 키트 · 전화 회화 코치 스토어 첫 게시 · harness.archives.ai.kr · korea-archive-mcp #544/#554 종결 · 12.25~26 타산지석 10대 에이전트 1~10호(10/10 라이브 · F1 0.980~0.981) · AiM MV 55편(36~55호 20편) · AiM 스튜디오 532곡·Vol.04 100곡 완주 · 《ONE CREDIT》 최종 마스터 · 성탄 시리즈 EP16 · Kyle Morning 위젯 · 12.28~29: 기록관 3D 360° 투어(Blender 4.5.9) · Firewall Map+ v5.0.0 · MusicFast · 「화면 밖」 EP01 · NextSAST 1,211→48건",
            "career")
    L = lambda ko, e: e if en else ko
    x0, xr = ML, ML + CW
    tw = CW - 86                       # 흑백 프로필이 앉을 오른쪽 폭을 비워 둔다
    x1 = x0 + tw

    # 표제
    d.text("CAREER RECORD · " + DATE_DOT, x0, TOP - 7, "MONO", 7, ACC, track=1.6)
    d.y = TOP - 30
    d.text("Career Record" if en else "경력기술서", x0, d.y, "SR", 24, INK)
    d.y -= 13
    d.text(L("국가기록원 공업연구사 · 2017.03.06 — 현재 · 전체 경력 2003 — 현재",
             "Senior Researcher, National Archives of Korea · Mar 2017 — now · career since 2003"),
           x0, d.y, "KR", 8, SOFT)
    d.y -= 8
    d.line(x0, d.y, xr, INK, 1.2)
    d.y -= 16

    # 흑백 프로필
    d.photo(xr, TOP + 1, 70, 87.5)
    d.rtext(L("성남분원 · 2026.12", "Seongnam · Dec 2026"), xr, TOP - 95, "KR", 6.2, MUTED)

    # 인적 사항
    rows = [
        (L("성명", "Name"), "송창기 · Song Chang-gi (@songchanggi9)"),
        (L("소속·직위", "Position"), L("국가기록원 기록서비스부 기록관리교육센터 · 인공지능 담당 · 공업연구사 · 경기 성남(성남분원)",
                                    "National Archives of Korea, Records Service Bureau, Records Management Education Center — AI · Senior Researcher · Seongnam")),
        (L("공직 기간", "Service"), L("2017.03.06 — 현재 · 9년 9개월 (공업연구사)",
                                    "6 Mar 2017 — now · 9 years 9 months")),
        (L("상훈·수상", "Awards"), L("행정안전부 장관표창(2022) · NIA 우수상(2021) · 그 밖에 4건 — 2026 바이브 코딩 페스타 아차상 · 2013 논문상 · 2011 서울시장상 · 2009 튜터상",
                              "Minister's commendation (2022) · NIA award (2021) · four more, 2009–2026 (see 3)")),
        (L("학력", "Education"), L("고려대 임베디드소프트웨어 석사(2013) · 군산대 컴퓨터정보공학·영어영문학 학사 · Tacoma CC 연수(2009)",
                                 "M.S. Embedded Software, Korea University (2013) · B.S. Kunsan National University · Tacoma Community College (2009)")),
        (L("논문", "Papers"), L("석사학위논문(2013, 고려대) · 한국정보과학회 2012 한국컴퓨터종합학술대회 1편",
                              "M.S. thesis (Korea University, 2013) · one KIISE 2012 conference paper")),
        (L("연락", "Contact"), "warpies@gmail.com · github.com/changgi · changgi.archives.ai.kr"),
    ]
    for k, v in rows:
        lines = wrap(v, "KR", 8.2, tw - 88)
        h = max(12, 10 + 9.8 * (len(lines) - 1))
        d.ensure(h)
        d.line(x0, d.y + 3, x1, HAIR, 0.5)
        d.text(k, x0, d.y - 6, "KR-M", 7.6, ACC)
        for i, ln in enumerate(lines):
            d.text(ln, x0 + 88, d.y - 6 - i * 9.8, "KR", 8.2, INK)
        d.y -= h + 3
    d.line(x0, d.y + 3, x1, HAIR, 0.5)
    d.y -= 14

    # 1. 요약
    d.text(L("1. 한 줄 요약", "1. In one paragraph"), x0, d.y, "SR", 11, INK)
    d.y -= 13
    summ = L("복잡한 규제·법규·내규와 대국민 절차를 체크리스트·화면·도구로 번역하고, 외부 SaaS를 쓸 수 없는 환경에서는 직접 만들어 개선해 온 실무자입니다. "
             "전자기록 이관과 해외기록 수집·정리로 9년을 보낸 기록관리 공무원이, 지금은 같은 기록을 AI가 읽고 인용할 수 있는 도구로 바꿉니다. "
             "장애 복구와 운영 자동화는 자체 스크립트로 해결해 왔고(3등급 시스템 2일 복구, 문의 301건→96건), 교육은 수료 인원과 만족도로, 도구는 회귀 시험과 라이브 주소로 검증합니다.",
             "I translate complex regulation, statutes, internal rules and public procedures into checklists, screens and tools — and where external SaaS is off limits, I build the tool myself. "
             "A records officer with nine years in electronic records transfer and overseas acquisition, now turning the same records into tools an AI can read and cite. "
             "Outages and routine work were solved with scripts written in-house (a third-tier system back in two days; 301 enquiries down to 96); training is measured by completions and satisfaction, tools by regression tests and live addresses.")
    for ln in wrap(summ, "KR", 8.4, CW):
        d.text(ln, x0, d.y, "KR", 8.4, BODY)
        d.y -= 12.4
    d.y -= 8

    # 1-1. 대표 프로젝트 4 — 30초 요약 + 사고 과정
    d.ensure(70)
    d.text(L("1-1. 대표 프로젝트 4 — 30초 요약과 사고 과정", "1-1. Four projects — 30-second summary and the reasoning"), x0, d.y, "SR", 11, INK)
    d.rtext(L("카카오뱅크 영입 언박싱 기준", "per the KakaoBank hiring notes"), xr, d.y, "KR", 6.2, MUTED)
    d.y -= 6
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 10
    for ln in wrap(L("프로젝트마다 ① 30초 요약(문제·액션·성과)을 먼저 두고, ② 문제 현상 정의 → 원인 후보와 핵심 원인 판단 근거 → 해결책 선택 이유 → 결과 모니터링·검증 지표를 이어 적었습니다. 숫자는 각 프로젝트의 기준일 실측값입니다.",
                     "Each project opens with a 30-second summary (problem, action, result), then the reasoning: defining the symptom, the candidate causes and the evidence for the one judged central, why this option was chosen, and how the result was monitored. Figures are measured on the date shown."), "KR", 7.2, CW):
        d.text(ln, x0, d.y, "KR", 7.2, MUTED)
        d.y -= 9.0
    d.y -= 5

    SUMLAB_KO = ("문제", "액션", "성과")
    SUMLAB_EN = ("Problem", "Action", "Result")
    for ci, c in enumerate(REP_CASES, 1):
        name = c["name"] if not en else c.get("en_name", c["name"])
        tag = c["en_tag"] if en else c["ko_tag"]
        line = c["en_line"] if en else c["ko_line"]
        summ = c["en_sum"] if en else c["ko_sum"]
        steps = c["en_steps"] if en else c["ko_steps"]
        note = c["en_note"] if en else c["ko_note"]
        d.ensure(104)
        d.text("%02d" % ci, x0, d.y, "MONO", 7.6, ACC)
        d.text(name, x0 + 20, d.y, "SR", 11.2, INK)
        d.rtext(tag, xr, d.y, "KR", 6.2, MUTED)
        d.y -= 10.5
        for ln in wrap(line, "KR", 8.3, CW - 20):
            d.text(ln, x0 + 20, d.y, "KR-M", 8.3, INK)
            d.y -= 10.2
        d.y -= 2
        d.ensure(24)
        d.text(L("30초 요약", "30-second summary"), x0 + 20, d.y, "KR-M", 7.4, ACC)
        d.y -= 9.8
        for li, tv in enumerate(summ):
            lab = (SUMLAB_EN if en else SUMLAB_KO)[li]
            lines = wrap(tv, "KR", 7.3, CW - 78)
            d.ensure(9 + 9.2 * len(lines))
            d.text(lab, x0 + 20, d.y, "KR-M", 7.3, ACC)
            for ln in lines:
                d.text(ln, x0 + 78, d.y, "KR", 7.3, BODY)
                d.y -= 9.2
        d.y -= 2
        d.ensure(24)
        d.text(L("사고 과정", "Reasoning"), x0 + 20, d.y, "KR-M", 7.4, ACC)
        d.y -= 9.8
        for si, (head, tv) in enumerate(steps, 1):
            head_txt = ("①②③④"[si - 1] + " " if not en else "%d. " % si) + head
            lines = wrap(tv, "KR", 7.3, CW - 78)
            d.ensure(10 + 9.2 * len(lines))
            d.text(head_txt, x0 + 20, d.y, "KR-M", 7.3, INK)
            d.y -= 9.4
            for ln in lines:
                d.text(ln, x0 + 78, d.y, "KR", 7.3, BODY)
                d.y -= 9.2
        d.y -= 1.5
        for ln in wrap(note, "KR", 7.1, CW - 20):
            d.ensure(8.8)
            d.text(ln, x0 + 20, d.y, "KR", 7.1, MUTED)
            d.y -= 8.9
        d.y -= 3
        d.line(x0, d.y, xr, HAIR, 0.5)
        d.y -= 10

    # 2. 직무경력
    d.text(L("2. 국가기록원 직무경력 — 여덟 자리", "2. Service record at the National Archives — eight postings"), x0, d.y, "SR", 11, INK)
    d.y -= 6
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 11
    for (kk, kd, ed, ko_dep, en_dep, ko_role, en_role) in TIMELINE:
        dep = ko_dep if not en else en_dep
        role = (ko_role if not en else en_role) or ""
        dep_lines = wrap(dep, "KR-M", 8.2, CW - 118)
        role_lines = wrap(role, "KR", 7.4, CW - 118) if role else []
        h = max(12, 10.4 * (len(dep_lines) + len(role_lines)))
        d.ensure(h + 2)
        d.text(dd_fmt(kd, en), x0, d.y - 5, "MONO", 6.8, ACC if ("현재" in kd or "now" in kd) else MUTED)
        yy = d.y - 5
        for ln in dep_lines:
            d.text(ln, x0 + 112, yy, "KR-M", 8.2, INK)
            yy -= 10.4
        for ln in role_lines:
            d.text(ln, x0 + 112, yy, "KR", 7.4, SOFT)
            yy -= 10.4
        d.y = min(yy, d.y - h) - 2.0
    d.y -= 3

    # 3. 상훈
    d.y -= 7
    d.ensure(78)
    d.text(L("3. 상훈", "3. Awards"), x0, d.y, "SR", 11, INK)
    d.y -= 6
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 11
    for (date, ko_a, en_a, ko_d, en_d) in AWARDS:
        a = ko_a if not en else en_a
        dd = ko_d if not en else en_d
        d.ensure(46)
        d.text(date, x0, d.y - 5, "MONO", 7.1, ACC)
        d.text(a, x0 + 74, d.y - 5, "KR-M", 8.6, INK)
        d.y -= 12
        for ln in wrap(dd, "KR", 7.6, CW - 74):
            d.text(ln, x0 + 74, d.y - 3, "KR", 7.6, SOFT)
            d.y -= 9.8
        d.y -= 2.5
    d.y -= 1
    for ln in wrap(L(AWARDS_MORE[0], AWARDS_MORE[1]), "KR", 7.2, CW):
        d.ensure(10)
        d.text(ln, x0, d.y, "KR", 7.2, MUTED)
        d.y -= 9.4
    d.y -= 2

    # 4. 한눈에 보는 숫자
    d.y -= 9
    d.ensure(84)
    d.text(L("4. 한눈에 보는 숫자", "4. The numbers at a glance"), x0, d.y, "SR", 11, INK)
    d.rtext(L(DATE_WORD + " 실측·공식 기록만", "measurements and official records, " + DATE_WORD),
            xr, d.y, "MONO", 6.2, MUTED)
    d.y -= 6
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 12
    band_h = 32
    d.rect(x0, d.y - band_h, CW, band_h, fill=BAND)
    cell = CW / len(KPIS)
    for i, (ko, e, ko2, e2) in enumerate(KPIS):
        cx = x0 + cell * i + cell / 2
        big = ko if not en else e
        d.rtext(big, cx + sw(big, "SR", 12.5) / 2, d.y - 14, "SR", 12.5, ACC)
        lab = ko2 if not en else e2
        for ln in wrap(lab, "KR", 6.4, cell - 8)[:1]:
            d.rtext(ln, cx + sw(ln, "KR", 6.4) / 2, d.y - 24, "KR", 6.4, MUTED)
    d.y -= band_h + 12

    # 5. 역량 · 원칙 (1쪽)
    d.y -= 9
    d.ensure(120)
    d.text(L("5. 보유 역량 · 일하는 원칙", "5. Capability and principles"), x0, d.y, "SR", 11, INK)
    d.rtext(L("기록관리 도메인 + 개발", "records domain + engineering"), xr, d.y, "MONO", 6.2, MUTED)
    d.y -= 6
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 12
    for ln in wrap(SKILLS_KO if not en else SKILLS_EN, "KR", 7.8, CW):
        d.text(ln, x0, d.y, "KR", 7.8, BODY)
        d.y -= 11
    d.y -= 3
    for ln in wrap(PRINCIPLES_KO if not en else PRINCIPLES_EN, "KR", 7.8, CW):
        d.text(ln, x0, d.y, "KR", 7.8, SOFT)
        d.y -= 11
    d.y -= 3
    for ln in wrap(WORKS_KO if not en else WORKS_EN, "KR", 7.8, CW):
        d.text(ln, x0, d.y, "KR", 7.8, SOFT)
        d.y -= 11
    d.y -= 6

    # 1쪽 마무리 띠 — 검증 방식
    band_lines = wrap(L("라이브 242곳 전수 PASS · 통합 검사 690 · 외부 전송 0B · 장애 복구 2일 · 문의 301→96 · 2026-12-20 실측",
                        "242 live addresses PASS · 690 checks (edge suites included) · 0B out · restored in 2 days · 301→96 · measured " + DATE_WORD),
                      "KR", 7.6, CW - 92)[:2]
    bh = 20 + len(band_lines) * 11
    by = BOTTOM + 6
    y0 = by if d.y - 10 > by + bh else max(by, d.y - bh - 4)   # 자리가 모자라면 본문 아래로 붙인다
    if d.y - 4 >= y0 + bh:
        d.rect(x0, y0, CW, bh, fill=BAND)
        d.text(L("검증 방식", "HOW IT IS CHECKED"), x0 + 12, y0 + bh - 13, "KR-M", 7.2, ACC)
        for i, ln in enumerate(band_lines):
            d.text(ln, x0 + 12, y0 + bh - 26 - i * 11, "KR", 7.6, BODY)
    d.break_page()

    # 6. 전체 경력
    d.text(L("6. 전체 경력 — 2003년부터", "6. Employment history — since 2003"), x0, d.y, "SR", 12, INK)
    d.y -= 6
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 10
    for (date, ko_org, en_org, ko_role, en_role) in CAREER_ALL:
        org = ko_org if not en else en_org
        role = ko_role if not en else en_role
        org_lines = wrap(org, "KR-M", 8.2, CW - 172)
        role_lines = wrap(role, "KR", 7.4, CW - 172) if role else []
        h = max(12, 10.4 * (len(org_lines) + len(role_lines)))
        d.ensure(h + 2)
        d.text(dd_fmt(date, en), x0, d.y - 5, "MONO", 6.8, ACC if "현재" in date or "now" in date else MUTED)
        yy = d.y - 5
        for ln in org_lines:
            d.text(ln, x0 + 170, yy, "KR-M", 8.2, INK)
            yy -= 10.4
        for ln in role_lines:
            d.text(ln, x0 + 170, yy, "KR", 7.4, SOFT)
            yy -= 10.4
        d.y = min(yy, d.y - h) - 2.0
    d.y -= 6

    # 7. 학력 · 논문
    d.ensure(70)
    d.text(L("7. 학력 · 논문", "7. Education and papers"), x0, d.y, "SR", 12, INK)
    d.y -= 6
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 10
    for (date, ko_t, en_t, ko_d, en_d, links) in EDUCATION:
        t = ko_t if not en else en_t
        dd = ko_d if not en else en_d
        t_lines = wrap(t, "KR-M", 8.2, CW - 96)
        d_lines = wrap(dd, "KR", 7.4, CW - 96) if dd else []
        link_txt = " · ".join(link_label(lb, _u, en) for (lb, _u) in links)
        l_lines = wrap(link_txt, "KR", 7.2, CW - 96) if links else []
        h = 11 + 10.4 * len(t_lines) + 10 * len(d_lines) + 9 * len(l_lines)
        d.ensure(h + 2)
        d.text(date, x0, d.y - 5, "MONO", 6.6, ACC)
        yy = d.y - 5
        for ln in t_lines:
            d.text(ln, x0 + 92, yy, "KR-M", 8.2, INK)
            yy -= 10.4
        for ln in d_lines:
            d.text(ln, x0 + 92, yy, "KR", 7.4, SOFT)
            yy -= 10
        for ln in l_lines:
            d.text(ln, x0 + 92, yy, "KR", 7.2, ACC)
            yy -= 9
        d.y = min(yy, d.y - h) - 1.6
    d.y -= 4

    # 8. 강연 · 언론 · 공모 · 사업 운영
    d.ensure(80)
    d.text(L("8. 강연 · 언론 · 공모 · 사업 운영", "8. Talks, press, submissions and programmes"), x0, d.y, "SR", 12, INK)
    d.y -= 6
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 10
    for (date, ko_t, en_t, ko_d, en_d, links) in PRESS_ALL:
        t = ko_t if not en else en_t
        dd = ko_d if not en else en_d
        t_lines = wrap(t, "KR-M", 8.2, CW - 96)
        d_lines = wrap(dd, "KR", 7.4, CW - 96)
        link_txt = " · ".join(link_label(lb, _u, en) for (lb, _u) in links)
        l_lines = wrap(link_txt, "KR", 7.2, CW - 96) if links else []
        h = 11 + 10.4 * len(t_lines) + 10 * len(d_lines) + 9 * len(l_lines)
        d.ensure(h + 1.8)
        d.text(date, x0, d.y - 5, "MONO", 6.6, ACC)
        yy = d.y - 5
        for ln in t_lines:
            d.text(ln, x0 + 92, yy, "KR-M", 8.2, INK)
            yy -= 10.4
        for ln in d_lines:
            d.text(ln, x0 + 92, yy, "KR", 7.4, SOFT)
            yy -= 10
        for ln in l_lines:
            d.text(ln, x0 + 92, yy, "KR", 7.2, ACC)
            yy -= 9
        d.y = min(yy, d.y - h) - 1.4
    d.y -= 3

    # 9. 저서 · 특별전
    d.y -= 8
    d.ensure(150)
    d.text(L("9. 저서 · 특별전 — 열다섯 종, 스물네 권 2,446쪽", "9. Books and exhibition — fifteen titles, twenty-four volumes, 2,446 pages"),
           x0, d.y, "SR", 12, INK)
    d.rtext(L("2026.12 집필·조판", "written Dec 2026"), xr, d.y, "MONO", 6.0, MUTED)
    d.y -= 6
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 12
    for i, (ko_t, en_t, ko_d, en_d, pp) in enumerate(BOOKS, 1):
        t = ko_t if not en else en_t
        dd = ko_d if not en else en_d
        t_lines = wrap(t, "KR-M", 8.2, CW - 200)
        d_lines = wrap(dd, "KR", 7.2, CW - 200)
        h = 11 + 10.4 * len(t_lines) + 9.6 * len(d_lines)
        d.ensure(h + 2)
        d.text("%02d" % i, x0, d.y - 5, "MONO", 6.8, MUTED)
        yy = d.y - 5
        for ln in t_lines:
            d.text(ln, x0 + 24, yy, "KR-M", 8.2, INK)
            yy -= 10.4
        for ln in d_lines:
            d.text(ln, x0 + 24, yy, "KR", 7.2, SOFT)
            yy -= 9.6
        d.rtext(pp, xr, d.y - 5, "MONO", 6.4, ACC)
        d.y = min(yy, d.y - h) - 2.2
    d.y -= 2
    for ln in wrap(L("판매 중 — 부크크 국문 5권, Amazon KDP 영문 6권(앞의 네 권 ASIN B0HVBTM4DJ·B0HVBWFRCX·B0HW1LPJ6B·B0HW1FMMY9 · 12.18 신간 B0HWQGT12T·B0HWR9HJRM). 12.20 KDP 영어판 2종 In review(MCP in the Real World $5.99 A33MQ96N27ZQOW · What the Season Left Behind $2.99 A28MSV5QP1YNRC). 시집 1종과 신간 포함 15종 24권 2,446쪽(12.23 오후 세 권: 『숫자로 증명하는 성능 최적화』 부크크 전자책 742553 심사요청 10,900원 · Measuring & Scaling AI Agents and MCP Servers 8R10B5DTJYJ $12.99 In review · Ship Your Extension to Chrome, Edge & Firefox ISBN 979-8-1559-4021-0 $8.99 출간 · 12.25 신간 4종: 『같은 탐지, 25배 빠른 코어』 A5 77쪽 · Same Findings, 25× Faster 6×9 in 74쪽 · 『같은 응답, 81배 빠른 기동』 A5 96쪽 · Same Answers, 81× Faster to Start 6×9 in 97쪽, epubcheck 0/0/0/0, 부크크·KDP 등록 대기). AI 캐럴 12곡(AiM 차트 공개 출품). 특별전 changgi.archives.ai.kr/books-exhibition.html",
                     "On sale — five Korean paperbacks through Bookk and six English titles on Amazon KDP (ASIN B0HVBTM4DJ, B0HVBWFRCX, B0HW1LPJ6B, B0HW1FMMY9; 18 December titles B0HWQGT12T, B0HWR9HJRM); two more English editions in review since 20 December (MCP in the Real World $5.99 A33MQ96N27ZQOW; What the Season Left Behind $2.99 A28MSV5QP1YNRC). Fifteen titles, twenty-four volumes, 2,446 pages; twelve AI carols. Exhibition: changgi.archives.ai.kr/books-exhibition.html"),
                   "KR", 6.9, CW - 24):
        d.ensure(10)
        d.text(ln, x0 + 24, d.y, "KR", 6.9, MUTED)
        d.y -= 9.2
    d.y -= 8

    # 10. 연구 · 집필 — 논문 1호 · 에세이 1호 · 기고문 1호 · 차기 저서
    d.y -= 6
    d.ensure(130)
    d.text(L("10. 연구 · 집필 — 논문 1호 · 에세이 · 기고문 · 차기 저서",
             "10. Research and writing — paper, essay, op-ed, next book"),
           x0, d.y, "SR", 12, INK)
    d.rtext(L("2026.12.15 원고 완성 · 투고 전", "drafts complete 15 Dec 2026 · not submitted"), xr, d.y, "MONO", 6.0, MUTED)
    d.y -= 6
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 12
    for (lab_k, lab_e, t_k, t_e, d_k, d_e) in RESEARCH:
        lab = lab_k if not en else lab_e
        t = t_k if not en else t_e
        dd = d_k if not en else d_e
        t_lines = wrap(t, "KR-M", 7.9, CW - 104)
        d_lines = wrap(dd, "KR", 7.1, CW - 104)
        h = 10 + 10.0 * len(t_lines) + 9.4 * len(d_lines)
        d.ensure(h + 2)
        d.text(lab, x0, d.y - 5, "MONO", 6.4, ACC)
        yy = d.y - 5
        for ln in t_lines:
            d.text(ln, x0 + 52, yy, "KR-M", 7.9, INK)
            yy -= 10.0
        for ln in d_lines:
            d.text(ln, x0 + 52, yy, "KR", 7.1, SOFT)
            yy -= 9.4
        d.y = min(yy, d.y - h) - 2.4
    d.y -= 8

    # 11. AI 자격·수료
    d.y -= 6
    d.ensure(150)
    d.text(L("11. AI 자격·수료 — 2026-12-09~22, 3,584건", "11. AI credentials — 3,584, 9–22 December 2026"), x0, d.y, "SR", 13, INK)
    d.rtext(L("본인 명의 · 8기관 무료 + Coursera Plus", "own name · 8 free + Coursera Plus"), xr, d.y, "MONO", 6.3, MUTED)
    d.y -= 8
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 12
    for (prov, n, what, ev) in (CRED_TABLE_EN if en else CRED_TABLE):
        d.ensure(18)
        d.text(prov, x0, d.y, "KR-M", 8.0, INK)
        d.text(n, x0 + 92, d.y, "SR", 10, ACC)
        d.rtext(ev, xr, d.y, "MONO", 6.2, MUTED)
        d.y -= 9
        lines = wrap(what, "KR", 7.2, CW - 92)
        for ln in lines:
            d.text(ln, x0 + 92, d.y, "KR", 7.2, SOFT)
            d.y -= 8.4
        d.y -= 3
    for ln in wrap(L("공개 검증 주소는 OpenAI(oaiacademy.credential.net) · Anthropic(academy.claude.com) · Google(skills.google) · Kaggle(kaggle.com/learn/certification/changgisong) · Coursera(coursera.org/account/accomplishments/verify) · Credly(credly.com/users/chang-gi-song) · Microsoft Learn(learn.microsoft.com/ko-kr/users/changgisong-2033) 일곱 곳이며, AWS Skill Builder는 계정 로그인 화면에서, Hugging Face는 발급된 인증서 PDF로 확인합니다.",
                     "Seven publish a public verification address — OpenAI, Anthropic, Google, Kaggle, Coursera, Credly and Microsoft Learn — while AWS Skill Builder is confirmed from the signed-in screen and Hugging Face from the issued certificate PDF."), "KR", 6.8, CW):
        d.ensure(8)
        d.text(ln, x0, d.y, "KR", 6.8, MUTED)
        d.y -= 8.6
    d.y -= 8

    # 10. 연도별 성과
    d.ensure(40)
    d.text(L("12. 연도별 주요 성과", "12. Year by year"), x0, d.y, "SR", 13, INK)
    d.rtext(L("근무성적평가·교육 운영실적 · 2020 — 2026", "Appraisals and training records · 2020 — 2026"), xr, d.y, "MONO", 6.4, MUTED)
    d.y -= 7
    d.line(x0, d.y, xr, INK, 0.9)
    d.y -= 12
    for rec in YEARS:
        title = rec["ko_t"] if not en else rec["en_t"]
        ctx = CTX[rec["y"]][0 if not en else 1]
        ctx_lines = wrap(ctx, "KR", 7.4, CW - 34)
        bul = rec["ko"] if not en else rec["en"]
        bsz, bstep = (7.4, 10.3) if not en else (7.2, 9.9)
        bul_lines = []
        for b in bul:
            bul_lines += [("•" if i == 0 else "", x) for i, x in enumerate(wrap(b, "KR", bsz, CW - 46))]
        h = 20 + 10.6 * len(ctx_lines) + bstep * len(bul_lines) + 14
        d.ensure(h)
        d.rect(x0, d.y - 13, 30, 14, fill=BAND)
        d.text(rec["y"], x0 + 5, d.y - 9.4, "SR", 8.5, ACC)
        d.text(title, x0 + 38, d.y - 9.4, "KR-M", 9, INK)
        d.y -= 20
        for ln in ctx_lines:
            d.text(ln, x0, d.y, "KR", 7.4, SOFT)
            d.y -= 10.6
        d.y -= 1
        for mark, ln in bul_lines:
            if mark:
                d.text(mark, x0 + 2, d.y, "KR", bsz, ACC)
            d.text(ln, x0 + 12, d.y, "KR", bsz, BODY)
            d.y -= bstep
        d.rtext(L("지표  ", "Key figures  ") + (rec["m"] if not en else rec["m_en"]), xr, d.y, "MONO", 6.6, ACC)
        d.y -= 5
        d.line(x0, d.y + 3, xr, HAIR, 0.5)

    # 11. 지금 만드는 것
    d.y -= 8
    d.ensure(80)
    d.text(L("13. 지금 만드는 것 — 공개 작업 242점 전수 검증 · 12.24~29 추가분", "13. Current work — 242 public pieces, and the 24–29 Dec additions"),
           x0, d.y, "SR", 11, INK)
    d.y -= 4
    d.line(x0, d.y, xr, INK, 0.8)
    d.y -= 8
    NOW = [
        ("voice-aml-desk", L("특금법 음성 상담 에이전트 — 실통화 3회 · 원문 0자 · pytest 178 · 2분 20초 데모", "AML voice agent — three real calls, 0 characters stored, 178 tests, a 2 min 20 s demo"), "twilio-voice-law-agent.onrender.com"),
        ("aim-christmas-carols", L("크리스마스 캐럴 12곡 — 12장르 공개 출품 · 국악 99위", "Twelve Christmas carols — twelve genres, published; 99th on the gugak chart"), "aimchart.co.kr"),
        ("zero-leak-ai-guard", L("AI 입력창 민감정보 차단 크롬 확장 — 13종 · 0B · 단위 116·E2E 35 · 12.19 스토어 공개", "Chrome extension guarding AI prompts — 13 detectors, 0 B, 116+35 tests, live 19 Dec"), "changgi.archives.ai.kr/zero-leak"),
        ("archive-tools", L("고문서 조사 MCP — 문서 726건·소장처 131곳 · 도구 17종", "old-document research MCP — 726 documents, 131 collections, 17 tools"),
         "archive-tools-web.archives.ai.kr"),
        ("kofiu-harness", L("0바이트 AI 업무 하네스 — 통합 검사 690(엣지 포함 · 깨끗한 클론 565) · 기관 프리셋 4종 · 외부 전송 0B · 로컬 sLLM", "zero-byte AI harness — 690 checks, four agency presets, 0 B out, local sLLM"),
         "kofiu.archives.ai.kr/harness"),
        ("korea-archive-mcp", L("공공 기록 통합검색 MCP — 8개국 43채널 · 도구 20종 · 골든 180/180 · #544/#554 종결(12.25)", "records MCP — 43 channels, 20 tools, golden 180/180 · #544/#554 closed (25 Dec)"),
         "korea.archives.ai.kr"),
        ("shipfast-ai", L("쉽패스트 AI SaaS 스타터 P1~P6 — RLS 8테이블·정책 21 · Polar 3상품 서명 웹훅 · Vitest 203/203 · NextSAST 6→0", "ShipFast AI SaaS starter P1–P6 — 8 RLS tables, Polar webhook, Vitest 203/203, NextSAST 6→0"),
         "shipfast-ai-nine.vercel.app"),
        (L("12.24~25", "24–25 Dec"), L("MCP 3종 레지스트리 게시 · 음저협 270곡 키트(봉인 270/270) · 「전화 회화 코치」 스토어 첫 게시 · harness.archives.ai.kr", "three MCPs in the official registry · KOMCA kit for 270 songs · Phone Coach on the mini-app store · harness.archives.ai.kr"), ""),
        (L("타산지석 10대", "Ten cascade agents"), L("LangChain 해커톤 총평 반영 10개 — 10/10 GitHub Pages 라이브 · F1 0.981 · lint 100.0 · 시험 42~90건", "ten agents from the LangChain hackathon review — 10/10 live, F1 0.981, lint 100.0, 42–90 tests each"), "changgi.github.io"),
        (L("ONE CREDIT · AiM", "ONE CREDIT · AiM"), L("Arena Zero 최종 마스터(5:32 · −15.0 LUFS · 제출창 12.31) · MV 36~55호 20편(누적 55편) · 스튜디오 532곡 · Vol.04 100곡", "Arena Zero final master (5:32, −15.0 LUFS; window 31 Dec) · videos 36–55, 55 to date · 532 songs, Vol.04 done"), ""),
        (L("성탄 · 100일", "Christmas · 100 days"), L("성탄 「예수님이 주인공」 EP01~16 · 《빈칸》 5탄 전 채널 · 100일 도전 Day 2 · 「Kyle Morning」 위젯", "Christmas series EP01–16 · five films · 100-day challenge Day 2 · the Kyle Morning widget"), "changgi.archives.ai.kr"),
        (L("12.28~29", "28–29 Dec"), L("Blender 4.5.9 360° 투어 · Firewall Map+ v5.0.0 · MusicFast · 「화면 밖」 EP01 · NextSAST 1,211→48건", "Blender 4.5.9 360° tour · Firewall Map+ v5.0.0 · MusicFast · Offscreen EP01 · NextSAST 1,211→48"), "changgi.archives.ai.kr"),
    ]
    for name, desc, url in NOW:
        d.ensure(10)
        d.text(name, x0, d.y - 5, "KR-M", 7.6, ACC)
        d.text("— " + desc, x0 + sw(name, "KR-M", 7.6) + 5, d.y - 5, "KR", 7.2, BODY)
        d.rtext(url, xr, d.y - 5, "MONO", 6.2, MUTED)
        d.y -= 10

    # 꼬리
    d.y -= 4
    for ln in wrap(L("모든 수치는 국가기록원 인사·성과 기록(직무경력·상훈·근무성적평가 2020–2025)과 기록관리교육센터 2026년 교육 운영실적·인재개발 우수사례 문서, " + DATE_WORD + " 라이브 실측값에서 확인한 것입니다. "
                     "학술·강연·보도 항목은 DBpia·dCollection·행정안전부·서울기록원·언론사 원문 링크로 확인했습니다. "
                     "저서 쪽수는 2026-12-25 기준 15종 24권 2,446쪽이고, 논문·에세이·기고문은 원고 완성 상태로 아직 발행·투고하지 않았습니다. 내부 공문서 번호·민원인 실명·시스템 접속정보는 싣지 않았습니다. 전체 작품과 증빙: changgi.archives.ai.kr",
                     "Figures from National Archives HR records, the Education Centre’s 2026 training records and live measurements on 29 Dec 2026. Works: changgi.archives.ai.kr"),
                   "KR", 6.6, CW):
        d.ensure(9)
        d.text(ln, x0, d.y, "KR", 6.6, MUTED)
        d.y -= 9
    d.finish()
    return d


def link_label(lb, u, en):
    """영문판에서는 한글 링크 라벨 대신 도메인을 쓴다(글꼴에 한글이 없어 깨짐)."""
    if not en:
        return lb
    if all(ord(c) < 124 for c in lb):
        return lb
    return u.split("//")[-1].split("/")[0]


def dd_fmt(kd, en):
    return kd.replace("현재", "now") if en else kd


def verify(doc_obj):
    import pymupdf
    path = doc_obj.path
    problems = []
    boxes = doc_obj.used
    for (page, x0, y0, x1, y1) in boxes:
        if x0 < 26 or x1 > W - 26 or y0 < 16 or y1 > H - 16:
            problems.append(f"p{page} 여백 밖: x{x0:.1f}-{x1:.1f} y{y0:.1f}-{y1:.1f}")
    for i in range(len(boxes)):
        for j in range(i + 1, len(boxes)):
            a, b = boxes[i], boxes[j]
            if a[0] != b[0]:
                continue
            ix = min(a[3], b[3]) - max(a[1], b[1])
            iy = min(a[4], b[4]) - max(a[2], b[2])
            if ix > 0.8 and iy > 0.8:
                problems.append(f"p{a[0]} 상자 겹침: ({a[1]:.0f},{a[2]:.0f}) ↔ ({b[1]:.0f},{b[2]:.0f})")
    pdf = pymupdf.open(str(path))
    return pdf.page_count, problems, path.stat().st_size


def main():
    OUT_DOCS.mkdir(parents=True, exist_ok=True)
    jobs = [
        ("assets/송창기_이력서_20261229.pdf", build_onepage, False),
        ("assets/docs/song-changgi-resume-20261229-en.pdf", build_onepage, True),
        ("assets/docs/송창기_경력기술서_20261229.pdf", build_career, False),
        ("assets/docs/song-changgi-career-record-20261229-en.pdf", build_career, True),
    ]
    for rel, fn, en in jobs:
        p = REPO / rel
        obj = fn(p, en)
        pages, probs, size = verify(obj)
        print(f"{rel} — {pages}p · {size:,}B · 문제 {len(probs)}")
        print("   페이지별 마지막 y:", " · ".join(f"p{pg} {y:.0f}" for pg, y in obj.page_boxes))
        for line in probs[:10]:
            print("   ", line)
    # 옛 링크 호환 — 2026-12-04·12-09에 나눈 주소에는 같은 최신판을 둔다(바이트 동일).
    import shutil
    COMPAT_PDF = [
        ("assets/송창기_이력서_20261226.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261226-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261226.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261226-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_이력서_20261223.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261223-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261223.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261223-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_이력서_20261222.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261222-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261222.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261222-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_이력서_20261221.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261221-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261221.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261221-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_이력서_20261220.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261220-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261220.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261220-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_이력서_20261217.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261217-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261217.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261217-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_이력서_20261216.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261216-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261216.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261216-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/docs/song-changgi-resume-20261214-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261214.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261214-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_이력서_20261212.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261212-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261212.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261212-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_이력서_20261211.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261211-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261211.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261211-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_이력서_20261210.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/송창기_이력서_20261209.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261210-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/song-changgi-resume-20261209-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261210.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/송창기_경력기술서_20261209.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261210-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/docs/song-changgi-career-record-20261209-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_이력서_20261215.pdf", "assets/송창기_이력서_20261229.pdf"),
        ("assets/docs/song-changgi-resume-20261215-en.pdf", "assets/docs/song-changgi-resume-20261229-en.pdf"),
        ("assets/docs/송창기_경력기술서_20261215.pdf", "assets/docs/송창기_경력기술서_20261229.pdf"),
        ("assets/docs/song-changgi-career-record-20261215-en.pdf", "assets/docs/song-changgi-career-record-20261229-en.pdf"),
        ("assets/송창기_포트폴리오_20261204.pdf", "assets/송창기_이력서_20261229.pdf"),
    ]
    for dst, src in COMPAT_PDF:
        shutil.copyfile(REPO / src, REPO / dst)
        print(dst, "— 최신판 사본")
    # .doc 에 넣을 같은 프로필(Word는 WebP를 읽지 못해 JPEG 사본을 둔다)
    im = PILImage.open(PROFILE).convert("RGB")
    im = im.resize((700, 875), PILImage.LANCZOS)
    im.save(OUT / "img" / "profile-bw.jpg", format="JPEG", quality=86, optimize=True)
    for rel, en in [("assets/docs/송창기_경력기술서_20261229.doc", False),
                    ("assets/docs/song-changgi-career-record-20261229-en.doc", True)]:
        n = build_doc_html(REPO / rel, en)
        print(f"{rel} — {n:,}B")
    for dst, src in [("assets/docs/송창기_경력기술서_20261226.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261226-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261223.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261223-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261222.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261222-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261221.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261221-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261220.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261220-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261217.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261217-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261216.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261216-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261215.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261215-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261214.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261214-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261212.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261212-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261211.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261211-en.doc", "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/송창기_경력기술서_20261210.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/송창기_경력기술서_20261209.doc", "assets/docs/송창기_경력기술서_20261229.doc"),
                     ("assets/docs/song-changgi-career-record-20261210-en.doc",
                      "assets/docs/song-changgi-career-record-20261229-en.doc"),
                     ("assets/docs/song-changgi-career-record-20261209-en.doc",
                      "assets/docs/song-changgi-career-record-20261229-en.doc")]:
        shutil.copyfile(REPO / src, REPO / dst)
        print(dst, "— 최신판 사본")



# ── 경력기술서 .doc (Word) ────────────────────────────────────
DOC_CSS = """@page WordSection1{size:595.3pt 841.9pt;margin:52pt 46pt 52pt 46pt;}
div.WordSection1{page:WordSection1;}
body{margin:0;font-family:'맑은 고딕','Malgun Gothic','Apple SD Gothic Neo',sans-serif;font-size:9.5pt;color:#14120f;line-height:1.6;word-break:keep-all;}
p{margin:0;}
.top{border-bottom:2.25pt solid #14110d;padding-bottom:9pt;margin-bottom:13pt;}
.kicker{font-size:7.5pt;letter-spacing:.22em;color:#6f6555;}
h1{font-family:'바탕','Batang',serif;font-size:22pt;margin:7pt 0 3pt;line-height:1.25;}
.sub{font-size:9pt;color:#5b5245;}
h2{font-family:'바탕','Batang',serif;font-size:12.5pt;margin:14pt 0 5pt;padding-bottom:2.5pt;border-bottom:.75pt solid #9a9081;}
h3{font-family:'바탕','Batang',serif;font-size:10.5pt;margin:10pt 0 3pt;}
p.body{font-size:9pt;line-height:1.75;color:#2f2a22;margin:0 0 6pt;}
table{border-collapse:collapse;width:100%;font-size:8.6pt;margin:3pt 0 9pt;}
td,th{border:.5pt solid #9a9a9a;padding:3.2pt 4.6pt;vertical-align:top;line-height:1.5;}
th{background:#f1ebe0;text-align:left;font-weight:700;}
td.d{white-space:nowrap;font-size:8.2pt;color:#7d5a20;}
ul{margin:2pt 0 5pt 14pt;padding:0;font-size:8.8pt;line-height:1.75;}
li{margin:0 0 2pt;}
.metric{font-size:8.2pt;color:#8a6528;margin:0 0 9pt;}
.note{font-size:7.6pt;color:#6f6555;margin-top:12pt;border-top:.5pt solid #cfc8ba;padding-top:6pt;}
a{color:#8f2c22;text-decoration:none;}
"""


def build_doc_html(path, en):
    L = lambda ko, e: e if en else ko
    g = []
    g.append('<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">')
    g.append('<head><meta http-equiv="Content-Type" content="text/html; charset=utf-8">')
    g.append('<title>' + ("Song Chang-gi — Career Record" if en else "송창기 — 경력기술서") + '</title>')
    g.append('<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->')
    g.append('<style>' + DOC_CSS + '</style></head><body lang="' + ("EN" if en else "KO") + '"><div class="WordSection1">')
    g.append('<div class="top"><p class="kicker">CAREER RECORD · ' + DATE_DOT + '</p>')
    g.append('<h1>' + L("경력기술서", "Career Record") + '</h1>')
    g.append('<p class="sub">' + L("국가기록원 공업연구사 · 2017.03.06 — 현재 (9년 9개월) · 전체 경력 2003 — 현재",
                                    "Senior Researcher, National Archives of Korea · 6 Mar 2017 — now (9 years 9 months) · career since 2003") + '</p></div>')

    g.append('<table>')
    g.append('<tr><th style="width:16%">' + L("성명", "Name") + '</th><td>' + L("송창기 · Song Chang-gi (@songchanggi9)", "Song Chang-gi (@songchanggi9)") + '</td></tr>')
    g.append('<tr><th>' + L("소속·직위", "Position") + '</th><td>' + L("국가기록원 기록서비스부 기록관리교육센터 · 인공지능 담당 · 공업연구사 · 경기 성남(성남분원)", "National Archives of Korea, Records Service Bureau, Records Management Education Center — AI · Senior Researcher · Seongnam, Korea") + '</td></tr>')
    g.append('<tr><th>' + L("공직 기간", "Service") + '</th><td>' + L("2017.03.06 — 현재 · 9년 9개월", "6 Mar 2017 — now · 9 years 9 months") + '</td></tr>')
    g.append('<tr><th>' + L("상훈", "Awards") + '</th><td>' + L("행정안전부 장관표창(2022.12.30) · 한국지능정보사회진흥원 우수상(2021.10.15) · 그 밖에 4건(2026 바이브 코딩 페스타 아차상 · 2013 한국정보과학회 우수논문상 · 2011 서울특별시장상 장려상 · 2009 군산대 튜터상)", "Minister's commendation (30 Dec 2022) · NIA excellence award (15 Oct 2021) · four more: Vibe Coding Festa runner-up 2026, KIISE paper award 2013, Seoul Mayor's prize 2011, Kunsan tutoring award 2009") + '</td></tr>')
    g.append('<tr><th>' + L("학력", "Education") + '</th><td>' + L("고려대 임베디드소프트웨어 석사(2013) · 군산대 컴퓨터정보공학·영어영문학 학사 · Tacoma CC 연수(2009)", "M.S. Embedded Software, Korea University (2013) · B.S. Computer Information Engineering & English, Kunsan National University · Tacoma Community College (2009)") + '</td></tr>')
    g.append('<tr><th>' + L("논문", "Papers") + '</th><td>' + L("석사학위논문(2013, 고려대) · 한국정보과학회 2012 한국컴퓨터종합학술대회 1편", "M.S. thesis (Korea University, 2013) · one KIISE 2012 conference paper") + '</td></tr>')
    g.append('<tr><th>' + L("연락", "Contact") + '</th><td>warpies@gmail.com · github.com/changgi · <a href="https://changgi.archives.ai.kr/">changgi.archives.ai.kr</a></td></tr>')
    g.append('</table>')
    g.append('<p class="note" style="border:0">' + L(
        "이 .doc은 글자를 고쳐 쓰기 위한 판입니다(Word HTML · UTF-8). 흑백 프로필은 같은 날짜의 PDF 판에 들어 있습니다. 편집하면서 사진이 필요하면 changgi.archives.ai.kr/assets/img/profile-bw.jpg를 끌어다 놓으십시오.",
        "This .doc is the editable text edition (Word HTML, UTF-8). The portrait is in the PDF edition; to place it while editing, drag changgi.archives.ai.kr/assets/img/profile-bw.jpg in.") + '</p>')

    g.append('<h2>1. ' + L("한 줄 요약", "In one paragraph") + '</h2>')
    g.append('<p class="body">' + L(
        "복잡한 규제·법규·내규와 대국민 절차를 체크리스트·화면·도구로 번역하고, 외부 SaaS를 쓸 수 없는 환경에서는 직접 만들어 개선해 온 실무자입니다. 전자기록 이관과 해외기록 수집·정리로 9년을 보낸 기록관리 공무원이, 지금은 같은 기록을 AI가 읽고 인용할 수 있는 도구로 바꿉니다. 장애 복구와 운영 자동화는 자체 스크립트로 해결해 왔고(3등급 시스템 2일 복구, 문의 301건→96건), 교육은 수료 인원과 만족도로, 도구는 회귀 시험과 라이브 주소로 검증합니다. 2026년에는 전문교육 19개 가운데 3개를 AI 단독 과정으로 기획·구성해 6회 190명(만족도 92.0·91.4·90.3점)을 교육했고, 교과목·해커톤까지 합쳐 AI 교육 11회·94.5시간·325명입니다(공공AI 누적 15개 기수 468명).",
        "I translate complex regulation, statutes, internal rules and public procedures into checklists, screens and tools — and where external SaaS is off limits, I build the tool myself. A records officer with nine years in electronic records transfer and overseas acquisition, now turning the same records into tools an AI can read and cite. Outages and routine work were solved with scripts written in-house (a third-tier system back in two days; 301 enquiries down to 96); training is measured by completions and satisfaction, tools by regression tests and live addresses. In 2026 three of the nineteen professional courses were rebuilt as AI-only courses — six sessions, 190 completions, satisfaction 92.0 / 91.4 / 90.3 — and AI teaching across courses and a hackathon came to 11 sessions, 94.5 hours and 325 people (15 cohorts and 468 people since 2024).") + '</p>')

    g.append('<h2>1-1. ' + L("대표 프로젝트 4 — 30초 요약과 사고 과정", "Four projects — 30-second summary and the reasoning") + '</h2>')
    g.append('<p class="body" style="color:#6f6555">' + L("프로젝트마다 ① 30초 요약(문제·액션·성과)을 먼저 두고, ② 문제 현상 정의 → 원인 후보와 핵심 원인 판단 근거 → 해결책 선택 이유 → 결과 모니터링·검증 지표를 이어 적었습니다. 숫자는 각 프로젝트의 기준일 실측값입니다.", "Each project opens with a 30-second summary (problem, action, result), then the reasoning: defining the symptom, the candidate causes and the evidence for the one judged central, why this option was chosen, and how the result was monitored. Figures are measured on the date shown.") + '</p>')
    for ci, c in enumerate(REP_CASES, 1):
        nm = c["name"] if not en else c.get("en_name", c["name"])
        tag = c["en_tag"] if en else c["ko_tag"]
        line = c["en_line"] if en else c["ko_line"]
        summ = c["en_sum"] if en else c["ko_sum"]
        steps = c["en_steps"] if en else c["ko_steps"]
        note = c["en_note"] if en else c["ko_note"]
        labs = ("Problem", "Action", "Result") if en else ("문제", "액션", "성과")
        g.append('<h3>%02d. %s — %s</h3>' % (ci, nm, line))
        g.append('<p class="metric">' + tag + ' · ' + L("30초 요약", "30-second summary") + '</p>')
        g.append('<table>')
        for li, tv in enumerate(summ):
            g.append('<tr><th style="width:14%%">%s</th><td>%s</td></tr>' % (labs[li], tv))
        g.append('</table>')
        g.append('<p class="body"><b>' + L("사고 과정", "Reasoning") + '</b></p><ol>')
        for si, (head, tv) in enumerate(steps, 1):
            g.append('<li><b>%s</b> — %s</li>' % (head, tv))
        g.append('</ol>')
        g.append('<p class="body" style="color:#6f6555">' + note + '</p>')

    g.append('<h2>2. ' + L("직무경력 — 여덟 자리", "Service record — eight postings") + '</h2>')
    g.append('<table><tr><th style="width:24%">' + L("기간", "Period") + '</th><th style="width:40%">' + L("부서", "Office") + '</th><th>' + L("담당", "Responsibility") + '</th></tr>')
    for (kk, kd, ed, ko_dep, en_dep, ko_role, en_role) in TIMELINE:
        g.append('<tr><td class="d">' + dd_fmt(kd, en) + '</td><td>' + (ko_dep if not en else en_dep) + '</td><td>' + ((ko_role if not en else en_role) or "—") + '</td></tr>')
    g.append('</table>')

    g.append('<h2>3. ' + L("상훈", "Awards") + '</h2><table><tr><th style="width:16%">' + L("포상일", "Date") + '</th><th style="width:34%">' + L("포상명", "Award") + '</th><th>' + L("내용", "Citation") + '</th></tr>')
    for (date, ko_a, en_a, ko_d, en_d) in AWARDS:
        g.append('<tr><td class="d">' + date + '</td><td>' + (ko_a if not en else en_a) + '</td><td>' + (ko_d if not en else en_d) + '</td></tr>')
    g.append('</table>')
    g.append('<p class="body" style="color:#6f6555">' + (AWARDS_MORE[0] if not en else AWARDS_MORE[1]) + '</p>')

    g.append('<h2>4. ' + L("한눈에 보는 숫자", "The numbers at a glance") + '</h2>')
    g.append('<table><tr>')
    for (ko, e, ko2, e2) in KPIS:
        g.append('<td style="text-align:center"><b style="font-size:12pt;color:#8a6528">' + (ko if not en else e) + '</b><br><span style="font-size:7.4pt;color:#6f6555">' + (ko2 if not en else e2) + '</span></td>')
    g.append('</tr></table>')

    g.append('<h2>5. ' + L("보유 역량 · 일하는 원칙", "Capability and principles") + '</h2>')
    g.append('<p class="body">' + (SKILLS_KO if not en else SKILLS_EN) + '</p>')
    g.append('<p class="body">' + (PRINCIPLES_KO if not en else PRINCIPLES_EN) + '</p>')
    g.append('<p class="body">' + (WORKS_KO if not en else WORKS_EN) + '</p>')

    g.append('<h2>6. ' + L("전체 경력 — 2003년부터", "Employment history — since 2003") + '</h2>')
    g.append('<table><tr><th style="width:24%">' + L("기간", "Period") + '</th><th style="width:38%">' + L("기관·직위", "Organisation") + '</th><th>' + L("비고", "Note") + '</th></tr>')
    for (date, ko_org, en_org, ko_role, en_role) in CAREER_ALL:
        g.append('<tr><td class="d">' + (date.replace("현재", "now") if en else date) + '</td><td>' + (ko_org if not en else en_org) + '</td><td>' + ((ko_role if not en else en_role) or "—") + '</td></tr>')
    g.append('</table>')

    g.append('<h2>7. ' + L("학력 · 논문", "Education and papers") + '</h2>')
    g.append('<table><tr><th style="width:16%">' + L("시기", "Date") + '</th><th style="width:40%">' + L("구분", "Item") + '</th><th>' + L("내용·링크", "Detail") + '</th></tr>')
    for (date, ko_t, en_t, ko_d, en_d, links) in EDUCATION:
        lk = ' · '.join('<a href="' + u + '">' + link_label(lb, u, en) + '</a>' for (lb, u) in links)
        g.append('<tr><td class="d">' + date + '</td><td>' + (ko_t if not en else en_t) + '</td><td>' + (((ko_d if not en else en_d) + ('<br>' if lk and (ko_d if not en else en_d) else '') + lk) or '—') + '</td></tr>')
    g.append('</table>')

    g.append('<h2>8. ' + L("강연 · 언론 · 공모 · 사업 운영", "Talks, press, submissions and programmes") + '</h2>')
    g.append('<table><tr><th style="width:16%">' + L("시기", "Date") + '</th><th style="width:34%">' + L("항목", "Item") + '</th><th>' + L("내용 · 근거 링크", "Detail and source") + '</th></tr>')
    for (date, ko_t, en_t, ko_d, en_d, links) in PRESS_ALL:
        lk = ' · '.join('<a href="' + u + '">' + link_label(lb, u, en) + '</a>' for (lb, u) in links)
        g.append('<tr><td class="d">' + date + '</td><td>' + (ko_t if not en else en_t) + '</td><td>' + (ko_d if not en else en_d) + ('<br>' + lk if lk else '') + '</td></tr>')
    g.append('</table>')

    g.append('<h2>9. ' + L("저서 · 특별전 — 열다섯 종, 스물네 권 2,446쪽", "Books and exhibition — fifteen titles, twenty-four volumes, 2,446 pages") + '</h2>')
    g.append('<table><tr><th style="width:6%">#</th><th style="width:44%">' + L("책", "Title") + '</th><th style="width:38%">' + L("구성", "Contents") + '</th><th>' + L("쪽수", "Pages") + '</th></tr>')
    for i, (ko_t, en_t, ko_d, en_d, pp) in enumerate(BOOKS, 1):
        g.append('<tr><td class="d">%02d</td><td>%s</td><td>%s</td><td class="d">%s</td></tr>' % (
            i, (ko_t if not en else en_t), (ko_d if not en else en_d), pp))
    g.append('</table>')
    g.append('<p class="note">' + L(
        "부크크 국문 5권 판매 중, Amazon KDP 영문 6권 판매 중(12.14 최종본 ASIN B0HVBTM4DJ·B0HVBWFRCX·B0HW1LPJ6B·B0HW1FMMY9 · 12.18 신간 B0HWQGT12T·B0HWR9HJRM), 12.20 영어판 2종 In review(MCP in the Real World $5.99 A33MQ96N27ZQOW · What the Season Left Behind $2.99 A28MSV5QP1YNRC). 시집 1종과 신간 포함 15종 24권 2,446쪽(12.23 오후 세 권: 『숫자로 증명하는 성능 최적화』 부크크 전자책 742553 심사요청 10,900원 · Measuring & Scaling AI Agents and MCP Servers 8R10B5DTJYJ $12.99 In review · Ship Your Extension to Chrome, Edge & Firefox ISBN 979-8-1559-4021-0 $8.99 출간 · 12.25 신간 4종: 『같은 탐지, 25배 빠른 코어』 A5 77쪽 · Same Findings, 25× Faster 6×9 in 74쪽 · 『같은 응답, 81배 빠른 기동』 A5 96쪽 · Same Answers, 81× Faster to Start 6×9 in 97쪽, epubcheck 0/0/0/0, 부크크·KDP 등록 대기). AI 캐럴 12곡(AiM 차트 공개 출품). 온라인 특별전 <a href='https://changgi.archives.ai.kr/books-exhibition.html'>changgi.archives.ai.kr/books-exhibition.html</a> — 게이트 표지·서가 월·3D 북타워·PART 1~4·저자 선언·독자 질문 보드. 책마다 1장을 그대로 펼쳐 읽을 수 있습니다.",
        "Five Korean paperbacks on sale at Bookk, six English titles on Amazon KDP (12.14 final manuscripts ASIN B0HVBTM4DJ, B0HVBWFRCX, B0HW1LPJ6B, B0HW1FMMY9; 18 December titles B0HWQGT12T, B0HWR9HJRM), plus two English editions in review since 20 December (MCP in the Real World $5.99 A33MQ96N27ZQOW; What the Season Left Behind $2.99 A28MSV5QP1YNRC). Fifteen titles with the poetry collection and the new editions, twenty-four volumes, 2,446 pages (25 December: 같은 탐지, 25배 빠른 코어, A5, 77 pp.; Same Findings, 25× Faster, 6×9 in, 74 pp.; 같은 응답, 81배 빠른 기동, A5, 96 pp.; Same Answers, 81× Faster to Start, 6×9 in, 97 pp.; epubcheck clean; listing pending); twelve AI carols (AiM Chart). Online exhibition <a href='https://changgi.archives.ai.kr/books-exhibition.html'>changgi.archives.ai.kr/books-exhibition.html</a> — gate, shelf wall, 3D book tower, four parts, author statement, reader board. One full chapter from each book is open to read.") + '</p>')

    g.append('<h2>10. ' + L("연구 · 집필 — 논문 1호 · 에세이 · 기고문 · 차기 저서", "Research and writing — paper, essay, op-ed, next book") + '</h2>')
    g.append('<table><tr><th style="width:12%">' + L("구분", "Kind") + '</th><th style="width:44%">' + L("제목", "Title") + '</th><th>' + L("상태 · 분량", "Status and length") + '</th></tr>')
    for (lab_k, lab_e, t_k, t_e, d_k, d_e) in RESEARCH:
        g.append('<tr><td class="d">' + (lab_k if not en else lab_e) + '</td><td>' + (t_k if not en else t_e) + '</td><td>' + (d_k if not en else d_e) + '</td></tr>')
    g.append('</table>')
    g.append('<p class="note">' + L("네 원고 모두 2026.12.15 현재 완성본이며 외부 발행·투고는 하지 않았습니다.",
                                    "All four are complete drafts as of 15 December 2026; none has been published or submitted.") + '</p>')

    g.append('<h2>11. ' + L("AI 자격·수료 — 2026-12-09~22, 3,584건", "AI credentials — 3,584, 9–22 December 2026") + '</h2>')
    g.append('<table><tr><th style="width:20%">' + L("기관", "Provider") + '</th><th style="width:8%">' + L("건수", "Count") + '</th><th>' + L("들은 것", "What was studied") + '</th><th style="width:22%">' + L("증빙", "Evidence") + '</th></tr>')
    for (prov, n, what, ev) in (CRED_TABLE_EN if en else CRED_TABLE):
        g.append('<tr><td><b>' + prov + '</b></td><td style="text-align:center;color:#8a6528"><b>' + n + '</b></td><td>' + what + '</td><td class="d">' + ev + '</td></tr>')
    g.append('</table>')
    g.append('<p class="body">' + L("공개 검증 주소는 OpenAI(oaiacademy.credential.net) · Anthropic(academy.claude.com) · Google(skills.google) · Kaggle(kaggle.com/learn/certification/changgisong) · Coursera(coursera.org/account/accomplishments/verify) · Credly(credly.com/users/chang-gi-song) · Microsoft Learn(learn.microsoft.com/ko-kr/users/changgisong-2033) 일곱 곳이며, AWS Skill Builder는 계정 로그인 화면에서, Hugging Face는 발급된 인증서 PDF로 확인합니다.", "Seven publish a public verification address — OpenAI, Anthropic, Google, Kaggle, Coursera, Credly and Microsoft Learn — while AWS Skill Builder is confirmed from the signed-in screen and Hugging Face from the issued certificate PDF.") + '</p>')

    g.append('<h2>12. ' + L("연도별 주요 성과", "Year by year") + '</h2>')
    for rec in YEARS:
        g.append('<h3>' + rec["y"] + ' · ' + (rec["ko_t"] if not en else rec["en_t"]) + '</h3>')
        g.append('<p class="body" style="color:#4c535b">' + CTX[rec["y"]][0 if not en else 1] + '</p>')
        g.append('<ul>')
        for b in (rec["ko"] if not en else rec["en"]):
            g.append('<li>' + b + '</li>')
        g.append('</ul>')
        g.append('<p class="metric">' + L("지표 ", "Key figures ") + (rec["m"] if not en else rec["m_en"]) + '</p>')

    g.append('<h2>13. ' + L("지금 만드는 것 — 공개 작업 242점 전수 검증 · 12.24~29 추가분", "Current work — 242 public pieces, and the 24–29 Dec additions") + '</h2><table>')
    for name, desc, url in [
        ("voice-aml-desk", ("특금법 음성 상담 에이전트 — 실통화 3회 · 원문 0자 · pytest 178 · 2분 20초 데모", "AML voice agent — three real calls, 0 characters stored, 178 tests, a 2 min 20 s demo"), "https://twilio-voice-law-agent.onrender.com/"),
        ("aim-christmas-carols", ("크리스마스 캐럴 12곡 — 12장르 공개 출품 · 국악 99위", "Twelve Christmas carols — twelve genres, published; 99th on the gugak chart"), "https://aimchart.co.kr/creator/f54df4b3-bd6a-48a1-9824-4b898ec39786"),
        ("zero-leak-ai-guard", ("AI 입력창 민감정보 차단 크롬 확장 — 13종 · 0B · 단위 116/116·E2E 35/35 · 12.19 스토어 공개", "Chrome extension that guards AI prompts — 13 detectors, 0 B, 116/116 unit and 35/35 E2E, live 19 Dec"), "https://changgi.archives.ai.kr/zero-leak/"),
        ("archive-tools", ("고문서 조사 MCP — 문서 726건·소장처 131곳 · 도구 17종", "old-document research MCP — 726 documents, 131 collections, 17 tools"), "https://archive-tools-web.archives.ai.kr/"),
        ("kofiu-harness", ("0바이트 AI 업무 하네스 — 통합 검사 690(엣지 포함 · 깨끗한 클론 565) · 기관 프리셋 4종 · 외부 전송 0B · 로컬 sLLM", "zero-byte AI harness — 690 checks, four agency presets, 0 B out, local sLLM"), "https://kofiu.archives.ai.kr/harness/"),
        ("korea-archive-mcp", ("공공 기록 통합검색 MCP — 8개국 43채널 · 도구 20종 · 골든 180/180 · #544/#554 종결(12.25)", "records MCP — 43 channels, 20 tools, golden 180/180 · #544/#554 closed (25 Dec)"), "https://korea.archives.ai.kr/"),
        ("shipfast-ai", ("쉽패스트 AI SaaS 스타터 P1~P6 — RLS 8테이블·정책 21 · Polar 3상품 서명 웹훅 · Vitest 203/203 · NextSAST 6→0", "ShipFast AI SaaS starter P1–P6 — 8 RLS tables, Polar webhook, Vitest 203/203, NextSAST 6→0"), "https://shipfast-ai-nine.vercel.app/"),
        ("12.24~25", ("MCP 3종 레지스트리 게시 · 음저협 270곡 키트(봉인 270/270) · 「전화 회화 코치」 스토어 첫 게시 · harness.archives.ai.kr", "three MCPs in the official registry · KOMCA kit for 270 songs · Phone Coach on the mini-app store · harness.archives.ai.kr"), "https://harness.archives.ai.kr/"),
        ("타산지석 10대 에이전트", ("2026 LangChain Personal Agent Hackathon 심사 총평에서 뽑은 10개 — 1~10호 모두 GitHub Pages 라이브(10/10) · 학습 규칙 뒤 F1 0.980~0.981(기준선 0.229~0.415) · lint 100.0 · 시험 42~90건", "ten agents from the 2026 LangChain hackathon review — 10/10 live on GitHub Pages, F1 0.980–0.981 after learned rules against a 0.229–0.415 baseline, lint 100.0, 42–90 tests each"), "https://changgi.github.io/revision-guard-agent/"),
        ("ONE CREDIT · AiM", ("Arena Zero 최종 마스터(5분 32초 · 1080p · −15.0 LUFS · 영문 자막 36큐 · 제출창 12.31 07:00) · MV 36~55호 20편(누적 55편 · −15.6 LUFS) · AiM 스튜디오 532곡 전원 공개 · Vol.04 100곡 완주", "ONE CREDIT Arena Zero final master (5 min 32 s, 1080p, −15.0 LUFS, 36 cues; window 31 Dec 07:00) · music videos 36–55, 55 to date · 532 songs public, Vol.04 complete"), "https://drive.google.com/file/d/1zUPbTRTVSFam5uO7QdZxHkaZrL0petN_/view"),
        ("성탄 · 100일 · Kyle", ("성탄 시리즈 「예수님이 주인공」 EP01~16 · 《빈칸 THE BLANK》 5탄 전 채널 · 100일 도전 Day 2 · 「Kyle Morning」 아이폰 위젯(widget-feed.json)", "Christmas series EP01–16 · The Blank, fifth film, on every channel · 100-day challenge Day 2 · the Kyle Morning iPhone widget"), "https://changgi.archives.ai.kr/widget-feed.json"),
    ]:
        g.append('<tr><td style="width:22%"><b>' + name + '</b></td><td>' + (desc[0] if not en else desc[1]) + '</td><td class="d" style="width:26%"><a href="' + url + '">' + url.replace("https://", "").rstrip("/") + '</a></td></tr>')
    g.append('</table>')

    g.append('<p class="note">' + L(
        "모든 수치는 국가기록원 인사·성과 기록(직무경력·상훈·근무성적평가 2020–2025)과 기록관리교육센터 2026년 교육 운영실적·인재개발 우수사례 문서, " + DATE_WORD + " 라이브 실측값에서 확인한 것입니다. 저서 쪽수는 2026-12-25 기준 15종 24권 2,446쪽(수록 11종 19권 1,712쪽 + 12.18 영문 신간 2종 498쪽 + 12.23 세 권 236쪽)이고, 논문·에세이·기고문은 원고 완성 상태로 아직 발행·투고하지 않았습니다. 내부 공문서 번호·민원인 실명·시스템 접속정보는 싣지 않았습니다. 전체 작품과 증빙: changgi.archives.ai.kr",
        "All figures come from National Archives HR and performance records (service history, awards, annual appraisals 2020–2025), the Education Centre’s 2026 training records and AI good-practice report, and live measurements taken on 25 Dec 2026. Book pages are the final 14 December 2026 editions, the three titles of 15 December, the two English titles of 18 December and the four titles of 25 December — fifteen titles, twenty-four volumes, 2,446 in all; the paper, essay and op-ed are complete drafts, not yet published or submitted. Internal document numbers, personal names and system access details are deliberately left out. Works and evidence: changgi.archives.ai.kr") + '</p>')
    g.append('</div></body></html>')
    data = "\ufeff" + "".join(g)
    path.write_text(data, encoding="utf-8")
    return len(data.encode("utf-8"))


if __name__ == "__main__":
    main()
