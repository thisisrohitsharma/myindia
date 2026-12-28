"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { L, languages, Providers, T, useI18n, type Key } from "./i18n";
import Chakra from "./Chakra";
import { SearchDialog } from "./Search";
const NAV: [string, Key][] = [["/calendar/", "calendar"], ["/states/", "states"], ["/sector/", "sectors"], ["/parliament/", "parliament"], ["/pm-visits/", "pm"], ["/prices/", "prices"], ["/rankings/", "rankings"]];
const I = { home: "M3 11 12 4l9 7v9h-6v-6H9v6H3z", calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", map: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14", search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5", rankings: "M4 20v-7h4v7zM10 20V5h4v15zM16 20v-10h4v10z" };
const MENU: [string, string, [string, string, string][]][] = [
  ["Explore", "देखें", [["/", "Home", "होम"], ["/calendar/", "Calendar", "कैलेंडर"], ["/moments/", "Big moments", "बड़े पल"], ["/proud/", "Proud India", "गर्व के पल"], ["/search/", "Search with filters", "फ़िल्टर के साथ खोज"]]],
  ["Places", "जगहें", [["/states/", "States", "राज्य"], ["/districts/", "Districts", "ज़िले"]]],
  ["Subjects", "विषय", [["/sector/", "Sectors", "क्षेत्र"], ["/ministries/", "Ministries", "मंत्रालय"], ["/topics/", "Topics", "विषय"], ["/parliament/", "Parliament", "संसद"], ["/pm-visits/", "PM visits", "प्रधानमंत्री के दौरे"]]],
  ["Numbers", "आंकड़े", [["/prices/", "Prices", "दाम"], ["/budget/", "Budget and tax", "बजट और टैक्स"], ["/rankings/", "Rankings", "रैंकिंग"], ["/compare/", "2025 and 2026", "2025 और 2026"], ["/festivals/", "Festivals", "त्योहार"], ["/sources/", "Sources", "स्रोत"]]]];
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden><path d={d} /></svg>;
function Inner({ children }: { children: React.ReactNode }) {
  const p = usePathname(), { t, lang, setLang, theme, setTheme } = useI18n(); const [open, setOpen] = useState(false); const main = useRef<HTMLElement>(null), menu = useRef<HTMLDialogElement>(null);
  useEffect(() => { const f = (e: KeyboardEvent) => { const typing = /INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement).tagName); if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); setOpen(true); } }; addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, []);
  useEffect(() => { setOpen(false); menu.current?.close(); }, [p]);
  useEffect(() => { if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) navigator.serviceWorker.register(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/sw.js`).catch(() => {}); }, []);
  const cur = (h: string) => (h === "/" ? p === "/" : p.startsWith(h)) ? { "aria-current": "page" as const } : {};
  return <><a className="skip" href="#main">Skip to content</a>
    <div className="stripe" aria-hidden /><header className="top"><div className="w"><Link className="brand" href="/">India 2026</Link><nav aria-label="Main">{NAV.map(([h, k]) => <Link key={h} href={h} {...cur(h)}>{t(k)}</Link>)}</nav>
      <div className="tools"><button className="ib srch" onClick={() => setOpen(true)}>{t("search")} <kbd>/</kbd></button>
        <select className="ib" aria-label={t("language")} value={lang} onChange={e => setLang(e.target.value)}>{languages.map(l => <option key={l.code} value={l.code}>{l.name}{l.level === "english" ? " (English)" : ""}</option>)}</select>
        <button className="ib thm" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{t(theme === "dark" ? "light" : "dark")}</button>
        <button className="ib mnu" aria-haspopup="dialog" aria-label={lang === "hi" ? "मेन्यू" : "Menu"} onClick={() => menu.current?.showModal()}><Icon d="M4 6h16M4 12h16M4 18h16" /></button></div></div></header>
    <dialog ref={menu} className="sheet" aria-label={lang === "hi" ? "मेन्यू" : "Menu"} onClick={e => { if (e.target === menu.current || (e.target as HTMLElement).closest("a")) menu.current?.close(); }}><div className="shi"><div className="shh"><strong>India 2026</strong><button className="ib" onClick={() => menu.current?.close()} aria-label={lang === "hi" ? "बंद करें" : "Close"}>✕</button></div>
      {MENU.map(([en, hi, l]) => <div key={en} className="shg"><p className="sm mut"><L en={en} hi={hi} /></p>{l.map(([h, a, b]) => <Link key={h} href={h} {...cur(h)}><L en={a} hi={b} /></Link>)}</div>)}
      <button className="ib" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{t(theme === "dark" ? "light" : "dark")}</button></div></dialog>
    <main id="main" ref={main}>{children}</main>
    <footer className="ft"><div className="jh" aria-hidden><span className="ck"><Chakra /></span><p lang="hi">जय हिन्द</p></div><div className="w"><div><p><strong>India 2026</strong> is an independent, non-partisan record compiled from news reports, government releases and Wikipedia.</p><p>Jai Hind • Jai Bharat</p></div>
      <div><p>Architected &amp; built by <a href="https://rohitsharma.live">Rohit Sharma</a></p><p><a href="https://instagram.com/thisisrohitsharma">@thisisrohitsharma</a></p><p>Corrections: <a href="mailto:hello@rohitsharma.live">hello@rohitsharma.live</a></p></div>
      <div><p><Link href="/sector/"><T k="sectors" /></Link></p><p><Link href="/parliament/"><T k="parliament" /></Link></p><p><Link href="/pm-visits/"><T k="pm" /></Link></p><p><Link href="/prices/"><T k="prices" /></Link></p><p><Link href="/budget/"><L en="Budget and tax" hi="बजट और टैक्स" /></Link></p><p><Link href="/festivals/"><L en="Festivals" hi="त्योहार" /></Link></p><p><Link href="/compare/"><L en="2025 and 2026" hi="2025 और 2026" /></Link></p><p><Link href="/moments/"><L en="Big moments" hi="बड़े पल" /></Link></p><p><Link href="/proud/"><L en="Proud India" hi="गर्व के पल" /></Link></p><p><Link href="/topics/"><L en="Topics" hi="विषय" /></Link></p><p><Link href="/districts/"><L en="Districts" hi="ज़िले" /></Link></p><p><Link href="/sources/"><T k="sources" /></Link></p></div></div></footer>
    <nav className="bot" aria-label="Quick">{(["home", "calendar", "map", "search", "rankings"] as const).map(k => k === "search" ? <button key={k} onClick={() => setOpen(true)}><Icon d={I[k]} />{t(k)}</button> : <Link key={k} href={{ home: "/", calendar: "/calendar/", map: "/states/", rankings: "/rankings/" }[k]} {...cur({ home: "/", calendar: "/calendar/", map: "/states/", rankings: "/rankings/" }[k])}><Icon d={I[k]} />{t(k)}</Link>)}</nav>
    <SearchDialog open={open} close={() => setOpen(false)} /></>;
}
export default function Shell({ children }: { children: React.ReactNode }) { return <Providers><Inner>{children}</Inner></Providers>; }
