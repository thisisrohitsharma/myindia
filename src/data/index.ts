import type { ArchiveEvent, State } from "./schema";
import jan from "./months/jan.json"; import feb from "./months/feb.json"; import mar from "./months/mar.json"; import apr from "./months/apr.json";
import may from "./months/may.json"; import jun from "./months/jun.json"; import jul from "./months/jul.json"; import aug from "./months/aug.json";
import sep from "./months/sep.json"; import oct from "./months/oct.json"; import nov from "./months/nov.json"; import dec from "./months/dec.json";
import st from "./states.json";
export const events = [jan, feb, mar, apr, may, jun, jul, aug, sep, oct, nov, dec].flat() as unknown as ArchiveEvent[];
export const states = st as unknown as State[];
export * from "./labels";
import { MONTHS, daysIn, iso } from "./labels";
export const allDays = MONTHS.flatMap((_, i) => Array.from({ length: daysIn(i + 1) }, (_, d) => iso(i + 1, d + 1)));
export const countByDay: Record<string, number> = {};
for (const e of events) if (e.day) { const k = iso(e.month, e.day); countByDay[k] = (countByDay[k] ?? 0) + 1; }
