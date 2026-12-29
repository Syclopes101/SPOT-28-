// ============================================================================
// THE DANKERY DISPENSARY — STORE CONFIG, TERPENE PROFILES & PRODUCT CATALOG
// ============================================================================

export interface TradingHoursSlot {
  days: string;
  hours: string;
}

export interface StoreSettings {
  name: string;
  tagline: string;
  whatsappNumber: string;
  phoneDisplay: string;
  ownerPin: string;

  announcementBanner: string;
  announcementEnabled: boolean;
  heroHeadlineLine1: string;
  heroHeadlineAccent: string;
  heroSubheadline: string;

  address: {
    street: string;
    suburb: string;
    province: string;
    country: string;
    full: string;
  };

  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
  tradingHours: TradingHoursSlot[];

  socials: {
    instagram: string;
    tiktok: string;
  };
}

export const STORE_CONFIG: StoreSettings = {
  name: 'THE DANKERY',
  tagline: 'Private Cannabis Club & Craft Dispensary',

  // Editable anytime inside /owner Studio (PIN: 2828)
  whatsappNumber: '27000000000',
  phoneDisplay: '+27 00 000 0000',
  ownerPin: '2828',

  announcementBanner:
    'THE DANKERY DISPENSARY // PRIVATE CANNABIS CLUB · FRESH SMALL-BATCH INDOOR FLOWER, SOLVENTLESS ROSIN & LIVE EXTRACTS NOW IN STOCK',
  announcementEnabled: true,
  heroHeadlineLine1: 'CRAFT CULTIVARS.',
  heroHeadlineAccent: 'PURE BOTANICAL GRADE.',
  heroSubheadline:
    "Lenasia's premier private cannabis club and craft dispensary at 168 Hydrangea Avenue. Precision-cured indoor flower, solventless rosin confections, live extracts, and bespoke budtender consultations.",

  address: {
    street: '168 Hydrangea Avenue',
    suburb: 'Lenasia',
    province: 'Gauteng',
    country: 'South Africa',
    full: '168 Hydrangea Avenue, Lenasia, Johannesburg',
  },

  mapsDirectionsUrl: 'https://share.google/SAVoInKmX2F8bAvJu',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=168%20Hydrangea%20Avenue,%20Lenasia,%20Johannesburg,%20South%20Africa&t=&z=15&ie=UTF8&iwloc=&output=embed',

  tradingHours: [
    { days: 'Monday – Thursday', hours: '09:00 – 20:00' },
    { days: 'Friday – Saturday', hours: '09:00 – 21:30' },
    { days: 'Sunday & Public Holidays', hours: '10:00 – 19:00' },
  ],

  socials: {
    instagram: 'https://instagram.com/',
    tiktok: 'https://tiktok.com/',
  },
};

export function buildWhatsAppLink(
  customMessage?: string,
  whatsappNumber: string = STORE_CONFIG.whatsappNumber
): string {
  const defaultMessage =
    "Hi The Dankery Dispensary, I'd like to enquire about membership & today's menu...";
  const text = encodeURIComponent(customMessage ?? defaultMessage);
  const sanitizedNumber =
    whatsappNumber.replace(/[^0-9]/g, '') || STORE_CONFIG.whatsappNumber;
  return `https://wa.me/${sanitizedNumber}?text=${text}`;
}

export type ProductCategory =
  | 'All'
  | 'Flower'
  | 'Pre-Rolls'
  | 'Edibles'
  | 'Extracts & Vapes'
  | 'Accessories';

export const MENU_CATEGORIES: ProductCategory[] = [
  'All',
  'Flower',
  'Pre-Rolls',
  'Edibles',
  'Extracts & Vapes',
  'Accessories',
];

export type StrainType =
  | 'Indica'
  | 'Sativa'
  | 'Hybrid'
  | 'CBD Wellness'
  | 'Botanical Gear';

export const STRAIN_TYPES: StrainType[] = [
  'Indica',
  'Sativa',
  'Hybrid',
  'CBD Wellness',
  'Botanical Gear',
];

export type VibeModeId = 'all' | 'euphoria' | 'focus' | 'social' | 'melt' | 'ritual';

export interface TerpeneMetric {
  name: string;
  percentage: string;
  aroma: string;
}

