import type { MetadataRoute } from 'next';
import { CATALOG_PRODUCTS } from '@/config/catalog';
import { KANPUR_ZONES, METADATA_BASE_URL, SITE_URL } from '@/config/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL ?? METADATA_BASE_URL;

  const productEntries: MetadataRoute.Sitemap = CATALOG_PRODUCTS.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const locationEntries: MetadataRoute.Sitemap = KANPUR_ZONES.map((zone) => ({
    url: `${baseUrl}/locations/${zone.slug}`,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/locations`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...locationEntries,
    ...productEntries,
  ];
}
