import { PERSON_ID, PERSON_NAME, SITE_URL, WEBSITE_ID, absoluteUrl, jsonLdString } from '../site'

/*
 * Site-wide JSON-LD (in every page's <head>): the Person and the WebSite.
 * Film pages add their own Movie markup whose director points to PERSON_ID.
 * sameAs lists only profiles verified as hers (the ones linked on the Contact page,
 * plus the German Film Academy and Berlinale Talents profiles).
 */
export default function StructuredData() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON_NAME,
    alternateName: ['Nagy Borbála', 'Borbala Nagy', 'Bori Nagy'],
    jobTitle: ['Film Director', 'Scriptwriter'],
    description:
      'Borbála Nagy is a scriptwriter-director dividing her time between Berlin and Budapest. She won the German Short Film Award for Land of Glory, and her first feature film is Mambo Maternica.',
    url: SITE_URL,
    image: {
      '@type': 'ImageObject',
      url: absoluteUrl('/images/about/ABOUT IMAGE.jpg'),
      width: 499,
      height: 649,
    },
    sameAs: [
      'https://www.imdb.com/name/nm5980531/',
      'https://www.deutsche-filmakademie.de/mitglieder/2830/',
      'https://www.berlinale-talents.de/bt/talent/borbala-nagy3/profile',
      'https://www.crew-united.com/de/Borbala-Nagy_348171.html',
      'https://www.instagram.com/bori.nagy/',
      'https://vimeo.com/borbalanagy',
      'https://www.linkedin.com/in/borb%C3%A1la-nagy-07a55a111/',
    ],
    birthPlace: { '@type': 'Country', name: 'Hungary' },
    workLocation: [
      { '@type': 'Place', name: 'Berlin, Germany' },
      { '@type': 'Place', name: 'Budapest, Hungary' },
    ],
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'German Film and Television Academy Berlin (DFFB)',
    },
    memberOf: [
      { '@type': 'Organization', name: 'German Film Academy (Deutsche Filmakademie)' },
      { '@type': 'Organization', name: "EWA – European Women's Audiovisual Network" },
    ],
    award: [
      'German Short Film Award – Best Short Fiction (Land of Glory)',
      "Hungarian Film Critics' Prize – Best Short Film (Land of Glory)",
    ],
    knowsAbout: ['Filmmaking', 'Film Direction', 'Screenwriting', 'Short Films', 'Feature Films', 'European Cinema'],
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Borbála Nagy - Film Director, Scriptwriter',
    url: SITE_URL,
    inLanguage: 'en',
    about: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(personSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(websiteSchema) }} />
    </>
  )
}
