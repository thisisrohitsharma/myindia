"use client";
import { useMemo } from "react"; import { useRouter } from "next/navigation"; import ShapeMap from "./ShapeMap"; import { useI18n } from "./i18n"; import { districtSlug } from "@/data/labels";
export default function DistrictMap({ rings, counts, picked, base }: { rings: Record<string, number[][]>; counts: Record<string, number>; picked: string; base: string }) {
  const go = useRouter(), { lang } = useI18n(), shapes = useMemo(() => Object.entries(rings).map(([id, r]) => ({ id, label: id, rings: r })), [rings]);
  return <ShapeMap shapes={shapes} counts={counts} picked={picked} onPick={d => go.push(counts[d] ? `${base}${districtSlug(d)}/` : `${base}#${encodeURIComponent(d)}`)} hint={lang === "hi" ? "दूसरा ज़िला चुनें" : "Pick another district"} />;
}
