"use client";
import { useState } from "react";
import type { Series } from "@/data/schema";
import { monthName, useI18n } from "./i18n";
const W = 560, H = 240;
/* One measure per chart. kind: line, bar (from zero, negatives allowed) or band (low to high). */
export default function Chart({ s, low, kind, note, prefix = "" }: { s: Series; low?: Series; kind: "line" | "bar" | "band"; note?: string; prefix?: string }) {
  const { lang } = useI18n(), [h, set] = useState<number | null>(null); const v = s.values, all = [...v, ...(low?.values ?? [])].filter((x): x is number => x !== null);
  let mn = kind === "band" ? Math.floor(Math.min(...all) / 20000) * 20000 : Math.min(0, ...all), mx = Math.max(...all); const pad = (mx - mn) * .1; mx += pad; if (mn < 0) mn -= pad;
  const x = (i: number) => 58 + (i + .5) * (W - 64) / 12, y = (n: number) => 10 + (mx - n) / (mx - mn) * (H - 42), fmt = (n: number) => prefix + n.toLocaleString("en-IN") + s.unit; const step = [1, 2, 5, 10, 20, 50, 10000, 20000, 40000].find(k => (mx - mn) / k <= 5) ?? 40000, ticks: number[] = []; for (let k = Math.ceil(mn / step) * step; k <= mx; k += step) ticks.push(k); const pts = v.map((n, i) => n === null ? null : `${x(i)},${y(n)}`).filter(Boolean).join(" ");
  return <figure style={{ margin: 0 }}><h3>{s.label}{low ? " and low" : ""}</h3><p className="sm mut">{note}</p><div className="chart" onPointerLeave={() => set(null)}>{h !== null && <span className="tip" style={{ left: `clamp(70px, ${x(h) / W * 100}%, calc(100% - 70px))` }}>{monthName(h + 1, lang, true)} {v[h] === null ? "no figure found" : low ? `${fmt(low.values[h]!)} to ${fmt(v[h]!)}` : fmt(v[h]!)}</span>}
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${s.label}, by month in 2026. Values are in the table below.`}>{ticks.map(k => <g key={k}><line x1="58" x2={W} y1={y(k)} y2={y(k)} stroke={k === 0 && mn < 0 ? "var(--mut)" : "var(--line)"} /><text x="50" y={y(k) + 4} textAnchor="end">{step >= 10000 ? `${(k / 1e5).toFixed(1)}L` : k}</text></g>)}
      {kind === "line" && <polyline points={pts} fill="none" stroke="var(--bar)" strokeWidth="2.5" strokeLinejoin="round" />}
      {v.map((n, i) => { if (n === null) return null; if (kind === "line") return <circle key={i} cx={x(i)} cy={y(n)} r={h === i ? 6 : 4} fill="var(--bar)" stroke="var(--bg)" strokeWidth="2" />; const a = kind === "band" ? low!.values[i]! : 0, t = Math.min(y(n), y(a)), hh = Math.max(2, Math.abs(y(n) - y(a))); return <rect key={i} x={x(i) - 12} y={t} width="24" height={hh} rx="4" fill={kind === "bar" && n < 0 ? "var(--bar2)" : "var(--bar)"} opacity={h === null || h === i ? 1 : .55} />; })}
      {v.map((_, i) => <g key={i}>{i % 2 === 0 && <text x={x(i)} y={H - 6} textAnchor="middle">{monthName(i + 1, lang, true)}</text>}<rect x={x(i) - (W - 64) / 24} y="0" width={(W - 64) / 12} height={H} fill="transparent" onPointerEnter={() => set(i)} onPointerDown={() => set(i)} /></g>)}</svg></div>
    <details className="sm"><summary style={{ cursor: "pointer", padding: "8px 0" }}>Table</summary><table><tbody>{v.map((n, i) => <tr key={i}><td>{monthName(i + 1, lang)}</td><td className="n">{n === null ? "No figure found" : low ? `${fmt(low.values[i]!)} to ${fmt(n)}` : fmt(n)}</td></tr>)}</tbody></table></details><p className="sm mut">Source: <a href={s.url} target="_blank" rel="noopener">{s.source}</a></p></figure>;
}
