---
title: "AI로 만든 1분 세로 드라마, 자막 44개가 소리와 맞다는 걸 어떻게 확인했나"
slug: short-drama-pilot-qc
lang: ko
date: 2026-12-26
category: agents
summary: "12월 26일 오전 세로 숏드라마 《해고당한 날, 백수 남편의 속마음이 들렸다》 파일럿 1~3화(53.17·57.99·56.47초, 57컷)를 만들었다. Vidu S3 아바타 립싱크 38컷과 Q2 i2v 10컷, Fish Audio 대사 44줄을 FFmpeg로 합치고 Whisper 단어 타임스탬프로 자막 44개를 44/44 대조했으며 ebur128로 마스터 −15.6 LUFS와 black·freeze 0을 확인했다."
dek: "화면·소리·자막을 각각 다른 도구로 재고 오늘 다시 쟀다. 라우드니스, 자막 싱크, 흑자 0·정지 0, 그리고 Vidu 크레딧 437을 남긴 원장까지."
tags: ["숏드라마", "Vidu", "Whisper", "FFmpeg", "라우드니스"]
og: /blog/og/drama-qc-ko.png
pair: /blog/en/posts/short-drama-pilot-qc.html
brief:
  question: "AI로 만든 1분 세로 드라마, 자막 44개가 소리와 맞다는 걸 어떻게 확인하나?"
  answer: "완성 마스터를 Whisper로 다시 들어 자막 44개를 44/44 대조했고(평균 유사도 0.936~0.961), ebur128로 마스터 −15.6 LUFS와 black·freeze 0을 확인했다."
  audience:
    - "AI로 숏폼 영상을 만들고 검수하려는 제작자"
    - "TTS·립싱크 파이프라인을 설계하는 엔지니어"
    - "납품 전 체크리스트가 필요한 영상 실무자"
  layers:
    - "1층 — 4박자 대본과 57컷"
    - "2층 — 자막·소리 재측정"
    - "3층 — 문제 11건과 크레딧"
---

12월 26일 오전 세로 숏드라마 파일럿 1~3화를 만들었다. 제목은 《해고당한 날, 백수 남편의 속마음이 들렸다》, 회차는 53.17·57.99·56.47초이고 컷은 모두 57개다. 대본과 한국어 음성( Fish Audio ), 배우 립싱크와 배경 영상(Vidu), 자막, 음향 믹스, 세로 합성(FFmpeg)을 한 줄 파이프라인으로 이었다.

완성한 마스터를 그대로 믿을 수는 없어서 검수를 따로 붙였다. ffprobe로 규격을, ebur128로 라우드니스를, blackdetect·freezedetect로 빈 화면과 멈춘 화면을, faster-whisper로 자막 싱크를 잰다. 오전 08:28에 처음 잰 값과 08:46에 다시 잰 값이 같았고, 자막 44개는 44/44가 기준을 넘었다.

## 57컷을 누가 말하고 누가 배경인지 나눠서 셌다

대본은 레퍼런스 숏드라마 문법을 따라 네 박자로 짰다. 0~3초 훅, 가해자 압박, 숨겨진 정체나 능력 카드, 마지막 3초 절단이다. 1화는 해고 통지서에서 시작해 이혼 도장과 속마음 각성으로 끝나고, 2화는 회장 정체 공개로, 3화는 속마음 저격과 EP.04 예고로 끝난다.

컷을 세면 3화 합계 57개다. 이 가운데 입이 움직이는 배우 컷이 38개, 배경 b-roll이 9개, 입을 다문 채 속마음만 들리는 컷이 5개, 반응 삽입 1개, EP.04 예고 1개, 엔드카드가 3개다.

| 화 | 길이 | 컷 | 배우 립싱크 | b-roll | 속마음 | 삽입·예고 | 엔드카드 |
|---|---:|---:|---:|---:|---:|---:|---:|
| EP.01 | 53.17초 | 19 | 13 | 3 | 2 | 0 | 1 |
| EP.02 | 57.99초 | 20 | 14 | 3 | 2 | 0 | 1 |
| EP.03 | 56.47초 | 18 | 11 | 3 | 1 | 2 | 1 |
| 합계 | 167.63초 | 57 | 38 | 9 | 5 | 2 | 3 |

