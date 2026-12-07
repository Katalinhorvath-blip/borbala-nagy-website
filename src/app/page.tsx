import type { Metadata } from 'next'
import Header from './components/Header'
import HomeVideo from './components/HomeVideo'
import HomeSections from './components/HomeSections'
import { homeVideo } from './homeVideo'
import { defaultOpenGraph } from './site'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { ...defaultOpenGraph, url: '/' },
}

export default function Home() {
  return (
    <div className="home-scroll">
      <Header variant="overlay" />

      <div className="home-cinema">
        <HomeVideo config={homeVideo} />

        <h1 className="visually-hidden">Borbála Nagy – Film Director, Scriptwriter</h1>

        <a href="#about" className="home-scroll-hint" aria-label="Scroll down">
          <svg width="28" height="14" viewBox="0 0 28 14" aria-hidden="true" focusable="false">
            <path d="M1 1l13 12L27 1" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </a>
      </div>

      <HomeSections />

      <footer className="home-scroll-footer">
        © 2026 Borbála Nagy. All rights reserved.
      </footer>
    </div>
  )
}
