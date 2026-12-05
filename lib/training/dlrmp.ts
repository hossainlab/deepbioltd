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
 * in lib/training/courses.ts, which is what links it to /training/dlrmp/.
 */

import type { CourseAssessment, AuthorshipPolicy } from './courses'

export const DLRMP = {
  name: 'Dry-Lab Research Mentorship Program',
  short: 'DLRMP',
  slug: 'dlrmp',
  path: '/training/dlrmp/',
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
  /** The team questions, short form. Absent until the cohort's questions are cleared. */
  teams?: string[]
  /** The track's projects: one research team takes one project. */
  projects?: { title: string; objective: string }[]
  /** The track-specific tools and methods used in Weeks 3 to 7. */
  tools?: string[]
  /** What this track's safety gate is about, once it is defined. */
  gate?: string
}

export const dlrmpTracks: DlrmpTrack[] = [
  {
    title: 'Structural Biology & Proteomics',
    tools: ['Protein language models (ESM-2)', 'AlphaFold', 'Foldseek 3D search', 'Mol* 3D Viewer', 'Boltz-2 co-folding', 'OpenMM membrane molecular dynamics', 'PyMOL'],
    focus:
      'Protein structure prediction and validation, complex and interface modelling, structural similarity search, and atomistic simulation.',
    projects: [
      {
        title: 'Discovering Hidden Antimicrobial Peptides Using 3D Protein Structures',
        objective:
          'Sequence search misses antimicrobial peptides whose sequences have diverged while their 3D shape stayed the same. Scholars will combine protein language models, structure prediction, structural similarity search and gene-cluster context to find candidates in underexplored microbial genomes. Each candidate is then screened for predicted haemolysis and host-cell toxicity, and for similarity to human proteins. Candidates leave the project as computational hypotheses with an evidence case, not as validated antimicrobials.',
      },
      {
        title: 'Designing Cyclic Antimicrobial Peptides to Overcome Drug-Resistant Bacterial Membranes',
        objective:
          'Drug-resistant bacteria survive peptide attack partly by modifying their outer membrane so that it carries less negative charge, which weakens peptide binding. Scholars will design cyclic peptides intended to bind and disrupt these modified membranes. The designs are tested by 3D target modelling and atomistic molecular dynamics simulation across wild-type and modified membranes, with a mammalian membrane as a control, alongside predicted protease resistance and toxicity. Simulation reports predicted binding and membrane disruption; it does not measure antimicrobial activity, potency or safety.',
      },
    ],
  },
  {
    title: 'Chemistry & Cheminformatics',
    tools: ['RDKit descriptors and PAINS filtering', 'pH 7.4 ionization', 'Boltz-2 co-folding vs. smina/Vina docking', 'ligand strain', 'OpenMM MD', 'retrosynthesis', 'scaffold-split QSAR and MMPA'],
    focus:
      'Molecular representation, protein-ligand prediction, docking and virtual screening, and activity and liability models built on curated assay data.',
    projects: [
      {
        title: 'Testing AI Protein\u2013Ligand Co-Folding Against Classical Docking for Antiviral Drug Discovery',
        objective:
          'AI co-folding tools predict protein\u2013ligand complexes directly from sequence, but they have not been systematically benchmarked against docking on flexible viral targets, where the binding site moves. Scholars will benchmark co-folding against classical docking on one viral enzyme with a mobile active site, using the same prepared structures and scoring protocol for both. Promising candidates are then optimised in silico under synthetic-accessibility constraints, and the predicted poses are tested by molecular dynamics to see whether they hold or drift. The project reports predicted poses and their simulated stability; it does not measure binding affinity or antiviral activity.',
      },
      {
        title: 'Predicting Drug Safety and Potency Trade-Offs with Machine Learning',
        objective:
          'A small chemical change that raises potency often brings a liability with it: hERG inhibition and cardiac risk, inhibition of liver CYP enzymes, or poor solubility. Scholars will curate experimental assay data with its sources and conditions recorded, then train models that predict potency and these liabilities together. Validation uses scaffold-aware splits, so reported performance is not inflated by near-duplicate molecules between train and test. The models yield candidate design rules, each stated as a hypothesis with the data behind it, not as an established safety profile.',
      },
    ],
  },
  {
    title: 'Genomics & Functional Regulation',
    tools: ['AlphaGenome variant impact and saturation mutagenesis', 'ClinVar', 'gnomAD ancestry stratification', 'Ensembl VEP', 'ENCODE cCREs', 'GTEx eQTLs', 'JASPAR/UniBind TF motifs', 'Open Targets'],
    focus:
      'Regulatory sequence models, chromatin and expression data, and the functional interpretation of non-coding variation.',
    projects: [
      {
        title: 'Mapping Hidden Non-Coding DNA Variants That Affect Drug Response Across Populations',
        objective:
          'Clinical genetic tests read protein-coding mutations and largely skip the non-coding regions that control when drug-metabolising genes are switched on. Those regions are least well characterised in populations that reference panels underrepresent. Scholars will combine regulatory sequence models, chromatin accessibility maps and tissue expression data to prioritise non-coding variants that may influence drug response and toxicity. Each prioritised variant is a computational hypothesis for functional follow-up, not a basis for dosing, prescribing or clinical interpretation.',
      },
      {
        title: 'Identifying Non-Coding Genetic Modifiers of Disease Severity in Inherited Blood Disorders',
        objective:
          'Patients who carry the same causal mutation in an inherited blood disorder can differ widely in severity, and part of that difference is explained by regulatory DNA near the affected locus. Scholars will combine regulatory sequence models, enhancer maps and transcription-factor binding analysis to prioritise candidate regions associated with severity. The same pipeline is applied to variants of uncertain significance, the clinically unresolved cases, to rank which are worth functional testing. The project outputs ranked hypotheses; it does not reclassify any clinical variant or predict an individual patient\u2019s course.',
      },
    ],
  },
  {
    title: 'Mass Spectrometry & Metabolomics',
    tools: ['MS2 preprocessing', 'adduct-mass conversion', 'neutral-loss mining', 'GNPS and MoNA spectral library search', 'SIRIUS formula ranking', 'MetFrag', 'MAGMa substructure coverage', 'RDKit validation'],
    focus:
      'Raw spectra to identified compounds: formula assignment, structure elucidation, spectral matching, and the confidence a match actually carries.',
    projects: [
      {
        title: 'Improving Molecular Identification of Complex Adducts and Conjugated Metabolites in Mass Spectrometry',
        objective:
          'Most metabolomics software performs best on simple protonated ions. Biological samples routinely produce salt adducts and conjugated metabolites, which formula-assignment and structure-elucidation tools handle poorly. Scholars will measure where current tools fail on these ions, scoring them against spectra whose answers are already known, then build a neutral-loss-guided workflow that recovers the core structure from the conjugated form. Annotations produced this way remain putative: without an authentic standard and matching retention time, a proposed structure is a ranked hypothesis, not a confirmed identification.',
      },
      {
        title: 'Detecting False-Positive Isomer Matches in Public Mass Spectrometry Libraries',
        objective:
          'Isomers share an exact mass and can fragment almost identically, so spectral matching returns confident identifications that are wrong. Scholars will audit isomer-driven mismatches across the major open MS/MS libraries, defining in advance what counts as an error. Fragment substructure analysis and agreement between independent tools are then combined into a confidence checker, reported with its own false-positive and false-negative rates on held-out spectra. A flag marks a match as unsafe to rely on without orthogonal evidence; it does not declare the library entry incorrect.',
      },
    ],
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
