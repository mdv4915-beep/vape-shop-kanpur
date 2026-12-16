'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle, Search, Sparkles } from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from '@/config/catalog';
import { buildWhatsAppLink } from '@/config/seo';

type FilterTab = 'All' | ProductCategory;

export function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: CATALOG_PRODUCTS.length };
    for (const cat of PRODUCT_CATEGORIES) {
      counts[cat] = CATALOG_PRODUCTS.filter((p) => p.category === cat).length;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((product) => {
      const matchesCat =
        activeCategory === 'All' || product.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.specs.toLowerCase().includes(q) ||
        product.flavorNote.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const tabs: FilterTab[] = ['All', ...PRODUCT_CATEGORIES];

  return (
    <section
      id="products"
      className="border-b border-rose-900/30 bg-[#090608] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-400">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden="true" />
              <span>Verified 100% Authentic Catalog</span>
            </div>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Trending Devices &amp; Flavors
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Showing {filteredProducts.length} verified products with same-day Kanpur
              dispatch (30–60 Mins Delivery)
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <label htmlFor="catalog-search" className="sr-only">
              Search brand, device, or puffs
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search brand, device, puffs..."
              className="w-full rounded-xl border border-rose-900/50 bg-[#120b0e] py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:border-rose-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="mt-5 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-rose-500 bg-gradient-to-r from-[#800020] to-[#be123c] text-white shadow-md shadow-rose-950/50'
                    : 'border-rose-950 bg-[#130b0f] text-zinc-300 hover:border-rose-800 hover:text-white'
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? 'bg-black/30 text-rose-100'
                      : 'bg-rose-950/60 text-rose-300'
                  }`}
                >
                  {categoryCounts[tab]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-rose-900/40 bg-[#120b0e] p-8 text-center">
            <p className="text-sm font-semibold text-white">
              No matching devices found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Try clearing your search or ask us directly on WhatsApp for custom stock
              availability in Kanpur.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-3 rounded-lg bg-[#800020] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#9f1239]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col justify-between rounded-xl sm:rounded-2xl border border-rose-900/35 bg-[#120b0e] p-2.5 sm:p-3.5 transition-all hover:border-rose-600/70 hover:shadow-xl hover:shadow-rose-950/30"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-rose-900/50 bg-[#1a0d13] px-2 py-0.5 text-[10px] font-bold tracking-wider text-rose-300">
                      {product.brand}
                    </span>
                    {product.badgeText ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#800020] px-2 py-0.5 text-[10px] font-bold text-rose-100">
                        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                        {product.badgeText}
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold text-emerald-400">
                        In Stock
                      </span>
                    )}
                  </div>

                  {/* Product Image -> Links to Detail Page */}
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative mt-2.5 block aspect-square w-full overflow-hidden rounded-xl border border-rose-950/70 bg-[#080507]"
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  {/* Product Title & Specs */}
                  <Link href={`/products/${product.slug}`} className="block mt-2 sm:mt-3">
                    <h3 className="line-clamp-2 text-xs sm:text-sm font-bold leading-snug text-white group-hover:text-rose-300 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mt-1 line-clamp-1 text-[10px] sm:text-[11px] text-zinc-400">
                    {product.specs}
                  </p>
                </div>

                {/* Price & Actions */}
                <div className="mt-2.5 sm:mt-3 border-t border-rose-950/70 pt-2.5 sm:pt-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm sm:text-base font-extrabold text-white">
                        ₹{product.priceInr.toLocaleString('en-IN')}
                      </span>
                      {product.mrpInr && (
                        <span className="text-[10px] sm:text-xs text-zinc-500 line-through">
                          ₹{product.mrpInr.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-0.5 text-[10px] sm:text-[11px] font-semibold text-rose-400 hover:text-rose-300"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>

                  <a
                    href={buildWhatsAppLink(
                      `Hi Vape Shop Kanpur, I want to order ${product.name} (₹${product.priceInr.toLocaleString('en-IN')}) for same-day delivery.`
                    )}
                    data-whatsapp-link=""
                    data-whatsapp-text={`Hi Vape Shop Kanpur, I want to order ${product.name} (₹${product.priceInr.toLocaleString('en-IN')}) for same-day delivery.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 sm:mt-2.5 inline-flex w-full items-center justify-center gap-1 sm:gap-1.5 rounded-lg bg-gradient-to-r from-[#800020] to-[#be123c] px-2 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-white transition-all hover:from-[#9f1239] hover:to-[#e11d48]"
                  >
                    <MessageCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">Order on WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
