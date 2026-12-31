import "./globals.css";
import type { Metadata, Viewport } from "next";
import Shell from "@/components/Shell";
import Visits from "@/components/Visits";
import { base, site } from "@/data/site";
export const metadata: Metadata = { metadataBase: new URL(site), alternates: { canonical: "./" }, verification: { google: "3QDlNAoj9_hsYm8S4sFfM2QG-u5Kh-6hejm26FZ9Ap4" }, applicationName: "India 2026", icons: { icon: `${base}/icon.svg`, apple: `${base}/icon-192.png` }, twitter: { card: "summary_large_image", images: [`${base}/share.png`] }, title: { default: "India 2026: the year, day by day", template: "%s | India 2026" }, description: "A sourced, searchable record of India in 2026: every day, every state, every sector.", authors: [{ name: "Rohit Sharma", url: "https://rohitsharma.live" }], openGraph: { type: "website", title: "India 2026: the year, day by day", locale: "en_IN", images: [{ url: `${base}/share.png`, width: 1200, height: 630, alt: "India 2026: the year, day by day" }] } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#081026" };
export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en" data-theme="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t=="light")document.documentElement.dataset.theme=t}catch(e){}` }} /></head><body><Shell>{children}</Shell>{process.env.VERCEL && <Visits />}</body></html>; }
