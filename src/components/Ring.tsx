"use client";
import { useEffect, useRef, useState } from "react";
import Chakra from "./Chakra";
export interface RingDay { n: number; x: boolean }
const C = 300, R0 = 168;
/* The SVG is what everyone gets first. The 3D version replaces it only on capable, motion-friendly devices. */
export default function Ring({ days, months }: { days: RingDay[]; months: string[] }) {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), [three, set] = useState(false);
  useEffect(() => { const nav = navigator as Navigator & { deviceMemory?: number }; if (matchMedia("(prefers-reduced-motion: reduce)").matches || innerWidth < 700 || (nav.deviceMemory ?? 8) < 4) return; let stop = () => {}, dead = false; const id = setTimeout(() => import("./ring3d").then(m => { if (!dead && cv.current) try { stop = m.default(cv.current, days); set(true); } catch {} }), 600); return () => { dead = true; clearTimeout(id); stop(); }; }, []);
  const f = (v: number) => v.toFixed(1);
  return <div className="ring" ref={box}><svg viewBox="0 0 600 600" role="img" aria-label="A ring of 365 bars, one for each day of 2026. Longer bars have more events." style={{ opacity: three ? 0 : 1 }}>{days.map((d, i) => { const a = i / 365 * 2 * Math.PI - Math.PI / 2, r = R0 + 6 + d.n * 11; return <line key={i} x1={f(C + Math.cos(a) * R0)} y1={f(C + Math.sin(a) * R0)} x2={f(C + Math.cos(a) * r)} y2={f(C + Math.sin(a) * r)} stroke={d.x ? "var(--saf)" : d.n ? "var(--mut)" : "var(--line)"} strokeWidth="2.2" />; })}{months.map((m, i) => { const a = (i + .5) / 12 * 2 * Math.PI - Math.PI / 2; return <text key={m} x={f(C + Math.cos(a) * 144)} y={f(C + Math.sin(a) * 144)} style={{ fontSize: 15 }}>{m}</text>; })}</svg>{!three && <span className="ck in"><Chakra /></span>}<canvas ref={cv} aria-hidden style={{ opacity: three ? 1 : 0, pointerEvents: three ? "auto" : "none" }} /></div>;
}
