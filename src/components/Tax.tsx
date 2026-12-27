"use client";
import { useState } from "react";
const S: [number, number][] = [[4e5, 0], [8e5, .05], [12e5, .1], [16e5, .15], [20e5, .2], [24e5, .25], [Infinity, .3]];
/* New regime: ₹75,000 standard deduction for salary, no tax to ₹12 lakh with marginal relief above it, 4% cess. */
export function tax(gross: number, salaried: boolean) { const x = Math.max(0, gross - (salaried ? 75000 : 0)); let t = 0, lo = 0; for (const [hi, r] of S) { if (x > lo) t += (Math.min(x, hi) - lo) * r; lo = hi; } if (x <= 12e5) t = 0; else t = Math.min(t, x - 12e5); return { x, t, total: Math.round(t * 1.04) }; }
export default function Tax() {
  const [g, set] = useState(1500000), [sal, setSal] = useState(true); const r = tax(g, sal), f = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
  return <div className="panel" style={{ maxWidth: 560 }}><label htmlFor="inc" style={{ fontWeight: 600 }}>Yearly income</label><div className="row" style={{ margin: "10px 0" }}><input id="inc" className="btn" style={{ width: 170 }} inputMode="numeric" value={g ? g.toLocaleString("en-IN") : ""} onChange={e => set(Math.min(5e6, +e.target.value.replace(/\D/g, "")))} /><label className="row" style={{ gap: 8 }}><input type="checkbox" checked={sal} onChange={e => setSal(e.target.checked)} />Salaried</label></div><input type="range" aria-label="Yearly income" min={0} max={5000000} step={25000} value={g} onChange={e => set(+e.target.value)} style={{ width: "100%" }} />
    <dl style={{ marginTop: 16 }} aria-live="polite"><dt>Taxable income</dt><dd className="mono">{f(r.x)}</dd><dt>Tax with 4% cess</dt><dd className="mono" id="taxout">{f(r.total)}</dd><dt>Left per month</dt><dd className="mono">{f((g - r.total) / 12)}</dd></dl><p className="sm mut" style={{ marginTop: 14 }}>An estimate for a resident under the new regime, up to ₹50 lakh. It leaves out capital gains, surcharge and other deductions. It is not tax advice.</p></div>;
}
