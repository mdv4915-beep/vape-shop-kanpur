import Image from 'next/image';
import { Clock, MapPin, MessageCircle, QrCode, ShieldCheck, Zap } from 'lucide-react';
import {
  buildWhatsAppLink,
  FOOTER_CATEGORIES,
  KANPUR_EXPRESS_HUBS,
  SITE_CONFIG,
  TOP_BRANDS,
  TRENDING_SEARCHES,
} from '@/config/seo';

export function Footer() {
  const whatsappUrl = buildWhatsAppLink(
    'Hi Vape Shop Kanpur, I would like to inquire about product availability and delivery.'
  );

  return (
    <footer
      id="contact"
      className="bg-[#040305] text-zinc-300 pt-14 pb-10 border-t border-rose-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 4-Column Footer Grid (Matching Screenshot 7) */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Badges */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-rose-700/60 bg-[#090608] shadow-md shadow-rose-950/50">
                <Image
                  src="/banner/Kanpur Vape Shop Golden Emblem.png"
                  alt="Vape Shop Kanpur Logo"
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-extrabold tracking-tight text-white">
                  {SITE_CONFIG.shortBrand}
                </span>
                <span className="text-[11px] font-bold tracking-[0.2em] text-rose-400">
                  {SITE_CONFIG.cityLabel}
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Vape Shop Kanpur is Uttar Pradesh&apos;s trusted online destination for
              100% verified, original imported disposable vapes, refillable pod kits,
              coils, and premium nicotine salts. Serving Kanpur neighborhoods with
              rapid same-day 30 to 60 minutes express delivery and scannable QR
              verification.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2 rounded-xl border border-rose-900/40 bg-[#10090c] px-3 py-2 text-xs font-medium text-zinc-200">
                <ShieldCheck className="h-3.5 w-3.5 text-rose-400 shrink-0" aria-hidden="true" />
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-rose-900/40 bg-[#10090c] px-3 py-2 text-xs font-medium text-zinc-200">
                <Clock className="h-3.5 w-3.5 text-rose-400 shrink-0" aria-hidden="true" />
                <span>30-60m Express</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-rose-900/40 bg-[#10090c] px-3 py-2 text-xs font-medium text-zinc-200">
                <QrCode className="h-3.5 w-3.5 text-rose-400 shrink-0" aria-hidden="true" />
                <span>QR Code Verified</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-rose-900/40 bg-[#10090c] px-3 py-2 text-xs font-medium text-zinc-200">
                <Zap className="h-3.5 w-3.5 text-rose-400 shrink-0" aria-hidden="true" />
                <span>Same-Day Dispatch</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                data-whatsapp-link=""
                data-whatsapp-text="Hi Vape Shop Kanpur, I would like to inquire about product availability and delivery."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#be123c] px-4 py-2.5 text-xs font-bold text-white hover:from-[#9f1239] hover:to-[#e11d48] transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order / Support on WhatsApp</span>
              </a>
              <a
                href="tel:"
                data-phone-link=""
                data-phone-text=""
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-900/50 bg-[#10090c] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 hover:border-rose-700 hover:text-white transition-colors"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Col 2: Top Brands Kanpur */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden="true" />
              <span>Top Brands Kanpur</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-zinc-400">
              {TOP_BRANDS.map((brand) => (
                <li key={brand.name}>
                  <a
                    href="#products"
                    className="hover:text-rose-300 transition-colors"
                  >
                    &rsaquo; {brand.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div className="lg:col-span-2">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden="true" />
              <span>Categories</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-zinc-400">
              {FOOTER_CATEGORIES.map((category) => (
                <li key={category}>
                  <a
                    href="#products"
                    className="hover:text-rose-300 transition-colors"
                  >
                    &rsaquo; {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Kanpur Express Hubs */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden="true" />
              <span>Kanpur Express Hubs</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-zinc-400">
              {KANPUR_EXPRESS_HUBS.map((hub) => (
                <li key={hub}>
                  <a
                    href="#locations"
                    className="inline-flex items-center gap-1.5 hover:text-rose-300 transition-colors"
                  >
                    <MapPin className="h-3 w-3 text-rose-500 shrink-0" aria-hidden="true" />
                    <span>{hub}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trending Kanpur Vape Searches */}
        <div className="mt-12 border-t border-rose-950/70 pt-8">
          <p className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
            Trending Kanpur Vape Searches • 100% Authentic Stock
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {TRENDING_SEARCHES.map((term) => (
              <a
                key={term}
                href="#products"
                className="rounded-lg border border-rose-950/80 bg-[#0f080b] px-2.5 py-1 text-[11px] text-zinc-400 transition-colors hover:border-rose-700 hover:text-rose-200"
              >
                {term}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright & Age Disclaimer */}
        <div className="mt-8 flex flex-col gap-2 border-t border-rose-950/60 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p className="text-rose-300/80">{SITE_CONFIG.ageDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
