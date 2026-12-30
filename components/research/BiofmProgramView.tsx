import Link from 'next/link'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import type { ResearchProject } from '@/lib/research/projects'

const navSections = [
  { id: 'motivation', label: 'Motivation' },
  { id: 'workflow', label: 'Four-Stage Workflow' },
  { id: 'evaluation', label: 'Measuring the Gain' },
  { id: 'models', label: 'Model Families' },
  { id: 'principles', label: 'Design Principles' },
  { id: 'service', label: 'Work With Us' },
]

type StageIcon = 'benchmark' | 'adapt' | 'workflow' | 'decide'

interface WorkflowStage {
  code: string
  icon: StageIcon
  title: string
  summary: string
  methods: string[]
}

const stages: WorkflowStage[] = [
  {
    code: '01',
    icon: 'benchmark',
    title: 'Find the models that work on your data',
    summary:
      'Pretrained biological foundation models do not transfer equally across tissues, assays or ancestries. We benchmark candidate checkpoints zero-shot against held-out experimental splits before committing compute to fine-tuning.',
    methods: ['Zero-shot embedding probes', 'Cohort & donor-disjoint splits', 'Classical baseline floors'],
  },
  {
    code: '02',
    icon: 'adapt',
    title: 'Teach them your biology',
    summary:
      'Generic atlases blur rare disease states, local cohort architecture and perturbation mechanisms. We post-train and fine-tune open-weight checkpoints on domain-specific omics and experimental readouts so representations reflect the exact biological system under study.',
    methods: ['LoRA & parameter-efficient fine-tuning', 'Continual domain pretraining', 'Task-specific prediction heads'],
  },
  {
    code: '03',
    icon: 'workflow',
    title: 'Run target and biomarker workflows',
    summary:
      'Adapted models are wired into reproducible in-silico workflows rather than left as standalone embeddings — running gene perturbation shifts, target druggability ranking, regulatory network inference and compact biomarker panel discovery.',
    methods: ['In-silico perturbation shifts', 'Target prioritization', 'Biomarker & cell-state stratification'],
  },
  {
    code: '04',
    icon: 'decide',
    title: 'Decide which candidates to test',
    summary:
      'Every shortlisted target or biomarker carries calibrated uncertainty, fold-stability checks and orthogonal evidence (genetics, pathways, structure) so wet-lab validation focuses on the strongest hypotheses rather than top-ranked artefacts.',
    methods: ['Calibrated uncertainty & stability', 'Orthogonal biological triangulation', 'Assay-sized candidate shortlists'],
  },
]

const evaluationLadder = [
  {
    step: '01',
    label: 'Classical Baseline',
    detail: 'Differential expression (DESeq2/limma), regularized linear/Cox models and standard gene-set enrichment on identical splits.',
  },
  {
    step: '02',
    label: 'Zero-Shot Foundation Model',
    detail: 'Frozen pretrained embeddings (scGPT, Geneformer, Evo 2, ESM-2) evaluated without domain exposure to test out-of-the-box transfer.',
  },
  {
    step: '03',
    label: 'Domain-Adapted BioFM',
    detail: 'Post-trained and fine-tuned checkpoint evaluated on donor-, scaffold- or cohort-held-out data to quantify genuine lift over Steps 01 and 02.',
  },
  {
    step: '04',
    label: 'Orthogonal Target & Biomarker Validation',
    detail: 'Retrospective recovery of known clinical targets, genetic evidence alignment and prospective wet-lab testing criteria.',
  },
]

const modelFamilies = [
  {
    family: 'Single-Cell & Transcriptomics',
    role: 'Cell-state embeddings, perturbation shifts, regulatory context and biomarker panels.',
    models: ['scGPT', 'Geneformer', 'scFoundation', 'UCE'],
  },
  {
    family: 'Genomics & Regulatory DNA',
    role: 'Long-context variant-effect scoring, non-coding regulation and population-specific alleles.',
    models: ['Evo 2', 'Nucleotide Transformer', 'AlphaGenome', 'Borzoi'],
  },
  {
    family: 'Proteins & Molecular Complexes',
    role: 'Sequence–structure representations, functional annotation and target–ligand triage.',
    models: ['ESM-2', 'ESM3 / ESM C', 'Boltz-2', 'OpenFold'],
  },
]

const principles = [
  {
    code: '01',
    title: 'Domain-adapted weights, not black-box APIs',
    detail:
      'Adaptation runs on open-weight checkpoints with documented training recipes, data cards and versioned weights so every adapted model remains inspectable, auditable and owned by the research team.',
  },
  {
    code: '02',
    title: 'Lift must beat a classical baseline',
    detail:
      'A foundation model that cannot outperform a well-tuned statistical or classical ML baseline on a leakage-free split is reported honestly as a negative result rather than promoted.',
  },
  {
    code: '03',
    title: 'Built directly on AIDaR-ready data',
    detail:
      'BioFM pairs directly with AIDaR-BD: model adaptation begins only after metadata semantics, unit consistency, split hygiene and negative controls are verified.',
  },
]

