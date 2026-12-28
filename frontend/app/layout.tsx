import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { JsonLd } from '@/components/seo/JsonLd';
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp';
import { SiteEmbedSync } from '@/components/common/SiteEmbedSync';
import { METADATA_BASE_URL, SITE_CONFIG, SITE_URL } from '@/config/seo';

const canonicalUrl = SITE_URL ? `${SITE_URL}/` : '/';

export const metadata: Metadata = {
  metadataBase: new URL(METADATA_BASE_URL),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    url: canonicalUrl,
    siteName: SITE_CONFIG.brandName,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang={SITE_CONFIG.language} className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#060507] text-zinc-100 selection:bg-[#9f1239] selection:text-white">
        <JsonLd />
        {children}
        <FloatingWhatsApp />
        <SiteEmbedSync />
        <Script
          src="https://analog-mediumvioletred-starling-21.hostingersite.com/embed.js"
          data-site="vapeshopkanpur-mr"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
