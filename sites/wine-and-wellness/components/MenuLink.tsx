'use client'

import Link from 'next/link'
import type { MouseEvent, ReactNode } from 'react'

interface MenuLinkProps {
  href: string
  className: string
  onNavigate?: () => void
  children: ReactNode
}

/**
 * Menu and footer link. On the live domain, `/t2/<id>/find-cruise#river` redirects to
 * `/find-cruise`, and Next.js then skips the scroll if that page is already open. So when
 * the section is on the current page, scroll to it here instead of navigating.
 */
export function MenuLink({ href, className, onNavigate, children }: MenuLinkProps) {
  const onClick = (e: MouseEvent) => {
    const [path, id] = href.split('#')
    const newTab = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
    const samePage = window.location.pathname.split('/').pop() === path.split('/').pop()
    const section = id && samePage && !newTab ? document.getElementById(id) : null
    if (section) {
      e.preventDefault()
      window.history.pushState(null, '', `#${id}`)
      section.scrollIntoView()
    }
    onNavigate?.()
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
