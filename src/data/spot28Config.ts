// ============================================================================
// SPOT 28 — NEXT-GEN STORE CONFIG, TERPENE PROFILES & PRODUCT CATALOG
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
  name: 'SPOT 28',
  tagline: '2027 Exotic Cannabis Club & Terp Lab',

  // Official Spot 28 WhatsApp & Phone Line (078 623 2376 -> +27 78 623 2376)
  whatsappNumber: '27786232376',
  phoneDisplay: '078 623 2376',
  ownerPin: '2828',

  announcementBanner:
    '2027 EDITION // DROP 04 FRESH SMALL-BATCH INDOOR NUGS, SOLVENTLESS ROSIN & LIVE VAPES NOW AT 255 ROSE AVE',
  announcementEnabled: true,
  heroHeadlineLine1: 'Loud Sticky Nugs.',
  heroHeadlineAccent: 'Sparked For 2027.',
  heroSubheadline:
    "Welcome to Spot 28 at 255 Rose Avenue, Lenasia—built around frosty Kush greens, glowing ember orange, and Lenasia's loudest small-batch stash. Tap our mascot to spark up, pop terpene bubbles, or lock in your WhatsApp pickup jar.",

  address: {
    street: '255 Rose Avenue',
    suburb: 'Lenasia',
    province: 'Gauteng',
    country: 'South Africa',
    full: '255 Rose Avenue, Lenasia, Gauteng',
  },

  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=255+Rose+Avenue+Lenasia',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=255%20Rose%20Avenue,%20Lenasia,%20South%20Africa&t=&z=15&ie=UTF8&iwloc=&output=embed',

  tradingHours: [
    { days: 'Monday – Friday', hours: '08:30 – 21:00' },
    { days: 'Saturday', hours: '08:30 – 21:00' },
    { days: 'Sunday', hours: '09:00 – 20:30' },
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
  const defaultMessage = "Hi Spot 28, I'd like to enquire about...";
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
  relaxation: number; // 0-100
  euphoria: number;   // 0-100
  creativity: number; // 0-100
  bodyCalm: number;   // 0-100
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
  { label: 'Indoor Reserve Amber Jar', url: '/images/product-flower-og.jpg' },
  { label: 'Smoked Glass Brass Jar', url: '/images/product-flower-gelato.jpg' },
  { label: 'Matte Gold Pre-Roll Tin', url: '/images/product-preroll.jpg' },
  { label: 'Artisan Fruit Gummies', url: '/images/product-edibles.jpg' },
  { label: 'Emerald Relief Dropper', url: '/images/product-drops.jpg' },
  { label: 'Obsidian & Gold Vape', url: '/images/product-vape.jpg' },
  { label: 'Sculptural Glass Vessel', url: '/images/product-glass.jpg' },
  { label: 'Walnut & Brass Valet Tray', url: '/images/product-tray.jpg' },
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
    label: 'All Buds & Drops',
    code: '00 // FULL STASH',
    tagline: 'Every exotic indoor jar, rosin gummy, vape & glass piece.',
    accentHex: '#FF6B1A',
    bpm: 'ALL STRAINS',
  },
  {
    id: 'focus',
    label: 'Tangie Spark',
    code: '01 // SATIVA HIGH',
    tagline: 'Juicy citrus terpenes, creative lift, zero couch-lock.',
    accentHex: '#FF6B1A',
    bpm: 'SATIVA ENERGY',
  },
  {
    id: 'social',
    label: 'Loud & Social',
    code: '02 // HYBRID BUZZ',
    tagline: 'Giggly, euphoric hybrids & balanced edibles for the crew.',
    accentHex: '#22C55E',
    bpm: '50/50 FLOAT',
  },
  {
    id: 'melt',
    label: 'Heavy Kush Melt',
    code: '03 // INDICA LOCK',
    tagline: 'Sticky trichome-frosted Indicas & night drops for deep chill.',
    accentHex: '#4ADE80',
    bpm: 'COUCH MELT',
  },
  {
    id: 'ritual',
    label: 'Glass & Roll Gear',
    code: '04 // HEADY PIECES',
    tagline: 'Hand-blown borosilicate bongs, pipes & walnut rolling valets.',
    accentHex: '#FF8C42',
    bpm: 'SESSION GEAR',
  },
];

