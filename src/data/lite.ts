import { events } from "."; import { daysIn } from "./labels";
const doy = (m: number, d: number) => Math.round((Date.UTC(2026, m - 1, d) - Date.UTC(2026, 0, 1)) / 864e5) + 1;
export const lite = events.map(e => ({ o: doy(e.month, e.day ?? daysIn(e.month)), s: e.states, t: e.title, h: e.hi, x: e.major, d: !!e.day }));
