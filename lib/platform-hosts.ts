/**
 * Hostnames that serve the Elite Advisor Hub platform itself. Any other host is
 * an advisor's custom domain. Shared by middleware (domain routing) and
 * AnalyticsScripts (the platform GA property loads on platform hosts only).
 */
const PLATFORM_HOSTS = new Set([
  'localhost',
  'eliteadvisorhub.com',
  'www.eliteadvisorhub.com',
])

/**
 * Origin used in every absolute platform URL: sitemap, robots.txt, canonical
 * tags and JSON-LD. Vercel serves the site on www and redirects the bare domain
 * to it, so production is always www. NEXT_PUBLIC_SITE_URL applies to local and
 * preview builds only.
 * Server-side only: VERCEL_ENV is not exposed to the browser.
 */
export const SITE_URL =
  process.env.VERCEL_ENV === 'production'
    ? 'https://www.eliteadvisorhub.com'
    : (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000')

export const isPlatformHost = (host: string) =>
  PLATFORM_HOSTS.has(host) || host.endsWith('.vercel.app') || host.includes('localhost')
