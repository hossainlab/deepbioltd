import React from 'react'
import { AlertTriangle } from 'lucide-react'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'

interface LegalLayoutProps {
  title: string
  updated: string
  children: React.ReactNode
  /** The draft banner. Omit only once the text has been reviewed. */
  draft?: boolean
}

/**
 * Shared shell for /privacy, /terms and /trust.
 *
 * Same chrome, column and type scale as the rest of the site: the minimal
 * Shell, the Masthead and the Colophon, in the 36rem measure the index pages
 * use. These pages used to carry the older site's layout, which is why they
 * looked like a different website.
 *
 * Prose styling is written out manually — @tailwindcss/typography is not a
 * dependency and should not become one for three pages. Colours are the theme
 * variables, so the pages follow the light/dark switch like everything else.
 *
 * The draft banner is deliberate and must stay until a lawyer has reviewed the
 * content. Publishing unreviewed legal text without marking it as such is worse
 * than publishing nothing.
 */
export const LegalLayout: React.FC<LegalLayoutProps> = ({ title, updated, children, draft = true }) => {
  return (
    <Shell>
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <main className="mx-auto w-full max-w-[36rem] px-4 pt-10 sm:px-0">
          <h1 className="font-serif text-[1.9rem] leading-[1.15] tracking-[-0.01em] sm:text-[2.2rem]">{title}</h1>
          <p className="mt-3 text-[12px] text-[color:var(--home-muted)]">Last updated: {updated}</p>

          {draft && (
            <div
              role="note"
              className="mt-7 flex gap-3 border-l-2 border-[color:var(--home-accent)] bg-[color:var(--home-highlight)] p-4"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" strokeWidth={1.8} />
              <p className="text-[13px] leading-[1.6]">
                <strong className="font-medium">Draft &mdash; pending legal review.</strong> This document was prepared
                as a starting point and has not been reviewed by a qualified legal adviser. It is not yet a binding
                statement of DeepBio Limited&rsquo;s obligations. Sections marked <em>[TO CONFIRM]</em> require
                company-specific facts before this page should be treated as final.
              </p>
            </div>
          )}

          <div
            className="
              mt-10 text-[14.5px] leading-[1.7]
              [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-[1.3rem]
              [&_h2]:leading-[1.25] [&_h2]:tracking-[-0.01em]
              [&_p]:mt-4
              [&_ul]:mt-4 [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:list-disc
              [&_li]:leading-[1.65]
              [&_a]:text-[color:var(--home-accent)] [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:opacity-70
              [&_strong]:font-medium
              [&_em]:not-italic [&_em]:font-medium [&_em]:text-[color:var(--home-accent)]
            "
          >
            {children}
          </div>
        </main>

        <Colophon />
      </div>
    </Shell>
  )
}
