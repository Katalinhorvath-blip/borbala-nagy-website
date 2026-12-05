'use client'

import { useEffect } from 'react'

/**
 * Soft parallax for every element with a `data-parallax` attribute inside the
 * page. The value is a speed factor: positive values drift up faster than the
 * scroll, negative ones lag behind. Movement is eased, so images keep settling
 * for a moment after the scroll stops, which gives a sense of depth.
 *
 * The offset is written to the CSS variable --py; CSS decides how to use it.
 * Each element is measured by its parent, so its own movement never feeds back.
 */
export function useParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    type Item = { el: HTMLElement; speed: number; y: number }
    let items: Item[] = []
    const collect = () => {
      items = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]')).map((el) => ({
        el,
        speed: parseFloat(el.dataset.parallax || '0'),
        y: 0,
      }))
    }
    collect()

    let raf = 0
    const tick = () => {
      const vh = window.innerHeight
      for (const item of items) {
        const box = (item.el.parentElement || item.el).getBoundingClientRect()
        if (box.bottom < -vh || box.top > vh * 2) continue
        const fromCentre = box.top + box.height / 2 - vh / 2
        const target = -fromCentre * item.speed
        item.y += (target - item.y) * 0.08
        item.el.style.setProperty('--py', `${item.y.toFixed(2)}px`)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', collect)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', collect)
    }
  }, [])
}
