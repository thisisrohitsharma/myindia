"use client";
import Link from "@/components/Go"; import { useEffect, useState } from "react"; import { iso } from "@/data/labels"; import { DateText, L } from "./i18n";
type E = { t: string; h: string }; const B = process.env.NEXT_PUBLIC_BASE_PATH || "";
/* What happened on today's date in 2026. If that day has no entry, the nearest earlier day that does. */
export default function ThisDay() {
  const [s, set] = useState<{ m: number; d: number; same: boolean; e: E[] } | null>(null);
  useEffect(() => { fetch(`${B}/on-this-day.json`).then(r => r.json()).then((j: Record<string, E[]>) => { const n = new Date(), k = iso(n.getMonth() + 1, n.getDate()).slice(5), days = Object.keys(j).sort(), hit = j[k] ? k : days.filter(x => x < k).pop() ?? days[0]; set({ m: +hit.slice(0, 2), d: +hit.slice(3), same: hit === k, e: j[hit] }); }).catch(() => {}); }, []);
  return <section style={{ minHeight: 150 }}>{s && <><div className="hd"><h2>{s.same ? <L en="On this day in 2026" hi="आज के दिन, 2026 में" /> : <L en="The nearest day with an entry" hi="आज के सबसे पास का दर्ज दिन" />}</h2><Link href={`/day/${iso(s.m, s.d)}/`}><DateText m={s.m} d={s.d} /></Link></div><ul className="td">{s.e.map(x => <li key={x.t}><L en={x.t} hi={x.h} /></li>)}</ul></>}</section>;
}
