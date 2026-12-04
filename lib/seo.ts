/**
 * Per-page metadata helpers.
 *
 * Next merges a page's `metadata` into the root layout's, field by field, and
 * `alternates.canonical` is one of the fields a page inherits. A canonical set
 * once in app/layout.tsx therefore points *every* route at the site root, which
 * tells search engines each page is a duplicate of the homepage. So the layout
 * sets no canonical, and every page calls `pageMetadata` instead, which fills
 * in the canonical, the Open Graph URL and the social titles together.
 *
 * `path` is the route with its leading and trailing slash, matching
 * `trailingSlash: true` in next.config.mjs, so the canonical is byte-identical
 * to the URL the site actually serves.
 */
import type { Metadata } from 'next'

export const SITE_URL = 'https://deepbioltd.com'
export const SITE_NAME = 'DeepBio Limited'

/** Absolute URL for a route, e.g. '/training/' -> 'https://deepbioltd.com/training/'. */
export const absolute = (path: string) => `${SITE_URL}${path}`

export interface PageMeta {
  title: string
  description: string
  /** Route with leading and trailing slash, e.g. '/training/'. */
  path: string
  /** Social card image; defaults to the generated site card. */
  image?: string
  /** 'article' for a single piece of work, such as a research project. */
  type?: 'website' | 'article'
}

/** Page metadata with a canonical, Open Graph and Twitter card that agree. */
export function pageMetadata({ title, description, path, image, type = 'website' }: PageMeta): Metadata {
  const url = absolute(path)
  const images = [image ?? '/opengraph-image']
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, url, siteName: SITE_NAME, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
