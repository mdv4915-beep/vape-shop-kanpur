import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { BreadcrumbList, Graph, LocalBusiness, WebPage } from 'schema-dts';
import {
  ArrowLeft,
  Clock,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import { Header } from '@/components/sections/Header';
import { Footer } from '@/components/sections/Footer';
import { CATALOG_PRODUCTS } from '@/config/catalog';
import {
  buildWhatsAppLink,
  getZoneBySlug,
  KANPUR_ZONES,
  METADATA_BASE_URL,
  SITE_CONFIG,
  SITE_URL,
} from '@/config/seo';

interface LocationDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return KANPUR_ZONES.map((zone) => ({
    slug: zone.slug,
  }));
}

export async function generateMetadata({
  params,
}: LocationDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const zone = getZoneBySlug(slug);
  if (!zone) {
    return {
      title: `Location Not Found | ${SITE_CONFIG.brandName}`,
    };
  }

  const baseUrl = SITE_URL ?? METADATA_BASE_URL;
  const canonicalPath = `/locations/${zone.slug}`;
  const title = `Vape Shop in ${zone.name}, Kanpur | ${zone.etaRange} Delivery`;
  const description = `Order 100% authentic disposable vapes, IQOS ILUMA & TEREA sticks in ${zone.name}, Kanpur (${zone.pincodes.join(', ')}). Discreet ${zone.etaRange} doorstep delivery.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}${canonicalPath}`,
    },
    openGraph: {
      type: 'website',
      locale: SITE_CONFIG.locale,
      url: `${baseUrl}${canonicalPath}`,
      siteName: SITE_CONFIG.brandName,
      title,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function LocationDetailPage({ params }: LocationDetailProps) {
  const { slug } = await params;
  const zone = getZoneBySlug(slug);

  if (!zone) {
    notFound();
  }

  const baseUrl = SITE_URL ?? METADATA_BASE_URL;
  const locationUrl = `${baseUrl}/locations/${zone.slug}`;
  const featuredProducts = CATALOG_PRODUCTS.slice(0, 4);
  const otherZones = KANPUR_ZONES.filter((z) => z.slug !== zone.slug);

  const storeSchema: LocalBusiness = {
    '@type': 'Store',
    '@id': `${locationUrl}#store`,
    name: `${SITE_CONFIG.brandName} — ${zone.name}`,
    url: locationUrl,
    image: `${baseUrl}/icon.png`,
    description: zone.description,
    areaServed: {
      '@type': 'Place',
      name: `${zone.name}, Kanpur`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: zone.name,
        addressRegion: SITE_CONFIG.state,
        postalCode: zone.pincodes[0],
        addressCountry: SITE_CONFIG.country,
      },
    },
    priceRange: '₹₹',
  };

  const webPage: WebPage = {
    '@type': 'WebPage',
    '@id': `${locationUrl}#webpage`,
    url: locationUrl,
    name: `Vape Delivery in ${zone.name}, Kanpur`,
    description: zone.description,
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
        item: `${baseUrl}/locations`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: zone.name,
        item: locationUrl,
      },
    ],
  };

  const graph: Graph = {
    '@context': 'https://schema.org',
    '@graph': [webPage, storeSchema, breadcrumb],
  };

  const serializedJsonLd = JSON.stringify(graph).replace(/</g, '\\u003c');
  const whatsappUrl = buildWhatsAppLink(
    `Hi Vape Shop Kanpur, I want express delivery to ${zone.name} (${zone.pincodes.join(', ')}).`
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#060507] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
      />
      <Header />

      <main className="flex-1 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-zinc-400"
          >
            <Link href="/" className="hover:text-rose-400 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/locations" className="hover:text-rose-400 transition-colors">
              Locations
            </Link>
            <span>/</span>
            <span className="font-medium text-zinc-200">{zone.name}</span>
          </nav>

          {/* Hero Box for Area */}
          <section className="mt-5 rounded-2xl border border-rose-900/45 bg-[#120b0e] p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-800/60 bg-[#1e0a12] px-3 py-1 text-[11px] font-semibold text-rose-300">
                <Clock className="h-3 w-3 text-rose-400" aria-hidden="true" />
                <span>{zone.etaRange} Delivery</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
                <span>{zone.hub}</span>
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Vape Shop in <span className="text-rose-400">{zone.name}, Kanpur</span>
            </h1>

            <p className="mt-2.5 max-w-3xl text-xs leading-relaxed text-zinc-300 sm:text-sm">
              {zone.description}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-rose-950/80 bg-[#0b0608] p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Pincodes Covered
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {zone.pincodes.map((pin) => (
                    <span
                      key={pin}
                      className="rounded-md border border-rose-900/50 bg-[#1a0d13] px-2 py-0.5 text-xs font-bold text-white"
                    >
                      {pin}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-rose-950/80 bg-[#0b0608] p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Key Landmarks
                </p>
                <p className="mt-1 text-xs font-medium text-zinc-200">{zone.keyAreas}</p>
              </div>

              <div className="rounded-xl border border-rose-950/80 bg-[#0b0608] p-3.5 flex flex-col justify-between">
                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Safety &amp; Privacy
                </p>
                <div className="mt-1 flex items-center gap-3 text-xs text-zinc-200">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
                    QR Verified
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <PackageCheck className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
                    Discreet Pack
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                data-whatsapp-link=""
                data-whatsapp-text={`Hi Vape Shop Kanpur, I want express delivery to ${zone.name} (${zone.pincodes.join(', ')}).`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#be123c] px-5 py-2.5 text-xs font-bold text-white hover:from-[#9f1239] hover:to-[#e11d48]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order Express to {zone.name}</span>
              </a>
              <Link
                href="/locations"
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-900/60 bg-[#0a0608] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-rose-600 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Kanpur Hubs</span>
              </Link>
            </div>
          </section>

          {/* Popular Devices Available for This Area (2x2 on mobile) */}
          <section className="mt-10">
            <h2 className="text-lg font-extrabold text-white sm:text-xl">
              Bestsellers Ready for {zone.name} Dispatch
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
              {featuredProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group rounded-xl sm:rounded-2xl border border-rose-900/35 bg-[#120b0e] p-2.5 sm:p-3.5 transition-all hover:border-rose-600/70"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-rose-950/70 bg-[#080507]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-2.5 line-clamp-2 text-xs font-bold text-white group-hover:text-rose-300 sm:text-sm">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm font-extrabold text-rose-400">
                    ₹{item.priceInr.toLocaleString('en-IN')}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Other Kanpur Neighborhoods */}
          <section className="mt-10 border-t border-rose-900/30 pt-8">
            <h2 className="text-base font-extrabold text-white sm:text-lg">
              Other Kanpur Delivery Locations
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {otherZones.map((other) => (
                <Link
                  key={other.slug}
                  href={`/locations/${other.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-950/80 bg-[#120b0e] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-rose-700 hover:text-white transition-colors"
                >
                  <MapPin className="h-3 w-3 text-rose-400" aria-hidden="true" />
                  <span>{other.name}</span>
                  <span className="text-[11px] text-zinc-500">({other.eta}m)</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
