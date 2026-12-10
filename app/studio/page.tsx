import Image from 'next/image'
import Link from 'next/link'
import { MarketingNav } from '@/components/marketing/MarketingNav'
import { MarketingFooter } from '@/components/marketing/MarketingFooter'
import { StudioPricing } from '@/components/marketing/StudioPricing'
import { StudioServices } from '@/components/marketing/StudioServices'
import { StudioInquiryForm } from '@/components/marketing/StudioInquiryForm'
import { StudioSnapshotForm } from '@/components/marketing/StudioSnapshotForm'
import { JsonLd } from '@/components/seo/JsonLd'
import { organizationNode, SITE_URL } from '@/lib/insights-schema'
import { STUDIO_FROM_MONTHLY } from '@/lib/pricing'
import { Reveal } from '@/components/marketing/Reveal'
import { buildMarketingMetadata } from '@/lib/seo'
import {
  BODY_FONT, BODY_STYLE, CHARCOAL, CREAM, DISPLAY_FONT, DIVIDER, GOLD, H2_STYLE, LABEL_STYLE, NEAR_BLACK,
  PRIMARY_CTA_LABEL, PRIMARY_CTA_STYLE, SECONDARY_CTA_STYLE, WARM_GRAY_DARK,
} from '@/components/marketing/tokens'

export const metadata = buildMarketingMetadata({
  title: 'Marketing Services for Travel Advisors | Elite Advisor Hub Studio',
  description:
    'Done-for-you social media, blog articles, newsletters, AI search checks, and design for travel advisors and agencies. You approve everything. Plans from $950 a month.',
  path: 'studio',
  image: '/og/studio.jpg',
  imageAlt: 'Marketing for travel advisors, done for you. Elite Advisor Hub Studio.',
})

const HOW_IT_WORKS: { title: string; body: string }[] = [
  { title: 'Request a consultation', body: 'Tell us about your business and where you need help. We recommend a plan.' },
  { title: 'Send us what you need', body: 'Email us anytime, or use your portal if your site is on Elite Advisor Hub. We work through requests in order and keep your regular posts and articles on schedule.' },
  { title: 'You approve, we publish', body: 'Nothing goes out without your OK. Changes are included.' },
]

const FAQS: { q: string; a: string }[] = [
  { q: 'How much does marketing cost for a travel advisor?', a: `Studio plans start at $${STUDIO_FROM_MONTHLY.toLocaleString('en-US')} a month. Your price depends on how many channels we run and how often we publish, and we confirm it after a short consultation. Single services such as social media or a newsletter start lower.` },
  { q: 'Do I need an Elite Advisor Hub website?', a: 'No. We work with any travel advisor or travel agent. If your site is on Elite Advisor Hub, we publish to it directly. If not, we work with the site you already have.' },
  { q: 'Do you work with advisors at host agencies?', a: 'Yes. We work with advisors at any host agency, including Fora, Montecito Village Travel, Brownell, SmartFlyer, and Internova. We market you and your brand, within your host agency\'s guidelines.' },
  { q: 'Do you write in my voice?', a: 'Yes. We start with a short call about your clients, specialties, and how you talk about travel, then read what you have already written. You approve every piece, and your edits teach us your voice.' },
  { q: 'Can you use Virtuoso and supplier marketing materials?', a: 'Yes. We use the supplier and Virtuoso materials you are allowed to share, and rewrite them in your voice so your posts do not look like every other advisor\'s.' },
  { q: 'How long before blog articles bring in inquiries?', a: 'Usually months, not weeks. Search engines and AI assistants take time to find and trust new articles. Social media and newsletters reach your existing audience right away.' },
  { q: 'How do I send a request?', a: 'Email us anytime. If your site is on Elite Advisor Hub, you can also send requests from your portal.' },
  { q: 'What is not included?', a: 'Ad spend, photo and video shoots, and printing. We can arrange them and quote them separately.' },
  { q: 'Can I start with a single project?', a: 'Yes. Common starting points are a month of social posts, four blog articles, a brand refresh, or a new website. We quote each one.' },
  { q: 'Who owns the work?', a: 'You do. Every file is yours to keep.' },
]

