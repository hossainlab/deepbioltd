'use client'

import { useState } from 'react'
import { PostCard } from '@/components/blog/PostCard'
import { categories, type Category, type Post } from '@/lib/blog/posts'

/**
 * Topic filter and the card grid under it.
 *
 * Only this piece is a client component: the featured post and the page frame
 * stay server-rendered, so the filter costs one small bundle rather than the
 * whole page. Chips appear only for topics that have posts, so the row never
 * offers a filter that returns nothing.
 */
export function PostList({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState<Category | 'All posts'>('All posts')
  const used = categories.filter((c) => posts.some((p) => p.category === c))
  const shown = active === 'All posts' ? posts : posts.filter((p) => p.category === active)

  const chip = (on: boolean) =>
    `rounded-[3px] px-3 py-1.5 text-[13px] transition-colors ${
      on
        ? 'bg-[color:var(--home-highlight)] font-medium text-[color:var(--home-ink)]'
        : 'text-[color:var(--home-muted)] hover:text-[color:var(--home-ink)]'
    }`

  return (
    <>
      <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter posts by topic">
        {(['All posts', ...used] as const).map((c) => (
          <button key={c} type="button" onClick={() => setActive(c)} className={chip(active === c)} aria-pressed={active === c}>
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-7 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3">
        {shown.map((p, i) => (
          <PostCard key={p.slug} post={p} priority={i === 0} />
        ))}
      </ul>

      {shown.length === 0 && (
        <p className="mt-8 text-[13px] text-[color:var(--home-muted)]">Nothing under that topic yet.</p>
      )}
    </>
  )
}
