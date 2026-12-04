import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Shell } from '@/components/minimal/Shell'
import { Masthead } from '@/components/minimal/Masthead'
import { Colophon } from '@/components/minimal/Colophon'
import { PostFrame } from '@/components/blog/PostCard'
import { pageMetadata } from '@/lib/seo'
import { ArticleLd, BreadcrumbLd } from '@/components/seo/JsonLd'
import { byNewest, formatDate, posts, readingMinutes, type Block } from '@/lib/blog/posts'

/**
 * One post: a narrow measure with a sticky contents rail on wide screens, the
 * same rail the course syllabus pages use, so the two long-form page types on
 * this site read the same way.
 */

type Params = { slug: string }

/**
 * One body block. A `lead` is the standfirst that opens a post, set in the
 * display serif against a rule; `items` renders bullets under the block's own
 * line; `note` is the muted aside. Shared by the intro and every section so the
 * two cannot drift apart.
 */
function Body({ block }: { block: Block }) {
  if (block.lead) {
    return (
      <div className="mt-6 border-l-2 border-[color:var(--home-accent)] pl-5">
        <p className="font-serif text-[1.1rem] italic leading-[1.55]">{block.text}</p>
      </div>
    )
  }

  const cls = block.note
    ? 'mt-5 border-l-2 border-[color:var(--home-rule-soft)] pl-4 text-[13.5px] leading-[1.6] text-[color:var(--home-muted)]'
    : 'mt-5'

  return (
    <>
      {block.text && <p className={cls}>{block.text}</p>}
      {block.items && (
        <ul className={`${block.text ? 'mt-3' : 'mt-5'} space-y-2.5 pl-5`}>
          {block.items.map((it) => (
            <li key={it} className="relative list-none">
              <span
                className="absolute -left-4 top-[0.62em] h-1 w-1 rounded-full bg-[color:var(--home-accent)]"
                aria-hidden="true"
              />
              {it}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((x) => x.slug === slug)
  if (!post) return {}
  return pageMetadata({
    title: `${post.title} | DeepBio`,
    description: post.dek,
    path: `/blog/${post.slug}/`,
    type: 'article',
  })
}

export default async function BlogPost({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = posts.find((x) => x.slug === slug)
  if (!post) notFound()

  // Reading order is newest first, so the post after this one in the sorted
  // list is the older one: that is "previous", the way an archive reads.
  const ordered = [...posts].sort(byNewest)
  const i = ordered.findIndex((x) => x.slug === post.slug)
  const newer = i > 0 ? ordered[i - 1] : undefined
  const older = i >= 0 && i < ordered.length - 1 ? ordered[i + 1] : undefined

  return (
    <Shell>
      <ArticleLd post={post} />
      <BreadcrumbLd
        trail={[
          { name: 'DeepBio', path: '/' },
          { name: 'Blog', path: '/blog/' },
          { name: post.title, path: `/blog/${post.slug}/` },
        ]}
      />
      <div className="text-[color:var(--home-ink)]">
        <Masthead />

        <div className="relative mx-auto w-full max-w-[76rem] px-4 sm:px-6">
          {/* Contents rail, desktop only; spans the article so the sticky nav stays pinned. */}
          <aside className="absolute bottom-0 left-6 top-0 hidden w-[10.5rem] xl:block">
            <nav aria-label="Contents" className="sticky top-40 border-r border-[color:var(--home-rule-soft)] pr-4 pt-2">
              <Link href="/blog/" className="text-[13px] text-[color:var(--home-muted)] hover:text-[color:var(--home-accent)]">
                ← Back to Blog
              </Link>
              <p className="mt-6 text-[11px] uppercase tracking-[0.08em] text-[color:var(--home-muted)]">On this page</p>
              <ul className="mt-3 space-y-2.5 text-[13px] leading-snug">
                {post.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block border-l-2 border-transparent pl-3 hover:border-[color:var(--home-accent)] hover:text-[color:var(--home-accent)]"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <main className="mx-auto w-full max-w-[48rem] px-4 pb-4 pt-12 text-[14.5px] leading-[1.7] sm:px-0">
            {/* Head: ranged left, in the display serif. The standfirst is the
                post's first `lead` block rather than the dek, so the dek stays
                what it is — the search and social description. */}
            <header>
              <p className="text-[12px] uppercase tracking-[0.08em] text-[color:var(--home-muted)]">{post.category}</p>
              <h1 className="mt-3 font-serif text-[2rem] leading-[1.15] tracking-[-0.01em] sm:text-[2.4rem]">
                {post.title}
              </h1>
            </header>

            {/* Hero: bare on the page, not boxed. The cards on the index are
                framed because they sit in a grid; here the drawing is the page. */}
            <div className="mt-8">
              <PostFrame post={post} priority bare />
            </div>

            <p className="mt-6 border-b border-[color:var(--home-rule-soft)] pb-5 text-[12.5px] text-[color:var(--home-muted)]">
              {formatDate(post.date)} · {readingMinutes(post)} min read · By {post.author}
            </p>

            {post.intro.map((b) => (
              <Body key={b.text} block={b} />
            ))}

            {post.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-8">
                <h2 className="mt-10 font-serif text-[1.3rem] leading-[1.25]">{s.title}</h2>
                {s.body.map((b) => (
                  <Body key={b.text} block={b} />
                ))}
                {s.cta && (
                  <p className="mt-6">
                    <a
                      href={s.cta.href}
                      className="inline-flex items-center gap-2 rounded-[3px] bg-[color:var(--home-accent)] px-5 py-3 text-[13.5px] font-medium text-[color:var(--home-bg)] shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-opacity hover:opacity-85"
                    >
                      {s.cta.label}
                      <span aria-hidden="true">→</span>
                    </a>
                  </p>
                )}
              </section>
            ))}

            {(older || newer) && (
              <nav
                aria-label="More posts"
                className="mt-14 grid gap-8 border-t border-[color:var(--home-rule)] pt-6 sm:grid-cols-2"
              >
                <div>
                  {older && (
                    <Link href={`/blog/${older.slug}/`} className="group block">
                      <p className="text-[11px] uppercase tracking-[0.08em] text-[color:var(--home-muted)]">
                        ← Previous post
                      </p>
                      <p className="mt-2 font-serif text-[1.05rem] leading-[1.25] transition-colors group-hover:text-[color:var(--home-accent)]">
                        {older.title}
                      </p>
                    </Link>
                  )}
                </div>
                <div className="sm:text-right">
                  {newer && (
                    <Link href={`/blog/${newer.slug}/`} className="group block">
                      <p className="text-[11px] uppercase tracking-[0.08em] text-[color:var(--home-muted)]">
                        Next post →
                      </p>
                      <p className="mt-2 font-serif text-[1.05rem] leading-[1.25] transition-colors group-hover:text-[color:var(--home-accent)]">
                        {newer.title}
                      </p>
                    </Link>
                  )}
                </div>
              </nav>
            )}
          </main>
        </div>

        <Colophon className="max-w-[48rem]" />
      </div>
    </Shell>
  )
}
