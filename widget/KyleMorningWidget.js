// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-blue; icon-glyph: sunrise;

/*
 * Kyle Morning — 송창기 아침 브리핑 위젯 (Scriptable · iOS 17+)
 * ---------------------------------------------------------------
 * 작은(Small) · 중간(Medium) · 큰(Large) 위젯을 모두 지원한다.
 *
 *  1) https://changgi.archives.ai.kr/widget-feed.json 피드를 읽어
 *  2) 다크/라이트 모드에 맞춘 글래스 카드로 오늘을 그린다.
 *  3) D-day 와 100일 도전 Day N 은 기기에서 오늘 날짜로 다시 계산하므로,
 *     피드를 며칠 안 고쳐도 숫자가 어긋나지 않는다.
 *  4) 탭: 본문 → 포트폴리오(https://changgi.archives.ai.kr) · 제목의 「파클 비서실 ↗」 → 파클 비서실 미니앱
 *
 * 피드 주소를 바꾸려면 아래 FEED_URL 만 고치면 된다.
 */

const FEED_URL = "https://changgi.archives.ai.kr/widget-feed.json";
const CACHE_FILE = "kyle-morning-feed.json";
const REFRESH_MINUTES = 30;

const DEFAULT_LINKS = {
  portfolio: "https://changgi.archives.ai.kr/",
  secretariat: "pickle://mini-app?id=8171f479-d410-4874-be61-1a1a48472cc2",
};

// 네트워크도 캐시도 없을 때 첫 화면이라도 그릴 수 있는 최소 피드.
// 날짜만 있어서 언제 켜도 D-day·Day N 이 맞는다.
const FALLBACK_FEED = {
  version: 1,
  title: "Kyle Morning",
  subtitle: "매일 아침, 오늘 할 것만",
  date: "",
  updatedAt: "",
  links: DEFAULT_LINKS,
  challenge: {
    title: "100일 도전",
    startDate: "2026-12-24",
    endDate: "2027-04-02",
    day: 1,
    total: 100,
    remaining: 99,
    goals: ["AI 첫 유료 매출", "AI 음악 차트 1위 · 유튜브 1,000명", "글로벌 AI 영화제 · 해커톤 수상"],
  },
  deadlines: [
    { id: "toss-bank", title: "토스뱅크 AI Manager", due: "2026-12-27" },
    { id: "arena-zero-open", title: "Arena Zero 제출 시작", due: "2026-12-31", time: "07:00" },
    { id: "komca", title: "음저협 AI 음악 신탁", due: "2027-01-04", time: "10:00" },
  ],
  studio: null,
  series: null,
  line: { date: "", text: "", default: "오늘 하나만 끝내면 내일이 가볍다." },
  lines: {},
  defaultLine: "오늘 하나만 끝내면 내일이 가볍다.",
};

// ── 색 ────────────────────────────────────────────────────────────
const DARK = {
  bg: ["#0B1324", "#16233F", "#0C1424"],
  glass: new Color("#FFFFFF", 0.07),
  glassStrong: new Color("#FFFFFF", 0.11),
  glassBorder: new Color("#FFFFFF", 0.14),
  text: new Color("#F2F6FC"),
  sub: new Color("#9FB0C8"),
  faint: new Color("#6F819B"),
  accent: new Color("#6EC1FF"),
  warn: new Color("#FFC46B"),
  urgent: new Color("#FF8B7E"),
  accentHex: "#6EC1FF",
  warnHex: "#FFC46B",
  urgentHex: "#FF8B7E",
  track: new Color("#FFFFFF", 0.13),
  chipBgAlpha: 0.18,
};
const LIGHT = {
  bg: ["#F4F8FE", "#E8F0FB", "#FBF5EC"],
  glass: new Color("#FFFFFF", 0.62),
  glassStrong: new Color("#FFFFFF", 0.80),
  glassBorder: new Color("#1B2A4A", 0.08),
  text: new Color("#101A2C"),
  sub: new Color("#54627A"),
  faint: new Color("#8794A8"),
  accent: new Color("#1F6FEB"),
  warn: new Color("#A96200"),
  urgent: new Color("#C63B2A"),
  accentHex: "#1F6FEB",
  warnHex: "#A96200",
  urgentHex: "#C63B2A",
  track: new Color("#1B2A4A", 0.10),
  chipBgAlpha: 0.12,
};

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const CIRCLED = ["①", "②", "③", "④", "⑤"];

