/**
 * Antimicrobial Peptide Design with AI: Inside a Real Dry-Lab.
 *
 * A 12-week research mentorship, not a lecture course. Learners join one of
 * three research teams of five, each with a dedicated mentor and one prior-art-cleared
 * research question: dark-matter bacteriocin mining from South Asian
 * Aeromonas and estuarine proteomes (Team A), charge-resilient cyclic peptides
 * against phoQ/mcr-1 modified Lipid A membranes (Team B), and condition-aware
 * prediction of salt and serum activity retention (Team C).
 *
 * Weeks 1-6 every learner runs and debugs every step of the pipeline.
 * Weeks 7-12 each learner owns one CRediT workstream and cross-audits an
 * adjacent teammate's, ending in a preprint and a journal submission.
 *
 * The work is entirely computational. Candidates leave the course as
 * hypotheses with an evidence case, never as validated antimicrobials.
 *
 * Source blueprint: amp_project_course_blueprint.md. All references checked
 * against PubMed and Crossref.
 */

import type { Course, Reading } from './courses'

const r = (title: string, href: string): Reading => ({ title, href })

export const ampDesignDryLab: Course = {
  slug: 'antimicrobial-peptide-design-with-ai',
  title: 'Antimicrobial Peptide Design with AI: Inside a Real Dry-Lab',
  level: 'Advanced',
  audience:
    'Final-year BSc, MSc, MPharm and early PhD students, and research staff, in biotechnology, genetic engineering, pharmacy, microbiology, biochemistry or bioinformatics, who want to produce a publishable computational study rather than attend another workshop.',
  format:
    'Twelve weeks: two live hands-on lab sessions a week of two hours, one live troubleshooting clinic of ninety minutes, and asynchronous GitHub sprint review. About 66 live contact hours. Learners work in research teams of five with one dedicated mentor.',
  weeks: 12,
  summary:
    'Join a dry-lab research team of five, take one prior-art-cleared antimicrobial peptide question from data to manuscript in twelve weeks, and earn authorship by the work you can show.',
  overview: [
    'Antimicrobial resistance is already a clinical problem in Bangladesh: carbapenem and colistin co-resistance has been reported in Gram-negative bacilli in Rangamati, and a sixth of Klebsiella pneumoniae isolates characterised in Dhaka were pan-drug resistant. Peptides are one of the few classes with a mechanism that resistance has not yet caught up with, and the computational work that narrows them down needs no reagents, no cold chain and no import licence. It needs people who can run a pipeline and defend the result.',
    'This course is that training, run as a research group rather than a classroom. Three research teams of five learners each take one question that has been checked against the published literature and found open, and work it for twelve weeks with a dedicated mentor. Team A mines bacteriocin dark matter from newly released South Asian Aeromonas and estuarine commensal proteomes with protein language models, operon context and Foldseek. Team B designs charge-resilient cyclic peptides and simulates them across wild-type, L-Ara4N-modified and pEtN-modified Lipid A membranes alongside a mammalian control. Team C builds PhysioAMP, a condition-aware model of the salt and serum activity loss that killed clinical candidates such as pexiganan and that current benchmarks ignore.',
    'The first half is deliberately uncomfortable. Every learner runs every step themselves and fixes real failures: exploded molecular dynamics constraints, GPU out-of-memory errors, and a deliberately leaky model whose 0.96 AUROC collapses to 0.74 once sequences are clustered properly. The second half is production. Each learner owns one contribution area, audits a teammate\'s, and the team closes with a preprint, an open repository with a Zenodo record, and a journal submission. Authorship is earned against the ICMJE criteria and a published scorecard; it is never a product of the fee.',
  ],
  prerequisites:
    'Working Python, comfort with the command line and Git, and a background in molecular biology, microbiology, pharmacy or chemistry. A short self-paced bootpack on Python, Colab, Git and the agent workspace is sent ten days before Week 1, with a fifteen-minute diagnostic used to balance each team between stronger coders and stronger experimentalists. Access to a laptop and a stable connection is required; GPU compute is provided.',
  // 4:3 crop of course_img/antimicrobial peptides.jpg (scripts/gen-thumbs.mjs)
  thumb: '/course_img/antimicrobial-peptide-design-card.webp',
  tools: [
    'Python',
    'Google Colab',
    'ESM-2',
    'AlphaFold DB',
    'Boltz-2',
    'Foldseek',
    'MMseqs2',
    'CHARMM-GUI',
    'OpenMM',
    'GROMACS',
    'RDKit',
    'PyMOL',
    'GitHub',
    'Zenodo',
  ],
  teachingMethod: {
    lead: 'The course runs on a dry-lab cycle, repeated every week and scaled up after Week 6.',
    steps: [
      {
        label: 'Run it yourself',
        icon: 'code',
        text: 'Every learner executes each pipeline step on their own machine or GPU session. Watching a demonstration does not count as having run it.',
      },
      {
        label: 'Break it and fix it',
        icon: 'concept',
        text: 'Each week carries a mandatory troubleshooting drill built from a real failure, fixed live in the clinic with the mentor and logged in your repository.',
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
    { role: 'Lead instructor and principal investigator', name: 'Md. Jubayer Hossain' },
    { role: 'Research team mentor', name: 'Muhibullah Shahjahan' },
    { role: 'Research team mentor', name: 'Musab Shahriar' },
    { role: 'Research team mentor', name: 'Sheikh Naem Islam Abhi' },
  ],
  objectives: [
    'Read the current antimicrobial peptide literature well enough to tell an open question from a crowded one, and run a prior-art clearance check before committing to a project.',
    'Curate peptide and proteome datasets from DBAASP, DRAMP, APD3, UniProt and NCBI, recording provenance, assay conditions and every filter applied.',
    'Compute and interpret the physicochemical basis of peptide activity: net charge at physiological pH, hydrophobic moment, amphipathicity, and protease cleavage susceptibility.',
    'Mine remote-homology candidates with protein language models and MMseqs2, and corroborate them with operon context and Foldseek structural matches.',
    'Predict and inspect peptide and complex structures with AlphaFold, ESMFold and Boltz-2, reading pLDDT and ipTM for what they do and do not support.',
    'Build membrane systems and run, diagnose and analyse all-atom molecular dynamics simulations, including insertion depth, order parameters and free-energy estimates.',
    'Train leakage-free predictive models with identity-based clustering, nested cross-validation and explicit negative controls, and explain why a naive split overstates performance.',
    'Apply safety gating: hemolysis and cytotoxicity prediction, host-proteome cross-reactivity, and the limits of in-silico toxicity consensus.',
    'Produce a reproducible repository that reruns on a clean machine, archived with a Zenodo DOI.',
    'Draft, critique and submit a manuscript to a peer-reviewed journal, and account for your own contribution under the CRediT taxonomy.',
  ],
  syllabus: [
    {
      title: 'Peptides, Resistance and a Reproducible Setup',
      theme: 'What makes a computational peptide claim worth reading?',
      topics: [
        'Antimicrobial peptides and bacteriocins: sources, mechanisms, and why most clinical candidates failed',
        'Antimicrobial resistance in Bangladesh: carbapenem and colistin co-resistance in Gram-negative bacilli',
        'The peptide databases: DBAASP, DRAMP, APD3, AMPSphere, and what each one actually records',
        'Project environments: Git, uv, Colab GPU sessions, and the agent workspace',
        'Automated literature triage across PubMed and OpenAlex',
      ],
      lab: 'Set up your repository and environment, then run a literature triage on your team’s question and build a 25-paper evidence matrix with a column for what each paper did not do.',
      readings: [
        r('Mining human microbiomes reveals an untapped source of peptide antibiotics (Torres et al., Cell, 2024)', 'https://doi.org/10.1016/j.cell.2024.07.027'),
        r('Discovery of antimicrobial peptides in the global microbiome with machine learning (AMPSphere, Cell, 2024)', 'https://doi.org/10.1016/j.cell.2024.05.013'),
        r('Co-occurrence and genetic basis of carbapenem and colistin resistance in Gram-negative bacilli, Bangladesh (2026)', 'https://doi.org/10.1016/j.meegid.2026.105964'),
        r('DBAASP: database of antimicrobial activity and structure of peptides', 'https://dbaasp.org/'),
      ],
      questions: [
        'A paper reports 0.99 AUROC for distinguishing antimicrobial from non-antimicrobial peptides. What would you need to see before believing it?',
        'Which of the gaps in your evidence matrix could a dry lab close, and which genuinely need a bench?',
      ],
      assignment: 'Evidence matrix and a one-page prior-art clearance memo for your team’s question, due Week 2.',
    },
    {
      title: 'The Physicochemistry of Killing a Membrane',
      theme: 'Why does one cationic helix work and its near neighbour not?',
      topics: [
        'Net charge at pH 7.4, and what C-terminal amidation changes',
        'Eisenberg hydrophobic moment, helical wheels and amphipathicity',
        'The Boman index and membrane-binding heuristics, and their limits',
        'Protease cleavage maps: trypsin, chymotrypsin and serum stability',
        'Cyclisation, disulfide bridges and D-amino acids in RDKit',
      ],
      lab: 'Write a peptide profiling script that takes a FASTA file and returns charge, hydrophobic moment, helical wheel, predicted cleavage sites and RDKit descriptors, then run it over a curated active and inactive set and see which properties separate them.',
      readings: [
        r('Unlocking the specificity of antimicrobial peptide interactions for membrane-targeted therapies (CSBJ, 2024)', 'https://doi.org/10.1016/j.csbj.2024.04.022'),
        r('PyAMPA: a high-throughput prediction and optimization tool for antimicrobial peptides (mSystems, 2024)', 'https://doi.org/10.1128/msystems.01358-23'),
        r('APD3: the Antimicrobial Peptide Database', 'https://aps.unmc.edu/'),
      ],
      questions: [
        'Amidating the C-terminus shifts net charge by one. Why does that change predicted activity more than it changes mass?',
        'Your descriptors separate actives from inactives on this dataset. What would convince you that is biology and not curation artefact?',
      ],
    },
    {
      title: 'Mining Sequence Space and Proving Novelty',
      theme: 'Is this candidate new, or only new to you?',
      topics: [
        'Protein language model annotation and embeddings for unreviewed proteomes',
        'MMseqs2 and BLAST against Swiss-Prot, DRAMP, DBAASP and patent sequence sets',
        'Short-sequence search pitfalls: E-values, PAM30, word size and low-complexity bias',
        'InterPro domains and Clustal Omega alignments',
        'Genomic neighbourhood: ABC transporters, immunity genes, radical-SAM enzymes and regulators within ten kilobases',
      ],
      lab: 'Mine a starter proteome, filter candidates for novelty below 30 percent identity, then map the operon context of five hits and argue which ones look like genuine bacteriocin loci.',
      readings: [
        r('IIBacFinder: systematically identifying bacteriocins in the human gut microbiome (Cell Genomics, 2025)', 'https://doi.org/10.1016/j.xgen.2025.100983'),
        r('Aeromonas in South Asia: genomic insights into an environmental pathogen and reservoir of antimicrobial resistance (Nature Communications, 2026)', 'https://doi.org/10.1038/s41467-026-68712-w'),
        r('MMseqs2 enables sensitive protein sequence searching for the analysis of massive data sets (Nature Biotechnology, 2017)', 'https://doi.org/10.1038/nbt.3988'),
      ],
      questions: [
        'No significant hits came back for a 22-residue cationic peptide. Which is more likely: genuine novelty, or a search that cannot resolve sequences this short?',
        'What does an immunity gene next to your candidate add that the sequence alone cannot?',
      ],
      assignment: 'Novelty and operon dossier for five candidates, with the exact search parameters, due Week 4.',
    },
    {
      title: 'Structure as Evidence',
      theme: 'What does a predicted fold actually license you to claim?',
      topics: [
        'AlphaFold DB, ColabFold and ESMFold for peptides and small proteins',
        'Reading pLDDT, PAE and ipTM; why low confidence is sometimes the right answer',
        'Foldseek: remote structural homology where sequence search fails',
        'Disordered linear peptides versus misfolded globular predictions',
        'Inspecting and annotating structures in a 3D viewer',
      ],
      lab: 'Predict structures for your candidate set, run Foldseek against solved bacteriocins and RiPPs, and sort hits into convincing, ambiguous and artefactual with a written reason for each.',
      readings: [
        r('Highly accurate protein structure prediction with AlphaFold (Nature, 2021)', 'https://doi.org/10.1038/s41586-021-03819-2'),
        r('Fast and accurate protein structure search with Foldseek (Nature Biotechnology, 2023)', 'https://doi.org/10.1038/s41587-023-01773-0'),
        r('Predicting antimicrobial peptides using ESMFold-predicted structures and ESM-2 features (JCIM, 2024)', 'https://doi.org/10.1021/acs.jcim.3c02061'),
      ],
      questions: [
        'A linear peptide predicts at pLDDT 45 in water but is known to be helical in membranes. Is the prediction wrong?',
        'Foldseek returns a TM-score of 0.55 at 18 percent sequence identity. What hypothesis does that support, and what does it not?',
      ],
    },
    {
      title: 'Co-Folding and Building a Membrane',
      theme: 'Putting the peptide where it has to work',
      topics: [
        'Boltz-2 and AlphaFold 3 co-folding against envelope targets such as LptB2FGC and LolCDE',
        'Lipid A chemistry: L-Ara4N and pEtN modification, and how phoQ and mcr-1 neutralise surface charge',
        'Building bacterial and mammalian bilayers in CHARMM-GUI',
        'Energy minimisation, NVT and NPT equilibration in OpenMM and GROMACS',
        'Protonation states, constraints and periodic boundary artefacts',
      ],
      lab: 'Live molecular dynamics rescue: start from four deliberately broken systems with constraint failures, steric clashes, a box too small and mis-assigned histidine protonation, diagnose each, and bring one peptide–membrane system to a stable 10 nanosecond trajectory.',
      readings: [
        r('The antibiotic darobactin mimics a beta-strand to inhibit outer membrane insertase (Nature, 2021)', 'https://doi.org/10.1038/s41586-021-03455-w'),
        r('Computational identification of a systemic antibiotic for Gram-negative bacteria (Nature Microbiology, 2022)', 'https://doi.org/10.1038/s41564-022-01227-4'),
        r('CHARMM-GUI Membrane Builder', 'https://charmm-gui.org/?doc=input/membrane.bilayer'),
      ],
      questions: [
        'Your simulation exploded in the first picosecond. List three causes you can distinguish from the log alone.',
        'Why is a mammalian bilayer a control and not an afterthought?',
      ],
    },
    {
      title: 'Modelling Without Fooling Yourself',
      theme: 'How data leakage manufactures a result',
      topics: [
        'ESM-2 embeddings and structural surface descriptors as features',
        'Identity clustering with MMseqs2 and CD-HIT, and temporal holdouts',
        'Nested cross-validation, bootstrap confidence intervals and calibration',
        'Multi-objective targets: potency, hemolysis, stability and spectrum',
        'SHAP attribution, and the difference between an explanation and a cause',
      ],
      lab: 'Live leakage audit: train a naive random-split model that reports about 0.96 AUROC, re-split at 40 percent identity and watch it fall to roughly 0.74, then rebuild the pipeline with group-stratified nested cross-validation and report the honest number.',
      readings: [
        r('Retrospective benchmark of quantitative antimicrobial peptide activity prediction tools (Small Methods, 2026)', 'https://doi.org/10.1002/smtd.71137'),
        r('Pepxml: ESM-2 based extreme multilabel classification of pathogen-targeted antimicrobial peptides (Briefings in Bioinformatics, 2025)', 'https://doi.org/10.1093/bib/bbaf548'),
        r('Comprehensive assessment of BERT-based methods for predicting antimicrobial peptides (JCIM, 2024)', 'https://doi.org/10.1021/acs.jcim.4c00507'),
      ],
      questions: [
        'Which of the two AUROC numbers would you put in an abstract, and how would you justify it to a reviewer who prefers the other?',
        'A published tool does not ship its splits. What can you still conclude from its reported performance?',
      ],
      assignment: 'Gate 1: an end-to-end mini-pipeline as a reviewed pull request that runs from raw data to result on a clean checkout, with its troubleshooting log.',
    },
    {
      title: 'Production Sprint I: Data at Full Scale',
      theme: 'The dataset you will have to defend',
      topics: [
        'Team A: full-scale mining of South Asian Aeromonas and estuarine commensal proteomes with operon mapping',
        'Team B: generating a focused cyclic and amphipathic design library, and co-folding against LptB2FGC and LolCDE',
        'Team C: curating paired broth and salt or serum MIC records with protease half-lives, ionic strength and serum percentage recorded explicitly',
        'Versioning and freezing a dataset so results stay traceable',
        'Batch API throttling, corrupted structure files and unit conversion errors at scale',
      ],
      lab: 'Run your team’s full-scale data stage, freeze it as version 1.0 with a written data dictionary, and produce the candidate funnel table showing how many entries each filter removed.',
      readings: [
        r('AMPSphere: discovery of antimicrobial peptides in the global microbiome (Cell, 2024)', 'https://doi.org/10.1016/j.cell.2024.05.013'),
        r('FAIR Guiding Principles for scientific data management and stewardship (Scientific Data, 2016)', 'https://doi.org/10.1038/sdata.2016.18'),
      ],
      questions: [
        'Your funnel removes 94 percent of entries at one step. Is that a good filter or a bug?',
        'Two sources report the same peptide with different MIC units. How do you record the disagreement rather than hide it?',
      ],
    },
    {
      title: 'Production Sprint II: Heavy Compute',
      theme: 'Long jobs, and the controls that make them mean something',
      topics: [
        'Team A: structure prediction, Foldseek and co-folding across the top candidates',
        'Team B: production membrane simulations in replicate across wild-type, L-Ara4N, pEtN and mammalian bilayers, with a positive and a scrambled control',
        'Team C: the full condition-aware model matrix, from gradient boosting to language model embeddings and structural descriptors',
        'Checkpointing, restart automation and monitoring long GPU jobs',
        'Convergence diagnostics: block averaging, RMSF and principal component analysis',
      ],
      lab: 'Launch and shepherd your team’s production runs, then report convergence and control results before touching any interpretation.',
      readings: [
        r('Membrane-MaSIF: mechanism-guided antimicrobial peptide design through membrane-surface fingerprinting (JCIM, 2026)', 'https://doi.org/10.1021/acs.jcim.6c02664'),
        r('Best practices for quantification of uncertainty and sampling quality in molecular simulations (LiveCoMS, 2018)', 'https://doi.org/10.33011/livecoms.1.1.5067'),
      ],
      questions: [
        'Your positive control fails on the modified membrane, as expected. Why does that make your lead result stronger rather than weaker?',
        'Three replicates disagree. When is that signal and when is it insufficient sampling?',
      ],
      assignment: 'Gate 2: complete raw results with passing negative and decoy controls, and a convergence report.',
    },
    {
      title: 'Safety, Selectivity and Statistics',
      theme: 'What would stop this candidate from ever reaching a bench?',
      topics: [
        'Hemolysis and cytotoxicity prediction, and the spread between tools',
        'Host-proteome cross-reactivity and off-target search',
        'Renal and systemic toxicity risk for cationic peptides',
        'Significance testing for small candidate sets: bootstrap intervals, Mann–Whitney U and multiple comparison correction',
        'Ablation and sensitivity analysis: which component is actually carrying the result',
      ],
      lab: 'Gate your leads through the full safety panel, run the statistical tests and ablations, and produce the final lead table or benchmark leaderboard with uncertainty attached to every number.',
      readings: [
        r('Interactions between antimicrobial peptides and targets responsible for their nephrotoxic action (Current Drug Safety, 2024)', 'https://doi.org/10.2174/1574886318666230905100924'),
        r('PepZOO: directed evolution of antimicrobial peptides using multi-objective zeroth-order optimization (Briefings in Bioinformatics, 2024)', 'https://doi.org/10.1093/bib/bbae715'),
      ],
      questions: [
        'Two toxicity predictors disagree by an order of magnitude on your best lead. What do you report?',
        'Your ablation shows the structural features add almost nothing. Does that change the paper you are writing?',
      ],
    },
    {
      title: 'Figures, Reproducibility and the Clean-Machine Audit',
      theme: 'Can someone else get your result without you in the room?',
      topics: [
        'Multi-panel publication figures: composition, colour-blind-safe palettes, type size and resolution',
        'Rendering structures and trajectories for print',
        'Environment lockfiles, seeds, paths and data availability statements',
        'Archiving with Zenodo and minting a DOI',
        'The contribution scorecard and how author order is decided',
      ],
      lab: 'Rerun the team’s entire repository on a clean machine from the public checkout alone, log every failure, fix them, then build the full figure set and draft the Zenodo record.',
      readings: [
        r('Ten simple rules for reproducible computational research (PLoS Computational Biology, 2013)', 'https://doi.org/10.1371/journal.pcbi.1003285'),
        r('Points of view: colour blindness (Nature Methods, 2011)', 'https://doi.org/10.1038/nmeth.1618'),
        r('CRediT contributor roles taxonomy', 'https://credit.niso.org/'),
      ],
      questions: [
        'The rerun failed on a hardcoded path. How many other such failures do you expect a reviewer to hit?',
        'Looking at your scorecard honestly, which contribution of yours is the one you could defend in a viva?',
      ],
      assignment: 'Complete figure set and supplementary tables, a passing clean-machine audit report, and a draft Zenodo deposition.',
    },
    {
      title: 'Writing It, and Being Reviewed Hard',
      theme: 'The paper is the argument, not the record',
      topics: [
        'Structuring a computational manuscript: what belongs in Results and what belongs in Methods',
        'Reporting standards for machine learning and simulation studies',
        'Writing limitations that disarm rather than invite objections',
        'Journal selection, scope fit and publication costs, including waiver routes',
        'Cover letters, suggested reviewers and submission metadata',
      ],
      lab: 'Draft the full manuscript, then take part in a hostile internal review where another team attacks your paper and you answer in writing, including the question every one of these papers gets: why is there no wet-lab measurement?',
      readings: [
        r('DOME recommendations for supervised machine learning validation in biology (Nature Methods, 2021)', 'https://doi.org/10.1038/s41592-021-01205-4'),
        r('ICMJE recommendations: defining the role of authors and contributors', 'https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html'),
        r('Research4Life: access and publishing waiver programmes', 'https://www.research4life.org/'),
      ],
      questions: [
        'Write the two sentences that state your translational limitation without undermining your own result.',
        'Which objection from the internal review would you have missed on your own, and why?',
      ],
      assignment: 'Submission-ready manuscript draft and a written response to the internal review.',
    },
    {
      title: 'Preprint, Submission and Demo Day',
      theme: 'Putting your name on it',
      topics: [
        'Final citation verification and reference integrity',
        'Preprint posting to bioRxiv or ChemRxiv',
        'Journal formatting, CRediT metadata and data availability declarations',
        'Responsible disclosure and dual-use review before public release',
        'Presenting computational work to a mixed audience',
      ],
      lab: 'Verify every citation, post the preprint, complete the journal submission, and present your team’s work at a public demo day with the evidence, the uncertainty and the next experiment all stated plainly.',
      readings: [
        r('bioRxiv submission guide', 'https://www.biorxiv.org/submit-a-manuscript'),
        r('Dual use research of concern: policy guidance (NIH Office of Science Policy)', 'https://osp.od.nih.gov/policies/dual-use-research-of-concern-and-the-pandemic-pathogen-biosafety/'),
        r('Zenodo: research data and software archiving', 'https://zenodo.org/'),
      ],
      questions: [
        'What is the single wet-lab measurement that would most change your conclusions, and who could run it?',
        'What would you do differently if you started this project again next month?',
      ],
      assignment: 'Gate 3: a posted preprint, a journal submission receipt, an archived repository with a DOI, and a demo day presentation.',
    },
  ],
  competencies: [
    { code: 'A3', how: 'Working one antimicrobial peptide research question to publication depth over twelve weeks, from raw data to submitted manuscript.' },
    { code: 'B3', how: 'Curating peptide, proteome and activity data with recorded provenance, assay conditions and identity-based deduplication.' },
    { code: 'C3', how: 'Producing an open, prior-art-cleared contribution to antimicrobial resistance research rather than a training exercise.' },
    { code: 'D3', how: 'Choosing methods that match the data: identity-clustered validation for small peptide sets, replicate simulation for membrane systems.' },
    { code: 'E3', how: 'Managing team data and code under version control, with lockfiles, a data dictionary and a Zenodo archive.' },
    { code: 'F3', how: 'Using UniProt, NCBI, DBAASP, DRAMP, AlphaFold DB, Foldseek, CHARMM-GUI and the simulation and modelling stack in a connected pipeline.' },
    { code: 'H3', how: 'Writing and debugging the Python that runs mining, modelling, simulation analysis and figure generation.' },
    { code: 'I3', how: 'Running, checkpointing and monitoring long GPU and simulation jobs on cloud compute.' },
    { code: 'J3', how: 'Applying ICMJE and CRediT authorship criteria, conflict-of-interest disclosure, and dual-use review before publication.' },
    { code: 'K3', how: 'Writing a manuscript, answering hostile review in writing, and presenting the work at a public demo day.' },
    { code: 'L3', how: 'Working as a research team of five with a cross-audit ring in which every learner verifies an adjacent workstream.' },
  ],
  assessment: [
    { item: 'Weekly labs and troubleshooting logs', weight: 20, description: 'Each week’s lab run on your own machine, with the drill fixed and the diagnosis written down.', due: 'Weekly, Weeks 1–6' },
    { item: 'Gate 1: reproducible mini-pipeline', weight: 15, description: 'An end-to-end pipeline as a reviewed pull request that runs from a clean checkout.', due: 'Week 6' },
    { item: 'Gate 2: production results and controls', weight: 20, description: 'Your workstream’s full-scale results with passing negative and decoy controls and a convergence report.', due: 'Week 8' },
    { item: 'Peer audit of an adjacent workstream', weight: 15, description: 'A written audit of a teammate’s splits, controls, figures or rerun, with the issues you found and what was done about them.', due: 'Weeks 9–10' },
    { item: 'Manuscript contribution', weight: 20, description: 'Your drafted sections, tables and figures, and your written response to the internal review.', due: 'Weeks 11–12' },
    { item: 'Demo day presentation', weight: 10, description: 'The team presentation, with your own part of the work explained and defended.', due: 'Week 12' },
  ],
  assessmentNote:
    'Assessment and authorship are decided by the same evidence: commits, audits, drafts and reruns. The contribution scorecard that sets author order is reviewed openly in Week 10 and is set out in full under Authorship and Research Integrity below.',
  authorship: {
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
          'Course manuscripts, curated datasets and code are released openly under a permissive licence and archived with a DOI. That openness is the point: it is what the work is worth to you afterwards.',
          'Anything that later becomes commercial, such as proprietary peptide modifications or a downstream discovery pipeline, is ring-fenced under a separate written agreement and is not part of the course.',
        ],
      },
    ],
    closing: [
      'Fees pay for training, mentorship and compute. They do not buy authorship. No one is listed as an author for work they did not do, and no one who did the work is left off.',
    ],
  },
  aiPolicyExtra: [
    'This course is run with AI assistance throughout, for mining, coding, debugging and drafting, and that is part of what you are learning. The standard is unchanged: you must be able to explain, rerun and defend everything submitted under your name, and anything an assistant wrote that reaches the manuscript is your responsibility to verify. Use is disclosed in the submission and in the manuscript.',
    'Every candidate produced here is a computational hypothesis. Nothing in this course demonstrates antimicrobial activity, safety or efficacy, and no result may be described as a validated antimicrobial. Before any public release, every team completes a responsible-disclosure and dual-use review with the mentor and the principal investigator.',
  ],
  resources: [
    { label: 'DBAASP: database of antimicrobial activity and structure of peptides', href: 'https://dbaasp.org/' },
    { label: 'DRAMP: data repository of antimicrobial peptides', href: 'http://dramp.cpu-bioinfor.org/' },
    { label: 'APD3: the Antimicrobial Peptide Database', href: 'https://aps.unmc.edu/' },
    { label: 'AMPSphere: antimicrobial peptides from the global microbiome', href: 'https://ampsphere.big-data-biology.org/' },
    { label: 'AlphaFold Protein Structure Database', href: 'https://alphafold.ebi.ac.uk/' },
    { label: 'Foldseek structural search', href: 'https://search.foldseek.com/' },
    { label: 'CHARMM-GUI Membrane Builder', href: 'https://charmm-gui.org/' },
    { label: 'OpenMM documentation', href: 'https://docs.openmm.org/' },
    { label: 'Living Journal of Computational Molecular Science best practices', href: 'https://livecomsjournal.org/' },
    { label: 'CRediT contributor roles taxonomy', href: 'https://credit.niso.org/' },
    { label: 'ICMJE recommendations on authorship', href: 'https://www.icmje.org/recommendations/' },
    { label: 'Zenodo research archive', href: 'https://zenodo.org/' },
  ],
}
