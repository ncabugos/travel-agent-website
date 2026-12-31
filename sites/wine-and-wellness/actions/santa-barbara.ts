'use server'

import { submitContactForm, type ContactFormState } from '@/lib/actions/contact'
import { SB_ACTIVITIES } from '@/sites/wine-and-wellness/santa-barbara-content'

/**
 * /santa-barbara enquiries. Builds one readable message, then hands off to the
 * shared contact action, which runs the spam checks, saves the lead, and emails
 * the advisor. The activity block is self-contained so it can be forwarded to
 * the activity partner. Nothing is sent to the partner from here.
 */
export async function submitSantaBarbaraForm(
  prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const get = (key: string) => String(formData.get(key) ?? '').trim()
  const line = (label: string, value: string) => (value ? `${label}: ${value}` : null)

  const known: string[] = SB_ACTIVITIES.map(a => a.name)
  const activities = formData.getAll('activities').map(String).filter(a => known.includes(a))
  const hotel = get('hotel')
  const notes = get('notes')

  const trip = [
    line('Dates', get('dates')),
    line('Group size', get('group_size')),
    line('Children in group', get('children')),
  ]

  const blocks = [
    activities.length > 0 && [
      'ACTIVITY REQUEST',
      line('Activities', activities.join(', ')),
      ...trip,
      line('Guest', `${get('first_name')} ${get('last_name')}`),
      line('Email', get('email')),
      line('Phone', get('phone')),
    ],
    ['HOTEL', line('Hotel', hotel || 'No choice made'), ...(activities.length > 0 ? [] : trip)],
    notes && ['NOTES', notes],
  ]
    .filter((b): b is (string | null)[] => Boolean(b))
    .map(b => b.filter(Boolean).join('\n'))

  const lead = new FormData()
  for (const key of ['agent_id', 'first_name', 'last_name', 'email', 'phone', 'website_url', '_fill_ms', 'cf-turnstile-response', 'source_path', 'source_title']) {
    lead.set(key, get(key))
  }
  lead.set('inquiry_type', 'santa-barbara')
  // Shown in the email subject after the guest's name.
  lead.set('destination', [...activities, hotel].filter(Boolean).join(', ') || 'Santa Barbara')
  lead.set('message', blocks.join('\n\n'))

  return submitContactForm(prev, lead)
}
