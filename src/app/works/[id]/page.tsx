import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { films, workSequence } from '../../content'
import FilmPage from '../../components/FilmPage'
import type { FilmData } from '../../components/FilmExtras'
import { filmJsonLd, filmMetadata } from '../../filmSeo'
import { jsonLdString } from '../../site'

type Params = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return films.map((film) => ({ id: film.id }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params
  const film = films.find((f) => f.id === id)
  if (!film) return {}
  return filmMetadata(film as FilmData)
}

export default async function FilmRoute({ params }: Params) {
  const { id } = await params
  const index = films.findIndex((f) => f.id === id)
  if (index === -1) notFound()

  // Films and the commercials page run as one sequence
  const position = workSequence.findIndex((item) => item.id === id)
  const prev = workSequence[(position - 1 + workSequence.length) % workSequence.length]
  const next = workSequence[(position + 1) % workSequence.length]

  const film = films[index] as FilmData

  return (
    <>
      <FilmPage
        film={film}
        prev={{ id: prev.id, title: prev.title }}
        next={{ id: next.id, title: next.title }}
      />
      {filmJsonLd(film).map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
      ))}
    </>
  )
}