<figure>
<svg viewBox="0 0 900 250" role="img" aria-label="도해: 1화부터 3화까지 57컷의 시간 배치. 초록은 배우 립싱크 컷 38개, 보라는 속마음 스틸 푸시인 5개, 회색은 b-roll 9개, 주황은 반응 삽입 1개, 분홍은 EP.04 예고 1개, 연회색은 엔드카드 3개. 가로축은 0~60초.">
  <rect x="0" y="0" width="900" height="250" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">한 화의 뼈대 — 57컷을 컷 종류별로 칠한 3줄 타임라인</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">가로축 0~60초 · 색: 초록 배우 립싱크 38 · 보라 속마음 5 · 회색 b-roll 9 · 주황 삽입 1 · 분홍 예고 1 · 연회색 엔드카드 3</text>
  <text x="24" y="118" font-size="12" font-weight="700" fill="#0f172a">EP.01</text>
  <text x="24" y="133" font-size="10.5" fill="#64748b">53.17 s</text>
  <rect x="70.0" y="100" width="16.1" height="28" rx="3" fill="#64748b"/>
  <rect x="87.3" y="100" width="35.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="123.6" y="100" width="46.9" height="28" rx="3" fill="#0f766e"/>
  <rect x="171.7" y="100" width="33.9" height="28" rx="3" fill="#0f766e"/>
  <rect x="206.8" y="100" width="59.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="267.5" y="100" width="28.1" height="28" rx="3" fill="#64748b"/>
  <rect x="296.8" y="100" width="52.0" height="28" rx="3" fill="#0f766e"/>
  <rect x="350.0" y="100" width="23.9" height="28" rx="3" fill="#0f766e"/>
  <rect x="375.1" y="100" width="19.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="395.7" y="100" width="30.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="427.1" y="100" width="29.5" height="28" rx="3" fill="#64748b"/>
  <rect x="457.7" y="100" width="35.2" height="28" rx="3" fill="#0f766e"/>
  <rect x="494.1" y="100" width="80.7" height="28" rx="3" fill="#7c3aed"/>
  <rect x="576.0" y="100" width="22.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="599.3" y="100" width="18.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="618.7" y="100" width="38.0" height="28" rx="3" fill="#0f766e"/>
  <rect x="657.9" y="100" width="59.3" height="28" rx="3" fill="#7c3aed"/>
  <rect x="718.4" y="100" width="38.0" height="28" rx="3" fill="#0f766e"/>
  <rect x="757.6" y="100" width="20.1" height="28" rx="3" fill="#cbd5e1"/>
  <text x="24" y="164" font-size="12" font-weight="700" fill="#0f172a">EP.02</text>
  <text x="24" y="179" font-size="10.5" fill="#64748b">57.99 s</text>
  <rect x="70.0" y="146" width="17.5" height="28" rx="3" fill="#64748b"/>
  <rect x="88.7" y="146" width="31.2" height="28" rx="3" fill="#0f766e"/>
  <rect x="121.1" y="146" width="19.3" height="28" rx="3" fill="#0f766e"/>
  <rect x="141.6" y="146" width="52.3" height="28" rx="3" fill="#0f766e"/>
  <rect x="195.1" y="146" width="54.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="250.8" y="146" width="79.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="331.5" y="146" width="33.5" height="28" rx="3" fill="#64748b"/>
  <rect x="366.1" y="146" width="20.3" height="28" rx="3" fill="#0f766e"/>
  <rect x="387.6" y="146" width="34.3" height="28" rx="3" fill="#0f766e"/>
  <rect x="423.1" y="146" width="55.7" height="28" rx="3" fill="#7c3aed"/>
  <rect x="480.0" y="146" width="25.9" height="28" rx="3" fill="#0f766e"/>
  <rect x="507.1" y="146" width="27.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="535.3" y="146" width="17.5" height="28" rx="3" fill="#64748b"/>
  <rect x="554.0" y="146" width="38.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="593.7" y="146" width="62.4" height="28" rx="3" fill="#0f766e"/>
  <rect x="657.3" y="146" width="52.4" height="28" rx="3" fill="#7c3aed"/>
  <rect x="710.9" y="146" width="46.8" height="28" rx="3" fill="#0f766e"/>
  <rect x="758.9" y="146" width="10.8" height="28" rx="3" fill="#0f766e"/>
  <rect x="770.9" y="146" width="49.7" height="28" rx="3" fill="#0f766e"/>
  <rect x="821.9" y="146" width="20.1" height="28" rx="3" fill="#cbd5e1"/>
  <text x="24" y="210" font-size="12" font-weight="700" fill="#0f172a">EP.03</text>
  <text x="24" y="225" font-size="10.5" fill="#64748b">56.47 s</text>
  <rect x="70.0" y="192" width="16.1" height="28" rx="3" fill="#64748b"/>
  <rect x="87.3" y="192" width="55.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="143.6" y="192" width="46.7" height="28" rx="3" fill="#0f766e"/>
  <rect x="191.5" y="192" width="39.7" height="28" rx="3" fill="#0f766e"/>
  <rect x="232.4" y="192" width="60.7" height="28" rx="3" fill="#7c3aed"/>
  <rect x="294.3" y="192" width="70.4" height="28" rx="3" fill="#0f766e"/>
  <rect x="365.9" y="192" width="17.5" height="28" rx="3" fill="#64748b"/>
  <rect x="384.5" y="192" width="46.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="432.3" y="192" width="56.5" height="28" rx="3" fill="#0f766e"/>
  <rect x="490.0" y="192" width="12.1" height="28" rx="3" fill="#b45309"/>
  <rect x="503.3" y="192" width="34.0" height="28" rx="3" fill="#0f766e"/>
  <rect x="538.5" y="192" width="29.7" height="28" rx="3" fill="#0f766e"/>
  <rect x="569.5" y="192" width="56.0" height="28" rx="3" fill="#0f766e"/>
  <rect x="626.7" y="192" width="23.1" height="28" rx="3" fill="#0f766e"/>
  <rect x="650.9" y="192" width="22.8" height="28" rx="3" fill="#64748b"/>
  <rect x="674.9" y="192" width="43.9" height="28" rx="3" fill="#0f766e"/>
  <rect x="720.0" y="192" width="69.7" height="28" rx="3" fill="#be185d"/>
  <rect x="790.9" y="192" width="30.8" height="28" rx="3" fill="#cbd5e1"/>
  <text x="70" y="242" font-size="10.5" fill="#64748b">0초</text>
  <text x="842" y="242" font-size="10.5" fill="#64748b">60초</text>
