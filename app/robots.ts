/**
 * robots.txt.
 *
 * Note: deepbioltd.com sits behind Cloudflare, which serves its own managed
 * robots.txt block (content signals and a long AI-crawler disallow list). This
 * file is the origin's copy and exists mainly so the sitemap is always
 * discoverable; if Cloudflare's managed robots.txt wins at the edge, add the
 * Sitemap line there too, under Cloudflare's robots.txt settings.
 */
import type { MetadataRoute } from 'next'
import { absolute } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    // /privacy/ and /terms/ are deliberately NOT disallowed: they carry
    // `noindex, follow` in the page itself, and a crawler blocked here would
    // never fetch the page to read that. Blocking and noindexing the same URL
    // is a contradiction; the meta tag is the one that does the work.
    rules: [{ userAgent: '*', allow: '/', disallow: ['/biohpc-deck/', '/brand-template/'] }],
    sitemap: absolute('/sitemap.xml'),
    host: absolute('/'),
  }
}
