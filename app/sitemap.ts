/**
 * XML sitemap, served at /sitemap.xml and pointed to from robots.ts.
 *
 * Every URL carries its trailing slash to match `trailingSlash: true` in
 * next.config.mjs and the canonical set by lib/seo.ts, so a crawler never sees
 * two spellings of the same page. Courses that have not launched are absent,
 * because `liveCourses` is what the site generates pages for; /privacy and
 * /terms are absent because they are noindex.
 */
import type { MetadataRoute } from 'next'
import { absolute } from '@/lib/seo'
import { liveCourses } from '@/lib/training/courses'
import { projects } from '@/lib/research/projects'
import { posts } from '@/lib/blog/posts'
import { servicePillars } from '@/lib/services/pillars'

type Entry = MetadataRoute.Sitemap[number]

const entry = (path: string, priority: number, changeFrequency: Entry['changeFrequency']): Entry => ({
  url: absolute(path),
  lastModified: new Date(),
  changeFrequency,
  priority,
})

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry('/', 1, 'weekly'),
    entry('/research/', 0.9, 'weekly'),
    entry('/training/', 0.9, 'weekly'),
    entry('/training/dry-lab-research-mentorship/', 0.8, 'monthly'),
    entry('/services/', 0.8, 'monthly'),
    entry('/case-studies/', 0.8, 'monthly'),
    entry('/blog/', 0.8, 'weekly'),
    entry('/resources/', 0.6, 'monthly'),
    entry('/join-us/', 0.5, 'monthly'),
    entry('/trust/', 0.4, 'monthly'),
    ...projects.map((p) => entry(`/research/${p.slug}/`, 0.7, 'monthly')),
    ...liveCourses.map((c) => entry(`/training/${c.slug}/`, 0.7, 'monthly')),
    ...posts.map((x) => entry(`/blog/${x.slug}/`, 0.7, 'monthly')),
    ...servicePillars.map((x) => entry(`/services/${x.slug}/`, 0.8, 'monthly')),
  ]
}
