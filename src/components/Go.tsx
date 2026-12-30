"use client";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";
/* A link that loads the next page only when someone is about to use it. The default link fetches every visible page, which cost up to 7 MB here. */
export default function Go({ href, ...p }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) { const r = useRouter(), warm = () => { if (href.startsWith("/")) r.prefetch(href); }; return <NextLink href={href} prefetch={false} onPointerEnter={warm} onTouchStart={warm} onFocus={warm} {...p} />; }