</svg>
<figcaption>그림 1. 57컷의 시간 배치. 화마다 19~20컷이고 컷 평균 길이는 2.8~3.1초다. 보라색 속마음 컷은 입을 다문 배우 스틸에 목소리만 얹는다.</figcaption>
</figure>

## 입이 움직이는 컷은 38개이고 다섯 줄은 일부러 입을 다물었다

한국어 대사는 Fish Audio의 `s3-pro-free` 모델로 44줄을 만들었다. 화자마다 보이스를 하나로 고정했다. 여주 한서린은 하윤, 남주 강도윤은 한국 성우, 악녀 윤채원은 ryoshu, 회장은 회장할머니, 마지막 예고의 낯선 여인은 미경이다. 무료 모델은 `prosody.speed`를 받지 않아서 속도와 호흡은 문장부호와 줄임표로 조절했다.

립싱크는 Vidu S3 Offline Avatar를 audio 모드로 불렀다. 캐릭터 레퍼런스 1장과 대사 mp3를 함께 보내면 입 모양을 맞춘 클립이 나온다. 38컷 141초에 141크레딧(1크레딧/초)이 들었다. 출력은 9:16에서 2px이 모자란 1080×1918, 24fps라서 합성 단계에서 1080×1920·30fps로 정규화했다.

속마음 대사 5줄은 아바타 클립을 만들지 않았다. 입을 다문 배우 스틸에 `zoompan` 푸시인을 걸고 리버브를 입힌 목소리만 얹었다. 이 작품의 규칙이 "말은 들리는데 입은 움직이지 않는다"는 것이어서, 입이 다문 얼굴에 목소리만 들리는 컷이 규칙을 그대로 시각화한다.

