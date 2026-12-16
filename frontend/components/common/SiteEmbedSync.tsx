'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const SITE_API_URL =
  'https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vapeshopkanpur-mr';

interface SiteApiPayload {
  phone?: string;
  whatsapp?: string;
  whatsappNumber?: string;
  mobile?: string;
}

let cachedDigits: { phone: string; whatsapp: string } | null = null;

function applyContactAttributes(phone: string, whatsapp: string) {
  const cleanPhone = phone.replace(/[^\d+]/g, '');
  const cleanWa = whatsapp.replace(/\D/g, '');

  if (cleanPhone) {
    document.querySelectorAll<HTMLElement>('[data-phone]').forEach((el) => {
      el.textContent = phone;
    });
    document.querySelectorAll<HTMLAnchorElement>('[data-phone-link]').forEach((el) => {
      el.href = `tel:${cleanPhone}`;
      if (el.hasAttribute('data-phone-text')) {
        el.textContent = phone;
      }
    });
  }

  if (cleanWa) {
    document
      .querySelectorAll<HTMLAnchorElement>('[data-whatsapp-link]')
      .forEach((el) => {
        const text = el.getAttribute('data-whatsapp-text') || 'Hi, I want to order';
        el.href = `https://wa.me/${cleanWa}?text=${encodeURIComponent(text)}`;
      });
  }
}

export function SiteEmbedSync() {
  const pathname = usePathname();

  useEffect(() => {
    let active = true;

    async function sync() {
      if (cachedDigits) {
        applyContactAttributes(cachedDigits.phone, cachedDigits.whatsapp);
        return;
      }

      try {
        const res = await fetch(SITE_API_URL, { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as SiteApiPayload;
        const phone = data.phone || data.mobile || data.whatsappNumber || data.whatsapp || '';
        const whatsapp = data.whatsapp || data.whatsappNumber || phone;
        if (!active || (!phone && !whatsapp)) return;
        cachedDigits = { phone, whatsapp };
        applyContactAttributes(phone, whatsapp);
      } catch {
        // Keep static fallback links if external API is unreachable
      }
    }

    sync();
    return () => {
      active = false;
    };
  }, [pathname]);

  return null;
}
