/**
 * The Dry-Lab Research Mentorship Program (DLRMP).
 *
 * DLRMP is the umbrella over DeepBio's twelve-week research mentorships. It is
 * not itself a course: it is the contract every track runs under, and the
 * single place where the terms shared by those tracks are written down.
 *
 * A track is a subject area — antimicrobial peptide design, small-molecule
 * drug discovery — that instantiates the same spine with its own data,
 * methods, questions and safety gate. Tracks differ in science; they do not
 * differ in how teams are formed, how work is audited, how authorship is
 * earned, or what honesty is owed to a computational result.
 *
 * Course files import `dryLabAssessment` and `dryLabAuthorship` from here, so
 * the assessment weights and the authorship scorecard cannot drift apart
 * between tracks. A course joins the programme by setting `program: 'dlrmp'`
 * in lib/training/courses.ts, which is what links it to /training/dry-lab-research-mentorship/.
 */

import type { CourseAssessment, AuthorshipPolicy } from './courses'

export const DLRMP = {
  name: 'Dry-Lab Research Mentorship Program',
  short: 'DLRMP',
  slug: 'dry-lab-research-mentorship',
  path: '/training/dry-lab-research-mentorship/',
  tagline:
    'Twelve weeks inside a working dry lab: a research team of five, one prior-art-cleared question, and a manuscript with your name on it earned by the work you can show.',
} as const

/**
 * What every DLRMP track holds constant. A track that cannot meet all of these
 * does not launch under the programme, and the gate below says what it must
 * bring before it does.
 */
export const dlrmpInvariants: { label: string; value: string }[] = [
  { label: 'Length', value: 'Twelve weeks, about 66 live contact hours.' },
  { label: 'Unit of work', value: 'A research team of five learners with one dedicated mentor, not a class.' },
  { label: 'Teams per cohort', value: 'Three teams per track, so fifteen learners and three independent questions run in parallel.' },
  { label: 'The question', value: 'One per team, checked against the published literature and found open before Week 1, with a written clearance memo.' },
  { label: 'Weeks 1–6', value: 'Every learner runs and debugs every step of the pipeline on their own machine. Watching a demonstration does not count as having run it.' },
  { label: 'Weeks 7–12', value: 'Each learner owns one CRediT workstream and cross-audits an adjacent one. Nothing enters the manuscript on one person’s word.' },
  { label: 'The endpoint', value: 'A preprint, an open repository that reruns on a clean machine and is archived with a Zenodo DOI, and a journal submission.' },
  { label: 'Authorship', value: 'ICMJE criteria and a 100-point contribution scorecard scored openly in Week 10. Fees pay for training, mentorship and compute; they never buy a byline.' },
  { label: 'The honesty rule', value: 'Everything produced is computational. A prediction is a hypothesis with an evidence case, never a measured activity, and every track says so in its own terms.' },
]

/**
 * The seven phases every track works through. The spine is fixed; what fills
 * each phase is the track's science.
 */
export interface SpinePhase {
  /** Where the phase sits in the twelve weeks. */
  when: string
  title: string
  detail: string
  /** How the two live tracks instantiate this phase. */
  examples: string
}

export const dlrmpSpine: SpinePhase[] = [
  {
    when: 'Weeks 1–2',
    title: 'Clearance',
    detail:
      'Before any pipeline is built, the team establishes that the question is open. Automated literature triage, a 25-paper evidence matrix with a column for what each paper did not do, and a one-page prior-art clearance memo the mentor signs off.',
    examples:
      'Peptide track: bacteriocin dark matter and condition-aware activity prediction. Small-molecule track: metallo-beta-lactamase inhibition, Leishmania donovani leads, Bangladeshi natural products.',
  },
  {
    when: 'Weeks 2–3',
    title: 'Representation and provenance',
    detail:
      'The data objects the track works in, curated with a recorded source, the assay conditions behind every number, and every filter applied. Provenance is a deliverable, not a courtesy.',
    examples:
      'Peptide and proteome records from DBAASP, DRAMP, APD3, UniProt and NCBI; compound and bioactivity records from ChEMBL, PubChem and BindingDB, standardised and assay-matched.',
  },
  {
    when: 'Weeks 3–5',
    title: 'Mechanism and physics',
    detail:
      'What makes the claim physically plausible, computed rather than asserted. Learners build the systems themselves, watch them fail, and learn to read the diagnostics.',
    examples:
      'Membrane systems and all-atom molecular dynamics across modified Lipid A; protein structure preparation, docking protocol validation and binding free-energy estimates.',
  },
  {
    when: 'Weeks 4–7',
    title: 'Generation and search',
    detail:
      'Candidates are designed or screened at scale, with the search space, the filters and the discarded fraction all recorded. What was thrown away is part of the result.',
    examples:
      'Protein language model mining with operon context and Foldseek corroboration; large-scale virtual screening with scaffold-aware triage and natural-product libraries.',
  },
  {
    when: 'Weeks 6–9',
    title: 'Honest evaluation',
    detail:
      'Identity- or scaffold-clustered splits, nested cross-validation, explicit negative and decoy controls, enrichment rather than raw scores. Every track runs the leakage drill: a model whose headline performance collapses once the split is done properly, fixed live.',
    examples:
      'A 0.96 AUROC that falls to 0.74 under identity clustering; a docking enrichment that disappears once decoys are property-matched.',
  },
  {
    when: 'Weeks 8–10',
    title: 'Safety gating',
    detail:
      'No candidate leaves the programme without a documented liability review and a statement of what the computation does not establish. Dual-use and responsible-disclosure review with the mentor and the principal investigator before anything is posted.',
    examples:
      'Hemolysis, cytotoxicity and host-proteome cross-reactivity for peptides; ADMET and structural-alert liabilities, and the limits of in-silico toxicity consensus, for small molecules.',
  },
  {
    when: 'Weeks 10–12',
    title: 'Ship',
    detail:
      'A repository that reruns from a clean checkout, publication-grade figures, a preprint, a Zenodo DOI, a journal submission, and a public demo day where each learner defends their own part.',
    examples: 'Identical across tracks. This is the phase the programme exists to reach.',
  },
]

