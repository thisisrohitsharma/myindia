"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import en from "@/locales/en.json";
import meta from "@/locales/index.json";
import { byCode, sectors, MONTHS } from "@/data/labels";
export type Key = keyof typeof en;
export const languages = meta;
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const loaders: Record<string, () => Promise<{ default: Partial<Record<Key, string>> }>> = Object.fromEntries(meta.map(m => [m.code, () => import(`@/locales/${m.code}.json`)]));
const Ctx = createContext({ lang: "en", setLang: (_: string) => {}, t: (k: Key): string => en[k], theme: "dark", setTheme: (_: string) => {} });
export const useI18n = () => useContext(Ctx);
const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };
export function Providers({ children }: { children: ReactNode }) {
  const [lang, set] = useState("en"); const [dict, setDict] = useState<Partial<Record<Key, string>>>({}); const [theme, setT] = useState("dark");
  const setLang = async (code: string) => {
    const m = meta.find(x => x.code === code); if (!m) return;
    if (m.script !== "latin") try { const f = new FontFace("Script-" + m.script, `url(${base}/fonts/noto-sans-${m.script}.woff2)`, { weight: "100 900" }); document.fonts.add(await f.load()); document.documentElement.style.setProperty("--script", `"Script-${m.script}"`); } catch {}
    const d = (await loaders[code]()).default; setDict(d); set(code); save("lang", code);
    document.documentElement.lang = code; document.documentElement.dir = ["ur", "sd", "ks"].includes(code) ? "rtl" : "ltr";
  };
  const setTheme = (v: string) => { document.documentElement.dataset.theme = v; setT(v); save("theme", v); };
  useEffect(() => { try { const l = localStorage.getItem("lang"), t = localStorage.getItem("theme"); if (l && l !== "en") setLang(l); if (t) setT(t); } catch {} }, []);
  return <Ctx.Provider value={{ lang, setLang, t: k => dict[k] ?? en[k], theme, setTheme }}>{children}</Ctx.Provider>;
}
export function T({ k }: { k: Key }) { return <>{useI18n().t(k)}</>; }
export function monthName(m: number, lang: string, short = false) { if (lang === "en") return short ? MONTHS[m - 1].slice(0, 3) : MONTHS[m - 1]; try { return new Intl.DateTimeFormat(lang + "-IN", { month: short ? "short" : "long", timeZone: "UTC" }).format(Date.UTC(2026, m - 1, 5)); } catch { return MONTHS[m - 1]; } }
export function Month({ m, short }: { m: number; short?: boolean }) { return <>{monthName(m, useI18n().lang, short)}</>; }
export function DateText({ m, d }: { m: number; d: number | null }) { const { lang } = useI18n(); return <>{d ? `${d} ` : ""}{monthName(m, lang)}</>; }
export function StateName({ c }: { c: string }) { return <>{useI18n().lang === "hi" ? byCode[c].hi : byCode[c].name}</>; }
export function SectorName({ c }: { c: string }) { return <>{useI18n().lang === "hi" ? sectors[c].hi : sectors[c].name}</>; }
/* Text with a Hindi version. Other languages see English. */
export function L({ en, hi }: { en: string; hi: string }) { const h = useI18n().lang === "hi" && hi; return <span lang={h ? "hi" : "en"}>{h ? hi : en}</span>; }
