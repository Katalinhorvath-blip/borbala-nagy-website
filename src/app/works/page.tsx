import Link from 'next/link'
import Image from 'next/image'
import Header from '../components/Header'
import { films, commercials } from '../content'
import CommercialsTileMedia from '../components/CommercialsTileMedia'

export default function Works() {
  return (
    <div className="works-container">
      <Header />
      
      {/* Main Content */}
      <div className="works-main-content">
        {/* Works Grid Container */}
        <div className="works-grid-container">
          {/* Single responsive grid for all films */}
          <div className="works-grid">
            {films.map((film) => (
              <Link
                key={film.id}
                href={`/works/${film.id}`}
                className="film-card"
              >
                <Image
                  src={film.images[0]}
                  alt={film.title}
                  fill
                  style={{ objectFit: 'cover', objectPosition: film.tilePosition || '50% 50%' }}
                />
                <div className={`film-info-overlay ${film.type === 'Feature' ? 'compact' : ''}`}>
                  <div className="film-category">{film.type.toUpperCase()}</div>
                  <div>
                    <h3 className="film-title">{film.title}</h3>
                    <p className="film-details">
                      {film.duration && film.year ? `${film.duration}, ${film.year}` : 
                       film.duration ? film.duration :
                       film.year ? film.year : ''}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
            <Link href="/works/commercials" className="film-card">
              <CommercialsTileMedia sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="film-info-overlay">
                <div>
                  <h3 className="film-title">{commercials.title}</h3>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Copyright Footer */}
      <div className="copyright-footer">
        © 2026 Borbála Nagy. All rights reserved.
      </div>
    </div>
  )
}