배경 b-roll은 Vidu Q2-pro-fast image-to-video로 10컷을 만들었다. 3초 24크레딧, 4초 28크레딧, 5초 32크레딧이라 3초 1컷·4초 7컷·5초 2컷에 284크레딧이 들었다. Vidu 크레딧은 4,232에서 3,795로 줄어 437을 썼고 상한 600 안에 들어왔다. Higgsfield 호출은 0회다.

| 지출 항목 | 내역 | 크레딧 |
|---|---|---:|
| 시작 잔액 (07:20 KST) | `/ent/v2/credits` | 4,232 |
| 파이프라인 시험 | S3 아바타 1080p 1클립(5초) | 5 |
| S3 Offline Avatar | 38클립 · 141초 | 141 |
| Q2-pro-fast i2v | 10클립 (3s 1 · 4s 7 · 5s 2) | 284 |
| 배치 중단 미회수 | 셸 타임아웃으로 결과 미회수 약 2클립 | 7 |
| 합계 | 4,232 → 3,795 | 437 / 600 |

<figure>
<svg viewBox="0 0 900 360" role="img" aria-label="도해: 세로 숏드라마 제작 파이프라인 7단계. 1 대본 4박자 3화 57컷, 2 Fish Audio 한국어 TTS 44줄, 3 Vidu S3 아바타 38컷 141크레딧과 Q2 i2v 10컷 284크레딧, 4 FFmpeg 합성 1080x1920 30fps, 5 라우드니스 loudnorm 2-pass와 alimiter, 6 QC ffprobe ebur128 blackdetect freezedetect Whisper, 7 dramafast 플랫폼 1~3화 무료 4화 잠금.">
  <rect x="0" y="0" width="900" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="24" y="30" font-size="15" font-weight="700" fill="#0f172a">한 회차가 나오기까지 — 7단계 파이프라인과 단계별 숫자</text>
  <text x="24" y="50" font-size="11.5" fill="#475569">2026-12-26 · 07:20~08:38 KST · Vidu 크레딧 437/600 · Higgsfield 0회</text>
  <rect x="24" y="68" width="198" height="116" rx="9" fill="#ffffff" stroke="#0f766e"/>
  <text x="36" y="90" font-size="12" font-weight="700" fill="#0f766e">1 · 대본 4박자</text>
  <text x="36" y="110" font-size="11" fill="#0f172a">3화 · 57컷 · 대사 44줄</text>
  <text x="36" y="128" font-size="11" fill="#334155">훅·압박·반전·절단</text>
  <text x="36" y="146" font-size="11" fill="#334155">EP.04 예고 + 엔드카드</text>
  <text x="36" y="168" font-size="10.5" fill="#64748b">SCRIPT_EP01_03.md</text>
  <rect x="242" y="68" width="198" height="116" rx="9" fill="#ffffff" stroke="#0f766e"/>
  <text x="254" y="90" font-size="12" font-weight="700" fill="#0f766e">2 · Fish TTS</text>
  <text x="254" y="110" font-size="11" fill="#0f172a">s3-pro-free · 44줄</text>
  <text x="254" y="128" font-size="11" fill="#334155">보이스 5종 고정</text>
  <text x="254" y="146" font-size="11" fill="#334155">문장부호로 호흡 제어</text>
  <text x="254" y="168" font-size="10.5" fill="#64748b">mp3 192k · 무료</text>
  <rect x="460" y="68" width="198" height="116" rx="9" fill="#ffffff" stroke="#0f766e"/>
  <text x="472" y="90" font-size="12" font-weight="700" fill="#0f766e">3 · Vidu</text>
  <text x="472" y="110" font-size="11" fill="#0f172a">S3 아바타 38컷 · 141초</text>
  <text x="472" y="128" font-size="11" fill="#0f172a">Q2-fast i2v 10컷</text>
  <text x="472" y="146" font-size="11" fill="#334155">141 + 284 크레딧</text>
  <text x="472" y="168" font-size="10.5" fill="#64748b">1080×1918 → 1080×1920</text>
  <rect x="678" y="68" width="198" height="116" rx="9" fill="#ffffff" stroke="#0f766e"/>
  <text x="690" y="90" font-size="12" font-weight="700" fill="#0f766e">4 · FFmpeg 합성</text>
  <text x="690" y="110" font-size="11" fill="#0f172a">1080×1920 · 30fps</text>
  <text x="690" y="128" font-size="11" fill="#334155">ASS 자막 70% 위치</text>
  <text x="690" y="146" font-size="11" fill="#334155">BGM 덕킹 −14 dB</text>
  <text x="690" y="168" font-size="10.5" fill="#64748b">H.264 High · AAC 48k</text>
  <rect x="24" y="204" width="272" height="108" rx="9" fill="#ffffff" stroke="#b45309"/>
  <text x="36" y="226" font-size="12" font-weight="700" fill="#b45309">5 · 라우드니스</text>
  <text x="36" y="246" font-size="11" fill="#0f172a">×0.70 헤드룸 → loudnorm 2-pass</text>
  <text x="36" y="264" font-size="11" fill="#0f172a">→ alimiter 0.75 → AAC 256k</text>
  <text x="36" y="282" font-size="11" fill="#334155">마스터 −15.6 LUFS · TP ≤ −1.0</text>
  <text x="36" y="300" font-size="10.5" fill="#64748b">웹 128k · alimiter 0.68</text>
  <rect x="314" y="204" width="272" height="108" rx="9" fill="#ffffff" stroke="#b45309"/>
  <text x="326" y="226" font-size="12" font-weight="700" fill="#b45309">6 · QC 재측정</text>
  <text x="326" y="246" font-size="11" fill="#0f172a">ffprobe · ebur128 · black/freeze</text>
  <text x="326" y="264" font-size="11" fill="#0f172a">faster-whisper small 대조</text>
  <text x="326" y="282" font-size="11" fill="#334155">자막 44/44 · black 0 · freeze 0</text>
  <text x="326" y="300" font-size="10.5" fill="#64748b">08:28 최초 · 08:46 재측정 동일</text>
  <rect x="604" y="204" width="272" height="108" rx="9" fill="#ffffff" stroke="#64748b"/>
  <text x="616" y="226" font-size="12" font-weight="700" fill="#334155">7 · dramafast 플랫폼</text>
  <text x="616" y="246" font-size="11" fill="#0f172a">Next.js 16 · Supabase · Polar</text>
  <text x="616" y="264" font-size="11" fill="#0f172a">1~3화 무료 · 4화부터 잠금</text>
  <text x="616" y="282" font-size="11" fill="#334155">Vitest 42/42 · 실결제 0건</text>
  <text x="616" y="300" font-size="10.5" fill="#64748b">라이브 dramafast.vercel.app</text>
  <text x="24" y="340" font-size="11" fill="#64748b">출처: deliverables/short-drama-pilot/PLAN.md · QC_REPORT.md · work/qc_report.json · dramafast/BOOK_ARCHIVE_PLATFORM.md</text>
