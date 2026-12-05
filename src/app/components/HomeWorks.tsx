'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { films, commercials, commercialsImage } from '../content'
import CommercialsTileMedia from './CommercialsTileMedia'

/**
 * Homepage works list (experiment). Large stills run edge to edge, alternating
 * from the left and the right side of the page; each image drifts slightly
 * inside its frame (parallax). Clicking a film opens its own page.
 */
export default function HomeWorks() {
  const listRef = useRef<HTMLOListElement>(null)

  // Fade each film in as it scrolls into view
  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>('.home-work')
    if (!items) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -12% 0px' }
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="works" className="home-works" aria-labelledby="works-title">
      <h2 id="works-title" className="home-section-label home-works-label">Works</h2>

      <ol ref={listRef} className="home-works-list">
        {films.map((film, i) => (
          <li key={film.id} className={`home-work ${i % 2 === 0 ? 'is-left' : 'is-right'}`}>
            <Link href={`/works/${film.id}`} className="home-work-link">
              <span className="home-work-media">
                <span
                  className={`parallax-inner${film.tilePosition ? ' is-still' : ''}`}
                  data-parallax={film.tilePosition ? undefined : '0.12'}
                >
                  <Image
                    src={film.images[0]}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    style={{ objectFit: 'cover', objectPosition: film.tilePosition || '50% 50%' }}
                  />
                </span>
              </span>
              <span className="home-work-caption">
                <span className="home-work-title">{film.title}</span>
                <span className="home-work-meta">
                  {[film.type, film.year].filter(Boolean).join(' · ')}
                </span>
              </span>
            </Link>
          </li>
        ))}
        <li className={`home-work ${films.length % 2 === 0 ? 'is-left' : 'is-right'}`}>
          <Link href="/works/commercials" className="home-work-link">
            <span className="home-work-media">
              {commercialsImage() ? (
                <span className="parallax-inner" data-parallax="0.12">
                  <CommercialsTileMedia sizes="(max-width: 768px) 100vw, 40vw" />
                </span>
              ) : (
                // the text-only card stays still, so nothing gets cut off
                <CommercialsTileMedia sizes="(max-width: 768px) 100vw, 40vw" />
              )}
            </span>
            <span className="home-work-caption">
              <span className="home-work-title">{commercials.title}</span>
            </span>
          </Link>
        </li>
      </ol>
    </section>
  )
}
