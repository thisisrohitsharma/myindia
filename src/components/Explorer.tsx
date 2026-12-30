"use client";
import { useEffect, useState } from "react";
import Link from "@/components/Go";
import { events, states } from "@/data";
import { MONTHS, sectors } from "@/data/labels";
import { find } from "@/data/searchIndex";
import { EventRow } from "./Events";
import { Month, SectorName, T, useI18n } from "./i18n";
export default function Explorer() {
  const { t, lang } = useI18n(), [q, setQ] = useState(""), [s, setS] = useState(""), [c, setC] = useState(""), [m, setM] = useState(0), [maj, setMaj] = useState(false), [n, setN] = useState(30);
  useEffect(() => { const u = new URLSearchParams(location.search); setQ(u.get("q") ?? ""); setC(sectors[u.get("c") ?? ""] ? u.get("c")! : ""); setM(+(u.get("m") ?? 0) || 0); }, []); useEffect(() => setN(30), [q, s, c, m, maj]);
  const hits = q.trim() ? find(q) : null, ev = hits ? hits.filter(h => h.ev !== undefined).map(h => events[h.ev!]) : [...events].reverse(); const other = hits ? hits.filter(h => h.ev === undefined).slice(0, 6) : [];
  const out = ev.filter(e => (!s || e.states.includes(s)) && (!c || e.sector === c) && (!m || e.month === m) && (!maj || e.major));
  return <><div className="fl"><input type="search" value={q} onChange={e => setQ(e.target.value)} aria-label={t("search")} placeholder="Bihar, 18 July, UPI, Vikram-1" /><select aria-label={t("states")} value={s} onChange={e => setS(e.target.value)}><option value="">{t("states")}: {t("all")}</option><option value="IN">National</option><option value="XX">Abroad</option>{states.map(x => <option key={x.code} value={x.code}>{lang === "hi" ? x.hi : x.name}</option>)}</select><select aria-label={t("sectors")} value={c} onChange={e => setC(e.target.value)}><option value="">{t("sectors")}: {t("all")}</option>{Object.keys(sectors).map(k => <option key={k} value={k}>{lang === "hi" ? sectors[k].hi : sectors[k].name}</option>)}</select><select aria-label="Month" value={m} onChange={e => setM(+e.target.value)}><option value={0}>{t("whole")}</option>{MONTHS.map((_, i) => <option key={i} value={i + 1}>{MONTHS[i]}</option>)}</select><button className="btn" aria-pressed={maj} onClick={() => setMaj(x => !x)}>{t("major")}</button>{(q || s || c || m > 0 || maj) && <button className="btn" onClick={() => { setQ(""); setS(""); setC(""); setM(0); setMaj(false); }}>{t("clear")}</button>}</div>
    {other.length > 0 && <ul className="hits" style={{ marginBottom: 14 }}>{other.map((h, i) => <li key={i}><Link href={h.href}>{h.t}<small>{h.s}</small></Link></li>)}</ul>}
    <p className="mut" aria-live="polite" style={{ marginBottom: 10 }}>{out.length} <T k="events" /></p>{out.length ? <div className="list">{out.slice(0, n).map(e => <EventRow key={e.id} e={e} />)}</div> : <p className="empty"><T k="noentry" /></p>}{out.length > n && <p style={{ marginTop: 20 }}><button className="btn" onClick={() => setN(x => x + 30)}>{t("more")}</button></p>}</>;
}
