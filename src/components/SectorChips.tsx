"use client";
import type { ArchiveEvent } from "@/data/schema";
import { sectors } from "@/data/labels";
import { SectorName, T } from "./i18n";
export default function SectorChips({ items, value, set }: { items: ArchiveEvent[]; value: string; set: (c: string) => void }) {
  const n: Record<string, number> = {}; items.forEach(e => n[e.sector] = (n[e.sector] ?? 0) + 1); const list = Object.keys(sectors).filter(c => n[c]); if (list.length < 2 && !value) return null;
  return <div className="chips" role="group" aria-label="Sectors"><button className="btn" aria-pressed={!value} onClick={() => set("")}><T k="all" /> <span className="mono">{items.length}</span></button>{list.map(c => <button key={c} className="btn" aria-pressed={value === c} onClick={() => set(value === c ? "" : c)}><SectorName c={c} /> <span className="mono">{n[c]}</span></button>)}</div>;
}
