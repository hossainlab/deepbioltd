import type { Metadata } from 'next'
import Link from 'next/link'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import { pageMetadata } from '@/lib/seo'
import { PostFrame } from '@/components/blog/PostCard'
import { PostList } from '@/components/blog/PostList'
import { byNewest, featuredPost, formatDate, posts, readingMinutes } from '@/lib/blog/posts'

/**
 * Blog index: a featured post set across the full width, then a topic filter
 * and a grid of square cards. Wider than the rest of the site and set in the
 * display serif, because an index of writing is a different kind of page from
 * a syllabus or a colophon.
 */

export const metadata: Metadata = pageMetadata({
  title: 'Blog | DeepBio',
  description:
    'Notes from DeepBio on computational biology research, the engineering behind it, and what we learn teaching it.',
  path: '/blog/',
})

export default function BlogIndex() {
  const featured = featuredPost()
  const rest = posts.filter((p) => p.slug !== featured?.slug).sort(byNewest)

  return (
    <Shell>
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <main className="mx-auto w-full max-w-[36rem] px-4 pt-10 sm:px-0">
          {featured && (
            <article>
              <p className="inline-flex items-center gap-2 rounded-[3px] bg-[color:var(--home-highlight)] px-3 py-1.5 text-[12px] font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--home-ink)]" aria-hidden="true" />
                Featured
              </p>

              <div className="mt-6 grid gap-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <Link href={`/blog/${featured.slug}/`} className="group block max-w-[13rem]">
                  <PostFrame
                    post={featured}
                    priority
                    className="transition-colors group-hover:border-[color:var(--home-accent)]"
                  />
                </Link>

                <div className="self-start">
                  <h1 className="font-serif text-[1.6rem] leading-[1.15] tracking-[-0.01em] sm:text-[1.85rem]">
                    <Link href={`/blog/${featured.slug}/`} className="hover:text-[color:var(--home-accent)]">
                      {featured.title}
                    </Link>
                  </h1>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[color:var(--home-muted)]">
                    {featured.dek}
                  </p>
                  <p className="mt-5 text-[12px] text-[color:var(--home-muted)]">
                    {formatDate(featured.date)} · {readingMinutes(featured)} min read
                  </p>
                </div>
              </div>
            </article>
          )}

          {/* With one post there is nothing to filter, so the chips and the
              grid stay out of the way rather than showing an empty state. */}
          {rest.length > 0 && (
            <div className="mt-12 border-t border-[color:var(--home-rule-soft)] pt-8">
              <PostList posts={rest} />
            </div>
          )}
        </main>

        <Colophon />
      </div>
    </Shell>
  )
}