// ============================================================================
// DEFAULT PRODUCT CATALOG WITH SENSORY LAB METADATA
// ============================================================================
export const MENU_PRODUCTS: ProductItem[] = [
  {
    id: '28-reserve-og',
    name: '28 Reserve OG',
    category: 'Flower',
    strainType: 'Indica',
    potencyTag: 'THC 26% · CBD <1%',
    formatTag: '3.5g Indoor Cure',
    priceDisplay: 'R 480',
    numericPrice: 480,
    inStock: true,
    tastingNotes: ['Earthy Pine', 'Warm Kush', 'Crushed Citrus'],
    description:
      'Our flagship small-batch indoor reserve. Slow-cured 28 days in UV-shielded amber glass for dense frost preservation and a heavy, velvet evening landing.',
    image: '/images/product-flower-og.jpg',
    featuredBadge: 'House Signature',
    batchCode: 'LOT #28-09A · 3.4% TERPS',
    vibeTags: ['melt'],
    effects: { relaxation: 94, euphoria: 76, creativity: 42, bodyCalm: 92 },
    terpenes: [
      { name: 'Myrcene', percentage: '1.62%', aroma: 'Deep Earth & Clove' },
      { name: 'Limonene', percentage: '0.94%', aroma: 'Crushed Lemon Rind' },
      { name: 'Caryophyllene', percentage: '0.84%', aroma: 'Warm Cracked Pepper' },
    ],
    pairingNote: 'Pairs with vinyl Neo-Soul, dim tungsten light & sparkling yuzu water.',
  },
  {
    id: 'midnight-gelato',
    name: 'Midnight Gelato',
    category: 'Flower',
    strainType: 'Hybrid',
    potencyTag: 'THC 24% · CBG 1.2%',
    formatTag: '3.5g Craft Flower',
    priceDisplay: 'R 450',
    numericPrice: 450,
    inStock: true,
    tastingNotes: ['Dark Berry', 'Sweet Cream', 'Roasted Vanilla'],
    description:
      'Velvety 50/50 dessert cultivar prized for purple-flecked calyxes, lush berry-cream aromatics, and an upbeat headspace that melts gently into calm.',
    image: '/images/product-flower-gelato.jpg',
    featuredBadge: 'Top Shelf',
    batchCode: 'LOT #28-14G · 3.1% TERPS',
    vibeTags: ['social', 'melt'],
    effects: { relaxation: 78, euphoria: 88, creativity: 74, bodyCalm: 72 },
    terpenes: [
      { name: 'Caryophyllene', percentage: '1.28%', aroma: 'Spiced Vanilla' },
      { name: 'Linalool', percentage: '0.96%', aroma: 'Wild Lavender & Berry' },
      { name: 'Humulene', percentage: '0.86%', aroma: 'Toasted Sugar' },
    ],
    pairingNote: 'Pairs with rooftop sunset conversations & cold-brew tonic.',
  },
  {
    id: 'velvet-solstice-joints',
    name: 'Solstice Reserve Pre-Roll Tin',
    category: 'Pre-Rolls',
    strainType: 'Sativa',
    potencyTag: 'THC 22% · Full Flower',
    formatTag: '5 × 0.7g Unbleached Cones',
    priceDisplay: 'R 380',
    numericPrice: 380,
    inStock: true,
    tastingNotes: ['Blood Orange', 'Cedarwood', 'White Pepper'],
    description:
      'Rolled strictly from whole indoor flower—never trim or shake—with ceramic spiral crutches inside a pocket-ready brushed-gold & matte obsidian tin.',
    image: '/images/product-preroll.jpg',
    featuredBadge: 'Pocket Ritual',
    batchCode: 'LOT #28-03P · WHOLE FLOWER',
    vibeTags: ['focus', 'social'],
    effects: { relaxation: 48, euphoria: 86, creativity: 92, bodyCalm: 40 },
    terpenes: [
      { name: 'Terpinolene', percentage: '1.45%', aroma: 'Bright Blood Orange' },
      { name: 'Pinene', percentage: '0.88%', aroma: 'Crisp Cedar Needles' },
      { name: 'Ocimene', percentage: '0.52%', aroma: 'Sweet Botanical Herb' },
    ],
    pairingNote: 'Built for gallery walks, design sprints & weekend braais.',
  },
  {
    id: 'artisan-infused-gummies',
    name: 'Artisan Rosin Pâte de Fruits',
    category: 'Edibles',
    strainType: 'Hybrid',
    potencyTag: '10mg THC + 10mg CBD / pc',
    formatTag: '10 Cubes · 200mg Total',
    priceDisplay: 'R 320',
    numericPrice: 320,
    inStock: true,
    tastingNotes: ['Blood Orange', 'Wild Blackberry', 'Yuzu Peel'],
    description:
      'Small-batch vegan fruit-pectin confections infused with solventless live rosin and balanced 1:1 CBD for clean, predictable 35-minute onset.',
    image: '/images/product-edibles.jpg',
    featuredBadge: '1:1 Balanced',
    batchCode: 'BATCH #ED-22 · SOLVENTLESS',
    vibeTags: ['social', 'melt'],
    effects: { relaxation: 82, euphoria: 84, creativity: 68, bodyCalm: 85 },
    terpenes: [
      { name: 'Limonene', percentage: '1:1 Rosin', aroma: 'Pressed Yuzu Zest' },
      { name: 'Myrcene', percentage: 'Full Spec', aroma: 'Ripe Blackberry' },
    ],
    pairingNote: 'Start with half a cube for an effortless, buoyant evening glow.',
  },
  {
    id: 'botanical-relief-drops',
    name: 'Botanical Relief Drops',
    category: 'Extracts & Vapes',
    strainType: 'CBD Wellness',
    potencyTag: '1500mg CBD · 3:1 Ratio',
    formatTag: '30ml Sublingual Elixir',
    priceDisplay: 'R 650',
    numericPrice: 650,
    inStock: true,
    tastingNotes: ['Chamomile', 'Cold-Pressed Hemp', 'Lemon Balm'],
    description:
      'Clean CO2-extracted broad-spectrum botanical formulation suspended in organic C8 MCT oil to quiet nervous-system static and deepen sleep.',
    image: '/images/product-drops.jpg',
    batchCode: 'LAB #CBD-08 · ZERO SOLVENT',
    vibeTags: ['melt', 'focus'],
    effects: { relaxation: 90, euphoria: 45, creativity: 60, bodyCalm: 96 },
    terpenes: [
      { name: 'Bisabolol', percentage: '1.10%', aroma: 'Roman Chamomile' },
      { name: 'Linalool', percentage: '0.75%', aroma: 'Calming Floral' },
    ],
    pairingNote: 'Dropper under the tongue 30 minutes before sleep or post-training.',
  },
  {
    id: 'live-resin-cart',
    name: 'Obsidian Live Resin Pod',
    category: 'Extracts & Vapes',
    strainType: 'Sativa',
    potencyTag: 'THC 84% · 8.5% Terpenes',
    formatTag: '1.0g Medical Ceramic',
    priceDisplay: 'R 690',
    numericPrice: 690,
    inStock: true,
    tastingNotes: ['Meyer Lemon', 'Bergamot', 'Sweet Herb'],
    description:
      'Fresh-frozen single-source harvest extracted at sub-zero temperatures—zero distillate, zero cutting agents—paired with custom low-temp ceramic hardware.',
    image: '/images/product-vape.jpg',
    featuredBadge: '8.5% Live Terps',
    batchCode: 'CRYO #LR-19 · SUB-ZERO',
    vibeTags: ['focus', 'social'],
    effects: { relaxation: 54, euphoria: 91, creativity: 95, bodyCalm: 48 },
    terpenes: [
      { name: 'Limonene', percentage: '3.80%', aroma: 'Meyer Lemon Zest' },
      { name: 'Pinene', percentage: '2.40%', aroma: 'Bergamot & Pine' },
      { name: 'Caryophyllene', percentage: '1.65%', aroma: 'Warm Spice' },
    ],
    pairingNote: 'Low-voltage sips for pure, unburned cultivar flavour on the move.',
  },
  {
    id: 'signature-glass-piece',
    name: 'Sculptural Vessel No. 28',
    category: 'Accessories',
    strainType: 'Botanical Gear',
    potencyTag: '5mm Hand-Blown Borosilicate',
    formatTag: 'Numbered Studio Edition',
    priceDisplay: 'R 1,250',
    numericPrice: 1250,
    inStock: true,
    tastingNotes: ['Smoked Emerald', 'Warm Amber', 'Heavy Base'],
    description:
      'Hand-formed smoked emerald and amber borosilicate vessel engineered for silky diffusion—and sculpted to live proudly on a travertine coffee table.',
    image: '/images/product-glass.jpg',
    featuredBadge: '1 of 28',
    batchCode: 'ATELIER #GL-01 · HAND-BLOWN',
    vibeTags: ['ritual'],
    effects: { relaxation: 85, euphoria: 85, creativity: 90, bodyCalm: 80 },
    terpenes: [
      { name: 'Borosilicate', percentage: '5mm Wall', aroma: 'Thermal Shock Proof' },
      { name: 'Colorway', percentage: 'Dual Tone', aroma: 'Emerald & Amber' },
    ],
    pairingNote: 'Doubles as a brutalist sculptural vase when off-duty.',
  },
  {
    id: 'walnut-ritual-tray',
    name: 'Atelier Walnut & Brass Valet',
    category: 'Accessories',
    strainType: 'Botanical Gear',
    potencyTag: 'Solid American Walnut',
    formatTag: 'Magnetic Lounge Architecture',
    priceDisplay: 'R 890',
    numericPrice: 890,
    inStock: true,
    tastingNotes: ['Hand-Oiled Wood', 'Brushed Brass', 'Discreet Lock'],
    description:
      'CNC-milled dark American walnut preparation valet with solid brushed-brass inlays, neodymium magnetic lid, and dedicated cone & jar recesses.',
    image: '/images/product-tray.jpg',
    batchCode: 'ATELIER #WL-04 · BESPOKE',
    vibeTags: ['ritual'],
    effects: { relaxation: 80, euphoria: 78, creativity: 88, bodyCalm: 75 },
    terpenes: [
      { name: 'Timber', percentage: 'Kiln Walnut', aroma: 'Hand-Rubbed Beeswax' },
      { name: 'Hardware', percentage: 'Solid Brass', aroma: 'Satin Brushed' },
    ],
    pairingNote: 'Keeps your ritual organized, tactile, and effortlessly discreet.',
  },
];
