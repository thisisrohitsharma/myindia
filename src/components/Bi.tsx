"use client";
import Link from "./Go"; import { useI18n } from "./i18n";
/* English and Hindi text with [words](address) links. */
export function Bi({ t }: { t: [string, string] }) { const hi = useI18n().lang === "hi", parts = t[hi ? 1 : 0].split(/\[([^\]]+)\]\(([^)]+)\)/); return <span lang={hi ? "hi" : "en"}>{parts.map((x, i) => i % 3 === 0 ? x : i % 3 === 2 ? null : parts[i + 1].startsWith("/") ? <Link key={i} href={parts[i + 1]}>{x}</Link> : <a key={i} href={parts[i + 1]} {...(parts[i + 1].startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{x}</a>)}</span>; }
