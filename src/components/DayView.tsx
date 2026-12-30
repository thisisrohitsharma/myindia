"use client";
import Link from "@/components/Go";
import { useMemo, useState } from "react";
import type { ArchiveEvent } from "@/data/schema";
import { byCode } from "@/data/labels";
import { EventList } from "./Events"; import IndiaMap from "./IndiaMap"; import SectorChips from "./SectorChips"; import { L, StateName, T } from "./i18n";
/* One date: what happened, in which sector, and where. */
export default function DayView({ items }: { items: ArchiveEvent[] }) {
  const [c, setC] = useState(""), [s, setS] = useState<string | null>(null); const sec = items.filter(e => !c || e.sector === c), out = sec.filter(e => !s || e.states.includes(s));
  const lite = useMemo(() => items.filter(e => !c || e.sector === c).map(e => ({ o: 1, s: e.states, t: e.title, h: e.hi, x: e.major, d: true })), [items, c]); const pl = [...new Set(sec.flatMap(e => e.states.flatMap(k => { const d = (e.districts ?? []).filter(x => x.startsWith(k + ":")); return d.length ? d : [k]; })))].sort((a, b) => +(a === "IN" || a === "XX") - +(b === "IN" || b === "XX"));
  return <><SectorChips items={items} value={c} set={x => { setC(x); setS(null); }} /><div className="mapw" style={{ marginTop: 20 }}><div>{s && <p style={{ marginBottom: 12 }}><button className="btn" onClick={() => setS(null)}><StateName c={s} /> ×</button></p>}{out.length ? <EventList items={out} hideDate /> : <p className="empty"><L en="Nothing recorded there on this day." hi="इस दिन वहां कुछ दर्ज नहीं है।" /></p>}</div>
    <div><IndiaMap items={lite} picked={s} onPick={x => setS(s === x ? null : x)} /><h3 style={{ margin: "18px 0 6px" }}><L en="Where" hi="कहां-कहां" /></h3><p className="places">{pl.map(p => { const [k, d] = p.split(":"); return byCode[k].slug ? <Link key={p} href={`/states/${byCode[k].slug}/${d ? "#" + encodeURIComponent(d) : ""}`}>{d ? `${d}, ` : ""}<StateName c={k} /></Link> : <span key={p}><StateName c={k} /></span>; })}</p></div></div></>;
}
