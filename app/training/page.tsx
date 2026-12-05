import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import { PubEntry, Thumb, pubLink, glyphStroke as stroke } from '@/components/minimal/PubEntry'
import { liveCourses, duration, applyHref, isExternalHref, type Course } from '@/lib/training/courses'
import { CourseListLd } from '@/components/seo/JsonLd'

export const metadata: Metadata = pageMetadata({
  title: 'Training Courses in Bioinformatics and AI | DeepBio',
  description:
    'DeepBio courses in bioinformatics, computational biology and AI, from a pre-university introduction to twelve-week dry-lab research mentorships, mapped to the ISCB Competency Framework 3.0.',
  path: '/training/',
})

/** Line drawings standing in for course thumbnails, keyed by course slug. */
function CourseGlyph({ slug }: { slug: string }) {
  switch (slug) {
    case 'drug-discovery-with-ai-agents':
      // Evidence layers funnelling to a single decision.
      return (
        <g {...stroke}>
          <path d="M8 10h64L46 34v16l-12 6V34z" />
          <path d="M20 22h40" opacity={0.45} />
          <circle cx="40" cy="46" r="2.5" fill="currentColor" stroke="none" />
        </g>
      )
    case 'antimicrobial-peptide-discovery-with-ai-agents':
      // A helical peptide meeting a bacterial membrane bilayer.
      return (
        <g {...stroke}>
          <path d="M14 16c8 0 8 7 0 7s-8 7 0 7 8 7 0 7 8 7 0 7" transform="translate(10 -4)" />
          <path d="M18 14c7 2 7 9 0 11s-7 9 0 11 7 9 0 11" opacity={0.75} />
          <path d="M8 46h64M8 54h64" opacity={0.55} />
          {[14, 26, 38, 50, 62].map((x) => (
            <circle key={x} cx={x} cy={50} r="2" opacity={0.5} />
          ))}
          <path d="M44 20l6 6-6 6" opacity={0.7} />
        </g>
      )
    case 'cheminformatics-with-ai-agents':
      // A molecule with an agent loop running under it.
      return (
        <g {...stroke}>
          <path d="M40 14l10 6v12l-10 6-10-6V20z" />
          <path d="M50 20l9-5M30 20l-9-5M40 38v7" opacity={0.7} />
          <circle cx="59" cy="15" r="2.5" />
          <circle cx="21" cy="15" r="2.5" />
          <path d="M16 40a26 20 0 0 0 48 0" strokeDasharray="3 4" opacity={0.55} />
          <path d="M64 40l-5-3M64 40l-5 3" opacity={0.55} />
        </g>
      )
    case 'computational-biology-with-ai-agents':
      // An agent loop: a central node cycling through three tools.
      return (
        <g {...stroke}>
          <circle cx="40" cy="30" r="7" />
          <circle cx="40" cy="30" r="2" fill="currentColor" stroke="none" />
          <circle cx="40" cy="8" r="4" />
          <circle cx="60" cy="42" r="4" />
          <circle cx="20" cy="42" r="4" />
          <path d="M44 10c10 3 16 14 16 27M57 46c-10 7-24 7-34 0M20 37c0-13 6-24 16-27" opacity={0.6} />
          <path d="M60 37l-2-4M23 46l3 3M36 10l3-3" />
        </g>
      )
    case 'agentic-ai-for-life-sciences':
      // A terminal prompt beside a branching workflow of steps.
      return (
        <g {...stroke}>
          <rect x="8" y="12" width="30" height="34" rx="3" />
          <path d="M14 22l5 4-5 4M22 32h9" />
          <circle cx="56" cy="14" r="4" />
          <circle cx="66" cy="44" r="4" />
          <circle cx="48" cy="44" r="4" />
          <path d="M38 29h8M56 18v8l10 14M56 26l-8 14" opacity={0.6} />
        </g>
      )
    case 'mathematical-foundations-for-biologists':
      // A bell curve beside a matrix and a vector: probability, statistics, linear algebra.
      return (
        <g {...stroke}>
          <path d="M6 46h30" />
          <path d="M6 45c6 0 8-26 15-26s9 26 15 26" />
          <path d="M46 14h-3v32h3M70 14h3v32h-3" />
          <path d="M50 22h4M60 22h4M50 30h4M60 30h4M50 38h4M60 38h4" opacity={0.6} />
        </g>
      )
    case 'pre-university-computational-biology':
      // A DNA double helix beside a code prompt: biology read by a computer.
      return (
        <g {...stroke}>
          <path d="M10 8c0 10 18 14 18 22s-18 12-18 22M28 8c0 10-18 14-18 22s18 12 18 22" />
          <path d="M13 14h12M13 46h12M16 22h6M16 38h6" opacity={0.6} />
          <rect x="40" y="16" width="32" height="28" rx="3" />
          <path d="M46 25l5 5-5 5M55 36h10" />
        </g>
      )
    case 'antimicrobial-peptide-design-with-ai':
      // A helical wheel designed, then inserted into a bilayer.
      return (
        <g {...stroke}>
          <circle cx="22" cy="30" r="13" />
          <circle cx="22" cy="30" r="2" fill="currentColor" stroke="none" />
          {[
            [35, 30],
            [28.5, 18.7],
            [15.5, 18.7],
            [9, 30],
            [15.5, 41.3],
            [28.5, 41.3],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" />
          ))}
          <path d="M22 30l13 0M22 30l-6.5-11.3M22 30l6.5 11.3" opacity={0.45} />
          <path d="M40 30h12M48 26l4 4-4 4" opacity={0.8} />
          <path d="M60 8v44M72 8v44" opacity={0.55} />
          {[14, 26, 38, 50].map((y) => (
            <g key={y}>
              <circle cx="60" cy={y} r="1.8" opacity={0.5} />
              <circle cx="72" cy={y} r="1.8" opacity={0.5} />
            </g>
          ))}
        </g>
      )
    case 'small-molecule-drug-discovery-with-ai':
      // A small molecule seated in a binding pocket, scored.
      return (
        <g {...stroke}>
          <path d="M22 8c-10 6-15 14-15 22s5 16 15 22" />
          <path d="M26 15c-6 4-9 9-9 15s3 11 9 15" opacity={0.5} />
          <path d="M40 19l9 5v11l-9 5-9-5V24z" />
          <path d="M49 24l7-4M40 40v6" opacity={0.7} />
          <circle cx="57" cy="19" r="2.5" />
          <path d="M20 23h9M20 38h9" strokeDasharray="2 3" opacity={0.6} />
          <path d="M62 50h14" opacity={0.5} />
          <path d="M64 50v-8M69 50v-14M74 50v-20" opacity={0.7} />
        </g>
      )
    case 'dlrmp':
      // Three research teams feeding one manuscript.
      return (
        <g {...stroke}>
          {[18, 40, 62].map((x) => (
            <g key={x}>
              <circle cx={x} cy="14" r="5" />
              <path d={`M${x} 19v8`} opacity={0.6} />
            </g>
          ))}
          <rect x="26" y="30" width="28" height="24" rx="2" />
          <path d="M32 38h16M32 44h16M32 50h10" opacity={0.6} />
          <path d="M18 27h44" opacity={0.45} />
        </g>
      )
    case 'foundation-models-for-biological-discovery':
      // Sequence in, stacked model layers, predicted structure out.
      return (
        <g {...stroke}>
          {[16, 24, 32, 40].map((y) => (
            <path key={y} d={`M4 ${y}h10`} opacity={0.7} />
          ))}
          <path d="M17 28h5" opacity={0.6} />
          <rect x="34" y="14" width="22" height="36" rx="3" opacity={0.3} />
          <rect x="32" y="12" width="22" height="36" rx="3" opacity={0.55} />
          <rect x="30" y="10" width="22" height="36" rx="3" />
          <path d="M35 20h12M35 28h12M35 36h12" opacity={0.5} />
          <path d="M58 28h5" opacity={0.6} />
          <path d="M66 12c7 3 7 8 0 11s-7 8 0 11 7 8 0 11" />
          <path d="M70 12c-7 3-7 8 0 11s7 8 0 11-7 8 0 11" opacity={0.6} />
        </g>
      )
    default:
      // Fallback: a sequence read into a result.
      return (
        <g {...stroke}>
          <path d="M8 34c5-12 11-12 16 0s11 12 16 0 11-12 16 0 11 12 16 0" />
          <path d="M8 46h64" opacity={0.4} />
        </g>
      )
  }
}

