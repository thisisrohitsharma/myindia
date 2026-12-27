// Checks every event: valid date, known source URL form, no duplicate titles.
import fs from "node:fs";
let n = 0; const seen = new Set(), bad = [];
for (const [i, m] of "jan feb mar apr may jun jul aug sep oct nov dec".split(" ").entries()) for (const e of JSON.parse(fs.readFileSync(new URL(`../src/data/months/${m}.json`, import.meta.url)))) { n++; if (e.month !== i + 1 || (e.day && e.day > new Date(2026, i + 1, 0).getDate())) bad.push(["date", e.id]); try { if (new URL(e.url).protocol !== "https:") throw 0; } catch { bad.push(["url", e.id]); } if (seen.has(e.title)) bad.push(["duplicate", e.title]); seen.add(e.title); }
console.log(`${n} events checked, ${bad.length} problems`); if (bad.length) { console.log(bad); process.exit(1); }
