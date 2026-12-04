import { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { PrivacyPage } from '@/components/legal/PrivacyPage'

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Privacy Policy | DeepBio Limited',
    description:
      'How DeepBio Limited handles personal data on this website and research data supplied under contract.',
    path: '/privacy/',
  }),
  robots: 'noindex, follow',
}

export default function Privacy() {
  return <PrivacyPage />
}
