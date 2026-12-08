import Link from 'next/link'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import type { ResearchProject } from '@/lib/research/projects'

const navSections = [
  { id: 'motivation', label: 'Motivation' },
  { id: 'framework', label: '5 AIDaR Dimensions' },
]

interface Dimension {
  code: string
  name: string
  metrics: [string, string, string]
  bangladeshContext: string
  auditQuestion: string
}

const dimensions: Dimension[] = [
  {
    code: '01',
    name: 'Semantic & Metadata',
    metrics: ['Ontology Alignment', 'Versioned Meaning', 'Unit Consistency'],
    bangladeshContext:
      'Local clinical, antimicrobial and medicinal-plant records often mix Bangla/English free text, shifting CLSI/EUCAST breakpoint versions and inconsistent units (µg/mL vs. µM, unlabelled fold-change scales).',
    auditQuestion:
      'Can an AI agent map every entity to standard ontologies (NCBI Taxonomy, MONDO, ChEBI, SNOMED) and read units without silent conversion errors?',
  },
  {
    code: '02',
    name: 'Data Quality',
    metrics: ['Completeness', 'Consistency', 'Freshness'],
    bangladeshContext:
      'Public Bangladeshi genomes on NCBI/SRA frequently lack linked MIC tables, isolation dates, or host clinical covariates, while hospital spreadsheets carry conflicting sample IDs and stale surveillance snapshots.',
    auditQuestion:
      'Are sample-to-assay records complete, cross-file consistent, and current enough to reflect circulating strains and phenotypes?',
  },
  {
    code: '03',
    name: 'Structural Readiness',
    metrics: ['Feature Engineering Compatibility', 'Label Quality', 'Sample Size & Diversity'],
    bangladeshContext:
      'Published Bangladeshi assay tables are locked inside static PDFs or merged-cell spreadsheets, lack negative/inactive controls, and rarely record chemical scaffolds or clonal clusters needed for leakage-safe splits.',
    auditQuestion:
      'Is the dataset machine-actionable, verified for label noise and negative controls, and structured for valid out-of-sample evaluation?',
  },
  {
    code: '04',
    name: 'Generalizability',
    metrics: ['Representativeness', 'Distribution Balance', 'Bias & Transparency'],
    bangladeshContext:
      'Over 80% of global genomic and biomedical benchmarks are European-centric; local NDM/OXA resistance profiles, endemic pathogens and Bangladeshi cardiometabolic genetics are severely under-represented.',
    auditQuestion:
      'Does the dataset capture real Bangladeshi cohort and strain diversity, with class imbalance and collection biases explicitly documented in a data card?',
  },
  {
    code: '05',
    name: 'Access & Governance',
    metrics: ['Usage Rights', 'Secure & Reproducible Access', 'Operational Availability'],
    bangladeshContext:
      'Valuable academic and hospital datasets stay on private laptops because licensing, IRB/ethics boundaries, de-identification standards and persistent versioned hosting (Zenodo/GitHub/API) are undefined.',
    auditQuestion:
      'Are usage rights, de-identification and IRB boundaries explicit, and can models and collaborators retrieve versioned snapshots reproducibly?',
  },
]

/**
 * Slide 1 adaptation: Strong Prototype -> Fails at Scale -> Blame the Agent.
 * Built cleanly with DeepBio CSS variables so both light and dark modes read sharply.
 */
