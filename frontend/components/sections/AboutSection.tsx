import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export function AboutSection() {
  return (
    <section
      id="brands"
      className="border-b border-rose-900/30 bg-[#060507] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-widest text-rose-400">
              About Us
            </p>
            <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Vape Shop Kanpur – Premium Vapes,{' '}
              <span className="text-rose-400">Pods &amp; E-Liquids</span>
            </h2>

            <div className="mt-3.5 space-y-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              <p>
                Welcome to <strong className="text-white">Vape Shop Kanpur</strong>, a
                premier destination for adult customers looking for a curated range of
                vape products, disposable vapes, pod systems, and e-liquids in Kanpur.
                We focus on providing genuine products, clear product information,
                verified scannable authentication, and responsive customer support.
              </p>
              <p>
                Our collection includes products from popular international brands such
                as <strong className="text-white">Elf Bar, Lost Mary, Uwell Caliburn, Vaporesso, Geekvape, Nasty Bolt, iGET, and Pod Salt</strong>.
                Whether you&apos;re searching for disposable vapes in Kanpur, refillable
                vape pods, premium nicotine salts, or replacement coils, our range is
                designed to make product discovery simple and convenient.
              </p>
              <p>
                We serve customers across Kanpur—including{' '}
                <strong className="text-white">
                  Swaroop Nagar, Civil Lines, Kakadeo, Gumti No. 5, Tilak Nagar, Arya Nagar, Kidwai Nagar, Govind Nagar, Kalyanpur, and Mall Road
                </strong>
                —with fast same-day local delivery support (within 30–60 mins) and
                responsive assistance. Product authenticity, secure discreet packaging,
                and customer service are central to our approach.
              </p>
              <p className="text-zinc-400">
                Explore our collection and discover a convenient, reliable online
                destination for authentic vape products in Kanpur.
              </p>
            </div>
          </div>

          {/* Right 3 Stacked Feature Cards (Matching Screenshot 2) */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-start gap-4 rounded-2xl border border-rose-900/40 bg-[#120b0e] p-5 transition-colors hover:border-rose-700/60">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-800/50 bg-rose-950/60 text-rose-400">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">100% Authentic</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  Original products sourced from authorized channels with verifiable
                  scratch QR codes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-rose-900/40 bg-[#120b0e] p-5 transition-colors hover:border-rose-700/60">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-800/50 bg-rose-950/60 text-rose-400">
                <Zap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Same-Day Support</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  Quick replies on WhatsApp &amp; 30–60 mins express courier dispatch
                  across all Kanpur pin codes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-rose-600/70 bg-gradient-to-br from-[#1b0b12] to-[#11080c] p-5 shadow-lg shadow-rose-950/30">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#800020] to-[#be123c] text-white">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Curated Range</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  Best-selling devices &amp; rich imported flavors, always in stock and
                  ready to ship in Kanpur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