function StageEmblem({ icon }: { icon: StageIcon }) {
  const stroke = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[color:var(--home-rule-soft)] bg-[color:var(--home-highlight)]/45 text-[color:var(--home-accent)]">
      <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
        {icon === 'benchmark' && (
          <g {...stroke}>
            <circle cx="14" cy="24" r="3" fill="currentColor" stroke="none" />
            <circle cx="33" cy="13" r="3" />
            <circle cx="35" cy="24" r="3" />
            <circle cx="33" cy="35" r="3" />
            <path d="M17 22.5L30 14.5M17 24h15M17 25.5L30 33.5" opacity={0.7} />
          </g>
        )}
        {icon === 'adapt' && (
          <g {...stroke}>
            <circle cx="11" cy="14" r="2.2" />
            <circle cx="11" cy="24" r="2.2" />
            <circle cx="11" cy="34" r="2.2" />
            <circle cx="24" cy="18" r="2.5" />
            <circle cx="24" cy="30" r="2.5" />
            <circle cx="37" cy="24" r="3.2" fill="currentColor" fillOpacity={0.2} />
            <path d="M13.5 14.5L21.5 17.5M13.5 24l8-5M13.5 24l8 5M13.5 33.5l8-3M26.5 18.8L34 22.8M26.5 29.2L34 25.2" opacity={0.7} />
          </g>
        )}
        {icon === 'workflow' && (
          <g {...stroke}>
            <path d="M10 34h28" />
            <path d="M10 16h28" strokeDasharray="3 3" opacity={0.6} />
            <path d="M16 34V16" strokeWidth={2} />
            <circle cx="16" cy="16" r="2.5" fill="currentColor" stroke="none" />
            <path d="M24 34V22M32 34V26" opacity={0.55} />
          </g>
        )}
        {icon === 'decide' && (
          <g {...stroke}>
            <rect x="11" y="11" width="26" height="26" rx="3" />
            <path d="M17 29v-7M24 29V18M31 29v-4" strokeWidth={2} />
            <path d="M16 16h6" opacity={0.55} />
          </g>
        )}
      </svg>
    </div>
  )
}

/**
 * Clean horizontal architecture overview connecting AIDaR-ready data to
 * post-trained BioFMs and experimental prioritization.
 */
