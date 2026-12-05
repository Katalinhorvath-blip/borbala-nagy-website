'use client'

import Link from 'next/link'
import Image from 'next/image'
import Header from './Header'
import { FilmData, FilmProductionLogos, FilmRecognition } from './FilmExtras'
import { useParallax } from './useParallax'

type Neighbour = { id: string; title: string }

type Props = {
  film: FilmData
  prev: Neighbour
  next: Neighbour
}

/** A film's own page (replaces the old pop-up). */
export default function FilmPage({ film, prev, next }: Props) {
  useParallax()

  const meta = [film.type, film.duration, film.year].filter(Boolean).join(' · ')
  const [heroImage, ...gallery] = film.images || []

  const crew: [string, string | undefined][] = [
    ['Written & directed by', film.writtenAndDirectedBy],
    ['Directed by', film.directedBy],
    ['Script', film.script],
    ['Co-author', film.coAuthor],
    [film.coProducers && film.coProducers.length > 0 ? 'Producers' : 'Producer', film.producer],
    ['Co-producers', film.coProducers?.join(', ')],
    ['Director of Photography', film.directorOfPhotography],
    ['Editing', film.editing],
    ['Sound Design', film.soundDesign],
    ['Original Score', film.originalScore],
    ['Language', film.language],
    ['Original title', film.originalTitle],
  ]

  const hasRecognition =
    !!film.awards?.length || !!film.nominations?.length || !!film.invitations?.length || !!film.festivals?.length
  const hasLogos =
    !!film.productionLogos?.length ||
    !!film.financedBy?.length ||
    !!film.fundedBy?.length ||
    !!film.financingLogos?.length ||
    !!film.posterImage

  return (
    <div className="film-page home-scroll">
      <Header variant="overlay" />

      {/* Full-bleed opening still with the title */}
      <section className="film-hero">
        {heroImage && (
          <span className="film-hero-media">
            <span
              className={`parallax-inner${film.heroStill ? ' is-still' : ''}${film.heroLift ? ' is-lifted' : ''}`}
              data-parallax={film.heroStill ? undefined : '0.15'}
              style={film.heroLift ? { bottom: `${film.heroLift}%` } : undefined}
            >
              <Image
                src={heroImage}
                alt=""
                fill
                priority
                sizes="100vw"
                style={{ objectFit: 'cover', objectPosition: film.heroPosition || '50% 50%' }}
              />
            </span>
          </span>
        )}
        <div className="film-hero-text">
          <p className="film-hero-meta">{meta}</p>
          <h1 className="film-hero-title">{film.title}</h1>
        </div>
      </section>

      {/* Synopsis + credits */}
      <section className="film-intro">
        <div className="film-synopsis">
          <p>{film.synopsis}</p>
          {film.basedOn && <p className="film-based-on">{film.basedOn}</p>}
        </div>
        <div className="film-credits">
          <dl>
            {crew
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label} className="film-credit">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
          {film.mainCast && film.mainCast.length > 0 && (
            <div className="film-credit">
              <dt>Main cast</dt>
              <dd>
                {film.mainCast.map((actor) => (
                  <span key={actor} className="film-cast-name">
                    {actor}
                  </span>
                ))}
              </dd>
            </div>
          )}
        </div>
      </section>

      {film.trailer && (
        <section className="film-trailer">
          <div className="film-trailer-frame">
            <iframe
              src={film.trailer}
              title={`${film.title} – trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {/* Stills, edge to edge, alternating sides */}
      {gallery.length > 0 && (
        <section className="film-gallery" aria-label="Stills">
          {gallery.map((src, i) => (
            <figure
              key={src}
              className={`film-still ${i % 2 === 0 ? 'is-right' : 'is-left'}`}
              style={film.imageRatios?.[src] ? { aspectRatio: film.imageRatios[src] } : undefined}
            >
              <span
                className={`parallax-inner${film.imageRatios?.[src] ? ' is-still' : ''}`}
                data-parallax={film.imageRatios?.[src] ? undefined : '0.1'}
              >
                <Image
                  src={src}
                  alt={`${film.title} – still ${i + 2}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 70vw"
                  style={{ objectFit: 'cover' }}
                />
              </span>
            </figure>
          ))}
        </section>
      )}

      {/* Awards, festivals and logos on a light "paper" panel so every logo stays legible */}
      {(hasRecognition || hasLogos) && (
        <section className="film-paper">
          <div className="film-paper-inner">
            {hasRecognition && <FilmRecognition film={film} />}
            {hasLogos && <FilmProductionLogos film={film} />}
          </div>
        </section>
      )}

      <nav className="film-pager" aria-label="More films">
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
