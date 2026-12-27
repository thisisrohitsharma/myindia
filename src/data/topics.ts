import raw from "./topics.json"; import { events } from "."; import type { ArchiveEvent } from "./schema";
export interface Topic { slug: string; g: string; en: string; hi: string; items: ArchiveEvent[] }
export const groups: [string, string, string][] = [["g", "Government and law", "सरकार और क़ानून"], ["e", "Money and industry", "पैसा और उद्योग"], ["b", "Transport and energy", "परिवहन और ऊर्जा"], ["d", "Defence and security", "रक्षा और सुरक्षा"], ["s", "Science", "विज्ञान"], ["w", "World", "विदेश"], ["p", "People", "लोग"], ["n", "Nature", "प्रकृति"], ["k", "Sport and culture", "खेल और संस्कृति"]];
/* An event joins a topic when its headline has one of the topic's words. "AI" is matched with capitals only. */
export const topics: Topic[] = raw.map(t => { const r = new RegExp(t.re, t.slug === "ai" ? "" : "i"), n = "not" in t && t.not ? new RegExp(t.not, "i") : null; return { slug: t.slug, g: t.g, en: t.en, hi: t.hi, items: events.filter(e => r.test(e.title) && !n?.test(e.title)) }; });
