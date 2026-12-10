# hub/ — 제품군 공통 자산 (2026-12-08)

`changgi.archives.ai.kr` 아래 모든 페이지와 형제 사이트가 함께 쓰는 두 파일입니다. 지금 배포된 주소는
`https://changgi.archives.ai.kr/hub/` 입니다.

| 파일 | 무엇 | 쓰는 법 |
|---|---|---|
| `hub-nav.js` | 5대 제품군 218점 목록을 파일 안에 품은 공통 내비게이션 (외부 요청 0) | 각 페이지 `</body>` 앞에 한 줄 |
| `catalog.json` | 전시 218점의 기계용 목록 (schema v1.0) | 사이트가 읽어 카드를 그리고, CI가 죽은 링크·메타를 검사 |
| `catalog.schema.json` | `catalog.json`의 스키마 v1.0 | `$schema`가 가리키는 실제 파일 |
| `index.html` | 위 두 파일로 그리는 제품군 지도 페이지 | `/hub/` |

## 1. 한 줄로 붙이기

```html
<script src="https://changgi.archives.ai.kr/hub/hub-nav.js" data-group="g2" defer></script>
```

- `data-group` — G1 `g1` · G2 `g2` · G3 `g3` · G4 `g4` · G5 `g5`. 지금 보고 있는 군에 ● 표시가 붙습니다.
- `data-lang` — `ko` / `en`을 강제할 때만 적습니다. 비우면 `?lang=`, `<html data-lang>`, `<html lang>` 순서로 읽습니다.
- 포트폴리오 페이지처럼 화면 안에서 언어를 바꾸는 곳은 `html[data-lang]` 변화를 지켜보다가 목록을 다시 그립니다.
- 우하단 44px 버튼, ESC·바깥 클릭 닫기, 하단 안전영역(`env(safe-area-inset-bottom)`), 다크/라이트, `prefers-reduced-motion` 대응.
- 같은 목록을 이미 화면에 펼친 구간(전시장·`/hub/`의 군 목록)에는 `data-hubnav-hide`를 붙이면 그 구간에서 버튼이 비켜 섭니다(390px 필터 칩 가림 방지).

## 2. catalog.json (schema v1.0)

```json
{
  "version": "1.0",
  "updated": "2026-12-09",
  "items": [
    {
      "id": "korea-archive-mcp",
      "title": { "ko": "한국 기록 통합검색 MCP", "en": "Korea Archive MCP" },
      "group": "discovery",
      "suite": "g1",
      "kind": "mcp",
      "status": "live",
      "url": "https://korea.archives.ai.kr/",
      "repo": "changgi/korea-archive-mcp",
      "summary": { "ko": "…", "en": "…" },
      "caps": { "export": ["doc", "csv"], "i18n": ["ko"], "offline": false, "api": ["/api/mcp"] }
    }
  ]
}
```

- `group`은 스키마 v1.0의 다섯 값(`discovery`·`public`·`media`·`lab`·`hub`)을 그대로 씁니다.
  화면의 G 번호와의 대응은 `suite` 필드(`g1`~`g5`)에 적었습니다 — `discovery`=G1, `public`=G2, `media`=G3, `lab`=G4, `hub`=G5.
- `status`는 `live`·`dead`·`private`·`unpublished`. 218점 전부 2026-12-10에 HTTP 200을 확인했습니다 — 66점(15:16 KST)·2점(밤)·2점(저녁)·4점(밤 추가)·2점(16시 추가)·4점(오후 추가)·4점(저녁 추가)·4점(이어서 추가)·4점(연대·계보 추가)·4점(간행물·라이선스 추가)·4점(정족·용량·CCTV·편철 추가, 18:15)·2점(동의서·인수인계 추가, 저녁)·4점(목록·결재선·당직표·이수 대장 추가, 저녁)·6점(공고·대여·관인·유출·회의록·정보공개 추가, 밤)·4점(문서 판본·처리방침·영향평가·웹 접근성 추가, 밤 21시)·4점(업무 메일·평가·폐기·웹기록물·고영향 AI 추가, 밤 22시)·2점(민원 기한·업무 기록화, 밤 22시)·2점(구술채록·자체평가, 밤 23시)·4점(계정 회수·감사 지적·생산현황·AI 재현성, 밤 23시)·6점(처분·기증·가림·연혁·AI 이용·가명처리, 12.10 새벽)·6점(열람 수수료·모델 카드·전시 조도·교육과정 설계·계약 이행·색인 전거, 12.10 낮)·6점(연간 계획·업무 대화·데이터세트·단위과제·용역 산출물·보존정지, 12.10 오전)·4점(전문요원 배치·디지털 저장소·마이크로필름·서고 방제, 12.10 오전 이어서)·6점(이용 요청 로그·규제영향분석서·행정박물·소방설비·사전정보공표·재난대비 계획, 12.10 오전 다시 이어서)·4점(서고 출입·열쇠·순찰, 공공 물품·자산, 서고·서가 배치·이동, 기록물 활용 실적, 12.10 오전 마지막)·4점(세계기록유산 등재·디지털화 OCR·비상연락망·여비 정산, 12.10 오전 이어서)·4점(공공 입찰·세출예산·공유재산·기록물 사본 발급, 12.10 오전 이어서)·2점(수해 기록물 응급구조·강사료·원고료 지급 검산, 12.10 낮 이어서)·2점(청탁금지법 금품·업무추진비·법인카드, 12.10 낮 마지막)·2점(정책실명제·세외수입, 12.10 오후)·4점(재산등록·안전보건·의회 요구·정부포상, 12.10 오후 이어서)·2점(소송 사건대장·인사 발령대장, 12.10 저녁)·4점(차량 운행일지·초과근무·근무성적평정·시설물 안전점검, 12.10 밤)·2점(공개채용 절차·퇴직공직자 취업심사, 12.10 밤 이어서), 저장소 197개.
- `stats`의 수치는 저장소가 스스로 밝힌 값이며, 검증 경로는 `evidence`에 적습니다.
- `caps.export`는 스키마 v1.0 enum(`doc`·`csv`·`json`·`ics`·`bibtex`·`ris`·`zip`·`pdf`·`print`·`vcard`)에 더해, 실제로 내보내는 `txt`·`md`를 2026-12-10에 enum에 더했습니다(veil·chronicle). 이 확장은 값을 더할 뿐이라 기존 소비자는 그대로 유효합니다.

## 3. 검사

```bash
python -c "import json,jsonschema;jsonschema.validate(json.load(open('catalog.json')),json.load(open('catalog.schema.json')))"
```

- 전시장 카드 218장과 `catalog.json` 218건은 1:1입니다(같은 id·url).
- `hub/index.html`의 군별 개수는 파일에서 세므로 손으로 고칠 숫자가 없습니다.
