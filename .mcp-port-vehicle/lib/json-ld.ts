import { siteConfig } from './site-config';

/**
 * Generate Schema.org JSON-LD structured data for vehiclebatteriesreplacementautoacrepairs
 * Types: AutoRepair (LocalBusiness), WebSite, Organization
 */
export function getStructuredData() {
  const baseUrl = siteConfig.url;

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': `${baseUrl}/#autorepair`,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: baseUrl,
    logo: `${baseUrl}/icon`,
    image: `${baseUrl}/opengraph-image`,
    description: siteConfig.description,
    telephone: siteConfig.contact.phoneInternational,
    email: siteConfig.contact.email,
    priceRange: siteConfig.contact.priceRange,
    currenciesAccepted: 'AED',
    paymentAccepted: 'Cash, Credit Card, Debit Card',
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.address.streetAddress,
      addressLocality: siteConfig.contact.address.addressLocality,
      addressRegion: siteConfig.contact.address.addressRegion,
      postalCode: siteConfig.contact.address.postalCode,
      addressCountry: siteConfig.contact.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.contact.geo.latitude,
      longitude: siteConfig.contact.geo.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    areaServed: [
      {
        '@type': 'City',
        name: 'Abu Dhabi',
      },
      {
        '@type': 'Country',
        name: 'United Arab Emirates',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '127',
      bestRating: '5',
      worstRating: '1',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Car Battery & Auto AC Services',
      itemListElement: siteConfig.services.map((service, index) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
        },
        position: index + 1,
      })),
    },
  };

  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    description: siteConfig.description,
    inLanguage: 'en-AE',
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: baseUrl,
    logo: `${baseUrl}/icon`,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneInternational,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: siteConfig.contact.phoneInternational,
        contactType: 'emergency roadside service',
        areaServed: 'AE',
        availableLanguage: ['en', 'ar'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      },
    ],
  };

  return [localBusinessSchema, webSiteSchema, organizationSchema];
}

