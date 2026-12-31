'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

// Matches the .is-leaving transition in styles.css.
const LEAVE_MS = 350

interface Props {
  sent: boolean
  title: string
  message: ReactNode
  /** The form. It fades out once the enquiry is sent. */
  children: ReactNode
}

/** Swaps a sent form for the "Received" message. */
export function WWT2Received({ sent, title, message, children }: Props) {
  const [showMessage, setShowMessage] = useState(false)
  const messageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sent) return
    const timer = setTimeout(() => setShowMessage(true), LEAVE_MS)
    return () => clearTimeout(timer)
  }, [sent])

  // The form is much taller than the message, so bring the message into view.
  useEffect(() => {
    if (!showMessage) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    messageRef.current?.focus({ preventScroll: true })
    messageRef.current?.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' })
  }, [showMessage])

  if (!showMessage) {
    return <div className={`wwt-enq-stage${sent ? ' is-leaving' : ''}`} inert={sent}>{children}</div>
  }

  return (
    <div ref={messageRef} tabIndex={-1} role="status" className="wwt-enq-received">
      <svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="32" cy="32" r="31" pathLength={1} />
        <path d="M21 33l8 8 15-17" pathLength={1} />
      </svg>
      <p className="wwt-eyebrow">Received</p>
      <h3 className="wwt-display wwt-h2">{title}</h3>
      <p className="wwt-body">{message}</p>
    </div>
  )
}