export interface EffectMetrics {
  relaxation: number;
  euphoria: number;
  creativity: number;
  bodyCalm: number;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  strainType: StrainType;
  potencyTag: string;
  formatTag: string;
  priceDisplay?: string;
  numericPrice?: number;
  inStock?: boolean;
  tastingNotes: string[];
  description: string;
  image: string;
  featuredBadge?: string;
  batchCode?: string;
  vibeTags?: VibeModeId[];
  effects?: EffectMetrics;
  terpenes?: TerpeneMetric[];
  pairingNote?: string;
}

export const PRESET_PRODUCT_IMAGES: { label: string; url: string }[] = [
  { label: 'Indoor Reserve Glass Jar', url: '/images/product-flower-og.jpg' },
  { label: 'Craft Hybrid Cure Jar', url: '/images/product-flower-gelato.jpg' },
  { label: 'Signature Pre-Roll Tin', url: '/images/product-preroll.jpg' },
  { label: 'Solventless Rosin Cubes', url: '/images/product-edibles.jpg' },
  { label: 'Botanical Relief Tincture', url: '/images/product-drops.jpg' },
  { label: 'Ceramic Live Resin Pod', url: '/images/product-vape.jpg' },
  { label: 'Hand-Blown Borosilicate Piece', url: '/images/product-glass.jpg' },
  { label: 'Walnut Rolling Valet Tray', url: '/images/product-tray.jpg' },
];

export const VIBE_MODES: {
  id: VibeModeId;
  label: string;
  code: string;
  tagline: string;
  accentHex: string;
  bpm: string;
}[] = [
  {
    id: 'all',
    label: 'Full Dispensary Menu',
    code: '00 // ALL SELECTIONS',
    tagline: 'Every indoor cultivar, pre-roll tin, rosin edible, vape & glass piece.',
    accentHex: '#22C55E',
    bpm: 'FULL CATALOG',
  },
  {
    id: 'focus',
    label: 'Daytime Clarity',
    code: '01 // SATIVA UPLIFT',
    tagline: 'Crisp citrus & pine terpenes for clean focus and creative momentum.',
    accentHex: '#FFFFFF',
    bpm: 'SATIVA FOCUS',
  },
  {
    id: 'social',
    label: 'Balanced Social',
    code: '02 // 50/50 HYBRID',
    tagline: 'Smooth, conversational dessert hybrids & 1:1 solventless edibles.',
    accentHex: '#22C55E',
    bpm: 'HYBRID BALANCE',
  },
  {
    id: 'melt',
    label: 'Evening Unwind',
    code: '03 // INDICA RESERVE',
    tagline: 'Dense, trichome-rich Indica reserves & botanical drops for deep rest.',
    accentHex: '#1F6E37',
    bpm: 'DEEP RELAXATION',
  },
  {
    id: 'ritual',
    label: 'Glassware & Ritual',
    code: '04 // ACCESSORIES',
    tagline: 'Architectural borosilicate glassware & solid walnut rolling valets.',
    accentHex: '#FFFFFF',
    bpm: 'STUDIO GEAR',
  },
];

