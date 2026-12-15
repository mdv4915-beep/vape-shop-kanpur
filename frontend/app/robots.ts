import type { MetadataRoute } from 'next';
import { METADATA_BASE_URL, SITE_URL } from '@/config/seo';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_URL ?? METADATA_BASE_URL;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
