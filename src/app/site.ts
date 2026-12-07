import type { Metadata, MetadataRoute } from 'next'

/*
 * Single source of truth for the site's public URLs.
 * The site is served on www; borbalanagy.com (no www) only redirects here.
 * Canonicals, og:url, structured data, robots.txt and the sitemap all use SITE_URL.
 */
export const SITE_URL = 'https://www.borbalanagy.com'

export const PERSON_NAME = 'Borbála Nagy'

/** JSON-LD @id of the Person, so every film can point its director to the same entity */
export const PERSON_ID = `${SITE_URL}/#person`

export const WEBSITE_ID = `${SITE_URL}/#website`

/** Absolute public URL for a site path ("/works/hannah" → "https://www.borbalanagy.com/works/hannah") */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  // Homepage without a trailing slash, matching the canonical Next.js renders for "/"
  if (path === '/' || path === '') return SITE_URL
  return new URL(path, SITE_URL).toString()
}

/** JSON for a <script type="application/ld+json">, safe to inline in HTML */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

type SitemapEntry = MetadataRoute.Sitemap[number]

/**
 * Public, indexable pages that are not generated from the film data.
 * Film pages are added to the sitemap automatically from `films` in content.ts.
 * Keep private, redirecting and noindex routes out of this list.
 */
export const staticPages: {
  path: string
  changeFrequency: SitemapEntry['changeFrequency']
  priority: number
}[] = [
  { path: '/', changeFrequency: 'monthly', priority: 1 },
  { path: '/works', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/vision', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/press', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/works/commercials', changeFrequency: 'yearly', priority: 0.5 },
]

/** Site-wide share defaults (root layout). A page that sets openGraph replaces this whole object, so spread it. */
export const defaultOpenGraph: NonNullable<Metadata['openGraph']> = {
  type: 'website',
  locale: 'en_US',
  siteName: 'Borbála Nagy - Film Director, Scriptwriter',
  title: 'Borbála Nagy - Film Director, Scriptwriter',
  description: 'Acclaimed filmmaker creating powerful stories through the female gaze. Winner of German Short Film Award and Hungarian Film Critics Prize.',
  images: [
    {
      url: '/images/about/ABOUT IMAGE.jpg',
      width: 499,
      height: 649,
      alt: 'Borbála Nagy - Film Director, Scriptwriter',
      type: 'image/jpeg',
    },
  ],
}