/**
 * What a proposed track must bring before it opens under DLRMP. Kept in code
 * so the bar stays visible rather than becoming folklore.
 */
export const trackGate: string[] = [
  'A named mentor for each of the three teams, with published or submitted work in the track’s area.',
  'Three prior-art-cleared research questions that do not overlap each other, each with a written clearance memo.',
  'A costed compute profile: what each team needs, for how long, and who pays for it.',
  'A named class of target journal, and a preprint server the field actually reads.',
  'A safety gate defined for the track’s own risks, with an explicit statement of what its computational results never establish.',
  'A leakage drill built from a real failure in that field, not a toy example.',
]

/**
 * One track in the programme. `slug` names the standalone course for tracks
 * that have one; a track can run without one, so it is optional.
 */
export interface DlrmpTrack {
  slug?: string
  title: string
  /** What the track's teams work on, in one line. */
  focus: string
  /** The three team questions, short form. */
  teams: string[]
  /** What this track's safety gate is about. */
  gate: string
}

export const dlrmpTracks: DlrmpTrack[] = [
  {
    slug: 'antimicrobial-peptide-design-with-ai',
    title: 'Antimicrobial Peptide Design with AI',
    focus:
      'Peptide antibiotics against resistant Gram-negative pathogens: mining, design and condition-aware prediction, with membrane simulation as the physical check.',
    teams: [
      'Bacteriocin dark matter in South Asian Aeromonas and estuarine commensal proteomes.',
      'Charge-resilient cyclic peptides across wild-type, L-Ara4N- and pEtN-modified Lipid A membranes.',
      'PhysioAMP: condition-aware prediction of salt and serum activity loss that current benchmarks ignore.',
    ],
    gate: 'Hemolysis, cytotoxicity, host-proteome cross-reactivity, and dual-use review before release.',
  },
  {
    slug: 'small-molecule-drug-discovery-with-ai',
    title: 'Small-Molecule Drug Discovery with AI',
    focus:
      'Structure- and ligand-based discovery against resistance and neglected-disease targets, with validated docking protocols and honest activity models.',
    teams: [
      'NDM-1 metallo-beta-lactamase inhibitors to restore carbapenems.',
      'Leishmania donovani leads for kala-azar, endemic in northern Bangladesh.',
      'BanglaNP: a curated natural-product set from documented Bangladeshi medicinal plants, with honest activity models built on it.',
    ],
    gate: 'ADMET and structural-alert liabilities, assay comparability, and no therapeutic claim from a predicted score.',
  },
  {
    title: 'Target Discovery & Systems Biology',
    focus:
      'Deciding what is worth working on before anyone commits a programme: multi-omics evidence integration, network and pathway analysis, and druggability and modality calls that carry their own uncertainty.',
    teams: [
      'Rare disease target triage across seven therapeutic modalities, with calibrated uncertainty and the packaging and delivery constraints that rule modalities out.',
      'Host response networks in dengue and enteric fever: co-expression module discovery and severity-associated hubs in public South Asian cohorts, held to independent-cohort replication.',
      'How much target evidence survives scrutiny: leave-one-datatype-out and publication-bias analysis of association signals in open target-evidence platforms.',
    ],
    gate:
      'Cohort provenance, batch confounding and ancestry representation reviewed before release. An association is not a target and a target is not a drug, and no diagnostic or prognostic claim is made from a retrospective reanalysis.',
  },
]

/** Both DLRMP tracks share one assessment structure; only the wording of three items differs. */
export interface DryLabAssessmentOptions {
  /** Appended to the Gate 1 description, e.g. ', including protocol validation'. */
  gate1Extra?: string
  /** The controls Gate 2 must pass, e.g. 'negative and decoy' or 'positive and decoy'. */
  gate2Controls: string
  /** What the peer audit covers, e.g. 'splits, controls, figures or rerun'. */
  auditScope: string
}

