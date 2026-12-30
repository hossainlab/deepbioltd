import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import { pageMetadata } from '@/lib/seo'
import { BreadcrumbLd } from '@/components/seo/JsonLd'
import { getServicePillar, servicePillars, type ServicePillar } from '@/lib/services/pillars'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return servicePillars.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const pillar = getServicePillar(slug)
  if (!pillar) return {}
  return pageMetadata({
    title: `${pillar.title} | DeepBio`,
    description: pillar.metaDescription,
    path: `/services/${pillar.slug}/`,
  })
}

/**
 * Clean vector architecture diagram tailored to each service pillar.
 * Uses currentColor and soft semantic fills so it stays legible in both light
 * and dark themes without shipping heavy raster banners.
 */
function PillarDiagram({ slug }: { slug: string }) {
  const stages: Record<string, { label: string; sub: string }[]> = {
    'bioinformatics-analysis-services': [
      { label: 'Raw Data', sub: 'WGS · Metagenomics · RNA-Seq' },
      { label: 'QC & Processing', sub: 'Assembly · Alignment · Counts' },
      { label: 'Statistical Modelling', sub: 'DE · Variants · Networks' },
      { label: 'Publication Output', sub: 'Figures · Tables · Code' },
    ],
    'molecular-dynamics-simulation-services': [
      { label: 'System Setup', sub: 'PDB · Ligand · Membrane' },
      { label: 'Equilibration', sub: 'Minimization · NVT · NPT' },
      { label: 'Production MD', sub: 'GROMACS · OpenMM · GPU' },
      { label: 'Trajectory Suite', sub: 'RMSD · PCA · MM/GBSA' },
    ],
    'ai-workflow-for-your-next-experimental-decision': [
      { label: 'Bench Question', sub: 'Target · Assay · Budget' },
      { label: 'Model Consensus', sub: 'Co-Folding · PLMs · QSAR' },
      { label: 'Physics & Controls', sub: 'Splits · Diversity · ADMET' },
      { label: 'Actionable Shortlist', sub: 'Ranked Hits · Rationale' },
    ],
    'biofm-foundation-model-adaptation': [
      { label: 'Evaluate', sub: 'Held-Out Splits · Baselines' },
      { label: 'Post-Train', sub: 'LoRA · Your Disease Data' },
      { label: 'Run Workflows', sub: 'Targets · Biomarkers' },
      { label: 'Decide & Iterate', sub: 'Orthogonal Evidence' },
    ],
  }

  const items = stages[slug] ?? stages['bioinformatics-analysis-services']

  return (
    <div className="mt-8 rounded-[4px] border border-[color:var(--home-rule-soft)] bg-[color:var(--home-highlight)]/35 p-4 sm:p-5">
      <div className="grid gap-3 sm:grid-cols-4 sm:gap-2">
        {items.map((item, i) => (
          <div key={item.label} className="relative flex items-center gap-2">
            <div className="flex-1 rounded-[3px] border border-[color:var(--home-rule-soft)] bg-[color:var(--home-bg)] px-3 py-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[color:var(--home-accent)]">
                0{i + 1}
              </p>
              <p className="mt-0.5 text-[13px] font-semibold leading-snug">{item.label}</p>
              <p className="mt-0.5 text-[11.5px] leading-snug text-[color:var(--home-muted)]">{item.sub}</p>
            </div>
            {i < items.length - 1 && (
              <span
                aria-hidden="true"
                className="hidden shrink-0 font-mono text-[13px] text-[color:var(--home-accent)] sm:inline"
              >
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function sectionsFor(pillar: ServicePillar) {
  return [
    { id: 'overview', label: 'Overview' },
    { id: 'services', label: 'Our Services' },
    { id: 'methods', label: 'Methods & Stack' },
    { id: 'workflow', label: 'Workflow' },
    { id: 'deliverables', label: 'Inputs & Deliverables' },
    ...(pillar.caseStudies.length > 0 || pillar.relatedProgram ? [{ id: 'case-studies', label: 'Case Studies' }] : []),
    { id: 'standards', label: 'Checks & Scope' },
    { id: 'inquire', label: 'Request a Quote' },
  ]
}

export default async function ServicePillarPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const pillar = getServicePillar(slug)
  if (!pillar) notFound()

  const sections = sectionsFor(pillar)
  const others = servicePillars.filter((p) => p.slug !== pillar.slug)
  const mailtoHref = `mailto:info@deepbioltd.com?subject=${encodeURIComponent(pillar.ctaSubject)}`

  return (
    <Shell>
      <BreadcrumbLd
        trail={[
          { name: 'DeepBio', path: '/' },
          { name: 'Services', path: '/services/' },
          { name: pillar.title, path: `/services/${pillar.slug}/` },
        ]}
      />
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <main className="relative mx-auto w-full max-w-[76rem] px-4 sm:px-6">
          {/* Sticky left contents rail on wide screens */}
          <aside className="absolute bottom-0 left-6 top-0 hidden w-[11rem] xl:block">
            <nav aria-label="Contents" className="sticky top-40 border-r border-[color:var(--home-rule-soft)] pr-4 pt-2">
              <Link
                href="/services/"
                className="text-[13px] text-[color:var(--home-muted)] hover:text-[color:var(--home-accent)]"
              >
                ← All Services
              </Link>
              <p className="mt-6 text-[12px] font-semibold uppercase tracking-wider text-[color:var(--home-muted)]">
                On this page
              </p>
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

          <article className="mx-auto max-w-[50rem] pt-10">
            <Link
              href="/services/"
              className="text-[13px] text-[color:var(--home-muted)] hover:text-[color:var(--home-accent)] xl:hidden"
            >
              ← All Services
            </Link>

            {/* Header */}
            <header className="mt-5 border-b border-[color:var(--home-rule-soft)] pb-8 xl:mt-0">
              <p className="font-mono text-[12px] uppercase tracking-wider text-[color:var(--home-accent)]">
                {pillar.kicker}
              </p>
              <h1 className="mt-2.5 text-[1.95rem] font-bold leading-[1.12] tracking-[-0.025em] sm:text-[2.5rem]">
                {pillar.title}
              </h1>
              <p className="mt-4 text-[1.05rem] leading-[1.6] text-[color:var(--home-muted)] sm:text-[1.15rem]">
                {pillar.subtitle}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-[3px] bg-[color:var(--home-accent)] px-5 py-2.5 text-[14px] font-medium text-[color:var(--home-bg)] transition-opacity hover:opacity-85"
                >
                  Request a Proposal
                  <span aria-hidden="true">→</span>
                </a>
                {pillar.caseStudies.length > 0 && (
                  <a
                    href="#case-studies"
                    className="text-[13.5px] text-[color:var(--home-accent)] underline underline-offset-4 hover:opacity-70"
                  >
                    View {pillar.caseStudies.length === 1 ? 'worked report' : `${pillar.caseStudies.length} case studies`}
                  </a>
                )}
                <Link
                  href="/trust/"
                  className="text-[13.5px] text-[color:var(--home-muted)] underline underline-offset-4 hover:text-[color:var(--home-accent)]"
                >
                  Data security &amp; Trust Center
                </Link>
              </div>
              {pillar.thumb && (
                <figure className="mt-8 overflow-hidden rounded-[4px] border border-[color:var(--home-rule-soft)] bg-white">
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={pillar.thumb}
                      alt={pillar.thumbAlt ?? ''}
                      fill
                      sizes="(max-width: 50rem) 100vw, 50rem"
                      priority
                      unoptimized
                      className={pillar.thumbFit === 'cover' ? 'object-cover' : 'object-contain p-3'}
                    />
                  </div>
                </figure>
              )}
              <PillarDiagram slug={pillar.slug} />
            </header>

            <div className="mt-10 space-y-14 text-[0.98rem] leading-[1.7]">
              {/* Overview */}
              <section id="overview" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">Overview</h2>
                <div className="mt-3 space-y-4">
                  {pillar.overview.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>

              {/* Service Modules — ComputaBio-style structured cards */}
              <section id="services" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">{pillar.modulesHeading}</h2>
                <p className="mt-2 text-[14px] text-[color:var(--home-muted)]">{pillar.modulesIntro}</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {pillar.modules.map((mod) => (
                    <div
                      key={mod.code}
                      className="flex flex-col rounded-[4px] border border-[color:var(--home-rule-soft)] p-5 transition-colors hover:border-[color:var(--home-accent)]"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[12px] font-semibold text-[color:var(--home-accent)]">
                          {mod.code}
                        </span>
                        <h3 className="text-[1.02rem] font-semibold leading-snug">{mod.title}</h3>
                      </div>
                      <p className="mt-2 text-[13.5px] leading-[1.55] text-[color:var(--home-muted)]">{mod.summary}</p>
                      <ul className="mt-4 space-y-1.5 border-t border-[color:var(--home-rule-soft)] pt-3.5 text-[13px] leading-[1.55]">
                        {mod.items.map((item) => (
                          <li key={item} className="relative pl-4">
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full bg-[color:var(--home-accent)]"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Methods, Analysis Tiers & Stack */}
              <section id="methods" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">{pillar.techHeading}</h2>
                <p className="mt-2 text-[14px] text-[color:var(--home-muted)]">{pillar.techIntro}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {pillar.techGroups.map((group) => (
                    <div
                      key={group.heading}
                      className="rounded-[4px] border border-[color:var(--home-rule-soft)] p-4"
                    >
                      <h3 className="text-[14px] font-semibold leading-snug text-[color:var(--home-accent)]">
                        {group.heading}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[color:var(--home-muted)]">
                        {group.detail}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-[3px] bg-[color:var(--home-highlight)] px-2 py-0.5 font-mono text-[11.5px] leading-snug"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4-Step General Workflow */}
              <section id="workflow" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">General Workflow</h2>
                <p className="mt-2 text-[14px] text-[color:var(--home-muted)]">{pillar.workflowIntro}</p>
                <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {pillar.workflow.map((step, i) => (
                    <li
                      key={step.title}
                      className="rounded-[4px] border border-[color:var(--home-rule-soft)] p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[color:var(--home-accent)] font-mono text-[12px] font-bold text-[color:var(--home-accent)]">
                          {i + 1}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[color:var(--home-muted)]">
                          {step.label}
                        </span>
                      </div>
                      <h3 className="mt-3 text-[14px] font-semibold leading-snug">{step.title}</h3>
                      <p className="mt-1.5 text-[13px] leading-[1.55] text-[color:var(--home-muted)]">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Inputs & Deliverables */}
              <section id="deliverables" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">
                  Input Requirements &amp; Deliverables
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[4px] border border-[color:var(--home-rule-soft)] p-5">
                    <h3 className="font-mono text-[12px] font-semibold uppercase tracking-wider text-[color:var(--home-accent)]">
                      What you send
                    </h3>
                    <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.55]">
                      {pillar.inputs.map((inp) => (
                        <li key={inp} className="relative pl-4">
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full bg-[color:var(--home-accent)]"
                          />
                          {inp}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[4px] border border-[color:var(--home-rule-soft)] p-5">
                    <h3 className="font-mono text-[12px] font-semibold uppercase tracking-wider text-[color:var(--home-accent)]">
                      What you receive
                    </h3>
                    <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.55]">
                      {pillar.deliverables.map((del) => (
                        <li key={del} className="relative pl-4">
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full bg-[color:var(--home-accent)]"
                          />
                          {del}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Case Studies & Worked Reports */}
              {(pillar.caseStudies.length > 0 || pillar.relatedProgram) && (
                <section id="case-studies" className="scroll-mt-24">
                  <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">
                    {pillar.caseStudiesHeading ?? 'Case Studies'}
                  </h2>
                  {pillar.caseStudiesIntro && (
                    <p className="mt-2 text-[14px] text-[color:var(--home-muted)]">{pillar.caseStudiesIntro}</p>
                  )}

                  {pillar.caseStudies.length > 0 && (
                    <ul className="mt-6 space-y-5">
                      {pillar.caseStudies.map((cs) => (
                        <li
                          key={cs.pdf}
                          className="grid gap-5 rounded-[4px] border border-[color:var(--home-rule-soft)] p-4 sm:grid-cols-[13.5rem_1fr] sm:items-center sm:p-5"
                        >
                          <a
                            href={cs.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative block aspect-[4/3] w-full overflow-hidden rounded-[3px] bg-white ring-1 ring-[color:var(--home-rule-soft)]"
                          >
                            <Image
                              src={cs.figure}
                              alt={cs.figureAlt}
                              fill
                              sizes="(max-width: 640px) 100vw, 220px"
                              unoptimized
                              className="object-contain p-1.5"
                            />
                          </a>
                          <div>
                            <p className="font-mono text-[11.5px] uppercase tracking-wider text-[color:var(--home-accent)]">
                              {cs.tag}
                            </p>
                            <h3 className="mt-1 text-[1.05rem] font-semibold leading-snug">
                              <a
                                href={cs.pdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-[color:var(--home-accent)]"
                              >
                                {cs.title}
                              </a>
                            </h3>
                            <p className="mt-2 text-[13.5px] leading-[1.55] text-[color:var(--home-muted)]">
                              {cs.summary}
                            </p>
                            <p className="mt-3">
                              <a
                                href={cs.pdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[color:var(--home-accent)] underline underline-offset-4 hover:opacity-70"
                              >
                                Read full report (PDF)
                                <span aria-hidden="true">→</span>
                              </a>
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {pillar.relatedProgram && (
                    <div className="mt-5 rounded-[4px] border-l-2 border-[color:var(--home-accent)] bg-[color:var(--home-highlight)]/50 p-5">
                      <p className="font-mono text-[11.5px] uppercase tracking-wider text-[color:var(--home-accent)]">
                        In-house AI workflow in action
                      </p>
                      <h3 className="mt-1 text-[1rem] font-semibold leading-snug">
                        <Link href={pillar.relatedProgram.href} className="hover:text-[color:var(--home-accent)]">
                          {pillar.relatedProgram.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[color:var(--home-muted)]">
                        {pillar.relatedProgram.summary}
                      </p>
                      <p className="mt-3">
                        <Link
                          href={pillar.relatedProgram.href}
                          className="text-[13.5px] font-medium text-[color:var(--home-accent)] underline underline-offset-4 hover:opacity-70"
                        >
                          Read the program details →
                        </Link>
                      </p>
                    </div>
                  )}
                </section>
              )}

              {/* Quality Checks & Honest Scope Limits */}
              <section id="standards" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">Quality Checks &amp; Scope</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[4px] border border-[color:var(--home-rule-soft)] p-5">
                    <h3 className="text-[14px] font-semibold">What we verify before delivery</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-4 text-[13.5px] leading-[1.55] text-[color:var(--home-muted)]">
                      {pillar.checks.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[4px] border border-[color:var(--home-rule-soft)] p-5">
                    <h3 className="text-[14px] font-semibold">What computation cannot replace</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-4 text-[13.5px] leading-[1.55] text-[color:var(--home-muted)]">
                      {pillar.limits.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Inquiry CTA */}
              <section
                id="inquire"
                className="scroll-mt-24 rounded-[4px] border border-[color:var(--home-rule-soft)] bg-[color:var(--home-highlight)]/40 p-6"
              >
                <h2 className="text-[1.25rem] font-semibold tracking-[-0.015em]">Start a Project</h2>
                <p className="mt-2 text-[14px] leading-[1.6]">
                  Share your biological question, dataset or target format, and timeline. We will review feasibility
                  and return a fixed-scope proposal before any work begins. Read how we handle client data in our{' '}
                  <Link
                    href="/trust/"
                    className="text-[color:var(--home-accent)] underline underline-offset-4 hover:opacity-70"
                  >
                    Trust Center
                  </Link>
                  .
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-[3px] bg-[color:var(--home-accent)] px-5 py-2.5 text-[14px] font-medium text-[color:var(--home-bg)] transition-opacity hover:opacity-85"
                  >
                    Request a Proposal
                    <span aria-hidden="true">→</span>
                  </a>
                  <span className="text-[13px] text-[color:var(--home-muted)]">
                    Direct email:{' '}
                    <a
                      href={mailtoHref}
                      className="text-[color:var(--home-accent)] underline underline-offset-4 hover:opacity-70"
                    >
                      info@deepbioltd.com
                    </a>
                  </span>
                </div>
              </section>
            </div>

            <hr className="mt-14 border-0 border-t border-[color:var(--home-rule)]" />
            <p className="mt-6 text-[13px] font-semibold">Other services</p>
            <ul className="mt-3 space-y-2 text-[15px]">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/services/${o.slug}/`} className="hover:text-[color:var(--home-accent)]">
                    {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        </main>

        <Colophon className="max-w-[50rem]" />
      </div>
    </Shell>
  )
}