function BiofmLoopDiagram() {
  const steps = [
    { num: '01', label: 'Benchmark', sub: 'Zero-shot vs. baselines' },
    { num: '02', label: 'Post-Train', sub: 'Teach domain biology' },
    { num: '03', label: 'Run Workflows', sub: 'Targets & biomarkers' },
    { num: '04', label: 'Prioritize', sub: 'Bench-ready shortlist' },
  ]

  return (
    <figure className="mt-7 rounded-[4px] border border-[color:var(--home-rule-soft)] bg-[color:var(--home-highlight)]/30 p-4 sm:p-5">
      <p className="font-mono text-[11px] uppercase tracking-wider text-[color:var(--home-accent)]">
        BioFM adaptation loop · Target identification &amp; biomarker discovery
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-4 sm:gap-2">
        {steps.map((s, i) => (
          <div key={s.num} className="relative flex items-center gap-2">
            <div className="flex-1 rounded-[3px] border border-[color:var(--home-rule-soft)] bg-[color:var(--home-bg)] px-3 py-3">
              <p className="font-mono text-[11px] font-semibold text-[color:var(--home-accent)]">{s.num}</p>
              <p className="mt-0.5 text-[13px] font-semibold leading-snug">{s.label}</p>
              <p className="mt-0.5 text-[11.5px] leading-snug text-[color:var(--home-muted)]">{s.sub}</p>
            </div>
            {i < steps.length - 1 && (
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
      <figcaption className="mt-3 text-[12.5px] leading-[1.55] text-[color:var(--home-muted)]">
        <strong className="font-semibold text-[color:var(--home-ink)]">Figure 1.</strong> Turning generic pretrained
        checkpoints into domain-adapted biological models with measurable lift over classical baselines before bench
        validation.
      </figcaption>
    </figure>
  )
}

export function BiofmProgramView({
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
              className="text-[13px] text-[color:var(--home-muted)] hover:text-[color:var(--home-accent)] xl:hidden"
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
              {/* 1. Motivation */}
              <section id="motivation" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">
                  Motivation: Making Biological Models Work on Real Data
                </h2>
                <p className="mt-3">{project.problem}</p>
                <BiofmLoopDiagram />
              </section>

              {/* 2. Four-Stage Workflow */}
              <section id="workflow" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">
                  Target Identification and Biomarker Discovery Workflow
                </h2>
                <p className="mt-2 text-[14.5px] text-[color:var(--home-muted)]">{project.approach}</p>

                <ol className="mt-6 divide-y divide-[color:var(--home-rule-soft)] border-y border-[color:var(--home-rule-soft)]">
                  {stages.map((s) => (
                    <li key={s.code} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-start sm:gap-6">
                      <StageEmblem icon={s.icon} />
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[12px] font-semibold text-[color:var(--home-accent)]">{s.code}</p>
                        <h3 className="mt-1 text-[1.05rem] font-semibold leading-snug">{s.title}</h3>
                        <p className="mt-2 text-[13.5px] leading-[1.6] text-[color:var(--home-muted)]">{s.summary}</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {s.methods.map((m) => (
                            <li
                              key={m}
                              className="rounded-[3px] bg-[color:var(--home-highlight)] px-2 py-0.5 font-mono text-[11.5px] leading-snug"
                            >
                              {m}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 3. Measuring the Gain (Honest Benchmark Ladder) */}
              <section id="evaluation" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">
                  Measuring the Gain on Target &amp; Biomarker Discovery
                </h2>
                <p className="mt-2 text-[14.5px] text-[color:var(--home-muted)]">
                  Every adaptation experiment is judged along a four-step comparison ladder on identical held-out
                  splits, so post-training is adopted only when it delivers a measurable gain over simpler methods:
                </p>

                <div className="mt-6 space-y-3">
                  {evaluationLadder.map((tier) => (
                    <div
                      key={tier.step}
                      className="grid gap-1.5 rounded-[4px] border border-[color:var(--home-rule-soft)] p-4 sm:grid-cols-[15rem_1fr] sm:items-baseline sm:gap-5"
                    >
                      <p className="text-[13.5px] font-semibold">
                        <span className="mr-2 font-mono text-[12px] text-[color:var(--home-accent)]">{tier.step}</span>
                        {tier.label}
                      </p>
                      <p className="text-[13.5px] leading-[1.55] text-[color:var(--home-muted)]">{tier.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Model Families */}
              <section id="models" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">Foundation Model Families</h2>
                <p className="mt-2 text-[14px] text-[color:var(--home-muted)]">
                  Open-weight models evaluated and adapted across single-cell, genomic and protein modalities:
                </p>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {modelFamilies.map((grp) => (
                    <div
                      key={grp.family}
                      className="rounded-[4px] border border-[color:var(--home-rule-soft)] p-4"
                    >
                      <h3 className="text-[14px] font-semibold leading-snug text-[color:var(--home-accent)]">
                        {grp.family}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[color:var(--home-muted)]">{grp.role}</p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {grp.models.map((m) => (
                          <li
                            key={m}
                            className="rounded-[3px] bg-[color:var(--home-highlight)] px-2 py-0.5 font-mono text-[11.5px] leading-snug"
                          >
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Core Design Principles */}
              <section id="principles" className="scroll-mt-24">
                <h2 className="text-[1.35rem] font-semibold tracking-[-0.015em]">
                  Building Biological Intelligence You Can Audit
                </h2>
                <div className="mt-5 divide-y divide-[color:var(--home-rule-soft)] rounded-[4px] border border-[color:var(--home-rule-soft)]">
                  {principles.map((p) => (
                    <div key={p.code} className="p-5">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[12px] font-semibold text-[color:var(--home-accent)]">
                          {p.code}
                        </span>
                        <h3 className="text-[1rem] font-semibold leading-snug">{p.title}</h3>
                      </div>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[color:var(--home-muted)]">{p.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Service route into the same methodology */}
              <section
                id="service"
                className="scroll-mt-24 rounded-[4px] border-l-2 border-[color:var(--home-accent)] bg-[color:var(--home-highlight)]/50 p-5"
              >
                <p className="font-mono text-[11.5px] uppercase tracking-wider text-[color:var(--home-accent)]">
                  Run this on your own data
                </p>
                <h2 className="mt-1 text-[1rem] font-semibold leading-snug">
                  <Link
                    href="/services/biofm-foundation-model-adaptation/"
                    className="hover:text-[color:var(--home-accent)]"
                  >
                    BioFM — Biological Foundation Model Adaptation &amp; Discovery Services
                  </Link>
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[color:var(--home-muted)]">
                  The same four stages, scoped as client work: evaluating candidate models on your held-out data,
                  post-training them on your disease biology, and ranking targets and biomarkers for your next
                  experiment.
                </p>
                <p className="mt-3">
                  <Link
                    href="/services/biofm-foundation-model-adaptation/"
                    className="text-[13.5px] font-medium text-[color:var(--home-accent)] underline underline-offset-4 hover:opacity-70"
                  >
                    See the service details →
                  </Link>
                </p>
              </section>
            </div>

            <hr className="mt-14 border-0 border-t border-[color:var(--home-rule)]" />
            <p className="mt-6 text-[13px] font-semibold">More research</p>
            <ul className="mt-3 space-y-2 text-[15px]">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/research/${o.slug}/`} className="hover:text-[color:var(--home-accent)]">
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
