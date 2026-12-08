'use server'

import { Resend } from 'resend'
import { getAgentProfile } from '@/lib/suppliers'
import { checkForBot, spamContentReason } from '@/lib/spam'
import { getAdminNotificationEmail } from '@/lib/platform-settings'
import { isRelaxury } from '@/lib/sites/relaxury'
import { PROFILE_SECTIONS, PROFILE_FIELDS } from '@/lib/sites/relaxury-traveler-profile'

export type TravelerProfileState = {
  success?: boolean
  error?: string
  fieldErrors?: Partial<Record<string, string>>
}

const MAX_LEN = 4000

function escape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/**
 * Relaxury traveler profile: the long intake form on /plan-a-trip.
 *
 * Saves the lead to `inquiries` (name, email, phone, destination, plus every
 * answer as the message) and emails the full profile to the advisor, the same
 * route the contact form uses.
 */
export async function submitTravelerProfile(
  _prev: TravelerProfileState,
  formData: FormData,
): Promise<TravelerProfileState> {
  const agentId = String(formData.get('agent_id') ?? '').trim()
  const agent = agentId ? await getAgentProfile(agentId) : null
  if (!agent || !isRelaxury(agent)) {
    return { success: false, error: 'This form is not available. Please email us directly.' }
  }

  const bot = await checkForBot(formData, 'traveler-profile')
  if (bot === 'drop') return { success: true }
  if (bot === 'challenge_failed') {
    return { success: false, error: 'We could not verify this submission. Please refresh the page and try again.' }
  }

  // Read every answer by its field definition, so only known fields are kept.
  const answers: Record<string, string> = {}
  const fieldErrors: Partial<Record<string, string>> = {}
  for (const f of PROFILE_FIELDS) {
    let value: string
    if (f.kind === 'checkboxes') {
      value = formData.getAll(f.name).map(String).filter((v) => f.options.includes(v)).join(', ')
    } else if (f.kind === 'radio' || f.kind === 'select') {
      const raw = String(formData.get(f.name) ?? '')
      value = f.options.includes(raw) ? raw : ''
    } else if (f.kind === 'agree') {
      value = formData.get(f.name) === 'yes' ? 'Agreed' : ''
    } else {
      value = String(formData.get(f.name) ?? '').trim().slice(0, MAX_LEN)
    }
    answers[f.name] = value

    if (f.kind === 'agree') {
      if (!value) fieldErrors[f.name] = 'Please confirm to continue.'
    } else if (f.required && !value) {
      fieldErrors[f.name] = 'This field is required.'
    } else if (f.kind === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      fieldErrors[f.name] = 'Enter a valid email address.'
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, error: 'Please complete the highlighted fields.', fieldErrors }
  }

  const fullName = `${answers.first_name} ${answers.last_name}`
  const email = answers.email

  // Plain-text version of the whole profile, grouped by section.
  const textBody = PROFILE_SECTIONS.map((s) => {
    const rows = s.fields
      .filter((f) => answers[f.name])
      .map((f) => `${f.label}: ${answers[f.name]}`)
    return rows.length ? `${s.title.toUpperCase()}\n${rows.join('\n')}` : null
  })
    .filter(Boolean)
    .join('\n\n')

  const spamReason = spamContentReason(
    [fullName, answers.destination, answers.vision, answers.must_haves, answers.travelers].join('\n'),
  )
  if (spamReason) console.warn(`[traveler-profile] content flagged as spam (${spamReason}), skipping email`)

  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    try {
      const { createClient } = await import('@/lib/supabase/server')
      const supabase = await createClient()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error: dbError } = await (supabase.from('inquiries') as any).insert({
        agent_id: agentId,
        name: fullName,
        email,
        phone: answers.phone || null,
        destination: answers.destination || null,
        message: `Traveler profile\n\n${textBody}`,
        status: spamReason ? 'spam' : 'new',
      })
      if (dbError) console.error('[traveler-profile] inquiry DB error:', dbError)
    } catch (e) {
      console.error('[traveler-profile] supabase unavailable:', e)
    }
  }

  if (spamReason) return { success: true }

  if (process.env.RESEND_API_KEY) {
    try {
      let adminEmail = 'cabugosb3@gmail.com'
      try {
        adminEmail = await getAdminNotificationEmail()
      } catch (e) {
        console.error('[traveler-profile] admin email lookup failed, using fallback', e)
      }
      const recipient = agent.email || adminEmail

      const sectionsHtml = PROFILE_SECTIONS.map((s) => {
        const rows = s.fields
          .filter((f) => answers[f.name])
          .map(
            (f) =>
              `<tr><td style="padding: 7px 12px 7px 0; color: #6b7280; width: 42%; vertical-align: top;">${escape(f.label)}</td><td style="padding: 7px 0; white-space: pre-wrap; vertical-align: top;">${escape(answers[f.name])}</td></tr>`,
          )
          .join('')
        if (!rows) return ''
        return `<h3 style="margin: 24px 0 6px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #1f3f47;">${escape(s.title)}</h3><table style="width: 100%; border-collapse: collapse; font-size: 14px;">${rows}</table>`
      }).join('')

      const resend = new Resend(process.env.RESEND_API_KEY)
      const FROM = process.env.EMAIL_FROM ?? 'EliteAdvisorHub <onboarding@resend.dev>'
      const { data: sendData, error: sendError } = await resend.emails.send({
        from: FROM,
        to: recipient,
        ...(recipient !== adminEmail ? { bcc: adminEmail } : {}),
        replyTo: email,
        subject: `[Traveler profile] ${fullName}${answers.destination ? ', ' + answers.destination : ''}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px 0; color: #1f2937;">
            <h2 style="margin: 0 0 4px; font-size: 18px; color: #111;">New traveler profile for ${escape(agent.agency_name)}</h2>
            <p style="margin: 0; font-size: 13px; color: #6b7280;">Reply directly to this email to reach ${escape(fullName)}.</p>
            ${sectionsHtml}
          </div>
        `,
      })

      if (sendError) {
        console.error('[traveler-profile] resend rejected send', {
          statusCode: sendError.statusCode ?? null,
          name: sendError.name,
          message: sendError.message,
        })
        return {
          success: false,
          error: 'We received your profile but could not send the notification. Please email us directly if urgent.',
        }
      }
      console.info('[traveler-profile] resend accepted', { id: sendData?.id })
    } catch (e) {
      const err = e as { message?: string; name?: string }
      console.error('[traveler-profile] email send threw', { name: err.name ?? 'Error', message: err.message ?? String(e) })
      return {
        success: false,
        error: 'We received your profile but could not send the notification. Please email us directly if urgent.',
      }
    }
  } else {
    console.warn('[traveler-profile] RESEND_API_KEY not set, skipping email send')
  }

  return { success: true }
}