</svg>
<figcaption>그림 2. 7단계 파이프라인. 3단계 Vidu와 5~6단계의 수치가 이 글에서 다시 잰 값이다.</figcaption>
</figure>

## 자막이 말보다 0.1초 먼저 뜨는 게 정상이다

자막은 ASS 자막으로 만들었다. 글꼴은 Noto Sans KR 700 64px, 흰색에 검정 외곽선 5px와 그림자 2px, 하단 정렬이고 `MarginV 545`를 줘서 자막 중심이 y≈1343, 화면 높이 1920의 70.0%에 놓인다. 속마음 대사는 《…》로 감싸 바이올렛 이탤릭 62px로 다르게 표시한다. 975px를 넘는 긴 대사는 46~64px로 줄이고 쉼표 경계에서 균형 있게 두 줄로 나눈 뒤 `WrapStyle 2`로 줄바꿈을 고정한다.

자막 시각은 대사 오디오에서 뽑았다. Fish Audio가 돌려준 발화 구간을 VAD 에너지 임계 −35 dB로 찾아, 시작은 발화 시작보다 0.05초 앞에, 끝은 발화 끝보다 0.20초 뒤에 두었다. 자막이 말보다 살짝 먼저 떠야 눈이 따라가기 때문이고, 자막 이벤트 44개는 이렇게 발화와 1:1로 묶인다.

