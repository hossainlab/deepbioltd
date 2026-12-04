import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { TrustPage } from '@/components/legal/TrustPage'

export const metadata: Metadata = pageMetadata({
  title: 'Trust Center | DeepBio Limited',
  description:
    'How DeepBio Limited handles research data: company registration, infrastructure, access control, software practice and subprocessors.',
  path: '/trust/',
})

export default function Trust() {
  return <TrustPage />
}
