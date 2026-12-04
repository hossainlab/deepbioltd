/**
 * Small-Molecule Drug Discovery with AI: Train Inside a Real Biotech Dry-Lab.
 *
 * Sister course to the antimicrobial peptide dry-lab (amp-design-dry-lab.ts),
 * on the same model: research teams of five with a dedicated mentor, twelve
 * weeks, one prior-art-checked question each, ending in a preprint and a
 * journal submission with authorship earned against a published scorecard.
 *
 * Team A restores carbapenems by screening for NDM-1 metallo-beta-lactamase
 * inhibitors, which connects to DeepBio's own AMR programme. Team B screens
 * for Leishmania donovani leads, kala-azar being endemic in northern
 * Bangladesh. Team C builds BanglaNP, a curated natural-product set from
 * documented Bangladeshi medicinal plants, with honest activity models on it.
 *
 * Weeks 1-6 every learner runs and debugs every step; Weeks 7-12 each owns one
 * workstream and audits an adjacent one.
 *
 * Everything is computational. A docking score is a hypothesis, never a
 * measured affinity, and the course says so repeatedly on purpose.
 *
 * References checked against Crossref; verify again before each cohort.
 */

import type { Course, Reading } from './courses'

const r = (title: string, href: string): Reading => ({ title, href })