// ============================================================================
// DEFAULT PRODUCT CATALOG FOR THE DANKERY DISPENSARY
// ============================================================================
export const MENU_PRODUCTS: ProductItem[] = [
  {
    id: 'dankery-reserve-og',
    name: 'Dankery Reserve OG',
    category: 'Flower',
    strainType: 'Indica',
    potencyTag: 'THC 27% · CBD <1%',
    formatTag: '3.5g Indoor Reserve',
    priceDisplay: 'R 480',
    numericPrice: 480,
    inStock: true,
    tastingNotes: ['Earthy Pine', 'dank Kush', 'Crushed Citrus'],
    description:
      'Our flagship small-batch indoor cultivar. Slow-cured at 58% RH in UV-protected glass for dense trichome preservation and a tranquil, full-body evening unwind.',
    image: '/images/product-flower-og.jpg',
    featuredBadge: 'House Signature',
    batchCode: 'BATCH #DK-09A · 3.5% TERPS',
    vibeTags: ['melt'],
    effects: { relaxation: 94, euphoria: 78, creativity: 44, bodyCalm: 92 },
    terpenes: [
      { name: 'Myrcene', percentage: '1.68%', aroma: 'Deep Forest Kush' },
      { name: 'Limonene', percentage: '0.96%', aroma: 'Fresh Lemon Zest' },
      { name: 'Caryophyllene', percentage: '0.86%', aroma: 'Cracked Black Pepper' },
    ],
    pairingNote: 'Ideal for evening decompression, vinyl listening & deep rest.',
  },
  {
    id: 'emerald-gelato-41',
    name: 'Emerald Gelato #41',
    category: 'Flower',
    strainType: 'Hybrid',
    potencyTag: 'THC 25% · CBG 1.2%',
    formatTag: '3.5g Craft Flower',
    priceDisplay: 'R 450',
    numericPrice: 450,
    inStock: true,
    tastingNotes: ['Sweet Cream', 'Forest Berry', 'Warm Vanilla'],
    description:
      'Balanced 50/50 exotic dessert cultivar prized for dark-emerald calyxes, velvety berry-cream aromatics, and an elevated social calm.',
    image: '/images/product-flower-gelato.jpg',
    featuredBadge: 'Top Shelf',
    batchCode: 'BATCH #DK-14G · 3.2% TERPS',
    vibeTags: ['social', 'melt'],
    effects: { relaxation: 78, euphoria: 89, creativity: 75, bodyCalm: 74 },
    terpenes: [
      { name: 'Caryophyllene', percentage: '1.30%', aroma: 'Warm Vanilla Bean' },
      { name: 'Linalool', percentage: '0.98%', aroma: 'Lavender & Dark Berry' },
      { name: 'Humulene', percentage: '0.88%', aroma: 'Earthy Hops' },
    ],
    pairingNote: 'Crafted for social evenings, lounge sessions & creative conversation.',
  },
  {
    id: 'dankery-preroll-tin',
    name: 'The Dankery Pre-Roll 5-Pack',
    category: 'Pre-Rolls',
    strainType: 'Sativa',
    potencyTag: 'THC 23% · Whole Flower',
    formatTag: '5 × 0.7g Ceramic Tip Cones',
    priceDisplay: 'R 380',
    numericPrice: 380,
    inStock: true,
    tastingNotes: ['Sweet Pine', 'Meyer Lemon', 'White Cedar'],
    description:
      'Rolled strictly from whole indoor flower—never trim or shake—finished with cooling ceramic crutches inside a pocket-ready matte black tin.',
    image: '/images/product-preroll.jpg',
    featuredBadge: 'Whole Flower',
    batchCode: 'BATCH #DK-03P · ZERO TRIM',
    vibeTags: ['focus', 'social'],
    effects: { relaxation: 48, euphoria: 86, creativity: 92, bodyCalm: 42 },
    terpenes: [
      { name: 'Terpinolene', percentage: '1.45%', aroma: 'Crisp Citrus Peel' },
      { name: 'Pinene', percentage: '0.92%', aroma: 'Fresh Pine Needles' },
      { name: 'Ocimene', percentage: '0.54%', aroma: 'Clean Herbal Lift' },
    ],
    pairingNote: 'Clean burn and bright daytime clarity ready wherever you go.',
  },
  {
    id: 'solventless-rosin-cubes',
    name: 'Solventless Live Rosin Cubes',
    category: 'Edibles',
    strainType: 'Hybrid',
    potencyTag: '10mg THC + 10mg CBD / pc',
    formatTag: '10 Cubes · 200mg Total',
    priceDisplay: 'R 320',
    numericPrice: 320,
    inStock: true,
    tastingNotes: ['Green Apple', 'Yuzu Citrus', 'Wild Berry'],
    description:
      'Small-batch vegan pectin confections infused with cold-pressed live rosin and a balanced 1:1 CBD ratio for smooth, predictable 35-minute onset.',
    image: '/images/product-edibles.jpg',
    featuredBadge: '1:1 Solventless',
    batchCode: 'BATCH #ED-22 · COLD PRESSED',
    vibeTags: ['social', 'melt'],
    effects: { relaxation: 82, euphoria: 84, creativity: 68, bodyCalm: 85 },
    terpenes: [
      { name: 'Limonene', percentage: '1:1 Rosin', aroma: 'Pressed Yuzu & Lime' },
      { name: 'Myrcene', percentage: 'Full Spec', aroma: 'Orchard Fruit' },
    ],
    pairingNote: 'Half cube for a gentle micro-dose; full cube for deep evening ease.',
  },
  {
    id: 'botanical-cbd-elixir',
    name: 'Botanical 1500mg CBD Tincture',
    category: 'Extracts & Vapes',
    strainType: 'CBD Wellness',
    potencyTag: '1500mg CBD · Broad Spectrum',
    formatTag: '30ml Sublingual Dropper',
    priceDisplay: 'R 650',
    numericPrice: 650,
    inStock: true,
    tastingNotes: ['Chamomile', 'Organic Hemp', 'Mint Leaf'],
    description:
      'Clean CO2-extracted broad-spectrum cannabinoid formulation in organic MCT oil for non-intoxicating daily recovery, calm focus, and restorative sleep.',
    image: '/images/product-drops.jpg',
    batchCode: 'LAB #CBD-08 · ZERO SOLVENT',
    vibeTags: ['melt', 'focus'],
    effects: { relaxation: 90, euphoria: 45, creativity: 62, bodyCalm: 96 },
    terpenes: [
      { name: 'Bisabolol', percentage: '1.10%', aroma: 'Soothing Chamomile' },
      { name: 'Linalool', percentage: '0.75%', aroma: 'Clean Botanical Mint' },
    ],
    pairingNote: 'Sublingual Wellness formulation with calibrated glass dropper.',
  },
  {
    id: 'ceramic-live-resin-vape',
    name: 'Obsidian Ceramic Live Resin 1g',
    category: 'Extracts & Vapes',
    strainType: 'Sativa',
    potencyTag: 'THC 84% · 8.5% Live Terps',
    formatTag: '1.0g Medical Ceramic Pod',
    priceDisplay: 'R 690',
    numericPrice: 690,
    inStock: true,
    tastingNotes: ['Fresh Lime', 'Bergamot', 'Sweet Pine'],
    description:
      'Fresh-frozen single-source flower extracted at sub-zero temperatures—zero distillate, zero cutting agents—paired with medical-grade ceramic hardware.',
    image: '/images/product-vape.jpg',
    featuredBadge: '8.5% Terpenes',
    batchCode: 'CRYO #LR-19 · SINGLE SOURCE',
    vibeTags: ['focus', 'social'],
    effects: { relaxation: 54, euphoria: 91, creativity: 95, bodyCalm: 48 },
    terpenes: [
      { name: 'Limonene', percentage: '3.80%', aroma: 'Crushed Lime Rind' },
      { name: 'Pinene', percentage: '2.40%', aroma: 'Crisp Pine Resin' },
      { name: 'Caryophyllene', percentage: '1.65%', aroma: 'Botanical Spice' },
    ],
    pairingNote: 'Low-temp draws deliver pure, unburned cultivar aromatics.',
  },
  {
    id: 'emerald-borosilicate-piece',
    name: 'Emerald Borosilicate Vessel',
    category: 'Accessories',
    strainType: 'Botanical Gear',
    potencyTag: '5mm Smoked Emerald Glass',
    formatTag: 'Studio Collector Piece',
    priceDisplay: 'R 1,250',
    numericPrice: 1250,
    inStock: true,
    tastingNotes: ['Smoked Forest Glass', 'Precision Percolator', 'Heavy Base'],
    description:
      'Architectural 5mm borosilicate glass water piece engineered for ultra-cool filtration and sleek minimalist display.',
    image: '/images/product-glass.jpg',
    featuredBadge: 'Limited Edition',
    batchCode: 'STUDIO #GL-01 · 5MM GLASS',
    vibeTags: ['ritual'],
    effects: { relaxation: 85, euphoria: 85, creativity: 90, bodyCalm: 80 },
    terpenes: [
      { name: 'Borosilicate', percentage: '5mm Wall', aroma: 'Thermal Shock Proof' },
      { name: 'Finish', percentage: 'Emerald Tint', aroma: 'Hand-Polished Joint' },
    ],
    pairingNote: 'Engineered for effortless cleaning and smooth water diffusion.',
  },
  {
    id: 'dankery-walnut-tray',
    name: 'Minimalist Rolling Valet Tray',
    category: 'Accessories',
    strainType: 'Botanical Gear',
    potencyTag: 'Hardwood & Matte Steel',
    formatTag: 'Magnetic Club Edition',
    priceDisplay: 'R 890',
    numericPrice: 890,
    inStock: true,
    tastingNotes: ['Precision Milled', 'Magnetic Lid', 'Dedicated Recesses'],
    description:
      'CNC-milled hardwood preparation valet with neodymium magnetic closure and dedicated compartments for jars, papers, and cones.',
    image: '/images/product-tray.jpg',
    batchCode: 'STUDIO #TR-04 · BESPOKE',
    vibeTags: ['ritual'],
    effects: { relaxation: 80, euphoria: 78, creativity: 88, bodyCalm: 75 },
    terpenes: [
      { name: 'Craftsmanship', percentage: 'CNC Milled', aroma: 'Satin Oil Finish' },
      { name: 'Closure', percentage: 'Magnetic', aroma: 'Discreet Storage' },
    ],
    pairingNote: 'Keeps your session organized, clean, and refined.',
  },
];
