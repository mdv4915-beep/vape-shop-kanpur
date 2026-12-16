'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, MapPin, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { buildWhatsAppLink, KANPUR_ZONES, SITE_CONFIG } from '@/config/seo';
import { HeroBannerSlider } from '@/components/sections/HeroBannerSlider';

export function HeroSection() {
  const [selectedZone, setSelectedZone] = useState<string>(KANPUR_ZONES[0].name);
  const activeZone =
    KANPUR_ZONES.find((z) => z.name === selectedZone) ?? KANPUR_ZONES[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-rose-900/30 bg-[#060507] pb-8 sm:pb-10"
    >
      {/* Auto-Slide Responsive Hero Banner */}
      <HeroBannerSlider />

      {/* Ambient Maroon Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-48 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(159,18,57,0.22)_0%,rgba(6,5,7,0)_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-7 lg:px-8">
        {/* Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-800/50 bg-[#1a0a10] px-2.5 py-0.5 text-[11px] font-semibold text-rose-300">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden="true" />
              <span>{SITE_CONFIG.heroBadge}</span>
            </div>

            <h1 className="mt-3 text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-[28px] lg:leading-[1.2]">
              Vape Shop Kanpur —{' '}
              <span className="bg-gradient-to-r from-rose-400 via-rose-500 to-red-400 bg-clip-text text-transparent">
                #1 Authentic Store
              </span>{' '}
              &amp; 30-Min Fast Delivery
            </h1>

            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-zinc-300 sm:text-sm">
              {SITE_CONFIG.heroSubtitle}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href="#products"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#800020] to-[#be123c] px-4 py-2 text-xs font-bold text-white shadow-md shadow-rose-950/60 transition-all hover:from-[#9f1239] hover:to-[#e11d48]"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Explore Bestsellers</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="#locations"
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-900/60 bg-[#120b0e] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-rose-600 hover:text-white"
              >
                <Truck className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
                <span>Delivery Zones</span>
              </a>
            </div>
          </div>

          {/* Right Stat / Trust Cards (Compact Matching Template) */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:col-span-5">
            <div className="rounded-xl border border-rose-900/40 bg-[#110a0d] px-3 py-3 text-center shadow-md shadow-black/40 sm:px-4 sm:py-3.5">
              <div className="whitespace-nowrap text-lg font-extrabold text-rose-400 sm:text-xl">100%</div>
              <div className="mt-0.5 text-[11px] font-medium text-zinc-300">Authentic</div>
            </div>

            <div className="rounded-xl border border-rose-900/40 bg-[#110a0d] px-3 py-3 text-center shadow-md shadow-black/40 sm:px-4 sm:py-3.5">
              <div className="whitespace-nowrap text-lg font-extrabold text-white sm:text-xl">30-60m</div>
              <div className="mt-0.5 text-[11px] font-medium text-zinc-300">KNP Delivery</div>
            </div>

            <div className="rounded-xl border border-rose-900/40 bg-[#110a0d] px-3 py-3 text-center shadow-md shadow-black/40 sm:px-4 sm:py-3.5">
              <div className="whitespace-nowrap text-lg font-extrabold text-rose-400 sm:text-xl">QR</div>
              <div className="mt-0.5 text-[11px] font-medium text-zinc-300">Scan Verified</div>
            </div>
          </div>
        </div>

        {/* Express 30-60 Minutes Coverage Bar (Compact) */}
        <div
          id="locations"
          className="mt-6 rounded-xl border border-rose-900/40 bg-[#0e080b] p-4 shadow-lg shadow-black/50 sm:p-5"
        >
          <div className="flex flex-col gap-3 border-b border-rose-950/70 pb-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-rose-400">
                <Clock className="h-3 w-3" aria-hidden="true" />
                <span>Express 30–60 Minutes Coverage</span>
              </div>
              <h2 className="mt-0.5 text-sm font-bold text-white sm:text-base">
                Same-Day Delivery Across Kanpur Neighborhoods
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/locations/${activeZone.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-900/50 bg-[#160b10] px-2.5 py-1 text-[11px] font-medium text-zinc-200 hover:border-rose-600 hover:text-white transition-colors"
              >
                <ShieldCheck className="h-3 w-3 text-rose-400" aria-hidden="true" />
                <span>
                  {activeZone.name}: <strong className="text-rose-300">~{activeZone.eta}m</strong>
                </span>
              </Link>
              <a
                href={buildWhatsAppLink(
                  `Hi, please confirm express delivery availability to ${activeZone.name}, Kanpur.`
                )}
                data-whatsapp-link=""
                data-whatsapp-text={`Hi, please confirm express delivery availability to ${activeZone.name}, Kanpur.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#800020] hover:bg-[#9f1239] px-3 py-1 text-[11px] font-semibold text-white transition-colors"
              >
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                <span>Check My Area</span>
              </a>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {KANPUR_ZONES.map((zone) => {
              const isSelected = zone.name === activeZone.name;
              return (
                <button
                  key={zone.name}
                  type="button"
                  onClick={() => setSelectedZone(zone.name)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all ${
                    isSelected
                      ? 'border-rose-500 bg-[#800020]/30 text-white shadow-sm shadow-rose-900/50'
                      : 'border-rose-950/80 bg-[#140c10] text-zinc-300 hover:border-rose-800 hover:text-white'
                  }`}
                >
                  <MapPin className="h-2.5 w-2.5 text-rose-400 shrink-0" aria-hidden="true" />
                  <span>{zone.name}</span>
                  <span className="text-[10px] text-zinc-400">({zone.eta}m)</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
