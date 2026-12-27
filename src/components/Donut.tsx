"use client";
import { useEffect, useRef, useState } from "react";
export function Donut({ parts }: { parts: (string | number)[][] }) {
  const tot = parts.reduce((a, p) => a + (p[1] as number), 0), R = 78, C = 2 * Math.PI * R; let off = 0;
  return <div className="donut"><svg viewBox="0 0 200 200" role="img" aria-label={parts.map(p => `${p[0]} ${p[1]}`).join(", ")}>{parts.map((p, i) => { const len = (p[1] as number) / tot * C, o = off; off += len; return <circle key={i} cx="100" cy="100" r={R} fill="none" stroke={`var(--c${i + 1})`} strokeWidth="30" strokeDasharray={`${Math.max(0, len - 2)} ${C}`} strokeDashoffset={-o} transform="rotate(-90 100 100)"><title>{`${p[0]}: ${p[1]}`}</title></circle>; })}<text x="100" y="109" textAnchor="middle" fontSize="30" fontWeight="700" fill="var(--ink)">{tot}</text></svg>
    <ul>{parts.map((p, i) => <li key={i}><i style={{ background: `var(--c${i + 1})` }} />{p[0]}<span className="mono">{p[1]}</span></li>)}</ul></div>;
}
export function Counter({ n }: { n: number }) {
  const [v, set] = useState(n), ref = useRef<HTMLSpanElement>(null);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion:reduce)").matches) return; const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now(); const f = (t: number) => { const k = Math.min(1, (t - t0) / 900); set(Math.round(n * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); o.observe(ref.current!); return () => o.disconnect(); }, [n]);
  return <span ref={ref} aria-label={String(n)}>{v}</span>;
}
