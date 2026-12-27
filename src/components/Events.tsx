import Link from "next/link";
import type { ArchiveEvent } from "@/data/schema";
import { byCode, host, human, iso, monthSlug, sectors } from "@/data/labels";
import { DateText, L, SectorName, StateName, T } from "./i18n";
import Video from "./Video";
export function EventRow({ e, hideDate }: { e: ArchiveEvent; hideDate?: boolean }) {
  const href = e.day ? `/day/${iso(e.month, e.day)}/` : `/month/${monthSlug(e.month)}/`;
  return <article className={"ev" + (e.major ? " major" : "")}><time dateTime={e.day ? iso(e.month, e.day) : `2026-${String(e.month).padStart(2, "0")}`}>{hideDate && e.time ? `${e.time} IST` : <DateText m={e.month} d={e.day} />}</time><div><h3 dir="auto"><L en={e.title} hi={e.hi} /></h3>{e.detail && <p className="dt" dir="auto"><L en={e.detail} hi={e.detailHi ?? ""} />{e.detailUrl && <> <a className="src" href={e.detailUrl} target="_blank" rel="noopener">{host(e.detailUrl)}</a></>}</p>}
    <p className="m"><Link href={`/sector/${sectors[e.sector].slug}/`}><SectorName c={e.sector} /></Link>{e.states.map(c => byCode[c].slug ? <Link key={c} href={`/states/${byCode[c].slug}/`}><StateName c={c} /></Link> : <span key={c}><StateName c={c} /></span>)}<a className="src" href={e.url} target="_blank" rel="noopener">{host(e.url)}</a></p>
    <details><summary><L en="Details" hi="विवरण" /></summary><p>{e.day ? `Date: ${human(iso(e.month, e.day))} 2026${e.time ? `, ${e.time} IST` : ""}.` : "The source gives the month but not the day."} Source: {host(e.url)}. Added to the archive on {human(e.added)}. <Link href={href}>{e.day ? "See the full day" : "See the full month"}</Link> · <a href={`mailto:hello@rohitsharma.live?subject=${encodeURIComponent(`India 2026: mistake in ${e.id}`)}&body=${encodeURIComponent(`Event: ${e.title}\nSource on the site: ${e.url}\n\nWhat is wrong:\nCorrect source link:\n`)}`}><L en="Report a mistake" hi="गलती बताएं" /></a></p>{e.video && <div style={{ maxWidth: 480, marginTop: 10 }}><Video id={e.video} title={e.title} /></div>}</details></div></article>;
}
export function EventList({ items, hideDate }: { items: ArchiveEvent[]; hideDate?: boolean }) { return items.length ? <div className="list">{items.map(e => <EventRow key={e.id} e={e} hideDate={hideDate} />)}</div> : <p className="empty"><T k="noentry" /></p>; }
