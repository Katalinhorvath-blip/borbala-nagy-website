'use client'

import Link from 'next/link'
import Header from './Header'
import YouTubePlayer from './YouTubePlayer'
import { commercials, commercialsImage, youtubeId } from '../content'
import CommercialsTileMedia from './CommercialsTileMedia'
import { useParallax } from './useParallax'

type Neighbour = { id: string; title: string }

/** Borbála's commercial works, presented like a film page. */
export default function CommercialsPage({ prev, next }: { prev: Neighbour; next: Neighbour }) {
  useParallax()
  const hasImage = !!commercialsImage()

  return (
    <div className="film-page home-scroll commercials-page">
      <Header variant="overlay" />

      <section className={`film-hero commercials-hero${hasImage ? ' has-image' : ''}`}>
        {hasImage && (
          <span className="film-hero-media">
            <span className="parallax-inner" data-parallax="0.15">
              <CommercialsTileMedia sizes="100vw" />
            </span>
          </span>
        )}
        <div className="film-hero-text">
          <h1 className="film-hero-title">{commercials.title}</h1>
        </div>
      </section>

      <ol className="commercial-list">
        {commercials.works.map((work) => {
          const videos = work.videos
            .map((video) => ({ ...video, id: youtubeId(video.youtube) }))
            .filter((video) => video.id)
          return (
            <li key={work.title} className={`commercial${videos.length ? '' : ' no-video'}`}>
              <div className="commercial-text">
                <p className="commercial-year">{work.year}</p>
                <h2 className="commercial-title">{work.title}</h2>
                <p className="commercial-kind">{work.kind}</p>
                <dl className="commercial-credits">
                  {work.credits.map((credit) => (
                    <div key={credit.label} className="film-credit">
                      <dt>{credit.label}</dt>
                      <dd>{credit.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {videos.length > 0 && (
                <div className={`commercial-videos${videos.length > 1 ? ' is-multiple' : ''}`}>
                  {videos.map((video) => (
                    <figure key={video.id} className="commercial-video">
                      <YouTubePlayer
                        id={video.id}
                        title={`${work.title}${video.label ? ` – ${video.label}` : ''}`}
                      />
                      {video.label && <figcaption>{video.label}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
            </li>
          )
        })}
      </ol>

      <nav className="film-pager" aria-label="More works">
        <Link href={`/works/${prev.id}`} className="film-pager-link is-prev">
          <span className="film-pager-label">Previous</span>
          <span className="film-pager-title">{prev.title}</span>
        </Link>
        <Link href={`/works/${next.id}`} className="film-pager-link is-next">
          <span className="film-pager-label">Next</span>
          <span className="film-pager-title">{next.title}</span>
        </Link>
      </nav>

      <footer className="home-scroll-footer">© 2026 Borbála Nagy. All rights reserved.</footer>
    </div>
  )
}
