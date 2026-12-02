import Header from './components/Header'
import HomeVideo from './components/HomeVideo'
import { homeVideo } from './homeVideo'

export default function Home() {
  return (
    <div className="home-cinema">
      <HomeVideo config={homeVideo} />

      <Header variant="overlay" />

      <h1 className="visually-hidden">Borbála Nagy – Filmmaker</h1>

      <footer className="home-cinema-footer">
        © 2026 Borbála Nagy. All rights reserved.
      </footer>
    </div>
  )
}
