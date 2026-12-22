// Server-only: the public address of the site, used for SEO tags, the sitemap and
// link previews. Set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain;
// until then Vercel's production domain is used automatically.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelDomain ? `https://${vercelDomain}` : 'http://localhost:3000')
).replace(/\/+$/, '');