시각이 맞는지 확인하는 방법은 다시 듣게 하는 것이다. 완성 마스터의 오디오를 16 kHz 모노로 풀어 faster-whisper 1.2.1 `small` 모델에 단어 타임스탬프로 넣었다. 자막 창 ±0.12초 안에 중심이 들어오는 단어를 모아 자막 글자와 비교한다. 비교할 때 문장부호와 공백은 빼고 글자와 숫자만 남긴 뒤 SequenceMatcher 유사도를 낸다.

<!--code:work/qc_episodes.py-- (결과 비교부 요약)-->
```python
inw = [w for w in words if (w[0] + w[1]) / 2 >= t0 - 0.12 and (w[0] + w[1]) / 2 <= t1 + 0.12]
sim = SequenceMatcher(None, norm(caption), norm("".join(w[2] for w in inw))).ratio()
# pass when sim >= 0.70 · 44 of 44 captions passed
```

| 화 | 자막 | 일치(≥0.70) | 유사도 mean | 유사도 min | 첫 단어 오프셋 mean | 최대 |
|---|---:|---:|---:|---:|---:|---:|
| EP.01 | 15 | 15/15 | 0.949 | 0.750 | 0.099초 | 0.39초 |
| EP.02 | 16 | 16/16 | 0.936 | 0.750 | 0.252초 | 0.55초 |
| EP.03 | 13 | 13/13 | 0.961 | 0.857 | 0.333초 | 0.63초 |
| 합계 | 44 | 44/44 | 0.949 | 0.750 | 0.228초 | 0.63초 |

44개가 모두 0.70을 넘었고 평균 유사도는 0.936~0.961이다. 첫 단어 오프셋이 양수라는 것은 Whisper가 잡은 첫 단어가 자막 시작보다 늦다는 뜻이다. 자막이 말보다 평균 0.10~0.33초 먼저 떠 있다. 유사도가 낮은 0.75 세 건은 속마음 두 줄(리버브 때문에 음절 하나를 잘못 듣는다)과 2화 로비 대사 한 줄(첫 단어 해고된을 ASR이 놓쳤다)이었다.

<figure>
<img src="/blog/assets/2026-12-26/drama-subsync-ko-1226.png" alt="터미널 캡처: 2026-12-26 Whisper 자막 싱크 재측정. faster-whisper 1.2.1 small, word_timestamps, 창 ±0.12초. EP01 자막 15개 15/15 일치, 유사도 평균 0.949 최소 0.750, 첫 단어 오프셋 0.099초 최대 0.39초. EP02 16개 16/16, 0.936/0.750, 0.252초 최대 0.55초. EP03 13개 13/13, 0.961/0.857, 0.333초 최대 0.63초. 합계 44개 44/44, 평균 유사도 0.936~0.961. 자막 시작 = 발화 시작 − 0.05초, 자막 끝 = 발화 끝 + 0.20초." width="820" height="320" loading="lazy" decoding="async">
<figcaption>그림 3. 08:46에 다시 돌린 자막 싱크 대조. 44개가 모두 기준을 넘었고 첫 단어는 자막이 뜬 뒤에 잡힌다.</figcaption>
</figure>

## 소리는 −15.6 LUFS를 두 번 재서 맞췄다

믹스는 대사·효과음·배경음 세 트랙을 합치는 일이다. 대사는 화자마다 게인을 다르게 주었다. 서린 0, 도윤 +3, 채원 −2.5, 회장 −0.5, 예고 0 dB로 보정하고 보이스 트랙 전체를 RMS −18 dBFS로 맞췄다. 속마음은 `lowpass 6.2k`와 `aecho`로 리버브를 입히고 시작 자리에 귀울림 효과음을 깔았다. 효과음은 numpy로 합성한 오프닝 붐·후시미·틱·귀울림이다. 배경음은 세 트랙을 구간마다 페이드해서 얹고, 보이스 엔벨로프로 −14 dB 덕킹(attack 60 ms, release 420 ms)했다.

