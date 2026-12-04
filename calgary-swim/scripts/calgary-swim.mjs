#!/usr/bin/env node
// Calgary drop-in swim check. Answers "can I swim?" in one command, no browser needed.
// usage: calgary-swim.mjs [--class "Public Swim"] [--days 1] [--facility Southland] [--json] [--selftest]
const BASE = "https://liveandplay.calgary.ca";
const UA = process.env.SWIM_UA || "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Safari/537.36";

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf("--" + n); return i < 0 ? d : (args[i + 1] ?? true); };
const wantClass = String(flag("class", "Public Swim"));
const days = Math.max(1, Number(flag("days", 1)));
const onlyFacility = flag("facility", null);
const asJson = args.includes("--json");

const text = (s) => s.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

export function parseCards(html) {
  const out = [];
  const blocks = html.split('<div class="card mb-4">').slice(1);
  for (const b of blocks) {
    const name = b.match(/<h4[^>]*>([\s\S]*?)<\/h4>/);
    const date = b.match(/fa-calendar-alt[\s\S]*?<\/span>\s*([^<]+)</);
    const time = b.match(/fa-clock[\s\S]*?<\/span>\s*([^<]+?)\s*<span class="text-muted d-duration">\((\d+)\s*mins\)/);
    const loc = b.match(/d-location[\s\S]*?<\/span>\s*([^<]*?)<a|d-location[\s\S]*?<\/span>\s*([^<]*?)<\/p>/);
    const venue = b.match(/d-venue[\s\S]*?<\/span>\s*([^<]*?)<a|d-venue[\s\S]*?<\/span>\s*([^<]*?)<\/p>/);
    const spaces = b.match(/fa-hashtag[\s\S]*?<\/span>\s*(\d+)/);
    const status = b.match(/<div class="card-footer">[\s\S]*?>([^<>]{2,40})<\/span>/);
    if (!name || !date || !time) continue;
    const cls = text(name[1]);
    if (/Browser Unsupported/i.test(cls)) continue;
    out.push({
      name: cls,
      date: text(date[1]),
      span: text(time[1]),
      mins: Number(time[2]),
      location: text(loc?.[1] || loc?.[2] || ""),
      venue: text(venue?.[1] || venue?.[2] || ""),
      spaces: spaces ? Number(spaces[1]) : null,
      status: status ? text(status[1]) : "",
    });
  }
  return out;
}

export function parseDate(s) {
  const m = s.match(/(\d{1,2})-([A-Za-z]{3})-(\d{2})/);
  if (!m) return null;
  const mo = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].indexOf(m[2].toLowerCase());
  return new Date(2000 + Number(m[3]), mo, Number(m[1]));
}
export function minutes(hhmm) {
  const m = hhmm.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!m) return 0;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return h * 60 + Number(m[2]);
}
const hhmm = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
export function startEnd(span, mins) {
  const s = minutes(span.split(/\s*-\s*/)[0]);
  return [s, s + mins];
}

export function filterSessions(sessions, { wantClass, days, onlyFacility, today = new Date() }) {
  const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const t1 = new Date(t0.getTime() + days * 864e5);
  return sessions
    .map((s) => ({ ...s, d: parseDate(s.date) }))
    .filter((s) => s.d && s.d >= t0 && s.d < t1)
    .filter((s) => s.name.toLowerCase().includes(wantClass.toLowerCase()))
    .filter((s) => !onlyFacility || s.venue.toLowerCase().replace(/\s+/g, "").includes(String(onlyFacility).toLowerCase().replace(/\s+/g, "")))
    .sort((a, b) => (a.d - b.d) || (startEnd(a.span, a.mins)[0] - startEnd(b.span, b.mins)[0]));
}

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fetchHtml = async (u) => {
  const r = await fetch(u, { headers: { "user-agent": UA } });
  if (!r.ok) throw new Error(`${r.status} ${u}`);
  return r.text();
};

async function facilitySlugs() {
  const h = await fetchHtml(BASE + "/REGPROG/public/category/browse/AquaticCentres");
  return [...new Set([...h.matchAll(/href="\/REGPROG\/public\/category\/browse\/([A-Za-z0-9]+)"[^>]*>\s*More/g)].map((m) => m[1]))];
}

