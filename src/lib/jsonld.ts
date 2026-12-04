// Structured data (schema.org JSON-LD): Lucas as a Person on the home page, and each
// publication as a ScholarlyArticle on /publications/.
import { authorName, doiHref, arxivHref, type Publication } from './bib.ts';

export interface PersonFacts {
  name: string;
  postnominals?: string;
  email: string;
  role?: string;
  dept?: string;
  links: Record<string, string>;
}

const SITE = 'https://llayman.github.io';
export const PERSON_ID = `${SITE}/#person`;

export function personLd(p: PersonFacts, image: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: p.name,
    ...(p.postnominals && { honorificSuffix: p.postnominals }),
    url: `${SITE}/`,
    image,
    email: `mailto:${p.email}`,
    ...(p.role && { jobTitle: p.role }),
    worksFor: { '@type': 'CollegeOrUniversity', name: 'University of North Carolina Wilmington', url: 'https://uncw.edu/' },
    ...(p.dept && { affiliation: { '@type': 'Organization', name: p.dept } }),
    sameAs: Object.values(p.links),
  };
}

export function articleLd(pub: Publication): object {
  const sameAs = [pub.doi && doiHref(pub.doi), pub.arxiv && arxivHref(pub.arxiv)].filter(Boolean);
  return {
    '@type': 'ScholarlyArticle',
    '@id': `${SITE}/publications/#${pub.key}`,
    url: `${SITE}/publications/#${pub.key}`,
    headline: pub.title,
    name: pub.title,
    datePublished: String(pub.year),
    author: pub.authors.map((a) =>
      a.bold ? { '@id': PERSON_ID, '@type': 'Person', name: authorName(a) } : { '@type': 'Person', name: authorName(a) },
    ),
    ...(pub.venue && { isPartOf: { '@type': 'CreativeWork', name: pub.venue } }),
    ...(pub.pages && { pagination: pub.pages }),
    ...(pub.abstract && { abstract: pub.abstract }),
    ...(sameAs.length > 0 && { sameAs }),
  };
}

export function articlesLd(pubs: Publication[]): object {
  return { '@context': 'https://schema.org', '@graph': pubs.map(articleLd) };
}

/** JSON for a <script type="application/ld+json">, with `<` escaped so no text can close the tag. */
export function ldJson(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
