import type { Metadata } from 'next';
import Link from 'next/link';
import type { BreadcrumbList, ContactPage as ContactPageSchema, Graph } from 'schema-dts';
import { Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { Header } from '@/components/sections/Header';
import { Footer } from '@/components/sections/Footer';
import { ContactForm } from '@/components/sections/ContactForm';
import {
  buildWhatsAppLink,
  METADATA_BASE_URL,
  SITE_CONFIG,
  SITE_URL,
} from '@/config/seo';

const baseUrl = SITE_URL ?? METADATA_BASE_URL;
const canonicalPath = '/contact';

export const metadata: Metadata = {
  title: `Contact & Express Order Support | ${SITE_CONFIG.brandName}`,
  description:
    'Contact Vape Shop Kanpur for same-day 30–60 minute delivery, QR authenticity verification help, and bulk or device inquiries across Kanpur.',
  alternates: {
    canonical: SITE_URL ? `${baseUrl}${canonicalPath}` : canonicalPath,
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    url: SITE_URL ? `${baseUrl}${canonicalPath}` : canonicalPath,
    siteName: SITE_CONFIG.brandName,
    title: `Contact Vape Shop Kanpur`,
    description:
      'Fast WhatsApp support and same-day express vape delivery across Kanpur.',
  },
};

export default function ContactPage() {
  const contactPageSchema: ContactPageSchema = {
    '@type': 'ContactPage',
    '@id': `${baseUrl}${canonicalPath}#webpage`,
    url: `${baseUrl}${canonicalPath}`,
    name: `Contact Vape Shop Kanpur`,
    description:
      'Order support, express delivery confirmation, and authenticity assistance in Kanpur.',
    inLanguage: SITE_CONFIG.language,
  };

  const breadcrumb: BreadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Contact',
        item: `${baseUrl}${canonicalPath}`,
      },
    ],
  };

  const graph: Graph = {
    '@context': 'https://schema.org',
    '@graph': [contactPageSchema, breadcrumb],
  };

  const serializedJsonLd = JSON.stringify(graph).replace(/</g, '\\u003c');
  const directWhatsapp = buildWhatsAppLink(
    'Hi Vape Shop Kanpur, I need help placing an order.'
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#060507] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
      />
      <Header />

      <main className="flex-1 py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-800/50 bg-[#1a0a10] px-3 py-1 text-[11px] font-semibold text-rose-300">
              <MessageCircle className="h-3 w-3 text-rose-400" aria-hidden="true" />
              <span>Same-Day Kanpur Support</span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Contact <span className="text-rose-400">Vape Shop Kanpur</span>
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              Need help choosing a device, checking stock in your Kanpur locality, or
              verifying a product QR code? Reach our local dispatch desk directly.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Info Cards */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-rose-900/40 bg-[#120b0e] p-5">
                <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                  <MessageCircle className="h-4 w-4 text-rose-400" aria-hidden="true" />
                  <span>WhatsApp Express Desk</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Fastest way to confirm stock, flavor availability, and 30–60 minute
                  rider dispatch in Kanpur.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <a
                    href={directWhatsapp}
                    data-whatsapp-link=""
                    data-whatsapp-text="Hi Vape Shop Kanpur, I need help placing an order."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#be123c] px-4 py-2 text-xs font-bold text-white hover:from-[#9f1239] hover:to-[#e11d48]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href="tel:"
                    data-phone-link=""
                    data-phone-text=""
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-900/50 bg-[#0a0608] px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-rose-700 hover:text-white"
                  >
                    Call Now
                  </a>
                </div>
                <p className="mt-2.5 text-[11px] text-zinc-400">
                  Direct Helpline: <span data-phone="" className="font-semibold text-zinc-200">Loading...</span>
                </p>
              </div>

              <div className="rounded-2xl border border-rose-900/40 bg-[#120b0e] p-5">
                <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                  <MapPin className="h-4 w-4 text-rose-400" aria-hidden="true" />
                  <span>Kanpur Service Coverage</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Swaroop Nagar, Civil Lines, Kakadeo, Gumti No. 5, Tilak Nagar, Kidwai
                  Nagar, Govind Nagar, Kalyanpur, Barra, Lal Bangla &amp; Mall Road.
                </p>
                <Link
                  href="/locations"
                  className="mt-2.5 inline-block text-xs font-semibold text-rose-400 hover:text-rose-300"
                >
                  View all 14 Kanpur hubs &rarr;
                </Link>
              </div>

              <div className="rounded-2xl border border-rose-900/40 bg-[#120b0e] p-5">
                <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                  <Clock className="h-4 w-4 text-rose-400" aria-hidden="true" />
                  <span>Dispatch &amp; Authenticity</span>
                </div>
                <p className="mt-1.5 flex items-start gap-2 text-xs leading-relaxed text-zinc-400">
                  <ShieldCheck
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400"
                    aria-hidden="true"
                  />
                  <span>
                    Same-day discreet unbranded packaging with QR-verified original
                    products. Strictly 18+ adults only.
                  </span>
                </p>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
