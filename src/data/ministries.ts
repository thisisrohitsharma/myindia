import raw from "./ministries.json"; import { events } from "."; import type { ArchiveEvent } from "./schema";
export interface Ministry { slug: string; en: string; hi: string; crore: number | null; src: string | null; items: ArchiveEvent[] }
/* An event joins a ministry when it is in one of the ministry's sectors and its headline has one of its words. "AI" is matched with capitals only. */
export const ministries: Ministry[] = raw.map(m => { const r = new RegExp(m.re, m.slug === "electronics-it" ? "" : "i"), n = m.no ? new RegExp(m.no, "i") : null; return { slug: m.slug, en: m.en, hi: m.hi, crore: m.crore, src: m.src, items: events.filter(e => (!m.sec || m.sec.includes(e.sector)) && r.test(e.title) && !n?.test(e.title)) }; });
/* A page needs at least three events. The rest are only shown with their budget. */
export const pages = ministries.filter(m => m.items.length > 2);
