"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import geo from "@/data/geo.json";
import { byCode, LAST } from "@/data/labels";
import { monthName, StateName, T, useI18n } from "./i18n";
export interface Lite { o: number; s: string[]; t: string; h: string; x: boolean; d: boolean }
const G = geo as Record<string, number[][]>;
const center = (c: string): [number, number] => { if (c === "LD") return [158, 985]; const r = G[c][0]; let x = 0, y = 0, a = 0; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) { const k = r[j] * r[i + 1] - r[i] * r[j + 1]; a += k; x += (r[j] + r[i]) * k; y += (r[j + 1] + r[i + 1]) * k; } return [x / (3 * a), y / (3 * a)]; };
const OFF: Record<string, [number, number]> = { DL: [32, 0], AN: [-36, 0], GA: [-26, 0], SK: [0, -22], TR: [-24, 0], CH: [0, -22], DN: [-22, -20], PY: [0, -22], LD: [0, -22] };
const END = Math.round((Date.parse(LAST) - Date.UTC(2026, 0, 0)) / 864e5);
const lvl = (n: number) => n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 9 ? 3 : n <= 15 ? 4 : 5;
export default function IndiaMap({ items, player, focus }: { items: Lite[]; player?: boolean; focus?: string }) {
  const go = useRouter(), { t, lang } = useI18n(), [day, setDay] = useState(END), [on, setOn] = useState(false), [hot, setHot] = useState<string | null>(null), box = useRef<HTMLDivElement>(null);
  const shapes = useMemo(() => Object.entries(G).map(([c, rs]) => ({ c, d: rs.map(r => { let s = "M"; for (let i = 0; i < r.length; i += 2) s += r[i] + " " + r[i + 1] + (i + 2 < r.length ? "L" : "Z"); return s; }).join(""), p: center(c) })), []);
  const count: Record<string, number> = {}; for (const e of items) if (e.o <= day) for (const c of e.s) count[c] = (count[c] ?? 0) + 1;
  useEffect(() => { if (!on) return; const i = setInterval(() => setDay(d => { if (d >= END) { setOn(false); return END; } return d + 1; }), 130); return () => clearInterval(i); }, [on]);
  const toggle = () => { if (!on && day >= END) setDay(1); setOn(o => !o); }; const tg = useRef(toggle); tg.current = toggle;
  useEffect(() => { if (!player) return; const f = (e: KeyboardEvent) => { const r = box.current!.getBoundingClientRect(); if (e.key === " " && document.activeElement === document.body && r.top < innerHeight * .7 && r.bottom > innerHeight * .3) { e.preventDefault(); tg.current(); } }; addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, [player]);
  const latest = [...items].filter(e => e.d && e.o <= day).sort((a, b) => b.o - a.o || +b.x - +a.x)[0]; const dt = new Date(Date.UTC(2026, 0, day));
  return <div className="map" ref={box}><p className="sm mut" aria-live="polite" style={{ minHeight: "1.6em" }}>{hot ? <><StateName c={hot} />, {count[hot] ?? 0} <T k="events" /></> : "Tap a state to open its page"}</p>
    <svg viewBox="0 0 1000 1100" role="group" aria-label="Map of India">{shapes.map(({ c, d, p }) => <g key={c} role="link" tabIndex={0} aria-label={`${byCode[c].name}, ${count[c] ?? 0} events`} onClick={() => go.push(`/states/${byCode[c].slug}/`)} onKeyDown={e => e.key === "Enter" && go.push(`/states/${byCode[c].slug}/`)} onPointerEnter={() => setHot(c)} onPointerLeave={() => setHot(null)} onFocus={() => setHot(c)} onBlur={() => setHot(null)}><path className="st" d={d} style={{ fill: focus ? (focus === c ? "var(--saf)" : "var(--h0)") : `var(--h${lvl(count[c] ?? 0)})` }} />{["DL", "CH", "PY", "LD", "DN"].includes(c) && <circle className="st" cx={p[0]} cy={p[1]} r="13" style={{ fill: focus ? (focus === c ? "var(--saf)" : "var(--h0)") : `var(--h${lvl(count[c] ?? 0)})` }} />}</g>)}{!focus && shapes.map(({ c, p }) => <text key={c} x={p[0] + (OFF[c]?.[0] ?? 0)} y={p[1] + 7 + (OFF[c]?.[1] ?? 0)}>{c}</text>)}</svg>
    {player && <div className="play"><button className="btn go" onClick={toggle}>{t(on ? "pause" : "play")}</button><input type="range" min={1} max={END} value={day} aria-label="Day of the year" onChange={e => { setOn(false); setDay(+e.target.value); }} /><p className="now"><strong className="mono">{dt.getUTCDate()} {monthName(dt.getUTCMonth() + 1, lang)}</strong>{latest && <><br />{lang === "hi" ? latest.h : latest.t}</>}</p></div>}</div>;
}
