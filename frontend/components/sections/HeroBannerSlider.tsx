'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BannerSlide {
  id: string;
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
}

const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 'slide-1',
    desktopSrc: '/banner/IGET Premium Vape Showcase (1).png',
    mobileSrc: '/banner/IGET Glossy Neon Product Showcase.png',
    alt: 'IGET Premium Disposable Vapes Showcase — 100% Authentic Vape Shop Kanpur',
  },
  {
    id: 'slide-2',
    desktopSrc: '/banner/IQOS Kanpur_ Premium Heating Experience (1).png',
    mobileSrc: '/banner/Premium IQOS Devices in Kanpur.png',
    alt: 'IQOS Kanpur Premium Heating Devices — Same-Day Express Delivery',
  },
];

const AUTO_SLIDE_MS = 4500;

export function HeroBannerSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, AUTO_SLIDE_MS);

    return () => clearInterval(timer);
  }, [isPaused]);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
  };

  return (
    <div
      className="relative w-full overflow-hidden border-b border-rose-900/40 bg-[#060507]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Vape Shop Kanpur Banners"
    >
      {/* Desktop Slides (1983x793) */}
      <div className="relative hidden w-full aspect-[1983/793] max-h-[520px] md:block">
        {BANNER_SLIDES.map((slide, idx) => (
          <div
            key={`${slide.id}-desktop`}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={slide.desktopSrc}
              alt={slide.alt}
              fill
              sizes="100vw"
              priority={idx === 0}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="object-cover object-center"
            />
          </div>
        ))}
        {/* Subtle bottom maroon/black vignette for smooth blend */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#060507] via-[#060507]/50 to-transparent"
        />
      </div>

      {/* Mobile Slides (1111x1416) */}
      <div className="relative block w-full aspect-[1111/1416] max-h-[540px] md:hidden">
        {BANNER_SLIDES.map((slide, idx) => (
          <div
            key={`${slide.id}-mobile`}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={slide.mobileSrc}
              alt={slide.alt}
              fill
              sizes="100vw"
              priority={idx === 0}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="object-cover object-center"
            />
          </div>
        ))}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#060507] via-[#060507]/45 to-transparent"
        />
      </div>

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Previous banner slide"
        className="absolute left-3 top-1/2 z-30 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-rose-800/60 bg-black/65 text-zinc-100 backdrop-blur-sm transition-colors hover:bg-[#800020] hover:border-rose-500 sm:left-5 sm:h-10 sm:w-10"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Next banner slide"
        className="absolute right-3 top-1/2 z-30 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-rose-800/60 bg-black/65 text-zinc-100 backdrop-blur-sm transition-colors hover:bg-[#800020] hover:border-rose-500 sm:right-5 sm:h-10 sm:w-10"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Slide Indicator Dots */}
      <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
        {BANNER_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={`${slide.id}-dot`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to banner slide ${idx + 1}`}
              aria-current={isCurrent ? 'true' : undefined}
              className={`h-2 rounded-full transition-all ${
                isCurrent
                  ? 'w-7 bg-[#be123c] shadow-sm shadow-rose-500/50'
                  : 'w-2 bg-zinc-400/60 hover:bg-rose-300'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
