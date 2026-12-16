export interface NeighborhoodZone {
  slug: string;
  name: string;
  eta: string;
  etaRange: string;
  hub: string;
  pincodes: string[];
  description: string;
  keyAreas: string;
}

export interface BrandItem {
  name: string;
  tagline: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReviewItem {
  id: string;
  product: string;
  quote: string;
  author: string;
  initial: string;
  location: string;
  dateLabel: string;
}

const DEFAULT_PRODUCTION_URL = 'https://www.vapeshopkanpur.com';
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_PRODUCTION_URL;

function resolveSiteUrl(): string {
  try {
    const parsed = new URL(rawSiteUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return DEFAULT_PRODUCTION_URL;
    }
    return parsed.origin;
  } catch {
    return DEFAULT_PRODUCTION_URL;
  }
}

export const SITE_URL = resolveSiteUrl();
export const METADATA_BASE_URL = SITE_URL;

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') || '919999999999';

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE_CONFIG = {
  brandName: 'Vape Shop Kanpur',
  shortBrand: 'VAPE SHOP',
  cityLabel: 'KANPUR',
  city: 'Kanpur',
  state: 'Uttar Pradesh',
  country: 'IN',
  locale: 'en_IN',
  language: 'en',
  title: 'Vape Shop Kanpur | Authentic Vapes & 30-Min Delivery',
  description:
    'Buy 100% authentic disposable vapes, IQOS ILUMA, pod kits & nic salts in Kanpur. 30–60 min discreet doorstep delivery across Swaroop Nagar, Civil Lines & more.',
  announcementText:
    'Same Day Express Delivery in Kanpur (Within 30-60 Mins) • 100% Original Authentic',
  heroBadge: '100% Genuine Vape Shop • Kanpur Express Hub',
  heroSubtitle:
    'Looking for a verified vape shop in Kanpur? Get 100% genuine disposable vapes (Elf Bar, Lost Mary, iGET, Nasty Bolt), refillable pod kits (Caliburn, Vaporesso), coils, and premium imported nicotine salts delivered within 30-60 minutes across all Kanpur neighborhoods.',
  ageDisclaimer: '18+ Only. Products contain nicotine, an addictive chemical. Intended strictly for adult smokers.',
} as const;

export const KANPUR_ZONES: NeighborhoodZone[] = [
  {
    slug: 'swaroop-nagar',
    name: 'Swaroop Nagar',
    eta: '25',
    etaRange: '25–35 Minutes',
    hub: 'Swaroop Nagar & Tilak Nagar Express Hub',
    pincodes: ['208002'],
    description:
      'Fastest Central Kanpur dispatch route for Swaroop Nagar lanes, Emerald Garden, and nearby residences with QR-verified factory-sealed stock.',
    keyAreas: 'Motijheel, Emerald Garden, Rave 3, Arya Nagar Border',
  },
  {
    slug: 'civil-lines',
    name: 'Civil Lines',
    eta: '25',
    etaRange: '25–35 Minutes',
    hub: 'Civil Lines & Mall Road Dispatch Line',
    pincodes: ['208001'],
    description:
      'Central Kanpur same-day delivery covering Civil Lines offices, bungalows, and cafes in plain tamper-evident packaging.',
    keyAreas: 'Green Park Stadium, Z Square Mall, Mall Road, VIP Road',
  },
  {
    slug: 'kakadeo',
    name: 'Kakadeo',
    eta: '30',
    etaRange: '30–40 Minutes',
    hub: 'Kakadeo & GT Road West Hub',
    pincodes: ['208025', '208019'],
    description:
      'Dedicated West-Central rider coverage for Kakadeo sectors, coaching hubs, and adjoining Pandu Nagar & Sharda Nagar.',
    keyAreas: 'Kakadeo Main Road, Pandu Nagar, Sharda Nagar, Rawatpur',
  },
  {
    slug: 'gumti-no-5',
    name: 'Gumti No. 5',
    eta: '30',
    etaRange: '30–40 Minutes',
    hub: 'Gumti No. 5 & Kaushalpuri Express Line',
    pincodes: ['208012'],
    description:
      'Rapid local dispatch across Gumti No. 5 market, Kaushalpuri, and Ashok Nagar with UPI and Cash on Delivery support.',
    keyAreas: 'Gumti Plaza, Kaushalpuri, Darshan Purwa, Ashok Nagar',
  },
  {
    slug: 'tilak-nagar',
    name: 'Tilak Nagar',
    eta: '25',
    etaRange: '25–35 Minutes',
    hub: 'Swaroop Nagar & Tilak Nagar Express Hub',
    pincodes: ['208002'],
    description:
      'Priority doorstep delivery in Tilak Nagar residential blocks with discreet unbranded outer packaging.',
    keyAreas: 'Tilak Nagar Park, Parwati Bagla Road, Khalasi Line',
  },
  {
    slug: 'arya-nagar',
    name: 'Arya Nagar',
    eta: '25',
    etaRange: '25–35 Minutes',
    hub: 'Swaroop Nagar & Arya Nagar Hub',
    pincodes: ['208002'],
    description:
      'Quick 25-minute express courier route covering Arya Nagar, Benajhabar, and surrounding central blocks.',
    keyAreas: 'Arya Nagar Chauraha, Benajhabar, Harsh Nagar',
  },
  {
    slug: 'kidwai-nagar',
    name: 'Kidwai Nagar',
    eta: '35',
    etaRange: '35–45 Minutes',
    hub: 'South Kanpur Express Corridor',
    pincodes: ['208011'],
    description:
      'Reliable South Kanpur express delivery serving Kidwai Nagar blocks, Saket Nagar, and Juhi.',
    keyAreas: 'Kidwai Nagar Market, Saket Nagar, Juhi Depot, Site No. 1',
  },
  {
    slug: 'govind-nagar',
    name: 'Govind Nagar',
    eta: '35',
    etaRange: '35–45 Minutes',
    hub: 'South Kanpur Express Corridor',
    pincodes: ['208006'],
    description:
      'Same-day doorstep dispatch across Govind Nagar blocks, Chawla Market, and Dada Nagar.',
    keyAreas: 'Chawla Market, CTI Chauraha, Dada Nagar, Fazalganj',
  },
  {
    slug: 'kalyanpur',
    name: 'Kalyanpur',
    eta: '40',
    etaRange: '40–55 Minutes',
    hub: 'GT Road & IIT Kanpur Express Hub',
    pincodes: ['208016', '208017'],
    description:
      'Extended West Kanpur coverage serving Kalyanpur, IIT Kanpur Gate, Indira Nagar, and Awas Vikas.',
    keyAreas: 'IIT Kanpur Gate, Indira Nagar, Awas Vikas 1, Panki Road',
  },
  {
    slug: 'barra',
    name: 'Barra',
    eta: '45',
    etaRange: '40–55 Minutes',
    hub: 'South-West Kanpur Dispatch Route',
    pincodes: ['208027'],
    description:
      'Direct rider dispatch to Barra 1–8 sectors, Karrahi, and Vishwa Bank Colony in tamper-proof packaging.',
    keyAreas: 'Barra 2, Barra Bypass, Vishwa Bank, Karrahi Road',
  },
  {
    slug: 'lal-bangla',
    name: 'Lal Bangla',
    eta: '40',
    etaRange: '35–50 Minutes',
    hub: 'East Kanpur & Cantt Express Hub',
    pincodes: ['208007'],
    description:
      'East Kanpur express delivery serving Lal Bangla market, Jajmau, Shyam Nagar, and Kanpur Cantt.',
    keyAreas: 'Lal Bangla Market, Shyam Nagar, Jajmau, Cantt Area',
  },
  {
    slug: 'mall-road',
    name: 'Mall Road',
    eta: '25',
    etaRange: '25–35 Minutes',
    hub: 'Civil Lines & Mall Road Dispatch Line',
    pincodes: ['208001'],
    description:
      'Instant central dispatch along Mall Road, Naveen Market, and Phool Bagh with verified QR-sealed devices.',
    keyAreas: 'Naveen Market, Phool Bagh, Bada Chauraha, Meghdoot',
  },
  {
    slug: 'shyam-nagar',
    name: 'Shyam Nagar',
    eta: '40',
    etaRange: '35–50 Minutes',
    hub: 'East Kanpur & Lal Bangla Hub',
    pincodes: ['208013'],
    description:
      'Dedicated East Kanpur delivery covering Shyam Nagar, Harijinder Nagar, and Sujatganj.',
    keyAreas: 'Shyam Nagar PAC Mode, Harijinder Nagar, Koyla Nagar',
  },
  {
    slug: 'panki-ratanlal-nagar',
    name: 'Panki & Ratanlal Nagar',
    eta: '45',
    etaRange: '40–60 Minutes',
    hub: 'West & South-West Kanpur Hub',
    pincodes: ['208020', '208022'],
    description:
      'Same-day express courier coverage for Ratanlal Nagar, Gujaini, and Panki Industrial & residential sectors.',
    keyAreas: 'Ratanlal Nagar, Gujaini, Panki Mandir Road, Armapur',
  },
];

export function getZoneBySlug(slug: string): NeighborhoodZone | undefined {
  return KANPUR_ZONES.find((zone) => zone.slug === slug);
}

export const TOP_BRANDS: BrandItem[] = [
  { name: 'Elf Bar Disposable Vapes (BC5000, AF5000)', tagline: 'ELFBAR' },
  { name: 'Lost Mary Turbo Vapes (MT35000, BM6000)', tagline: 'LOST MARY' },
  { name: 'Uwell Caliburn Pod Kits (G3 Pro, G4, KOKO)', tagline: 'UWELL' },
  { name: 'Vaporesso Pod Systems (XROS 3, Armour G, GTX)', tagline: 'VAPORESSO' },
  { name: 'Geekvape Aegis Series (B60 Boost 2 60W)', tagline: 'GEEKVAPE' },
  { name: 'Nasty Bolt 50K Hyper Puff Series', tagline: 'NASTY' },
  { name: 'VOOPOO Argus & VMATE Gift Sets', tagline: 'VOOPOO' },
  { name: 'iGET 10000 Puffs Disposable Pods', tagline: 'IGET' },
  { name: 'Pod Salt UK Nicotine Salts (30ml)', tagline: 'POD SALT' },
];

export const FOOTER_CATEGORIES: string[] = [
  'High-Puff Disposable Vapes (5K to 50K)',
  'Refillable Pod Mod Kits & Systems',
  'Nicotine Salt E-Liquids (20mg, 50mg)',
  'Freebase Sub-Ohm E-Liquids',
  'Original Mesh Replacement Coils',
  'Leak-Proof Refillable Pod Cartridges',
  'Starter Vape Kits for Adults',
  'Dual Flavor & Boost Mode Devices',
];

export const KANPUR_EXPRESS_HUBS: string[] = [
  'Vape Delivery Swaroop Nagar (25-35 Mins)',
  'Vape Shop Civil Lines & Mall Road',
  'Vape Delivery Kakadeo & Gumti No. 5',
  'Vape Store Tilak Nagar & Arya Nagar',
  'Vape Shop Kidwai Nagar & Govind Nagar',
  'Same-Day Delivery Kalyanpur & IIT Gate',
  'Vape Delivery Barra & Saket Nagar',
  'Vape Shop Lal Bangla & Cantt Area',
];

export const TRENDING_SEARCHES: string[] = [
  'Buy Vapes Online Kanpur',
  'Vape Shop Near Me Kanpur',
  'Disposable Vapes Kanpur',
  'Same Day Vape Delivery Kanpur',
  'Elfbar BC5000 Kanpur Price',
  'Uwell Caliburn Pod Kit Kanpur',
  'Lost Mary 35000 Puffs Kanpur',
  'Vaporesso XROS 3 Mini Kanpur',
  'Geekvape Aegis B60 India',
  'Authentic E-Liquids Kanpur',
  'Discreet Vape Delivery UP',
  'Vape Store Swaroop Nagar Express',
  'Vape Delivery Civil Lines Kanpur',
  'Nasty Bolt 50K Kanpur',
  'Nicotine Salts Kanpur Store',
  '100% Genuine Scannable Vapes',
];

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    product: 'Elfbar BC5000',
    quote:
      'Ordered the Elfbar BC5000 Grape Energy around 3 PM and received it in Swaroop Nagar within 35 minutes. Scanned the QR code on the box and it verified genuine on the official brand site.',
    author: 'Aarav M.',
    initial: 'A',
    location: 'Verified Buyer • Swaroop Nagar, Kanpur',
    dateLabel: 'Recent order',
  },
  {
    id: 'rev-2',
    product: 'Uwell Caliburn G3 Pro',
    quote:
      'Smooth ordering experience on WhatsApp. Plain discreet packaging was tamper-proof and delivered quickly near Civil Lines. Support answered my pod resistance questions right away.',
    author: 'Rohan K.',
    initial: 'R',
    location: 'Verified Buyer • Civil Lines, Kanpur',
    dateLabel: 'Recent order',
  },
  {
    id: 'rev-3',
    product: 'Lost Mary MT35000',
    quote:
      'Great variety of devices in stock and easy ordering. The Lost Mary Turbo flavor is crisp and the digital screen keeps track of e-liquid levels. Fast delivery to Kakadeo.',
    author: 'Vikram S.',
    initial: 'V',
    location: 'Verified Buyer • Kakadeo, Kanpur',
    dateLabel: 'Recent order',
  },
  {
    id: 'rev-4',
    product: 'iGET 10000 Puffs',
    quote:
      'Fast delivery near Gumti No. 5. Original iGET device with scratch-off verification seal. Battery lasts well and flavor stays consistent throughout.',
    author: 'Priya S.',
    initial: 'P',
    location: 'Verified Buyer • Gumti No. 5, Kanpur',
    dateLabel: 'Recent order',
  },
  {
    id: 'rev-5',
    product: 'Nasty Bolt 50K',
    quote:
      'The dual switch flavor on the Nasty 50K is solid. Ordered in the evening and the rider arrived in Kidwai Nagar on time with UPI on doorstep.',
    author: 'Aman T.',
    initial: 'A',
    location: 'Verified Buyer • Kidwai Nagar, Kanpur',
    dateLabel: 'Recent order',
  },
  {
    id: 'rev-6',
    product: 'Geekvape B60',
    quote:
      'Genuine Geekvape Aegis Boost 2 kit with sealed box and warranty card inside. Solid build quality, zero leakage, and quick dispatch to Tilak Nagar.',
    author: 'Kabir B.',
    initial: 'K',
    location: 'Verified Buyer • Tilak Nagar, Kanpur',
    dateLabel: 'Recent order',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which is the best and most trusted vape shop in Kanpur?',
    answer:
      'Vape Shop Kanpur is a dedicated online destination for 100% authentic devices with scannable manufacturer QR codes, 30–60 minute rapid doorstep delivery, and coverage across Swaroop Nagar, Civil Lines, Kakadeo, Gumti No. 5, Kidwai Nagar, and Kalyanpur.',
  },
  {
    question: 'How fast is same-day vape delivery in Kanpur?',
    answer:
      'Orders placed during operational hours are dispatched immediately via our local express rider network and typically reach central Kanpur neighborhoods within 30 to 60 minutes.',
  },
  {
    question: 'How do I verify that my vape or pod kit is 100% original?',
    answer:
      'Every sealed box includes an official brand security hologram and scratch-off QR code. You can scan the code directly on the manufacturer website (Elf Bar, Lost Mary, Uwell, Vaporesso, Geekvape, Nasty, iGET) before or upon delivery.',
  },
  {
    question: 'Is the packaging discreet?',
    answer:
      'Yes. All orders are packed in plain, unbranded, tamper-evident outer packaging with no external product labels to ensure complete customer privacy.',
  },
  {
    question: 'What payment methods are accepted in Kanpur?',
    answer:
      'We support UPI (Google Pay, PhonePe, Paytm) and Cash on Delivery (COD) at your doorstep across eligible Kanpur pin codes. Confirm availability when ordering on WhatsApp.',
  },
];