function MotivationDiagram() {
  return (
    <figure className="mt-7 rounded-[4px] border border-[color:var(--home-rule-soft)] bg-[color:var(--home-highlight)]/30 p-5 sm:p-6">
      <p className="font-mono text-[12px] uppercase tracking-wider text-[color:var(--home-accent)]">
        Why the shift to “data-first” scientific AI is no longer optional
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
        {/* Step 1 */}
        <div className="rounded-[3px] border border-[color:var(--home-rule-soft)] bg-[color:var(--home-bg)] p-4 text-center">
          <svg viewBox="0 0 48 36" className="mx-auto h-9 w-12 text-[color:var(--home-accent)]" aria-hidden="true">
            <rect x="4" y="4" width="34" height="24" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M10 21l6-6 5 4 9-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="38" cy="27" r="6" fill="var(--home-accent)" />
            <path d="M35.5 27l1.8 1.8 3.2-3.4" fill="none" stroke="var(--home-bg)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="mt-2.5 text-[13px] font-semibold leading-snug">Strong prototype</p>
          <p className="mt-1 text-[12px] leading-snug text-[color:var(--home-muted)]">
            Clean demo on curated benchmark data
          </p>
        </div>

        <span aria-hidden="true" className="hidden font-mono text-[16px] text-[color:var(--home-accent)] sm:inline">
          →
        </span>

        {/* Step 2 */}
        <div className="rounded-[3px] border border-[color:var(--home-rule-soft)] bg-[color:var(--home-bg)] p-4 text-center">
          <svg viewBox="0 0 48 36" className="mx-auto h-9 w-12 text-[color:var(--home-accent)]" aria-hidden="true">
            <path d="M6 6v24h34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M9 12c4 0 5 5 8 4s4 6 8 7 5 5 11 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M35 6l7 12H28z" fill="none" stroke="#D97706" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M35 10.5v3.5M35 16h.01" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <p className="mt-2.5 text-[13px] font-semibold leading-snug">Fails unpredictably at scale</p>
          <p className="mt-1 text-[12px] leading-snug text-[color:var(--home-muted)]">
            Breaks on real lab, hospital &amp; omics files
          </p>
        </div>

        <span aria-hidden="true" className="hidden font-mono text-[16px] text-[color:var(--home-accent)] sm:inline">
          →
        </span>

        {/* Step 3 */}
        <div className="rounded-[3px] border border-[color:var(--home-rule-soft)] bg-[color:var(--home-bg)] p-4 text-center">
          <svg viewBox="0 0 48 36" className="mx-auto h-9 w-12 text-[color:var(--home-accent)]" aria-hidden="true">
            <rect x="8" y="10" width="24" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M20 5v5M15 18h.01M25 18h.01M15 25c2.5-1.5 7.5-1.5 10 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="39" cy="11" r="6" fill="none" stroke="#D97706" strokeWidth="1.6" />
            <path d="M37.5 9.5a1.8 1.8 0 0 1 3 1.2c0 1-1.5 1.3-1.5 2.2M39 15h.01" fill="none" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <p className="mt-2.5 text-[13px] font-semibold leading-snug">We blame the agent</p>
          <p className="mt-1 text-[12px] leading-snug text-[color:var(--home-muted)]">
            Swapping models while the data stays broken
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-[3px] border-l-2 border-[color:var(--home-accent)] bg-[color:var(--home-bg)] px-4 py-3 text-[13.5px] leading-[1.55]">
        <strong className="font-semibold">Core premise:</strong> Many apparent{' '}
        <span className="underline decoration-[#D97706] decoration-2 underline-offset-4">“agent failures”</span> are
        actually <strong className="text-[color:var(--home-accent)]">data-readiness failures</strong>.
      </div>
    </figure>
  )
}

/**
 * Slide 2 adaptation: 5-dimension radial hub SVG for the AIDaR Evaluations Framework.
 */
