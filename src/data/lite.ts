import { events } from "."; import { daysIn } from "./labels";
const doy = (m: number, d: number) => Math.round((Date.UTC(2026, m - 1, d) - Date.UTC(2026, 0, 1)) / 864e5) + 1;
export const lite = events.map(e => ({ o: doy(e.month, e.day ?? daysIn(e.month)), s: e.states, t: e.title, h: e.hi, x: e.major, d: !!e.day }));
/* What the map shows before the full list has loaded. */
const last = [...lite].filter(e => e.d).sort((a, b) => b.o - a.o || +b.x - +a.x)[0], n: Record<string, number> = {}; for (const e of lite) for (const c of e.s) n[c] = (n[c] ?? 0) + 1;
export const seed = { n, t: last.t, h: last.h };
