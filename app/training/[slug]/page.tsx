import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { BreadcrumbLd, CourseLd } from '@/components/seo/JsonLd'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import {
  liveCourses,
  defaultRubric,
  gradeBands,
  aiPolicy,
  courseEvaluation,
  RUBRIC_LEVELS,
  placeholderTeam,
  duration,
  unitLabel,
  defaultAudience,
  applyHref,
  isExternalHref,
  type CourseTeamMember,
  type TeachingStepIcon,
  type Reading,
} from '@/lib/training/courses'
import { teamMembers } from '@/lib/team/data'
import { iscbCompetencies, ISCB_FRAMEWORK_URL } from '@/lib/training/iscb'
import { DLRMP } from '@/lib/training/dlrmp'

type Params = { slug: string }

// Only launched courses have a page; every other slug, unlaunched ones included, is a hard 404.
export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return liveCourses.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const c = liveCourses.find((x) => x.slug === slug)
  if (!c) return {}
  return pageMetadata({
    title: `${c.title} | Training | DeepBio`,
    description: c.summary,
    path: `/training/${c.slug}/`,
  })
}

/** The syllabus sections every course has, in order. */
const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'tracks', label: 'Tracks', optional: true },
  { id: 'method', label: 'Teaching Method', optional: true }, // label overridden by c.teachingMethod.heading
  { id: 'team', label: 'Course Team' },
  { id: 'objectives', label: 'Learning Objectives' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'iscb', label: 'ISCB Competency' },
  { id: 'assessment', label: 'Assessment' },
  { id: 'rubric', label: 'Grading Rubric' },
  { id: 'authorship', label: 'Authorship and Research Integrity', optional: true },
  { id: 'ai', label: 'Learner Use of Generative AI' },
  { id: 'evaluation', label: 'Evaluating the Course' },
  { id: 'resources', label: 'Supplementary Resources' },
  { id: 'apply', label: 'Apply' },
]

/** Line icons for teaching method steps, filled from the brand palette (tailwind.config.ts); soft fills stay legible in both themes. */
function StepIcon({ icon }: { icon: TeachingStepIcon }) {
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  switch (icon) {
    case 'concept':
      // A lit bulb.
      return (
        <g {...line}>
          <path d="M32 14a12 12 0 0 0-7 21.7c1.3 1 2 2.4 2 4V43h10v-3.3c0-1.6.7-3 2-4A12 12 0 0 0 32 14z" fill="#D97706" fillOpacity={0.35} />
          <path d="M27 47h10M28.5 51h7M32 4v4M16 12l3 3M48 12l-3 3M10 26h4M50 26h4" />
          <path d="M29 34l3-6 3 6" opacity={0.7} />
        </g>
      )
    case 'code':
      // A laptop showing a code tag.
      return (
        <g {...line}>
          <rect x="13" y="14" width="38" height="26" rx="2.5" fill="#0284C7" fillOpacity={0.15} />
          <path d="M8 46h48l-3 4H11z" />
          <path d="M26 23l-5 4 5 4M38 23l5 4-5 4M34 21l-4 12" />
        </g>
      )
    case 'interpret':
      // A bar chart with a reading lens over it.
      return (
        <g {...line}>
          <path d="M8 50h48" />
          <rect x="12" y="34" width="7" height="16" fill="#D97706" fillOpacity={0.35} />
          <rect x="22" y="24" width="7" height="26" fill="#059669" fillOpacity={0.35} />
          <rect x="32" y="14" width="7" height="36" fill="#0284C7" fillOpacity={0.35} />
          <rect x="42" y="38" width="7" height="12" fill="#1E4E79" fillOpacity={0.35} />
        </g>
      )
    case 'forward':
      // A rocket leaving a launch burst: using the method on your own.
      return (
        <g {...line}>
          <path d="M40 10c6 0 12 0 14 0 0 6 0 10-4 16L36 40l-12-12 14-14c1-1 1.5-4 2-4z" fill="#0284C7" fillOpacity={0.15} />
          <circle cx="44" cy="20" r="3.5" />
          <path d="M24 28l-8 1-5 6 9 1M36 40l-1 8-6 5-1-9" />
          <path d="M20 44c-4 1-8 5-9 9 4-1 8-5 9-9z" fill="#D97706" fillOpacity={0.45} />
        </g>
      )
  }
}

