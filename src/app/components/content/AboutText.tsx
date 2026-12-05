import Link from 'next/link'

/** About biography text, shared by /about and the homepage. */
export default function AboutText() {
  return (
    <div className="bio-text">
      <span className="bio-text-span">
        Borbála Nagy is an acclaimed scriptwriter-director, dividing her time between Berlin and Budapest. She develops feature and series projects while also open to collaborating with other artists.
      </span>
      <br/><br/>
      <span className="bio-text-span">
        Born into a family of dancers in Hungary, she studied Literature, Linguistics, and Movie Sciences in Budapest and Utrecht. She began her career as a journalist. Upon moving to Germany, she studied directing at the German Film and Television Academy Berlin (DFFB).
      </span>
      <br/><br/>
      <span className="bio-text-span">
        After having won the German Short Film Award in Gold for{' '}
        {/* Keep the comma on the same line as the link on small screens */}
        <span className="nowrap">
          <Link href="/works/land-of-glory" className="film-link-button">
            Land of Glory
          </Link>,
        </span>{' '}
        she released her first feature film,{' '}
        <span className="nowrap">
          <Link href="/works/mambo-maternica" className="film-link-button">
            Mambo Maternica
          </Link>,
        </span>{' '}
        a Hungarian-German-French co-production. Following a successful international festival run, during which the film received two awards at Italy&apos;s KinEst Fest, it was distributed by Budapest Film.
      </span>
      <br/><br/>
      <span className="bio-text-span">
        Borbála Nagy is a member of the German Film Academy, alumna of the Cannes Cinéfondation Résidence &amp; Berlinale Talents, and part of the EWA – European Women&apos;s Audiovisual Network. She serves as a curator and jury member for various international film festivals and is the founder of Hungarian Rainbow – Queer Films from Hungary.
      </span>
    </div>
  )
}
