import Fuse from "fuse.js";
import { byCode, events, human, iso, monthSlug, MONTHS, sectors, states } from ".";
import { bills } from "./bills"; import { festivals } from "./more"; import { rankings } from "./rankings"; import { pages } from "./ministries"; import { topics } from "./topics"; import { districts } from "./districts"; import { trips } from "./trips";
export interface Hit { t: string; s: string; k: string; href: string; ev?: number }
const alias: Record<string, string> = { DL: "dilli new delhi ncr नई दिल्ली", UP: "lucknow noida varanasi prayagraj लखनऊ नोएडा वाराणसी प्रयागराज", MH: "mumbai bombay pune nagpur मुंबई पुणे नागपुर", WB: "kolkata calcutta bangal कोलकाता बंगाल", KA: "bengaluru bangalore बेंगलुरु", TN: "chennai madras चेन्नई", TS: "hyderabad हैदराबाद", GJ: "ahmedabad surat अहमदाबाद सूरत", BR: "patna पटना", RJ: "jaipur जयपुर", KL: "keralam kochi केरलम कोच्चि", MP: "indore bhopal इंदौर भोपाल", JK: "srinagar jammu kashmir श्रीनगर", OD: "orissa bhubaneswar भुवनेश्वर", JH: "ranchi रांची" };
export const items: Hit[] = [
  ...states.map(s => ({ t: s.name, s: s.cm ? `State page. Chief minister ${s.cm.name}` : "Union territory page", k: `${s.hi} ${alias[s.code] ?? ""}`, href: `/states/${s.slug}/` })),
  ...pages.map(x => ({ t: x.en, s: `Ministry, ${x.items.length} events`, k: `${x.hi} ministry mantralaya mantralay department vibhag मंत्रालय विभाग`, href: `/ministries/${x.slug}/` })),
  ...topics.map(x => ({ t: x.en, s: `Topic, ${x.items.length} events`, k: x.hi, href: `/topics/${x.slug}/` })),
  ...districts.map(d => ({ t: d.name, s: `District of ${d.state}, ${d.items.length} ${d.items.length === 1 ? "event" : "events"}`, k: "zila zilla district ज़िला", href: `/states/${d.stateSlug}/${d.slug}/` })),
  ...events.map((e, i) => ({ t: e.title, s: `${e.day ? human(iso(e.month, e.day)) : MONTHS[e.month - 1]}, ${e.states.map(c => byCode[c].name).join(", ")}`, k: `${e.hi} ${e.detail ?? ""} ${e.detailHi ?? ""} ${sectors[e.sector].name} ${sectors[e.sector].hi} ${e.states.map(c => byCode[c].hi + " " + (alias[c] ?? "")).join(" ")}`, href: e.day ? `/day/${iso(e.month, e.day)}/` : `/month/${monthSlug(e.month)}/`, ev: i })),
  ...bills.map(b => ({ t: b.name, s: `${b.session}, ${b.status.toLowerCase()}`, k: "bill parliament sansad " + b.what, href: "/parliament/" })),
  ...rankings.map(r => ({ t: r.title, s: "Ranking", k: r.rows.map(x => x[0]).join(" "), href: `/rankings/#${r.slug}` })),
  ...trips.map(x => ({ t: `PM Modi in ${x.country}`, s: `${human(x.from)}, ${x.place}`, k: "narendra modi visit " + x.what, href: "/pm-visits/" })),
  ...festivals.map(f => ({ t: f.name, s: `Festival, ${f.date}`, k: "festival tyohar mela " + f.states.map(c => byCode[c].name).join(" "), href: "/festivals/" })),
  { t: "Proud India", s: "Firsts, wins and works completed, as a timeline", k: "garv proud achievements uplabdhi गर्व उपलब्धि", href: "/proud/" },
  { t: "Union Budget 2026-27", s: "Key numbers, ministries, income tax calculator", k: "budget income tax slab calculator aaykar बजट आयकर टैक्स", href: "/budget/" },
  { t: "Prices and markets", s: "Gold, petrol, LPG, Nifty, UPI, inflation, rupee", k: "petrol diesel tel पेट्रोल डीज़ल सोना चांदी महंगाई sona chandi gold silver lpg gas cylinder nifty sensex upi cpi mehngai dollar", href: "/prices/" }];
