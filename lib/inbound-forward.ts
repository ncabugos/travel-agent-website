import type { Resend } from 'resend'

/**
 * Mail to these addresses is copied into the founder inbox. Anything else that
 * reaches the Resend account (other domains, nick@ itself) is left alone.
 */
const FORWARDED_ADDRESSES = [
  'support@eliteadvisorhub.com',
  'billing@eliteadvisorhub.com',
  'legal@eliteadvisorhub.com',
  'privacy@eliteadvisorhub.com',
  'hello@eliteadvisorhub.com',
]
const DESTINATION = 'nick@eliteadvisorhub.com'

/** "Jane Doe <Jane@x.com>" -> "jane@x.com" */
function bareAddress(value: string): string {
  return (/<([^<>]+)>\s*$/.exec(value)?.[1] ?? value).trim().toLowerCase()
}

/**
 * The alias this message should be forwarded for, or null to ignore it. Mail
 * that already reaches nick@ directly is skipped so it doesn't arrive twice,
 * which also stops a forwarded copy from being forwarded again.
 */
export function forwardedAlias(recipients: (string[] | null | undefined)[]): string | null {
  const addresses = recipients.flatMap((list) => list ?? []).map(bareAddress)
  if (addresses.includes(DESTINATION)) return null
  return addresses.find((address) => FORWARDED_ADDRESSES.includes(address)) ?? null
}

/** Fetch a received email and re-send it to the founder inbox. Throws on failure. */
export async function forwardReceivedEmail(resend: Resend, emailId: string, alias: string) {
  const { data: email, error } = await resend.emails.receiving.get(emailId)
  if (error) throw new Error(`Could not read received email: ${error.message}`)

  let attachments
  if (email.attachments.length > 0) {
    const listed = await resend.emails.receiving.attachments.list({ emailId })
    if (listed.error) throw new Error(`Could not read attachments: ${listed.error.message}`)
    attachments = listed.data.data.map((file) => ({
      filename: file.filename ?? 'attachment',
      path: file.download_url,
      contentType: file.content_type,
      contentId: file.content_id?.replace(/^<|>$/g, '') || undefined,
    }))
  }

  const sender = bareAddress(email.from)
  const senderLabel = sender.replace(/["<>\\]/g, '')
  const aliasName = alias.split('@')[0]
  const content = email.html
    ? { html: email.html, text: email.text ?? undefined }
    : { text: email.text || '(no message body)' }

  const sent = await resend.emails.send(
    {
      // Sent from the alias itself (our verified domain); replying goes to the
      // original sender.
      from: `"${senderLabel} via ${aliasName}@" <${alias}>`,
      to: DESTINATION,
      replyTo: email.reply_to?.length ? email.reply_to : sender,
      subject: email.subject || '(no subject)',
      attachments,
      ...content,
    },
    { idempotencyKey: `inbound-forward/${emailId}` },
  )
  // Attachment URLs are re-signed on each delivery, so a retry of an already
  // accepted send reports a payload mismatch. That message is already on its way.
  if (sent.error && sent.error.name !== 'invalid_idempotent_request') {
    throw new Error(`Could not forward email: ${sent.error.message}`)
  }
}
