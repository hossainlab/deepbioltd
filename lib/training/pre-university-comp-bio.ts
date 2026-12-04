/**
 * Pre-University Computational Biology.
 *
 * Six-week introductory course for Bangladeshi college (HSC, Class 11–12)
 * science students. Each week takes a topic from the HSC biology syllabus,
 * turns it into a research-inspired question drawn from Bangladesh (dengue,
 * thalassaemia, jute, cholera), and answers it with Python in Google Colab,
 * which runs in a browser and needs no installation. Weeks 1–5 build skills;
 * Week 6 is a small group research project presented at a showcase.
 */

import type { Course, Reading } from './courses'

const r = (title: string, href: string): Reading => ({ title, href })

export const preUniversityCompBio: Course = {
  slug: 'pre-university-computational-biology',
  title: 'Pre-University Computational Biology',
  level: 'Beginner',
  audience:
    'Bangladeshi college students in the HSC science group (Class 11–12), and recent HSC candidates preparing for university.',
  format:
    'Six weekly sessions of about 3 hours, held on weekends: a short talk built on a research question, a guided coding lab in Google Colab, and group discussion. Taught in Bangla and English.',
  weeks: 6,
  summary:
    'Empowering diverse young minds to apply computation to solve research-inspired questions in modern biology.',
  overview: [
    'Modern biology is now as much about data as about microscopes. Researchers in Bangladesh have sequenced the genomes of jute and hilsa, tracked dengue and SARS-CoV-2 variants as they spread, and studied the gene changes behind thalassaemia, which many Bangladeshi families carry. All of this work relies on computation, but most students meet it only after several years of university, if at all.',
    'This course brings that work to college students. Each week starts from a topic you already study for HSC biology, such as DNA, protein synthesis, genetics, evolution or microorganisms, and turns it into a question that real researchers ask. You then answer it yourself by writing short Python programs and using the same public databases and tools that scientists use. No programming experience is needed, and everything runs in a web browser through Google Colab, so a basic laptop or a shared lab computer is enough.',
    'In the final week you work in a small team on a mini research project of your own choosing and present it at a closing showcase. The aim is not to make you a bioinformatician in six weeks. It is to show you what computational biology is, give you the confidence to try it, and help you decide whether it is a path you want to follow at university.',
  ],
  prerequisites:
    'Enrolment in, or completion of, the HSC science group, with biology. No programming experience is needed. You need a Google account and access to a laptop or desktop computer with an internet connection for the sessions; shared computers can be arranged for students who do not have one.',
  // Circular badge on white, matching the card frame (scripts/gen-thumbs.mjs)
  thumb: '/course_img/combio-pre-university-card.webp',
  tools: ['Python', 'Google Colab', 'Biopython', 'NCBI BLAST', 'Nextstrain', 'AlphaFold DB', 'Mol* viewer'],
  teachingMethod: {
    lead: 'Every week follows the same four steps.',
    steps: [
      { label: 'Ask', icon: 'concept', text: 'Start from a topic in your HSC biology book and turn it into a question a researcher would ask.' },
      { label: 'Code', icon: 'code', text: 'Follow the instructor through a short Python program in Colab, then change it and run it yourself.' },
      { label: 'Interpret', icon: 'interpret', text: 'Discuss in groups what the result means for the biology, and what it cannot tell us.' },
      { label: 'Take it forward', icon: 'forward', text: 'Try one challenge on your own and note a question you would like to explore next.' },
    ],
  },
  team: [{ role: 'Lead instructor', name: 'Md. Jubayer Hossain' }, { role: 'Teaching assistant' }, { role: 'Teaching assistant' }],
  objectives: [
    'Explain what computational biology is, and describe how it is used in research and health in Bangladesh and worldwide.',
    'Write and run short Python programs in Google Colab using variables, strings, lists, loops, conditions and functions.',
    'Treat DNA, RNA and protein sequences as data: count bases, find motifs, transcribe and translate genes in code.',
    'Find and download real sequences from public databases such as NCBI, and identify an unknown sequence with BLAST.',
    'Compare sequences, build and read a simple phylogenetic tree, and connect it to evolution and disease spread.',
    'Use simple models and plots to explore genetics and epidemics, and read a graph critically.',
    'Explore a protein’s 3D structure, and link a mutation in a gene to a change in the protein.',
    'Carry out and present a small research project as part of a team.',
  ],
  syllabus: [
    {
      title: 'Biology Is Data: Your First Python Program',
      theme: 'How can a computer read a gene?',
      topics: [
        'What computational biology is, and who does it: examples from Bangladesh, including the jute and hilsa genome projects',
        'DNA as a string of four letters: from the double helix in your textbook to a text file',
        'Google Colab, Python variables, strings and printing',
        'Counting bases and calculating GC content',
        'The FASTA format for storing sequences',
      ],
      lab: 'Open your first Colab notebook, store a short DNA sequence as a string, count each base, calculate its GC content, and compare GC content between a gene from jute and one from a bacterium.',
      readings: [
        r('Ten simple rules for biologists learning to program (PLoS Computational Biology, 2018)', 'https://doi.org/10.1371/journal.pcbi.1005871'),
        r('Comparative genomics of two jute species and insight into fibre biogenesis (Nature Plants, 2017)', 'https://doi.org/10.1038/nplants.2016.223'),
        r('Welcome to Google Colab', 'https://colab.research.google.com/'),
      ],
      questions: [
        'Why do you think scientists store DNA as text instead of as pictures of molecules?',
        'Bangladeshi scientists sequenced the jute genome. What questions could that genome help answer for farmers?',
      ],
    },
    {
      title: 'The Central Dogma in Code',
      theme: 'How does one changed letter in DNA cause a disease?',
      topics: [
        'Loops and conditions in Python',
        'Reverse complement: reading the other DNA strand',
        'Transcription (DNA to mRNA) and translation (mRNA to protein) with a codon table',
        'Point mutations: silent, missense and nonsense changes',
        'The HBB gene, sickle cell disease, and haemoglobin E and β-thalassaemia, which are common in Bangladesh',
      ],
      lab: 'Write functions to transcribe and translate a gene, apply them to the human HBB gene, then introduce the haemoglobin E and sickle cell mutations and see how the protein changes.',
      readings: [
        r('Beta thalassemia (MedlinePlus Genetics)', 'https://medlineplus.gov/genetics/condition/beta-thalassemia/'),
        r('Rosalind: Transcribing DNA into RNA and Translating RNA into Protein', 'https://rosalind.info/problems/list-view/'),
      ],
      questions: [
        'Why do some mutations change the protein while others do not?',
        'Thalassaemia carrier screening is encouraged before marriage in Bangladesh. How could a computer help in testing?',
      ],
      assignment: 'Challenge set 1: five short coding problems on sequences, due before Week 3.',
    },
    {
      title: 'Biological Databases and BLAST',
      theme: 'You found an unknown DNA sequence. What organism is it from?',
      topics: [
        'Public biological databases: NCBI GenBank, UniProt and the Protein Data Bank',
        'Searching for and downloading a gene record',
        'Reading sequences in Python with Biopython',
        'Sequence similarity and alignment, explained with simple examples',
        'Using BLAST to identify an unknown sequence',
      ],
      lab: 'Play “sequence detective”: each group receives mystery sequences, including ones from Vibrio cholerae, dengue virus and rice, identifies them with BLAST, and explains its evidence.',
      readings: [
        r('NCBI BLAST', 'https://blast.ncbi.nlm.nih.gov/Blast.cgi'),
        r('NCBI Nucleotide database', 'https://www.ncbi.nlm.nih.gov/nuccore'),
        r('Biopython Tutorial and Cookbook, Chapters 1–3', 'https://biopython.org/DIST/docs/tutorial/Tutorial.html'),
      ],
      questions: [
        'BLAST finds a 98% match. Is that enough to say the sequence comes from that organism?',
        'Why is it important that scientists share their sequences in public databases?',
      ],
    },
    {
      title: 'Evolution and Outbreaks: Building Family Trees from Sequences',
      theme: 'How are dengue viruses in Dhaka related to those elsewhere in the world?',
      topics: [
        'Evolution as change in DNA sequences over time',
        'Multiple sequence alignment',
        'Reading a phylogenetic tree: branches, nodes and common ancestors',
        'The four dengue serotypes, and why serotype matters for severe dengue',
        'Genomic surveillance: how scientists tracked SARS-CoV-2 and dengue in real time',
      ],
      lab: 'Align dengue virus sequences from Bangladesh and other countries, build a simple tree in Colab, compare it with the live tree on Nextstrain, and work out which serotypes are present.',
      readings: [
        r('Dengue and severe dengue (WHO fact sheet)', 'https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue'),
        r('Nextstrain: real-time tracking of dengue virus evolution', 'https://nextstrain.org/dengue'),
        r('Understanding Evolution: reading trees (UC Berkeley)', 'https://evolution.berkeley.edu/'),
      ],
      questions: [
        'Two viruses sit next to each other on a tree. What can, and what can’t, you conclude about how they spread?',
        'How could sequencing help Bangladesh prepare for the next dengue season?',
      ],
      assignment: 'Challenge set 2: sequences, databases and trees, due before Week 5.',
    },
    {
      title: 'Models and Graphs: Genetics and Epidemics in Numbers',
      theme: 'How fast can an outbreak grow, and what slows it down?',
      topics: [
        'Lists, tables and plots in Python with pandas and Matplotlib',
        'Simulating inheritance: Mendel’s crosses and carrier frequencies by random sampling',
        'Exponential growth, and why it surprises people',
        'A simple SIR model of an epidemic, and the effect of mosquito control or vaccination',
        'Reading a graph critically: axes, scales and misleading charts',
      ],
      lab: 'Simulate thousands of children from two carrier parents and compare the result with a Punnett square, then build an SIR model of an outbreak and test how changing the transmission rate changes the peak.',
      readings: [
        r('Khan Academy: Mendelian genetics', 'https://www.khanacademy.org/science/biology/classical-genetics'),
        r('Seeing Theory: a visual introduction to probability', 'https://seeing-theory.brown.edu/'),
      ],
      questions: [
        'Your simulation gives slightly different numbers from the Punnett square each time. Why, and which is “right”?',
        'A model is never exactly the real world. Why is it still useful?',
      ],
    },
    {
      title: 'Proteins in 3D and Research Showcase',
      theme: 'From sequence to structure to your own research question',
      topics: [
        'Why protein shape determines function',
        'Exploring structures in the Protein Data Bank and AlphaFold Database',
        'Seeing where a disease mutation sits in a 3D protein',
        'How AI predicted the structures of nearly all known proteins',
        'Planning a mini research project, and presenting science clearly',
        'University and career paths in computational biology',
      ],
      lab: 'View haemoglobin in 3D, locate the residues changed in sickle cell disease and haemoglobin E, then spend the rest of the session on your team project with support from the instructors.',
      readings: [
        r('Highly accurate protein structure prediction with AlphaFold (Nature, 2021)', 'https://doi.org/10.1038/s41586-021-03819-2'),
        r('AlphaFold Protein Structure Database', 'https://alphafold.ebi.ac.uk/'),
        r('PDB-101: Molecule of the Month, Hemoglobin', 'https://pdb101.rcsb.org/motm/41'),
      ],
      note: 'Teams of three or four choose a question from a list, or propose their own, on a topic such as dengue, cholera, antimicrobial resistance, thalassaemia or crops. Each team presents a 7-minute talk at a closing showcase attended by families and guests.',
      questions: [
        'What question would you most like to answer with computational biology, and what data would you need?',
        'What did you find hardest in this course, and what helped you get past it?',
      ],
      assignment: 'Team research project: notebook and 7-minute presentation at the showcase.',
    },
  ],
  competencies: [
    { code: 'M3', how: 'Introducing computational biology as a field and a career, and building the confidence to keep learning it at university.' },
    { code: 'H3', how: 'Writing short Python programs in Colab to work with sequences, simulations and plots.' },
    { code: 'F3', how: 'Using public resources such as NCBI, BLAST, Nextstrain, the PDB and the AlphaFold Database.' },
    { code: 'B3', how: 'Reading FASTA files and turning sequences and outbreak data into tables for analysis.' },
    { code: 'K3', how: 'Explaining a result to classmates, and presenting a team project to a general audience.' },
    { code: 'L3', how: 'Working in teams on the sequence detective lab and the final research project.' },
  ],
  assessment: [
    { item: 'Weekly lab notebooks', weight: 30, description: 'The Colab notebook from each lab, completed and run, with a short answer to the week’s question.', due: 'Weekly' },
    { item: 'Challenge sets', weight: 20, description: 'Two sets of short coding problems that build on the labs.', due: 'Weeks 3 and 5' },
    { item: 'Team research project', weight: 35, description: 'A small analysis on a question the team chooses, shared as a notebook and presented in a 7-minute talk.', due: 'Week 6' },
    { item: 'Learning journal', weight: 15, description: 'A short weekly note, in Bangla or English, on what you learned, what confused you, and a question you want to explore.', due: 'Weekly' },
  ],
  assessmentNote:
    'This course is about curiosity and effort, not about getting everything right. A lab that is attempted, run and honestly reflected on earns most of its marks even if the code is not perfect. Students who complete the course receive a certificate of completion.',
  aiPolicyExtra: [
    'In this course you are learning to code and to think for yourself, so try each problem first and use AI only to explain an error or an idea you are stuck on. Never paste your own or anyone else’s personal or health information, such as test results, into an AI tool.',
  ],
  resources: [
    { label: 'Google Colab', href: 'https://colab.research.google.com/' },
    { label: 'Python for Biologists', href: 'https://pythonforbiologists.com/' },
    { label: 'Rosalind: bioinformatics problems to practise coding', href: 'https://rosalind.info/problems/locations/' },
    { label: 'Biopython Tutorial and Cookbook', href: 'https://biopython.org/DIST/docs/tutorial/Tutorial.html' },
    { label: 'EMBL-EBI Training: free online courses', href: 'https://www.ebi.ac.uk/training/' },
    { label: 'PDB-101: learning resources on protein structure', href: 'https://pdb101.rcsb.org/' },
    { label: 'Nextstrain: real-time tracking of pathogen evolution', href: 'https://nextstrain.org/' },
    { label: 'Khan Academy Biology', href: 'https://www.khanacademy.org/science/biology' },
  ],
}
