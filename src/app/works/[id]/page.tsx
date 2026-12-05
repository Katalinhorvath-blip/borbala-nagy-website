import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { films, workSequence } from '../../content'
import FilmPage from '../../components/FilmPage'
import type { FilmData } from '../../components/FilmExtras'

type Params = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return films.map((film) => ({ id: film.id }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params
  const film = films.find((f) => f.id === id)
  if (!film) return {}
  const title = film.title.charAt(0) + film.title.slice(1).toLowerCase()
  return {
    title: `${title} – Borbála Nagy`,
    description: film.synopsis?.slice(0, 160),
    openGraph: { images: film.images?.[0] ? [film.images[0]] : [] },
  }
}

export default async function FilmRoute({ params }: Params) {
  const { id } = await params
  const index = films.findIndex((f) => f.id === id)
  if (index === -1) notFound()

  // Films and the commercials page run as one sequence
  const position = workSequence.findIndex((item) => item.id === id)
  const prev = workSequence[(position - 1 + workSequence.length) % workSequence.length]
  const next = workSequence[(position + 1) % workSequence.length]

  return (
    <FilmPage
      film={films[index] as FilmData}
      prev={{ id: prev.id, title: prev.title }}
      next={{ id: next.id, title: next.title }}
    />
  )
}