export const smallMoleculeDryLab: Course = {
  slug: 'small-molecule-drug-discovery-with-ai',
  title: 'Small-Molecule Drug Discovery with AI: Train Inside a Real Biotech Dry-Lab',
  level: 'Advanced',
  audience:
    'Final-year BSc, MSc, MPharm and early PhD students, and research staff, in pharmacy, chemistry, biochemistry, microbiology, biotechnology or bioinformatics, who want to produce a publishable computational study rather than attend another workshop.',
  format:
    'Twelve weeks: two live hands-on lab sessions a week of two hours, one live troubleshooting clinic of ninety minutes, and asynchronous GitHub sprint review. About 66 live contact hours. Learners work in research teams of five with one dedicated mentor.',
  weeks: 12,
  summary:
    'Join a dry-lab research team of five, take one small-molecule question from compound data to submitted manuscript in twelve weeks, and earn authorship by the work you can show.',
  overview: [
    'Most computational drug discovery published from under-resourced labs is rejected for the same handful of reasons: a docking score reported as though it were an affinity, no decoys, no applicability domain, a train-test split that puts close analogues on both sides, and a repository that does not run. None of those failures are about money. They are about method, and method can be taught.',
    'This course teaches it as a working group rather than a classroom. Three research teams of five learners each take one question, checked against the published literature first, and work it for twelve weeks with a dedicated mentor. Team A screens for inhibitors of NDM-1, the metallo-beta-lactamase behind carbapenem resistance in Bangladeshi hospitals, where the zinc site defeats ordinary scoring functions and the controls matter more than the hits. Team B works on Leishmania donovani, the parasite behind kala-azar in the northern districts, screening repurposing and natural-product libraries against a validated enzyme target. Team C builds BanglaNP, a curated and standardised set of compounds from documented Bangladeshi medicinal plants, and the honest activity models to go with it, releasing both as a community resource.',
    'The first half is deliberately uncomfortable. Every learner runs every step and fixes real failures: a tautomer that silently changes a molecule\'s charge, a redocking run that cannot reproduce the crystal pose, a model reporting R² of 0.91 that collapses under a scaffold split. The second half is production. Each learner owns one contribution area, audits a teammate\'s, and the team closes with a preprint, an open repository with a DOI, and a journal submission. Authorship is earned against the ICMJE criteria and a published scorecard; it is never a product of the fee.',
  ],
  prerequisites:
    'Working Python, comfort with the command line and Git, and a background in pharmacy, chemistry, biochemistry or a related life science. Organic chemistry to undergraduate level is assumed; molecular modelling experience is not. A short self-paced bootpack on Python, Colab, Git and the agent workspace is sent ten days before Week 1, with a fifteen-minute diagnostic used to balance each team between stronger coders and stronger chemists. GPU and CPU compute are provided.',
  // 4:3 frame of course_img/Small-molecule drug structure.jpeg (scripts/gen-thumbs.mjs)
  thumb: '/course_img/small-molecule-drug-discovery-card.webp',
  tools: [
    'Python',
    'RDKit',
    'ChEMBL',
    'PubChem',
    'BindingDB',
    'Open Targets',
    'PDB',
    'AlphaFold DB',
    'AutoDock Vina',
    'OpenMM',
    'scikit-learn',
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
        text: 'Every learner executes each step on their own machine or compute session. Watching a docking run finish is not the same as having run one.',
      },
      {
        label: 'Break it and fix it',
        icon: 'concept',
        text: 'Each week carries a troubleshooting drill built from a real failure, fixed live in the clinic with the mentor and logged in your repository.',
      },
      {
        label: 'Audit a teammate',
        icon: 'interpret',
        text: 'Every learner verifies the adjacent workstream: curation, controls, splits, figures. Nothing enters the manuscript on one person’s word.',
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
    'Describe how a small-molecule programme moves from target to lead, and where computational evidence genuinely changes a decision.',
    'Standardise and curate compound data: salts, tautomers, protonation states, stereochemistry and duplicate records, with every transformation recorded.',
    'Assemble bioactivity datasets from ChEMBL, PubChem and BindingDB, judging assay comparability before pooling anything.',
    'Select and prepare a protein target from the PDB or AlphaFold, including binding-site definition, protonation and metal-site handling.',
    'Validate a docking protocol with redocking, cross-docking and decoy enrichment before screening anything, and report enrichment rather than raw scores.',
    'Train ligand-based models that survive a scaffold split, with nested cross-validation, an explicit applicability domain and a stated baseline.',
    'Run and analyse molecular dynamics of a protein–ligand complex, and use end-point free-energy estimates with their known limitations stated.',
    'Apply developability and safety filters: PAINS and aggregator alerts, predicted ADMET, selectivity and known-liability substructures.',
    'Produce a reproducible repository that reruns on a clean machine, archived with a DOI.',
    'Draft, defend and submit a manuscript, and account for your own contribution under the CRediT taxonomy.',
  ],
  syllabus: [
    {
      title: 'Molecules as Data, and What a Claim Costs',
      theme: 'Which computational results actually change a decision?',
      topics: [
        'How a small-molecule programme runs, and where computation sits in it',
        'Antimicrobial resistance and neglected disease in Bangladesh: carbapenem resistance and kala-azar',
        'SMILES, InChI and molecular file formats; what each one preserves and loses',
        'First steps in RDKit: parsing, sanitisation and drawing',
        'Project setup: Git, uv, environments and a literature triage',
      ],
      lab: 'Set up your repository and environment, parse a set of approved drugs in RDKit, and run a literature triage on your team’s target that records, for each paper, what it did not do.',
      readings: [
        r('Ten Years with New Delhi Metallo-beta-lactamase-1 (ACS Infectious Diseases, 2019)', 'https://doi.org/10.1021/acsinfecdis.8b00247'),
        r('Leishmaniasis (WHO fact sheet)', 'https://www.who.int/news-room/fact-sheets/detail/leishmaniasis'),
        r('RDKit: open-source cheminformatics', 'https://www.rdkit.org/'),
      ],
      questions: [
        'A paper reports twenty hits by docking alone. What would move it from a list of molecules to a result?',
        'Which of the gaps in your triage could a dry lab close, and which genuinely need an assay?',
      ],
      assignment: 'Evidence matrix and a one-page prior-art memo for your team’s target, due Week 2.',
    },
    {
      title: 'Representations, Descriptors and the Curation Trap',
      theme: 'The same molecule, written four ways, scored four ways',
      topics: [
        'Canonicalisation, salt stripping, charge neutralisation and tautomer standardisation',
        'Protonation at physiological pH, and why it changes everything downstream',
        'Stereochemistry: what the record states and what it merely implies',
        'Descriptors and fingerprints: physicochemical properties, Morgan, pharmacophoric',
        'Chemical space: similarity, diversity and dimensionality reduction',
      ],
      lab: 'Build a standardisation pipeline, run it over a deliberately messy vendor set, and report how many compounds changed formula, charge or identity, and how many collapsed into duplicates.',
      readings: [
        r('An open source chemical structure curation pipeline using RDKit (Journal of Cheminformatics, 2020)', 'https://doi.org/10.1186/s13321-020-00456-1'),
        r('Extended-connectivity fingerprints (JCIM, 2010)', 'https://doi.org/10.1021/ci100050t'),
        r('RDKit Getting Started in Python', 'https://www.rdkit.org/docs/GettingStartedInPython.html'),
      ],
      questions: [
        'Standardisation merged 40 records into 12. Was that a fix or a loss of information?',
        'Two tautomers of your lead have different net charge at pH 7.4. Which one do you dock, and how do you justify it?',
      ],
    },
    {
      title: 'Bioactivity Data and Whether It Can Be Pooled',
      theme: 'Two IC50 values, two assays, one table: when is that fraud?',
      topics: [
        'ChEMBL, PubChem BioAssay and BindingDB: what each record actually certifies',
        'Activity types and comparability: IC50, Ki, Kd, EC50, percentage inhibition',
        'Assay confidence, target assignment and data provenance',
        'Censored values, activity cliffs and duplicate measurements',
        'Building actives, inactives and property-matched decoys',
      ],
      lab: 'Assemble a bioactivity set for your team’s target, document every inclusion rule, and produce a decoy set matched on physicochemical properties but dissimilar in topology.',
      readings: [
        r('The ChEMBL Database in 2023 (Nucleic Acids Research, 2024)', 'https://doi.org/10.1093/nar/gkad1004'),
        r('Directory of Useful Decoys, Enhanced (DUD-E): better ligands and decoys for better benchmarking (Journal of Medicinal Chemistry, 2012)', 'https://doi.org/10.1021/jm300687e'),
        r('Hidden bias in the DUD-E dataset leads to misleading performance of deep learning in structure-based virtual screening (PLOS ONE, 2019)', 'https://doi.org/10.1371/journal.pone.0220113'),
      ],
      questions: [
        'Your set pools IC50 values from nine papers. Name three ways that pooling could manufacture a trend.',
        'If decoys can be told from actives on molecular weight alone, what has your benchmark measured?',
      ],
      assignment: 'Curated activity set with a written data dictionary and the decoy design rationale, due Week 4.',
    },
    {
      title: 'Targets and Structures',
      theme: 'Choosing the structure you will spend ten weeks on',
      topics: [
        'Target evidence: Open Targets, pathway context and genetic support',
        'Reading a PDB entry critically: resolution, B-factors, occupancy, missing loops',
        'Crystallographic waters, cofactors and metal sites',
        'AlphaFold models: where they help and where a holo structure is required',
        'Binding-site definition, protonation and receptor preparation',
      ],
      lab: 'Prepare three candidate structures for your target, including a metal site or an AlphaFold model where relevant, and write the one-page argument for the structure your team will use.',
      readings: [
        r('The Open Targets Platform: supporting systematic drug–target identification and prioritisation (Nucleic Acids Research, 2023)', 'https://doi.org/10.1093/nar/gkac1046'),
        r('Highly accurate protein structure prediction with AlphaFold (Nature, 2021)', 'https://doi.org/10.1038/s41586-021-03819-2'),
        r('RCSB Protein Data Bank', 'https://www.rcsb.org/'),
      ],
      questions: [
        'Your best-resolution structure is missing the loop that closes over the site. Is it still the right choice?',
        'What would an AlphaFold model have to show before you screened against it?',
      ],
    },
    {
      title: 'Docking, and Proving the Protocol First',
      theme: 'A score is not an affinity',
      topics: [
        'How docking scoring functions work, and what they systematically get wrong',
        'Redocking and cross-docking as protocol validation, measured by RMSD',
        'Enrichment metrics: ROC AUC, BEDROC and early enrichment',
        'Metal sites, covalent warheads and other cases where default settings fail',
        'Consensus scoring, rescoring and pose inspection',
      ],
      lab: 'Live docking rescue: redock known ligands into your prepared structure, fix the protocol until poses reproduce within tolerance, run the decoy benchmark, and only then screen. Teams whose enrichment fails redesign rather than proceed.',
      readings: [
        r('AutoDock Vina 1.2.0: new docking methods, expanded force field, and Python bindings (JCIM, 2021)', 'https://doi.org/10.1021/acs.jcim.1c00203'),
        r('A critical assessment of docking programs and scoring functions (Journal of Medicinal Chemistry, 2006)', 'https://doi.org/10.1021/jm050362n'),
        r('Lessons learned in empirical scoring with smina from the CSAR 2011 benchmarking exercise (JCIM, 2013)', 'https://doi.org/10.1021/ci300604z'),
      ],
      questions: [
        'Your redocking RMSD is 3.5 Å. What are you entitled to conclude from any screen run with that protocol?',
        'Two scoring functions rank your top 50 differently. What does agreement between them prove?',
      ],
    },
    {
      title: 'Models That Survive a Scaffold Split',
      theme: 'How analogue bias manufactures a result',
      topics: [
        'Baselines first: what a nearest-neighbour model already achieves',
        'Random, scaffold, cluster and temporal splits, and what each one simulates',
        'Nested cross-validation, calibration and bootstrap confidence intervals',
        'Applicability domain: when a model should decline to predict',
        'Interpretation with SHAP and matched pairs, and its limits',
      ],
      lab: 'Live leakage audit: train a model on a random split that reports about 0.91 R², re-split by scaffold and watch it collapse, then rebuild with nested cross-validation, an applicability domain and a stated baseline, and report the honest number.',
      readings: [
        r('Beware of R²: simple, unambiguous assessment of the prediction accuracy of QSAR and QSPR models (JCIM, 2015)', 'https://doi.org/10.1021/ci500747n'),
        r('MoleculeNet: a benchmark for molecular machine learning (Chemical Science, 2018)', 'https://doi.org/10.1039/C7SC02664A'),
        r('Comparison of descriptor- and fingerprint sets in machine learning models for ADME-Tox targets (Frontiers in Chemistry, 2021)', 'https://doi.org/10.3389/fchem.2021.643215'),
      ],
      questions: [
        'Which number goes in the abstract, and how do you justify it to a reviewer who prefers the other?',
        'Your model refuses to predict for a quarter of the screening library. Is that a weakness?',
      ],
      assignment: 'Gate 1: an end-to-end mini-pipeline as a reviewed pull request that runs from raw data to a validated result on a clean checkout, with its troubleshooting log.',
    },
    {
      title: 'Production Sprint I: Libraries and the Full Screen',
      theme: 'The screening set you will have to defend',
      topics: [
        'Team A: assembling a zinc-binding-aware library and screening against NDM-1',
        'Team B: repurposing and natural-product libraries against the Leishmania donovani target',
        'Team C: curating BanglaNP from documented Bangladeshi medicinal plants, with literature provenance per compound',
        'Library filtering: property ranges, reactive and undesirable substructures, availability',
        'Freezing and versioning a dataset so results stay traceable',
      ],
      lab: 'Run your team’s full-scale screen or curation, freeze it as version 1.0 with a data dictionary, and produce the funnel table showing how many compounds each filter removed and why.',
      readings: [
        r('ZINC20: a free ultralarge-scale chemical database for ligand discovery (JCIM, 2020)', 'https://doi.org/10.1021/acs.jcim.0c00675'),
        r('COCONUT: the COlleCtion of Open NatUral producTs (Journal of Cheminformatics, 2021)', 'https://doi.org/10.1186/s13321-020-00478-9'),
        r('Natural products as sources of new drugs over the nearly four decades from 1981 to 2019 (Journal of Natural Products, 2020)', 'https://doi.org/10.1021/acs.jnatprod.9b01285'),
      ],
      questions: [
        'One filter removes 80 percent of your library. Good filter, or a bug in the substructure query?',
        'A natural product in BanglaNP appears in three papers with three different structures. What do you record?',
      ],
    },
    {
      title: 'Production Sprint II: Dynamics and Free Energy',
      theme: 'Does the pose survive once the protein moves?',
      topics: [
        'Ligand parameterisation and complex setup',
        'Equilibration and production molecular dynamics in OpenMM',
        'Stability analysis: RMSD, contact persistence, hydrogen-bond occupancy',
        'End-point free-energy estimates and their documented failure modes',
        'Convergence, replicates and sampling honesty',
      ],
      lab: 'Simulate your top complexes in replicate with a known binder and an inactive decoy alongside, then report stability and convergence before anyone interprets a ranking.',
      readings: [
        r('OpenMM 8: molecular dynamics simulation with machine learning potentials (Journal of Physical Chemistry B, 2024)', 'https://doi.org/10.1021/acs.jpcb.3c06662'),
        r('The MM/PBSA and MM/GBSA methods to estimate ligand-binding affinities (Expert Opinion on Drug Discovery, 2015)', 'https://doi.org/10.1517/17460441.2015.1032936'),
        r('Best practices for alchemical free energy calculations (LiveCoMS, 2020)', 'https://doi.org/10.33011/livecoms.2.1.18378'),
      ],
      questions: [
        'Your inactive decoy stays bound for the whole trajectory. What does that tell you about your protocol?',
        'Three replicates disagree on the ranking. When is that signal and when is it insufficient sampling?',
      ],
      assignment: 'Gate 2: complete raw results with passing positive and decoy controls, and a convergence report.',
    },
    {
      title: 'Developability, Safety and Statistics',
      theme: 'What would stop this compound from ever reaching an assay?',
      topics: [
        'PAINS, aggregators and frequent hitters: why a beautiful hit is often an artefact',
        'Predicted ADMET: absorption, permeability, metabolic liability, hERG',
        'Selectivity and off-target prediction',
        'Synthetic accessibility and actual availability',
        'Statistics for small hit sets: bootstrap intervals, non-parametric tests, multiple comparisons',
      ],
      lab: 'Gate your hits through the full developability and safety panel, run the statistics and ablations, and produce the final lead table with uncertainty attached to every number and an explicit list of what each number is not.',
      readings: [
        r('New substructure filters for removal of pan assay interference compounds (PAINS) (Journal of Medicinal Chemistry, 2010)', 'https://doi.org/10.1021/jm901137j'),
        r('An aggregation advisor for ligand discovery (Journal of Medicinal Chemistry, 2015)', 'https://doi.org/10.1021/acs.jmedchem.5b00941'),
        r('SwissADME: a free web tool to evaluate pharmacokinetics, drug-likeness and medicinal chemistry friendliness (Scientific Reports, 2017)', 'https://doi.org/10.1038/srep42717'),
      ],
      questions: [
        'Your best-scoring hit carries a PAINS alert. Do you drop it, report it, or test it?',
        'Two ADMET predictors disagree by an order of magnitude. What goes in the table?',
      ],
    },
    {
      title: 'Figures, Reproducibility and the Clean-Machine Audit',
      theme: 'Can someone else get your result without you in the room?',
      topics: [
        'Multi-panel publication figures: composition, colour-blind-safe palettes, type size and resolution',
        'Rendering poses and trajectories honestly, without hiding the parts that disagree',
        'Environment lockfiles, seeds, paths and data availability statements',
        'Archiving with Zenodo and minting a DOI',
        'The contribution scorecard and how author order is decided',
      ],
      lab: 'Rerun the team’s entire repository on a clean machine from the public checkout alone, log every failure, fix them, then build the full figure set and draft the Zenodo record.',
      readings: [
        r('Ten simple rules for reproducible computational research (PLOS Computational Biology, 2013)', 'https://doi.org/10.1371/journal.pcbi.1003285'),
        r('Points of view: colour blindness (Nature Methods, 2011)', 'https://doi.org/10.1038/nmeth.1618'),
        r('CRediT contributor roles taxonomy', 'https://credit.niso.org/'),
      ],
      questions: [
        'The rerun failed on a hardcoded path. How many such failures do you expect a reviewer to hit?',
        'Looking at your scorecard honestly, which contribution of yours could you defend in a viva?',
      ],
      assignment: 'Complete figure set and supplementary tables, a passing clean-machine audit report, and a draft Zenodo deposition.',
    },
    {
      title: 'Writing It, and Being Reviewed Hard',
      theme: 'The paper is the argument, not the record',
      topics: [
        'Structuring a computational chemistry manuscript: what belongs in Results and what in Methods',
        'Reporting standards for docking, simulation and machine learning studies',
        'Writing limitations that disarm rather than invite objections',
        'Journal selection, scope fit and publication costs, including waiver routes',
        'Cover letters, suggested reviewers and submission metadata',
      ],
      lab: 'Draft the full manuscript, then take part in a hostile internal review where another team attacks your paper and you answer in writing, including the question every one of these papers gets: why has none of this been tested in an assay?',
      readings: [
        r('DOME: recommendations for supervised machine learning validation in biology (Nature Methods, 2021)', 'https://doi.org/10.1038/s41592-021-01205-4'),
        r('ICMJE recommendations: defining the role of authors and contributors', 'https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html'),
        r('Research4Life: access and publishing waiver programmes', 'https://www.research4life.org/'),
      ],
      questions: [
        'Write the two sentences stating your translational limitation without undermining your own result.',
        'Which objection from the internal review would you have missed on your own, and why?',
      ],
      assignment: 'Submission-ready manuscript draft and a written response to the internal review.',
    },
    {
      title: 'Preprint, Submission and Demo Day',
      theme: 'Putting your name on it',
      topics: [
        'Final citation verification and reference integrity',
        'Preprint posting to ChemRxiv or bioRxiv',
        'Journal formatting, CRediT metadata and data availability declarations',
        'Finding an experimental collaborator: what a wet lab needs from you to say yes',
        'Presenting computational work to a mixed audience',
      ],
      lab: 'Verify every citation, post the preprint, complete the journal submission, and present your team’s work at a public demo day with the evidence, the uncertainty and the proposed experiment all stated plainly.',
      readings: [
        r('ChemRxiv submission guidelines', 'https://chemrxiv.org/engage/chemrxiv/public-dashboard'),
        r('Zenodo: research data and software archiving', 'https://zenodo.org/'),
        r('Drugs for Neglected Diseases initiative: visceral leishmaniasis', 'https://dndi.org/diseases/visceral-leishmaniasis/'),
      ],
      questions: [
        'What single assay would most change your conclusions, and which lab could run it?',
        'What would you do differently if you started this project again next month?',
      ],
      assignment: 'Gate 3: a posted preprint, a journal submission receipt, an archived repository with a DOI, and a demo day presentation.',
    },
  ],
  competencies: [
    { code: 'A3', how: 'Working one small-molecule discovery question to publication depth over twelve weeks, from compound data to submitted manuscript.' },
    { code: 'B3', how: 'Standardising and curating compound and bioactivity data, with provenance, assay comparability and every transformation recorded.' },
    { code: 'C3', how: 'Producing an open contribution to antimicrobial resistance or neglected-disease research rather than a training exercise.' },
    { code: 'D3', how: 'Matching method to data: scaffold-split validation for small activity sets, replicate simulation for complexes, enrichment rather than raw scores.' },
    { code: 'E3', how: 'Managing team data and code under version control, with lockfiles, a data dictionary and a Zenodo archive.' },
    { code: 'F3', how: 'Using ChEMBL, PubChem, BindingDB, Open Targets, the PDB, AlphaFold DB and the docking and simulation stack in a connected pipeline.' },
    { code: 'G3', how: 'Releasing BanglaNP and the team’s analysis code as resources others can install, query and extend.' },
    { code: 'H3', how: 'Writing and debugging the Python that runs curation, screening, modelling, simulation analysis and figure generation.' },
    { code: 'I3', how: 'Running, checkpointing and monitoring long screening and simulation jobs on shared compute.' },
    { code: 'J3', how: 'Applying ICMJE and CRediT authorship criteria, conflict-of-interest disclosure, and honest reporting of unvalidated computational claims.' },
    { code: 'K3', how: 'Writing a manuscript, answering hostile review in writing, and presenting the work at a public demo day.' },
    { code: 'L3', how: 'Working as a research team of five with a cross-audit ring in which every learner verifies an adjacent workstream.' },
  ],
  assessment: [
    { item: 'Weekly labs and troubleshooting logs', weight: 20, description: 'Each week’s lab run on your own machine, with the drill fixed and the diagnosis written down.', due: 'Weekly, Weeks 1–6' },
    { item: 'Gate 1: reproducible mini-pipeline', weight: 15, description: 'An end-to-end pipeline as a reviewed pull request that runs from a clean checkout, including protocol validation.', due: 'Week 6' },
    { item: 'Gate 2: production results and controls', weight: 20, description: 'Your workstream’s full-scale results with passing positive and decoy controls and a convergence report.', due: 'Week 8' },
    { item: 'Peer audit of an adjacent workstream', weight: 15, description: 'A written audit of a teammate’s curation, controls, splits, figures or rerun, with the issues you found and what was done about them.', due: 'Weeks 9–10' },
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
          'Course manuscripts, curated datasets and code, BanglaNP included, are released openly under a permissive licence and archived with a DOI. That openness is the point: it is what the work is worth to you afterwards.',
          'Anything that later becomes commercial, such as a proprietary series or a downstream discovery pipeline, is ring-fenced under a separate written agreement and is not part of the course.',
        ],
      },
    ],
    closing: [
      'Fees pay for training, mentorship and compute. They do not buy authorship. No one is listed as an author for work they did not do, and no one who did the work is left off.',
    ],
  },
  aiPolicyExtra: [
    'This course is run with AI assistance throughout, for curation, coding, debugging and drafting, and that is part of what you are learning. The standard is unchanged: you must be able to explain, rerun and defend everything submitted under your name, and anything an assistant wrote that reaches the manuscript is your responsibility to verify. Use is disclosed in the submission and in the manuscript.',
    'Every compound identified here is a computational hypothesis. Nothing in this course measures binding, potency, selectivity or safety, and no result may be described as an active, a hit confirmed, or a drug candidate. Predicted activity against a human or pathogen target is never a basis for any therapeutic claim, and no one connected with this course advises on the use of any compound in people or animals.',
  ],
  resources: [
    { label: 'RDKit documentation', href: 'https://www.rdkit.org/docs/' },
    { label: 'ChEMBL', href: 'https://www.ebi.ac.uk/chembl/' },
    { label: 'PubChem', href: 'https://pubchem.ncbi.nlm.nih.gov/' },
    { label: 'BindingDB', href: 'https://www.bindingdb.org/' },
    { label: 'Open Targets Platform', href: 'https://platform.opentargets.org/' },
    { label: 'RCSB Protein Data Bank', href: 'https://www.rcsb.org/' },
    { label: 'AlphaFold Protein Structure Database', href: 'https://alphafold.ebi.ac.uk/' },
    { label: 'AutoDock Vina documentation', href: 'https://autodock-vina.readthedocs.io/' },
    { label: 'OpenMM documentation', href: 'https://docs.openmm.org/' },
    { label: 'TeachOpenCADD: open-source cheminformatics teaching material', href: 'https://projects.volkamerlab.org/teachopencadd/' },
    { label: 'COCONUT: open natural products collection', href: 'https://coconut.naturalproducts.net/' },
    { label: 'CRediT contributor roles taxonomy', href: 'https://credit.niso.org/' },
    { label: 'Zenodo research archive', href: 'https://zenodo.org/' },
  ],
}
