import Image from 'next/image'
import { commercials, commercialsImage } from '../content'

/**
 * Picture for the "Commercial works" tile: a chosen still, else the first
 * video's frame from YouTube, else a typographic card listing the works.
 */
export default function CommercialsTileMedia({ sizes }: { sizes: string }) {
  const src = commercialsImage()

  if (src.startsWith('/')) {
    return <Image src={src} alt="" fill sizes={sizes} style={{ objectFit: 'cover' }} />
  }

  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" loading="lazy" className="commercials-tile-img" />
  }

  return (
    <span className="commercials-tile-card" aria-hidden="true">
      <span className="commercials-tile-heading">Commercial works</span>
      <span className="commercials-tile-list">
        {commercials.works.map((work) => (
          <span key={work.title} className="commercials-tile-row">
            <span>{work.title}</span>
            <span>{work.year}</span>
          </span>
        ))}
      </span>
    </span>
  )
}
