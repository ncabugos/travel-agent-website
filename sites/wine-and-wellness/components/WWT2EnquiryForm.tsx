'use client'

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from 'react'
import { SpamFields } from '@/components/ui/SpamFields'
import { submitContactForm, type ContactFormState } from '@/lib/actions/contact'
import { addEnquirySource, getEnquirySource } from '@/sites/wine-and-wellness/enquiry-source'
import { WWT2Received } from './WWT2Received'

interface Props {
  agentId?: string
  /** From /contact?hotel=<name>. */
  hotel?: string
  /** From /contact?intent=advisor. */
  advisorIntent?: boolean
  /** Type of trip from /contact?trip=<type>. */
  trip?: string
  /** Match the reply time written beside the form. */
  replyWithin?: string
}

const initialState: ContactFormState = {}

/** The enquiry form on every page except Santa Barbara, which has its own. */
export function WWT2EnquiryForm({ agentId, hotel, advisorIntent, trip = '', replyWithin = 'one business day' }: Props) {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState)
  const [guest, setGuest] = useState({ name: '', email: '' })
  const destinationRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const input = destinationRef.current
    const topic = getEnquirySource()?.topic
    // Leaves anything the visitor has already typed.
    if (!input || !topic || hotel || input.value !== trip) return
    input.value = trip ? `${trip}, ${topic}` : topic
  }, [hotel, trip])

  // Submitting through `action={...}` clears the fields even when the server
  // returns an error. Dispatching by hand keeps what the visitor typed.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    addEnquirySource(data)
    setGuest({ name: String(data.get('first_name')).trim(), email: String(data.get('email')).trim() })
    startTransition(() => formAction(data))
  }

  return (
    <WWT2Received
      sent={state.success === true}
      title={`Thank you, ${guest.name}.`}
      message={
        <>
          Your note is in our hands. We will read it, think about the trip you have in mind, and send a personal
          reply to <strong>{guest.email}</strong> within {replyWithin}.
        </>
      }
    >
      <form onSubmit={onSubmit} className="wwt-enq-form">
        {agentId && <input type="hidden" name="agent_id" value={agentId} />}
        {hotel && <input type="hidden" name="hotel_name" value={hotel} />}
        {advisorIntent && <input type="hidden" name="inquiry_type" value="advisor" />}

        <label>First name *<input name="first_name" required autoComplete="given-name" /></label>
        <label>Last name *<input name="last_name" required autoComplete="family-name" /></label>
        <label>Email *<input name="email" type="email" required autoComplete="email" /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
        <label className="wwt-enq-wide">
          Trip or destination
          <input ref={destinationRef} name="destination" defaultValue={hotel || trip} />
        </label>
        <label className="wwt-enq-wide">
          {hotel ? 'Your dates, and anything we should know' : 'Tell us about the trip you have in mind'}
          <textarea name="message" rows={4} />
        </label>

        {state.error && (
          <p role="alert" className="wwt-enq-error wwt-enq-wide">
            {Object.values(state.fieldErrors ?? {}).join(' ') || state.error}
          </p>
        )}

        <div className="wwt-enq-wide">
          <SpamFields resetKey={state} />
          <button type="submit" className="wwt-btn solid" disabled={isPending}>
            {isPending ? 'Sending…' : 'Send enquiry'}
          </button>
        </div>
      </form>
    </WWT2Received>
  )
}
