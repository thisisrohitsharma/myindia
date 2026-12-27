"use client";
import { useState } from "react";
import type { Ranking } from "@/data/schema";
export default function Table({ r }: { r: Ranking }) {
  const [by, set] = useState<{ c: number; up: boolean } | null>(null); const rows = by ? [...r.rows].sort((a, b) => { const x = a[by.c], y = b[by.c]; const d = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y)); return by.up ? d : -d; }) : r.rows;
  const dec = r.columns.map((_, j) => Math.max(0, ...r.rows.map(x => typeof x[j] === "number" ? (String(x[j]).split(".")[1] ?? "").length : 0)));
  return <div className="tw"><table><thead><tr>{r.columns.map((c, i) => <th key={c} aria-sort={by?.c === i ? (by.up ? "ascending" : "descending") : "none"}><button onClick={() => set(b => ({ c: i, up: b?.c === i ? !b.up : typeof r.rows[0][i] !== "number" }))}>{c}{by?.c === i ? (by.up ? " ↑" : " ↓") : ""}</button></th>)}</tr></thead><tbody>{rows.map((x, i) => <tr key={i}>{x.map((v, j) => <td key={j} className={typeof v === "number" ? "n" : ""}>{typeof v === "number" ? v.toLocaleString("en-IN", { minimumFractionDigits: dec[j] }) : /^(Success|Failed)$/.test(v) ? <span className={"tag " + (v === "Success" ? "ok" : "no")}>{v}</span> : v || "Not recorded"}</td>)}</tr>)}</tbody></table></div>;
}