export const dryLabAssessment = ({
  gate1Extra = '',
  gate2Controls,
  auditScope,
}: DryLabAssessmentOptions): CourseAssessment[] => [
  {
    item: 'Weekly labs and troubleshooting logs',
    weight: 20,
    description: 'Each week’s lab run on your own machine, with the drill fixed and the diagnosis written down.',
    due: 'Weekly, Weeks 1–6',
  },
  {
    item: 'Gate 1: reproducible mini-pipeline',
    weight: 15,
    description: `An end-to-end pipeline as a reviewed pull request that runs from a clean checkout${gate1Extra}.`,
    due: 'Week 6',
  },
  {
    item: 'Gate 2: production results and controls',
    weight: 20,
    description: `Your workstream’s full-scale results with passing ${gate2Controls} controls and a convergence report.`,
    due: 'Week 8',
  },
  {
    item: 'Peer audit of an adjacent workstream',
    weight: 15,
    description: `A written audit of a teammate’s ${auditScope}, with the issues you found and what was done about them.`,
    due: 'Weeks 9–10',
  },
  {
    item: 'Manuscript contribution',
    weight: 20,
    description: 'Your drafted sections, tables and figures, and your written response to the internal review.',
    due: 'Weeks 11–12',
  },
  {
    item: 'Demo day presentation',
    weight: 10,
    description: 'The team presentation, with your own part of the work explained and defended.',
    due: 'Week 12',
  },
]

export const dryLabAssessmentNote =
  'Assessment and authorship are decided by the same evidence: commits, audits, drafts and reruns. The contribution scorecard that sets author order is reviewed openly in Week 10 and is set out in full under Authorship and Research Integrity below.'

export interface DryLabAuthorshipOptions {
  /** The open-release item, which names the track's own released datasets. */
  openRelease: string
  /** The commercial carve-out item, naming what would be ring-fenced in this track. */
  commercialCarveOut: string
}

/**
 * The programme's authorship and research integrity agreement, signed by every
 * team in Week 1. Identical across tracks except for the two items that name
 * track-specific datasets and commercial carve-outs.
 */
export const dryLabAuthorship = ({
  openRelease,
  commercialCarveOut,
}: DryLabAuthorshipOptions): AuthorshipPolicy => ({
  lead:
    'Learners on this course co-author a manuscript submitted for peer review, so authorship is governed from Day 1 rather than settled at the end. Every team signs a one-page authorship and integrity agreement in Week 1, and the terms below are those of that agreement. They apply to the principal investigator, the mentors and the learners alike.',
  groups: [
    {
      heading: 'Every author meets all four ICMJE criteria',
      lead: 'There is no gift authorship, no honorary authorship and no authorship by seniority. A name appears on the paper only when all four of these hold:',
      items: [
        'A substantial contribution to the conception or design of the work, or to the acquisition, analysis or interpretation of the data.',
        'Drafting the manuscript or revising it critically for important intellectual content.',
        'Final approval of the version that is submitted.',
        'Agreement to be accountable for the accuracy and integrity of the work, including questions raised after publication.',
      ],
    },
    {
      heading: 'Who takes which position',
      items: [
        'Learners take the leading author positions, first through fifth, ordered by the Week 10 scorecard. The work of the paper is theirs.',
        'The research team mentor is normally the second-to-last author, and is a co-corresponding author when they lead the technical revisions.',
        'The principal investigator is last author and corresponding author, responsible for submission, peer review, and long-term stewardship of the data and code.',
        'Learners are listed with dual affiliation: their own university or department, and DeepBio as a computational research trainee.',
      ],
    },
    {
      heading: 'How author order is decided: the 100-point scorecard',
      lead: 'Scored in Week 10 by the mentor and the principal investigator together, shown to the whole team, and open to challenge before it is fixed:',
      items: [
        '35 points for verifiable commits, code quality, compute executed and troubleshooting logs across Weeks 1–9.',
        '25 points for the rigour of your audit of an adjacent teammate’s workstream, and for reproducing it.',
        '25 points for original manuscript drafting, statistical tables and publication-grade figures in Weeks 10–11.',
        '15 points for meeting sprint deadlines and for how you worked with the rest of the team.',
        'The top one or two scorers, within five points of each other and at or above 85, share first authorship marked as equal contribution. Everyone at or above 70 is ordered by score.',
      ],
    },
    {
      heading: 'If you do not qualify',
      items: [
        'Anyone who withdraws, misses more than a fifth of the milestones, or scores below 70 without verifiable code or writing is named in the acknowledgements instead, with their written permission, and their tasks are absorbed by the rest of the team.',
        'Acknowledgement is not a demotion dressed up: it is the honest description of a contribution that did not meet the ICMJE bar, and it is what protects the authors who did meet it.',
        'Co-authors stay responsible after submission: you answer the reviewers on your own sections, or give written approval for someone else to revise them.',
      ],
    },
    {
      heading: 'Disclosure, conflicts and what stays open',
      items: [
        'Every manuscript discloses that the work was carried out in DeepBio’s computational training programme, and names the principal investigator as founder and the mentors as staff.',
        openRelease,
        commercialCarveOut,
      ],
    },
  ],
  closing: [
    'Fees pay for training, mentorship and compute. They do not buy authorship. No one is listed as an author for work they did not do, and no one who did the work is left off.',
  ],
})
