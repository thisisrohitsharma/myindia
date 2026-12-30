"use client";
import Link from "@/components/Go";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "./i18n";
import type { Hit } from "@/data/searchIndex";
type Mod = typeof import("@/data/searchIndex");
export function SearchDialog({ open, close }: { open: boolean; close: () => void }) {
  const { t } = useI18n(), r = useRef<HTMLDialogElement>(null), go = useRouter(); const [q, setQ] = useState(""), [mod, setMod] = useState<Mod | null>(null), [sel, setSel] = useState(0);
  useEffect(() => { const d = r.current!; if (open && !d.open) { d.showModal(); if (!mod) import("@/data/searchIndex").then(setMod); } if (!open && d.open) d.close(); }, [open]);
  const hits: Hit[] = mod && q.trim() ? mod.find(q).slice(0, 9) : [];
  const pick = (h?: Hit) => { close(); go.push(h ? h.href : `/search/?q=${encodeURIComponent(q)}`); };
  return <dialog ref={r} onClose={close} onClick={e => e.target === r.current && close()} aria-label={t("search")}>
    <form onSubmit={e => { e.preventDefault(); pick(hits[sel]); }} onKeyDown={e => { if (e.key === "ArrowDown") { e.preventDefault(); setSel(s => Math.min(s + 1, hits.length - 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setSel(s => Math.max(s - 1, 0)); } }}><input type="search" autoFocus value={q} onChange={e => { setQ(e.target.value); setSel(0); }} placeholder="Bihar, 18 July, UPI, Vikram-1" aria-label={t("search")} /><button type="button" className="ib" onClick={close} aria-label="Close">✕</button></form>
    <ul className="hits">{hits.map((h, i) => <li key={i}><Link href={h.href} aria-selected={i === sel} onClick={close}>{h.t}<small>{h.s}</small></Link></li>)}{q.trim() && mod && <li><Link href={`/search/?q=${encodeURIComponent(q)}`} onClick={close}><strong>{hits.length ? "All results with filters" : t("noentry")}</strong></Link></li>}{!q && <li><Link href="/calendar/" onClick={close}>{t("calendar")}<small>All 365 days</small></Link></li>}{!q && <li><Link href="/states/" onClick={close}>{t("states")}<small>28 states and 8 union territories</small></Link></li>}</ul></dialog>;
}