const link = 'text-[color:var(--home-accent)] hover:opacity-70'
const h2 = 'mb-3 text-[1.4rem] font-semibold tracking-[-0.015em]'
const rule = 'border-[color:var(--home-rule-soft)]'

/**
 * One portrait in the course team grid, styled like the homepage Team row.
 * DeepBio members are looked up by name; an unnamed slot renders as
 * "To be announced" with a silhouette.
 */
function TeamCard({ member }: { member: CourseTeamMember }) {
  const known = member.name ? teamMembers.find((m) => m.name === member.name) : undefined
  const image = member.image ?? known?.image
  const linkedin = member.linkedin ?? known?.linkedin
  const name = member.name ?? 'To be announced'

  const card = (
    <>
      <span className="relative mx-auto block h-[76px] w-[76px] overflow-hidden rounded-full bg-white ring-1 ring-[color:var(--home-rule-soft)] transition-transform duration-300 group-hover:-translate-y-0.5">
        {image ? (
          <Image src={image} alt="" fill sizes="152px" className="object-cover object-top" />
        ) : (
          <svg viewBox="0 0 76 76" aria-hidden="true" className="h-full w-full text-[color:var(--home-muted)] opacity-30">
            <circle cx="38" cy="30" r="13" fill="currentColor" />
            <path d="M12 72c2-16 13-24 26-24s24 8 26 24z" fill="currentColor" />
          </svg>
        )}
      </span>
      <span
        className={`mt-2 block text-[12px] font-medium leading-[1.25] [text-wrap:balance] ${
          member.name ? 'text-[color:var(--home-ink)] group-hover:text-[color:var(--home-accent)]' : 'italic text-[color:var(--home-muted)]'
        }`}
      >
        {name}
      </span>
      <span className="mt-0.5 block text-[10.5px] leading-[1.3] text-[color:var(--home-muted)] [text-wrap:balance]">
        {member.role}
      </span>
    </>
  )

  return (
    <li className="w-1/3 px-1 text-center sm:w-1/4 md:w-[calc(100%/6)]">
      {linkedin ? (
        <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name}, ${member.role} — LinkedIn`} className="group block">
          {card}
        </a>
      ) : (
        <div className="group block" aria-label={`${name}, ${member.role}`}>
          {card}
        </div>
      )}
    </li>
  )
}

/** A reading list; linked titles open the source in a new tab. */
function ReadingList({ items }: { items: Reading[] }) {
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-5">
      {items.map((r) => (
        <li key={r.title}>
          {r.href ? (
            <a href={r.href} target="_blank" rel="noopener noreferrer" className={link}>
              {r.title}
            </a>
          ) : (
            r.title
          )}
        </li>
      ))}
    </ul>
  )
}

/** Bold run-in label for the parts of a syllabus week. */
const weekLabel = 'mt-3 text-[0.8rem] font-semibold uppercase tracking-wide text-[color:var(--home-muted)]'

export default async function CourseSyllabus({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const c = liveCourses.find((x) => x.slug === slug)
  if (!c) notFound()

  const rubric = c.rubric ?? defaultRubric
  const audience = c.audience ?? defaultAudience
  const rubricLevels = c.rubricLevels ?? RUBRIC_LEVELS
  const policy = c.aiPolicy ?? aiPolicy
  const evaluation = c.evaluation ?? courseEvaluation
  const showDue = c.assessment.some((a) => a.due)
  const showDescription = c.assessment.some((a) => a.description)
  const team = c.team?.length ? c.team : placeholderTeam
  const others = liveCourses.filter((x) => x.slug !== c.slug)
  const regHref = applyHref(c)
  const regExternal = isExternalHref(regHref)

  return (
    <Shell>
      <CourseLd c={c} />
      <BreadcrumbLd
        trail={[
          { name: 'DeepBio', path: '/' },
          { name: 'Training', path: '/training/' },
          { name: c.title, path: `/training/${c.slug}/` },
        ]}
      />
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <main className="relative mx-auto w-full max-w-[76rem] px-4 sm:px-6">
          {/* Contents rail, desktop only. Spans the full article height so the sticky nav stays pinned. */}
          <aside className="absolute bottom-0 left-6 top-0 hidden w-[10.5rem] xl:block">
            <nav aria-label="Contents" className="sticky top-40 border-r border-[color:var(--home-rule-soft)] pr-4 pt-2">
              <Link href="/training/" className="text-[13px] text-[color:var(--home-muted)] hover:text-[color:var(--home-accent)]">
                ← Back to Training
              </Link>
              <p className="mt-6 text-[13px] font-semibold">Contents</p>
              <ul className="mt-3 space-y-2.5 text-[13px] leading-snug">
                {sections
                  .filter((s) =>
                    !s.optional ||
                    (s.id === 'tracks' && c.tracks?.length) ||
                    (s.id === 'method' && c.teachingMethod) ||
                    (s.id === 'authorship' && c.authorship),
                  )
                  .map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="block border-l-2 border-transparent pl-3 hover:border-[color:var(--home-accent)] hover:text-[color:var(--home-accent)]">
                        {s.id === 'method' ? c.teachingMethod?.heading ?? s.label : s.label}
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
              Syllabus · {c.level}
            </p>
            {c.program === 'dlrmp' && c.slug !== DLRMP.slug && (
              <p className="mt-2 text-[13px] text-[color:var(--home-muted)]">
                A track of the{' '}
                <Link href={DLRMP.path} className={link} prefetch={false}>
                  {DLRMP.name}
                </Link>
              </p>
            )}
            <h1 className="mt-3 text-[2rem] font-bold leading-[1.12] tracking-[-0.025em] sm:text-[2.625rem]">{c.title}</h1>
            <p className="mt-5 text-[1.15rem] italic leading-[1.5] opacity-90 sm:text-[1.3rem]">{c.summary}</p>
            <p className="mt-6 text-[15px] font-semibold">DeepBio Academy</p>
            <p className="mt-1 text-[13px] text-[color:var(--home-muted)]">{duration(c)} · Online and Dhaka, Bangladesh</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={regHref}
                target={regExternal ? '_blank' : undefined}
                rel={regExternal ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 rounded-[3px] bg-[color:var(--home-accent)] px-5 py-2.5 text-[14px] font-medium text-[color:var(--home-bg)] transition-opacity hover:opacity-85"
              >
                {c.applyUrl ? 'Apply for next cohort' : 'Register interest'}
                <span aria-hidden="true">→</span>
              </a>
              <span className="text-[13px] text-[color:var(--home-muted)]">
                {c.cohortNote ??
                  (c.applyUrl
                    ? 'Rolling cohort intake · Registration via Google Form'
                    : 'Rolling cohort intake · Next cohort dates sent on enquiry')}
              </span>
            </div>

            <div className="mt-10 space-y-12 text-[1.05rem] leading-[1.7] sm:text-[1.15rem]">
              <section id="overview" className="scroll-mt-8">
                <h2 className={h2}>Overview</h2>
                <div className="space-y-4">
                  {c.overview.map((para) =>
                    typeof para === 'string' ? (
                      <p key={para}>{para}</p>
                    ) : (
                      <p key={para.text}>
                        <strong className="font-semibold">{para.label}:</strong> {para.text}
                      </p>
                    ),
                  )}
                </div>
                <dl className={`mt-6 divide-y ${rule} border-y ${rule} text-[0.95rem]`}>
                  <div className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr]">
                    <dt className="font-semibold">Level</dt>
                    <dd>{c.level}</dd>
                  </div>
                  <div className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr]">
                    <dt className="font-semibold">For</dt>
                    <dd>{audience}</dd>
                  </div>
                  <div className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr]">
                    <dt className="font-semibold">Duration</dt>
                    <dd>{duration(c)}</dd>
                  </div>
                  {c.format && (
                    <div className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr]">
                      <dt className="font-semibold">Format</dt>
                      <dd>{c.format}</dd>
                    </div>
                  )}
                  <div className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr]">
                    <dt className="font-semibold">Prerequisites</dt>
                    <dd>{c.prerequisites}</dd>
                  </div>
                  {c.primaryText && (
                    <div className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr]">
                      <dt className="font-semibold">Primary text</dt>
                      <dd>
                        <a href={c.primaryText.href} target="_blank" rel="noopener noreferrer" className={link}>
                          {c.primaryText.citation}
                        </a>
                        {c.primaryText.doi && (
                          <>
                            {' '}
                            <a href={`https://doi.org/${c.primaryText.doi}`} target="_blank" rel="noopener noreferrer" className={`font-mono text-[0.85rem] ${link}`}>
                              doi:{c.primaryText.doi}
                            </a>
                          </>
                        )}
                      </dd>
                    </div>
                  )}
                  {c.tools?.length ? (
                    <div className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr]">
                      <dt className="font-semibold">Tools</dt>
                      <dd className="font-mono text-[0.85rem]">{c.tools.join(' · ')}</dd>
                    </div>
                  ) : null}
                </dl>
              </section>

              {c.tracks?.length ? (
                <section id="tracks" className="scroll-mt-8">
                  <h2 className={h2}>Tracks</h2>
                  <p>
                    Each track runs the same twelve-week arc on its own science, with its own research questions,
                    its own methods and its own safety gate.
                  </p>
                  {/* Native <details>, so the accordion needs no client JS and every track stays in the DOM. */}
                  <div className={`mt-5 divide-y ${rule} border-y ${rule}`}>
                    {c.tracks.map((t, ti) => (
                      <details key={t.title} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
                        <summary className="flex cursor-pointer list-none items-baseline gap-3 py-3.5 hover:text-[color:var(--home-accent)]">
                          <span aria-hidden="true" className="mt-0.5 text-[0.8rem] text-[color:var(--home-muted)] transition-transform duration-200 group-open:rotate-90">
                            ▶
                          </span>
                          <span className="font-mono text-[0.85rem] text-[color:var(--home-muted)]">{t.label}</span>
                          <span className="text-[1.05rem] font-semibold sm:text-[1.1rem]">{t.title}</span>
                        </summary>
                        <div className="pb-4 pl-7 text-[0.95rem] sm:pl-[2.1rem]">
                          <p>{t.focus}</p>
                          {t.projects?.length ? (
                            <ol className="mt-3 space-y-3">
                              {t.projects.map((pr, i) => (
                                <li key={pr.title}>
                                  <p className="font-semibold">
                                    <span className="font-mono text-[0.85rem] text-[color:var(--home-muted)]">
                                      Project {(c.tracks ?? []).slice(0, ti).reduce((n, x) => n + (x.projects?.length ?? 0), 0) + i + 1}.
                                    </span>{' '}
                                    {pr.title}
                                  </p>
                                  <p className="mt-1">{pr.objective}</p>
                                </li>
                              ))}
                            </ol>
                          ) : null}
                          {t.teams?.length ? (
                            <>
                              <p className="mt-2.5 font-semibold">Team questions</p>
                              <ul className="mt-1 list-disc space-y-1 pl-5">
                                {t.teams.map((q) => (
                                  <li key={q}>{q}</li>
                                ))}
                              </ul>
                            </>
                          ) : null}
                          {t.tools?.length ? (
                            <p className="mt-3 font-mono text-[0.82rem] text-[color:var(--home-muted)]">
                              <span className="font-sans font-semibold text-[color:var(--home-ink)]">Weeks 3–7 tools:</span>{' '}
                              {t.tools.join(' · ')}
                            </p>
                          ) : null}
                          {t.gate && (
                            <p className="mt-2.5 text-[color:var(--home-muted)]">
                              <span className="font-semibold text-[color:var(--home-ink)]">Safety gate:</span> {t.gate}
                            </p>
                          )}
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              ) : null}

              {c.teachingMethod && (
                <section id="method" className="scroll-mt-8">
                  <h2 className={h2}>{c.teachingMethod.heading ?? 'Teaching Method'}</h2>
                  {c.teachingMethod.lead && <p>{c.teachingMethod.lead}</p>}
                  <ol className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                    {c.teachingMethod.steps.map((step, i, all) => (
                      <li key={step.label} className="relative flex flex-col items-center text-center">
                        <div className="flex items-center gap-2 self-start">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[2.5px] border-[color:var(--home-accent)] font-mono text-[1rem] font-bold text-[color:var(--home-accent)]">
                            {i + 1}
                          </span>
                          <span className="rounded-sm bg-[color-mix(in_srgb,#0284C7_14%,transparent)] px-2 py-0.5 text-[0.75rem] font-semibold uppercase tracking-wide text-[color:var(--home-accent)]">
                            {step.label}
                          </span>
                        </div>
                        <svg viewBox="0 0 64 56" aria-hidden="true" className="mt-4 h-20 w-24 text-[color:var(--home-accent)]">
                          <StepIcon icon={step.icon} />
                        </svg>
                        <p className="mt-3 text-[0.9rem] leading-[1.5] text-[color:var(--home-muted)] [text-wrap:balance]">{step.text}</p>
                        {i < all.length - 1 && (
                          <svg viewBox="0 0 24 12" aria-hidden="true" className="absolute -right-5 top-[5.5rem] hidden h-3 w-6 text-[color:var(--home-accent)] lg:block">
                            <path d="M1 6h20M16 1.5L21 6l-5 4.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              <section id="team" className="scroll-mt-8">
                <h2 className={h2}>Course Team</h2>
                <ul className="flex flex-wrap gap-y-5">
                  {team.map((m, i) => (
                    <TeamCard key={`${m.name ?? 'tba'}-${i}`} member={m} />
                  ))}
                </ul>
              </section>

              <section id="objectives" className="scroll-mt-8">
                <h2 className={h2}>Learning Objectives</h2>
                <p>By the end of the course, learners will be able to:</p>
                <ol className="mt-3 list-decimal space-y-1.5 pl-6">
                  {c.objectives.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ol>
              </section>

              <section id="syllabus" className="scroll-mt-8">
                <h2 className={h2}>Syllabus</h2>
                <ol className={`divide-y ${rule} border-y ${rule}`}>
                  {c.syllabus.map((w, i) => (
                    <li key={w.title} className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr]">
                      <p className="font-mono text-[0.85rem] text-[color:var(--home-muted)] sm:pt-1">{unitLabel(c, i)}</p>
                      <div className="text-[0.95rem]">
                        <p className="text-[1.05rem] font-semibold sm:text-[1.1rem]">{w.title}</p>
                        {w.theme && <p className="mt-0.5 italic text-[color:var(--home-muted)]">{w.theme}</p>}
                        {w.topics && <p className="mt-1">{w.topics.join(' · ')}</p>}
                        {w.lab && (
                          <p className="mt-1.5 text-[color:var(--home-muted)]">
                            <span className="font-semibold text-[color:var(--home-ink)]">Lab:</span> {w.lab}
                          </p>
                        )}
                        {w.note && <p className="mt-2">{w.note}</p>}
                        {w.readings && (
                          <>
                            <p className={weekLabel}>{w.note ? 'Options' : 'Required reading'}</p>
                            <ReadingList items={w.readings} />
                          </>
                        )}
                        {w.optionalReadings && (
                          <>
                            <p className={weekLabel}>Optional reading</p>
                            <ReadingList items={w.optionalReadings} />
                          </>
                        )}
                        {w.objectives && (
                          <>
                            <p className={weekLabel}>Learning objectives</p>
                            <ul className="mt-1 list-disc space-y-0.5 pl-5">
                              {w.objectives.map((o) => (
                                <li key={o}>{o}</li>
                              ))}
                            </ul>
                          </>
                        )}
                        {w.questions && (
                          <>
                            <p className={weekLabel}>Discussion questions</p>
                            <ul className="mt-1 list-disc space-y-0.5 pl-5">
                              {w.questions.map((q) => (
                                <li key={q}>{q}</li>
                              ))}
                            </ul>
                          </>
                        )}
                        {w.assignment && (
                          <p className="mt-3 border-l-2 border-[color:var(--home-accent)] pl-3">
                            <span className="font-semibold">Assessment:</span> {w.assignment}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="iscb" className="scroll-mt-8">
                <h2 className={h2}>ISCB Competency</h2>
                <p>
                  The course is designed against the{' '}
                  <a href={ISCB_FRAMEWORK_URL} target="_blank" rel="noopener noreferrer" className={link}>
                    ISCB Competency Framework 3.0
                  </a>
                  . It builds these competencies:
                </p>
                <ul className={`mt-4 divide-y ${rule} border-y ${rule}`}>
                  {c.competencies.map(({ code, how }) => (
                    <li key={code} className="grid gap-1 py-3 sm:grid-cols-[3.5rem_1fr]">
                      <p className="font-mono text-[0.9rem] font-semibold text-[color:var(--home-accent)] sm:pt-0.5">{code}</p>
                      <div>
                        <a href={iscbCompetencies[code].href} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-[color:var(--home-accent)]">
                          {iscbCompetencies[code].title}
                        </a>
                        <p className="mt-0.5 text-[0.95rem] text-[color:var(--home-muted)]">{how}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="assessment" className="scroll-mt-8">
                <h2 className={h2}>Assessment</h2>
                {c.assessmentNote && <p className="mb-4">{c.assessmentNote}</p>}
                <table className="w-full border-collapse text-left text-[0.95rem]">
                  <thead>
                    <tr className={`border-b ${rule}`}>
                      <th className="py-2 pr-4 font-semibold">Component</th>
                      <th className="py-2 pr-4 font-semibold">Weight</th>
                      {showDue && <th className="py-2 pr-4 font-semibold">Due</th>}
                      {showDescription && <th className="py-2 font-semibold">Description</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {c.assessment.map((a) => (
                      <tr key={a.item} className={`border-b ${rule} align-top`}>
                        <td className="py-2.5 pr-4 font-medium">{a.item}</td>
                        <td className="py-2.5 pr-4 font-mono text-[0.9rem]">{a.weight}%</td>
                        {showDue && <td className="py-2.5 pr-4">{a.due}</td>}
                        {showDescription && <td className="py-2.5">{a.description}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              <section id="rubric" className="scroll-mt-8">
                <h2 className={h2}>Grading Rubric</h2>
                <p>{c.rubricIntro ?? 'Labs and the capstone are marked against these criteria.'}</p>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[40rem] border-collapse text-left text-[0.85rem] leading-[1.5]">
                    <thead>
                      <tr className={`border-b ${rule}`}>
                        <th className="w-[8.5rem] py-2 pr-3 font-semibold">Criterion</th>
                        {rubricLevels.map((l) => (
                          <th key={l} className="py-2 pr-3 font-semibold">{l}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rubric.map((r) => (
                        <tr key={r.criterion} className={`border-b ${rule} align-top`}>
                          <td className="py-2.5 pr-3 font-medium">{r.criterion}</td>
                          {r.levels.map((d, i) => (
                            <td key={i} className="py-2.5 pr-3">{d}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {c.rubricNotes?.map((n) => (
                  <p key={n} className="mt-4">{n}</p>
                ))}
                {c.showGradeBands !== false && (
                  <>
                    <p className="mt-6 font-semibold">Final grade</p>
                    <ul className={`mt-2 divide-y ${rule} border-y ${rule} text-[0.95rem]`}>
                      {gradeBands.map((g) => (
                        <li key={g.band} className="grid grid-cols-[6.5rem_1fr] gap-2 py-2">
                          <span className="font-mono text-[0.85rem]">{g.band}</span>
                          <span>{g.grade}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </section>

              {c.authorship && (
                <section id="authorship" className="scroll-mt-8">
                  <h2 className={h2}>Authorship and Research Integrity</h2>
                  {c.authorship.lead && <p className="mb-4">{c.authorship.lead}</p>}
                  {c.authorship.groups.map((g) => (
                    <div key={g.heading} className="mt-4 first:mt-0">
                      <p className="font-semibold">{g.heading}</p>
                      {g.lead && <p className="mt-1.5">{g.lead}</p>}
                      <ul className="mt-1.5 list-disc space-y-1.5 pl-5">
                        {g.items.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {c.authorship.closing?.map((x) => (
                    <p key={x} className="mt-4">{x}</p>
                  ))}
                </section>
              )}

              <section id="ai" className="scroll-mt-8">
                <h2 className={h2}>Learner Use of Generative AI</h2>
                {policy.lead && <p className="mb-4">{policy.lead}</p>}
                {policy.groups.map((g, i) => (
                  <div key={g.heading ?? i} className="mt-4 first:mt-0">
                    {g.heading && <p className="font-semibold">{g.heading}</p>}
                    <ul className="mt-1.5 list-disc space-y-1.5 pl-5">
                      {g.items.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {[...(policy.closing ?? []), ...(c.aiPolicyExtra ?? [])].map((x) => (
                  <p key={x} className="mt-4">{x}</p>
                ))}
              </section>

              <section id="evaluation" className="scroll-mt-8">
                <h2 className={h2}>Evaluating the Course</h2>
                {evaluation.lead && <p className="mb-3">{evaluation.lead}</p>}
                <ul className="list-disc space-y-1.5 pl-5">
                  {evaluation.items.map((x) => (
                    <li key={x.text}>
                      {x.label && <span className="font-semibold">{x.label}: </span>}
                      {x.text}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="resources" className="scroll-mt-8">
                <h2 className={h2}>Supplementary Resources</h2>
                <ul className={`divide-y ${rule} border-y ${rule}`}>
                  {c.resources.map((r) => (
                    <li key={r.href} className="py-2.5">
                      <a href={r.href} target="_blank" rel="noopener noreferrer" className={link}>
                        {r.label}
                      </a>
                    </li>
                  ))}
                </ul>
                {c.credit && (
                  <p className="mt-5 text-[0.9rem] text-[color:var(--home-muted)]">
                    {c.credit.text}{' '}
                    <a href={c.credit.source.href} target="_blank" rel="noopener noreferrer" className={link}>
                      {c.credit.source.label}
                    </a>
                    , licensed{' '}
                    <a href={c.credit.license.href} target="_blank" rel="noopener noreferrer" className={link}>
                      {c.credit.license.label}
                    </a>
                    .
                  </p>
                )}
              </section>

              <section id="apply" className="scroll-mt-8">
                <h2 className={h2}>Apply</h2>
                <p>
                  Submit your interest or application for the next cohort of <span className="font-semibold">{c.title}</span>.
                  We review applications on a rolling basis and send the cohort schedule, fee structure and onboarding
                  bootpack directly to applicants.
                </p>
                <p className="mt-5">
                  <a
                    href={regHref}
                    target={regExternal ? '_blank' : undefined}
                    rel={regExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 rounded-[3px] bg-[color:var(--home-accent)] px-5 py-3 text-[14px] font-medium text-[color:var(--home-bg)] transition-opacity hover:opacity-85"
                  >
                    {c.applyUrl ? 'Open registration form' : 'Apply / request cohort details'}
                    <span aria-hidden="true">→</span>
                  </a>
                </p>
              </section>
            </div>

            <hr className="mt-14 border-0 border-t border-[color:var(--home-rule)]" />
            <p className="mt-6 text-[13px] font-semibold">More courses</p>
            <ul className="mt-3 space-y-2 text-[15px]">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/training/${o.slug}/`} className="hover:text-[color:var(--home-accent)]">{o.title}</Link>
                </li>
              ))}
            </ul>
          </article>
        </main>

        <Colophon className="max-w-[48rem]" />
      </div>
    </Shell>
  )
}
