import type { Metadata } from 'next'
import { buildMarketingMetadata } from '@/lib/seo'
import { LegalDocPage } from '@/components/legal/LegalDocPage'

export const metadata: Metadata = buildMarketingMetadata({
  title: 'Terms of Service · Elite Advisor Hub',
  description:
    'Terms of Service for the Elite Advisor Hub platform, operated by Elite Advisor Hub, LLC.',
  path: 'terms',
})

export default function TermsPage() {
  return <LegalDocPage file="terms-and-conditions.md" pageTitle="Terms of Service" />
}
