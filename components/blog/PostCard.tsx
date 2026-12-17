import Image from 'next/image'
import Link from 'next/link'
import { Mark } from '@/components/minimal/Masthead'
import { PostGlyph } from '@/components/blog/PostGlyph'
import { formatDate, readingMinutes, type Post } from '@/lib/blog/posts'

/**
 * The square framed illustration used on every blog card and at the head of a
 * post. Square, not the 4:3 of the Research and Training rows: the blog grid
 * is its own layout and the drawings are composed for a square.
 *
 * A post with a `thumb` shows it; a post without shows its drawn glyph, so a
 * post is never held back waiting for artwork.
 */
export function PostFrame({
  post,
  priority,
  bare,
  className = '',
}: {
  post: Post
  priority?: boolean
  /** No border, no white card: the drawing sits on the page, as at the head of a post. */
  bare?: boolean
  className?: string
}) {
  // Card frame after the pattern of partner-announcement cards: a square with
  // a firm ink rule, and artwork that eases in on hover.
  const frame = bare
    ? 'aspect-[5/2]'
    : 'aspect-square rounded-[4px] border-[1.5px] border-[color:var(--home-ink)] bg-white'
  const zoom =
    'transition-transform duration-300 ease-out group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100'

  // Partner announcement: our wordmark and the partner's logo side by side with
  // a rule between, on the card and at the head of the post. Always on white, because partner
  // logos are drawn for a light ground, and the partner mark stays the smaller.
  if (post.lockup && post.thumb) {
    return (
      <div
        className={`flex w-full items-center justify-center overflow-hidden text-[#205E92] ${
          bare ? 'aspect-[5/2] rounded-[2px] border border-[color:var(--home-rule-soft)] bg-white' : frame
        } ${className}`}
      >
        <div className={`flex h-full w-full items-center justify-center ${bare ? 'gap-[6%]' : `gap-[3%] ${zoom}`}`}>
          <span
            className={`inline-flex items-center gap-[0.35em] font-bold leading-none tracking-tight ${
              bare ? 'text-[clamp(1.5rem,6.5vw,3.25rem)]' : 'text-[clamp(0.75rem,3.2vw,0.95rem)]'
            }`}
          >
            <Mark className="h-[0.85em] w-[0.85em]" />
            DeepBio
          </span>
          <span className={`w-px bg-[#bdbdbd] ${bare ? 'h-[38%]' : 'h-[16%]'}`} aria-hidden="true" />
          <span className={`relative ${bare ? 'h-[78%] w-[25%]' : 'h-[30%] w-[44%]'}`}>
            <Image
              src={post.thumb}
              alt={post.thumbAlt ?? ''}
              fill
              sizes="(max-width: 640px) 30vw, 230px"
              priority={priority}
              className="object-contain"
            />
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden text-[#205E92] ${frame} ${className}`}
    >
      {post.thumb ? (
        <Image
          src={post.thumb}
          alt={post.thumbAlt ?? ''}
          fill
          sizes="(max-width: 640px) 90vw, 320px"
          priority={priority}
          className={`${post.thumbFit === 'contain' || bare ? 'object-contain p-3' : 'object-cover'} ${bare ? '' : zoom}`}
        />
      ) : (
        <svg viewBox="0 0 80 60" className={bare ? 'w-[40%]' : `w-[62%] ${zoom}`} aria-hidden="true">
          <PostGlyph slug={post.slug} />
        </svg>
      )}
    </div>
  )
}

/** One card in the grid: illustration, serif headline, date and reading time. */
export function PostCard({ post, priority }: { post: Post; priority?: boolean }) {
  return (
    <li>
      <Link href={`/blog/${post.slug}/`} className="group block">
        <PostFrame post={post} priority={priority} className="transition-colors group-hover:border-[color:var(--home-accent)]" />
        <h3 className="mt-4 font-serif text-[1.05rem] leading-[1.25] text-[color:var(--home-ink)] transition-colors group-hover:text-[color:var(--home-accent)]">
          {post.title}
        </h3>
        <p className="mt-2 text-[12px] text-[color:var(--home-muted)]">
          {formatDate(post.date)} · {readingMinutes(post)} min read
        </p>
      </Link>
    </li>
  )
}
