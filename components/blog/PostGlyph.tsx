import { glyphStroke as stroke } from '@/components/minimal/PubEntry'

/**
 * Line drawing standing in for a post's card image, keyed by slug.
 *
 * Same device the Research and Training indexes use: a post with a `thumb`
 * shows the photograph or figure, a post without one shows a drawing made for
 * it. That way a post never waits on artwork to be published, and the index
 * never shows an empty frame.
 *
 * Drawn on the 80x60 viewBox the Thumb component sets.
 */
export function PostGlyph({ slug }: { slug: string }) {
  switch (slug) {
    case 'community-partnership-program':
      // A room: one person at the front with a board, people seated in rows.
      // A club is a meeting before it is anything else.
      return (
        <g {...stroke}>
          {/* The board, and whoever is presenting. */}
          <rect x="7" y="9" width="24" height="17" rx="1.5" />
          <path d="M12 15h14M12 20h9" opacity={0.5} />
          <circle cx="19" cy="34" r="3.2" />
          <path d="M14 45v-2.5a5 5 0 0 1 10 0V45" />
          {/* The room, four of them, listening. */}
          {[
            [48, 20],
            [65, 20],
            [48, 38],
            [65, 38],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`} opacity={0.85}>
              <circle cx={cx} cy={cy} r="3.2" />
              <path d={`M${cx - 5} ${cy + 11}v-2.5a5 5 0 0 1 10 0V${cy + 11}`} />
            </g>
          ))}
        </g>
      )
    case 'academic-partnership-program':
      // Two groups, each keeping its own identity, joined by a pair of arrows
      // running both ways: a partnership rather than a sponsorship.
      return (
        <g {...stroke}>
          {/* University lab: a building with a pediment. */}
          <path d="M8 24l10-6 10 6" />
          <rect x="10" y="24" width="16" height="16" rx="1" />
          <path d="M15 40V30M21 40v-10" opacity={0.5} />
          {/* DeepBio: a node and its network. */}
          <circle cx="62" cy="30" r="3.2" />
          <circle cx="54" cy="21" r="2.2" opacity={0.75} />
          <circle cx="71" cy="23" r="2.2" opacity={0.75} />
          <circle cx="68" cy="39" r="2.2" opacity={0.75} />
          <path d="M60 27.6l-4.4-4.2M64.6 28.3l4.6-3.6M63.8 32.7l3 4.6" opacity={0.6} />
          {/* The exchange. */}
          <path d="M31 27h14" opacity={0.6} />
          <path d="M42 24.5l3.5 2.5-3.5 2.5" />
          <path d="M47 35H33" opacity={0.6} />
          <path d="M36 32.5L32.5 35l3.5 2.5" />
        </g>
      )
    default:
      // A ruled page with a line of text: the generic "we wrote something".
      return (
        <g {...stroke}>
          <rect x="22" y="8" width="36" height="44" rx="2" />
          <path d="M29 20h22M29 28h22M29 36h14" opacity={0.55} />
        </g>
      )
  }
}
