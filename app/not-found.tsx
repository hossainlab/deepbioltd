import type { Metadata } from 'next'
import Link from 'next/link'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'

/**
 * The root layout sets `robots: 'index, follow'`, which a 404 page inherits,
 * so without this it emitted both `noindex` (from Next) and `index, follow`
 * (inherited) and left crawlers to pick. The title is its own too: inheriting
 * the homepage title made every 404 look like the homepage in a crawl.
 */
export const metadata: Metadata = {
  title: 'Page not found | DeepBio',
  description: 'This page does not exist or has moved.',
  robots: 'noindex, follow',
}

export default function NotFound() {
  return (
    <Shell>
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <main className="mx-auto w-full max-w-[36rem] px-4 py-16 text-center sm:px-0">
          <p className="font-mono text-[13px] uppercase tracking-wider text-[color:var(--home-muted)]">404</p>
          <h1 className="mt-2 text-[1.5rem] font-bold tracking-[-0.02em]">Page not found</h1>
          <p className="mt-3 text-[14px] leading-[1.6] text-[color:var(--home-muted)]">
            The page you&apos;re looking for does not exist or has moved.
          </p>
          <p className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[14px]">
            <Link href="/" className="text-[color:var(--home-accent)] underline underline-offset-4 hover:opacity-70">
              Home
            </Link>
            <Link href="/training/" className="text-[color:var(--home-accent)] underline underline-offset-4 hover:opacity-70">
              Training
            </Link>
            <Link href="/services/" className="text-[color:var(--home-accent)] underline underline-offset-4 hover:opacity-70">
              Services
            </Link>
            <Link href="/research/" className="text-[color:var(--home-accent)] underline underline-offset-4 hover:opacity-70">
              Research
            </Link>
          </p>
        </main>

        <Colophon />
      </div>
    </Shell>
  )
}
