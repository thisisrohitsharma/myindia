import type { Metadata } from "next"; import type { ReactNode } from "react"; import Link from "@/components/Go"; import { L } from "@/components/i18n"; import { legal, UPDATED } from "@/data/legal"; import { Bi } from "@/components/Bi";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false; export const generateStaticParams = () => legal.map(l => ({ slug: l.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params, x = legal.find(l => l.slug === slug)!; return { title: x.en, description: x.d }; }
export default async function Page({ params }: P): Promise<ReactNode> { const { slug } = await params, x = legal.find(l => l.slug === slug)!;
  return <div className="w"><h1><L en={x.en} hi={x.hi} /></h1><p className="mut sm" style={{ marginTop: 8 }}><L en={`Last updated ${UPDATED[0]}`} hi={`आखिरी बदलाव ${UPDATED[1]}`} /></p>
    <div className="lgl"><nav aria-label="Legal pages">{legal.map(l => <Link key={l.slug} href={`/legal/${l.slug}/`} aria-current={l.slug === slug ? "page" : undefined}><L en={l.en} hi={l.hi} /></Link>)}</nav>
      <div className="prose"><p className="ld"><Bi t={x.lead} /></p>{x.s.map(s => <section key={s.h[0]}><h2><L en={s.h[0]} hi={s.h[1]} /></h2>{s.p.map(p => <p key={p[0]}><Bi t={p} /></p>)}</section>)}</div></div></div>; }
