"use client";
import Link from "@/components/Go";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { L, languages, Providers, T, useI18n, type Key } from "./i18n";
import Chakra from "./Chakra";
import Music from "./Music";
import { Icon } from "./icons";
import { human, LAST } from "@/data/labels";
import { SearchDialog } from "./Search";
type Item = [string, string, string, Key?];
const MENU: [string, string, Item[]][] = [
  ["Places", "जगहें", [["/states/", "States", "राज्य", "states"], ["/districts/", "Districts", "ज़िले"]]],
  ["Subjects", "विषय", [["/sector/", "Sectors", "क्षेत्र", "sectors"], ["/ministries/", "Ministries", "मंत्रालय"], ["/topics/", "Topics", "विषय"], ["/parliament/", "Parliament", "संसद", "parliament"], ["/pm-visits/", "PM visits", "प्रधानमंत्री के दौरे", "pm"]]],
  ["Numbers", "आंकड़े", [["/prices/", "Prices", "दाम", "prices"], ["/budget/", "Budget and tax", "बजट और टैक्स"], ["/rankings/", "Rankings", "रैंकिंग", "rankings"], ["/compare/", "2025 and 2026", "2025 और 2026"]]],
  ["Explore", "देखें", [["/moments/", "Big moments", "बड़े पल"], ["/proud/", "Proud India", "गर्व के पल"], ["/festivals/", "Festivals", "त्योहार"], ["/search/", "Search with filters", "फ़िल्टर के साथ खोज"], ["/sources/", "Sources", "स्रोत", "sources"]]]];