마스터 체인은 이렇다. 믹스에 ×0.70 헤드룸을 주고 loudnorm 2-pass(I=−15.6, TP=−1.5, LRA=11)로 맞춘 뒤 `alimiter(0.75)`를 걸고 AAC 256k로 인코딩한다. 웹 경량본은 AAC 128k에 `alimiter(0.68)`를 더한다.

| 화 | 마스터 LUFS | TP dBFS | LRA | 웹 LUFS | 웹 TP | 웹 용량 |
|---|---:|---:|---:|---:|---:|---:|
| EP.01 | −15.7 | −2.1 | 5.6 | −15.8 | −1.9 | 13.17 MB |
| EP.02 | −15.6 | −1.7 | 5.8 | −15.7 | −1.7 | 14.27 MB |
| EP.03 | −15.6 | −1.4 | 5.5 | −15.7 | −1.7 | 13.90 MB |

처음에는 loudnorm 뒤의 트루피크가 −0.3 dBFS까지 올라 클리핑이 났다. 대사·효과음·배경음이 겹치는 순간의 합산 피크가 0 dBFS를 넘었기 때문이다. 그래서 헤드룸 ×0.70과 리미터를 넣었고, 마스터 트루피크가 −2.1·−1.7·−1.4 dBFS로 내려왔다. 웹본은 AAC 128k로 다시 인코딩할 때 피크가 1 dB쯤 솟아서 리미터를 0.68로 더 조였다.

<figure>
<img src="/blog/assets/2026-12-26/drama-qc-ko-1226.png" alt="표 캡처: 세로 숏드라마 1~3화 QC 재측정 2026-12-26 08:46 KST. 마스터 1080×1920 30fps, 길이 53.20·57.99·56.47초, 크기 71.94·49.35·55.88 MB. 마스터 라우드니스 −15.7/−15.6/−15.6 LUFS, 트루피크 −2.1/−1.7/−1.4, LRA 5.6/5.8/5.5. 웹본 13.17·14.27·13.90 MB, −15.8/−15.7/−15.7 LUFS. black 0건, freeze 0건. 자막 ASR 일치 15/15·16/16·13/13, 유사도 0.949/0.936/0.961, 첫 단어 오프셋 0.099/0.252/0.333초." width="820" height="560" loading="lazy" decoding="async">
<figcaption>그림 4. 08:46에 다시 잰 QC 표. 08:28 원자료와 모든 칸이 같았다.</figcaption>
</figure>

## 정지 화면도 매 프레임 움직이게 만들었다

빈 화면과 멈춘 화면은 눈으로 찾기 어려워서 `blackdetect`와 `freezedetect`로 잰다. blackdetect는 0.3초 넘게 검은 화면이 이어지는지, freezedetect는 1.2초 넘게 화소가 거의 그대로인 구간이 있는지 본다. 세 편 모두 검출 0건이다.

정지 스틸 컷이 0건으로 끝난 이유는 `zoompan`이다. 속마음 스틸과 반응 삽입, 엔드카드는 컷마다 1.00에서 1.06~1.10으로 천천히 밀어 넣어 매 프레임 화소가 변한다. 엔드카드도 1.00에서 1.035로 움직인다. 모든 컷에는 대사·효과음·배경음 중 하나와 움직임이 함께 붙어 있다.

## 검수에서 걸린 것 11건은 숫자로 남겼다

파이프라인은 첫 시도에 통과하지 않았다. 걸린 것들을 원인과 함께 적어 두면 다음 회차에서 같은 자리를 두 번 고치지 않는다. 다만 여기 적은 것은 이 파일럿에서 실제로 났던 11건이다.

