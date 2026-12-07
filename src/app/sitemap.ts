import { MetadataRoute } from 'next'
import { films } from './content'
import { filmPath } from './filmSeo'
import { absoluteUrl, staticPages } from './site'

// Built from the same data as the site: every film in content.ts gets its /works/<id> URL.
// No lastModified: a build date on every URL would not be an accurate "last changed" date.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))

  const filmPages: MetadataRoute.Sitemap = films.map((film) => ({
    url: absoluteUrl(filmPath(film)),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [...pages, ...filmPages]
}
