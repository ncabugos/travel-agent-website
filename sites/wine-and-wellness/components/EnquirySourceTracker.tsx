'use client'

import { useEffect } from 'react'
import { rememberPage } from '@/sites/wine-and-wellness/enquiry-source'

/** Notes the page a visitor leaves for the contact form, from any link on the site. */
export function EnquirySourceTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a')
      if (link?.host === window.location.host && /\/contact\/?$/.test(link.pathname)) rememberPage()
    }
    // Capture phase, so it runs before the router moves to the next page.
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
