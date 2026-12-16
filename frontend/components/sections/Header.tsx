'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Menu, MessageCircle, X, Zap } from 'lucide-react';
import { buildWhatsAppLink, SITE_CONFIG } from '@/config/seo';

const NAV_LINKS = [
  { label: 'Home', href: '/#home' },
  { label: 'Products', href: '/#products' },
  { label: 'Brands', href: '/#brands' },
  { label: 'Locations', href: '/locations' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const whatsappUrl = buildWhatsAppLink(
    'Hi Vape Shop Kanpur, I want to place an order for same-day delivery.'
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rose-900/30 bg-[#080507]/95 backdrop-blur-md">
      {/* Top Express Announcement Bar */}
      <div className="border-b border-rose-950/60 bg-gradient-to-r from-[#0d0508] via-[#2a0611] to-[#0d0508] px-4 py-2 text-center text-xs font-medium text-zinc-200">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-rose-500 animate-pulse" aria-hidden="true" />
          <Zap className="h-3.5 w-3.5 text-rose-400 shrink-0" aria-hidden="true" />
          <span>{SITE_CONFIG.announcementText}</span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          aria-label="Vape Shop Kanpur Home"
          className="flex items-center group focus:outline-none"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-rose-700/60 bg-[#090608] shadow-md shadow-rose-950/50 transition-transform group-hover:scale-105">
            <Image
              src="/banner/Kanpur Vape Shop Golden Emblem.png"
              alt="Vape Shop Kanpur Logo"
              width={44}
              height={44}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === pathname || (item.href === '/#home' && pathname === '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors focus-visible:outline-none ${
                  isActive
                    ? 'text-rose-400 font-semibold'
                    : 'text-zinc-300 hover:text-rose-400 focus-visible:text-rose-400'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/locations"
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-900/50 bg-[#140a0e] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-rose-700 hover:text-white"
          >
            <MapPin className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
            <span>
              Delivering to <strong className="text-white">Kanpur</strong>
            </span>
          </Link>

          <a
            href={whatsappUrl}
            data-whatsapp-link=""
            data-whatsapp-text="Hi Vape Shop Kanpur, I want to place an order for same-day delivery."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#be123c] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-rose-950/60 transition-all hover:from-[#9f1239] hover:to-[#e11d48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-rose-900/50 bg-[#140a0e] p-2 text-zinc-200 hover:text-white"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-rose-900/40 bg-[#0c0709] px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-rose-950/40 hover:text-rose-300"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappUrl}
              data-whatsapp-link=""
              data-whatsapp-text="Hi Vape Shop Kanpur, I want to place an order for same-day delivery."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#be123c] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
