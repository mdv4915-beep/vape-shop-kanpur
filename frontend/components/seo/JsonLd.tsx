import type {
  FAQPage,
  Graph,
  ItemList,
  LocalBusiness,
  Organization,
  WebPage,
  WebSite,
} from 'schema-dts';
import { CATALOG_PRODUCTS } from '@/config/catalog';
import { FAQ_ITEMS, KANPUR_ZONES, METADATA_BASE_URL, SITE_CONFIG, SITE_URL } from '@/config/seo';

export function JsonLd() {
  const baseUrl = SITE_URL ?? METADATA_BASE_URL;

  const organization: Organization = {
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: SITE_CONFIG.brandName,
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/icon.png`,
      width: '192',
      height: '192',
    },
    areaServed: {
      '@type': 'City',
      name: SITE_CONFIG.city,
    },
  };

  const website: WebSite = {
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.description,
    inLanguage: SITE_CONFIG.language,
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
  };

  const localBusiness: LocalBusiness = {
    '@type': 'Store',
    '@id': `${baseUrl}/#store`,
    name: SITE_CONFIG.brandName,
    url: baseUrl,
    image: `${baseUrl}/icon.png`,
    description: SITE_CONFIG.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.state,
      addressCountry: SITE_CONFIG.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 26.4499,
      longitude: 80.3319,
    },
    areaServed: KANPUR_ZONES.map((zone) => ({
      '@type': 'Place',
      name: `${zone.name}, ${SITE_CONFIG.city}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: zone.name,
        addressRegion: SITE_CONFIG.state,
        postalCode: zone.pincodes[0],
        addressCountry: SITE_CONFIG.country,
      },
    })),
    priceRange: '₹₹',
  };

  const webPage: WebPage = {
    '@type': 'WebPage',
    '@id': `${baseUrl}/#webpage`,
    url: baseUrl,
    name: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    inLanguage: SITE_CONFIG.language,
    isPartOf: {
      '@id': `${baseUrl}/#website`,
    },
    about: {
      '@id': `${baseUrl}/#store`,
    },
  };

  const itemList: ItemList = {
    '@type': 'ItemList',
    '@id': `${baseUrl}/#catalog`,
    name: 'Vape Shop Kanpur Verified Product Catalog',
    numberOfItems: CATALOG_PRODUCTS.length,
    itemListElement: CATALOG_PRODUCTS.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.name,
      url: `${baseUrl}/products/${product.slug}`,
    })),
  };

  const faqPage: FAQPage = {
    '@type': 'FAQPage',
    '@id': `${baseUrl}/#faq`,
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const graph: Graph = {
    '@context': 'https://schema.org',
    '@graph': [organization, website, localBusiness, webPage, itemList, faqPage],
  };

  const serialized = JSON.stringify(graph).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
