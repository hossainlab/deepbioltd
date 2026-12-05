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
  dlrmpSpine,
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
  // 4:3 crop of course_img/dlrmp-card.png (scripts/gen-thumbs.mjs)
  thumb: '/course_img/dlrmp-card.webp',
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
    gate: t.gate,
  })),
  teachingMethod: {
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
  syllabus: [
    {
      title: 'Clearance I: the Question and a Reproducible Setup',
      theme: 'What makes a computational claim in this field worth reading?',
      topics: [
        'How the programme runs: teams of five, one question, the cross-audit ring, the twelve-week gates',
        'Project environments: Git, lockfiles, Colab GPU sessions and the agent workspace',
        'Automated literature triage across PubMed and OpenAlex',
        'Reading a paper for what it did not do',
      ],
      lab: 'Set up your repository and environment, then run a literature triage on your team’s question and start the evidence matrix.',
      note: `${dlrmpSpine[0].when} are the clearance phase. ${dlrmpSpine[0].detail}`,
      assignment: 'Evidence matrix of 25 papers, with a column for what each one did not do, due Week 2.',
    },
    {
      title: 'Clearance II: Prior Art and the Team Agreement',
      theme: 'Is this question still open, and who is accountable for what?',
      topics: [
        'Prior-art clearance: what counts as closed, crowded, or open',
        'Scoping a question to twelve weeks of compute and five people',
        'The authorship and integrity agreement, signed in Week 1',
        'CRediT workstreams and how they will be assigned in Week 7',
      ],
      lab: 'Write the one-page clearance memo for your team’s question and have it challenged by the adjacent team before the mentor signs it.',
      assignment: 'Signed clearance memo and team authorship agreement.',
    },
    {
      title: 'Representation and Provenance',
      theme: 'What is the object you are actually modelling?',
      topics: [
        'The track’s core data objects and the public sources they come from',
        'Provenance as a deliverable: source, version, conditions, and every filter applied',
        'Deduplication and the identity relationships that will matter at validation time',
        'Data dictionaries that someone outside the team can read',
      ],
      lab: 'Build your team’s curated dataset with a provenance ledger, and record what you excluded and why.',
      note: dlrmpSpine[1].detail,
    },
    {
      title: 'Mechanism and Physics I',
      theme: 'Why would this work, physically?',
      topics: [
        'The structural or physicochemical basis of activity in your track',
        'Preparing systems and structures: what the preparation step quietly decides for you',
        'Reading confidence metrics for what they do and do not support',
        'Positive controls drawn from things already known to work',
      ],
      lab: 'Prepare your systems end to end and reproduce a published result with them before trusting them on anything new.',
    },
    {
      title: 'Mechanism and Physics II: Diagnostics and Failure',
      theme: 'How do you know the calculation did not quietly fail?',
      topics: [
        'Convergence, replicates and the difference between a converged result and a finished job',
        'The track’s standard failure modes, induced on purpose',
        'Checkpointing and monitoring long GPU jobs',
        'What to record so a failure is diagnosable a month later',
      ],
      lab: 'Mandatory troubleshooting drill: break your own run, diagnose it from the logs, fix it, and write the diagnosis into the repository.',
      note: dlrmpSpine[2].detail,
    },
    {
      title: 'Gate 1: The Reproducible Mini-Pipeline',
      theme: 'Can someone else run what you built?',
      topics: [
        'Packaging the week 1–5 work as one end-to-end pipeline',
        'Clean-checkout reruns, lockfiles and pinned data versions',
        'Code review as a research practice, not an engineering ritual',
        'Figures that could be printed, from the first draft onwards',
      ],
      lab: 'Submit your pipeline as a reviewed pull request and rerun a teammate’s from a clean checkout. If it does not run, it does not pass.',
      assignment: 'Gate 1: reproducible mini-pipeline, due end of Week 6. Weeks 7–12 run on it.',
    },
    {
      title: 'Workstreams Open: Generation and Search at Scale',
      theme: 'From everyone doing everything to one person owning something.',
      topics: [
        'CRediT workstream assignment and the cross-audit ring',
        'Scaling the pipeline from a demonstration run to a production one',
        'Search spaces, filters, and keeping what you discarded',
        'Sprint planning against a twelve-week deadline that will not move',
      ],
      lab: 'Launch your workstream’s production run, with the search space and every filter recorded before it starts.',
      note: dlrmpSpine[3].detail,
    },
    {
      title: 'Gate 2: Production Results and Controls',
      theme: 'Results without controls are not results.',
      topics: [
        'Negative, positive and decoy controls appropriate to your track',
        'Convergence reporting and replicate agreement',
        'Effect sizes and uncertainty rather than a single headline number',
        'Writing a result up while it is still fresh enough to question',
      ],
      lab: 'Produce your workstream’s full-scale results with the controls passing, and a convergence report an auditor could check.',
      assignment: 'Gate 2: production results and controls, due end of Week 8.',
    },
    {
      title: 'Honest Evaluation and the Leakage Drill',
      theme: 'Why does performance collapse when you split the data properly?',
      topics: [
        'Identity- or scaffold-clustered splits, and why a random split flatters a small dataset',
        'Nested cross-validation and what a single held-out number hides',
        'Enrichment and ranking metrics rather than raw scores',
        'Reporting the drop honestly instead of the number that got the attention',
      ],
      lab: 'The leakage drill, mandatory in every track: take a model whose headline performance is implausible, split it properly, watch the number fall, and write up why.',
      note: dlrmpSpine[4].detail,
    },
    {
      title: 'Peer Audit and the Safety Gate',
      theme: 'Verify a teammate, then state what you have not shown.',
      topics: [
        'Auditing an adjacent workstream: splits, controls, figures, rerun',
        'Writing an audit that finds a real problem and survives being wrong',
        'The track’s safety gate: liabilities, cross-reactivity, and in-silico limits',
        'Dual-use and responsible-disclosure review before anything is posted',
      ],
      lab: 'Audit the adjacent workstream in your team and rerun it yourself, then complete your track’s safety gate with the mentor.',
      note: `${dlrmpSpine[5].detail} ${dlrmpTracks.map((t) => `${t.title}: ${t.gate}`).join(' ')}`,
      assignment: 'Written peer audit, due end of Week 10. The Week 10 contribution scorecard is scored and shown to the whole team.',
    },
    {
      title: 'Manuscript: Drafting and Internal Review',
      theme: 'Writing the paper the result actually supports.',
      topics: [
        'Structuring a computational paper: what belongs in methods and what is a claim',
        'Publication-grade figures and statistical tables',
        'Internal review as hostile review, run by the adjacent team',
        'Limitations written by the people who know where the bodies are',
      ],
      lab: 'Draft your sections, tables and figures, then answer the internal review in writing.',
      assignment: 'Manuscript contribution and your written response to the internal review.',
    },
    {
      title: 'Gate 3: Preprint, Archive, Submission and Demo Day',
      theme: 'Shipping it, and standing behind it afterwards.',
      topics: [
        'Final clean-checkout rerun and the Zenodo archive',
        'Preprint posting and journal selection',
        'Author order from the Week 10 scorecard, and what happens if you did not qualify',
        'The validation plan: ranked candidates, assays, controls, cost, turnaround and the falsifying result',
        'What you owe reviewers after submission',
      ],
      lab: 'Write your team\u2019s wet-lab validation plan, then post the preprint, archive the repository with a DOI, submit to the journal, and present your own part of the work at the public demo day.',
      note: dlrmpSpine[6].detail,
      assignment: 'Gate 3: a posted preprint, a journal submission receipt, an archived repository with a DOI, a wet-lab validation plan, and a demo day presentation.',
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
