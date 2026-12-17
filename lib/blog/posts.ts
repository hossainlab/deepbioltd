/**
 * Blog posts.
 *
 * Structure borrowed from the pattern that works for technical company blogs:
 * one featured post, a category filter, then a grid of cards; and inside a
 * post, a narrow measure with a sticky contents rail, the same rail the course
 * syllabus pages already use.
 *
 * A post is data, not MDX, so the index, the contents rail, the reading time
 * and the structured data all derive from one object and cannot drift apart.
 * Body paragraphs are plain strings; `lead` marks a paragraph as the opening
 * standfirst, and `note` renders as an aside.
 */

export const categories = ['Research', 'Engineering', 'Training', 'Company', 'Partnerships'] as const
export type Category = (typeof categories)[number]

export interface Block {
  text: string
  /** Renders smaller and muted, for an aside or a caveat. */
  note?: boolean
  /** Opening standfirst: italic serif in a left-ruled block. */
  lead?: boolean
  /** Bullets rendered under `text`; `text` may be empty for a bare list. */
  items?: string[]
}

export interface Section {
  /** Anchor id, used by the contents rail. */
  id: string
  title: string
  body: Block[]
  /** Optional call to action rendered under the section body. */
  cta?: { label: string; href: string }
}

export interface Post {
  slug: string
  title: string
  /** One or two lines under the title. Also the meta description. */
  dek: string
  category: Category
  /** ISO date, e.g. '2026-12-04'. */
  date: string
  author: string
  /**
   * Card and hero image. Left unset, the index and the post head draw the
   * post's glyph from components/blog/PostGlyph.tsx instead, so a post is
   * never held back waiting for artwork.
   */
  thumb?: string
  /** 'cover' crops to the 4:3 card, 'contain' letterboxes the whole image. */
  thumbFit?: 'cover' | 'contain'
  /** Alt text, required whenever `thumb` is set. */
  thumbAlt?: string
  /** Post hero pairs the DeepBio wordmark with `thumb`, for a partner announcement. */
  lockup?: boolean
  /** Opening paragraphs, before the first section heading. */
  intro: Block[]
  sections: Section[]
  /** At most one post should set this. */
  featured?: boolean
}

const p = (text: string): Block => ({ text })
const note = (text: string): Block => ({ text, note: true })
const lead = (text: string): Block => ({ text, lead: true })
const list = (text: string, items: string[]): Block => ({ text, items })

