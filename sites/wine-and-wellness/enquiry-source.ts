/**
 * Which page an enquiry came from. Browser only.
 *
 * A form on a page reports that page. The contact page reports the page whose
 * link was clicked, which EnquirySourceTracker stores for the tab.
 */
export interface EnquirySource {
  path: string
  title: string
  /** Fills "Trip or destination" when the page is about one thing. */
  topic: string
}

const KEY = 'wwt-enquiry-source'

// Section pages have a sentence as their heading, so they get a plain name.
const SECTION_TOPICS: Record<string, string> = {
  '/yachts': 'Yacht cruise',
  '/find-cruise': 'Cruise',
  '/private-jets': 'Private jet journey',
  '/safaris': 'Safari',
  '/experiences': 'Wellness trip',
  '/book-hotel': 'Hotel stay',
  '/book-villa': 'Private villa',
  '/santa-barbara': 'Santa Barbara',
}

// On these pages the heading is the name of a hotel, cruise line, journey or destination.
const NAMED_PAGE = /^\/(hotels|book-hotel|find-cruise|private-jets|safaris|destinations)\/./

/** Drops the platform prefix, so paths match the live domain. */
const sitePath = (pathname: string) => pathname.replace(/^\/t2\/[^/]+/, '').replace(/\/+$/, '') || '/'

const isContact = (path: string) => path === '/contact'

function pageHeading(): string {
  const h1 = document.querySelector('main h1')
  // Cruise line pages can show a logo in place of the name.
  const text = h1?.textContent?.trim() || h1?.querySelector('img')?.alt || ''
  return text.replace(/\s+/g, ' ')
}

function currentPage(): EnquirySource {
  const path = sitePath(window.location.pathname)
  const title = path === '/' ? 'Home page' : document.title.split(' | ')[0]
  // A search on the Destinations page that found nothing goes with the enquiry.
  const typed = path === '/destinations' ? document.querySelector<HTMLInputElement>('#wwt-dst-search')?.value.trim() : ''
  return { path, title, topic: typed || (SECTION_TOPICS[path] ?? (NAMED_PAGE.test(path) ? pageHeading() || title : '')) }
}

/** Call when a link to the contact page is clicked. */
export function rememberPage() {
  const page = currentPage()
  if (isContact(page.path)) return
  try {
    sessionStorage.setItem(KEY, JSON.stringify(page))
  } catch {
    // Storage is blocked. The enquiry still sends, without the page.
  }
}

export function getEnquirySource(): EnquirySource | null {
  const page = currentPage()
  if (!isContact(page.path)) return page
  try {
    const stored = sessionStorage.getItem(KEY)
    if (stored) return JSON.parse(stored) as EnquirySource
  } catch {
    // Fall through to the referrer.
  }
  // Contact page opened in a new tab.
  if (!document.referrer) return null
  const from = new URL(document.referrer)
  const path = sitePath(from.pathname)
  if (from.host !== window.location.host || isContact(path)) return null
  return { path, title: path === '/' ? 'Home page' : '', topic: SECTION_TOPICS[path] ?? '' }
}

/** Adds the page to a form's data. Read by submitContactForm. */
export function addEnquirySource(data: FormData) {
  const source = getEnquirySource()
  if (!source) return
  data.set('source_path', source.path)
  data.set('source_title', source.title)
}
