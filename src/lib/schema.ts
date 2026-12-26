import { site, principals, sprints, faq } from '../data/site';

const orgId = `${site.url}/#organization`;

export function homeSchema() {
  const people = principals.map((p) => ({
    '@type': 'Person',
    '@id': `${site.url}/#${p.id}`,
    name: p.name,
    jobTitle: p.role.replace(/^Co-Founder, /, ''),
    worksFor: { '@id': orgId },
    description: p.bio,
    knowsAbout: p.knowsAbout,
    sameAs: [p.linkedin],
    image: new URL(p.photo, site.url).toString(),
  }));

  const org = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': orgId,
    name: site.name,
    url: site.url,
    logo: `${site.url}/img/icon-512.png`,
    image: `${site.url}/og.png`,
    email: site.email,
    description: site.description,
    slogan: site.tagline,
    address: { '@type': 'PostalAddress', addressLocality: 'Kyiv', addressCountry: 'UA' },
    areaServed: site.areaServed,
    knowsAbout: ['Workflow automation', 'AI workflow integration', 'Legacy system modernisation', 'Australian lending', 'Australian Privacy Principles', 'Regulated fintech', 'Lending platforms', 'KYC/AML', 'Core banking', 'Product ownership', 'Enterprise architecture'],
    founder: principals.map((p) => ({ '@id': `${site.url}/#${p.id}` })),
    sameAs: [site.linkedinCompany],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Fixed-scope engagements',
      itemListElement: sprints.map((s) => ({ '@type': 'Offer', itemOffered: { '@id': `${site.url}/#sprint-${s.index}` } })),
    },
  };

  const services = sprints.map((s) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${site.url}/#sprint-${s.index}`,
    name: s.name,
    serviceType: s.name,
    description: `${s.pitch} ${s.deliverables.join('; ')}.`,
    provider: { '@id': orgId },
    areaServed: site.areaServed,
    offers: {
      '@type': 'Offer',
      priceCurrency: site.currency,
      url: `${site.url}/book`,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: s.priceValue,
        priceCurrency: site.currency,
        valueAddedTaxIncluded: false,
        ...(s.priceUnit ? { unitCode: 'MON', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } } : { minPrice: s.priceValue }),
      },
    },
  }));

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { '@id': orgId },
    inLanguage: 'en-AU',
  };

  return [org, website, ...people.map((p) => ({ '@context': 'https://schema.org', ...p })), ...services, faqPage];
}
