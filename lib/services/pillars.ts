/**
 * Canonical data for DeepBio's three service pillars.
 *
 * The /services/ index lists ONLY these three pages with no descriptions, and
 * each pillar owns a rich, structured service page at /services/[slug]/.
 */

export interface ServiceModule {
  code: string
  title: string
  summary: string
  items: string[]
}

export interface WorkflowStep {
  label: string
  title: string
  detail: string
}

export interface TechGroup {
  heading: string
  detail: string
  items: string[]
}

export interface CaseStudyItem {
  title: string
  tag: string
  summary: string
  figure: string
  figureAlt: string
  pdf: string
}

export interface ServicePillar {
  slug: string
  title: string
  shortTitle: string
  kicker: string
  /** Key methods/topics shown on the compact index row. */
  highlights: string[]
  /**
   * 4:3 photocard image used on /services/ and as the hero figure on
   * /services/[slug]/. Omitted when the pillar falls back to a line drawing
   * (see glyphSlug).
   */
  thumb?: string
  thumbAlt?: string
  thumbFit?: 'cover' | 'contain'
  /** Research-program slug whose line drawing stands in for a missing thumb. */
  glyphSlug?: string
  subtitle: string
  metaDescription: string
  overview: string[]
  modulesHeading: string
  modulesIntro: string
  modules: ServiceModule[]
  techHeading: string
  techIntro: string
  techGroups: TechGroup[]
  workflowIntro: string
  workflow: WorkflowStep[]
  inputs: string[]
  deliverables: string[]
  caseStudiesHeading?: string
  caseStudiesIntro?: string
  caseStudies: CaseStudyItem[]
  relatedProgram?: {
    title: string
    href: string
    summary: string
  }
  checks: string[]
  limits: string[]
  ctaSubject: string
}

