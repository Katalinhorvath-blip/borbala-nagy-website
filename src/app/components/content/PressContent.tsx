'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import ImageModal from '../ImageModal'

type PressLink = { name: string; url: string }
type PressGroup = { label: string; links: PressLink[] }

/**
 * Selected press, by language. Newest first: add new links at the top of
 * "Latest", except that W by Roadster stays first in the Hungarian list.
 * An outlet may appear in both groups (e.g. Telex then and now).
 */
const PRESS: { title: string; groups: PressGroup[] }[] = [
  {
    title: 'In Hungarian',
    groups: [
      {
        label: 'Latest',
        links: [
          { name: 'W by Roadster', url: 'https://w.roadster.hu/culture/nagy-borbala-interju-tedxlibertybridgewomen' },
          { name: 'Népszava', url: 'https://nepszava.hu/3314589_nagy-borbala-berlin-filmrendezo-interju' },
          { name: 'WMN', url: 'https://wmn.hu/kult/66733-nagy-borbala-rendezo-mambo-maternica-interju' },
          { name: 'Magyar Narancs', url: 'https://magyarnarancs.hu/mikrofilm/nagy-borbala-rendezo-mindenhonnan-az-folyik-hogy-szulj-gyereket-278584' },
          { name: 'Telex', url: 'https://telex.hu/karakter/kultura/2026/03/01/nagy-borbala-interju-mambo-maternica-nok-gyerekvallalas-nfi' },
          { name: 'ELLE', url: 'https://elle.hu/kultura/mambo-maternica-nagy-borbala-interju' },
          { name: 'Filmhu', url: 'https://magyar.film.hu/filmhu/magazin/nagy-borbala-ez-a-film-nem-a-valaszokrol-hanem-a-dilemmakrol-szol.html' },
          { name: 'Kortárs Online', url: 'https://kortarsonline.hu/aktual/interju-nagy-borbala-mambo-maternica-2026.html' },
          { name: 'SVENK', url: 'https://www.youtube.com/watch?v=NNI3iOnbX8g&t=2s' },
          { name: 'Klubrádió', url: 'https://www.klubradio.hu/archivum/folyt-kov-volt-egyszer-egy-nepszabadsag-2026-marcius-12-csutortok-2000-56322' },
          { name: 'Jazzy', url: 'https://open.spotify.com/episode/47H4QCAlkTNeFgQNdYzRB5?si=44a0005f8c5040ce' },
          { name: 'Klasszik – Nyitány', url: 'https://open.spotify.com/episode/0NBqGWIilFadsjVnZRFyGN?si=767c11b8bfb44f40' },
          { name: 'RTL', url: 'https://www.rtlplusz.hu/hirado-p_7724/26-02-22-rtl-hirado-c_13168100' },
        ],
      },
      {
        label: 'Earlier',
        links: [
          { name: 'Filmhu', url: 'https://magyar.film.hu/filmhu/magazin/nagy-borbala-interju-tuleltuk-ember-lett-belolunk-pannonia-dicserete.html' },
          { name: 'Telex', url: 'https://telex.hu/kult/2021/06/02/nagy-borbala-pannonia-dicserete-interju-magyar-film-rovidfilm-rendezo' },
          { name: 'Magyar Narancs', url: 'https://magyarnarancs.hu/mikrofilm/elvarazsol-meglep-nyugtalanit-234375' },
          { name: 'Recorder', url: 'https://recorder.blog.hu/2022/02/22/betetdal_nagy_borbala' },
          { name: 'Klubrádió', url: 'https://www.klubradio.hu/archivum/hangosfilm-szelesvasznu-verzio-2020-december-05-szombat-1330-14408' },
          { name: 'ATV', url: 'https://www.youtube.com/watch?v=He8aEvefOg8&ab_channel=ATVMagyarorsz%C3%A1g' },
        ],
      },
    ],
  },
  {
    title: 'In German',
    groups: [
      {
        label: 'Latest',
        links: [
          { name: 'Deutschlandfunk', url: 'https://www.deutschlandfunk.de/queer-in-ungarn-ein-kultureller-aufbruch-regisseurin-borb-la-nagy-im-gespraech-100.html' },
          { name: 'A Visual Zine', url: 'https://avisualzine.com/2026/04/16/mambo-maternica-von-borbala-nagy-eroeffnet-das-achtung-berlin-filmfestival/' },
          { name: 'Welt der Legenden', url: 'https://welt-der-legenden.de/mambo-maternica-film/' },
          { name: 'Kino-Zeit', url: 'https://www.kino-zeit.de/film-kritiken-trailer/mambo-maternica-2026' },
          { name: 'Tagesspiegel', url: 'https://www.tagesspiegel.de/kultur/ungarische-filmemacherin-zum-regimewechsel-die-menschen-konnten-die-unterdruckung-nicht-mehr-tolerieren-15479507.html' },
          { name: 'Leuchtturm – Tilos Rádió', url: 'https://open.spotify.com/episode/0muSvYO0A94LaLxdI03zy0?si=734f4c6edbe84bbe' },
        ],
      },
      {
        label: 'Earlier',
        links: [
          { name: 'Shortfilm', url: 'https://www.shortfilm.de/fuenf-fragen-an-borbala-nagy/' },
          { name: 'IndieFilmTalk', url: 'https://indiefilmtalk.de/episodes/dffb-sessions-der-deutsche-kurzfilmpreis-2020-und-die-sichtbarkeit-des-kurzfilms/' },
          { name: "Talks'n'Topics", url: 'https://vimeo.com/647639925' },
        ],
      },
    ],
  },
  {
    title: 'In English',
    groups: [
      {
        label: 'All',
        links: [
          { name: 'Variety', url: 'https://variety.com/2020/film/spotlight/cutting-edge-talent-camp-discovering-germanys-next-generation-of-filmmakers-iffmh-1234824515/' },
          { name: 'Film New Europe', url: 'https://www.filmneweurope.com/news/hungary-news/item/125327-production-borbala-nagy-shoots-debut-feature-about-dilemmas-of-motherhood' },
          { name: 'Cineuropa', url: 'https://cineuropa.org/en/newsdetail/464011' },
        ],
      },
    ],
  },
]