async function facilitySessions(slug, extraDays) {
  const html = await fetchHtml(`${BASE}/REGPROG/public/category/browse/${slug}DropinSchedule`);
  const out = parseCards(html);
  const guid = html.match(/CategoryGUID=([0-9a-fA-F-]{36})/)?.[1];
  if (!guid) return out;
  const today = new Date();
  for (let i = 1; i < extraDays; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    try {
      out.push(...parseCards(await fetchHtml(`${BASE}/REGPROG/public/Category/ClassList?CategoryGUID=${guid}&StartDate=${iso(d)}&Participant=00000000-0000-0000-0000-000000000000`)));
    } catch { /* one day failing must not kill the whole answer */ }
  }
  return out;
}

async function allSessions(extraDays) {
  const slugs = await facilitySlugs();
  const pages = await Promise.all(slugs.map((s) => facilitySessions(s, extraDays).catch(() => [])));
  return pages.flat();
}

if (args.includes("--selftest")) {
  const sample = `<div class="card mb-4"><div class="card-header"><h4>Public Swim</h4></div><div class="card-body">
  <p class="card-text"><span class="class-label"><i class="fal fa-calendar-alt"></i> Date:</span> Thu, 12-Nov-26 </p>
  <p class="card-text"><span class="class-label"><i class="fal fa-clock"></i> Time:</span> 3:00 PM - 4:00 PM <span class="text-muted d-duration">(60 mins)</span></p>
  <p class="card-text d-location"><span class="class-label">Location:</span>Canyon Meadows Pool <a>x</a></p>
  <p class="card-text d-venue"><span class="class-label">Venue:</span>Canyon Meadows <a>x</a></p>
  <p class="card-text"><span class="class-label"><i class="fal fa-hashtag"></i> Spaces:</span> 80 </p>
  </div><div class="card-footer"><span class="btn disabled">Drop-in Only</span></div></div>
  <div class="card mb-4"><div class="card-header"><h4><i class="fal fa-exclamation-triangle"></i> Browser Unsupported</h4></div></div>`;
  const cards = parseCards(sample);
  const c = cards[0];
  const ok1 = cards.length === 1 && c.name === "Public Swim" && c.spaces === 80 && c.mins === 60 && c.status === "Drop-in Only";
  const today = new Date(2026, 10, 12);
  const f1 = filterSessions(cards, { wantClass: "Public Swim", days: 1, onlyFacility: null, today });
  const f2 = filterSessions(cards, { wantClass: "Lane Swim", days: 1, onlyFacility: null, today });
  const f3 = filterSessions(cards, { wantClass: "Public Swim", days: 1, onlyFacility: null, today: new Date(2026, 10, 13) });
  const [s0, e0] = startEnd(c.span, c.mins);
  const ok2 = f1.length === 1 && f2.length === 0 && f3.length === 0 && s0 === 900 && e0 === 960 && hhmm(e0) === "16:00";
  console.log(ok1 && ok2 ? "SELFTEST PASS" : `SELFTEST FAIL cards=${JSON.stringify(cards)} f1=${f1.length} f2=${f2.length} f3=${f3.length} s0=${s0} e0=${e0}`);
  process.exit(ok1 && ok2 ? 0 : 1);
}

const sessions = filterSessions(await allSessions(days), { wantClass, days, onlyFacility });
if (asJson) { console.log(JSON.stringify(sessions.map(({ d, ...s }) => s), null, 1)); }
else if (!sessions.length) {
  console.log(`No ${wantClass} sessions in the next ${days} day(s).`);
} else {
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  console.log(`${wantClass} - next ${days} day(s), ${sessions.length} session(s), read ${hhmm(nowMin)}`);
  for (const s of sessions) {
    const [st, en] = startEnd(s.span, s.mins);
    const sameDay = s.d.toDateString() === now.toDateString();
    const state = !sameDay ? "" : (st > nowMin ? " [later today]" : en > nowMin ? " [running now]" : " [over]");
    const book = /drop-in/i.test(s.status) ? "no booking" : (s.status || "?");
    console.log(`${s.d.getMonth() + 1}/${s.d.getDate()} ${hhmm(st)}-${hhmm(en)} ${s.venue} | ${s.location.replace(s.venue, "").trim() || "pool"} | ${s.spaces ?? "?"} spaces | ${book}${state}`);
  }
}