function Entry({ c, priority }: { c: Course; priority?: boolean }) {
  const href = `/training/${c.slug}/`
  const regHref = applyHref(c)
  const regExternal = isExternalHref(regHref)
  return (
    <PubEntry
      thumb={
        <Thumb
          href={href}
          src={c.thumb}
          alt={`Illustration for the ${c.title} course`}
          fit={c.thumbFit}
          unoptimized
          priority={priority}
          glyph={<CourseGlyph slug={c.slug} />}
        />
      }
    >
      <Link
        href={href}
        className="font-bold text-[color:var(--home-ink)] transition-colors group-hover:text-[color:var(--home-accent)]"
        prefetch={false}
      >
        {c.title}
      </Link>
      <p>
        <strong>{c.level}</strong>
        <span className="text-[color:var(--home-muted)]"> · {duration(c)}</span>
      </p>
      <p>{c.tools?.length ? c.tools.slice(0, 5).join(' · ') : c.primaryText ? 'Primary text: The Life Sciences AI Handbook' : null}</p>
      <p>
        <Link href={href} className={pubLink} prefetch={false}>
          view syllabus
        </Link>
        {' / '}
        <a
          href={regHref}
          target={regExternal ? '_blank' : undefined}
          rel={regExternal ? 'noopener noreferrer' : undefined}
          className={pubLink}
        >
          apply
        </a>
      </p>
      <p className="mt-2.5">{c.summary}</p>
    </PubEntry>
  )
}

export default function TrainingIndex() {
  return (
    <Shell>
      <CourseListLd courses={liveCourses} />
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <main className="mx-auto w-full max-w-[36rem] px-4 pt-8 sm:px-0">
          <ul>
            {liveCourses.map((c, i) => (
              <Entry key={c.slug} c={c} priority={i === 0} />
            ))}
          </ul>
        </main>

        <Colophon />
      </div>
    </Shell>
  )
}
