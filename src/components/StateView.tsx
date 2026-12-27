"use client";
import { useEffect, useMemo, useState } from "react";
import type { ArchiveEvent } from "@/data/schema";
import { EventList } from "./Events"; import ShapeMap from "./ShapeMap"; import SectorChips from "./SectorChips"; import { L, T, useI18n } from "./i18n";
/* One state: its districts on a map, with the events of the chosen district and sector. */
export default function StateView({ code, name, rings, items }: { code: string; name: string; rings: Record<string, number[][]>; items: ArchiveEvent[] }) {
  const { lang } = useI18n(), [d, setD] = useState<string | null>(null), [c, setC] = useState(""), of = (e: ArchiveEvent) => (e.districts ?? []).filter(x => x.startsWith(code + ":")).map(x => x.slice(3));
  useEffect(() => { const f = () => { const h = decodeURIComponent(location.hash.slice(1)); setD(h && rings[h] ? h : null); }; f(); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, [rings]);
  const pick = (x: string | null) => { const y = x === d ? null : x; setD(y); setC(""); history.replaceState(null, "", y ? "#" + encodeURIComponent(y) : location.pathname + location.search); };
  const shapes = useMemo(() => Object.entries(rings).map(([id, r]) => ({ id, label: id, rings: r })), [rings]); const bySec = c ? items.filter(e => e.sector === c) : items;
  const counts = useMemo(() => { const k: Record<string, number> = {}; (c ? items.filter(e => e.sector === c) : items).forEach(e => of(e).forEach(x => k[x] = (k[x] ?? 0) + 1)); return k; }, [items, c]); // eslint-disable-line
  const base = d ? items.filter(e => of(e).includes(d)) : items, out = bySec.filter(e => !d || of(e).includes(d)), wide = d ? items.filter(e => !of(e).length).length : 0;
  const rough = shapes.flatMap(s => s.rings).reduce((n, r) => n + r.length / 2, 0) < 22;
  return <><ShapeMap shapes={shapes} counts={counts} picked={d} onPick={pick} hint={lang === "hi" ? "ज़िला चुनें" : `Pick a district of ${name}`} />{rough && <p className="sm mut" style={{ marginTop: 10 }}><L en="This outline is very rough. The open map data has only a few points for small territories and does not show the real coastline or islands." hi="यह नक्शा बहुत मोटा-मोटा है। छोटे क्षेत्रों के लिए खुले डेटा में बहुत कम बिंदु हैं, असली तट या द्वीप नहीं दिखते।" /></p>}
    <div className="fl"><select aria-label="District" value={d ?? ""} onChange={e => pick(e.target.value || null)}><option value="">{lang === "hi" ? "सभी ज़िले" : "All districts"} ({Object.keys(rings).length})</option>{Object.keys(rings).map(x => <option key={x} value={x}>{x}{counts[x] ? ` (${counts[x]})` : ""}</option>)}</select>{d && <button className="btn" onClick={() => pick(null)}><T k="clear" /></button>}</div>
    <h2 style={{ marginTop: 22 }}>{d ? `${d}, ${name}` : <L en="All events" hi="सभी घटनाएँ" />}</h2><SectorChips items={base} value={c} set={setC} />
    <p className="mut" aria-live="polite" style={{ margin: "14px 0 10px" }}>{out.length} <T k="events" /></p>
    {out.length ? <EventList items={out} /> : <p className="empty">{d ? <L en={`No entry names ${d} yet.`} hi={`अभी ${d} की कोई घटना दर्ज नहीं है।`} /> : <T k="noentry" />}</p>}{wide > 0 && <p className="mut sm" style={{ marginTop: 14 }}><L en={`${wide} more entries are about the whole state or name no district.`} hi={`${wide} और घटनाएँ पूरे राज्य की हैं या उनमें ज़िले का नाम नहीं है।`} /></p>}</>;
}