function AidarHubDiagram() {
  const nodes = [
    {
      x: 340,
      y: 52,
      lineX: 340,
      lineY: 88,
      title: 'Semantic & Metadata',
      sub: 'Ontology · Versioned Meaning · Units',
    },
    {
      x: 126,
      y: 162,
      lineX: 224,
      lineY: 176,
      title: 'Data Quality',
      sub: 'Completeness · Consistency · Freshness',
    },
    {
      x: 554,
      y: 162,
      lineX: 456,
      lineY: 176,
      title: 'Access & Governance',
      sub: 'Rights · Reproducible Access · Availability',
    },
    {
      x: 174,
      y: 332,
      lineX: 256,
      lineY: 302,
      title: 'Generalizability',
      sub: 'Representativeness · Balance · Bias',
    },
    {
      x: 506,
      y: 332,
      lineX: 424,
      lineY: 302,
      title: 'Structural Readiness',
      sub: 'Features · Labels · Sample Diversity',
    },
  ]

  return (
    <figure className="mt-6 rounded-[4px] border border-[color:var(--home-rule-soft)] bg-[color:var(--home-bg)] p-3 sm:p-5">
      <svg
        viewBox="0 0 680 390"
        role="img"
        aria-label="AIDaR-BD Evaluations Framework showing five dimensions radiating from the central AIDaR hub: Semantic and Metadata, Access and Governance, Structural Readiness, Generalizability, and Data Quality."
        className="hidden h-auto w-full sm:block"
      >
        {/* Radial spokes */}
        {nodes.map((n) => (
          <line
            key={`line-${n.title}`}
            x1={340}
            y1={206}
            x2={n.lineX}
            y2={n.lineY}
            stroke="var(--home-accent)"
            strokeWidth="1.8"
            strokeOpacity="0.55"
          />
        ))}

        {/* Center AIDaR-BD hub */}
        <circle
          cx={340}
          cy={206}
          r={54}
          fill="var(--home-highlight)"
          stroke="var(--home-accent)"
          strokeWidth="2.2"
        />
        <text
          x={340}
          y={202}
          textAnchor="middle"
          fill="var(--home-ink)"
          fontSize="17"
          fontWeight="700"
          fontFamily="var(--font-sans), system-ui, sans-serif"
        >
          AIDaR-BD
        </text>
        <text
          x={340}
          y={220}
          textAnchor="middle"
          fill="var(--home-muted)"
          fontSize="11.5"
          fontFamily="var(--font-mono), monospace"
        >
          5 Dimensions
        </text>

        {/* Dimension nodes */}
        {nodes.map((n) => (
          <g key={n.title} transform={`translate(${n.x}, ${n.y})`}>
            <rect
              x={-120}
              y={-30}
              width={240}
              height={60}
              rx={5}
              fill="var(--home-bg)"
              stroke="var(--home-accent)"
              strokeWidth="1.4"
              strokeOpacity="0.65"
            />
            <text
              x={0}
              y={-5}
              textAnchor="middle"
              fill="var(--home-accent)"
              fontSize="12.5"
              fontWeight="700"
              fontFamily="var(--font-sans), system-ui, sans-serif"
            >
              {n.title}
            </text>
            <text
              x={0}
              y={14}
              textAnchor="middle"
              fill="var(--home-muted)"
              fontSize="11"
              fontFamily="var(--font-sans), system-ui, sans-serif"
            >
              {n.sub}
            </text>
          </g>
        ))}
      </svg>
      {/* Below sm the 680-wide SVG shrinks its labels past legibility; list the same nodes instead. */}
      <ul className="space-y-2 sm:hidden">
        {nodes.map((n) => (
          <li key={n.title} className="rounded-[3px] border border-[color:var(--home-rule-soft)] px-3 py-2">
            <p className="text-[14px] font-semibold text-[color:var(--home-accent)]">{n.title}</p>
            <p className="mt-0.5 text-[12.5px] text-[color:var(--home-muted)]">{n.sub}</p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2.5 border-t border-[color:var(--home-rule-soft)] pt-2.5 text-[12.5px] leading-[1.55] text-[color:var(--home-muted)]">
        <strong className="font-semibold text-[color:var(--home-ink)]">Figure 1.</strong> The five-dimension AI Data
        Readiness (AIDaR) Evaluations Framework adapted for Bangladeshi life sciences and clinical datasets — measuring
        fifteen auditable properties across data quality, metadata semantics, structural compatibility, population
        generalizability and reproducible governance.
      </figcaption>
    </figure>
  )
}

export function AidarProgramView({
  project,
  others,
}: {
  project: ResearchProject
  others: ResearchProject[]
}) {
  return (
    <Shell>
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <main className="relative mx-auto w-full max-w-[76rem] px-4 sm:px-6">
          {/* Desktop sticky contents rail */}
          <aside className="absolute bottom-0 left-6 top-0 hidden w-[11rem] xl:block">
            <nav aria-label="Contents" className="sticky top-40 border-r border-[color:var(--home-rule-soft)] pr-4 pt-2">
              <Link
                href="/research/"
                className="text-[13px] text-[color:var(--home-muted)] hover:text-[color:var(--home-accent)]"
              >
                ← Back to Research
              </Link>
              <p className="mt-6 text-[12px] font-semibold uppercase tracking-wider text-[color:var(--home-muted)]">
                Contents
              </p>
              <ul className="mt-3 space-y-2.5 text-[13px] leading-snug">
                {navSections.map((s) => (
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
              href="/research/"
              className="-my-2 inline-block py-2 text-[13px] text-[color:var(--home-muted)] hover:text-[color:var(--home-accent)] xl:hidden"
            >
              ← Back to Research
            </Link>

            {/* Header */}
            <header className="mt-6 xl:mt-0">
              <p className="text-[13px] uppercase tracking-wide text-[color:var(--home-accent)]">
                {project.area}{project.stage ? ` · ${project.stage}` : ''}
              </p>
              <h1 className="mt-3 text-[2rem] font-bold leading-[1.12] tracking-[-0.025em] sm:text-[2.55rem]">
                {project.title}
              </h1>
              <p className="mt-5 text-[1.1rem] italic leading-[1.5] text-[color:var(--home-ink)] opacity-90 sm:text-[1.25rem]">
                {project.subtitle}
              </p>
              <p className="mt-6 text-[15px] font-semibold">DeepBio</p>
              <p className="mt-1 text-[13px] text-[color:var(--home-muted)]">Dhaka, Bangladesh</p>
            </header>

            <div className="mt-10 space-y-14 text-[0.98rem] leading-[1.7]">
              {/* 1. Motivation & Context */}
              <section id="motivation" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">
                  Motivation: Why Data Readiness Comes Before Models
                </h2>
                <p className="mt-3">{project.problem}</p>
                <MotivationDiagram />
                <p className="mt-5 text-[14.5px] text-[color:var(--home-muted)]">
                  The central research question of AIDaR-BD is empirical:{' '}
                  <strong className="font-medium text-[color:var(--home-ink)]">
                    which measurable properties of Bangladeshi biological and clinical data ecosystems quantitatively
                    predict downstream performance and failure modes of foundation models and scientific AI agents?
                  </strong>
                </p>
              </section>

              {/* 2. The 5 AIDaR Dimensions */}
              <section id="framework" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">
                  The Five AIDaR-BD Evaluation Dimensions
                </h2>
                <p className="mt-2 text-[14.5px] text-[color:var(--home-muted)]">{project.approach}</p>

                <AidarHubDiagram />

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {dimensions.map((d) => (
                    <div
                      key={d.code}
                      className={`rounded-[4px] border border-[color:var(--home-rule-soft)] p-5 ${
                        d.code === '05' ? 'md:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[12px] font-semibold text-[color:var(--home-accent)]">
                          {d.code}
                        </span>
                        <h3 className="text-[1.02rem] font-semibold leading-snug">{d.name}</h3>
                      </div>

                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {d.metrics.map((m) => (
                          <li
                            key={m}
                            className="rounded-[3px] bg-[color:var(--home-highlight)] px-2 py-0.5 font-mono text-[12px] leading-snug"
                          >
                            {m}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-3 text-[13.5px] leading-[1.55] text-[color:var(--home-muted)]">
                        {d.bangladeshContext}
                      </p>
                      <p className="mt-2.5 border-t border-[color:var(--home-rule-soft)] pt-2.5 text-[12.5px] leading-[1.5]">
                        <span className="font-semibold text-[color:var(--home-accent)]">Audit check:</span>{' '}
                        {d.auditQuestion}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-[12.5px] leading-[1.55] text-[color:var(--home-muted)]">
                  Dimension taxonomy adapted from the <strong className="font-medium text-[color:var(--home-ink)]">AIDaR: AI Data Readiness Evaluations Framework</strong>{' '}
                  (Arindam Sett, Agentic AI Summit 2026) and extended for low- and middle-income clinical and life-science
                  data ecosystems in Bangladesh.
                </p>
              </section>
            </div>

            <hr className="mt-14 border-0 border-t border-[color:var(--home-rule)]" />
            <p className="mt-6 text-[13px] font-semibold">More research</p>
            <ul className="mt-1.5 text-[15px]">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/research/${o.slug}/`} className="inline-block py-1.5 hover:text-[color:var(--home-accent)]">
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
