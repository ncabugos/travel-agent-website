import type { Metadata } from 'next'
import { buildMarketingMetadata } from '@/lib/seo'
import { LegalDocPage } from '@/components/legal/LegalDocPage'

export const metadata: Metadata = buildMarketingMetadata({
  title: 'Privacy Policy · Elite Advisor Hub',
  description:
    'How Elite Advisor Hub, LLC collects, uses, and protects information about visitors and customers of Elite Advisor Hub.',
  path: 'privacy',
})

export default function PrivacyPage() {
  return <LegalDocPage file="privacy-policy.md" pageTitle="Privacy Policy" />
}
