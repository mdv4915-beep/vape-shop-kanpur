'use client';

import { useState } from 'react';
import { ChevronDown, Clock, HelpCircle, PackageCheck, ShieldCheck } from 'lucide-react';
import { FAQ_ITEMS } from '@/config/seo';

export function WhyChooseAndFaq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="border-b border-rose-900/30 bg-[#060507] py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Why We Are Kanpur's #1 Choice */}
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-rose-400">
            Unmatched Quality
          </p>
          <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Why We Are Kanpur&apos;s #1 Choice
          </h2>
          <p className="mx-auto mt-1.5 max-w-2xl text-xs text-zinc-400 sm:text-sm">
            Every single piece is backed by our zero-counterfeit guarantee and genuine
            QR verification.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-rose-900/40 bg-[#120b0e] p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-800/50 bg-rose-950/60 text-rose-400">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-white">
              100% Genuine Guaranteed
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Scan the security hologram scratch sticker on every product package
              directly on brand official websites.
            </p>
          </div>

          <div className="rounded-2xl border border-rose-900/40 bg-[#120b0e] p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-800/50 bg-rose-950/60 text-rose-400">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-white">
              30–60 Mins Express Delivery
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Got a craving? Our express courier network delivers straight to your
              doorstep across Kanpur in 30 to 60 minutes.
            </p>
          </div>

          <div className="rounded-2xl border border-rose-900/40 bg-[#120b0e] p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-800/50 bg-rose-950/60 text-rose-400">
              <PackageCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-white">
              100% Discreet Packaging
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Orders are packed in completely plain, secure, unbranded packaging with
              tamper seals to protect your privacy.
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div id="faq" className="mx-auto mt-16 max-w-4xl">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-900/50 bg-[#160a10] px-3.5 py-1 text-xs font-semibold text-rose-300">
              <HelpCircle className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
              <span>Got Questions?</span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Frequently Asked Questions (FAQ)
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Details regarding ordering, authentic products, and same-day delivery in
              Kanpur.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-rose-900/40 bg-[#120b0e] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-white hover:bg-rose-950/20 sm:text-base"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-950 text-rose-400 text-xs">
                        ✓
                      </span>
                      <span>{item.question}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-rose-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {/* Keep answer in initial DOM for crawlability; toggle visual display */}
                  <div
                    className={`px-5 pb-4 pt-0 text-xs leading-relaxed text-zinc-300 sm:text-sm ${
                      isOpen ? 'block' : 'hidden'
                    }`}
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
