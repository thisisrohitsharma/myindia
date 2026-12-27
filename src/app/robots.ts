import type { MetadataRoute } from "next"; import { base, site } from "@/data/site"; export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site}${base}/sitemap.xml` }; }