// ── 작은 유틸 ────────────────────────────────────────────────────
const F = (size, weight) => Font[(weight || "regular") + "SystemFont"](size);

function parseDateOnly(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}
function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
function daysBetween(a, b) {
  return Math.round((startOfDay(a) - startOfDay(b)) / 86400000);
}
function dateKey(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function dateShort(d) {
  return `${d.getMonth() + 1}.${d.getDate()} ${WEEKDAYS[d.getDay()]}`;
}
function dateLong(d) {
  return `${d.getMonth() + 1}월 ${d.getDate()}일 ${WEEKDAYS[d.getDay()]}요일`;
}
function dotDate(iso) {
  return String(iso || "").replace(/-/g, ".");
}
function updatedClock(feed) {
  const m = /T(\d{2}):(\d{2})/.exec(String(feed.updatedAt || feed.generatedAt || ""));
  return m ? `${m[1]}:${m[2]} 갱신` : "";
}

// ── 피드 읽기 ────────────────────────────────────────────────────
function isValidFeed(f) {
  return !!f && typeof f === "object" && f.challenge && typeof f.challenge.startDate === "string" && Array.isArray(f.deadlines);
}

async function loadFeed() {
  const fm = FileManager.local();
  const cachePath = fm.joinPath(fm.documentsDirectory(), CACHE_FILE);

  try {
    const req = new Request(FEED_URL);
    req.timeoutInterval = 12;
    req.headers = { "Cache-Control": "no-cache" };
    const feed = await req.loadJSON();
    if (isValidFeed(feed)) {
      try { fm.writeString(cachePath, JSON.stringify(feed)); } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백
      return { feed, source: "live" };
    }
  } catch (e) {
    // 아래 캐시·기본값으로 내려간다
  }

  try {
    if (fm.fileExists(cachePath)) {
      const cached = JSON.parse(fm.readString(cachePath));
      if (isValidFeed(cached)) return { feed: cached, source: "cache" };
    }
  } catch (e) {}  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 빈 catch — localStorage·DOM API 실패 무시(사파리 프라이빗 모드 등) — 의도된 폴백

  return { feed: FALLBACK_FEED, source: "fallback" };
}

// ── 날짜 계산 ────────────────────────────────────────────────────
function challengeInfo(feed, now) {
  const ch = feed.challenge || {};
  const start = parseDateOnly(ch.startDate) || startOfDay(now);
  const end = parseDateOnly(ch.endDate) || start;
  const total = Math.max(1, daysBetween(end, start) + 1);
  const day = Math.max(1, Math.min(total, daysBetween(now, start) + 1));
  return {
    title: ch.title || "100일 도전",
    startDate: ch.startDate,
    endDate: ch.endDate,
    total,
    day,
    remaining: Math.max(0, total - day),
    goals: Array.isArray(ch.goals) ? ch.goals : [],
  };
}

function deadlineList(feed, now) {
  const today = startOfDay(now);
  const out = [];
  for (const d of feed.deadlines || []) {
    const due = parseDateOnly(d.due);
    if (!due) continue;
    const n = daysBetween(due, today);
    if (n < 0) continue; // 지난 마감은 위젯에서 숨긴다
    out.push({ d, n, label: n === 0 ? "D-DAY" : `D-${n}` });
  }
  out.sort(
    (a, b) =>
      a.n - b.n ||
      (b.d.priority || 0) - (a.d.priority || 0) ||
      String(a.d.time || "99:99").localeCompare(String(b.d.time || "99:99"))
  );
  return out;
}

// 칩 색은 hex 문자열로 돌려준다 (Color 에서 다시 만든다)
function tintFor(n, T) {
  if (n <= 1) return T.urgentHex;
  if (n <= 4) return T.warnHex;
  return T.accentHex;
}

function todayLine(feed, now) {
  const key = dateKey(now);
  const lines = feed.lines || {};
  if (lines[key]) return lines[key];
  if (feed.line && feed.line.date === key && feed.line.text) return feed.line.text;
  return feed.defaultLine || (feed.line && feed.line.text) || "";
}

// ── 그리기 도우미 ────────────────────────────────────────────────
function makeGradient(colors) {
  const g = new LinearGradient();
  g.colors = colors.map((c) => new Color(c));
  g.locations = colors.map((_, i) => (colors.length === 1 ? 0 : i / (colors.length - 1)));
  g.startPoint = new Point(0, 0);
  g.endPoint = new Point(1, 1);
  return g;
}

function text(parent, str, opts) {
  const t = parent.addText(String(str));
  t.font = F(opts.size, opts.weight);
  t.textColor = opts.color;
  if (opts.lineLimit != null) t.lineLimit = opts.lineLimit;
  if (opts.minScale != null) t.minimumScaleFactor = opts.minScale;
  if (opts.opacity != null) t.textOpacity = opts.opacity;
  return t;
}

function card(parent, T, o) {
  const c = parent.addStack();
  c.layoutVertically();
  c.backgroundColor = o && o.strong ? T.glassStrong : T.glass;
  c.borderWidth = 0.8;
  c.borderColor = T.glassBorder;
  c.cornerRadius = (o && o.radius) || 15;
  const p = (o && o.padding) || [9, 12, 10, 12];
  c.setPadding(p[0], p[1], p[2], p[3]);
  c.spacing = (o && o.spacing) || 0;
  return c;
}

/** 글래스 바탕에 얹는 진행 막대 이미지 (DrawContext) */
function barImage(width, height, frac, fill, track) {
  const ctx = new DrawContext();
  ctx.size = new Size(width, height);
  ctx.respectScreenScale = true;
  ctx.opaque = false;
  const r = height / 2;

  ctx.setFillColor(track);
  let p = new Path();
  p.addRoundedRect(new Rect(0, 0, width, height), r, r);
  ctx.addPath(p);
  ctx.fillPath();

  const fw = Math.max(height, Math.min(width, width * Math.max(0, Math.min(1, frac))));
  ctx.setFillColor(fill);
  p = new Path();
  p.addRoundedRect(new Rect(0, 0, fw, height), r, r);
  ctx.addPath(p);
  ctx.fillPath();

  return ctx.getImage();
}

function addBar(parent, width, height, frac, fill, track) {
  const img = parent.addImage(barImage(width, height, frac, fill, track));
  img.imageSize = new Size(width, height);
  return img;
}

/** D-day 칩 (작은 둥근 배지) */
function chip(parent, label, tintHex, T) {
  const s = parent.addStack();
  s.backgroundColor = new Color(tintHex, T.chipBgAlpha);
  s.cornerRadius = 6;
  s.setPadding(2, 5, 2, 5);
  s.centerAlignContent();
  text(s, label, { size: 9.5, weight: "bold", color: new Color(tintHex), lineLimit: 1 });
  return s;
}

/** 마감 한 줄 — compact: 제목만 · wide: 제목 오른쪽에 메모 · stack: 제목 아래 메모 */
function deadlineRow(parent, item, T, mode, url) {
  const { d, n, label } = item;
  const row = parent.addStack();
  row.centerAlignContent();
  row.spacing = 6;
  chip(row, label, tintFor(n, T), T);

  const title = (d.time ? `${d.time}  ` : "") + d.title;
  if (mode === "wide") {
    text(row, title, { size: 12, weight: "semibold", color: T.text, lineLimit: 1, minScale: 0.78 });
    row.addSpacer(null);
    if (d.note) text(row, d.note, { size: 9.5, weight: "regular", color: T.sub, lineLimit: 1, minScale: 0.68 });
  } else {
    const col = row.addStack();
    col.layoutVertically();
    col.spacing = 0;
    text(col, title, {
      size: mode === "stack" ? 12 : 11.5,
      weight: "semibold",
      color: T.text,
      lineLimit: 1,
      minScale: 0.72,
    });
    if (mode === "stack" && d.note) {
      text(col, d.note, { size: 9.5, weight: "regular", color: T.sub, lineLimit: 1, minScale: 0.78 });
    }
  }
  if (url && (d.url || url)) row.url = d.url || url;
  return row;
}

// ── Small ────────────────────────────────────────────────────────
function buildSmall(w, feed, T, now, portfolioUrl) {
  const ch = challengeInfo(feed, now);
  const list = deadlineList(feed, now);

  const head = w.addStack();
  head.centerAlignContent();
  text(head, "Kyle Morning", { size: 10.5, weight: "semibold", color: T.sub });
  head.addSpacer();
  text(head, dateShort(now), { size: 10.5, weight: "medium", color: T.faint });

  w.addSpacer(5);

  const dayRow = w.addStack();
  dayRow.bottomAlignContent();
  text(dayRow, `Day ${ch.day}`, { size: 30, weight: "heavy", color: T.text, lineLimit: 1, minScale: 0.7 });
  text(dayRow, ` / ${ch.total}`, { size: 12, weight: "medium", color: T.sub });

  w.addSpacer(4);
  addBar(w, 128, 5, ch.day / ch.total, T.accent, T.track);
  w.addSpacer(7);

  if (list.length === 0) {
    text(w, "새 마감 없음", { size: 12, weight: "medium", color: T.sub, lineLimit: 1 });
  } else {
    deadlineRow(w, list[0], T, "compact", null);
    if (list.length > 1) {
      w.addSpacer(3);
      deadlineRow(w, list[1], T, "compact", null);
    }
  }

  w.addSpacer(null); // 바닥 여백을 밀어 준다

  const bits = [];
  if (feed.studio && feed.studio.count) bits.push(`AiM ${feed.studio.count}${feed.studio.unit || ""}`);
  if (feed.series && feed.series.done) bits.push(`성탄 ${feed.series.next ? `${feed.series.next} 전` : `${feed.series.done}${feed.series.unit || ""}`}`);
  if (bits.length) {
    text(w, bits.join("  ·  "), { size: 9.5, weight: "medium", color: T.faint, lineLimit: 1, minScale: 0.8 });
  } else {
    text(w, "탭 → 포트폴리오", { size: 9.5, weight: "regular", color: T.faint, lineLimit: 1 });
  }

  w.url = portfolioUrl;
}

// ── Medium ───────────────────────────────────────────────────────
function buildMedium(w, feed, T, now, portfolioUrl, secretariatUrl) {
  const ch = challengeInfo(feed, now);
  const list = deadlineList(feed, now);

  // 머리: 제목(탭 → 파클 비서실) · 날짜 · 갱신 시각
  const head = w.addStack();
  head.centerAlignContent();
  head.spacing = 5;
  head.url = secretariatUrl;
  text(head, "Kyle Morning", { size: 12.5, weight: "bold", color: T.text });
  text(head, "파클 비서실 ↗", { size: 9.5, weight: "semibold", color: T.accent });
  head.addSpacer();
  text(head, dateLong(now), { size: 10.5, weight: "medium", color: T.sub });
  const clock = updatedClock(feed);
  if (clock) {
    head.addSpacer(5);
    text(head, clock, { size: 9.5, weight: "regular", color: T.faint });
  }

  w.addSpacer(6);

  // 본문 글래스 카드: 왼쪽(100일 도전) + 오른쪽(다음 마감)
  const hero = card(w, T, { padding: [9, 12, 10, 12], radius: 16, spacing: 0 });
  const cols = hero.addStack();
  cols.layoutHorizontally();
  cols.topAlignContent();
  cols.spacing = 12;

  const left = cols.addStack();
  left.layoutVertically();
  left.spacing = 0;
  text(left, ch.title, { size: 9.5, weight: "semibold", color: T.sub });
  left.addSpacer(1);
  const dayRow = left.addStack();
  dayRow.bottomAlignContent();
  text(dayRow, `Day ${ch.day}`, { size: 25, weight: "heavy", color: T.text, lineLimit: 1, minScale: 0.7 });
  text(dayRow, ` / ${ch.total}`, { size: 10.5, weight: "medium", color: T.sub });
  left.addSpacer(3);
  addBar(left, 120, 5, ch.day / ch.total, T.accent, T.track);
  left.addSpacer(3);
  text(left, `남은 ${ch.remaining}일 · ~${dotDate(ch.endDate)}`, { size: 9.5, weight: "medium", color: T.faint, lineLimit: 1, minScale: 0.8 });

  const right = cols.addStack();
  right.layoutVertically();
  right.spacing = 0;
  const rh = right.addStack();
  rh.centerAlignContent();
  text(rh, "다음 마감", { size: 9.5, weight: "semibold", color: T.sub });
  rh.addSpacer();
  const shown = Math.min(3, list.length);
  if (list.length > shown) text(rh, `외 ${list.length - shown}건`, { size: 9, weight: "regular", color: T.faint });

  right.addSpacer(2);
  if (list.length === 0) {
    text(right, "새 마감 없음", { size: 11.5, weight: "medium", color: T.sub, lineLimit: 1 });
  } else {
    for (let i = 0; i < shown; i++) {
      if (i > 0) right.addSpacer(3);
      deadlineRow(right, list[i], T, "compact", portfolioUrl);
    }
  }

  w.addSpacer(null); // 한 줄 브리핑을 바닥에 붙인다

  const line = todayLine(feed, now);
  if (line) {
    text(w, line, { size: 11, weight: "medium", color: T.text, lineLimit: 1, minScale: 0.72 });
  }

  w.url = portfolioUrl;
}

// ── Large ────────────────────────────────────────────────────────
function buildLarge(w, feed, T, now, portfolioUrl, secretariatUrl) {
  const ch = challengeInfo(feed, now);
  const list = deadlineList(feed, now);

  // 머리
  const head = w.addStack();
  head.centerAlignContent();
  head.spacing = 5;
  head.url = secretariatUrl;
  text(head, "Kyle Morning", { size: 13, weight: "bold", color: T.text });
  text(head, "파클 비서실 ↗", { size: 9.5, weight: "semibold", color: T.accent });
  head.addSpacer();
  text(head, dateLong(now), { size: 11, weight: "medium", color: T.sub });
  const clock = updatedClock(feed);
  if (clock) {
    head.addSpacer(5);
    text(head, clock, { size: 9.5, weight: "regular", color: T.faint });
  }

  w.addSpacer(6);

  // 100일 도전 히어로
  const hero = card(w, T, { padding: [8, 12, 9, 12], radius: 16 });
  const hTop = hero.addStack();
  hTop.centerAlignContent();
  text(hTop, ch.title, { size: 10, weight: "semibold", color: T.sub });
  hTop.addSpacer();
  text(hTop, `D-${ch.remaining}`, { size: 10.5, weight: "semibold", color: T.accent });

  hero.addSpacer(1);
  const dayRow = hero.addStack();
  dayRow.bottomAlignContent();
  text(dayRow, `Day ${ch.day}`, { size: 30, weight: "heavy", color: T.text, lineLimit: 1, minScale: 0.7 });
  text(dayRow, ` / ${ch.total}`, { size: 12, weight: "medium", color: T.sub });
  dayRow.addSpacer();
  text(dayRow, `~ ${dotDate(ch.endDate)}`, { size: 10, weight: "medium", color: T.faint });

  hero.addSpacer(3);
  addBar(hero, 292, 6, ch.day / ch.total, T.accent, T.track);

  if (ch.goals.length) {
    hero.addSpacer(5);
    const goals = ch.goals.map((g, i) => `${CIRCLED[i] || "·"} ${g}`).join("   ");
    text(hero, goals, { size: 9.5, weight: "medium", color: T.sub, lineLimit: 1, minScale: 0.62 });
  }

  w.addSpacer(6);

  // 마감 카드
  const dl = card(w, T, { padding: [8, 12, 9, 12], radius: 16 });
  const dh = dl.addStack();
  dh.centerAlignContent();
  text(dh, "다음 마감", { size: 10, weight: "semibold", color: T.sub });
  dh.addSpacer();
  if (list.length > 4) text(dh, `외 ${list.length - 4}건`, { size: 9, weight: "regular", color: T.faint });
  dl.addSpacer(3);

  if (list.length === 0) {
    text(dl, "새 마감 없음", { size: 12, weight: "medium", color: T.sub, lineLimit: 1 });
  } else {
    const rows = Math.min(4, list.length);
    for (let i = 0; i < rows; i++) {
      if (i > 0) dl.addSpacer(3);
      deadlineRow(dl, list[i], T, "wide", portfolioUrl);
    }
  }

  w.addSpacer(6);

  // 아래 두 칸: AiM 스튜디오 · 성탄 시리즈
  const mini = w.addStack();
  mini.layoutHorizontally();
  mini.spacing = 8;
  mini.topAlignContent();

  if (feed.studio && feed.studio.goal) {
    const s = card(mini, T, { padding: [7, 11, 8, 11], radius: 14 });
    s.size = new Size(0, 0);
    text(s, feed.studio.label || "스튜디오", { size: 9.5, weight: "semibold", color: T.sub, lineLimit: 1 });
    s.addSpacer(1);
    const r = s.addStack();
    r.bottomAlignContent();
    text(r, String(feed.studio.count), { size: 17, weight: "heavy", color: T.text, lineLimit: 1 });
    text(r, ` / ${Number(feed.studio.goal).toLocaleString()}${feed.studio.unit || ""}`, { size: 9.5, weight: "medium", color: T.sub, lineLimit: 1 });
    s.addSpacer(3);
    addBar(s, 128, 4, feed.studio.count / feed.studio.goal, T.accent, T.track);
    if (feed.studio.note) {
      s.addSpacer(3);
      text(s, feed.studio.note, { size: 8.5, weight: "regular", color: T.faint, lineLimit: 1, minScale: 0.75 });
    }
  }
  if (feed.series && feed.series.done != null) {
    const s = card(mini, T, { padding: [7, 11, 8, 11], radius: 14 });
    text(s, feed.series.label || "시리즈", { size: 9.5, weight: "semibold", color: T.sub, lineLimit: 1 });
    s.addSpacer(1);
    const r = s.addStack();
    r.bottomAlignContent();
    text(r, String(feed.series.done), { size: 17, weight: "heavy", color: T.text, lineLimit: 1 });
    text(r, ` ${feed.series.unit || "EP"} 완료`, { size: 9.5, weight: "medium", color: T.sub, lineLimit: 1 });
    r.addSpacer();
    if (feed.series.next) text(r, `다음 ${feed.series.next}`, { size: 9.5, weight: "semibold", color: T.accent, lineLimit: 1 });
    if (feed.series.name) {
      s.addSpacer(3);
      text(s, `「${feed.series.name}」`, { size: 8.5, weight: "regular", color: T.faint, lineLimit: 1, minScale: 0.75 });
    }
  }

  w.addSpacer(null); // 남는 높이는 여기서 흡수

  const line = todayLine(feed, now);
  if (line) {
    text(w, line, { size: 11, weight: "medium", color: T.text, lineLimit: 2, minScale: 0.8 });
  }

  w.url = portfolioUrl;
}

// ── 조립 ────────────────────────────────────────────────────────
function buildWidget(feed, family) {
  const now = new Date();
  const T = Device.isUsingDarkAppearance() ? DARK : LIGHT;
  const links = Object.assign({}, DEFAULT_LINKS, feed.links || {});
  const portfolioUrl = links.portfolio || DEFAULT_LINKS.portfolio;
  const secretariatUrl = links.secretariat || DEFAULT_LINKS.secretariat;

  const w = new ListWidget();
  const isLarge = family === "large" || family === "extraLarge";
  w.setPadding(isLarge ? 12 : 14, 16, isLarge ? 12 : 14, 16);
  w.spacing = 0;
  w.backgroundGradient = makeGradient(T.bg);
  w.refreshAfterDate = new Date(Date.now() + REFRESH_MINUTES * 60000);

  if (family === "small") buildSmall(w, feed, T, now, portfolioUrl);
  else if (isLarge) buildLarge(w, feed, T, now, portfolioUrl, secretariatUrl);
  else buildMedium(w, feed, T, now, portfolioUrl, secretariatUrl);

  return w;
}

async function previewInApp(feed) {
  const a = new Alert();
  a.title = "Kyle Morning 미리보기";
  a.message = `피드 ${feed.date || "기본값"} · 크기를 골라 주세요`;
  a.addAction("Small");
  a.addAction("Medium");
  a.addAction("Large");
  a.addCancelAction("닫기");
  const idx = await a.presentSheet();
  if (idx === -1) return;
  const fam = ["small", "medium", "large"][idx];
  const w = buildWidget(feed, fam);
  if (fam === "small") await w.presentSmall();
  else if (fam === "medium") await w.presentMedium();
  else await w.presentLarge();
}

(async () => {
  const { feed } = await loadFeed();
  const family = config.widgetFamily || "medium";

  if (config.runsInWidget) {
    Script.setWidget(buildWidget(feed, family));
  } else {
    await previewInApp(feed);
  }
  Script.complete();
})();