/** Selected press + behind-the-scenes gallery, shared by /press and the homepage. */
export default function PressContent() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  // Order on the page: pointing at the camera (large), smiling by the camera
  // (small), in the car (small), green light (large)
  const behindTheSceneImages = [
    {
      src: '/images/behindthescene/image3.png',
      alt: 'Behind the Scene 3'
    },
    {
      src: '/images/behindthescene/image1.png',
      alt: 'Behind the Scene 1'
    },
    {
      src: '/images/behindthescene/image2.png',
      alt: 'Behind the Scene 2'
    },
    {
      src: '/images/behindthescene/image4.png',
      alt: 'Behind the Scene 4'
    }
  ]

  const count = behindTheSceneImages.length
  const closeImageModal = useCallback(() => setSelectedIndex(null), [])
  const showPrev = useCallback(
    () => setSelectedIndex((i) => (i === null ? i : (i - 1 + count) % count)),
    [count]
  )
  const showNext = useCallback(
    () => setSelectedIndex((i) => (i === null ? i : (i + 1) % count)),
    [count]
  )

  return (
    <>
      <div className="press-content">
        {/* SELECTED PRESS */}
        <div className="press-section">
          <h2 className="press-section-title">Selected Press</h2>

          {PRESS.map((language) => (
            <div key={language.title} className="press-subsection">
              <h3 className="press-subsection-title">{language.title}</h3>
              {language.groups.map((group, i) => (
                <div key={i} className={`press-group${group.label === 'Earlier' ? ' is-earlier' : ''}`}>
                  {language.groups.length > 1 && <p className="press-group-title">{group.label}</p>}
                  <div className="press-links">
                    {group.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="press-link"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Behind the Scene Images Gallery */}
        <div className="press-gallery-section">
          <div className="press-gallery-grid">
            {behindTheSceneImages.map((image, index) => (
              <div
                key={index}
                className="press-gallery-item"
                role="button"
                tabIndex={0}
                aria-label={`Open photo ${index + 1}`}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedIndex(index)
                  }
                }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1200}
                  height={800}
                  sizes="(max-width: 768px) 90vw, 60vw"
                  className="press-gallery-thumbnail"
                  style={{ objectFit: 'cover' }}
                />
                <div className="press-gallery-overlay">
                  <span className="press-gallery-zoom">+</span>
                </div>
              </div>
            ))}
          </div>

          {/* Photo Credit */}
          <div className="image-credit">
            Photos: Zsófia Sivák
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedIndex !== null && (
        <ImageModal
          isOpen
          imageSrc={behindTheSceneImages[selectedIndex].src}
          imageAlt={behindTheSceneImages[selectedIndex].alt}
          onClose={closeImageModal}
          onPrev={showPrev}
          onNext={showNext}
          counter={`${selectedIndex + 1} / ${count}`}
        />
      )}
    </>
  )
}
