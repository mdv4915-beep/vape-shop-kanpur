import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { BreadcrumbList, Graph, Product } from 'schema-dts';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import { Header } from '@/components/sections/Header';
import { Footer } from '@/components/sections/Footer';
import {
  CATALOG_PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from '@/config/catalog';
import {
  buildWhatsAppLink,
  METADATA_BASE_URL,
  SITE_CONFIG,
  SITE_URL,
} from '@/config/seo';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {
      title: `Product Not Found | ${SITE_CONFIG.brandName}`,
    };
  }

  const baseUrl = SITE_URL ?? METADATA_BASE_URL;
  const canonicalPath = `/products/${product.slug}`;
  const title = product.seoTitle;
  const description = product.seoDescription;

  return {
    title,
    description,
    alternates: {
      canonical: SITE_URL ? `${baseUrl}${canonicalPath}` : canonicalPath,
    },
    openGraph: {
      type: 'website',
      locale: SITE_CONFIG.locale,
      url: SITE_URL ? `${baseUrl}${canonicalPath}` : canonicalPath,
      siteName: SITE_CONFIG.brandName,
      title,
      description,
      images: [
        {
          url: product.image,
          alt: product.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product.slug, 4);
  const baseUrl = SITE_URL ?? METADATA_BASE_URL;
  const productUrl = `${baseUrl}/products/${product.slug}`;

  const productSchema: Product = {
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: product.name,
    sku: `VSK-${product.id.padStart(3, '0')}`,
    description: product.description,
    image: `${baseUrl}${product.image}`,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    category: product.category,
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'INR',
      price: product.priceInr,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@id': `${baseUrl}/#store`,
      },
    },
  };

  const breadcrumbSchema: BreadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${baseUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: product.category,
        item: `${baseUrl}/#products`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  const graph: Graph = {
    '@context': 'https://schema.org',
    '@graph': [productSchema, breadcrumbSchema],
  };

  const serializedJsonLd = JSON.stringify(graph).replace(/</g, '\\u003c');
  const whatsappUrl = buildWhatsAppLink(
    `Hi Vape Shop Kanpur, I want to order ${product.name} (₹${product.priceInr.toLocaleString('en-IN')}) for express Kanpur delivery.`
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
            <Link href="/#products" className="hover:text-rose-400 transition-colors">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-zinc-200 font-medium line-clamp-1">
              {product.name}
            </span>
          </nav>

          {/* Main Product Detail Grid */}
          <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-rose-900/50 bg-[#120b0e] shadow-xl shadow-black/60">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                {product.badgeText && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#800020] px-3 py-1 text-[11px] font-bold text-rose-100 shadow-md">
                    {product.badgeText}
                  </span>
                )}
              </div>
            </div>

            {/* Right Info */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-rose-800/60 bg-[#1a0d13] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-rose-300">
                    {product.brand}
                  </span>
                  <span className="rounded-md border border-rose-950 bg-[#120b0e] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                    {product.category}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-400">
                    • In Stock in Kanpur
                  </span>
                </div>

                <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {product.name}
                </h1>

                <p className="mt-2 text-xs font-medium text-rose-300 sm:text-sm">
                  {product.specs}
                </p>

                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-white">
                    ₹{product.priceInr.toLocaleString('en-IN')}
                  </span>
                  {product.mrpInr && (
                    <span className="text-base text-zinc-500 line-through">
                      ₹{product.mrpInr.toLocaleString('en-IN')}
                    </span>
                  )}
                  <span className="text-xs text-zinc-400">
                    Inclusive of discreet Kanpur express dispatch
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {product.description}
                </p>

                {/* Key Highlights */}
                <ul className="mt-5 space-y-2">
                  {product.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs text-zinc-200 sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Primary CTAs */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappUrl}
                    data-whatsapp-link=""
                    data-whatsapp-text={`Hi Vape Shop Kanpur, I want to order ${product.name} (₹${product.priceInr.toLocaleString('en-IN')}) for express Kanpur delivery.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#be123c] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-rose-950/60 transition-all hover:from-[#9f1239] hover:to-[#e11d48]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Order on WhatsApp</span>
                  </a>

                  <Link
                    href="/#products"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-900/60 bg-[#120b0e] px-4 py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-rose-600 hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>All Products</span>
                  </Link>
                </div>
              </div>

              {/* Trust Strip */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-rose-950/70 pt-5 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 rounded-xl border border-rose-900/40 bg-[#120b0e] p-3">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span className="text-xs font-medium text-zinc-200">
                    100% QR Verified Genuine
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-rose-900/40 bg-[#120b0e] p-3">
                  <Clock className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span className="text-xs font-medium text-zinc-200">
                    30–60 Min Kanpur Delivery
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-rose-900/40 bg-[#120b0e] p-3">
                  <PackageCheck className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span className="text-xs font-medium text-zinc-200">
                    Plain Discreet Packaging
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <section className="mt-12 border-t border-rose-900/30 pt-8">
            <h2 className="text-lg font-extrabold text-white sm:text-xl">
              More Popular Devices in Kanpur
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
              {related.map((item) => (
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
                  <h3 className="mt-2.5 sm:mt-3 line-clamp-2 text-xs font-bold text-white group-hover:text-rose-300 sm:text-sm">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm font-extrabold text-rose-400">
                    ₹{item.priceInr.toLocaleString('en-IN')}
                  </p>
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