export const posts: Post[] = [
  {
    slug: 'nvidia-inception-program',
    title: 'DeepBio Limited joins the NVIDIA Inception program',
    dek: 'DeepBio has been accepted into NVIDIA Inception. The program supports our work adapting and evaluating biological foundation models for high-burden health problems.',
    category: 'Company',
    date: '2026-12-17',
    author: 'DeepBio Limited',
    // Official member badge, unmodified, from NVIDIA's "Inception Badges" kit
    // (design.nvidia.com, Inception Program, Member Badge). Its rules: no
    // recolouring or reshaping, and never larger than our own logo.
    thumb: '/blog/nvidia-inception-program-badge.svg',
    thumbFit: 'contain',
    thumbAlt: 'NVIDIA Inception Program member badge',
    lockup: true,
    featured: true,
    intro: [
      lead(
        'We are pleased to share that DeepBio Limited has been accepted into NVIDIA Inception, a program that supports startups building with AI and data science.',
      ),
    ],
    sections: [
      {
        id: 'our-mission',
        title: 'Our mission',
        body: [
          p(
            'DeepBio is a biological AI company based in Dhaka, Bangladesh. We adapt and evaluate pretrained biological foundation models, the protein, genomic and single-cell models trained on very large sequence and expression datasets, and apply them to specific disease and domain questions. Our research programs focus on high-burden health problems, including antimicrobial resistance, neglected tropical diseases and population-specific biomarker discovery.',
          ),
          p(
            'Alongside that research we run reproducible analysis services for research groups and biotech teams, and hands-on training for the next generation of computational biologists.',
          ),
        ],
      },
      {
        id: 'why-it-matters',
        title: 'Why NVIDIA Inception matters',
        body: [
          list('Biological foundation models are expensive to adapt and expensive to evaluate properly. Being part of NVIDIA Inception gives us access to:', [
            'Technical guidance on training, fine-tuning and inference for large biological models.',
            'Resources and tools for accelerated workflows in sequence modelling, structure prediction and molecular simulation.',
            'A global community of startups working on AI for science and health.',
          ]),
          p(
            'For a team working from Bangladesh, the practical value is time. Benchmarking one foundation model across many downstream biological tasks means a large number of fine-tuning and inference runs. The faster each run finishes, the more questions we can ask of a model before deciding whether to trust it.',
          ),
        ],
      },
      {
        id: 'looking-ahead',
        title: 'Looking ahead',
        body: [
          list('This milestone will help us continue building:', [
            'BioFM, our program for teaching biological foundation models specific biology and testing what they have learned.',
            'Structure-guided discovery pipelines for antimicrobial resistance and neglected tropical diseases.',
            'AIDaR-BD, our work measuring how ready Bangladeshi biological and clinical data is for AI, and which data properties make models reliable.',
            'Training that gives our learners experience with current accelerated-computing practice.',
          ]),
          p(
            'Our focus stays on the biology: helping scientists form and test hypotheses faster, and treating every computational prediction as a hypothesis until it is validated.',
          ),
        ],
      },
      {
        id: 'about-nvidia-inception',
        title: 'About NVIDIA Inception',
        body: [
          p(
            'NVIDIA Inception is a free program for startups. It offers members technical resources and training, preferred pricing on NVIDIA hardware and software, and opportunities to connect with investors and with other companies in the program.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'community-partnership-program',
    title: 'Introducing the DeepBio Community Partnership Program',
    dek: 'A capped, no-fee partnership for student bioinformatics and biotech clubs, ISCB regional chapters, and academic societies: online talks, an annual hands-on workshop, scholarship seats and member discounts.',
    category: 'Partnerships',
    date: '2026-12-03',
    author: 'DeepBio Limited',
    intro: [
      lead(
        'We are opening the DeepBio Community Partnership Program to student clubs, societies and regional chapters working in computational biology. Partner communities get online speakers, one annual hands-on workshop, capped scholarship seats and a 20% member discount on our cohorts — in return for running a real, active community and sharing our programmes with their members.',
      ),
      p(
        'There are more computational biology clubs in Bangladesh and the wider region than there were five years ago, and most of them hit the same wall. A committee forms, a few seminars run, the people who knew the material graduate, and the club goes quiet. The failure is almost never enthusiasm. It is that nobody outside the club was committed to showing up.',
      ),
      p(
        'We already give talks and run workshops for groups that ask. This program puts that work on a clear, sustainable footing: what we can reliably deliver with a small research team, and what we ask a partner club to bring in return, so both sides can plan a year ahead without overpromising.',
      ),
    ],
    sections: [
      {
        id: 'our-motivation',
        title: 'Our Motivation',
        body: [
          p(
            'Clubs are where most people in this field first meet it. Not a course, not a lab rotation — a seminar somebody organised because they were curious. That makes the club the best place to raise the floor of what students in a region know how to do, and the place where a single well-run workshop reaches people no syllabus would.',
          ),
          p(
            'It is also where effort is easily wasted. An executive committee spends a term chasing speakers who cancel, or runs a workshop on a tool nobody can install, and attendance halves. A dependable partner who turns up with working notebooks fixes most of that.',
          ),
          p(
            'We are also straightforward about what DeepBio gets out of this: training is a core part of how we sustain our lab, and many of the learners who join our paid cohorts first meet us through student clubs. Helping clubs run stronger events is how we earn that trust — and keeping our commitments explicitly capped is how we make sure we can keep showing up every term.',
          ),
        ],
      },
      {
        id: 'ideal-partners',
        title: 'Who We Partner With',
        body: [
          list('The program is open to groups of this kind:', [
            'University bioinformatics, computational biology and biotechnology clubs, including newly formed ones.',
            'ISCB regional chapters, RSG student groups, and equivalent national or regional societies.',
            'Departmental seminar series, journal clubs and reading groups with a regular meeting slot.',
            'Student organising committees behind a symposium, hackathon or datathon in this field.',
            'Online communities with an active, identifiable core — not a channel with a large follower count and no live events.',
          ]),
          p(
            'You do not need funding, a venue, institutional recognition or a long track record. You need a few people willing to organise, and a real audience that turns up.',
          ),
          note(
            'If your club is dormant and you are trying to restart it, say so in the application. That is a case we are interested in, provided you have a core committee ready to run the first term.',
          ),
        ],
      },
      {
        id: 'program-perks',
        title: 'Program Perks',
        body: [
          list('What a partner community receives each year:', [
            'Up to two online seminar talks a year from DeepBio scientists (in-person visits only where the host covers travel and venue logistics).',
            'One online hands-on workshop a year, run by us on a working Colab or reproducible workflow for your members.',
            'One to two scholarship seats per cohort on our scalable courses for members your committee nominates, plus a dedicated 20% member discount code for our 12-week dry-lab mentorship cohorts.',
            'Our open teaching materials — selected slides, notebooks and public datasets — licensed for your own student-led sessions, with attribution.',
            'Advice on planning a term of events: what order to teach topics in, what to drop, and what a first-year can realistically finish.',
            'A listing as a community partner on our channels, and amplification of joint events.',
          ]),
          note(
            'We cap free seats and live sessions deliberately. DeepBio is a small team funding its own compute and mentors; clear limits keep every commitment deliverable rather than aspirational.',
          ),
        ],
      },
      {
        id: 'program-requirements',
        title: 'Program Requirements',
        body: [
          list('What we ask in return:', [
            'A named point of contact on your committee, and a named successor before they graduate. This is the single thing that decides whether a partnership survives the year.',
            'At least three events in the year, including one joint session with us, with honest attendance figures (a minimum of 25 live participants for a hands-on workshop so mentor time is well used).',
            'Sharing DeepBio cohort announcements with your members via your active channels and a brief closing slot at joint sessions, using your club’s partner discount code.',
            'Attribution when you use our teaching material, and a link back when you publish about a joint event.',
            'A short write-up after each joint event — what worked, what did not, and actual attendance — which we may publish.',
            'No charging your members for scholarship seats or free material we provide. If you charge a small ticket fee to cover a physical venue, state that clearly up front.',
          ]),
          p(
            'No fee is paid in either direction, and we do not ask for exclusivity: partner with anyone else you like. Partnerships are reviewed annually against the commitments above.',
          ),
        ],
      },
      {
        id: 'apply-now',
        title: 'Apply Now',
        body: [
          p(
            'Write to us with four things: the club or chapter, the institution or region it serves, who the committee contact is, and what you want to run in the next six months. A short email is enough.',
          ),
          p('Applications are read on a rolling basis; we onboard partners at the start of each academic term.'),
          note(
            'Starting a club rather than running one? Write anyway, and tell us where you are. We can help you scope your first semester of events.',
          ),
        ],
        // Swap href for the Google Form URL when it exists; the mailto keeps
        // the button working until then.
        cta: { label: 'Apply Here', href: 'mailto:info@deepbioltd.com?subject=Community%20Partnership%20Program' },
      },
    ],
  },
  {
    slug: 'academic-partnership-program',
    title: 'Introducing the DeepBio Academic Partnership Program',
    dek: 'Two clear partnership tracks for university labs and departments: reciprocal wet-lab and grant R&D collaborations, and subsidized institutional cohorts for dry-lab student training.',
    category: 'Partnerships',
    date: '2026-12-04',
    author: 'DeepBio Limited',
    intro: [
      lead(
        'We are opening the DeepBio Academic Partnership Program to university labs and departments across two explicit tracks: selective, no-fee R&D collaborations with wet-lab groups that bring clinical data, experimental validation or joint grant funding; and subsidized institutional partnerships for departments that want structured dry-lab training and project supervision for their students.',
      ),
      p(
        'Most computational biology in Bangladesh is taught without a working dry lab attached to it. A student finishes a course and has nowhere to apply it: no real biological question, no GPU compute beyond a laptop, no supervisor who has shipped the analysis before, and no honest path from code to a peer-reviewed manuscript.',
      ),
      p(
        'At the same time, sustainable partnerships cannot run on open-ended promises of free seats, free GPU hours and unpaid supervision. Compute, mentorship and infrastructure cost real money. Splitting the program into two transparent tracks lets us back genuine wet-lab R&D collaborations without fee while offering departments an affordable, self-sustaining way to train cohorts of students.',
      ),
    ],
    sections: [
      {
        id: 'our-motivation',
        title: 'Our Motivation',
        body: [
          p(
            'A dry-lab collaboration fails in predictable ways, and almost none of them are about the algorithms. It fails because nobody owned the biological question, because the compute ran out halfway through, because no wet lab was ever committed to testing the predictions, or because the student who did the analysis was dropped from authorship at submission.',
          ),
          p(
            'Writing the terms down fixes most of that. Naming the track, the supervisors on both sides, the compute budget, the seat allocation and the authorship criteria before work starts removes the ambiguity that quietly kills academic collaborations.',
          ),
          p(
            'It also keeps DeepBio viable as an applied computational biology company. Training and institutional cohorts sustain our mentors and workstations; reciprocal wet-lab collaborations turn our computational hypotheses into experimentally tested science.',
          ),
        ],
      },
      {
        id: 'ideal-partners',
        title: 'Two Partnership Tracks',
        body: [
          list('Track 1 — Wet-Lab & Grant R&D Collaboration (No fee; limited to 1–2 partner labs per year):', [
            'Wet-lab groups in microbiology, pharmacy, biochemistry, molecular biology or clinical research bringing assets a dry lab cannot generate itself: clinical isolates, proprietary datasets, or committed wet-lab validation (MIC, enzyme kinetics, binding or cellular assays).',
            'Faculty and research groups co-applying with DeepBio for national or international grants where compute and dry-lab supervision are budgeted cleanly into the proposal.',
            'International research groups seeking a dedicated computational biology and foundation-model partner in South Asia on a jointly funded study.',
          ]),
          list('Track 2 — Departmental Training & Dry-Lab Partner (Subsidized institutional fee):', [
            'University departments teaching bioinformatics, biotechnology, pharmacy or life sciences that want their students trained inside our dry-lab cohorts rather than through lectures alone.',
            'Faculties looking for structured BSc/MSc thesis dry-lab supervision and scoped compute access for a cohort of students without bringing wet-lab assays or grant funds.',
          ]),
          note(
            'We take on at most one or two Track 1 R&D partnerships a year so every wet-lab collaboration receives real senior scientist attention. We would rather ship two validated papers than sign twenty memoranda of understanding.',
          ),
        ],
      },
      {
        id: 'program-perks',
        title: 'What Each Track Includes',
        body: [
          list('Track 1 — Wet-Lab & Grant R&D Collaboration:', [
            'Co-supervision of one jointly scoped computational project per year by a DeepBio lead, with a defined biological question, clear milestones and fortnightly review.',
            'A scoped compute allocation on our workstations for structure prediction, docking and screening; heavy molecular dynamics or large-scale model training is funded through the joint grant or billed strictly at cost.',
            'Up to two scholarship seats per year in our relevant dry-lab courses for students directly assigned to the joint project.',
            'Open sharing of our pipelines, protocols and analysis notebooks with your group, and full manuscript preparation support.',
            'Authorship governed by ICMJE criteria with CRediT roles agreed in writing before the project starts and never renegotiated at submission.',
          ]),
          list('Track 2 — Departmental Training & Dry-Lab Partner:', [
            'Reserved cohort seat blocks in our dry-lab courses — Antimicrobial Peptide Design with AI, Small-Molecule Drug Discovery with AI, Foundation Models for Biological Discovery, and Pre-University Computational Biology — priced at a 30–40% institutional discount below individual enrolment.',
            'Dedicated mentor hours, compute access for coursework and capstone projects, and progress reporting back to the department coordinator.',
            'Optional add-on thesis co-supervision and custom syllabus alignment for departmental credit or capstone requirements.',
          ]),
        ],
      },
      {
        id: 'program-requirements',
        title: 'Program Requirements',
        body: [
          list('What we ask from every partner institution:', [
            'A named faculty co-supervisor who attends fortnightly reviews (Track 1) or coordinates student progression (Track 2) — not a signature on an MOU, a person in the room.',
            'For Track 1: a concrete dataset, clinical isolate collection, wet-lab validation commitment, or joint grant plan agreed in writing before computational work starts.',
            'Students committed to the project for at least two semesters. Partnerships break most often when students rotate out at month three.',
            'Mutual attribution: DeepBio named in the methods and acknowledgements of work using our pipelines or compute, on the same terms we name your lab.',
            'A short written reflection at the midpoint and close of the collaboration — including what did not work — which we may publish.',
            'Public deposit of code and data at publication unless ethics approval or a prior agreement restricts it.',
          ]),
          p(
            'Track 1 carries no fee in either direction; if a joint project attracts grant funding, budget shares are agreed in writing before submission. Track 2 is invoiced per cohort or per semester under a written institutional quote before enrolment opens.',
          ),
        ],
      },
      {
        id: 'apply-now',
        title: 'Apply Now',
        body: [
          p(
            'Write to us with four things: which track fits your group (Track 1 R&D Collaboration or Track 2 Departmental Training), who you are and what your lab or department works on, the question or cohort size you have in mind, and who will serve as the faculty lead. One page is enough.',
          ),
          p('Applications are reviewed on a rolling basis; Track 1 slots for the 2027 cycle are open until 31 March 2027.'),
          note(
            'Not sure which track your proposal falls into? Write anyway with the specifics — we will tell you plainly what we can take on and what it costs.',
          ),
        ],
        // Swap href for the Google Form URL when it exists; the mailto keeps
        // the button working until then.
        cta: { label: 'Apply Here', href: 'mailto:info@deepbioltd.com?subject=Academic%20Partnership%20Program' },
      },
    ],
  },
]

/** Reading time, computed from the text rather than stored and left to rot. */
export function readingMinutes(post: Post): number {
  const blocks = [...post.intro, ...post.sections.flatMap((s) => s.body)]
  const words = [post.dek, ...post.sections.map((s) => s.title), ...blocks.flatMap((b) => [b.text, ...(b.items ?? [])])]
    .join(' ')
    .split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

/** Posts newest first. */
export const byNewest = (a: Post, b: Post) => b.date.localeCompare(a.date)

export const featuredPost = () => posts.find((x) => x.featured) ?? [...posts].sort(byNewest)[0]

/** '2026-12-04' -> '4 December 2026'. */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
