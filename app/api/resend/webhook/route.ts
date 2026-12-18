import { NextResponse } from 'next/server'
import { Resend, type WebhookEventPayload } from 'resend'
import { forwardedAlias, forwardReceivedEmail } from '@/lib/inbound-forward'

/**
 * Resend `email.received` webhook: copies mail for support@, billing@ and the
 * other site addresses into nick@. A 5xx makes Resend retry.
 */
export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY
  const webhookSecret = process.env.RESEND_WEBHOOK_SECRET
  if (!apiKey || !webhookSecret) {
    console.error('[resend-webhook] RESEND_API_KEY or RESEND_WEBHOOK_SECRET is not set')
    return NextResponse.json({ error: 'Not configured' }, { status: 503 })
  }

  const resend = new Resend(apiKey)
  const payload = await request.text()

  let event: WebhookEventPayload
  try {
    event = resend.webhooks.verify({
      payload,
      headers: {
        id: request.headers.get('svix-id') ?? '',
        timestamp: request.headers.get('svix-timestamp') ?? '',
        signature: request.headers.get('svix-signature') ?? '',
      },
      webhookSecret,
    })
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type !== 'email.received') return NextResponse.json({ ignored: true })

  const { email_id, to, cc, bcc } = event.data
  const alias = forwardedAlias([to, cc, bcc])
  if (!alias) return NextResponse.json({ ignored: true })

  try {
    await forwardReceivedEmail(resend, email_id, alias)
  } catch (error) {
    console.error(`[resend-webhook] ${email_id}:`, error)
    return NextResponse.json({ error: 'Forward failed' }, { status: 500 })
  }

  return NextResponse.json({ forwarded: true })
}
