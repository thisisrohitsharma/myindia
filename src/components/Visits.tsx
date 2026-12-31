"use client";
import { Analytics } from "@vercel/analytics/next";
/* Counts visits on Vercel. The part of the address after "?" is cut off, so search words are never sent. */
export default function Visits() { return <Analytics beforeSend={e => ({ ...e, url: e.url.split(/[?#]/)[0] })} />; }
