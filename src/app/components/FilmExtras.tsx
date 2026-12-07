'use client'

import Image from 'next/image'

/*
 * Awards, nominations, festival invitations, production / financing logos and
 * poster of a film. Taken over unchanged from the old film pop-up, so the
 * normalised logo sizes and layouts stay exactly as they were.
 */

export interface Award {
  festival?: string
  award: string
  year: string
  location: string
  highlighted?: boolean
  featured?: boolean
  image?: string
}

export interface Nomination {
  festival: string
  nomination: string
  year: string
  location: string
  highlighted?: boolean
  image?: string
}

export interface Invitation {
  name: string
  festival?: string
  location?: string
  year?: string
  highlighted?: boolean
  image?: string
}

export interface Festival {
  title?: string
  body: string
  location?: string
  year?: string
  highlighted?: boolean
  image?: string
  imageScale?: number
}

export interface FilmData {
  id: string
  title: string
  type: string
  duration?: string
  year?: string
  language?: string
  originalTitle?: string
  synopsis: string
  /** Search/share description (complete sentences); defaults to the synopsis' opening sentences */
  seoDescription?: string
  images: string[]
  
  // Core production info from your document
  writtenAndDirectedBy?: string
  directedBy?: string
  coAuthor?: string
  script?: string
  producer?: string
  coProducers?: string[]
  directorOfPhotography?: string
  editing?: string
  soundDesign?: string
  originalScore?: string
  
  // Cast information
  mainCast?: string[]
  
  // Financing
  financedBy?: string[]
  fundedBy?: string[]
  
  // Awards and recognition
  awards?: Award[]
  nominations?: Nomination[]
  nominee?: string
  specialMention?: string
  
  // Festival information
  festivals?: (string | Festival)[]
  invitations?: (string | Invitation)[]
  
  // Producer logos
  producerLogos?: string[] // deprecated - use productionLogos and financingLogos
  productionLogos?: string[]
  financingLogos?: string[]
  
  // Additional notes
  basedOn?: string
  
  // Media
  trailer?: string
  
  // Poster
  posterImage?: string
  /** Where to anchor the opening image on the film page (CSS object-position) */
  heroPosition?: string
  /** Keep the opening image still (no scroll drift), so heroPosition decides the framing */
  heroStill?: boolean
  /** Lift the opening image by this % of the screen, so its bottom sits above the title */
  heroLift?: number
  /** Framing of the image on the works tiles (CSS object-position); keeps it still */
  tilePosition?: string
  /** Stills shown in their own shape instead of 16:9, e.g. { "/images/x.png": "1600 / 714" } */
  imageRatios?: Record<string, string>
}


