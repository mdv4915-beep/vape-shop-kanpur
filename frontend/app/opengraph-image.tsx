import { ImageResponse } from 'next/og';
import { SITE_CONFIG } from '@/config/seo';

export const alt = `${SITE_CONFIG.brandName} — Authentic Vapes & 30-60 Min Express Delivery`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #050507 0%, #1a060d 55%, #4c0519 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            padding: '10px 22px',
            borderRadius: '999px',
            backgroundColor: 'rgba(159, 18, 57, 0.25)',
            border: '1px solid rgba(225, 29, 72, 0.5)',
            fontSize: '22px',
            color: '#fda4af',
            alignSelf: 'flex-start',
          }}
        >
          100% Authentic • Kanpur Express Hub
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', gap: '16px', fontSize: '68px', fontWeight: 800, lineHeight: 1.08 }}>
            <span>Vape Shop</span>
            <span style={{ color: '#fb7185' }}>Kanpur</span>
          </div>
          <div style={{ fontSize: '30px', color: '#e4e4e7', maxWidth: '920px', lineHeight: 1.35 }}>
            100% Genuine Disposable Vapes, Pod Systems &amp; Nicotine Salts — 30–60 Min Discreet
            Doorstep Delivery Across Kanpur.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '24px',
            fontSize: '22px',
            color: '#fda4af',
            fontWeight: 600,
          }}
        >
          <span>QR Verified Stock</span>
          <span>•</span>
          <span>Swaroop Nagar • Civil Lines • Kakadeo</span>
          <span>•</span>
          <span>Discreet Packaging</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
