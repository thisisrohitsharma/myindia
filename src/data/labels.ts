import st from "./states.json";
export const byCode: Record<string, { name: string; hi: string; slug?: string }> = { IN: { name: "National", hi: "राष्ट्रीय" }, XX: { name: "Abroad", hi: "विदेश में" }, ...Object.fromEntries(st.map(s => [s.code, { name: s.name, hi: s.hi, slug: s.slug }])) };
export const sectors: Record<string, { slug: string; name: string; hi: string }> = {
  P: { slug: "politics", name: "Politics", hi: "राजनीति" }, E: { slug: "economy", name: "Economy and business", hi: "अर्थव्यवस्था और कारोबार" }, S: { slug: "tech", name: "Startups and tech", hi: "स्टार्टअप और टेक" }, C: { slug: "science", name: "Science and space", hi: "विज्ञान और अंतरिक्ष" }, D: { slug: "defence", name: "Defence and security", hi: "रक्षा और सुरक्षा" }, W: { slug: "world", name: "World and trade", hi: "विदेश और व्यापार" }, L: { slug: "law", name: "Law and crime", hi: "क़ानून और अपराध" }, Y: { slug: "society", name: "Society and education", hi: "समाज और शिक्षा" }, H: { slug: "health", name: "Health", hi: "स्वास्थ्य" }, A: { slug: "safety", name: "Accidents and disasters", hi: "हादसे और आपदाएँ" }, I: { slug: "infrastructure", name: "Infrastructure", hi: "बुनियादी ढाँचा" }, G: { slug: "sport", name: "Sport and esports", hi: "खेल और ईस्पोर्ट्स" }, K: { slug: "culture", name: "Culture and film", hi: "संस्कृति और सिनेमा" }, N: { slug: "environment", name: "Environment", hi: "पर्यावरण" } };
export const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export const monthSlug = (m: number) => MONTHS[m - 1].toLowerCase();
export const daysIn = (m: number) => new Date(Date.UTC(2026, m, 0)).getUTCDate();
export const iso = (m: number, d: number) => `2026-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
export const LAST = "2026-12-27";
export const host = (u: string) => new URL(u).hostname.replace(/^(www|m|en)\./, "");
export const human = (d: string) => `${+d.slice(8)} ${MONTHS[+d.slice(5, 7) - 1]}`;
export const districtSlug = (n: string) => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
