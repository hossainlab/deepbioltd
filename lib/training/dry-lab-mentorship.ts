/**
 * Dry-Lab Research Mentorship Program (DLRMP): the umbrella entry.
 *
 * Written as an ordinary Course so it lists and renders exactly like every
 * other training entry. What it describes is the shared twelve-week arc that
 * both tracks run — antimicrobial peptide design (amp-design-dry-lab.ts) and
 * small-molecule drug discovery (small-molecule-dry-lab.ts) — with each week
 * stated in track-neutral terms and the track-specific science left to the
 * track syllabus.
 *
 * Programme data (invariants, spine, tracks, track-opening gate) and the
 * shared assessment and authorship terms live in dlrmp.ts; this file reads
 * from it so the three pages cannot disagree.
 *
 * Applicants apply to a track, not to this entry: the Apply link routes to the
 * track pages, which carry the cohort questions, mentors and tooling.
 */

import type { Course } from './courses'
import {
  DLRMP,
  dlrmpTracks,
  dryLabAssessment,
  dryLabAssessmentNote,
  dryLabAuthorship,
} from './dlrmp'

export const dryLabMentorship: Course = {
  slug: DLRMP.slug,
  program: 'dlrmp',
  title: `${DLRMP.name} (${DLRMP.short})`,
  level: 'Advanced',
  audience:
    'Final-year BSc, MSc, MPharm and early PhD students, and research staff, in the life sciences, pharmacy, chemistry or bioinformatics, who want to produce a publishable computational study rather than attend another workshop. You apply to one track, not to the programme in the abstract.',
  format:
    'Twelve weeks in every track: two live hands-on lab sessions a week of two hours, one live troubleshooting clinic of ninety minutes, and asynchronous GitHub sprint review. About 66 live contact hours. Three research teams of five learners run in parallel per track, each with its own dedicated mentor and its own question.',
  weeks: 12,
  summary:
    'The programme behind DeepBio’s twelve-week research mentorships: a team of five, one prior-art-cleared question, a dedicated mentor, and a preprint and journal submission with authorship earned against a published scorecard.',
  // Kept short on purpose: what it is, then the vision and the mission. The
  // mechanics live in Tracks, Teaching Method and the syllabus below.
  // Kept short on purpose: what it is, then the vision, the mission and the
  // route a computational result takes to a bench. Mechanics live in Tracks,
  // Teaching Method and the syllabus below.
  overview: [
    'DLRMP is a twelve-week research mentorship run as a dry lab, not a classroom. A team of five, one question checked against the literature and found open, a dedicated mentor, and a manuscript at the end.',
    {
      label: 'Vision',
      text: 'Life scientists in Bangladesh who can carry a research question from raw data to published work themselves \u2014 without a reagent budget, an import licence, or a collaborator abroad to do the analysis for them.',
    },
    {
      label: 'Mission',
      text: 'Train them by doing the work. Every learner runs every step, fixes real failures, owns one contribution area, audits a teammate\u2019s, and earns authorship against a scorecard published in advance. What leaves the programme is open: the data, the code, the preprint and the submitted paper.',
    },
    {
      label: 'From computation to the bench',
      text: 'A dry-lab result is the start of the case, not the end of it, so every team closes by writing a validation plan: a ranked shortlist of candidates, the specific assay that would confirm or kill each one, the controls and the sample sizes it needs, the expected cost and turnaround, and the result that would falsify the prediction. The plan is published with the preprint, and we approach wet labs in Bangladesh and abroad to take promising candidates forward. Those collaborations are sought case by case and none is promised: no team is told its candidates will reach a bench. Where one is taken up, the team stays involved in the validation work and is credited on whatever comes of it.',
    },
    {
      label: 'What this is not',
      text: 'The twelve weeks are entirely computational. The programme runs no wet lab, commissions no assays and guarantees no experimental follow-up: a prediction here is a hypothesis with an evidence case, never a measured result, and each track states plainly what its own results do not establish.',
    },
  ],
  prerequisites:
    'Working Python, comfort with the command line and Git, and a background in the life sciences, pharmacy or chemistry appropriate to your track. A short self-paced bootpack on Python, Colab, Git and the agent workspace is sent ten days before Week 1, with a fifteen-minute diagnostic used to balance each team between stronger coders and stronger experimentalists. A laptop and a stable connection are required; GPU compute is provided.',
  tools: [
    'Python',
    'Google Colab',
    'Git and GitHub',
    'MMseqs2',
    'RDKit',
    'AlphaFold DB',
    'Boltz-2',
    'OpenMM',
    'scikit-learn',
    'Zenodo',
  ],
  // Described in place, numbered in programme order. Deliberately not linked
  // to the standalone course entries for these subjects.
  tracks: dlrmpTracks.map((t, i) => ({
    label: `Track ${i + 1}`,
    title: t.title,
    focus: t.focus,
    teams: t.teams,
    projects: t.projects,
    tools: t.tools,
    gate: t.gate,
  })),
  teachingMethod: {
    heading: 'Mentoring Method',
    lead: 'Every track runs the same dry-lab cycle, repeated weekly and scaled up after Week 6.',
    steps: [
      {
        label: 'Run it yourself',
        icon: 'code',
        text: 'Every learner executes each pipeline step on their own machine or GPU session. Watching a demonstration does not count as having run it.',
      },
      {
        label: 'Break it and fix it',
        icon: 'concept',
        text: 'Each week carries a mandatory troubleshooting drill built from a real failure in that field, fixed live in the clinic with the mentor and logged in your repository.',
      },
      {
        label: 'Audit a teammate',
        icon: 'interpret',
        text: 'Every learner verifies the adjacent workstream in the team: splits, controls, convergence, figures. Nothing enters the manuscript on one person’s word.',
      },
      {
        label: 'Ship it',
        icon: 'forward',
        text: 'Work lands as a reviewed pull request, a reproducible repository and a figure that could be printed, ending in a preprint and a journal submission.',
      },
    ],
  },
  team: [
    { role: 'Programme lead and principal investigator', name: 'Md. Jubayer Hossain' },
    { role: 'Research team mentor', name: 'Muhibullah Shahjahan' },
    { role: 'Research team mentor', name: 'Musab Shahriar' },
    { role: 'Research team mentor', name: 'Sheikh Naem Islam Abhi' },
  ],
  objectives: [
    'Tell an open research question from a crowded one, and run a prior-art clearance check before committing twelve weeks to it.',
    'Curate a domain dataset with recorded provenance, the conditions behind every number, and every filter applied.',
    'Compute the mechanistic or physical evidence your claim rests on, rather than asserting it from a score.',
    'Generate or screen candidates at scale, keeping the search space, the filters and the discarded fraction on the record.',
    'Validate without leakage: identity- or scaffold-clustered splits, nested cross-validation, and explicit negative and decoy controls.',
    'Apply a safety gate appropriate to your track, and state plainly what a computational result does not establish.',
    'Produce a repository that reruns on a clean machine, archived with a Zenodo DOI.',
    'Draft, critique and submit a manuscript to a peer-reviewed journal, and account for your own contribution under the CRediT taxonomy.',
    'Write the wet-lab validation plan your computational result implies: the ranked candidates, the assay that would test each one, its controls, cost and turnaround, and the outcome that would falsify the prediction.',
    'Audit a teammate’s workstream well enough to find a real problem in it, and take an audit of your own without defensiveness.',
  ],
  // Month 1 (Weeks 1-4): foundations and the track core labs.
  // Month 2 (Weeks 5-8): real project execution and validation sprints.
  // Month 3 (Weeks 9-12): figures, reproducibility, manuscript and submission.
  syllabus: [
    {
      title: 'Scientific Problem Framing & Literature Intelligence',
      theme: 'Month 1 · Foundations',
      topics: [
        'Structured literature review across PubMed, OpenAlex and the preprint servers',
        'Mapping research gaps and prior-art boundaries',
        'What a zero-APC Q1 journal expects, and the common desk-rejection traps',
      ],
      lab: 'Run the literature review on your track\u2019s problem area and return a gap map with the prior-art boundary marked.',
    },
    {
      title: 'Reproducible Data Curation & Quality Control',
      theme: 'Month 1 · Foundations',
      topics: [
        'Extracting, cleaning and standardising real scientific datasets',
        'Source provenance recorded for every record',
        'Duplicate records, unit errors and data-leakage traps caught before any modelling begins',
      ],
      lab: 'Curate a starter dataset end to end, with a provenance ledger and a written record of what you excluded and why.',
    },
    {
      title: 'Track Core Lab I: Primary Discovery & AI Engines',
      theme: 'Month 1 · Track-specific',
      topics: [
        'Your track\u2019s flagship AI discovery engines, run on a starter dataset',
        'Individual hands-on execution: every scholar runs every step',
        'Live bug-fixing drills on real failures',
      ],
      lab: 'Execute the track\u2019s primary discovery pipeline yourself and fix what breaks, with the diagnosis logged in your repository.',
      note: 'See the Tracks section above for the tools each track uses in Weeks 3 to 7.',
    },
    {
      title: 'Track Core Lab II: Mechanistic Validation & Visualization',
      theme: 'Month 1 · Track-specific',
      topics: [
        'Cross-checking predictions against orthogonal physical, regulatory or spectral evidence',
        'Interactive visual inspection of structures, variants or spectra',
      ],
      lab: 'Validate your Week 3 output by a second, independent route, and inspect it visually rather than trusting the score.',
      assignment: 'Milestone Gate 1: every scholar submits a working mini-pipeline as a GitHub pull request.',
    },
    {
      title: 'Project Brief Unlock & Protocol Freeze',
      theme: 'Month 2 · Real project execution',
      topics: [
        'The cohort\u2019s protected project dataset and hypothesis are unlocked',
        'The computational protocol and negative controls are locked before results exist',
        'Individual CRediT workstream ownership assigned',
      ],
      lab: 'Write and freeze your team\u2019s protocol, including the controls, before a single production run starts.',
    },
    {
      title: 'Production Sprint I: Full-Scale Curation & Discovery',
      theme: 'Month 2 · Real project execution',
      topics: [
        'Full-scale curation across the real project dataset',
        'Primary computational screening and scoring at production scale',
        'Scaling bottlenecks debugged live in the weekly mentor clinic',
      ],
      lab: 'Run your workstream at full scale and bring what breaks to the clinic.',
    },
    {
      title: 'Production Sprint II: Deep Modeling & Orthogonal Proof',
      theme: 'Month 2 · Real project execution',
      topics: [
        'Heavy compute: replicate simulations, multi-omic triangulation or multi-tool consensus annotation',
        'Cross-audit of a teammate\u2019s code and outputs',
      ],
      lab: 'Produce your workstream\u2019s deep results, then audit the adjacent workstream and rerun it yourself.',
    },
    {
      title: 'Statistical Rigor, Controls & Failure-Mode Audit',
      theme: 'Month 2 · Real project execution',
      topics: [
        'Negative and decoy controls',
        'Bootstrap confidence intervals and multiple-testing correction',
        'Leakage and sensitivity audits',
      ],
      lab: 'Run the full control and audit set against your own results, and report what moved.',
      assignment: 'Milestone Gate 2: verified project results freeze.',
    },
    {
      title: 'Publication-Grade Figures & Visual Storytelling',
      theme: 'Month 3 · Manuscript and submission',
      topics: [
        'Clean multi-panel figures at 300 DPI, built to journal requirements',
        'Structural, genomic and spectral visuals that carry the argument',
        'Summary tables a reader can read without the text',
      ],
      lab: 'Produce your figures and tables, then have a teammate read them cold and tell you what they say.',
    },
    {
      title: 'Clean-Machine Reproducibility & Open Archiving',
      theme: 'Month 3 · Manuscript and submission',
      topics: [
        'Pinned dependencies and a repository that reruns from scratch',
        'Packaging data and code for release',
        'Minting a permanent Zenodo DOI',
      ],
      lab: 'A teammate reruns your entire repository from scratch on a clean machine. If it does not run, it is not finished.',
    },
    {
      title: 'Manuscript Writing & Mock Reviewer #2 Critique',
      theme: 'Month 3 · Manuscript and submission',
      topics: [
        'A complete journal-standard manuscript in IMRaD, with the reporting checklist for your study type',
        'CRediT roles and transparent AI-use disclosure',
        'Live cross-team peer review, answered in writing',
      ],
      lab: 'Draft your sections, then defend them in the cross-team critique and respond to every point on the record.',
    },
    {
      title: 'Citation Verification, Preprint, Submission & Demo Day',
      theme: 'Month 3 · Manuscript and submission',
      topics: [
        'Automated reference and claim-level citation audit, with zero hallucinated citations tolerated',
        'Preprint posting to bioRxiv or ChemRxiv',
        'Submission to the target Q1 journal',
      ],
      lab: 'Run the citation audit, post the preprint, submit the manuscript, and present your own part of the work at Live Demo Day.',
      assignment: 'Milestone Gate 3: graduation and portfolio sign-off.',
    },
  ],
  competencies: [
    { code: 'A3', how: 'Working one research question to publication depth over twelve weeks, from raw data to submitted manuscript.' },
    { code: 'B3', how: 'Curating a domain dataset with recorded provenance, conditions and deduplication appropriate to the track.' },
    { code: 'C3', how: 'Producing an open, prior-art-cleared contribution to a live research problem rather than a training exercise.' },
    { code: 'D3', how: 'Choosing methods that match the data, and validating them without leakage on small, clustered datasets.' },
    { code: 'E3', how: 'Managing team data and code under version control, with lockfiles, a data dictionary and a Zenodo archive.' },
    { code: 'H3', how: 'Writing and debugging the Python that runs curation, modelling, analysis and figure generation.' },
    { code: 'I3', how: 'Running, checkpointing and monitoring long GPU and simulation jobs on shared compute.' },
    { code: 'J3', how: 'Applying ICMJE and CRediT authorship criteria, conflict-of-interest disclosure, and dual-use review before publication.' },
    { code: 'K3', how: 'Writing a manuscript, answering hostile review in writing, and presenting the work at a public demo day.' },
    { code: 'L3', how: 'Working as a research team of five with a cross-audit ring in which every learner verifies an adjacent workstream.' },
  ],
  assessment: dryLabAssessment({
    gate2Controls: 'the negative, positive or decoy',
    auditScope: 'curation, splits, controls, figures or rerun',
  }),
  assessmentNote: dryLabAssessmentNote,
  authorship: dryLabAuthorship({
    openRelease:
      'Course manuscripts, curated datasets and code are released openly under a permissive licence and archived with a DOI. That openness is the point: it is what the work is worth to you afterwards.',
    commercialCarveOut:
      'Anything that later becomes commercial, such as a proprietary design, series or downstream discovery pipeline, is ring-fenced under a separate written agreement and is not part of the programme.',
  }),
  aiPolicyExtra: [
    'Every track is run with AI assistance throughout, for mining, curation, coding, debugging and drafting, and that is part of what you are learning. The standard is unchanged: you must be able to explain, rerun and defend everything submitted under your name, and anything an assistant wrote that reaches the manuscript is your responsibility to verify. Use is disclosed in the submission and in the manuscript.',
    'Everything produced in this programme is computational. Nothing here measures activity, binding, potency, selectivity or safety, and no result may be described as validated. Each track states in its own syllabus what its results never establish, and every team completes a responsible-disclosure and dual-use review with the mentor and the principal investigator before any public release.',
  ],
  resources: [
    { label: 'ICMJE recommendations on authorship', href: 'https://www.icmje.org/recommendations/' },
    { label: 'CRediT contributor roles taxonomy', href: 'https://credit.niso.org/' },
    { label: 'Zenodo research archive', href: 'https://zenodo.org/' },
    { label: 'The Turing Way: reproducible research handbook', href: 'https://book.the-turing-way.org/' },
    { label: 'Living Journal of Computational Molecular Science best practices', href: 'https://livecomsjournal.org/' },
    { label: 'ISCB Competency Framework 3.0', href: 'https://competency.iscb.org/' },
  ],
  applyUrl: 'https://forms.gle/fXR2cJMc4yTzDZBe9',
  cohortNote: 'Rolling cohort intake · One form, state your track preference',
}
