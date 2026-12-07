import type { Metadata } from 'next'
import type { FilmData } from './components/FilmExtras'
import { PERSON_ID, PERSON_NAME, absoluteUrl } from './site'

/*
 * Search and share metadata for the film pages, built from each film's record in content.ts.
 * A film can set `seoDescription`; otherwise the description is made of whole sentences
 * from its synopsis (never cut mid-word).
 */

const SMALL_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to'])

/** "LAND OF GLORY" → "Land of Glory", "CROSS-COUNTRY DRIVE" → "Cross-Country Drive" */
export function displayTitle(title: string): string {
  return title
    .toLowerCase()
    .split(' ')
    .map((word, i, words) =>
      i > 0 && i < words.length - 1 && SMALL_WORDS.has(word)
        ? word
        : word.replace(/(^|-)(\p{L})/gu, (_, sep: string, ch: string) => sep + ch.toUpperCase())
    )
    .join(' ')
}

export function filmPath(film: Pick<FilmData, 'id'>): string {
  return `/works/${film.id}`
}

function inDevelopment(film: FilmData): boolean {
  return /in development/i.test(film.type)
}

/** Released films: everything with a year that is not still in development */
export function isReleased(film: FilmData): boolean {
  return !inDevelopment(film) && !!film.year
}

/** "Mambo Maternica (2026) | A Film by Borbála Nagy" */
export function filmSeoTitle(film: FilmData): string {
  const name = displayTitle(film.title)
  const year = film.year ? ` (${film.year})` : ''
  const byline = inDevelopment(film) ? `A Film Project by ${PERSON_NAME}` : `A Film by ${PERSON_NAME}`
  return `${name}${year} | ${byline}`
}

/** Whole sentences from the start of `text`, as many as fit in `max` characters (at least one) */
export function leadingSentences(text: string, max = 160): string {
  const sentences = text.trim().split(/(?<=[.!?])\s+/)
  let result = sentences[0]
  for (const sentence of sentences.slice(1)) {
    if (`${result} ${sentence}`.length > max) break
    result = `${result} ${sentence}`
  }
  return result
}

export function filmSeoDescription(film: FilmData): string {
  return film.seoDescription || leadingSentences(film.synopsis)
}

export function filmMetadata(film: FilmData): Metadata {
  const title = filmSeoTitle(film)
  const description = filmSeoDescription(film)
  const path = filmPath(film)
  const image = film.images?.[0]
  const images = image ? [{ url: image, alt: `${displayTitle(film.title)} – film still` }] : []

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: `${PERSON_NAME} - Film Director, Scriptwriter`,
      url: path,
      title,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.map((i) => i.url),
    },
  }
}

const personRef = { '@id': PERSON_ID }

/** "92'" → "PT92M" */
function isoDuration(duration?: string): string | undefined {
  const minutes = duration?.match(/^(\d+)\s*'?$/)?.[1]
  return minutes ? `PT${minutes}M` : undefined
}

function names(list?: string): string[] {
  return (list || '').split(',').map((s) => s.trim()).filter(Boolean)
}

function personOrRef(name: string) {
  return name === PERSON_NAME ? personRef : { '@type': 'Person', name }
}

/** Movie + breadcrumb JSON-LD for a film page. Uses only facts that the page shows. */
export function filmJsonLd(film: FilmData): object[] {
  const url = absoluteUrl(filmPath(film))
  const name = displayTitle(film.title)

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Works', item: absoluteUrl('/works') },
      { '@type': 'ListItem', position: 3, name, item: url },
    ],
  }

  if (!isReleased(film)) return [breadcrumb]

  const director = film.writtenAndDirectedBy || film.directedBy
  const writers = film.writtenAndDirectedBy ? [film.writtenAndDirectedBy] : names(film.script || film.coAuthor)
  if (film.writtenAndDirectedBy && film.coAuthor) writers.push(...names(film.coAuthor))

  const awards = (film.awards || []).map((a) => (a.festival ? `${a.festival} – ${a.award}` : a.award))

  const movie: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    '@id': `${url}#movie`,
    name,
    url,
    description: film.synopsis,
    dateCreated: film.year,
    image: (film.images || []).map(absoluteUrl),
  }
  if (film.originalTitle) movie.alternateName = film.originalTitle
  if (director) movie.director = names(director).map(personOrRef)
  if (writers.length) movie.author = writers.map(personOrRef)
  if (film.mainCast?.length) movie.actor = film.mainCast.map((actor) => ({ '@type': 'Person', name: actor }))
  if (isoDuration(film.duration)) movie.duration = isoDuration(film.duration)
  if (film.language) movie.inLanguage = names(film.language)
  if (awards.length) movie.award = awards

  return [movie, breadcrumb]
}
