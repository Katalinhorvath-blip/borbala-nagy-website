'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import HomeWorks from './HomeWorks'
import AboutText from './content/AboutText'
import VisionText from './content/VisionText'
import PressContent from './content/PressContent'
import ContactContent from './content/ContactContent'
import { useParallax } from './useParallax'

/**
 * Everything below the homepage video (experiment): About, Vision, Works,
 * Press and Contact on one scrolling page. The texts come from the same
 * components as the separate pages, so they only need editing in one place.
 */
export default function HomeSections() {
  useParallax()

  // Hero → content transition: as the video scrolls away it eases into the
  // page colour (0 at the top, so the homepage itself looks unchanged)
  useEffect(() => {
    const root = document.documentElement
    let raf = 0
    const update = () => {
      raf = 0
      const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight))
      root.style.setProperty('--hero-p', p.toFixed(3))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
      root.style.removeProperty('--hero-p')
    }
  }, [])

  // About / Vision text: each paragraph rises gently into focus as it arrives
  useEffect(() => {
    const root = document.querySelector('.home-sections')
    if (!root) return
    const parts = root.querySelectorAll<HTMLElement>(
      '.home-about .bio-text-span, .home-vision .vision-quote, .home-vision .bio-text-span'
    )
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.classList.add('reveal-ready')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    parts.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="home-sections">
      <section id="about" className="home-section home-about home-split" aria-label="About">
        <figure className="home-portrait">
          <span className="home-portrait-frame">
            <span className="parallax-inner" data-parallax="0.1">
              <Image
                src="/images/about/about-portrait-hq.jpg"
                alt="Borbála Nagy"
                fill
                quality={95}
                sizes="(max-width: 768px) 100vw, 42vw"
                style={{ objectFit: 'cover', objectPosition: '30% 35%' }}
              />
            </span>
          </span>
          <figcaption>Photo: Sára Salamon</figcaption>
        </figure>
        <div className="home-split-text" data-parallax="-0.04">
          <AboutText />
        </div>
      </section>

      <section
        id="vision"
        className="home-section home-vision home-split is-reversed"
        aria-labelledby="vision-title"
      >
        <div className="home-split-text" data-parallax="-0.04">
          <h2 id="vision-title" className="home-section-label">Vision</h2>
          <VisionText />
        </div>
        <figure className="home-portrait">
          {/* Whole photo stays in view (no inner drift) so her bare feet are never cropped */}
          <span className="home-portrait-frame" data-parallax="0.05">
            <Image
              src="/images/vision/vision-portrait-hq.jpg"
              alt="Borbála Nagy, dressed up and barefoot, leaning against a white wall"
              fill
              quality={95}
              sizes="(max-width: 768px) 100vw, 42vw"
              style={{ objectFit: 'cover', objectPosition: '50% 100%' }}
            />
          </span>
          <figcaption>Photo: Sára Salamon</figcaption>
        </figure>
      </section>

      <HomeWorks />

      <section id="press" className="home-section home-press" aria-label="Press">
        <PressContent />
      </section>

      <section id="contact" className="home-section home-contact" aria-labelledby="contact-title">
        <h2 id="contact-title" className="home-section-label">Contact</h2>
        <ContactContent />
      </section>
    </div>
  )
}
