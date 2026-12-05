import type { Metadata } from 'next'
import CommercialsPage from '../../components/CommercialsPage'
import { commercials, workSequence } from '../../content'

export const metadata: Metadata = {
  title: 'Commercial works – Borbála Nagy',
  description: commercials.works.map((work) => `${work.title} (${work.year})`).join(', '),
}

export default function CommercialsRoute() {
  const index = workSequence.findIndex((item) => item.id === commercials.id)
  const prev = workSequence[(index - 1 + workSequence.length) % workSequence.length]
  const next = workSequence[(index + 1) % workSequence.length]
  return <CommercialsPage prev={prev} next={next} />
}
