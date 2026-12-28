import { buildWhatsAppLink } from '@/config/seo';

const DEFAULT_WA_TEXT =
  'Hi Vape Shop Kanpur, I want to place an order for same-day delivery.';

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 sm:bottom-6 sm:right-6">
      <a
        href={buildWhatsAppLink(DEFAULT_WA_TEXT)}
        data-whatsapp-link=""
        data-whatsapp-text={DEFAULT_WA_TEXT}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="group relative flex h-13 w-13 items-center justify-center rounded-full border border-rose-500/40 bg-[#25D366] text-white shadow-xl shadow-black/70 transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 sm:h-14 sm:w-14"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping motion-reduce:hidden"
        />
        <svg
          viewBox="0 0 32 32"
          className="relative h-7 w-7 fill-current sm:h-8 sm:w-8"
          aria-hidden="true"
        >
          <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.25.59 4.45 1.71 6.39L3.1 28.8l6.58-1.72a12.74 12.74 0 0 0 6.33 1.68h.01c7.07 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2Zm0 23.38h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.39a10.57 10.57 0 0 1-1.63-5.68c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.51 3.12a10.56 10.56 0 0 1 3.11 7.52c0 5.86-4.77 10.63-10.71 10.55Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </a>
    </div>
  );
}
