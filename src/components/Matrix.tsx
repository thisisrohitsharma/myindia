"use client";
import Link from "@/components/Go";
import { sectors } from "@/data/labels";
import { L, monthName, SectorName, useI18n } from "./i18n";
/* Sector by month. Bigger circles have more events; each opens that list. */
export default function Matrix({ n }: { n: Record<string, number[]> }) {
  const { lang } = useI18n(), max = Math.max(...Object.values(n).flat());
  return <div className="tw"><div className="mx" role="table" aria-label="Events by sector and month"><div role="row"><span role="columnheader" />{Array.from({ length: 12 }, (_, i) => <span role="columnheader" key={i} className="sm mut">{monthName(i + 1, lang, true)}</span>)}</div>{Object.keys(sectors).map((c, r) => <div role="row" key={c}><span role="rowheader"><Link href={`/sector/${sectors[c].slug}/`}><SectorName c={c} /></Link></span>{n[c].map((v, i) => <span role="cell" key={i}>{v > 0 && <Link className="bub" href={`/search/?c=${c}&m=${i + 1}`} aria-label={`${sectors[c].name}, month ${i + 1}: ${v}`} style={{ width: 16 + 30 * Math.sqrt(v / max), height: 16 + 30 * Math.sqrt(v / max), animationDelay: `${(r + i) * 22}ms` }}>{v}</Link>}</span>)}</div>)}</div><p className="sm mut" style={{ marginTop: 10 }}><L en="Pick a circle to see those events." hi="घटनाएँ देखने के लिए गोला चुनें।" /></p></div>;
}