export const servicePillars: ServicePillar[] = [
  {
    slug: 'bioinformatics-analysis-services',
    title: 'Bioinformatics Analysis Services',
    shortTitle: 'Bioinformatics Analysis Services',
    kicker: 'Genomics · Metagenomics · Transcriptomics',
    highlights: ['WGS', 'Metagenomics', 'Bulk & scRNA-Seq', '5 worked reports'],
    thumb: '/images/services/bioinformatics-analysis-card.webp',
    thumbAlt: 'Multi-omics bioinformatics figures showing a clustered heatmap, volcano plot, Venn diagram, and gene interaction network.',
    thumbFit: 'contain',
    subtitle:
      'End-to-end sequencing and multi-omics data analysis — from raw reads to publication-ready figures, statistical tables, and reproducible code.',
    metaDescription:
      'Whole-genome sequencing (WGS), metagenomics, bulk and single-cell RNA-seq, and multi-omics bioinformatics analysis services with worked case studies from DeepBio.',
    overview: [
      'DeepBio delivers rigorous, reproducible bioinformatics analyses across whole-genome sequencing (WGS), metagenomics, bulk and single-cell RNA-seq, spatial transcriptomics, proteomics, and translational genomics. Every analysis is designed around your biological question, experimental design, and statistical power — not pushed through a rigid black-box script.',
      'Whether you need primary read processing from raw FASTQ files or downstream pathway, regulatory network, and clinical risk modelling, you receive both the biological interpretation and the version-controlled pipeline that produced every table and figure.',
    ],
    modulesHeading: 'Core Bioinformatics Services',
    modulesIntro:
      'Modular pipelines covering primary quality control through biological interpretation across sequencing and omics platforms.',
    modules: [
      {
        code: '01',
        title: 'Whole-Genome Sequencing (WGS) Analysis',
        summary:
          'Complete microbial and eukaryotic genome assembly, variant calling, annotation, and comparative genomics.',
        items: [
          'Read QC, adapter trimming, host depletion and coverage diagnostics (Illumina, ONT, PacBio)',
          'Reference alignment and de novo genome assembly with completeness & contamination checks',
          'SNP, indel and structural variant calling, normalisation, and functional variant annotation (VEP/SnpEff)',
          'Antimicrobial resistance (AMR), virulence factor, plasmid and mobile genetic element profiling',
          'Pan-genome comparison, core-genome phylogenetics and outbreak transmission clustering',
        ],
      },
      {
        code: '02',
        title: 'Metagenomics & Microbiome Analysis',
        summary:
          'Taxonomic, functional, and resistome profiling of clinical, environmental, and agricultural microbial communities.',
        items: [
          '16S rRNA / ITS amplicon denoising to ASVs and shotgun metagenomic read classification',
          'Metagenome-assembled genome (MAG) binning, dereplication and quality assessment',
          'Alpha and beta diversity modelling with explicit rarefaction or compositional statistics',
          'Differential abundance testing (ANCOM-BC, ALDEx2, MaAsLin2) across experimental groups',
          'Functional pathway reconstruction and community-level resistome / virulome mapping',
        ],
      },
      {
        code: '03',
        title: 'RNA-Seq & Single-Cell Transcriptomics',
        summary:
          'Differential expression, cell-type annotation, trajectory inference, and spatial tissue mapping.',
        items: [
          'Bulk RNA-seq alignment/quantification, DESeq2 / edgeR differential expression and batch adjustment',
          'Over-representation, GSEA, and gene co-expression network (WGCNA) module-trait analysis',
          'Single-cell RNA-seq QC, doublet removal, multi-sample integration and reference-based cell annotation',
          'Pseudotime trajectory inference, branch-dependent gene discovery and cell–cell ligand–receptor signalling',
          'Spatial transcriptomics (Visium, Xenium) domain segmentation and single-cell spot deconvolution',
        ],
      },
      {
        code: '04',
        title: 'Networks, Genetics, Proteomics & Assay Design',
        summary:
          'Downstream regulatory inference, human genetics, mass-spectrometry proteomics, and clinical/assay analyses.',
        items: [
          'Gene regulatory network (GRN) and transcription-factor regulon activity inference',
          'Polygenic risk scoring (PRS) with ancestry-aware calibration, fine-mapping and Mendelian randomization',
          'Quantitative proteomics differential abundance, missingness-aware normalisation and pathway enrichment',
          'Clinical survival modelling (Kaplan–Meier, log-rank, Cox regression with Schoenfeld residual checks)',
          'Specificity-screened PCR/qPCR primer design with thermodynamic and variant-dropout checks',
        ],
      },
    ],
    techHeading: 'Supported Platforms & Analysis Stack',
    techIntro:
      'Standard, peer-reviewed bioinformatics tools pinned inside reproducible environments so every figure can be audited and rerun.',
    techGroups: [
      {
        heading: 'WGS & Comparative Genomics',
        detail: 'Assembly, variant calling, AMR surveillance and phylogenomics.',
        items: ['FastQC / fastp', 'BWA-MEM2 / minimap2', 'SPAdes / Flye', 'GATK / bcftools', 'AMRFinderPlus / Bakta', 'IQ-TREE'],
      },
      {
        heading: 'Metagenomics & Microbiome',
        detail: 'Amplicon and shotgun community profiling.',
        items: ['QIIME 2 / DADA2', 'Kraken2 / Bracken', 'MetaPhlAn / HUMAnN', 'MEGAHIT / MetaBAT2', 'CheckM2', 'ANCOM-BC / MaAsLin2'],
      },
      {
        heading: 'Transcriptomics & Multi-Omics',
        detail: 'Bulk, single-cell, spatial, proteomics and survival modelling.',
        items: ['STAR / Salmon', 'DESeq2 / edgeR', 'Scanpy / Seurat', 'pySCENIC / WGCNA', 'LIANA / CellChat', 'PLINK / SuSiE / lifelines'],
      },
    ],
    workflowIntro:
      'Every project moves through four transparent checkpoints so data issues are caught early and results match your publication or decision needs.',
    workflow: [
      {
        label: 'Step 01',
        title: 'Data & Design Audit',
        detail:
          'Inspect raw files, sample sheets, replicate balance, reference build, and potential confounders before running downstream tests.',
      },
      {
        label: 'Step 02',
        title: 'QC & Primary Processing',
        detail:
          'Run read filtering, alignment/quantification, assembly, or normalisation with full quality diagnostics shared for sign-off.',
      },
      {
        label: 'Step 03',
        title: 'Statistical & Biological Modelling',
        detail:
          'Execute differential expression, variant prioritization, community comparisons, or network/pathway modelling with sensitivity checks.',
      },
      {
        label: 'Step 04',
        title: 'Report & Reproducible Handover',
        detail:
          'Deliver publication-grade figures, ranked tables, written methods, and the scripts and pinned environment to rerun the full analysis.',
      },
    ],
    inputs: [
      'Raw sequencing reads (FASTQ / BAM) or processed count, intensity, or VCF matrices',
      'Sample metadata sheet (groups, replicates, batches, covariates, clinical endpoints)',
      'Organism, reference genome build, and platform details (Illumina, ONT, PacBio, 10x, Visium, LC-MS)',
      'Your primary biological question and target output (manuscript, thesis, grant figure, or internal decision)',
    ],
    deliverables: [
      'Complete QC report covering read/sample quality, PCA/clustering, and outlier diagnostics',
      'Cleaned, annotated result tables (CSV/TSV/Excel) and processed analysis objects (AnnData, Seurat, VCF, FASTA)',
      'High-resolution, publication-ready figures (SVG/PDF/PNG) with legends and statistical annotations',
      'Written Methods & Interpretation section plus version-controlled scripts and pinned Conda/Docker environment',
    ],
    caseStudiesHeading: 'Case Studies & Worked Reports',
    caseStudiesIntro:
      'Real DeepBio bioinformatics deliverables — each with figures, statistical methods, and a full downloadable PDF report.',
    caseStudies: [
      {
        title: 'Differential expression in MASH versus control liver',
        tag: 'RNA-Seq · DESeq2',
        summary:
          'Negative-binomial differential expression with shrunken fold-change estimates, PCA/dispersion QC, volcano and MA plots, and pathway enrichment.',
        figure: '/case_studies/img/deseq2_qc_volcano_plot.png',
        figureAlt:
          'Volcano plot of differentially expressed genes, log2 fold change against adjusted p-value, with up- and down-regulated genes highlighted.',
        pdf: '/case_studies/pdf/DESeq2 MASH RNA-seq Analysis.pdf',
      },
      {
        title: 'Regulatory network inference across glioblastoma subtypes',
        tag: 'Transcriptomics · GRN',
        summary:
          'Transcription-factor to target network reconstruction and regulon activity scoring separating glioblastoma molecular subtypes.',
        figure: '/case_studies/img/figures_umap_gbm_subtypes.png',
        figureAlt: 'UMAP projection separating glioblastoma molecular subtypes.',
        pdf: '/case_studies/pdf/Gene Regulatory Network Inference.pdf',
      },
      {
        title: 'Cardiometabolic polygenic risk across ancestry groups',
        tag: 'Genomics · PRS',
        summary:
          'Cohort scoring against GWAS catalog weights with variant matching, strand resolution, and ancestry-stratified calibration and discrimination.',
        figure: '/case_studies/img/figures_workflow_abstract.png',
        figureAlt:
          'Workflow schematic running from a reference cohort through catalog weights, variant matching and scoring to per-trait outputs.',
        pdf: '/case_studies/pdf/Cardiometabolic Polygenic Risk Assessment.pdf',
      },
      {
        title: 'Breast cancer survival risk stratification',
        tag: 'Clinical Genomics · Survival',
        summary:
          'Time-to-event modelling with Kaplan–Meier curves, log-rank testing, Cox proportional-hazards regression, and risk-group stratification.',
        figure: '/case_studies/img/figures_km_stratified.png',
        figureAlt: 'Stratified Kaplan-Meier survival curves separating patient risk groups over time.',
        pdf: '/case_studies/pdf/Breast Cancer Survival Risk Stratification.pdf',
      },
      {
        title: 'Optimized PCR primer design for a genomic assay',
        tag: 'Assay Design · Genomics',
        summary:
          'Primer candidate generation under thermodynamic constraints with genome-wide off-target specificity screening and variant-site checks.',
        figure: '/case_studies/img/primer_design.png',
        figureAlt: 'Primer design schematic showing target region and candidate primer placement.',
        pdf: '/case_studies/pdf/Primer Design.pdf',
      },
    ],
    checks: [
      'Sample identity and batch-structure checks (PCA, clustering, depth vs. diversity) before hypothesis testing so mislabelled samples are caught early.',
      'Reference build consistency, model-assumption diagnostics (dispersion, p-value histograms, Schoenfeld residuals), and negative/positive controls where supplied.',
      'Re-execution of every script from raw or curated inputs inside a clean environment prior to delivery.',
    ],
    limits: [
      'Statistical association in sequencing data identifies candidate genes, variants or taxa — it does not prove causal mechanism without experimental validation.',
      '16S amplicon sequencing reliably resolves genus rather than species; species- or strain-level claims require shotgun metagenomics or WGS.',
      'Underpowered designs (e.g., fewer than three biological replicates per group) limit statistical power and are reported honestly rather than over-interpreted.',
    ],
    ctaSubject: 'Bioinformatics Analysis Services enquiry',
  },

  {
    slug: 'molecular-dynamics-simulation-services',
    title: 'Molecular Dynamics Simulation Services',
    shortTitle: 'Molecular Dynamics Simulation Services',
    kicker: 'Atomistic Physics · Conformational Dynamics · Free Energy',
    highlights: ['GROMACS', 'OpenMM', 'CHARMM36m / AMBER', 'RMSD · PCA · MM/GBSA'],
    thumb: '/images/services/molecular-dynamics-card.webp',
    thumbAlt: 'Atomic-level protein ribbon and bound small-molecule ligand inside an electron density mesh.',
    thumbFit: 'cover',
    subtitle:
      'GPU-accelerated molecular dynamics simulations for proteins, protein–ligand complexes, peptides, antibodies, membranes, and nucleic acids.',
    metaDescription:
      'Professional molecular dynamics (MD) simulation services using GROMACS and OpenMM — protein, ligand, peptide, membrane, and antibody dynamics with RMSD, PCA, SASA, and MM-GBSA analysis.',
    overview: [
      'Static crystal structures and docking poses capture a single frozen snapshot. Molecular dynamics (MD) simulation resolves how biomolecules actually move, flex, bind, and respond to mutations, cofactors, pH, and lipid environments at atomic resolution.',
      'DeepBio sets up, runs, and analyses explicit-solvent atomistic simulations using GROMACS and OpenMM with rigorously checked protonation states, modern force fields, and multi-replicate trajectories — delivering quantitative stability, interaction, and binding free energy reports you can cite and reproduce.',
    ],
    modulesHeading: 'Supported Biomolecular Systems',
    modulesIntro:
      'Tailored system preparation, parameterization, and trajectory analysis across six major biomolecular classes.',
    modules: [
      {
        code: '01',
        title: 'Protein & Enzyme MD Simulation',
        summary:
          'Conformational stability, catalytic-loop dynamics, mutation effects, and metalloprotein active sites.',
        items: [
          'Apo vs. holo conformational stability and allosteric pathway mapping',
          'Missense mutation and resistance-variant impact on fold and binding-pocket geometry',
          'Active-site water networks and metal/zinc-centre coordination modelling',
          'pH-dependent protonation state assignment and disulfide-bond preservation',
        ],
      },
      {
        code: '02',
        title: 'Protein–Ligand Complex MD Simulation',
        summary:
          'Post-docking pose stability verification, residence interactions, and binding free energy rescoring.',
        items: [
          'Explicit-solvent MD validation of docked or co-folded small-molecule poses',
          'Ligand parameterization (GAFF2 / CGenFF / OpenFF) with charge and tautomer verification',
          'Hydrogen-bond occupancy, hydrophobic contacts, water bridges, and pocket residence tracking',
          'MM/GBSA and MM/PBSA binding free energy estimation with per-residue decomposition',
        ],
      },
      {
        code: '03',
        title: 'Peptide & Antimicrobial Peptide (AMP) MD',
        summary:
          'Linear and cyclic peptide dynamics in aqueous solution and across bacterial or mammalian membranes.',
        items: [
          'Secondary-structure stability, amphipathicity, and conformational ensemble clustering',
          'Peptide insertion and disruption dynamics on bacterial inner/outer membrane models',
          'Comparative simulations across wild-type, L-Ara4N / pEtN Lipid A–modified, and mammalian bilayers',
          'Cyclic backbone and non-canonical residue parameterization',
        ],
      },
      {
        code: '04',
        title: 'Membrane Protein & Lipid Bilayer MD',
        summary:
          'Realistic membrane embedding via CHARMM-GUI for receptors, channels, and transporters.',
        items: [
          'Symmetric and asymmetric lipid bilayer construction with physiological ion concentrations',
          'GPCR, ion-channel, and efflux-pump transmembrane conformational dynamics',
          'Bilayer thickness, area-per-lipid, order parameters (SCD), and permeation profiles',
          'Multi-stage restrained equilibration ensuring stable membrane packing',
        ],
      },
      {
        code: '05',
        title: 'Antibody & Protein–Protein Complex MD',
        summary:
          'CDR loop dynamics, paratope–epitope interface persistence, and designed-binder verification.',
        items: [
          'Antibody Fv/Fab and nanobody CDR-H3 loop stability and humanization checks',
          'De novo protein binder complex stability and interface contact persistence',
          'Alanine-scanning and affinity-maturation mutation comparison',
          'Interface buried surface area (SASA), salt bridges, and hotspot energy decomposition',
        ],
      },
      {
        code: '06',
        title: 'Nucleic Acid & Trajectory-Only Analysis',
        summary:
          'DNA/RNA duplex and protein–nucleic acid simulations, plus deep re-analysis of your existing trajectories.',
        items: [
          'DNA/RNA duplex, G-quadruplex, aptamer, and protein–DNA/RNA complex stability',
          'Standalone trajectory analysis if you already have XTC, DCD, or TRR files',
          'Principal component analysis (PCA), free energy landscapes (FEL), and DCCM correlation maps',
          'Publication-ready plots and rendered structural figures / movies in PyMOL',
        ],
      },
    ],
    techHeading: 'Trajectory Analysis Suite & Simulation Stack',
    techIntro:
      'Every production run is evaluated across three analytical tiers using peer-reviewed engines and force fields.',
    techGroups: [
      {
        heading: '01 · Structural Stability Assessment',
        detail: 'Quantitative verification of global fold and complex equilibrium.',
        items: [
          'Backbone & ligand RMSD',
          'Per-residue RMSF',
          'Radius of Gyration (Rg)',
          'Secondary structure (DSSP)',
          'Salt-bridge & contact area',
          'Protein–ligand COM distance',
        ],
      },
      {
        heading: '02 · Interaction & Conformational Analysis',
        detail: 'Atom-level binding drivers and collective motions.',
        items: [
          'Hydrogen-bond occupancy',
          'Hydrophobic & electrostatic contacts',
          'SASA & buried interface area',
          'Principal Component Analysis (PCA)',
          'Free Energy Landscape (FEL)',
          'Dynamic cross-correlation (DCCM)',
        ],
      },
      {
        heading: '03 · Binding Free Energy & Engines',
        detail: 'Thermodynamic ranking powered by standard MD engines & force fields.',
        items: [
          'MM/GBSA & MM/PBSA (ΔG)',
          'Per-residue energy decomposition',
          'GROMACS & OpenMM (GPU)',
          'CHARMM36m / AMBER ff19SB',
          'GAFF2 / CGenFF / OpenFF',
          'CHARMM-GUI & PyMOL',
        ],
      },
    ],
    workflowIntro:
      'Standardized four-stage simulation protocol designed for numerical stability, replicate convergence, and full reproducibility.',
    workflow: [
      {
        label: 'Step 01',
        title: 'System Prep & Parameterization',
        detail:
          'Repair missing loops/atoms, assign physiological protonation (pH 7.4), parameterize ligands/cofactors, solvate, and neutralize with counter-ions.',
      },
      {
        label: 'Step 02',
        title: 'Minimization & Equilibration',
        detail:
          'Remove steric clashes via energy minimization followed by restrained NVT (temperature) and NPT (pressure/density) equilibration.',
      },
      {
        label: 'Step 03',
        title: 'Multi-Replicate Production MD',
        detail:
          'Execute unrestrained GPU-accelerated production simulations (typically 100–500 ns per replicate, scaled to the biological question).',
      },
      {
        label: 'Step 04',
        title: 'Trajectory Analysis & Reporting',
        detail:
          'Compute stability, interaction, PCA/FEL, and MM-GBSA metrics, inspect replicate agreement, and deliver figures, scripts, and trajectories.',
      },
    ],
    inputs: [
      'Protein/complex coordinates (PDB or mmCIF) — or sequences if structure prediction is needed first',
      'Small-molecule structures (SMILES, SDF, or MOL2) with stereochemistry and intended protonation context',
      'For trajectory-only analysis: existing trajectories (XTC, DCD, or TRR) plus topology/coordinate files',
      'Experimental context: target pH, temperature, membrane composition, mutation list, or comparison controls',
    ],
    deliverables: [
      'Cleaned, equilibrated starting structures, topology files, ligand parameter files, and full MD input configs',
      'Processed production trajectories (water-stripped & fitted for immediate viewing) plus representative cluster PDBs',
      'Complete analysis figures (RMSD, RMSF, Rg, SASA, H-bonds, PCA/FEL, MM-GBSA bar/decomposition plots) and raw CSVs',
      'PyMOL session files (.pse), written Methods & Interpretation report, and reproducible analysis scripts',
    ],
    caseStudiesHeading: 'Related Structural Modelling Deliverable',
    caseStudiesIntro:
      'An example of DeepBio structural modelling and binder-optimization reporting delivered to publication standards.',
    caseStudies: [
      {
        title: 'High-affinity binder design against PCSK9',
        tag: 'Structural Modelling · Protein Design',
        summary:
          'Computational binder design, structural complex evaluation, interface metrics, and candidate selection rationale against PCSK9.',
        figure: '/case_studies/img/PCSK9 Binder Design & Optimization.png',
        figureAlt: 'Structural model of a designed protein binder in complex with the PCSK9 target.',
        pdf: '/case_studies/pdf/PCSK9 Binder Design & Optimization.pdf',
      },
    ],
    checks: [
      'Protonation, tautomer, and ligand charge sanity checks prior to running — the single largest source of silent MD artefacts.',
      'Temperature, pressure, density, and potential-energy convergence across equilibration, plus independent replicate trajectories.',
      'Comparison against apo controls or known crystal/active reference ligands wherever available.',
    ],
    limits: [
      'Classical MD spans nanoseconds to microseconds; slow conformational transitions or covalent reactions require enhanced sampling or QM/MM.',
      'MM/GBSA provides relative ranking within a congeneric series — it is not an absolute experimental Kd or IC50 measurement.',
      'Simulations validate physical plausibility and prioritize mutations or compounds for the bench; wet-lab kinetics and binding assays remain decisive.',
    ],
    ctaSubject: 'Molecular Dynamics Simulation Services enquiry',
  },

  {
    slug: 'ai-workflow-for-your-next-experimental-decision',
    title: 'AI Workflow for Your Next Experimental Decision',
    shortTitle: 'AI Workflow for Your Next Experimental Decision',
    kicker: 'Foundation Models · Generative Design · Predictive ML',
    highlights: ['Boltz-2', 'RFdiffusion', 'Chemprop', 'AlphaGenome · Evo 2'],
    thumb: '/images/services/ai-workflow-card.webp',
    thumbAlt: 'Three-dimensional folded protein complex rendered for biological foundation model workflows.',
    thumbFit: 'cover',
    subtitle:
      'Decision-grade biological AI workflows — combining foundation models, physics checks, and out-of-sample ML to prioritize what you synthesize, clone, or assay next.',
    metaDescription:
      'Applied biological AI workflows for drug discovery, protein binder design, target modality triage, QSAR/ADMET modelling, and biomarker selection from DeepBio.',
    overview: [
      'Biological foundation models can fold complexes, score variants, embed single cells, and propose novel binders or small molecules in hours. The hard part is not running a model — it is knowing which prediction to trust before spending months and budget at the wet bench.',
      'DeepBio builds disciplined, multi-model AI workflows engineered around a concrete experimental decision: which 10–50 compounds to buy or synthesize, which designed binders to express, which therapeutic modality fits a rare-disease target, or which compact biomarker panel survives external validation.',
    ],
    modulesHeading: 'Decision-Grade AI Workflows',
    modulesIntro:
      'Six applied workflows connecting modern biological foundation models to explicit go/no-go experimental criteria.',
    modules: [
      {
        code: '01',
        title: 'Co-Folding & Compound Prioritization',
        summary:
          'Multi-model structure and binding-affinity triage to narrow large chemical libraries down to a testable bench shortlist.',
        items: [
          'Rapid all-atom complex prediction and affinity ranking with Boltz-2, Chai-1, and OpenFold / AlphaFold 3',
          'Multi-model structural consensus filtering to drop poses only a single model likes',
          'Pan-variant / minimax selection across resistant enzyme or mutant panels rather than one reference allele',
          'Physics rescoring, PAINS/Brenk alert filtering, and synthesis/vendor availability triage',
        ],
      },
      {
        code: '02',
        title: 'De Novo Protein Binder & Peptide Design',
        summary:
          'Generative backbone and sequence design sized directly to your cloning and binding-assay capacity.',
        items: [
          'Epitope-conditioned backbone generation (RFdiffusion) and inverse folding (ProteinMPNN)',
          'Protein language model scoring and zero-shot fitness prioritization (ESM-2, ESM3 / ESM C)',
          'Independent multi-seed complex re-prediction with ipTM/pLDDT and interface geometry gates',
          'Clustered, deduplicated shortlists balancing affinity hypotheses with developability and diversity',
        ],
      },
      {
        code: '03',
        title: 'Target & Modality Feasibility Triage',
        summary:
          'Structured druggability and modality ranking before committing a discovery program.',
        items: [
          'Feasibility scoring across small molecules, antibodies, peptides, ASOs, siRNA, AAV, and CRISPR',
          'Gene-size packaging, tissue delivery, and disease-mechanism constraint checks',
          'Variant-level eligibility classification and competitive clinical-trial landscaping',
          'Calibrated uncertainty reporting highlighting what experimental evidence is still missing',
        ],
      },
      {
        code: '04',
        title: 'Predictive QSAR, Affinity & ADMET Models',
        summary:
          'Custom machine-learning predictors trained on your own assay series with strict leakage prevention.',
        items: [
          'Assay curation, unit harmonisation, tautomer/salt standardisation, and censored-value handling',
          'Scaffold, cluster, and temporal train/test splits — never random splits that inflate metrics',
          'Message-passing neural networks (Chemprop), regularized small-N models, and matched molecular pairs',
          'Calibrated prediction intervals, applicability-domain flags, and ready-to-run scoring scripts',
        ],
      },
      {
        code: '05',
        title: 'Genomic Variant-Effect & Biomarker Selection',
        summary:
          'Foundation-model variant scoring and nested cross-validated biomarker panels built for transferability.',
        items: [
          'Regulatory and coding variant-effect scoring with AlphaGenome, Evo 2, and Nucleotide Transformer',
          'Single-cell perturbation and cell-state modelling using scGPT and Geneformer',
          'Nested cross-validation biomarker selection with fold-stability and confounder adjustment',
          'Compact marker panels constrained to what your intended clinical or lab assay can measure',
        ],
      },
      {
        code: '06',
        title: 'Grounded Scientific Agent & Landscaping Workflows',
        summary:
          'Auditable research workflows linking curated databases and literature to accelerate early program decisions.',
        items: [
          'Automated querying across ChEMBL, PubChem, PDB, UniProt, Ensembl, Open Targets, and ClinicalTrials.gov',
          'Prior-art and target-landscape dossiers with verified citations and structured evidence tables',
          'Reproducible Python workflows and notebooks your own team can rerun as new data arrives',
          'Explicit provenance logging separating verified database facts from model hypotheses',
        ],
      },
    ],
    techHeading: 'Foundation Models & Machine Learning Stack',
    techIntro:
      'We combine open-weight foundation models with classical cheminformatics and statistical baselines — selecting the simplest method that beats the benchmark.',
    techGroups: [
      {
        heading: 'Structure, Co-Folding & Design',
        detail: 'Biomolecular complexes, de novo binders and protein embeddings.',
        items: ['Boltz-2', 'Chai-1', 'AlphaFold 3 / OpenFold', 'RFdiffusion', 'ProteinMPNN', 'ESM-2 / ESM3 / ESM C'],
      },
      {
        heading: 'Small Molecules & QSAR',
        detail: 'Generative chemistry, property prediction and docking.',
        items: ['Chemprop', 'REINVENT 4', 'RDKit', 'DiffDock / AutoDock Vina', 'scikit-learn / XGBoost', 'MMPA & activity cliffs'],
      },
      {
        heading: 'Genomics & Single-Cell FMs',
        detail: 'Long-context regulatory and transcriptomic foundation models.',
        items: ['AlphaGenome', 'Evo 2', 'Nucleotide Transformer', 'Borzoi / Enformer', 'scGPT', 'Geneformer'],
      },
    ],
    workflowIntro:
      'Every AI engagement starts from the bench decision you actually need to make and works backwards to the right models and controls.',
    workflow: [
      {
        label: 'Step 01',
        title: 'Frame the Bench Decision',
        detail:
          'Define the exact experiment next in line (synthesis, expression, mutagenesis, or assay panel), your capacity, and what counts as a hit.',
      },
      {
        label: 'Step 02',
        title: 'Audit Data & Baselines',
        detail:
          'Inspect training/reference data for assay noise, bias, and leakage; benchmark foundation models against simple baselines and decoys.',
      },
      {
        label: 'Step 03',
        title: 'Multi-Model Consensus & Filtering',
        detail:
          'Run independent models and seeds, enforce consensus and physics/developability gates, and quantify uncertainty per candidate.',
      },
      {
        label: 'Step 04',
        title: 'Ranked Shortlist & Code Delivery',
        detail:
          'Deliver a diverse, assay-sized shortlist with per-candidate rationale, negative-control checks, and reproducible code.',
      },
    ],
    inputs: [
      'Your experimental decision and bench capacity (e.g., 20 compounds to order, 12 binders to clone, or 10 genes to validate)',
      'Target sequence/structure, epitope or binding pocket, variant list, or internal assay dataset (CSV/SDF)',
      'Known positive/negative controls or reference compounds/benchmarks if available',
      'Constraints that matter in your lab: expression host, synthetic accessibility, patent/vendor space, or assay readout',
    ],
    deliverables: [
      'Ranked, deduplicated candidate shortlist sized to your assay throughput, with explicit selection rationale per entry',
      'Predicted complex structures (CIF/PDB), confidence metrics (pLDDT, ipTM, PAE), or calibrated ML predictions',
      'Benchmark report showing out-of-sample performance (scaffold/temporal/nested CV) against simple baselines',
      'Complete, auditable Python scripts, model configs, and pinned environments so your team owns the workflow',
    ],
    caseStudiesHeading: 'Worked Deliverable & Applied Program',
    caseStudiesIntro:
      'Real DeepBio AI-driven design output alongside our in-house multi-model screening cascade.',
    caseStudies: [
      {
        title: 'High-affinity binder design against PCSK9',
        tag: 'AI Binder Design · Worked Report',
        summary:
          'Generative protein binder design against PCSK9 with iterative complex evaluation, interface metrics, and candidate selection rationale.',
        figure: '/case_studies/img/PCSK9 Binder Design & Optimization.png',
        figureAlt: 'Structural model of a designed protein binder in complex with the PCSK9 target.',
        pdf: '/case_studies/pdf/PCSK9 Binder Design & Optimization.pdf',
      },
    ],
    relatedProgram: {
      title: 'PROTIRODH: Restoring carbapenems against metallo-β-lactamase resistance',
      href: '/research/restoring-carbapenems/',
      summary:
        'See how we combine Boltz-2, Chai-1, OpenFold3, Chemprop, REINVENT 4, and physics rescoring into a 2M → 3 compound minimax screening cascade against circulating Bangladeshi hospital variants.',
    },
    checks: [
      'Strict data-leakage prevention (scaffold, sequence-identity, or temporal splits) and direct comparison against simple baselines before deploying any predictor.',
      'Multi-seed and cross-model consensus so candidates supported by only one stochastic run are eliminated before hitting your bench.',
      'Shortlist diversity enforcement so your experimental budget tests distinct hypotheses rather than twenty minor variants of one idea.',
    ],
    limits: [
      'Computational predictions prioritize experiments — they do not establish binding affinity, expression, selectivity, or safety without wet-lab measurement.',
      'Hit rates for de novo design and virtual screening remain modest; shortlists are explicitly engineered and sized around that reality.',
      'ML predictors are trustworthy only inside their applicability domain; out-of-domain molecules or variants are flagged rather than scored silently.',
    ],
    ctaSubject: 'AI Workflow enquiry',
  },

  {
    slug: 'biofm-foundation-model-adaptation',
    title: 'BioFM — Biological Foundation Model Adaptation & Discovery',
    shortTitle: 'BioFM Adaptation & Discovery',
    kicker: 'Model Evaluation · Post-Training · Target & Biomarker Workflows',
    highlights: ['scGPT · Geneformer', 'Evo 2 · AlphaGenome', 'LoRA post-training', 'Held-out evaluation'],
    glyphSlug: 'biofm',
    subtitle:
      'Evaluate biological foundation models against your scientific questions, post-train them on your own disease data, and run target and biomarker workflows whose candidates you can defend.',
    metaDescription:
      'BioFM services from DeepBio: evaluating biological foundation models on your held-out data, post-training them on your disease biology, and running target and biomarker discovery workflows with measured lift over classical baselines.',
    overview: [
      'Open biological foundation models are pretrained on public atlases, reference genomes and protein databases. They rarely transfer cleanly to a specific disease tissue, a local cohort or your assay readout, and a checkpoint that tops a public leaderboard can sit below a well-tuned classical baseline on your own data.',
      'BioFM is the service form of our in-house research program. We compare candidate models on your held-out data, post-train the strongest ones on your biology, wire the adapted models into target and biomarker workflows, and hand back the weights, evaluation harness and code so your team owns what was built.',
    ],
    modulesHeading: 'Four Stages of a BioFM Engagement',
    modulesIntro:
      'Each stage ends in a decision your team makes on measured evidence, and any stage can be the whole scope of work.',
    modules: [
      {
        code: '01',
        title: 'Find the models that work on your data',
        summary:
          'Evaluate biological foundation models against your scientific questions. Compare results on held-out data before choosing which models to use.',
        items: [
          'Candidate shortlist across single-cell, genomic and protein model families, matched to your modality and question',
          'Zero-shot embedding and prediction probes run on donor-, cohort- or scaffold-disjoint held-out splits',
          'Classical baselines (differential expression, regularized linear and Cox models, enrichment) scored on identical splits as the floor to beat',
          'A written model-selection report naming which checkpoints earned further compute and which did not',
        ],
      },
      {
        code: '02',
        title: 'Teach them your biology',
        summary:
          'Post-train models on your disease data and experiments. Measure what improves against the criteria your team has defined.',
        items: [
          'Parameter-efficient fine-tuning (LoRA, adapters) and continual domain pretraining on your omics and perturbation data',
          'Task-specific prediction heads for your endpoint: cell state, response, variant effect or clinical label',
          'Leakage-controlled training and evaluation protocol agreed with your team before any run',
          'Lift reported against both the zero-shot checkpoint and the classical baseline, including where there is none',
        ],
      },
      {
        code: '03',
        title: 'Run target and biomarker workflows',
        summary:
          'Combine your evaluated models with scientific tools to run virtual experiments. Compare predictions and rank target and biomarker candidates for follow-up.',
        items: [
          'In-silico perturbation and gene-network workflows built on the adapted checkpoints',
          'Target prioritization combining model scores with pathway, structure and druggability evidence',
          'Compact biomarker panels selected under nested cross-validation with fold-stability and confounder checks',
          'Panels constrained to what your intended clinical or laboratory assay can actually measure',
        ],
      },
      {
        code: '04',
        title: 'Decide which candidates to test',
        summary:
          'Assess candidates against orthogonal evidence from genetics, experiments and the literature. Inspect the proposed mechanisms, then use your experimental results to refine the next round.',
        items: [
          'Orthogonal triangulation against human genetics, public perturbation data and curated literature',
          'Calibrated uncertainty and stability scores per candidate, with out-of-domain cases flagged rather than scored silently',
          'Shortlists sized to your validation throughput and spread across distinct biological hypotheses',
          'Retraining and re-ranking once your wet-lab results come back, closing the loop',
        ],
      },
    ],
    techHeading: 'Model Families & Adaptation Stack',
    techIntro:
      'Open-weight checkpoints with documented training recipes, adapted inside pinned, reproducible environments — no black-box APIs.',
    techGroups: [
      {
        heading: 'Single-Cell & Transcriptomics',
        detail: 'Cell-state embeddings, perturbation shifts and biomarker panels.',
        items: ['scGPT', 'Geneformer', 'scFoundation', 'UCE', 'Scanpy / scvi-tools'],
      },
      {
        heading: 'Genomics & Regulatory DNA',
        detail: 'Long-context variant effect and non-coding regulation.',
        items: ['Evo 2', 'AlphaGenome', 'Nucleotide Transformer', 'Borzoi / Enformer'],
      },
      {
        heading: 'Proteins & Adaptation Tooling',
        detail: 'Sequence–structure representations and the fine-tuning stack.',
        items: ['ESM-2 / ESM C', 'Boltz-2', 'OpenFold', 'PyTorch / PEFT (LoRA)', 'Weights & configs versioned'],
      },
    ],
    workflowIntro:
      'The same four stages run as a project: scoped so you can stop after any one of them with something usable in hand.',
    workflow: [
      {
        label: 'Step 01',
        title: 'Evaluate',
        detail:
          'Frame the scientific question, agree the held-out splits and success criteria, then benchmark candidate models and classical baselines on your data.',
      },
      {
        label: 'Step 02',
        title: 'Post-Train',
        detail:
          'Fine-tune the surviving checkpoints on your disease data and experiments, measuring improvement against the criteria set in Step 01.',
      },
      {
        label: 'Step 03',
        title: 'Run Workflows',
        detail:
          'Deploy the adapted models in target prioritization, in-silico perturbation and biomarker panel workflows, and rank the candidates.',
      },
      {
        label: 'Step 04',
        title: 'Decide & Iterate',
        detail:
          'Check candidates against orthogonal evidence, inspect the proposed mechanisms, and refold your experimental results into the next round.',
      },
    ],
    inputs: [
      'Your scientific question and the decision it feeds (which targets to validate, which biomarkers to assay)',
      'Disease or cohort data: single-cell or bulk expression, genomic variants, perturbation screens, proteomics, or clinical labels',
      'Sample metadata rich enough to build honest splits (donor, batch, site, timepoint, ancestry where relevant)',
      'Your success criteria and validation throughput, plus any existing baseline results to beat',
    ],
    deliverables: [
      'Model evaluation report: which foundation models beat classical baselines on your held-out data, and by how much',
      'Post-trained checkpoints with training recipes, data cards and versioned weights, owned by your team',
      'Ranked target or biomarker candidates with per-candidate evidence, uncertainty and proposed mechanism',
      'Reproducible evaluation harness, workflow code and pinned environment so every number can be rerun',
    ],
    caseStudiesHeading: 'The Research Program Behind This Service',
    caseStudiesIntro:
      'BioFM services run the same methodology as our in-house research program on foundation model adaptation.',
    caseStudies: [],
    relatedProgram: {
      title: 'BioFM: Teaching biological foundation models specific biology',
      href: '/research/biofm/',
      summary:
        'Our research program on benchmarking, post-training and adapting open biological foundation models — including the four-step comparison ladder every adaptation experiment is judged against.',
    },
    checks: [
      'Splits are built before any model runs, and are donor-, cohort- or scaffold-disjoint so a reported gain is not memorized batch structure.',
      'Every adapted model is compared against both its own zero-shot checkpoint and a tuned classical baseline on identical splits.',
      'Candidate shortlists are checked for stability across folds and seeds, and against orthogonal genetic or experimental evidence, before they reach you.',
    ],
    limits: [
      'A foundation model that cannot beat a well-tuned classical baseline on a leakage-free split is reported as a negative result, not promoted.',
      'Adapted models prioritize experiments; they do not establish mechanism, efficacy or safety without wet-lab validation.',
      'Post-training needs enough well-annotated data to learn from — where a cohort is too small or metadata too thin, we say so before taking the work.',
    ],
    ctaSubject: 'BioFM Foundation Model Adaptation enquiry',
  },
]

export function getServicePillar(slug: string): ServicePillar | undefined {
  return servicePillars.find((p) => p.slug === slug)
}