const SERVICE_GRAPH = [
  organizationNode(),
  {
    '@type': 'Service',
    '@id': `${SITE_URL}/studio#service`,
    name: 'Elite Advisor Hub Studio',
    serviceType: 'Marketing services for travel advisors',
    description: 'Done-for-you social media, blog articles, email newsletters, AI search checks, and design for independent travel advisors, travel agents, and boutique agencies.',
    url: `${SITE_URL}/studio`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'US',
    audience: { '@type': 'BusinessAudience', audienceType: 'Independent travel advisors and boutique travel agencies' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Studio plans',
      itemListElement: ['Essential', 'Professional', 'Full Service', 'Agency'].map((name, i) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: `Studio ${name}` },
        ...(i === 0
          ? { priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: STUDIO_FROM_MONTHLY, priceCurrency: 'USD', unitText: 'MONTH' } }
          : {}),
      })),
    },
  },
  {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Marketing services', item: `${SITE_URL}/studio` },
    ],
  },
]

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function StudioPage() {
  return (
    <div className="eah-marketing" style={{ fontFamily: BODY_FONT, color: CHARCOAL, background: '#fff' }}>
      <JsonLd data={SERVICE_GRAPH} />
      <MarketingNav overlay />
      <main>

        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section
          id="studio-hero"
          className="eah-hero"
          style={{ position: 'relative', minHeight: '88dvh', display: 'flex', alignItems: 'flex-end', background: NEAR_BLACK, color: '#fff', overflow: 'hidden', padding: '160px 0 72px' }}
        >
          <Image src="/media/hero images/four-seasons-taormina-pool_2-hero.jpg" alt="" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }} />
          <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'rgba(11,10,9,0.55)', zIndex: 1 }} />
          <div className="eah-container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <h1 style={{ fontFamily: DISPLAY_FONT, fontSize: 'clamp(40px, 5.8vw, 84px)', fontWeight: 300, letterSpacing: '-0.035em', lineHeight: 1.0, margin: '0 0 28px', maxWidth: '16ch' }}>
              Marketing for travel advisors, done for you.
            </h1>
            <p style={{ fontSize: '19px', lineHeight: 1.55, color: 'rgba(255,255,255,0.86)', maxWidth: '54ch', margin: '0 0 36px' }}>
              We post to your social media, write your blog, send your newsletter, and design what you need. You approve everything. You stay with your clients.
            </p>
            <div className="eah-hero-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <a href="#inquire" className="eah-cta-primary" style={PRIMARY_CTA_STYLE}>{PRIMARY_CTA_LABEL}</a>
              <a href="#plans" className="eah-cta-secondary" style={{ ...SECONDARY_CTA_STYLE, color: '#fff' }}>See the plans</a>
            </div>
          </div>
        </section>

        <StudioServices />

        {/* ── Founder / proof ──────────────────────────────────────────── */}
        <section className="eah-section" style={{ padding: '120px 0', background: CREAM }}>
          <div className="eah-container studio-two-col" style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '64px', alignItems: 'start' }}>
            <Reveal>
              <p style={{ ...LABEL_STYLE, color: GOLD, marginBottom: '20px' }}>Who does the work</p>
              <h2 style={H2_STYLE}>Run by a working travel advisor.</h2>
            </Reveal>
            <Reveal delay={60}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px' }}>
                <Image src="/assets/email/nick-headshot.jpg" alt="Nick Cabugos" width={64} height={64} style={{ borderRadius: '50%' }} />
                <div>
                  <div style={{ fontSize: '17px', color: CHARCOAL }}>Nick Cabugos</div>
                  <div style={{ fontSize: '14px', color: WARM_GRAY_DARK }}>Founder, Elite Advisor Hub · Wine &amp; Wellness Travel</div>
                </div>
              </div>
              <p style={{ ...BODY_STYLE, maxWidth: '58ch', marginBottom: '16px' }}>
                I am a Virtuoso-affiliated advisor with Montecito Village Travel, and I run my own practice, Wine &amp; Wellness Travel, on this exact system. The posts, articles, and newsletters we make for you are the same work I do for my own clients.
              </p>
              <p style={{ ...BODY_STYLE, maxWidth: '58ch', marginBottom: '28px' }}>
                That means we already know the hotel programs, the supplier rules, and how your clients decide. You do not have to teach us the industry.
              </p>
              <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
                <a href="https://wineandwellnesstravel.com" target="_blank" rel="noopener noreferrer" className="eah-link" style={{ fontSize: '15px', color: CHARCOAL }}>See the Wine &amp; Wellness Travel site</a>
                <a href="https://wineandwellnesstravel.com/journal" target="_blank" rel="noopener noreferrer" className="eah-link" style={{ fontSize: '15px', color: CHARCOAL }}>Read its journal</a>
                <Link href="/insights/author/nick" className="eah-link" style={{ fontSize: '15px', color: CHARCOAL }}>About Nick</Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── How it works ─────────────────────────────────────────────── */}
        <section className="eah-section" style={{ padding: '120px 0', background: '#fff' }}>
          <div className="eah-container studio-two-col" style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '64px' }}>
            <Reveal>
              <h2 style={H2_STYLE}>How it works</h2>
            </Reveal>
            <ol role="list" style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: `1px solid ${DIVIDER}` }}>
              {HOW_IT_WORKS.map((item, i) => (
                <li key={item.title} style={{ borderBottom: `1px solid ${DIVIDER}` }}>
                  <Reveal delay={i * 50} className="studio-row" style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: '24px', padding: '28px 0' }}>
                    <span style={{ fontSize: '12px', color: WARM_GRAY_DARK, paddingTop: '6px', fontVariantNumeric: 'tabular-nums' }}>{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 style={{ margin: '0 0 8px', fontSize: '22px', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.25 }}>{item.title}</h3>
                      <p style={{ ...BODY_STYLE, fontSize: '16px', maxWidth: '56ch' }}>{item.body}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <StudioPricing />

        {/* ── Common questions ─────────────────────────────────────────── */}
        <section className="eah-section" style={{ padding: '120px 0', background: '#fff' }}>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }} />
          <div className="eah-container">
            <Reveal>
              <h2 style={{ ...H2_STYLE, marginBottom: '48px' }}>Common questions</h2>
            </Reveal>
            <dl style={{ margin: 0, borderTop: `1px solid ${DIVIDER}` }}>
              {FAQS.map((f, i) => (
                <Reveal key={f.q} delay={i * 40} className="studio-faq-row" style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '32px', padding: '28px 0', borderBottom: `1px solid ${DIVIDER}` }}>
                  <dt style={{ fontSize: '20px', fontWeight: 400, letterSpacing: '-0.015em', lineHeight: 1.3, margin: 0 }}>{f.q}</dt>
                  <dd style={{ ...BODY_STYLE, fontSize: '16px', margin: 0, maxWidth: '62ch' }}>{f.a}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* ── AI search snapshot (low-commitment offer) ───────────────── */}
        <section className="eah-section" style={{ padding: '96px 0', background: NEAR_BLACK, color: '#fff' }}>
          <div className="eah-container studio-two-col" style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '64px', alignItems: 'start' }}>
            <Reveal>
              <p style={{ ...LABEL_STYLE, color: GOLD, marginBottom: '20px' }}>Not ready for a call?</p>
              <h2 style={{ ...H2_STYLE, color: '#fff' }}>See what AI search says about you.</h2>
              <p style={{ ...BODY_STYLE, color: 'rgba(255,255,255,0.72)', marginTop: '20px', maxWidth: '44ch' }}>
                We ask ChatGPT and Google about you and your specialties, and send a short snapshot of what they get right, wrong, or leave out. No cost, no obligation.
              </p>
            </Reveal>
            <Reveal delay={60}>
              <div style={{ background: '#fff', color: CHARCOAL, padding: '32px' }}>
                <StudioSnapshotForm />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Inquiry ──────────────────────────────────────────────────── */}
        <section id="inquire" className="eah-section" style={{ padding: '120px 0', background: CREAM, scrollMarginTop: '80px' }}>
          <div className="eah-container studio-form-grid" style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '64px', alignItems: 'start' }}>
            <Reveal>
              <h2 style={{ ...H2_STYLE, marginBottom: '20px', maxWidth: '12ch' }}>{PRIMARY_CTA_LABEL}</h2>
              <p style={{ ...BODY_STYLE, marginBottom: '40px', maxWidth: '40ch' }}>
                Tell us where you need help. We reply personally with a recommendation. No obligation.
              </p>
              <div className="studio-form-image" style={{ position: 'relative', aspectRatio: '4 / 5', background: DIVIDER }}>
                <Image src="/media/hero images/four-seasons-CapFerrat-pool-hero.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 40vw" style={{ objectFit: 'cover' }} />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <StudioInquiryForm />
            </Reveal>
          </div>
        </section>
      </main>

      <MarketingFooter />

      {/* Mobile-only sticky CTA; hidden until the hero scrolls away (see script below). */}
      <a href="#inquire" className="studio-sticky-cta eah-cta-primary" style={{ ...PRIMARY_CTA_STYLE }}>{PRIMARY_CTA_LABEL}</a>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var h=document.getElementById('studio-hero'),f=document.getElementById('inquire'),b=document.querySelector('.studio-sticky-cta');if(!h||!f||!b||!('IntersectionObserver' in window))return;var hv=true,fv=false;function u(){b.classList.toggle('is-visible',!hv&&!fv)}new IntersectionObserver(function(e){hv=e[0].isIntersecting;u()}).observe(h);new IntersectionObserver(function(e){fv=e[0].isIntersecting;u()}).observe(f)})();`,
        }}
      />

      <style>{`
        .studio-sticky-cta { display: none !important; }
        @media (max-width: 640px) {
          .studio-sticky-cta { display: flex !important; position: fixed; left: 16px; right: 16px; bottom: 16px; z-index: 40; justify-content: center; box-shadow: 0 10px 30px -10px rgba(0,0,0,0.45); opacity: 0; transform: translateY(12px); pointer-events: none; transition: opacity 200ms ease, transform 200ms ease; }
          .studio-sticky-cta.is-visible { opacity: 1; transform: none; pointer-events: auto; }
        }
        @media (max-width: 900px) {
          .studio-two-col, .studio-form-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .studio-form-image { display: none; }
        }
        @media (max-width: 640px) {
          .eah-section { padding-top: 80px !important; padding-bottom: 80px !important; }
          .eah-hero { padding-top: 120px !important; padding-bottom: 48px !important; min-height: 0 !important; }
          .eah-hero-actions { flex-direction: column; align-items: stretch !important; }
          .eah-hero-actions a { width: 100%; }
          .studio-row { grid-template-columns: 1fr !important; gap: 8px !important; padding: 22px 0 !important; }
        }
        @media (max-width: 800px) {
          .studio-faq-row { grid-template-columns: 1fr !important; gap: 10px !important; padding: 22px 0 !important; }
        }
      `}</style>
    </div>
  )
}
