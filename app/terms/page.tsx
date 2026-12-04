import { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { TermsPage } from '@/components/legal/TermsPage'

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Terms of Use | DeepBio Limited',
    description:
      'Terms governing use of the DeepBio Limited website, including deliverable ownership and the absence of medical advice.',
    path: '/terms/',
  }),
  robots: 'noindex, follow',
}

export default function Terms() {
  return <TermsPage />
}
