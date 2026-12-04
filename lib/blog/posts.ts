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
    slug: 'community-partnership-program',
    title: 'Introducing the DeepBio Community Partnership Program',
    dek: 'A partnership for student bioinformatics and biotech clubs, ISCB regional chapters, and the societies that run computational biology events: speakers, workshops, free seats and co-hosted events, with no fee in either direction.',
    category: 'Partnerships',
    date: '2026-12-03',
    author: 'DeepBio Limited',
    intro: [
      lead(
        'We are opening the DeepBio Community Partnership Program to student clubs, societies and regional chapters working in computational biology. Partner communities get speakers, hands-on workshops, free seats in our courses for their members, and support running their own events — in return for being a real community rather than a mailing list.',
      ),
      p(
        'There are more computational biology clubs in Bangladesh and the wider region than there were five years ago, and most of them hit the same wall. A committee forms, a few seminars run, the people who knew the material graduate, and the club goes quiet. The failure is almost never enthusiasm. It is that nobody outside the club was committed to showing up.',
      ),
      p(
        'We already give talks and run workshops for groups that ask. This program is the same thing on a schedule, with what each side owes the other written down, so a club can plan a year of events around it instead of asking us one email at a time.',
      ),
    ],
    sections: [
      {
        id: 'our-motivation',
        title: 'Our Motivation',
        body: [
          p(
            'Clubs are where most people in this field first meet it. Not a course, not a lab rotation — a seminar somebody organised because they were curious. That makes the club the cheapest possible place to raise the floor of what students in a region know how to do, and the place where a single good workshop reaches people no syllabus would.',
          ),
          p(
            'It is also where the effort is most often wasted. An executive committee spends a term chasing speakers who cancel, or runs a workshop on a tool nobody can install, and the attendance halves. A standing partner who turns up when they said they would fixes a surprising amount of that.',
          ),
          p(
            'We get something out of it too, and it is worth being straight about what: the students we train come from these clubs, and the questions asked at club events tell us what is actually confusing people. We would rather hear that from a room than guess at it.',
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
            'Online communities with an active, identifiable core — not a channel with a large follower count and no events.',
          ]),
          p(
            'You do not need funding, a venue, institutional recognition or a track record. You need a few people willing to organise, and a real audience — even a small one.',
          ),
          note(
            'If your club is dormant and you are trying to restart it, say so in the application. That is a case we are interested in, and the first event is usually easier to fill than the committee expects.',
          ),
        ],
      },
      {
        id: 'program-perks',
        title: 'Program Perks',
        body: [
          list('What a partner community receives:', [
            'Speakers from DeepBio for your seminars, up to four sessions a year, online or in person where travel allows.',
            'One hands-on workshop a year, run by us for your members, on a topic you choose from our teaching material.',
            'Free seats in our dry-lab courses for members your committee nominates, each cohort.',
            'Our teaching material — slides, notebooks and datasets — licensed for your own sessions, with attribution.',
            'Help designing a term of events: what order to teach things in, what to drop, what a first-year can actually finish.',
            'Judges, mentors and problem statements for your hackathons and datathons.',
            'A listing as a community partner on this site, and amplification of your events through our channels.',
          ]),
        ],
      },
      {
        id: 'program-requirements',
        title: 'Program Requirements',
        body: [
          list('What we ask in return:', [
            'A named point of contact on your committee, and a named successor before they graduate. This is the single thing that decides whether a partnership survives the year.',
            'At least three events in the year, of which one is run with us.',
            'A real audience: tell us honestly what attendance looks like, and do not inflate it. We plan sessions around the number.',
            'Attribution when you use our material, and a link back when you publish about a joint event.',
            'A short write-up after each joint event — what worked, what did not, how many came — which we may publish.',
            'No charging your members for anything we provide free. If you charge for an event to cover a venue, say so up front.',
          ]),
          p(
            'No fee is paid in either direction, and we do not ask for exclusivity: partner with anyone else you like. We do ask that an event we are part of is announced as a joint event rather than as our recruitment drive, because it is not one.',
          ),
        ],
      },
      {
        id: 'apply-now',
        title: 'Apply Now',
        body: [
          p(
            'Write to us with four things: the club or chapter, the institution or region it serves, who the committee contact is, and what you would want from the first six months. A short email is enough.',
          ),
          p('Applications are read on a rolling basis; we onboard partners at the start of each academic term.'),
          note(
            'Starting a club rather than running one? Write anyway, and tell us where you are. The first three events are the hard part and we can help you plan them.',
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
    dek: 'A standing partnership between DeepBio and university labs in Bangladesh and beyond: dry-lab training for your students, compute and supervision for your projects, and co-authorship on the work that results.',
    category: 'Partnerships',
    date: '2026-12-04',
    author: 'DeepBio Limited',
    featured: true,
    intro: [
      lead(
        'We are opening the DeepBio Academic Partnership Program to university labs and departments. Partner labs get their students trained inside our dry-lab courses at no cost, access to our compute and our supervision for a jointly scoped project, and authorship on what comes out of it — on the condition that the work is done properly and the partnership is reciprocal.',
      ),
      p(
        'Most computational biology in Bangladesh is taught without a lab attached to it. A student learns the tools in a course, finishes the course, and then has nowhere to use them: no project with a real question behind it, no compute beyond a laptop, no supervisor who has shipped the kind of analysis they have just been taught, and no path from a finished analysis to a paper with their name on it.',
      ),
      p(
        'We have been running our own dry-lab projects against that gap — antimicrobial peptide design, small-molecule discovery, foundation-model evaluation — and the limiting factor has never been students who want to do the work. It has been the absence of a standing arrangement between the lab that has the biological question and the group that has the computational pipeline. This program is that arrangement, written down.',
      ),
    ],
    sections: [
      {
        id: 'our-motivation',
        title: 'Our Motivation',
        body: [
          p(
            'A dry-lab project fails in predictable ways, and almost none of them are about the methods. It fails because nobody owned the question, because the data was never going to answer it, because the compute ran out in week six, or because the student who did the analysis was thanked in the acknowledgements and never heard from again.',
          ),
          p(
            'We think those are fixable with structure rather than goodwill. A partnership that names the question, names the supervisors on both sides, states up front what each party contributes, and states up front how authorship will be decided, removes most of the ways a collaboration quietly dies. That is the whole design of this program.',
          ),
          p(
            'We also want the training to be attached to something. Our courses already run on real targets rather than toy datasets, and partner labs give us more of those targets — questions that someone actually needs answered, brought by a group that knows the biology better than we do.',
          ),
        ],
      },
      {
        id: 'ideal-partners',
        title: 'Our Ideal Partners',
        body: [
          list('We are looking for groups that fit one of these descriptions:', [
            'A wet-lab group with data or a target and no computational capacity to work on it — microbiology, pharmacy, biochemistry, genetic engineering, plant or animal science.',
            'A department that teaches bioinformatics or computational biology and wants its students to have a project rather than only a syllabus.',
            'A faculty member starting a computational line of work who would rather co-supervise with someone who has run the pipeline than learn it alone.',
            'A research group outside Bangladesh that wants a collaborating dry-lab partner in the region.',
          ]),
          p(
            'You do not need a GPU, a cluster, a bioinformatics post or prior computational publications. You need a question that is worth a year of someone’s time, and a member of faculty willing to co-supervise it.',
          ),
          note(
            'We are a small group and we take on as many partnerships as we can supervise properly, which is not many. We would rather run four partnerships that produce papers than twenty that produce memoranda of understanding.',
          ),
        ],
      },
      {
        id: 'program-perks',
        title: 'Program Perks',
        body: [
          list('What a partner lab receives:', [
            'Free seats in our dry-lab courses for your students, for the duration of the partnership — currently the antimicrobial peptide design, small-molecule drug discovery, foundation models and pre-university computational biology tracks.',
            'Co-supervision of one scoped project per year by a DeepBio lead, with a defined question, a defined deliverable and fortnightly review.',
            'Compute for that project: the structure prediction, docking, molecular dynamics and model training it needs, on our infrastructure rather than on student laptops.',
            'Our pipelines, protocols and analysis templates, shared openly with your group rather than run as a black box on your behalf.',
            'Authorship under the ICMJE criteria with contributions recorded in CRediT terms, agreed in writing at the start of the project and not renegotiated at submission.',
            'A standing invitation to our internal seminars, and help preparing the manuscript when the work reaches that point.',
          ]),
        ],
      },
      {
        id: 'program-requirements',
        title: 'Program Requirements',
        body: [
          list('What we ask in return:', [
            'A named faculty co-supervisor who attends the fortnightly review. Not a signature on an agreement — a person in the meeting.',
            'A real question from your group, with whatever data or domain knowledge sits behind it, and a commitment to the wet-lab validation if the project reaches that stage.',
            'Students who are available for the project for at least two semesters. Partnerships break most often on students rotating out at month three.',
            'Attribution: DeepBio named in the methods and the acknowledgements of work that used our pipelines or compute, on the same terms we will name your lab.',
            'One short written account of how the collaboration went, at the midpoint and at the end, which we may publish — including the parts that did not work.',
            'Data and code deposited in a public repository at publication, unless an ethics approval or a prior agreement prevents it.',
          ]),
          p(
            'Nothing here involves a fee in either direction. If a project later attracts funding, how that funding is shared is agreed separately and in writing before the application goes in.',
          ),
        ],
      },
      {
        id: 'apply-now',
        title: 'Apply Now',
        body: [
          p(
            'Write to us with three things: who you are and what your group works on, the question you would want the partnership to address, and who would co-supervise it. A page is enough; we will come back to you with questions rather than ask for a proposal up front.',
          ),
          p('Applications for the first cohort are read on a rolling basis until 31 March 2027.'),
          note('Questions, or an idea you are not sure fits: write anyway. We would rather say no to a specific proposal than field a general enquiry.'),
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
