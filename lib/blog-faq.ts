import sanitizeHtml from 'sanitize-html'

const FAQ_HEADING = /^(frequently asked questions|faqs?)$/i

/**
 * Tag-free text. `&lt;` and `&gt;` stay encoded on purpose: this text goes into a
 * JSON-LD <script>, so it must never contain a literal `</script>`.
 */
function toText(html: string): string {
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Question/answer pairs from an article body, for `faqSchema`.
 *
 * Expects an <h2> reading "Frequently asked questions" (or "FAQ"), then each
 * question as an <h3> followed by its answer in <p>, <ul> or <ol>. The section
 * ends at the next <h1>, <h2> or <blockquote>. Pass the rendered, sanitized body so the
 * schema matches what readers see.
 */
export function extractFaqs(html: string): { q: string; a: string }[] {
  const heading = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].find(m =>
    FAQ_HEADING.test(toText(m[1])),
  )
  if (!heading) return []

  const section = html
    .slice(heading.index + heading[0].length)
    .split(/<(?:h1|h2|blockquote)\b/i)[0]

  return section
    .split(/<h3\b[^>]*>/i)
    .slice(1)
    .map(part => {
      const [question, rest = ''] = part.split(/<\/h3>/i)
      const blocks = rest.match(/<(p|ul|ol)\b[^>]*>[\s\S]*?<\/\1>/gi) ?? []
      return {
        q: toText(question),
        a: blocks.map(b => toText(b.replace(/<\/li>/gi, ' '))).filter(Boolean).join(' '),
      }
    })
    .filter(f => f.q && f.a)
}
