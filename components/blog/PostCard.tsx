import Image from 'next/image'
import Link from 'next/link'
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
  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden text-[#205E92] ${
        bare ? 'aspect-[5/2]' : 'aspect-square rounded-[2px] border border-[color:var(--home-rule-soft)] bg-white'
      } ${className}`}
    >
      {post.thumb ? (
        <Image
          src={post.thumb}
          alt={post.thumbAlt ?? ''}
          fill
          sizes="(max-width: 640px) 90vw, 320px"
          priority={priority}
          className={post.thumbFit === 'contain' || bare ? 'object-contain p-3' : 'object-cover'}
        />
      ) : (
        <svg viewBox="0 0 80 60" className={bare ? 'w-[40%]' : 'w-[62%]'} aria-hidden="true">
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
