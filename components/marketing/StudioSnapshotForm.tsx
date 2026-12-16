'use client'

import { useActionState, useEffect } from 'react'
import { submitStudioInquiry, type StudioInquiryFormState } from '@/lib/actions/studio'
import { track } from '@/lib/analytics'
import { BODY_FONT, CHARCOAL, DIVIDER, PRIMARY_CTA_STYLE } from './tokens'

/**
 * The free AI search snapshot offer on /studio: a lower-commitment entry than
 * a consultation. Posts to the Studio action tagged request=ai-snapshot, so it
 * lands in /admin/consultations and the operator email with its own subject.
 * The operator prepares and sends the snapshot by hand.
 */
const initialState: StudioInquiryFormState = {}

export function StudioSnapshotForm() {
  const [state, formAction, isPending] = useActionState(submitStudioInquiry, initialState)

  useEffect(() => {
    if (state.success) track('generate_lead', { form: 'studio_ai_snapshot' })
  }, [state.success])

  if (state.success) {
    return (
      <p style={{ fontSize: '16px', lineHeight: 1.6, color: CHARCOAL, margin: 0, fontFamily: BODY_FONT }}>
        Thank you. We will check what ChatGPT and Google say about you and email your snapshot personally.
      </p>
    )
  }

  return (
    <form action={formAction} style={{ fontFamily: BODY_FONT }}>
      <input type="hidden" name="request" value="ai-snapshot" />
      <input type="hidden" name="plan" value="unsure" />
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
        <label htmlFor="snap_company_website">Company website</label>
        <input id="snap_company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {state.error && <p style={{ fontSize: '14px', color: '#991b1b', margin: '0 0 16px' }}>{state.error}</p>}
      <div className="snap-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
        <Input name="first_name" label="First name" error={state.fieldErrors?.first_name} />
        <Input name="last_name" label="Last name" error={state.fieldErrors?.last_name} />
        <Input name="email" label="Email" type="email" error={state.fieldErrors?.email} />
        <Input name="website_url" label="Your website" type="url" placeholder="https://" error={state.fieldErrors?.website_url} />
      </div>
      <button type="submit" disabled={isPending} className="eah-cta-primary" style={{ ...PRIMARY_CTA_STYLE, marginTop: '16px', opacity: isPending ? 0.6 : 1 }}>
        {isPending ? 'Sending' : 'Send me my snapshot'}
      </button>
      <style>{`@media (max-width: 560px) { .snap-grid { grid-template-columns: 1fr !important; } }`}</style>
    </form>
  )
}

function Input({ name, label, type = 'text', placeholder, error }: { name: string; label: string; type?: string; placeholder?: string; error?: string }) {
  const id = `snap_${name}`
  return (
    <div>
      <label htmlFor={id} style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: CHARCOAL, marginBottom: '6px' }}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        style={{ display: 'block', width: '100%', boxSizing: 'border-box', fontSize: '15px', fontFamily: BODY_FONT, color: CHARCOAL, background: '#fff', border: `1px solid ${error ? '#991b1b' : DIVIDER}`, borderRadius: '2px', padding: '12px 14px' }}
      />
      {error && <p style={{ fontSize: '13px', color: '#991b1b', margin: '6px 0 0' }}>{error}</p>}
    </div>
  )
}