export function FilmRecognition({ film }: { film: FilmData }) {
  return (
    <>
          {/* Awards */}
          {film.awards && film.awards.length > 0 && (
            <div className="film-modal-section">
              <h3>Awards</h3>
              
              {/* Featured Awards - Top two awards using highlighted style */}
              {film.awards.some(award => award.featured) && (
                <div className="highlighted-items-container featured-two-items">
                  {film.awards
                    .filter(award => award.featured)
                    .map((award, index) => (
                      <div key={`featured-${index}`} className="highlighted-item">
                        {award.image && (
                          <div className="highlight-image logo-box">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={award.image}
                              alt={`${award.award} - ${award.festival}`}
                              className="logo-img"
                            />
                          </div>
                        )}
                        <div className="award-text">
                          <p><strong>{award.award}</strong></p>
                          <p>{award.festival}</p>
                          {(award.location || award.year) && (
                            <p>{[award.location, award.year].filter(Boolean).join(', ')}</p>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              )}
              
              {/* Other Highlighted Awards - 3 per row */}
              {film.awards.some(award => award.highlighted && !award.featured) && (
                <div className="highlighted-items-container three-items">
                  {film.awards
                    .filter(award => award.highlighted && !award.featured)
                    .map((award, index) => (
                      <div key={`highlighted-${index}`} className="highlighted-item">
                        {award.image && (
                          <div className="highlight-image logo-box">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={award.image}
                              alt={`${award.award} - ${award.festival}`}
                              className="logo-img"
                            />
                          </div>
                        )}
                        <div className="award-text">
                          <p><strong>{award.award}</strong></p>
                          <p>{award.festival}</p>
                          {(award.location || award.year) && (
                            <p>{[award.location, award.year].filter(Boolean).join(', ')}</p>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              )}
              
              {/* Regular Awards */}
              <div>
                {film.awards
                  .filter(award => !award.highlighted)
                  .map((award, index) => (
                    <div key={`regular-${index}`}>
                      <p><strong>{award.award}</strong></p>
                      <p>{award.festival}</p>
                      {(award.location || award.year) && (
                        <p>{[award.location, award.year].filter(Boolean).join(', ')}</p>
                      )}
                    </div>
                  ))}
              </div>
              
              {film.nominee && (
                <p><strong>Nominee:</strong> {film.nominee}</p>
              )}
              
              {film.specialMention && (
                <p><strong>Special mention:</strong> {film.specialMention}</p>
              )}
            </div>
          )}

          {/* Nominations */}
          {film.nominations && film.nominations.length > 0 && (
            <div className="film-modal-section">
              <h3>Nominations</h3>
              
              {/* Highlighted Nominations in a row */}
              {film.nominations.some(nomination => nomination.highlighted) && (
                <div className={`highlighted-items-container ${
                  (film.nominations?.filter(nomination => nomination.highlighted).length === 2) ? 'two-items' : ''
                }`}>
                  {film.nominations
                    .filter(nomination => nomination.highlighted)
                    .map((nomination, index) => (
                      <div key={`highlighted-${index}`} className="highlighted-item">
                        {nomination.image && (
                          <div className="highlight-image logo-box">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={nomination.image}
                              alt={`${nomination.nomination} - ${nomination.festival}`}
                              className="logo-img"
                            />
                          </div>
                        )}
                        <div className="nomination-text">
                          <p><strong>{nomination.nomination}</strong></p>
                          <p>{nomination.festival}</p>
                          {(nomination.location || nomination.year) && (
                            <p>{[nomination.location, nomination.year].filter(Boolean).join(', ')}</p>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              )}
              
              {/* Regular Nominations */}
              <div>
                {film.nominations
                  .filter(nomination => !nomination.highlighted)
                  .map((nomination, index) => (
                    <div key={`regular-${index}`}>
                      <p><strong>{nomination.nomination}</strong></p>
                      <p>{nomination.festival}</p>
                      {(nomination.location || nomination.year) && (
                        <p>{[nomination.location, nomination.year].filter(Boolean).join(', ')}</p>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Invitations */}
          {film.invitations && film.invitations.length > 0 && (
            <div className="film-modal-section">
              <h3>Invitations</h3>
              
              {/* Highlighted Invitations in a row */}
              {film.invitations.some(invitation => 
                typeof invitation === 'object' && invitation.highlighted
              ) && (
                <div className={`highlighted-items-container ${
                  (() => {
                    const highlightedCount = film.invitations.filter(invitation => 
                      typeof invitation === 'object' && invitation.highlighted
                    ).length;
                    if (highlightedCount === 2) return 'two-items';
                    if (highlightedCount === 4) return 'four-items';
                    return '';
                  })()
                }`}>
                  {film.invitations
                    .filter(invitation => 
                      typeof invitation === 'object' && invitation.highlighted
                    )
                    .map((invitation, index) => {
                      const inv = invitation as Invitation;
                      const highlightedCount = film.invitations?.filter(invitation => 
                        typeof invitation === 'object' && invitation.highlighted
                      ).length || 0;
                      return (
                        <div key={`highlighted-${index}`} className="highlighted-item">
                          {inv.image && (
                            <div className="highlight-image logo-box">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={inv.image}
                                alt={`${inv.name} invitation`}
                                className="logo-img"
                              />
                            </div>
                          )}
                          <div className="invitation-text">
                            <p><strong>{inv.name}</strong></p>
                            {inv.festival && <p>{inv.festival}</p>}
                            {(inv.location || inv.year) && (
                              <p>{[inv.location, inv.year].filter(Boolean).join(', ')}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
              
              {/* Regular Invitations */}
              <div>
                {film.invitations
                  .filter(invitation => 
                    typeof invitation === 'string' || 
                    (typeof invitation === 'object' && !invitation.highlighted)
                  )
                  .map((invitation, index) => {
                    if (typeof invitation === 'string') {
                      return <p key={`regular-string-${index}`}>{invitation}</p>
                    } else {
                      const inv = invitation as Invitation;
                      return (
                        <div key={`regular-object-${index}`}>
                          <p><strong>{inv.name}</strong></p>
                          {inv.festival && <p>{inv.festival}</p>}
                          {(inv.location || inv.year) && (
                            <p>{[inv.location, inv.year].filter(Boolean).join(', ')}</p>
                          )}
                        </div>
                      )
                    }
                  })}
              </div>
            </div>
          )}

          {/* Festivals */}
          {film.festivals && film.festivals.length > 0 && (
            <div className="film-modal-section">
              <h3>Festivals</h3>
              
              {/* Highlighted festivals with logos */}
              <div className="highlighted-items-container three-items">
                {film.festivals.filter(f => typeof f === 'object' && f.highlighted && f.image).map((festival, index) => {
                  const fest = festival as Festival
                  return (
                    <div key={index} className="highlighted-item">
                      {fest.image && (
                        <div className="highlight-image logo-box">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={fest.image}
                            alt={fest.body}
                            className="logo-img"
                            style={{ transform: fest.imageScale ? `scale(${fest.imageScale})` : undefined }}
                          />
                        </div>
                      )}
                      <div className="festival-text">
                        {fest.title && <p className="festival-title">{fest.title}</p>}
                        <p className="festival-body">{fest.body}</p>
                        {fest.location && fest.year && (
                          <p className="festival-location">{fest.location}, {fest.year}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
              
              {/* Simple text list of festivals */}
              {(() => {
                const simpleStrings = film.festivals.filter(f => typeof f === 'string') as string[]
                const objectsWithoutHighlight = film.festivals
                  .filter(f => typeof f === 'object' && (!f.highlighted || !f.image))
                  .map(f => {
                    const fest = f as Festival
                    return `${fest.body}${fest.location && fest.year ? ` (${fest.location}, ${fest.year})` : ''}`
                  })
                const allSimple = [...simpleStrings, ...objectsWithoutHighlight]
                
                return allSimple.length > 0 ? (
                  <p>{allSimple.join(', ')}</p>
                ) : null
              })()}
            </div>
          )}
    </>
  )
}

export function FilmProductionLogos({ film }: { film: FilmData }) {
  return (
    <>
            {/* Production Logos */}
            {film.productionLogos && film.productionLogos.length > 0 && (
              <div className="highlighted-items-container">
                {film.productionLogos.map((logo, index) => (
                  <div key={`production-logo-${index}`} className="highlighted-item">
                    <div className="highlight-image">
                      <Image
                        src={logo}
                        alt={`Production company logo ${index + 1}`}
                        width={150}
                        height={100}
                        style={{ objectFit: 'contain' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          {/* Financed By */}
          {film.financedBy && film.financedBy.length > 0 && (
            <div className="film-modal-section">
              <h3>Financed by</h3>
              <div>
                {film.financedBy.map((financier, index) => (
                  <p key={index}>{financier}</p>
                ))}
              </div>
            </div>
          )}

          {/* Funded By */}
          {film.fundedBy && film.fundedBy.length > 0 && (
            <div className="film-modal-section">
              <div>
                {film.fundedBy.map((funder, index) => (
                  <p key={index}>{funder}</p>
                ))}
              </div>
            </div>
          )}

          {/* Financing Logos at Bottom */}
          {film.financingLogos && film.financingLogos.length > 0 && (
            <div className="financing-logos-bottom">
              {film.financingLogos.map((logo, index) => {
                const isNFI = logo.includes('nfi.png');
                return (
                  <div key={`financing-logo-${index}`} className="financing-logo-item">
                    <Image
                      src={logo}
                      alt={`Financing organization logo ${index + 1}`}
                      width={isNFI ? 60 : 80}
                      height={isNFI ? 40 : 53}
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                );
              })}
            </div>
          )}

          {/* Poster Section */}
          {film.posterImage && (
            <div className="film-modal-section poster-section">
              <div className="poster-separator"></div>
              <div className="poster-container">
                <Image
                  src={film.posterImage}
                  alt={`${film.title} poster`}
                  width={400}
                  height={600}
                  style={{ objectFit: 'contain', maxWidth: '100%', height: 'auto' }}
                />
              </div>
            </div>
          )}
    </>
  )
}
