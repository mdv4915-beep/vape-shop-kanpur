import type { Metadata } from 'next';
import Link from 'next/link';
import type { BreadcrumbList, Graph, WebPage } from 'schema-dts';
import { ArrowUpRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { Header } from '@/components/sections/Header';
import { Footer } from '@/components/sections/Footer';
import {
  buildWhatsAppLink,
  KANPUR_ZONES,
  METADATA_BASE_URL,
  SITE_CONFIG,
  SITE_URL,
} from '@/config/seo';

const baseUrl = SITE_URL ?? METADATA_BASE_URL;
const canonicalPath = '/locations';

export const metadata: Metadata = {
  title: `Store Locations & Express Hubs in Kanpur | ${SITE_CONFIG.brandName}`,
  description:
    'Check 25–60 minute same-day vape delivery coverage across Kanpur neighborhoods including Swaroop Nagar, Civil Lines, Kakadeo, Gumti No. 5, Kidwai Nagar, Kalyanpur, and Barra.',
  alternates: {
    canonical: SITE_URL ? `${baseUrl}${canonicalPath}` : canonicalPath,
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    url: SITE_URL ? `${baseUrl}${canonicalPath}` : canonicalPath,
    siteName: SITE_CONFIG.brandName,
    title: `Kanpur Delivery Locations & Express Hubs | ${SITE_CONFIG.brandName}`,
    description:
      'Same-day discreet express vape delivery across 14+ Kanpur neighborhoods and pin codes.',
  },
};

export default function LocationsPage() {
  const webPage: WebPage = {
    '@type': 'WebPage',
    '@id': `${baseUrl}${canonicalPath}#webpage`,
    url: `${baseUrl}${canonicalPath}`,
    name: `Vape Shop Kanpur — Store Locations & Express Hubs`,
    description:
      'Dedicated local dispatch routes across Kanpur delivering authentic QR-verified devices within 25 to 60 minutes.',
    inLanguage: SITE_CONFIG.language,
  };

  const breadcrumb: BreadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Locations',
        item: `${baseUrl}${canonicalPath}`,
      },
    ],
  };

  const graph: Graph = {
    '@context': 'https://schema.org',
    '@graph': [webPage, breadcrumb],
  };

  const serializedJsonLd = JSON.stringify(graph).replace(/</g, '\\u003c');

  return (
    <div className="flex min-h-screen flex-col bg-[#060507] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
      />
      <Header />

      <main className="flex-1 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-800/50 bg-[#1a0a10] px-3 py-1 text-[11px] font-semibold text-rose-300">
              <MapPin className="h-3 w-3 text-rose-400" aria-hidden="true" />
              <span>Local Express Hub Network • Kanpur Delivery Areas</span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Vape Shop Kanpur —{' '}
              <span className="text-rose-400">Store Locations &amp; Express Hubs</span>
            </h1>

            <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              We operate dedicated local dispatch routes across Kanpur to deliver
              authentic, QR-verified devices within 25 to 60 minutes. Select your
              neighborhood below to check pin code coverage, estimated delivery times,
              and key landmarks.
            </p>
          </div>

          {/* Locations Grid (Matching Screenshot 2 in Black & Maroon) */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {KANPUR_ZONES.map((zone) => (
              <article
                key={zone.name}
                className="flex flex-col justify-between rounded-2xl border border-rose-900/40 bg-[#120b0e] p-5 transition-all hover:border-rose-600/70"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/locations/${zone.slug}`}
                      className="text-base font-extrabold text-white hover:text-rose-300 transition-colors"
                    >
                      {zone.name}
                    </Link>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-800/60 bg-[#1e0a12] px-2.5 py-0.5 text-[11px] font-semibold text-rose-300">
                      <Clock className="h-3 w-3 text-rose-400" aria-hidden="true" />
                      <span>{zone.etaRange}</span>
                    </span>
                  </div>

                  <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-rose-400">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{zone.hub}</span>
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-zinc-300">
                    {zone.description}
                  </p>

                  {/* Pincodes */}
                  <div className="mt-4 border-t border-rose-950/70 pt-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      Pincodes Covered:
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {zone.pincodes.map((pin) => (
                        <span
                          key={pin}
                          className="rounded-md border border-rose-900/50 bg-[#1a0d13] px-2 py-0.5 text-[11px] font-bold text-zinc-200"
                        >
                          {pin}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Areas */}
                  <div className="mt-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      Key Areas:
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-300">{zone.keyAreas}</p>
                  </div>
                </div>

                {/* Area Page Link & WhatsApp Dispatch CTA */}
                <div className="mt-4 pt-3 border-t border-rose-950/70 flex items-center justify-between gap-2">
                  <Link
                    href={`/locations/${zone.slug}`}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-400 hover:text-rose-300"
                  >
                    <span>View Hub Details</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildWhatsAppLink(
                      `Hi Vape Shop Kanpur, I want express delivery to ${zone.name} (${zone.pincodes.join(', ')}).`
                    )}
                    data-whatsapp-link=""
                    data-whatsapp-text={`Hi Vape Shop Kanpur, I want express delivery to ${zone.name} (${zone.pincodes.join(', ')}).`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#800020] to-[#be123c] px-3 py-1.5 text-[11px] font-bold text-white hover:from-[#9f1239] hover:to-[#e11d48] transition-all"
                  >
                    <MessageCircle className="h-3 w-3" aria-hidden="true" />
                    <span>Order Here</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
