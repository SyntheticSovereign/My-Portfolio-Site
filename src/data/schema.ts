// schema.org Person markup for search engines (Google Knowledge Graph). Rendered as JSON-LD on the home page only.
// Every fact here is also on the visible site; keep the two in sync.
import { person, publications } from './site';

const WIKIDATA: Record<string, string> = {
  '10.1109/EUROCON56442.2023.10198929': 'Q142379175',
  '10.1109/WETICE57085.2023.10477832': 'Q142379367',
};

const SITE = 'https://tanvirahmedaadeef.com/';
const PERSON_ID = `${SITE}#person`;

export const personSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: person.name,
      givenName: 'Tanvir Ahmed',
      familyName: 'Aadeef',
      url: SITE,
      image: {
        '@type': 'ImageObject',
        url: `${SITE}tanvir-ahmed-aadeef.jpg`,
        width: 480,
        height: 600,
        caption: person.name,
      },
      jobTitle: 'Detection and AI Security Engineer',
      description:
        'Detection and AI security engineer in Australia. Author of two IEEE conference papers on blockchain security.',
      address: { '@type': 'PostalAddress', addressLocality: 'Melbourne', addressRegion: 'VIC', addressCountry: 'AU' },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'La Trobe University', sameAs: 'https://www.latrobe.edu.au/' },
        { '@type': 'CollegeOrUniversity', name: 'Independent University, Bangladesh', sameAs: 'https://iub.ac.bd/' },
      ],
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'Master of Cybersecurity',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'La Trobe University' },
      },
      knowsAbout: [
        'Detection engineering',
        'Security operations',
        'Purple teaming',
        'AI security',
        'AI red teaming',
        'Blockchain security',
      ],
      knowsLanguage: ['English', 'Bengali'],
      identifier: { '@type': 'PropertyValue', propertyID: 'ORCID', value: '0000-0002-8520-7099', url: person.orcid },
      sameAs: [person.orcid, 'https://www.wikidata.org/wiki/Q142379031', person.scholar, person.linkedin, person.github],
      subjectOf: {
        '@type': 'Article',
        headline: 'Innovation Sprint 2025 Awards Night',
        url: 'https://www.latrobe.edu.au/news/announcements/2025/innovation-sprint-2025-awards-night',
        publisher: { '@type': 'CollegeOrUniversity', name: 'La Trobe University' },
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}#website`,
      url: SITE,
      name: person.name,
      author: { '@id': PERSON_ID },
      about: { '@id': PERSON_ID },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}#profile`,
      url: SITE,
      name: `${person.name} · ${person.role}`,
      isPartOf: { '@id': `${SITE}#website` },
      mainEntity: { '@id': PERSON_ID },
    },
    ...publications.map((p) => ({
      '@type': 'ScholarlyArticle',
      '@id': `https://doi.org/${p.doi}`,
      headline: p.title,
      name: p.title,
      url: `https://doi.org/${p.doi}`,
      sameAs: [`https://doi.org/${p.doi}`, ...(WIKIDATA[p.doi] ? [`https://www.wikidata.org/wiki/${WIKIDATA[p.doi]}`] : [])],
      identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: p.doi },
      author: p.authors.map((a) => (a === person.name ? { '@id': PERSON_ID } : { '@type': 'Person', name: a })),
      description: `Published at ${p.venue}, ${p.place}, ${p.when}.`,
      publisher: { '@type': 'Organization', name: 'IEEE' },
    })),
  ],
};