const fuse = new Fuse(items, { keys: [{ name: "t", weight: 3 }, { name: "s", weight: 1.4 }, { name: "k", weight: 1 }], threshold: 0.3, ignoreLocation: true, minMatchCharLength: 2, useExtendedSearch: false });
export function dateHits(q: string): Hit[] {
  const a = q.toLowerCase().match(/^(\d{1,2})(?:st|nd|rd|th)?[\s/-]+([a-z]{3,}|\d{1,2})/) ?? null, b = q.toLowerCase().match(/^([a-z]{3,})(?:\s+(\d{1,2}))?/);
  let d = 0, m = 0; if (a) { d = +a[1]; m = /\d/.test(a[2]) ? +a[2] : MONTHS.findIndex(x => x.toLowerCase().startsWith(a[2].slice(0, 3))) + 1; } else if (b) { m = MONTHS.findIndex(x => x.toLowerCase().startsWith(b[1])) + 1; d = +(b[2] ?? 0); }
  if (m < 1 || m > 12) return []; if (d && d <= new Date(2026, m, 0).getDate()) return [{ t: human(iso(m, d)), s: "Open this day", k: "", href: `/day/${iso(m, d)}/` }]; return d ? [] : [{ t: MONTHS[m - 1], s: "Open this month", k: "", href: `/month/${monthSlug(m)}/` }];
}
/* A typo counts only against the start of a word with the same first letter: one slip up to 5 letters, two beyond. */
function near(w: string, text: string) {
  const max = w.length <= 3 ? 0 : w.length <= 5 ? 1 : 2;
  return text.split(/[^\p{L}\p{M}\p{N}]+/u).some(x => { if (x[0] !== w[0]) return false; if (x.startsWith(w)) return true; if (Math.abs(x.length - w.length) > max) return false;
    let p = Array.from({ length: x.length + 1 }, (_, i) => i); for (let i = 1; i <= w.length; i++) { const c = [i]; for (let j = 1; j <= x.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (w[i - 1] === x[j - 1] ? 0 : 1)); p = c; } return p[x.length] <= max; });
}
/* Every word must match somewhere; typos are tolerated word by word. */
export function search(q: string): Hit[] {
  const words = q.trim().split(/\s+/).filter(w => w.length > 1); if (!words.length) return [];
  const all = q.toLowerCase().trim(); const hay = (x: Hit) => ` ${x.t} ${x.s} ${x.k} `.toLowerCase(); const esc = all.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), whole = new RegExp(`(^|[^\\p{L}\\p{N}])${esc}($|[^\\p{L}\\p{N}])`, "u"); const exact = items.filter(x => hay(x).includes(all)); if (exact.length) return [...exact.filter(x => whole.test(hay(x))), ...exact.filter(x => !whole.test(hay(x)))];
  const score = new Map<Hit, number>(), n = new Map<Hit, number>(); for (const w of words) for (const r of fuse.search(w)) { if (!near(w.toLowerCase(), hay(r.item))) continue; score.set(r.item, (score.get(r.item) ?? 0) + (r.score ?? 0)); n.set(r.item, (n.get(r.item) ?? 0) + 1); }
  const full = [...score.keys()].filter(h => n.get(h) === words.length); return (full.length ? full : [...score.keys()]).sort((x, y) => n.get(y)! - n.get(x)! || score.get(x)! - score.get(y)!);
}
/* A typed date lists that day first, then that day's events. */
export function find(q: string): Hit[] { const d = dateHits(q.trim()); if (d.length) return [...d, ...items.filter(x => x.ev !== undefined && x.href === d[0].href)]; return search(q); }
