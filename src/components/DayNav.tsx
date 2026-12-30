"use client";
import Link from "@/components/Go";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DateText, T, useI18n } from "./i18n";
export function DayNav({ prev, next }: { prev?: string; next?: string }) {
  const go = useRouter(); useEffect(() => { const f = (e: KeyboardEvent) => { if (/INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement).tagName) || document.querySelector("dialog[open]")) return; const d = e.key === "ArrowLeft" ? prev : e.key === "ArrowRight" ? next : null; if (d) go.push(`/day/${d}/`); }; addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, [prev, next]);
  const L = ({ d, k }: { d: string; k: "prev" | "next" }) => <Link className="btn" href={`/day/${d}/`}><T k={k} /> <span className="mut"><DateText m={+d.slice(5, 7)} d={+d.slice(8)} /></span></Link>;
  return <div className="pn">{prev ? <L d={prev} k="prev" /> : <span />}{next ? <L d={next} k="next" /> : <span />}</div>;
}
export function DatePicker({ value }: { value?: string }) { const go = useRouter(), { t } = useI18n(); return <input type="date" aria-label={t("today")} min="2026-01-01" max="2026-12-31" defaultValue={value ?? ""} onChange={e => { if (/^2026-/.test(e.target.value)) go.push(`/day/${e.target.value}/`); }} />; }
