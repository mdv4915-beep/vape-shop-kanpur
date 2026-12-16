export type ProductCategory =
  | 'Disposable Vapes'
  | 'IQOS Heated Kits'
  | 'IQOS TEREA Sticks'
  | 'Refillable & Combo Kits';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  brand: 'IGET' | 'ELFBAR' | 'IQOS' | 'PRO TUBE' | 'VGOD';
  category: ProductCategory;
  priceInr: number;
  mrpInr?: number;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  specs: string;
  flavorNote: string;
  description: string;
  highlights: string[];
  badgeText?: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Disposable Vapes',
  'IQOS Heated Kits',
  'IQOS TEREA Sticks',
  'Refillable & Combo Kits',
];

export const CATALOG_PRODUCTS: ProductItem[] = [
  {
    id: '1',
    slug: 'iget-move-b50000-blueberry-raspberry-ice',
    name: 'IGET Move B50000 Blueberry Raspberry Ice',
    brand: 'IGET',
    category: 'Disposable Vapes',
    priceInr: 2700,
    image: '/product1/1.png',
    imageAlt:
      'IGET Move B50000 Blueberry Raspberry Ice 50000 puffs rechargeable disposable vape in Kanpur',
    seoTitle: 'IGET Move B50000 Blueberry Raspberry Ice Kanpur | ₹2,700',
    seoDescription:
      'Buy 100% original IGET Move B50000 Blueberry Raspberry Ice in Kanpur for ₹2,700. 50,000 puffs, Type-C, QR verified with 30–60 min discreet delivery.',
    specs: 'Up to 50,000 Puffs • Type-C Rechargeable • Digital Display',
    flavorNote: 'Sweet Blueberry & Tart Raspberry with Cooling Ice',
    description:
      'IGET Move B50000 Blueberry Raspberry Ice delivers high-capacity puff performance with smooth dual-mesh vapor, smart battery/e-liquid monitoring, and an icy berry finish. Dispatched same-day across Kanpur in discreet tamper-evident packaging.',
    highlights: [
      '100% original IGET with scannable QR verification seal',
      'Blueberry Raspberry Ice balanced sweet-tart cooling profile',
      'Fast Type-C rechargeable battery with smart display',
      '30–60 min express delivery across Kanpur neighborhoods',
    ],
    badgeText: '50K Puffs',
  },
  {
    id: '2',
    slug: 'elfbar-ice-king-40k-puffs-blue-razz-miami-mint',
    name: 'ELFBAR Ice King 40K Puffs (Blue Razz / Miami Mint)',
    brand: 'ELFBAR',
    category: 'Disposable Vapes',
    priceInr: 2500,
    image: '/product1/2.png',
    imageAlt:
      'ELFBAR Ice King 40K Puffs Blue Razz and Miami Mint disposable vape authentic pack in Kanpur',
    seoTitle: 'ELFBAR Ice King 40K Blue Razz & Miami Mint Kanpur | ₹2,500',
    seoDescription:
      'Order authentic ELFBAR Ice King 40K Puffs (Blue Razz / Miami Mint) in Kanpur at ₹2,500. 5-level ice control, QR verified, 30–60 min delivery.',
    specs: '40,000 Puffs • 5-Level Ice Control • Type-C Rechargeable',
    flavorNote: 'Blue Razz / Refreshing Miami Mint',
    description:
      'ELFBAR Ice King 40K Puffs lets you customize your cooling intensity with 5 adjustable ice levels alongside crisp Blue Razz and Miami Mint notes. Sealed authentic stock ready for fast Kanpur dispatch.',
    highlights: [
      'Official ELFBAR Ice King 40K with scratch-off QR code',
      'Adjustable 5-stage cooling control for personalized draw',
      'Consistent mesh coil flavor from first puff to last',
      'Same-day discreet doorstep delivery in Kanpur',
    ],
    badgeText: '40K Puffs',
  },
  {
    id: '3',
    slug: 'iget-move-b50000-cherry-berry-ice',
    name: 'IGET Move B50000 Cherry Berry Ice',
    brand: 'IGET',
    category: 'Disposable Vapes',
    priceInr: 2700,
    image: '/product1/3.png',
    imageAlt:
      'IGET Move B50000 Cherry Berry Ice 50000 puffs disposable vape sealed box in Kanpur',
    seoTitle: 'IGET Move B50000 Cherry Berry Ice in Kanpur | ₹2,700',
    seoDescription:
      'Shop genuine IGET Move B50000 Cherry Berry Ice in Kanpur for ₹2,700. Up to 50,000 puffs, mesh coil & fast 30–60 min doorstep delivery.',
    specs: 'Up to 50,000 Puffs • Type-C Rechargeable • Mesh Coil',
    flavorNote: 'Rich Dark Cherry & Mixed Berries on Ice',
    description:
      'IGET Move B50000 Cherry Berry Ice combines bold dark cherry and ripe mixed berries with a crisp menthol exhale. Built for long-lasting satisfaction and verified original on arrival.',
    highlights: [
      'High-capacity 50,000 puff series with Type-C fast charge',
      'Rich Cherry Berry Ice blend with smooth throat hit',
      'Leak-resistant chassis & digital status screen',
      '30–60 min express rider dispatch in Kanpur',
    ],
    badgeText: '50K Puffs',
  },
  {
    id: '4',
    slug: 'iget-b5000-blueberry-ice-40k-digital-display',
    name: 'IGET B5000 Blueberry Ice (40K Digital Display)',
    brand: 'IGET',
    category: 'Disposable Vapes',
    priceInr: 2500,
    image: '/product1/4.png',
    imageAlt:
      'IGET B5000 Blueberry Ice 40K Digital Display disposable vape device in Kanpur',
    seoTitle: 'IGET B5000 Blueberry Ice 40K Digital Display Kanpur | ₹2,500',
    seoDescription:
      'Get 100% authentic IGET B5000 Blueberry Ice (40K Digital Display) in Kanpur for ₹2,500 with QR verification and same-day discreet delivery.',
    specs: '40K Digital Display • Type-C Rechargeable • Mesh Coil',
    flavorNote: 'Classic Chilled Blueberry Ice',
    description:
      'IGET B5000 Blueberry Ice (40K Digital Display) pairs a clean digital battery/juice indicator with classic chilled blueberry flavor. Every unit includes a manufacturer verification sticker.',
    highlights: [
      'Clear digital display for battery & e-liquid tracking',
      'Smooth Blueberry Ice flavor with dense vapor',
      'Verified genuine IGET packaging with QR hologram',
      'Available for immediate Kanpur doorstep delivery',
    ],
    badgeText: 'Digital Display',
  },
  {
    id: '5',
    slug: 'iget-move-b50000-2-in-1-strawberry-kiwi-watermelon',
    name: 'IGET Move B50000 2-in-1 (Strawberry Kiwi & Watermelon)',
    brand: 'IGET',
    category: 'Disposable Vapes',
    priceInr: 2700,
    image: '/product1/5.png',
    imageAlt:
      'IGET Move B50000 2-in-1 Strawberry Kiwi and Watermelon dual flavor vape in Kanpur',
    seoTitle: 'IGET Move B50000 2-in-1 Strawberry Kiwi Watermelon | ₹2,700',
    seoDescription:
      'Buy IGET Move B50000 2-in-1 (Strawberry Kiwi & Watermelon) in Kanpur for ₹2,700. Dual flavor switch, 50K puffs & 30–60 min delivery.',
    specs: '50,000 Puffs • 2-in-1 Dual Flavor Switch • Type-C',
    flavorNote: 'Strawberry Kiwi & Juicy Watermelon',
    description:
      'Switch effortlessly between Strawberry Kiwi and Watermelon in a single IGET Move B50000 2-in-1 device. Ideal for vapers who enjoy two distinct fruit profiles without carrying two devices.',
    highlights: [
      'Dual-chamber 2-in-1 flavor switch mechanism',
      'Strawberry Kiwi & Watermelon Ice combo',
      'Up to 50,000 puffs with rechargeable Type-C port',
      '100% authentic stock with Kanpur express delivery',
    ],
    badgeText: '2-in-1 Switch',
  },
  {
    id: '6',
    slug: 'elfbar-raya-d1-blue-razz-ice',
    name: 'ELFBAR Raya D1 Blue Razz Ice',
    brand: 'ELFBAR',
    category: 'Disposable Vapes',
    priceInr: 2000,
    image: '/product1/6.png',
    imageAlt:
      'ELFBAR Raya D1 Blue Razz Ice compact rechargeable disposable vape in Kanpur',
    seoTitle: 'ELFBAR Raya D1 Blue Razz Ice Price in Kanpur | ₹2,000',
    seoDescription:
      'Order 100% original ELFBAR Raya D1 Blue Razz Ice in Kanpur for ₹2,000. Type-C rechargeable, QR verified & discreet same-day delivery.',
    specs: 'Compact High-Puff • Sunit Mesh • Type-C Rechargeable',
    flavorNote: 'Tangy Blue Raspberry with Crisp Ice',
    description:
      'ELFBAR Raya D1 Blue Razz Ice offers ergonomic grip, sleek metallic finish, and signature ELFBAR Blue Razz Ice taste at an accessible price point with fast Kanpur delivery.',
    highlights: [
      'Authentic ELFBAR Raya D1 with security QR verification',
      'Pocket-friendly ergonomic body with Type-C charging',
      'Crisp Blue Razz Ice all-day flavor',
      'Discreet unbranded packaging across Kanpur',
    ],
    badgeText: 'Value Pick',
  },
  {
    id: '7',
    slug: 'iget-move-b50000-2-in-1-original-blue-monster',
    name: 'IGET Move B50000 2-in-1 (Original & Blue Monster)',
    brand: 'IGET',
    category: 'Disposable Vapes',
    priceInr: 2700,
    image: '/product1/7.png',
    imageAlt:
      'IGET Move B50000 2-in-1 Original and Blue Monster dual flavor disposable vape in Kanpur',
    seoTitle: 'IGET Move B50000 2-in-1 Original & Blue Monster | ₹2,700',
    seoDescription:
      'Shop IGET Move B50000 2-in-1 (Original & Blue Monster) in Kanpur at ₹2,700. Dual flavor switch, 50K puffs & 30–60 min express delivery.',
    specs: '50,000 Puffs • 2-in-1 Dual Flavor • Smart Screen',
    flavorNote: 'Original Classic & Blue Monster Energy',
    description:
      'IGET Move B50000 2-in-1 (Original & Blue Monster) brings together two fan-favorite profiles in one high-puff rechargeable body, complete with digital screen and QR authenticity check.',
    highlights: [
      'Dual flavor switch: Original & Blue Monster',
      '50,000 puff capacity with Type-C fast recharge',
      'Official IGET scratch-off authenticity seal',
      'Same-day 30–60 min delivery in Kanpur',
    ],
    badgeText: '2-in-1 Switch',
  },
  {
    id: '8',
    slug: 'iget-b5000-strawberry-raspberry',
    name: 'IGET B5000 Strawberry Raspberry',
    brand: 'IGET',
    category: 'Disposable Vapes',
    priceInr: 2500,
    image: '/product1/8.png',
    imageAlt:
      'IGET B5000 Strawberry Raspberry digital display disposable vape in Kanpur',
    seoTitle: 'IGET B5000 Strawberry Raspberry in Kanpur | ₹2,500',
    seoDescription:
      'Buy genuine IGET B5000 Strawberry Raspberry in Kanpur for ₹2,500. Digital screen, Type-C charging, QR authentic & fast local delivery.',
    specs: 'High-Puff Series • Digital Screen • Type-C Rechargeable',
    flavorNote: 'Sweet Ripe Strawberry & Zesty Raspberry',
    description:
      'IGET B5000 Strawberry Raspberry delivers a vibrant double-berry blend with smooth airflow and reliable battery performance. Packed discreetly and delivered fast across Kanpur.',
    highlights: [
      'Balanced Strawberry Raspberry sweet-berry profile',
      'Rechargeable Type-C battery with status display',
      '100% genuine scannable IGET packaging',
      'Quick WhatsApp order & UPI/COD support in Kanpur',
    ],
  },
  {
    id: '9',
    slug: 'iqos-iluma-i-prime-heated-tobacco-kit',
    name: 'IQOS ILUMA i Prime Heated Tobacco Kit',
    brand: 'IQOS',
    category: 'IQOS Heated Kits',
    priceInr: 22500,
    image: '/product1/9.png',
    imageAlt:
      'IQOS ILUMA i Prime Heated Tobacco Kit flagship bladeless induction device in Kanpur',
    seoTitle: 'IQOS ILUMA i Prime Heated Tobacco Kit Kanpur | ₹22,500',
    seoDescription:
      'Order sealed IQOS ILUMA i Prime Heated Tobacco Kit in Kanpur for ₹22,500. Bladeless Smartcore Induction, touch screen & insured discreet delivery.',
    specs: 'Flagship Smartcore Induction • Touch Screen • Pause Mode',
    flavorNote: 'Bladeless Heat-Not-Burn Premium Kit',
    description:
      'The flagship IQOS ILUMA i Prime Heated Tobacco Kit features an anodized aluminum wrap, interactive touch screen, FlexPuff, and Pause Mode with bladeless Smartcore Induction technology—zero ash and zero cleaning.',
    highlights: [
      'Flagship IQOS ILUMA i Prime sealed retail kit',
      'Interactive touch screen with Pause Mode & FlexPuff',
      'Bladeless Smartcore Induction—no blade breakage or cleaning',
      'Priority insured discreet delivery across Kanpur',
    ],
    badgeText: 'Flagship',
  },
  {
    id: '10',
    slug: 'iqos-iluma-i-one-slate-blue-kit',
    name: 'IQOS ILUMA i One Slate Blue Kit',
    brand: 'IQOS',
    category: 'IQOS Heated Kits',
    priceInr: 12500,
    image: '/product1/10.png',
    imageAlt:
      'IQOS ILUMA i One Slate Blue all-in-one heated tobacco kit in Kanpur',
    seoTitle: 'IQOS ILUMA i One Slate Blue Kit in Kanpur | ₹12,500',
    seoDescription:
      'Buy authentic IQOS ILUMA i One Slate Blue Kit in Kanpur for ₹12,500. Up to 20 consecutive uses, bladeless induction & fast same-day delivery.',
    specs: 'All-in-One Pocket Device • Up to 20 Consecutive Uses',
    flavorNote: 'Slate Blue Finish • Auto-Start Induction',
    description:
      'IQOS ILUMA i One Slate Blue Kit packs bladeless Smartcore Induction into a compact all-in-one pocket chassis supporting up to 20 consecutive sessions per charge with Auto-Start and FlexPuff.',
    highlights: [
      'Sleek Slate Blue all-in-one portable design',
      'Up to 20 consecutive sessions on a single charge',
      'Auto-Start & FlexPuff intelligent heating',
      '100% original sealed kit with Kanpur express dispatch',
    ],
    badgeText: 'All-in-One',
  },
  {
    id: '11',
    slug: 'elfbar-raya-d3-pro-30k-black-gold-edition',
    name: 'ELFBAR Raya D3 Pro 30K Black Gold Edition',
    brand: 'ELFBAR',
    category: 'Disposable Vapes',
    priceInr: 2500,
    image: '/product1/11.png',
    imageAlt:
      'ELFBAR Raya D3 Pro 30K Black Gold Edition 3-mode disposable vape in Kanpur',
    seoTitle: 'ELFBAR Raya D3 Pro 30K Black Gold Edition Kanpur | ₹2,500',
    seoDescription:
      'Shop ELFBAR Raya D3 Pro 30K Black Gold Edition in Kanpur for ₹2,500. 30,000 puffs, 3 power modes, side display & 30–60 min delivery.',
    specs: '30,000 Puffs • 3 Power Modes • Side Curve Screen',
    flavorNote: 'Luxury Black Gold Pro Edition',
    description:
      'ELFBAR Raya D3 Pro 30K Black Gold Edition features a striking dark-and-gold finish, large side display, and 3 selectable power modes (Lite, Smooth, Turbo) for tailored cloud density.',
    highlights: [
      '30,000 puffs with Lite / Smooth / Turbo modes',
      'Premium Black Gold Edition ergonomic body',
      'Large digital screen for battery & liquid levels',
      'Verified genuine ELFBAR stock in Kanpur',
    ],
    badgeText: 'Pro Edition',
  },
  {
    id: '12',
    slug: 'elfbar-raya-d3-25k-puffs-flavor-showcase',
    name: 'ELFBAR Raya D3 25K Puffs Flavor Showcase',
    brand: 'ELFBAR',
    category: 'Disposable Vapes',
    priceInr: 2000,
    image: '/product1/12.png',
    imageAlt:
      'ELFBAR Raya D3 25K Puffs adjustable airflow disposable vape flavors in Kanpur',
    seoTitle: 'ELFBAR Raya D3 25K Puffs Price in Kanpur | ₹2,000',
    seoDescription:
      'Buy 100% genuine ELFBAR Raya D3 25K Puffs in Kanpur for ₹2,000. Adjustable airflow & power, QR verified & same-day express delivery.',
    specs: '25,000 Puffs • Adjustable Airflow & Power • Type-C',
    flavorNote: 'Multiple Signature Fruit & Ice Flavors',
    description:
      'ELFBAR Raya D3 25K Puffs brings adjustable wattage and airflow control to a sleek 25,000-puff platform, available in top-selling fruit and ice flavor variants for immediate Kanpur delivery.',
    highlights: [
      '25,000 puffs with adjustable airflow & output',
      'Type-C rechargeable with clear digital indicator',
      'Scratch-off QR verification on every box',
      '30–60 min delivery across Kanpur',
    ],
  },
  {
    id: '13',
    slug: 'elfbar-ice-king-40k-fruit-edition',
    name: 'ELFBAR Ice King 40K Fruit Edition',
    brand: 'ELFBAR',
    category: 'Disposable Vapes',
    priceInr: 2500,
    image: '/product1/13.png',
    imageAlt:
      'ELFBAR Ice King 40K Fruit Edition 5-level cooling disposable vape in Kanpur',
    seoTitle: 'ELFBAR Ice King 40K Fruit Edition in Kanpur | ₹2,500',
    seoDescription:
      'Order authentic ELFBAR Ice King 40K Fruit Edition in Kanpur for ₹2,500. 40,000 puffs, 5-level ice control & discreet doorstep delivery.',
    specs: '40,000 Puffs • 5-Level Ice Control • Dual Mesh',
    flavorNote: 'Lush Tropical & Orchard Fruit Blends',
    description:
      'ELFBAR Ice King 40K Fruit Edition pairs vibrant fruit flavors with 5-level adjustable cooling so you can dial in anything from a mild chill to an arctic blast.',
    highlights: [
      '40,000 puff longevity with dual mesh heating',
      '5 adjustable ice settings at the press of a button',
      '100% authentic ELFBAR hologram & QR code',
      'Same-day Kanpur dispatch in plain packaging',
    ],
    badgeText: '40K Puffs',
  },
  {
    id: '14',
    slug: 'elfbar-raya-sobo-40k-puffs-gold-edition',
    name: 'ELFBAR Raya Sobo 40K Puffs Gold Edition',
    brand: 'ELFBAR',
    category: 'Disposable Vapes',
    priceInr: 2500,
    image: '/product1/14.png',
    imageAlt:
      'ELFBAR Raya Sobo 40K Puffs Gold Edition smart display disposable vape in Kanpur',
    seoTitle: 'ELFBAR Raya Sobo 40K Gold Edition Kanpur | ₹2,500',
    seoDescription:
      'Buy ELFBAR Raya Sobo 40K Puffs Gold Edition in Kanpur for ₹2,500. Smart LED display, Type-C recharge, QR verified & fast Kanpur delivery.',
    specs: '40,000 Puffs • Gold Edition • Smart Display',
    flavorNote: 'Rich Smooth Vapor • Gold Edition Chassis',
    description:
      'ELFBAR Raya Sobo 40K Puffs Gold Edition stands out with its refined gold-accented body, 40,000-puff capacity, and consistently rich flavor output powered by Type-C charging.',
    highlights: [
      '40,000 puffs in a signature Gold Edition finish',
      'Smart LED display & Type-C fast recharge',
      'Guaranteed authentic with official QR verification',
      'Fast 30–60 min delivery across Kanpur',
    ],
    badgeText: 'Gold Edition',
  },
  {
    id: '15',
    slug: 'elfbar-ice-king-40k-summer-edition',
    name: 'ELFBAR Ice King 40K Summer Edition',
    brand: 'ELFBAR',
    category: 'Disposable Vapes',
    priceInr: 2500,
    image: '/product1/15.png',
    imageAlt:
      'ELFBAR Ice King 40K Summer Edition disposable vape 40000 puffs in Kanpur',
    seoTitle: 'ELFBAR Ice King 40K Summer Edition Kanpur | ₹2,500',
    seoDescription:
      'Shop genuine ELFBAR Ice King 40K Summer Edition in Kanpur at ₹2,500. 5-stage cooling, Type-C rechargeable & 30–60 min discreet delivery.',
    specs: '40,000 Puffs • 5-Stage Cooling • Type-C',
    flavorNote: 'Refreshing Summer Citrus & Melon Chill',
    description:
      'ELFBAR Ice King 40K Summer Edition is crafted for crisp, refreshing all-day draws with 5 customizable ice levels and 40,000 puffs of consistent mesh flavor.',
    highlights: [
      'Summer Edition refreshing fruit-ice profile',
      '5-level customizable cooling control',
      'Type-C rechargeable with e-liquid & battery display',
      'Verified original ELFBAR stock in Kanpur',
    ],
  },
  {
    id: '16',
    slug: 'iqos-iluma-i-one-neon-multi-color-edition',
    name: 'IQOS ILUMA i One Neon Multi-Color Edition',
    brand: 'IQOS',
    category: 'IQOS Heated Kits',
    priceInr: 12500,
    image: '/product1/16.png',
    imageAlt:
      'IQOS ILUMA i One Neon Multi-Color limited edition heated tobacco kit in Kanpur',
    seoTitle: 'IQOS ILUMA i One Neon Edition in Kanpur | ₹12,500',
    seoDescription:
      'Order limited-edition IQOS ILUMA i One Neon Multi-Color Kit in Kanpur for ₹12,500. Bladeless induction, 20 uses/charge & discreet delivery.',
    specs: 'Limited Neon Edition • 20 Consecutive Uses • Auto-Start',
    flavorNote: 'Limited Neon Multi-Color Chassis',
    description:
      'IQOS ILUMA i One Neon Multi-Color Edition combines eye-catching limited-edition aesthetics with Smartcore Induction heating, delivering up to 20 consecutive bladeless sessions per charge.',
    highlights: [
      'Limited Neon Multi-Color collector finish',
      'Bladeless Smartcore Induction—zero cleaning needed',
      'Auto-Start & FlexPuff smart session support',
      'Sealed authentic kit with Kanpur express delivery',
    ],
    badgeText: 'Limited Edition',
  },
  {
    id: '17',
    slug: 'iqos-iluma-i-one-moss-green-edition',
    name: 'IQOS ILUMA i One Moss Green Edition',
    brand: 'IQOS',
    category: 'IQOS Heated Kits',
    priceInr: 12500,
    image: '/product1/17.png',
    imageAlt:
      'IQOS ILUMA i One Moss Green Edition all-in-one induction kit in Kanpur',
    seoTitle: 'IQOS ILUMA i One Moss Green Kit Kanpur | ₹12,500',
    seoDescription:
      'Buy 100% original IQOS ILUMA i One Moss Green Edition in Kanpur for ₹12,500. USB-C, 20 sessions per charge & same-day discreet delivery.',
    specs: 'All-in-One Induction • 20 Uses/Charge • USB-C',
    flavorNote: 'Moss Green Matte Aluminum Finish',
    description:
      'IQOS ILUMA i One Moss Green Edition offers understated matte-green styling in a compact all-in-one heat-not-burn device with Auto-Start and 20-session battery endurance.',
    highlights: [
      'Sophisticated Moss Green matte finish',
      'Up to 20 consecutive sessions per charge',
      'Compatible with TEREA Smartcore sticks',
      'Same-day discreet delivery across Kanpur',
    ],
  },
  {
    id: '18',
    slug: 'pro-tube-60w-refillable-vape-pen-kit',
    name: 'Pro Tube 60W Refillable Vape Pen Kit',
    brand: 'PRO TUBE',
    category: 'Refillable & Combo Kits',
    priceInr: 4999,
    image: '/product1/18.png',
    imageAlt:
      'Pro Tube 60W Refillable Vape Pen Kit with top-fill tank and mesh coils in Kanpur',
    seoTitle: 'Pro Tube 60W Refillable Vape Pen Kit Kanpur | ₹4,999',
    seoDescription:
      'Shop Pro Tube 60W Refillable Vape Pen Kit in Kanpur for ₹4,999. 60W regulated output, mesh coils, USB-C & 30–60 min express delivery.',
    specs: '60W Adjustable Output • Refillable Tank • Mesh Coils',
    flavorNote: 'Supports Freebase & Nic Salt E-Liquids',
    description:
      'Pro Tube 60W Refillable Vape Pen Kit delivers up to 60W of regulated power in a sleek tubular form factor with top-fill leak-resistant tank and replaceable mesh coils for rich cloud production.',
    highlights: [
      'Up to 60W adjustable wattage for MTL & RDL',
      'Refillable tank with easy top-fill & mesh coils',
      'Long-lasting internal battery with USB-C charging',
      '100% genuine kit with 30–60 min Kanpur delivery',
    ],
    badgeText: '60W Kit',
  },
  {
    id: '19',
    slug: 'vgod-cubano-black-tobacco-60w-kit-nic-salt-30ml',
    name: 'VGOD Cubano Black Tobacco 60W Kit + Nic Salt 30ml',
    brand: 'VGOD',
    category: 'Refillable & Combo Kits',
    priceInr: 3000,
    image: '/product1/19.png',
    imageAlt:
      'VGOD Cubano Black Tobacco 60W Kit with 30ml Nic Salt combo pack in Kanpur',
    seoTitle: 'VGOD Cubano Black 60W Kit + 30ml Nic Salt Kanpur | ₹3,000',
    seoDescription:
      'Buy VGOD Cubano Black Tobacco 60W Kit + 30ml Nic Salt combo in Kanpur for ₹3,000. Authentic sealed VGOD stock with 30–60 min delivery.',
    specs: '60W Device Kit + VGOD Cubano Black 30ml Nic Salt',
    flavorNote: 'Bold Aged Cuban Cigar & Rich Vanilla Custard',
    description:
      'Complete ready-to-vape combo pairing a 60W refillable device kit with an authentic 30ml bottle of VGOD Cubano Black Tobacco Nicotine Salt—aged tobacco layered with creamy custard.',
    highlights: [
      'Complete starter combo: 60W Kit + 30ml VGOD Nic Salt',
      'Iconic VGOD Cubano Black aged tobacco & custard profile',
      'Verified original sealed VGOD e-liquid bottle',
      'Fast same-day discreet delivery in Kanpur',
    ],
    badgeText: 'Combo Kit',
  },
  {
    id: '20',
    slug: 'vgod-cubano-black-tobacco-50w-ice-kit-nic-salt-30ml',
    name: 'VGOD Cubano Black Tobacco 50W Ice Kit + Nic Salt 30ml',
    brand: 'VGOD',
    category: 'Refillable & Combo Kits',
    priceInr: 3000,
    image: '/product1/20.png',
    imageAlt:
      'VGOD Cubano Black Tobacco 50W Ice Kit with 30ml Nic Salt bottle in Kanpur',
    seoTitle: 'VGOD Cubano Black 50W Ice Kit + Nic Salt Kanpur | ₹3,000',
    seoDescription:
      'Order VGOD Cubano Black Tobacco 50W Ice Kit + 30ml Nic Salt in Kanpur for ₹3,000. Authentic combo with 30–60 min discreet delivery.',
    specs: '50W Device Kit + VGOD Cubano Black Ice 30ml Nic Salt',
    flavorNote: 'Aged Cuban Tobacco with Crisp Menthol Finish',
    description:
      'Ready-to-use combo featuring a 50W refillable vape kit and a 30ml bottle of VGOD Cubano Black Tobacco Ice Nicotine Salt, blending bold tobacco depth with a cool, clean exhale.',
    highlights: [
      'All-in-one combo: 50W Kit + 30ml VGOD Ice Nic Salt',
      'Smooth tobacco & cooling menthol balance',
      '100% authentic VGOD stock with QR verification',
      '30–60 min doorstep delivery across Kanpur',
    ],
    badgeText: 'Combo Kit',
  },
  {
    id: '53',
    slug: 'iqos-terea-amber',
    name: 'IQOS TEREA – Amber',
    brand: 'IQOS',
    category: 'IQOS TEREA Sticks',
    priceInr: 5000,
    mrpInr: 5500,
    image: '/vape tera product/IQOS TEREA – Amber.webp',
    imageAlt:
      'IQOS TEREA Amber Smartcore tobacco sticks carton for IQOS ILUMA in Kanpur',
    seoTitle: 'IQOS TEREA Amber Sticks in Kanpur | ₹5,000',
    seoDescription:
      'Buy 100% authentic IQOS TEREA Amber Smartcore sticks in Kanpur for ₹5,000 (MRP ₹5,500). Rich toasted tobacco blend with 30–60 min discreet delivery.',
    specs: 'Smartcore Induction Sticks • Roasted Tobacco • For IQOS ILUMA',
    flavorNote: 'Rounded Toasted Tobacco with Woody & Nutty Notes',
    description:
      'IQOS TEREA Amber delivers a balanced, roasted tobacco blend with subtle woody and nutty undertones, engineered exclusively for bladeless IQOS ILUMA Smartcore Induction devices. Sealed authentic stock with fast Kanpur delivery.',
    highlights: [
      '100% original sealed IQOS TEREA Amber carton',
      'Compatible with IQOS ILUMA, ILUMA i Prime & ILUMA i One',
      'Zero ash, zero cleaning bladeless induction sticks',
      '30–60 min discreet doorstep delivery across Kanpur',
    ],
    badgeText: 'Save ₹500',
  },
  {
    id: '54',
    slug: 'iqos-terea-bronze',
    name: 'IQOS TEREA – Bronze',
    brand: 'IQOS',
    category: 'IQOS TEREA Sticks',
    priceInr: 5000,
    mrpInr: 5500,
    image: '/vape tera product/IQOS TEREA – Bronze.webp',
    imageAlt:
      'IQOS TEREA Bronze Smartcore tobacco sticks with cocoa notes in Kanpur',
    seoTitle: 'IQOS TEREA Bronze Sticks in Kanpur | ₹5,000',
    seoDescription:
      'Order genuine IQOS TEREA Bronze sticks in Kanpur at ₹5,000 (MRP ₹5,500). Deep warm tobacco with cocoa & dried fruit aroma, 30–60 min delivery.',
    specs: 'Smartcore Induction Sticks • Rich Warm Blend • For IQOS ILUMA',
    flavorNote: 'Warm Mellow Tobacco with Cocoa & Dried Fruit Aroma',
    description:
      'IQOS TEREA Bronze pairs a deep, warm tobacco body with delicate cocoa and dried fruit notes for a smooth, full-flavored IQOS ILUMA session. Dispatched same-day in plain tamper-evident packaging.',
    highlights: [
      'Authentic IQOS TEREA Bronze sealed retail pack',
      'Rich warm tobacco with cocoa & dried fruit finish',
      'Designed exclusively for IQOS ILUMA series devices',
      'Fast 30–60 min express delivery in Kanpur',
    ],
    badgeText: 'Save ₹500',
  },
  {
    id: '55',
    slug: 'iqos-terea-purple-wave',
    name: 'IQOS TEREA – Purple Wave',
    brand: 'IQOS',
    category: 'IQOS TEREA Sticks',
    priceInr: 5000,
    mrpInr: 5500,
    image: '/vape tera product/IQOS TEREA – Purple Wave.webp',
    imageAlt:
      'IQOS TEREA Purple Wave dark berry menthol sticks for IQOS ILUMA in Kanpur',
    seoTitle: 'IQOS TEREA Purple Wave Sticks in Kanpur | ₹5,000',
    seoDescription:
      'Shop 100% original IQOS TEREA Purple Wave in Kanpur for ₹5,000 (MRP ₹5,500). Crisp menthol & dark forest berry aroma with same-day delivery.',
    specs: 'Smartcore Induction Sticks • Berry Menthol • For IQOS ILUMA',
    flavorNote: 'Crisp Menthol Cooling with Dark Forest Berry Aroma',
    description:
      'IQOS TEREA Purple Wave blends crisp menthol cooling with rich dark forest berry notes and a balanced tobacco base for IQOS ILUMA users. Verified original stock ready for rapid Kanpur dispatch.',
    highlights: [
      'Sealed authentic IQOS TEREA Purple Wave carton',
      'Refreshing menthol paired with dark berry aroma',
      'Clean induction heating with zero residue',
      'Discreet same-day delivery across Kanpur neighborhoods',
    ],
    badgeText: 'Save ₹500',
  },
  {
    id: '56',
    slug: 'iqos-terea-silver',
    name: 'IQOS TEREA – Silver',
    brand: 'IQOS',
    category: 'IQOS TEREA Sticks',
    priceInr: 5000,
    mrpInr: 5500,
    image: '/vape tera product/IQOS TEREA – Silver.webp',
    imageAlt:
      'IQOS TEREA Silver smooth light toasted tobacco sticks for IQOS ILUMA in Kanpur',
    seoTitle: 'IQOS TEREA Silver Sticks in Kanpur | ₹5,000',
    seoDescription:
      'Buy genuine IQOS TEREA Silver sticks in Kanpur for ₹5,000 (MRP ₹5,500). Smooth refined light tobacco blend with 30–60 min discreet delivery.',
    specs: 'Smartcore Induction Sticks • Smooth & Refined • For IQOS ILUMA',
    flavorNote: 'Light Toasted Tobacco with Subtle Spicy & Herbal Notes',
    description:
      'IQOS TEREA Silver offers a refined, lighter toasted tobacco profile with gentle herbal and spicy accents—ideal for smooth everyday IQOS ILUMA sessions in Kanpur.',
    highlights: [
      '100% authentic IQOS TEREA Silver sealed pack',
      'Smooth, lighter-bodied toasted tobacco blend',
      'Built for IQOS ILUMA Smartcore Induction devices',
      '30–60 min express rider delivery in Kanpur',
    ],
    badgeText: 'Save ₹500',
  },
  {
    id: '57',
    slug: 'iqos-terea-turquoise',
    name: 'IQOS TEREA – Turquoise',
    brand: 'IQOS',
    category: 'IQOS TEREA Sticks',
    priceInr: 5000,
    mrpInr: 5500,
    image: '/vape tera product/IQOS TEREA – Turquoise.webp',
    imageAlt:
      'IQOS TEREA Turquoise crisp menthol tobacco sticks for IQOS ILUMA in Kanpur',
    seoTitle: 'IQOS TEREA Turquoise Sticks in Kanpur | ₹5,000',
    seoDescription:
      'Order authentic IQOS TEREA Turquoise in Kanpur at ₹5,000 (MRP ₹5,500). Crisp menthol cooling & lightly toasted tobacco with fast Kanpur delivery.',
    specs: 'Smartcore Induction Sticks • Crisp Menthol • For IQOS ILUMA',
    flavorNote: 'Lightly Toasted Tobacco with Crisp Menthol & Zesty Spice',
    description:
      'IQOS TEREA Turquoise combines lightly toasted tobacco with crisp, cooling menthol and subtle zesty spice notes. Sealed genuine stock delivered discreetly across Kanpur.',
    highlights: [
      'Genuine IQOS TEREA Turquoise carton',
      'Balanced menthol chill over light toasted tobacco',
      'Compatible with all IQOS ILUMA & ILUMA i kits',
      'Same-day Kanpur dispatch in plain packaging',
    ],
    badgeText: 'Save ₹500',
  },
  {
    id: '58',
    slug: 'iqos-terea-sun-pearl',
    name: 'IQOS TEREA – Sun Pearl',
    brand: 'IQOS',
    category: 'IQOS TEREA Sticks',
    priceInr: 5000,
    mrpInr: 5500,
    image: '/vape tera product/IQOS TEREA – Sun Pearl.webp',
    imageAlt:
      'IQOS TEREA Sun Pearl click capsule watermelon mint sticks for IQOS ILUMA in Kanpur',
    seoTitle: 'IQOS TEREA Sun Pearl Sticks in Kanpur | ₹5,000',
    seoDescription:
      'Shop 100% original IQOS TEREA Sun Pearl in Kanpur for ₹5,000 (MRP ₹5,500). Click-capsule watermelon mint & smooth tobacco with fast delivery.',
    specs: 'Smartcore Induction • Click Capsule • For IQOS ILUMA',
    flavorNote: 'Smooth Tobacco Transforming into Exotic Watermelon Mint',
    description:
      'IQOS TEREA Sun Pearl features an innovative flavor-click capsule inside the stick—enjoy classic smooth toasted tobacco or click the pearl for a refreshing burst of exotic watermelon mint.',
    highlights: [
      'Authentic IQOS TEREA Sun Pearl click-capsule edition',
      'Dual experience: toasted tobacco or watermelon mint chill',
      'Exclusively for IQOS ILUMA Smartcore Induction',
      '30–60 min discreet doorstep delivery in Kanpur',
    ],
    badgeText: 'Save ₹500',
  },
  {
    id: '59',
    slug: 'iqos-terea-yellow',
    name: 'IQOS TEREA – Yellow',
    brand: 'IQOS',
    category: 'IQOS TEREA Sticks',
    priceInr: 5000,
    mrpInr: 5500,
    image: '/vape tera product/IQOS TEREA – Yellow.webp',
    imageAlt:
      'IQOS TEREA Yellow mellow citrus tobacco sticks for IQOS ILUMA in Kanpur',
    seoTitle: 'IQOS TEREA Yellow Sticks in Kanpur | ₹5,000',
    seoDescription:
      'Buy genuine IQOS TEREA Yellow sticks in Kanpur for ₹5,000 (MRP ₹5,500). Mellow toasted tobacco with zesty citrus notes & same-day delivery.',
    specs: 'Smartcore Induction Sticks • Mellow Citrus • For IQOS ILUMA',
    flavorNote: 'Mellow Toasted Tobacco with Delicate Zesty Citrus Aroma',
    description:
      'IQOS TEREA Yellow offers a mellow, aromatic toasted tobacco blend brightened by subtle zesty citrus notes. Sealed authentic stock ready for fast Kanpur doorstep delivery.',
    highlights: [
      '100% original IQOS TEREA Yellow retail pack',
      'Mellow tobacco body with light citrus brightness',
      'Zero ash & zero blade cleaning on IQOS ILUMA',
      'Fast discreet delivery across Kanpur neighborhoods',
    ],
    badgeText: 'Save ₹500',
  },
  {
    id: '60',
    slug: 'iqos-terea-zing-wave',
    name: 'IQOS TEREA – Zing Wave',
    brand: 'IQOS',
    category: 'IQOS TEREA Sticks',
    priceInr: 5000,
    mrpInr: 5500,
    image: '/vape tera product/IQOS TEREA – Zing Wave.webp',
    imageAlt:
      'IQOS TEREA Zing Wave citrus ginger menthol sticks for IQOS ILUMA in Kanpur',
    seoTitle: 'IQOS TEREA Zing Wave Sticks in Kanpur | ₹5,000',
    seoDescription:
      'Order authentic IQOS TEREA Zing Wave in Kanpur at ₹5,000 (MRP ₹5,500). Crisp menthol with zesty citrus & ginger notes, 30–60 min delivery.',
    specs: 'Smartcore Induction Sticks • Citrus Menthol • For IQOS ILUMA',
    flavorNote: 'Crisp Menthol with Zesty Citrus & Ginger Notes',
    description:
      'IQOS TEREA Zing Wave brings an invigorating twist of zesty citrus and crisp ginger notes layered over cool menthol and smooth tobacco for IQOS ILUMA devices.',
    highlights: [
      'Original sealed IQOS TEREA Zing Wave carton',
      'Refreshing citrus-ginger cooling profile',
      'Compatible with IQOS ILUMA & ILUMA i series',
      'Same-day discreet express delivery in Kanpur',
    ],
    badgeText: 'Save ₹500',
  },
  {
    id: '61',
    slug: 'iqos-terea-summer-wave',
    name: 'IQOS TEREA – Summer Wave',
    brand: 'IQOS',
    category: 'IQOS TEREA Sticks',
    priceInr: 5000,
    mrpInr: 5500,
    image: '/vape tera product/IQOS TEREA – Summer Wave.webp',
    imageAlt:
      'IQOS TEREA Summer Wave peach menthol tobacco sticks for IQOS ILUMA in Kanpur',
    seoTitle: 'IQOS TEREA Summer Wave Sticks in Kanpur | ₹5,000',
    seoDescription:
      'Shop 100% genuine IQOS TEREA Summer Wave in Kanpur for ₹5,000 (MRP ₹5,500). Crisp menthol & juicy summer peach aroma with fast delivery.',
    specs: 'Smartcore Induction Sticks • Peach Menthol • For IQOS ILUMA',
    flavorNote: 'Crisp Menthol with Juicy Summer Peach Aroma',
    description:
      'IQOS TEREA Summer Wave pairs crisp, cooling menthol with bright summer peach aroma and a smooth toasted tobacco base, built exclusively for IQOS ILUMA Smartcore Induction.',
    highlights: [
      '100% authentic IQOS TEREA Summer Wave sealed pack',
      'Refreshing summer peach & cooling menthol blend',
      'Bladeless induction heating with zero cleanup',
      '30–60 min doorstep delivery across Kanpur',
    ],
    badgeText: 'Save ₹500',
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return CATALOG_PRODUCTS.find((item) => item.slug === slug);
}

export function getRelatedProducts(currentSlug: string, limit = 4): ProductItem[] {
  const current = getProductBySlug(currentSlug);
  const sameCategory = CATALOG_PRODUCTS.filter(
    (item) => item.slug !== currentSlug && item.category === current?.category
  );
  const others = CATALOG_PRODUCTS.filter(
    (item) => item.slug !== currentSlug && item.category !== current?.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
