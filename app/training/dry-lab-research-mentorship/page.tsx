/**
 * The Dry-Lab Research Mentorship Program (DLRMP) umbrella page.
 *
 * A static route under /training/, so it takes precedence over the
 * /training/[slug]/ course route; no course uses this slug. Everything on the
 * page is read from lib/training/dlrmp.ts and from the courses that set
 * `program: 'dlrmp'`, so adding a track needs no edit here.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import { BreadcrumbLd } from '@/components/seo/JsonLd'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import { liveCourses, applyHref, isExternalHref, duration } from '@/lib/training/courses'
import { DLRMP, dlrmpInvariants, dlrmpSpine, dlrmpTracks, trackGate } from '@/lib/training/dlrmp'

export const metadata: Metadata = pageMetadata({
  title: 'Dry-Lab Research Mentorship Program | Training | DeepBio',
  description:
    'DeepBio’s twelve-week dry-lab research mentorships: a team of five with a dedicated mentor, one prior-art-cleared question, and a preprint and journal submission with authorship earned against a published scorecard. Tracks in antimicrobial peptide design and small-molecule drug discovery.',
  path: DLRMP.path,
})

const link = 'text-[color:var(--home-accent)] hover:opacity-70'
const h2 = 'mb-3 text-[1.4rem] font-semibold tracking-[-0.015em]'
const rule = 'border-[color:var(--home-rule-soft)]'

const sections = [
  { id: 'what', label: 'What the programme is' },
  { id: 'invariants', label: 'What every track holds constant' },
  { id: 'spine', label: 'The dry-lab spine' },
  { id: 'tracks', label: 'Tracks' },
  { id: 'gate', label: 'How a track opens' },
  { id: 'apply', label: 'Apply' },
]

export default function DlrmpPage() {
  const tracks = dlrmpTracks
    .map((t) => ({ t, course: liveCourses.find((c) => c.slug === t.slug) }))
    .filter((x): x is { t: (typeof dlrmpTracks)[number]; course: NonNullable<typeof x.course> } => Boolean(x.course))

  return (
    <Shell>
      <BreadcrumbLd
        trail={[
          { name: 'DeepBio', path: '/' },
          { name: 'Training', path: '/training/' },
          { name: DLRMP.name, path: DLRMP.path },
        ]}
      />
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <main className="relative mx-auto w-full max-w-[76rem] px-4 sm:px-6">
          {/* Contents rail, desktop only, mirroring the course syllabus pages. */}
          <aside className="absolute bottom-0 left-6 top-0 hidden w-[10.5rem] xl:block">
            <nav aria-label="Contents" className="sticky top-40 border-r border-[color:var(--home-rule-soft)] pr-4 pt-2">
              <Link href="/training/" className="text-[13px] text-[color:var(--home-muted)] hover:text-[color:var(--home-accent)]">
                ← Back to Training
              </Link>
              <p className="mt-6 text-[13px] font-semibold">Contents</p>
              <ul className="mt-3 space-y-2.5 text-[13px] leading-snug">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block border-l-2 border-transparent pl-3 hover:border-[color:var(--home-accent)] hover:text-[color:var(--home-accent)]"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="mx-auto max-w-[48rem] pt-12">
            <Link href="/training/" className="text-[13px] text-[color:var(--home-muted)] hover:text-[color:var(--home-accent)] xl:hidden">
              ← Back to Training
            </Link>

            <p className="mt-6 text-[13px] uppercase tracking-wide text-[color:var(--home-accent)] xl:mt-0">
              Programme · {tracks.length} {tracks.length === 1 ? 'track' : 'tracks'}
            </p>
            <h1 className="mt-3 text-[2rem] font-bold leading-[1.12] tracking-[-0.025em] sm:text-[2.625rem]">{DLRMP.name}</h1>
            <p className="mt-5 text-[1.15rem] italic leading-[1.5] opacity-90 sm:text-[1.3rem]">{DLRMP.tagline}</p>
            <p className="mt-6 text-[15px] font-semibold">DeepBio Academy</p>
            <p className="mt-1 text-[13px] text-[color:var(--home-muted)]">Twelve weeks · Online and Dhaka, Bangladesh</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href="#tracks"
                className="inline-flex items-center gap-2 rounded-[3px] bg-[color:var(--home-accent)] px-5 py-2.5 text-[14px] font-medium text-[color:var(--home-bg)] transition-opacity hover:opacity-85"
              >
                Choose a track
                <span aria-hidden="true">→</span>
              </a>
              <span className="text-[13px] text-[color:var(--home-muted)]">
                Rolling cohort intake · One application, one track preference
              </span>
            </div>

            <div className="mt-10 space-y-12 text-[1.05rem] leading-[1.7] sm:text-[1.15rem]">
              <section id="what" className="scroll-mt-8">
                <h2 className={h2}>What the programme is</h2>
                <div className="space-y-4">
                  <p>
                    DLRMP is not a course catalogue. It is one way of working, run in several subject areas at once.
                    A track admits three research teams of five. Each team takes a single question that has been
                    checked against the published literature and found open, works it for twelve weeks with a
                    dedicated mentor, and ends with a preprint, an archived repository and a journal submission.
                  </p>
                  <p>
                    The first half is deliberately uncomfortable: every learner runs every step themselves and fixes
                    real failures rather than watching a demonstration. The second half is production: each learner
                    owns one contribution area, audits a teammate’s, and defends their own part of the work in
                    public at demo day. Authorship follows the ICMJE criteria and a scorecard that is shown to the
                    whole team before it is fixed.
                  </p>
                  <p>
                    What changes between tracks is the science: the data, the methods, the physics and the safety
                    gate. What does not change is everything below.
                  </p>
                </div>
              </section>

              <section id="invariants" className="scroll-mt-8">
                <h2 className={h2}>What every track holds constant</h2>
                <dl className={`mt-4 divide-y ${rule} border-y ${rule} text-[0.95rem]`}>
                  {dlrmpInvariants.map((x) => (
                    <div key={x.label} className="grid gap-1 py-2.5 sm:grid-cols-[11rem_1fr]">
                      <dt className="font-semibold">{x.label}</dt>
                      <dd>{x.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section id="spine" className="scroll-mt-8">
                <h2 className={h2}>The dry-lab spine</h2>
                <p className="text-[0.98rem] text-[color:var(--home-muted)]">
                  Seven phases, the same in every track. The phases are fixed; what fills them is the track’s science.
                </p>
                <ol className="mt-6 space-y-6">
                  {dlrmpSpine.map((p, i) => (
                    <li key={p.title} className={`border-t ${rule} pt-5`}>
                      <p className="text-[13px] uppercase tracking-wide text-[color:var(--home-accent)]">
                        {String(i + 1).padStart(2, '0')} · {p.when}
                      </p>
                      <h3 className="mt-1.5 text-[1.1rem] font-semibold">{p.title}</h3>
                      <p className="mt-2 text-[1rem] leading-[1.65]">{p.detail}</p>
                      <p className="mt-2 text-[0.92rem] leading-[1.6] text-[color:var(--home-muted)]">{p.examples}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="tracks" className="scroll-mt-8">
                <h2 className={h2}>Tracks</h2>
                <p className="text-[0.98rem] text-[color:var(--home-muted)]">
                  Each track runs the spine above on its own science, with its own three team questions and its own
                  safety gate. The full syllabus, team, assessment and authorship terms live on the track page.
                </p>
                <div className="mt-6 space-y-8">
                  {tracks.map(({ t, course }) => {
                    const href = `/training/${course.slug}/`
                    const regHref = applyHref(course)
                    const regExternal = isExternalHref(regHref)
                    return (
                      <div key={t.slug} className={`border-t ${rule} pt-5`}>
                        <h3 className="text-[1.15rem] font-semibold">
                          <Link href={href} className={link} prefetch={false}>
                            {t.title}
                          </Link>
                        </h3>
                        <p className="mt-1 text-[13px] text-[color:var(--home-muted)]">
                          {course.level} · {duration(course)} · 3 teams × 5 learners
                        </p>
                        <p className="mt-3 text-[1rem] leading-[1.65]">{t.focus}</p>
                        <p className="mt-4 text-[0.92rem] font-semibold">Team questions this cohort</p>
                        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[0.95rem] leading-[1.6]">
                          {t.teams.map((q) => (
                            <li key={q}>{q}</li>
                          ))}
                        </ul>
                        <p className="mt-3 text-[0.92rem] leading-[1.6] text-[color:var(--home-muted)]">
                          <span className="font-semibold">Safety gate:</span> {t.gate}
                        </p>
                        <p className="mt-3 text-[0.95rem]">
                          <Link href={href} className={link} prefetch={false}>
                            view syllabus
                          </Link>
                          {' / '}
                          <a
                            href={regHref}
                            target={regExternal ? '_blank' : undefined}
                            rel={regExternal ? 'noopener noreferrer' : undefined}
                            className={link}
                          >
                            apply to this track
                          </a>
                        </p>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section id="gate" className="scroll-mt-8">
                <h2 className={h2}>How a track opens</h2>
                <p>
                  New tracks are added when they can meet the programme’s bar, not when the subject sounds
                  attractive. A proposed track opens only with all of the following in place:
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[1rem] leading-[1.65]">
                  {trackGate.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.95rem] leading-[1.6] text-[color:var(--home-muted)]">
                  Until a track meets that bar it is not listed here, because a mentorship without a cleared
                  question and a named mentor is a workshop with a longer timetable.
                </p>
              </section>

              <section id="apply" className="scroll-mt-8">
                <h2 className={h2}>Apply</h2>
                <p>
                  One application covers the programme: state your track preference and the application routes to
                  that track’s mentors. A short diagnostic before Week 1 is used to balance each team between
                  stronger coders and stronger experimentalists, and a self-paced bootpack on Python, Colab, Git and
                  the agent workspace is sent ten days ahead.
                </p>
                <ul className="mt-4 space-y-2 text-[1rem]">
                  {tracks.map(({ t, course }) => {
                    const regHref = applyHref(course)
                    const regExternal = isExternalHref(regHref)
                    return (
                      <li key={t.slug}>
                        <a
                          href={regHref}
                          target={regExternal ? '_blank' : undefined}
                          rel={regExternal ? 'noopener noreferrer' : undefined}
                          className={link}
                        >
                          Apply: {t.title}
                        </a>
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-4 text-[0.95rem] text-[color:var(--home-muted)]">
                  Questions about teams, compute or authorship:{' '}
                  <a href="mailto:info@deepbioltd.com" className={link}>
                    info@deepbioltd.com
                  </a>
                  .
                </p>
              </section>
            </div>
          </article>
        </main>

        <Colophon />
      </div>
    </Shell>
  )
}
