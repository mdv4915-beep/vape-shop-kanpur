export type BlogCategory =
  | 'Buying Guides'
  | 'Device Reviews'
  | 'Kanpur Delivery'
  | 'E-Liquids';

export interface BlogPostItem {
  id: string;
  date: string;
  readTime: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  takeaways: string[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Buying Guides',
  'Device Reviews',
  'Kanpur Delivery',
  'E-Liquids',
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'guide-1',
    date: '15 Dec 2026',
    readTime: '6 min read',
    category: 'Buying Guides',
    title: "Best Disposable Vape in Kanpur (2026 Buyer's Guide)",
    excerpt:
      'Comparing popular authentic disposable vapes available in Kanpur by puff capacity, coil technology, USB-C rechargeability, and flavor consistency—including IGET Move B50000 and ELFBAR Ice King 40K.',
    takeaways: [
      'Always check the scratch-off security hologram and scan the QR code on the official brand verification page.',
      'High-puff USB-C rechargeable devices (25,000–50,000 puff models) maintain steady output until the e-liquid is finished.',
      'Dual-mesh coil architecture delivers cleaner flavor separation and reduces dry hits compared to older wire coils.',
    ],
  },
  {
    id: 'guide-2',
    date: '12 Dec 2026',
    readTime: '5 min read',
    category: 'Device Reviews',
    title: 'IQOS ILUMA i Prime vs ILUMA i One: Which Heated Kit Suits You?',
    excerpt:
      'A practical breakdown of bladeless Smartcore Induction kits available in Kanpur—comparing battery endurance, Pause Mode, touch screen controls, and pocket portability.',
    takeaways: [
      'IQOS ILUMA i Prime offers a flagship aluminum wrap, touch screen, and Pause Mode for flexible sessions.',
      'IQOS ILUMA i One delivers up to 20 consecutive uses in a compact all-in-one body at a lower price point.',
      'Both models use bladeless induction heating, eliminating broken blades and manual chamber cleaning.',
    ],
  },
  {
    id: 'guide-3',
    date: '09 Dec 2026',
    readTime: '4 min read',
    category: 'Kanpur Delivery',
    title: 'How 30–60 Min Express Vape Delivery Works Across Kanpur',
    excerpt:
      'Learn how our local dispatch hubs in Swaroop Nagar, Civil Lines, Kakadeo, and South Kanpur fulfill same-day orders in plain, tamper-evident packaging.',
    takeaways: [
      'Central Kanpur zones (Swaroop Nagar, Civil Lines, Mall Road, Tilak Nagar) typically receive riders within 25–35 minutes.',
      'Every parcel is packed in plain, unbranded outer wrapping with tamper seals for complete privacy.',
      'Both doorstep UPI and Cash on Delivery (COD) are supported across eligible Kanpur pin codes.',
    ],
  },
  {
    id: 'guide-4',
    date: '05 Dec 2026',
    readTime: '5 min read',
    category: 'E-Liquids',
    title: 'VGOD Cubano Black Tobacco & Nic Salts: Choosing the Right Strength',
    excerpt:
      'Understanding nicotine salt formulations, 50W/60W refillable kits, and flavor profiles like VGOD Cubano Black Tobacco for former adult smokers transitioning to refillable systems.',
    takeaways: [
      'Refillable 50W–60W kits like Pro Tube and VGOD combos offer lower long-term cost per ml than disposables.',
      'Match coil resistance to your e-liquid: higher-resistance mesh pods work best with nicotine salts.',
      'Store e-liquids away from direct sunlight and heat to preserve nicotine stability and flavor.',
    ],
  },
];
