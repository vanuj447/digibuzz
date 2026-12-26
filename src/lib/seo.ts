import { site } from '@/data/site';
import { services } from '@/data/services';
import { serviceQuestions } from '@/data/service-questions';

const home = site.url + '/';
const serviceUrl = site.url + '/digital-marketing';
const agency = { '@id': home + '#organization' };
const website = { '@id': home + '#website' };
const catalog = { '@id': serviceUrl + '#services' };
const areaServed = ['Karnal', 'Chandigarh', 'Delhi', 'Gurugram'].map(name => ({
  '@type': 'City', name, ...(name === 'Gurugram' ? { alternateName: 'Gurgaon' } : {}),
  containedInPlace: { '@type': 'Country', name: 'India' },
}));

const organization = {
  '@type': 'Organization', ...agency, name: site.name, alternateName: 'DigiBuzz',
  url: home, logo: site.url + '/images/brand/digibuzz-symbol.png',
  description: site.description, email: site.email, telephone: site.phone,
  sameAs: [site.socials.instagram], areaServed, hasOfferCatalog: catalog,
  contactPoint: {
    '@type': 'ContactPoint', contactType: 'Sales', telephone: site.phone,
    email: site.email, url: home + '#contact',
  },
};

const offers = {
  '@type': 'OfferCatalog', ...catalog, name: 'Digital marketing and creative services',
  url: serviceUrl,
  itemListElement: services.map(service => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service', '@id': serviceUrl + '#service-' + service.slug,
      name: service.name, serviceType: service.name, description: service.description,
      provider: agency,
    },
  })),
};

const shared = [
  organization,
  { '@type': 'WebSite', ...website, url: home, name: site.name, alternateName: 'DigiBuzz', publisher: agency, inLanguage: 'en-IN' },
  offers,
];

export const businessSchema = {
  '@context': 'https://schema.org',
  '@graph': [...shared, {
    '@type': 'WebPage', '@id': home + '#page', url: home, name: site.name,
    description: site.description, isPartOf: website, mainEntity: agency, inLanguage: 'en-IN',
  }],
};

export const servicesSchema = {
  '@context': 'https://schema.org',
  '@graph': [...shared, {
    '@type': 'CollectionPage', '@id': serviceUrl + '#page', url: serviceUrl,
    name: 'Digital Marketing Services', isPartOf: website, mainEntity: catalog,
    about: agency, inLanguage: 'en-IN',
    hasPart: serviceQuestions.map(({ question, answer }) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }],
};