| # | 증상 | 원인 | 해결 |
|---|---|---|---|
| 1 | TTS "이혼해요" → ASR "이오네요" | 같은 보이스라도 문장에 따라 음절이 뭉개짐 | 문장부호를 바꿔 재생성 |
| 2 | "백수" → "백순", "못 와" → "모두와" | 연음이 뭉개짐 | 말줄임표로 끊어 재생성(4.73→6.09초) |
| 3 | Fish 400 `prosody.speed` | 무료 모델이 speed 미지원 | speed 제거, 문장부호로 호흡 제어 |
| 4 | Vidu S3 `InternalServiceFailure`(E2_15 "뭐?") | 오디오 0.68초로 너무 짧음 | 무음 패딩 2.28초로 재요청 → 성공(3크레딧, 실패분 환불 0) |
| 5 | 아바타 출력 1080×1918 | 9:16 출력의 2px 손실 | 합성에서 1080×1920으로 정규화 |
| 6 | EP01 b-roll 구간 BGM −91 dB | filter_complex 입력 인덱스 오류 | 인덱스 수정, numpy 엔벨로프 덕킹으로 교체 |
| 7 | loudnorm 뒤 TP −0.3 dBFS·클리핑 | 보이스·SFX·BGM 합산 피크 초과 | ×0.70 헤드룸 + `alimiter 0.75` |
| 8 | 웹본 TP −0.5 dBFS | AAC 128k 재인코딩 오버슈트 | 웹 인코딩에 `alimiter 0.68` |
| 9 | faster-whisper PyAV TypeError | PyAV 버전 불일치 | ffmpeg로 16k WAV를 풀어 numpy로 입력 |
| 10 | 배치 셸 타임아웃으로 아바타 클립 유실 | 제출 후 결과 미회수 | 재개형 배치로 재제출, 약 7크레딧 손실을 원장에 기록 |
| 11 | 자막 두 줄 겹침 | 29~36자 긴 대사가 1080px에 1줄로 안 들어감 | 46~64px 자동 축소, 쉼표 경계에서 두 줄 |

## 화면·소리·자막을 각각 다른 도구로 쟀고 다시 쟀다

오늘 검수에 쓴 도구는 다섯이다. ffprobe로 해상도·프레임·코덱·길이·크기를 읽고, `ebur128=peak=true`로 LUFS·LRA·트루피크를, blackdetect·freezedetect로 빈 화면과 정지 구간을, faster-whisper로 자막 싱크를 쟀다. 08:28에 처음 잰 결과를 `work/qc_report.json`에 남겼고, 08:46에 같은 스크립트로 다시 돌려 원자료와 모든 칸이 같다는 것을 확인했다.

이 검사가 증명하지 않는 것도 함께 적는다. 44/44는 사람이 귀를 대고 받아쓴 정답지와 비교한 값이 아니고 ASR 대조 결과다. 유사도 0.70, ±0.12초, 1.2초 정지 같은 기준선은 우리가 정한 값이다. 립싱크의 자연스러움이나 연기 품질, 음성의 감정 표현은 수치로 재지 않았다. 사람 청취 테스트는 아직 하지 않았다.

1~3화는 무료로 열어 둔 파일럿이고 4화부터 잠금 회차로 둔다. 3화 마지막 6초에 EP.04 예고를 깔고 엔드카드에 "4화부터 코인 · VIP 공개"를 적었다. 그 화면을 받을 플랫폼은 오늘 쉽패스트 스택(Next.js 16·Supabase·Polar)으로 만든 `dramafast`다. 공유 Supabase 프로젝트 안에 `drama_` 접두 테이블 8종을 RLS 켜고 따로 두었고, Vitest 42/42·`tsc`·`eslint`·`next build`를 통과했다. 실결제는 0건이고, 세 편의 영상은 아직 플랫폼에 올리지 않은 채 확인을 기다리고 있다.

---

**참고 자료**

- 영문판 — An AI-Made Vertical Drama: How Do We Check That 44 Subtitles Line Up With the Sound?: https://changgi.archives.ai.kr/blog/en/posts/short-drama-pilot-qc.html
- dramafast (라이브) — https://dramafast.vercel.app
- Faster-Whisper (word timestamps) — https://github.com/SYSTRAN/faster-whisper
- FFmpeg filters — ebur128 · blackdetect · freezedetect — https://ffmpeg.org/ffmpeg-filters.html
- 지난 글 — 게이트 74단계를 지나며 알게 된 것 — 에이전트를 믿는 일은 실패 목록을 쓰는 일이다: https://changgi.archives.ai.kr/blog/posts/agent-retro-failure-list.html
- 지난 글 — 강의 시작 44분 만에 화면 공유가 막혔을 때, 무엇이 50명의 실습을 살렸나: https://changgi.archives.ai.kr/blog/posts/fiu-offline-portal-fallback.html
