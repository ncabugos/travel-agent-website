'use client'

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from 'react'
import { submitTravelerProfile, type TravelerProfileState } from '@/sites/relaxury/actions/traveler-profile'
import { SpamFields } from '@/components/ui/SpamFields'
import { PROFILE_SECTIONS, AGREE_LABEL, TERMS_URL, type ProfileField } from '@/sites/relaxury/traveler-profile'

const initialState: TravelerProfileState = {}

function Field({ f, error }: { f: ProfileField; error?: string }) {
  const id = `tp-${f.name}`
  const errId = error ? `${id}-err` : undefined
  const hintId = 'hint' in f && f.hint ? `${id}-hint` : undefined
  const describedBy = [hintId, errId].filter(Boolean).join(' ') || undefined
  const err = error ? (
    <p className="rlx-field-error" id={errId} role="alert">
      {error}
    </p>
  ) : null

  if (f.kind === 'agree') {
    return (
      <div className="rlx-agree" data-invalid={error ? 'true' : undefined}>
        <h3 className="rlx-h3">{f.label}</h3>
        <p>{f.text}</p>
        <label className="rlx-check">
          <input type="checkbox" name={f.name} value="yes" required aria-describedby={errId} />
          <span>{AGREE_LABEL}</span>
        </label>
        {err}
      </div>
    )
  }

  if (f.kind !== 'select' && 'options' in f) {
    return (
      <fieldset className="rlx-field rlx-field-full" data-invalid={error ? 'true' : undefined} aria-describedby={describedBy}>
        <legend>
          {f.label}
          {f.required && <span className="rlx-req" aria-hidden="true"> *</span>}
        </legend>
        {f.hint && <p className="rlx-hint" id={hintId}>{f.hint}</p>}
        <div className={`rlx-options ${f.options.length > 6 ? 'rlx-options-3' : ''}`}>
          {f.options.map((o, i) => (
            <label className="rlx-check" key={o}>
              <input
                type={f.kind === 'radio' ? 'radio' : 'checkbox'}
                name={f.name}
                value={o}
                required={f.kind === 'radio' && f.required && i === 0}
              />
              <span>{o}</span>
            </label>
          ))}
        </div>
        {err}
      </fieldset>
    )
  }

  const label = (
    <label htmlFor={id}>
      {f.label}
      {f.required && <span className="rlx-req" aria-hidden="true"> *</span>}
    </label>
  )
  const hint = f.hint ? <p className="rlx-hint" id={hintId}>{f.hint}</p> : null
  const common = {
    id,
    name: f.name,
    required: f.required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
  }

  if (f.kind === 'select') {
    return (
      <div className="rlx-field" data-invalid={error ? 'true' : undefined}>
        {label}
        {hint}
        <select {...common} defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          {f.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {err}
      </div>
    )
  }

  return (
    <div className={`rlx-field ${f.half ? '' : 'rlx-field-full'}`} data-invalid={error ? 'true' : undefined}>
      {label}
      {hint}
      {f.kind === 'textarea' ? (
        <textarea {...common} rows={4} maxLength={4000} />
      ) : (
        <input {...common} type={f.kind} autoComplete={f.autoComplete} maxLength={f.kind === 'date' ? undefined : 300} />
      )}
      {err}
    </div>
  )
}

export function RelaxuryTravelerProfileForm({ agentId, agencyName }: { agentId: string; agencyName: string }) {
  const [state, formAction, isPending] = useActionState(submitTravelerProfile, initialState)
  const doneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (state.success) doneRef.current?.focus()
  }, [state.success])

  // Submitting by hand keeps the answers on screen if the server returns an
  // error. A plain form action would reset every field.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    startTransition(() => formAction(data))
  }

  if (state.success) {
    return (
      <div className="rlx-form-done" ref={doneRef} tabIndex={-1} role="status">
        <h2 className="rlx-h2">Thank you</h2>
        <p className="rlx-lead">Your traveler profile is on its way to Josie. She will be in touch to schedule your intake call.</p>
      </div>
    )
  }

  return (
    <form action={formAction} onSubmit={onSubmit} className="rlx-form">
      <input type="hidden" name="agent_id" value={agentId} />

      {PROFILE_SECTIONS.map((s) => (
        <section className="rlx-form-section" key={s.title}>
          <div className="rlx-form-head">
            <h2 className="rlx-h2">{s.title}</h2>
            {s.note && <p className="rlx-hint">{s.note}</p>}
            {s.title === 'The fine print' && (
              <p className="rlx-hint">
                <a className="rlx-link" href={TERMS_URL} target="_blank" rel="noopener noreferrer">
                  Review our Agency Terms &amp; Conditions
                </a>
              </p>
            )}
          </div>
          <div className="rlx-fields">
            {s.fields.map((f) => (
              <Field key={f.name} f={f} error={state.fieldErrors?.[f.name]} />
            ))}
          </div>
        </section>
      ))}

      <div className="rlx-form-submit">
        <p className="rlx-hint">
          By submitting this form, you consent to receive travel related content by email from {agencyName}.
        </p>
        <SpamFields resetKey={state} />
        {state.error && (
          <p className="rlx-field-error" role="alert">
            {state.error}
          </p>
        )}
        <button type="submit" className="rlx-btn" disabled={isPending}>
          {isPending ? 'Sending' : 'Submit traveler profile'}
        </button>
      </div>
    </form>
  )
}
