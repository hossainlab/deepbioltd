import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import { PubEntry, Thumb, pubLink } from '@/components/minimal/PubEntry'
import { projects } from '@/lib/research/projects'
import { ProjectGlyph } from '@/components/research/ProjectGlyph'

export const metadata: Metadata = pageMetadata({
  title: 'Research Programs | DeepBio',
  description:
    'Active DeepBio research programs on antimicrobial resistance, drug repurposing, rare disease and biological foundation models, each with its problem, approach and current focus.',
  path: '/research/',
})

/** Previous version: backups/homepage-2026-11-15/research/page.tsx */

const link = pubLink

/**
 * One program, laid out like the Resources publication list: a thumbnail on
 * the left, then title, area, models used, a read-more link and the lede.
 */
function Entry({ p, priority }: { p: (typeof projects)[number]; priority?: boolean }) {
  const href = `/research/${p.slug}/`
  return (
    <PubEntry
      thumb={
        <Thumb
          href={href}
          src={p.thumb}
          alt={`Figure from the ${p.title} program`}
          fit={p.thumbFit}
          priority={priority}
          glyph={<ProjectGlyph slug={p.slug} />}
        />
      }
    >
        <Link
          href={href}
          className="font-bold text-[color:var(--home-ink)] transition-colors group-hover:text-[color:var(--home-accent)]"
          prefetch={false}
        >
          {p.title}
        </Link>
        <p>
          <strong>{p.area}</strong>
          <span className="text-[color:var(--home-muted)]"> · {p.stage ?? 'Active program'}</span>
        </p>
        <p>{p.models.join(' · ')}</p>
        <p>
          <Link href={href} className={link} prefetch={false}>
            read more
          </Link>
        </p>
        <p className="mt-2.5">{p.subtitle}</p>
    </PubEntry>
  )
}

export default function ResearchIndex() {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => p.slug !== featured?.slug)

  return (
    <Shell>
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <main className="mx-auto w-full max-w-[36rem] px-4 pt-10 sm:px-0">
          {featured && (
            <article className="group">
              <p className="inline-flex items-center gap-2 rounded-[3px] bg-[color:var(--home-highlight)] px-3 py-1.5 text-[12px] font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--home-ink)]" aria-hidden="true" />
                Featured
              </p>

              <div className="mt-6 grid gap-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <div className="max-w-[13rem]">
                  <Thumb
                    href={`/research/${featured.slug}/`}
                    src={featured.thumb}
                    alt={`Figure from the ${featured.title} program`}
                    fit={featured.thumbFit}
                    priority
                    glyph={<ProjectGlyph slug={featured.slug} />}
                  />
                </div>

                <div className="self-start">
                  <p className="text-[12px] font-medium text-[color:var(--home-muted)]">
                    <strong className="text-[color:var(--home-ink)]">{featured.area}</strong>
                    {' · '}
                    {featured.stage ?? 'Active program'}
                  </p>
                  <h1 className="mt-1.5 text-[1.25rem] font-bold leading-[1.25] tracking-[-0.015em] sm:text-[1.4rem]">
                    <Link
                      href={`/research/${featured.slug}/`}
                      className="text-[color:var(--home-ink)] transition-colors group-hover:text-[color:var(--home-accent)]"
                      prefetch={false}
                    >
                      {featured.title}
                    </Link>
                  </h1>
                  <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[color:var(--home-muted)]">
                    {featured.subtitle}
                  </p>
                  <p className="mt-2 text-[12.5px] text-[color:var(--home-muted)]">
                    {featured.models.join(' · ')}
                  </p>
                  <p className="mt-3 text-[13.5px]">
                    <Link href={`/research/${featured.slug}/`} className={link} prefetch={false}>
                      read more →
                    </Link>
                  </p>
                </div>
              </div>
            </article>
          )}

          <div className={featured ? 'mt-10 border-t border-[color:var(--home-rule-soft)] pt-4' : ''}>
            <ul>
              {rest.map((p, i) => (
                <Entry key={p.slug} p={p} priority={!featured && i === 0} />
              ))}
            </ul>
          </div>
        </main>

        <Colophon />
      </div>
    </Shell>
  )
}
