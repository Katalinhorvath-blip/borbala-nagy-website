import type { Metadata } from 'next'
import CommercialsPage from '../../components/CommercialsPage'
import { commercials, commercialsImage, workSequence } from '../../content'
import { defaultOpenGraph } from '../../site'

const title = 'Commercial works – Borbála Nagy'
const description = commercials.works.map((work) => `${work.title} (${work.year})`).join(', ')
const image = commercialsImage()

export const metadata: Metadata = {
  // absolute: the title already names her, so skip the "| Borbála Nagy" template
  title: { absolute: title },
  description,
  alternates: { canonical: '/works/commercials' },
  openGraph: {
    ...defaultOpenGraph,
    url: '/works/commercials',
    title,
    description,
    images: image ? [image] : defaultOpenGraph.images,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: image ? [image] : undefined,
  },
}

export default function CommercialsRoute() {
  const index = workSequence.findIndex((item) => item.id === commercials.id)
  const prev = workSequence[(index - 1 + workSequence.length) % workSequence.length]
  const next = workSequence[(index + 1) % workSequence.length]
  return <CommercialsPage prev={prev} next={next} />
}
