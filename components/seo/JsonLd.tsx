/**
 * Structured data helpers.
 *
 * Schema.org JSON-LD, emitted inline in the page body. Search engines read it
 * wherever it sits in the document, so these render as ordinary components and
 * do not need to reach the <head>.
 *
 * Only facts already on the page are described here. Nothing is asserted that
 * a reader could not verify by reading the page itself: no invented ratings,
 * enrolment counts or prices.
 */
import { SITE_NAME, SITE_URL, absolute } from '@/lib/seo'
import type { Course } from '@/lib/training/courses'
import { duration } from '@/lib/training/courses'
import type { Post } from '@/lib/blog/posts'
import { readingMinutes } from '@/lib/blog/posts'

/** One JSON-LD block. */
function Ld({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

/** Trail from the site root to the current page, for the breadcrumb in results. */
export function BreadcrumbLd({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <Ld
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: t.name,
          item: absolute(t.path),
        })),
      }}
    />
  )
}

/**
 * A course, with the one instance it is taught as.
 *
 * `hasCourseInstance` is required for a course to be eligible for Google's
 * course results; `courseMode: 'online'` and a repeat frequency are the
 * minimum it accepts. Length is given in ISO 8601, e.g. twelve weeks is P12W.
 */
export function CourseLd({ c }: { c: Course }) {
  const weeks = `P${c.weeks}${c.unit === 'day' ? 'D' : 'W'}`
  const instructors = (c.team ?? [])
    .filter((m) => m.name)
    .map((m) => ({ '@type': 'Person', name: m.name }))
  return (
    <Ld
      data={{
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: c.title,
        description: c.summary,
        url: absolute(`/training/${c.slug}/`),
        inLanguage: 'en',
        educationalLevel: c.level,
        teaches: c.objectives,
        coursePrerequisites: c.prerequisites,
        provider: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'online',
          courseWorkload: weeks,
          ...(instructors.length ? { instructor: instructors } : {}),
        },
      }}
    />
  )
}

/** The course index as an ordered list, so results can show the set. */
export function CourseListLd({ courses }: { courses: Course[] }) {
  return (
    <Ld
      data={{
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'DeepBio training courses',
        itemListElement: courses.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${c.title} (${duration(c)})`,
          url: absolute(`/training/${c.slug}/`),
        })),
      }}
    />
  )
}

/** A blog post. `wordCount` and `articleSection` are what news and blog results read. */
export function ArticleLd({ post }: { post: Post }) {
  const words = readingMinutes(post) * 200
  return (
    <Ld
      data={{
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.dek,
        url: absolute(`/blog/${post.slug}/`),
        mainEntityOfPage: absolute(`/blog/${post.slug}/`),
        datePublished: post.date,
        dateModified: post.date,
        articleSection: post.category,
        wordCount: words,
        inLanguage: 'en',
        author: { '@type': 'Organization', name: post.author },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
          logo: { '@type': 'ImageObject', url: absolute('/logo.png') },
        },
      }}
    />
  )
}
