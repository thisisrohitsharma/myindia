"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import geo from "@/data/geo.json";
import { byCode, LAST } from "@/data/labels";
import ShapeMap, { center } from "./ShapeMap";
import { monthName, useI18n } from "./i18n";
export interface Lite { o: number; s: string[]; t: string; h: string; x: boolean; d: boolean }
const G = geo as Record<string, number[][]>, END = Math.round((Date.parse(LAST) - Date.UTC(2026, 0, 0)) / 864e5);
const OFF: Record<string, [number, number]> = { DL: [32, 0], AN: [-36, 0], GA: [-26, 0], SK: [0, -22], TR: [-24, 0], CH: [0, -22], DN: [-22, -20], PY: [0, -22], LD: [0, -22] }, SMALL = ["DL", "CH", "PY", "LD", "DN"];
const NONE: Lite[] = [];
const mid = (c: string): [number, number] => c === "LD" ? [158, 985] : center([G[c][0]]);
/* India by state. Without onPick, choosing a state opens its page. */
export default function IndiaMap({ items: given, seed, player, picked, onPick }: { items?: Lite[]; seed?: { n: Record<string, number>; t: string; h: string }; player?: boolean; picked?: string | null; onPick?: (c: string) => void }) {
  const [got, setGot] = useState<Lite[] | null>(null), items = given ?? got ?? NONE, wait = !given && !got; const go = useRouter(), { t, lang } = useI18n(), [day, setDay] = useState(END), [on, setOn] = useState(false), box = useRef<HTMLDivElement>(null);
  const shapes = useMemo(() => Object.entries(G).map(([c, rings]) => ({ id: c, label: lang === "hi" ? byCode[c].hi : byCode[c].name, rings })), [lang]);
  const counts = useMemo(() => { if (wait && seed) return seed.n; const k: Record<string, number> = {}; for (const e of items) if (!player || e.o <= day) for (const c of e.s) if (G[c]) k[c] = (k[c] ?? 0) + 1; return k; }, [items, player, day, wait]);
  useEffect(() => { if (given) return; const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/lite.json`).then(r => r.json()).then(setGot).catch(() => {}); }, { rootMargin: "500px" }); o.observe(box.current!); return () => o.disconnect(); }, []);
  useEffect(() => { if (!on) return; const i = setInterval(() => setDay(d => { if (d >= END) { setOn(false); return END; } return d + 1; }), 110); return () => clearInterval(i); }, [on]);
  const toggle = () => { if (!on && day >= END) setDay(1); setOn(o => !o); }; const tg = useRef(toggle); tg.current = toggle;
  useEffect(() => { if (!player) return; const f = (e: KeyboardEvent) => { const r = box.current!.getBoundingClientRect(); if (e.key === " " && document.activeElement === document.body && r.top < innerHeight * .7 && r.bottom > innerHeight * .3) { e.preventDefault(); tg.current(); } }; addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, [player]);
  const latest = player ? wait && seed ? seed : [...items].filter(e => e.d && e.o <= day).sort((a, b) => b.o - a.o || +b.x - +a.x)[0] : null, dt = new Date(Date.UTC(2026, 0, day));
  return <div ref={box}><ShapeMap shapes={shapes} counts={counts} picked={picked} small={SMALL} H={1100} hint={onPick ? (lang === "hi" ? "राज्य चुनकर सूची छांटें" : "Pick a state to narrow the list") : (lang === "hi" ? "राज्य चुनें, उसका नक्शा खुलेगा" : "Pick a state to open its own map")} onPick={c => onPick ? onPick(c) : go.push(`/states/${byCode[c].slug}/`)} labels={s => { const p = mid(s.id), o = OFF[s.id] ?? [0, 0]; return { x: p[0] + o[0], y: p[1] + 7 + o[1], t: s.id }; }} />
    {player && <div className="play"><button className="btn go" onClick={toggle}>{t(on ? "pause" : "play")}</button><input type="range" min={1} max={END} value={day} aria-label="Day of the year" onChange={e => { setOn(false); setDay(+e.target.value); }} /><p className="now"><strong className="mono">{dt.getUTCDate()} {monthName(dt.getUTCMonth() + 1, lang)}</strong>{latest && <><br />{lang === "hi" ? latest.h : latest.t}</>}</p></div>}</div>;
}