const LEGAL: Item[] = [["/legal/privacy/", "Privacy", "निजता"], ["/legal/terms/", "Terms", "शर्तें"], ["/legal/disclaimer/", "Disclaimer", "अस्वीकरण"], ["/legal/copyright/", "Copyright", "कॉपीराइट"], ["/legal/contact/", "Contact and complaints", "संपर्क और शिकायत"]];
const Name = ({ i }: { i: Item }) => i[3] ? <T k={i[3]} /> : <L en={i[1]} hi={i[2]} />;
const Mark = () => <><span className="mk" aria-hidden><Chakra /></span><span>India <b>2026</b></span></>;
function Inner({ children }: { children: React.ReactNode }) {
  const p = usePathname(), { t, lang, setLang, theme, setTheme } = useI18n(); const [open, setOpen] = useState(false), [drop, setDrop] = useState<string | null>(null), [busy, setBusy] = useState(false), moved = useRef(false); const main = useRef<HTMLElement>(null), menu = useRef<HTMLDialogElement>(null);
  useEffect(() => { const f = (e: KeyboardEvent) => { const typing = /INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement).tagName); if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); setOpen(true); } }; addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, []);
  useEffect(() => { setOpen(false); setDrop(null); setBusy(false); menu.current?.close(); }, [p]);
  useEffect(() => { const s = () => setOpen(true), k = (e: KeyboardEvent) => { if (e.key === "Escape") setDrop(null); };
    const c = (e: MouseEvent) => { const el = e.target as HTMLElement; if (!el.closest(".dd")) setDrop(null); const a = el.closest?.("a"); if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey || a.origin !== location.origin || a.pathname === location.pathname) return; moved.current = true; setBusy(true); };
    addEventListener("open-search", s); addEventListener("keydown", k); addEventListener("click", c); return () => { removeEventListener("open-search", s); removeEventListener("keydown", k); removeEventListener("click", c); }; }, []);
  useEffect(() => { if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) navigator.serviceWorker.register(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/sw.js`).catch(() => {}); }, []);
  const cur = (h: string) => (h === "/" ? p === "/" : p.startsWith(h)) ? { "aria-current": "page" as const } : {};
  const flip = () => setTheme(theme === "dark" ? "light" : "dark");
  return <><a className="skip" href="#main">Skip to content</a>
    <div className="stripe" aria-hidden />{busy && <div className="prog" role="progressbar" aria-label="Loading" />}
    <header className="top"><div className="w"><Link className="brand" href="/"><Mark /></Link>
      <nav aria-label="Main"><Link className="nl" href="/calendar/" {...cur("/calendar/")}>{t("calendar")}</Link>{MENU.map(([en, hi, l]) => <div key={en} className={"dd" + (drop === en ? " open" : "")} onPointerEnter={e => e.pointerType === "mouse" && setDrop(en)} onPointerLeave={e => e.pointerType === "mouse" && setDrop(null)}><button className="nl" aria-expanded={drop === en} data-on={l.some(i => p.startsWith(i[0])) || undefined} onClick={e => setDrop(d => d === en && (e.nativeEvent as PointerEvent).pointerType !== "mouse" ? null : en)}><L en={en} hi={hi} /><Icon d="down" /></button><div className="dp">{l.map(i => <Link key={i[0]} href={i[0]} {...cur(i[0])}><Name i={i} /></Link>)}</div></div>)}</nav>
      <div className="tools"><button className="ib srch" onClick={() => setOpen(true)}><Icon d="search" />{t("search")} <kbd>/</kbd></button><Music />
        <select className="ib" aria-label={t("language")} value={lang} onChange={e => setLang(e.target.value)}>{languages.map(l => <option key={l.code} value={l.code}>{l.name}{l.level === "english" ? " (English)" : ""}</option>)}</select>
        <button className="ib thm" aria-label={t(theme === "dark" ? "light" : "dark")} title={t(theme === "dark" ? "light" : "dark")} onClick={flip}><Icon d={theme === "dark" ? "sun" : "moon"} /></button></div></div></header>
    <dialog ref={menu} className="sheet" aria-label={lang === "hi" ? "मेन्यू" : "Menu"} onClick={e => { if (e.target === menu.current || (e.target as HTMLElement).closest("a")) menu.current?.close(); }}><div className="shi"><div className="shh"><span className="brand"><Mark /></span><button className="ib" onClick={() => menu.current?.close()} aria-label={lang === "hi" ? "बंद करें" : "Close"}><Icon d="close" /></button></div>
      {MENU.map(([en, hi, l]) => <div key={en} className="shg"><p className="sm mut"><L en={en} hi={hi} /></p><div>{l.map(i => <Link key={i[0]} href={i[0]} {...cur(i[0])}><Name i={i} /></Link>)}</div></div>)}
      <div className="shg"><p className="sm mut"><L en="Legal" hi="कानूनी" /></p><div>{LEGAL.map(i => <Link key={i[0]} href={i[0]} {...cur(i[0])}><Name i={i} /></Link>)}</div></div>
      <button className="ib" onClick={flip}><Icon d={theme === "dark" ? "sun" : "moon"} />{t(theme === "dark" ? "light" : "dark")}</button></div></dialog>
    <main id="main" ref={main}><div key={p} className={moved.current ? "page" : undefined}>{children}</div></main>
    <footer className="ft"><div className="w"><div className="fg"><div className="fa"><Link className="brand" href="/"><Mark /></Link><p><strong>India 2026</strong> is an independent, non-partisan record compiled from news reports, government releases and Wikipedia.</p><p>Jai Hind • Jai Bharat</p></div>
      {MENU.map(([en, hi, l]) => <nav key={en} aria-label={en}><h2><L en={en} hi={hi} /></h2>{en === "Places" && <Link href="/calendar/">{t("calendar")}</Link>}{l.map(i => <Link key={i[0]} href={i[0]}><Name i={i} /></Link>)}</nav>)}</div></div>
      <div className="jh" lang="hi"><p role="img" aria-label="जय हिन्द"><span aria-hidden>जय</span><i aria-hidden><Chakra /></i><span aria-hidden>हिन्द</span></p></div>
      <div className="fb"><div className="w"><nav aria-label="Legal">{LEGAL.map(i => <Link key={i[0]} href={i[0]} {...cur(i[0])}><Name i={i} /></Link>)}</nav>
        <div><p>Architected &amp; built by <a href="https://rohitsharma.live">Rohit Sharma</a> <a href="https://instagram.com/thisisrohitsharma">@thisisrohitsharma</a></p><p><L en="Contact" hi="संपर्क" /> <a href="mailto:hello@rohitsharma.live">hello@rohitsharma.live</a></p><p><a href="https://github.com/thisisrohitsharma/myindia"><L en="Open source on GitHub" hi="GitHub पर ओपन सोर्स" /></a></p><p>Entries up to {human(LAST)} 2026</p></div>
        <p className="ng"><L en="A free, non-commercial archive for information. Not a government website." hi="जानकारी के लिए मुफ़्त संग्रह, कमाई के लिए नहीं। यह सरकारी वेबसाइट नहीं है।" /></p></div></div></footer>
    <nav className="bot" aria-label="Quick"><Link href="/" {...cur("/")}><Icon d="home" />{t("home")}</Link><Link href="/calendar/" {...cur("/calendar/")}><Icon d="calendar" />{t("calendar")}</Link><button className="mid" onClick={() => setOpen(true)}><Icon d="search" />{t("search")}</button><Link href="/states/" {...cur("/states/")}><Icon d="map" />{t("map")}</Link><button aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><Icon d="menu" /><L en="Menu" hi="मेन्यू" /></button></nav>
    <SearchDialog open={open} close={() => setOpen(false)} /></>;
}
export default function Shell({ children }: { children: React.ReactNode }) { return <Providers><Inner>{children}</Inner></Providers>; }
