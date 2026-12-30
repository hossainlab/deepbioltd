import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import { PubEntry, Thumb, pubLink } from '@/components/minimal/PubEntry'
import { servicePillars, type ServicePillar } from '@/lib/services/pillars'
import { ProjectGlyph } from '@/components/research/ProjectGlyph'

export const metadata: Metadata = pageMetadata({
  title: 'Services | DeepBio',
  description:
    'Bioinformatics Analysis Services, Molecular Dynamics Simulation Services, AI Workflow for Your Next Experimental Decision, and BioFM biological foundation model adaptation.',
  path: '/services/',
})

/**
 * Matches the publication-list photocard rhythm used by /research/ and /training/:
 * 4:3 photocard on the left, title + concise scope + action links on the right,
 * with no prose description block.
 */
function ServiceEntry({ p, priority }: { p: ServicePillar; priority?: boolean }) {
  const href = `/services/${p.slug}/`
  const mailto = `mailto:info@deepbioltd.com?subject=${encodeURIComponent(p.ctaSubject)}`
  return (
    <PubEntry
      thumb={
        <Thumb
          href={href}
          src={p.thumb}
          alt={p.thumbAlt}
          fit={p.thumbFit}
          glyph={p.glyphSlug ? <ProjectGlyph slug={p.glyphSlug} /> : undefined}
          unoptimized
          priority={priority}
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
        <strong>{p.kicker}</strong>
      </p>
      <p className="text-[color:var(--home-muted)]">{p.highlights.join(' · ')}</p>
      <p className="mt-1.5">
        <Link href={href} className={pubLink} prefetch={false}>
          explore service
        </Link>
        {' / '}
        <a href={mailto} className={pubLink}>
          request quote
        </a>
      </p>
    </PubEntry>
  )
}

export default function ServicesIndex() {
  return (
    <Shell>
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <main className="mx-auto w-full max-w-[36rem] px-4 pt-8 sm:px-0">
          <ul>
            {servicePillars.map((p, i) => (
              <ServiceEntry key={p.slug} p={p} priority={i === 0} />
            ))}
          </ul>
        </main>

        <Colophon />
      </div>
    </Shell>
  )
}
