"use client";
import { useEffect, useRef, useState } from "react";
import { L, useI18n } from "./i18n";
const SRC = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/audio/desh.mp3`, VOL = .4;
/* Background music. It never starts by itself on a first visit; the choice is remembered. */
export default function Music() {
  const { lang } = useI18n(), [on, set] = useState(false), a = useRef<HTMLAudioElement | null>(null), want = useRef(false), raf = useRef(0);
  const fade = (to: number, end?: () => void) => { cancelAnimationFrame(raf.current); const x = a.current!, from = x.volume, t0 = performance.now(); const f = (t: number) => { const k = Math.min(1, Math.max(0, (t - t0) / 700)); x.volume = from + (to - from) * k; if (k < 1) raf.current = requestAnimationFrame(f); else end?.(); }; raf.current = requestAnimationFrame(f); };
  const start = () => { if (!a.current) { a.current = new Audio(SRC); a.current.loop = true; a.current.volume = 0; } want.current = true; a.current.play().then(() => { set(true); fade(VOL); }).catch(() => { want.current = false; set(false); }); };
  const stop = () => { want.current = false; set(false); if (a.current) fade(0, () => a.current!.pause()); };
  const save = (v: string) => { try { localStorage.setItem("music", v); } catch {} };
  useEffect(() => {
    let saved = false; try { saved = localStorage.getItem("music") === "on"; } catch {}
    const first = (e: Event) => { removeEventListener("pointerdown", first); if (!(e.target as HTMLElement).closest?.(".mus")) start(); }; if (saved) addEventListener("pointerdown", first);
    const vis = () => { const x = a.current; if (!x || !want.current) return; if (document.hidden) x.pause(); else x.play().catch(() => {}); };
    const vid = () => { if (want.current) stop(); }; document.addEventListener("visibilitychange", vis); addEventListener("video-start", vid);
    return () => { removeEventListener("pointerdown", first); document.removeEventListener("visibilitychange", vis); removeEventListener("video-start", vid); cancelAnimationFrame(raf.current); a.current?.pause(); };
  }, []);
  const label = lang === "hi" ? (on ? "संगीत बंद करें" : "देशभक्ति संगीत चलाएं") : on ? "Stop music" : "Play patriotic music";
  return <button className="ib mus" aria-pressed={on} aria-label={label} title={label} onClick={() => { if (on) { stop(); save("off"); } else { start(); save("on"); } }}><span className="eq" aria-hidden><i /><i /><i /><i /></span><span className="mt"><L en="Music" hi="संगीत" /></span></button>;
}
