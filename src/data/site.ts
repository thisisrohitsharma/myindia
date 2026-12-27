/* Public address of the site. Vercel fills in its own; elsewhere set NEXT_PUBLIC_SITE_URL when building. */
export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const site = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
