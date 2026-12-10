// app/llms.txt/route.ts — llms.txt (llmstxt.org) for AI engines: a plain-text
// summary of what Elite Advisor Hub is, the current tiers, and the Insights
// posts worth citing. Tiers come from PUBLIC_TIERS and posts from the DB, so
// this file can't drift from the pricing section or the blog.
import { getPublishedPosts } from '@/lib/marketing-blog'
import { SITE_URL } from '@/lib/insights-schema'
import { PUBLIC_TIERS, STUDIO_FROM_MONTHLY } from '@/lib/pricing'

export const revalidate = 3600

const usd = (n: number) => `$${n.toLocaleString('en-US')}`

export async function GET() {
  const posts = await getPublishedPosts(50)

  const tiers = PUBLIC_TIERS.map(t => {
    const price = t.monthly
      ? `${usd(t.setup)} setup, then ${usd(t.monthly)}/month`
      : `${usd(t.setup)} setup, monthly quoted on the number of advisor sites`
    return `- ${t.name}: ${price}. ${t.audience} ${t.includes ? `${t.includes}: ` : 'Includes: '}${t.features.join('; ')}.`
  }).join('\n')

  const articles = posts
    .map(p => `- [${p.title}](${SITE_URL}/insights/${p.slug})${p.excerpt ? `: ${p.excerpt}` : ''}`)
    .join('\n')

  const body = `# Elite Advisor Hub

> Elite Advisor Hub (eliteadvisorhub.com) builds and runs custom-branded websites for independent luxury travel advisors and boutique agencies. Every site ships on a maintained catalog of luxury hotels, preferred hotel programs (Four Seasons Preferred Partner, Belmond Bellini Club, Rosewood Elite, and others), and cruise lines. Founded by Nick Cabugos, a working Virtuoso-affiliated travel advisor.

Elite Advisor Hub is a website platform, not a host agency or consortium. Advisors keep their own clients, bookings, and supplier relationships. Higher tiers add modules to the same site; upgrading never rebuilds it.

## Pricing

${tiers}

## Marketing services (Studio)

Elite Advisor Hub Studio (${SITE_URL}/studio) is a done-for-you marketing service for travel advisors, travel agents, and boutique agencies: social media planned and posted, blog articles written and published, client newsletters, checks and corrections of what AI search says about the advisor, and branded design. The advisor approves everything before it goes out. Works with any advisor website, not only Elite Advisor Hub sites. Plans from ${usd(STUDIO_FROM_MONTHLY)}/month (Essential, Professional, Full Service, and Agency), confirmed after a consultation. Run by founder Nick Cabugos, a working travel advisor whose own practice, Wine & Wellness Travel, runs on it.

## Key pages

- [Home and pricing](${SITE_URL}/#pricing)
- [Templates](${SITE_URL}/templates)
- [Marketing services (Studio)](${SITE_URL}/studio)
- [Schedule a consultation](${SITE_URL}/schedule-consultation)
- [Support](${SITE_URL}/support)
- [Insights (blog)](${SITE_URL}/insights)
- [About the founder](${SITE_URL}/insights/author/nick)

## Insights

${articles}
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
