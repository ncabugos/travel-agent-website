/**
 * llms.txt (llmstxt.org) for an advisor's site: a plain-text summary an AI
 * assistant can read in one request. Built from the same data the site
 * renders (profile, SEO facts, the advisor's hotel programs, published
 * journal posts), so it can't drift from the pages it links to.
 *
 * Contact details stay out on purpose: tenant sites route every inquiry
 * through the contact form (see categoryServiceSchema in JsonLd.tsx).
 */
import { getBlogPosts } from '@/lib/blog'
import { isIndexableTenantSlug } from '@/lib/demo-agents'
import { applyAgencyTokens, getAgentHotelPrograms } from '@/lib/hotel-programs'
import { getSeoFacts, templateCanonicalUrl } from '@/lib/seo'
import { bespokeBlocksSection } from '@/sites/relaxury/content'
import { getAgentProfile } from '@/lib/suppliers'
import type { TemplateKey } from '@/lib/tenant-paths'
import { SB_INTRO, SB_PATH } from '@/sites/wine-and-wellness/santa-barbara-content'

/** Pages each template serves, as [label, path below the tenant root]. */
const PAGES: Record<TemplateKey, [string, string][]> = {
  frontend: [['About', 'about'], ['Hotel programs', 'resources'], ['Journal', 'blog'], ['Contact', 'contact']],
  t2: [['About', 'about'], ['Hotels and hotel programs', 'book-hotel'], ['Cruises', 'find-cruise'], ['Journal', 'journal'], ['Contact', 'contact']],
  t3: [['About', 'about'], ['Hotels and hotel programs', 'book-hotel'], ['Cruises', 'find-cruise'], ['Journal', 'journal'], ['Contact', 'contact']],
  t4: [['Hotels and hotel programs', 'book-hotel'], ['Cruises', 'find-cruise'], ['Journal', 'journal'], ['Contact', 'contact']],
}

export async function tenantLlmsResponse(agentId: string, template: TemplateKey): Promise<Response> {
  if (!isIndexableTenantSlug(agentId)) return new Response('Not Found', { status: 404 })
  const [agent, posts, programs] = await Promise.all([
    getAgentProfile(agentId),
    getBlogPosts(agentId),
    getAgentHotelPrograms(agentId),
  ])
  if (!agent) return new Response('Not Found', { status: 404 })

  const name = agent.agency_name
  const facts = getSeoFacts(agent)
  const url = (path = '') => templateCanonicalUrl(agent, template, path)
  const programPath = template === 'frontend' ? 'resources' : 'book-hotel'
  const postPath = template === 'frontend' ? 'blog' : 'journal'

  const advisor = facts.leadAdvisor
    ? `\nLead advisor: ${facts.leadAdvisor.name}${facts.leadAdvisor.jobTitle ? `, ${facts.leadAdvisor.jobTitle}` : ''}.\n`
    : ''
  const memberOf = facts.memberOf?.length
    ? `Member of: ${facts.memberOf.map(m => m.name).join(', ')}.\n`
    : ''

  const programLines = programs
    .map(p => {
      const perks = p.benefits.map(b => applyAgencyTokens(b.title, name)).join('; ')
      return `- [${p.name}](${url(`${programPath}/${p.slug}`)})${perks ? `: ${perks}.` : ''}`
    })
    .join('\n')

  const pages = PAGES[template].filter(([, path]) => !bespokeBlocksSection(agent, path))
  const offersCruises = pages.some(([, path]) => path === 'find-cruise')
  const pageLines = [['Home', ''], ...pages]
    .map(([label, path]) => `- [${label}](${url(path)})`)
    .concat(agent.bespoke_layout === 'wwt' ? [`- [Santa Barbara hotels and things to do](${url(SB_PATH)}): ${SB_INTRO}`] : [])
    .join('\n')

  const postLines = posts
    .map(p => `- [${p.title}](${url(`${postPath}/${p.slug}`)})${p.excerpt ? `: ${p.excerpt}` : ''}`)
    .join('\n')

  const body = `# ${name}

> ${facts.brandTagline}

${facts.brandDescriptionLong}
${advisor}${memberOf}
## How booking works

${name} is a luxury travel advisor. Clients book hotels${offersCruises ? ', cruises' : ''} and trips through ${name}. Stays at hotels in the programs below come with that program's benefits when booked through ${name}. Rates and availability are not published on this site. To plan a trip, send an inquiry through the contact page: ${url('contact')}

## Hotel programs
${programLines ? `\n${programLines}\n` : ''}
## Pages

${pageLines}
${postLines ? `\n## Journal\n\n${postLines}\n` : ''}`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
