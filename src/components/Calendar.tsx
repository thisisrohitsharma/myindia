import Link from "@/components/Go";
import { countByDay } from "@/data";
import { daysIn, human, iso, MONTHS, monthSlug } from "@/data/labels";
import { Month } from "./i18n";
export const lv = (n: number) => "h" + Math.min(n, 5);
const first = (m: number) => (new Date(Date.UTC(2026, m - 1, 1)).getUTCDay() + 6) % 7;
const lab = (d: string) => `${human(d)}: ${countByDay[d] ?? 0} events`;
export function MonthGrid({ m, title = true }: { m: number; title?: boolean }) { return <div className="mon">{title && <h3><Link href={`/month/${monthSlug(m)}/`}><Month m={m} /></Link></h3>}<div className="dg">{Array.from({ length: first(m) }, (_, i) => <span key={"b" + i} />)}{Array.from({ length: daysIn(m) }, (_, i) => { const d = iso(m, i + 1); return <Link prefetch={false} key={d} href={`/day/${d}/`} className={lv(countByDay[d] ?? 0)} aria-label={lab(d)} title={lab(d)}>{i + 1}</Link>; })}</div></div>; }
export function YearGrid() { return <div className="mg">{MONTHS.map((_, i) => <MonthGrid key={i} m={i + 1} />)}</div>; }
export function Legend() { return <p className="lg">Fewer {[0, 1, 2, 3, 4, 5].map(i => <i key={i} className={"h" + i} />)} More events in this archive</p>; }
export function YearStrip() { const pad = first(1); return <div className="strip"><div>{Array.from({ length: pad }, (_, i) => <span key={"p" + i} />)}{MONTHS.flatMap((_, m) => Array.from({ length: daysIn(m + 1) }, (_, i) => { const d = iso(m + 1, i + 1); return <Link prefetch={false} key={d} href={`/day/${d}/`} className={lv(countByDay[d] ?? 0)} aria-label={lab(d)} title={lab(d)} />; }))}</div></div>; }
