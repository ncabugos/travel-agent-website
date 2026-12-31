'use client'

import {
  createContext, startTransition, useActionState, useContext, useEffect, useState,
  type FormEvent, type ReactNode,
} from 'react'
import { SpamFields } from '@/components/ui/SpamFields'
import { track } from '@/lib/analytics'
import type { ContactFormState } from '@/lib/actions/contact'
import { submitSantaBarbaraForm } from '@/sites/wine-and-wellness/actions/santa-barbara'
import { addEnquirySource } from '@/sites/wine-and-wellness/enquiry-source'
import { WWT2Received } from './WWT2Received'
import { SB_ACTIVITIES, SB_HOTEL_OTHER } from '@/sites/wine-and-wellness/santa-barbara-content'

interface Trip {
  activities: string[]
  toggleActivity: (name: string) => void
  hotel: string
  setHotel: (name: string) => void
}

const TripContext = createContext<Trip | null>(null)

function useTrip() {
  const trip = useContext(TripContext)
  if (!trip) throw new Error('useTrip must be used inside SantaBarbaraTrip')
  return trip
}

/** Shares the visitor's picks between the cards and the form. */
export function SantaBarbaraTrip({ children }: { children: ReactNode }) {
  const [activities, setActivities] = useState<string[]>([])
  const [hotel, setHotel] = useState('')
  const toggleActivity = (name: string) =>
    setActivities(prev => (prev.includes(name) ? prev.filter(a => a !== name) : [...prev, name]))

  return (
    <TripContext.Provider value={{ activities, toggleActivity, hotel, setHotel }}>
      {children}
    </TripContext.Provider>
  )
}

/** Toggles in place, so a visitor can pick several before going to the form. */
export function AddActivityButton({ name }: { name: string }) {
  const { activities, toggleActivity } = useTrip()
  const added = activities.includes(name)
  return (
    <button
      type="button"
      className="wwt-link wwt-sb-pick"
      aria-pressed={added}
      aria-label={`${added ? 'Added' : 'Add to my trip'}: ${name}`}
      onClick={() => toggleActivity(name)}
    >
      {added ? 'Added ✓' : 'Add to my trip'}
    </button>
  )
}

export function RequestRatesLink({ name }: { name: string }) {
  const { setHotel } = useTrip()
  return (
    <a href="#plan" className="wwt-link" aria-label={`Request rates: ${name}`} onClick={() => setHotel(name)}>
      Request rates
    </a>
  )
}

const initialState: ContactFormState = {}

export function SantaBarbaraForm({ agentId, hotels }: { agentId: string; hotels: string[] }) {
  const { activities, toggleActivity, hotel, setHotel } = useTrip()
  const [state, formAction, isPending] = useActionState(submitSantaBarbaraForm, initialState)

  useEffect(() => {
    if (state.success) track('generate_lead', { lead_source: 'santa_barbara' })
  }, [state.success])

  // Submitting through `action={...}` clears the fields even when the server
  // returns an error. Dispatching by hand keeps what the visitor typed.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    addEnquirySource(data)
    startTransition(() => formAction(data))
  }

  return (
    <WWT2Received
      sent={state.success === true}
      title="Thank you."
      message="Your Santa Barbara request is in our hands. We will look at your dates and what you picked, then reply by email with the next steps."
    >
      <form onSubmit={onSubmit} className="wwt-sb-form">
        <input type="hidden" name="agent_id" value={agentId} />

        <fieldset className="wwt-sb-wide">
          <legend>Activities</legend>
          <div className="wwt-sb-checks">
            {SB_ACTIVITIES.map(a => (
              <label key={a.name}>
                <input
                  type="checkbox"
                  name="activities"
                  value={a.name}
                  checked={activities.includes(a.name)}
                  onChange={() => toggleActivity(a.name)}
                />
                {a.name}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="wwt-sb-wide">
          Hotel
          <select name="hotel" value={hotel} onChange={e => setHotel(e.target.value)}>
            <option value="">Select an option</option>
            {SB_HOTEL_OTHER.map(o => <option key={o}>{o}</option>)}
            {hotels.map(h => <option key={h}>{h}</option>)}
          </select>
        </label>

        <label>Travel dates<input name="dates" placeholder="May 8 to 11, or flexible" /></label>
        <label>Group size<input name="group_size" type="number" min={1} inputMode="numeric" /></label>
        <label>First name *<input name="first_name" required autoComplete="given-name" /></label>
        <label>Last name *<input name="last_name" required autoComplete="family-name" /></label>
        <label>Email *<input name="email" type="email" required autoComplete="email" /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>

        <label className="wwt-sb-inline wwt-sb-wide">
          <input type="checkbox" name="children" value="Yes" />
          Children are coming
        </label>

        <label className="wwt-sb-wide">
          Anything else?
          <textarea name="notes" rows={4} />
        </label>

        {state.error && (
          <p role="alert" className="wwt-sb-error wwt-sb-wide">
            {Object.values(state.fieldErrors ?? {}).join(' ') || state.error}
          </p>
        )}

        <div className="wwt-sb-wide">
          <SpamFields resetKey={state} />
          <button type="submit" className="wwt-btn solid" disabled={isPending}>
            {isPending ? 'Sending…' : 'Send request'}
          </button>
          <p className="wwt-sb-small">
            If you request an activity, we may share your details with the local company that runs it.
          </p>
        </div>
      </form>
    </WWT2Received>
  )
}
