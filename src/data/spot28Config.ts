// ============================================================================
// THE DANKERY DISPENSARY — SOUTH AFRICAN CLUB MENU, DABS, BUD, EDIBLES & PRE-ROLLS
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
  tagline: 'Lenasia Private Cannabis Club & Dispensary',

  // Editable anytime inside /owner Studio (PIN: 2828)
  whatsappNumber: '27000000000',
  phoneDisplay: '+27 00 000 0000',
  ownerPin: '2828',

  announcementBanner:
    'FRESH JHB DROP @ 168 HYDRANGEA AVE · EXOTIC INDOOR BUD, LIVE HASH ROSIN DABS, INFUSED PRE-ROLLS & HEAVY EDIBLES NOW ON SHELF',
  announcementEnabled: true,
  heroHeadlineLine1: 'COME SAY HIGH.',
  heroHeadlineAccent: 'LOUD BUD, DABS, EDIBLES & PRE-ROLLS.',
  heroSubheadline:
    "Pull up to Lenasia's realest private cannabis club at 168 Hydrangea Avenue. Smell the jars, build a custom Mix & Match Sesh Box, check your edible & dab dosage, or lock in your stash on WhatsApp.",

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
    "Aweh Dankery fam! I'd like to check today's bud, dabs, edibles & pre-roll menu at 168 Hydrangea Ave...";
  const text = encodeURIComponent(customMessage ?? defaultMessage);
  const sanitizedNumber =
    whatsappNumber.replace(/[^0-9]/g, '') || STORE_CONFIG.whatsappNumber;
  return `https://wa.me/${sanitizedNumber}?text=${text}`;
}

export type ProductCategory =
  | 'All'
  | 'Bud'
  | 'Pre-Rolls'
  | 'Dabs & Extracts'
  | 'Edibles'
  | 'Rigs & Gear';

export const MENU_CATEGORIES: ProductCategory[] = [
  'All',
  'Bud',
  'Pre-Rolls',
  'Dabs & Extracts',
  'Edibles',
  'Rigs & Gear',
];

export type StrainType =
  | 'Indica'
  | 'Sativa'
  | 'Hybrid'
  | 'Solventless Dab'
  | 'Heavy Edible'
  | 'Sesh Gear';

export const STRAIN_TYPES: StrainType[] = [
  'Indica',
  'Sativa',
  'Hybrid',
  'Solventless Dab',
  'Heavy Edible',
  'Sesh Gear',
];

export type VibeModeId = 'all' | 'zooted' | 'braai' | 'couchlock' | 'wakebake' | 'dabsesh';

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

export interface WeightTier {
  label: string;
  price: number;
  display: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  strainType: StrainType;
  growTier?: string; // e.g. 'Exotic Indoor', 'Living Soil', 'Tunnel Greendoor', 'Cold-Cure Hash Rosin'
  potencyTag: string;
  formatTag: string;
  priceDisplay?: string;
  numericPrice?: number;
  weightTiers?: WeightTier[];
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
  { label: 'Exotic Indoor Bud Jar', url: '/images/product-flower-og.jpg' },
  { label: 'Hydro / Greendoor Bud Jar', url: '/images/product-flower-gelato.jpg' },
  { label: 'King-Size Pre-Roll Pack', url: '/images/product-preroll.jpg' },
  { label: 'Infused Gummies / Edibles', url: '/images/product-edibles.jpg' },
  { label: 'THC Syrup / Drops', url: '/images/product-drops.jpg' },
  { label: 'Live Rosin Dab / Vape', url: '/images/product-vape.jpg' },
  { label: 'Borosilicate Dab Rig / Bong', url: '/images/product-glass.jpg' },
  { label: 'Club Rolling Tray', url: '/images/product-tray.jpg' },
];

export const VIBE_MODES: {
  id: VibeModeId;
  label: string;
  code: string;
  tagline: string;
}[] = [
  {
    id: 'all',
    label: 'Full Shelf',
    code: 'ALL SHELF',
    tagline: 'Every jar of bud, pre-roll cone, dab puck, edible & glass piece.',
  },
  {
    id: 'braai',
    label: 'Braai & Chillas',
    code: 'SOCIAL SESH',
    tagline: 'Easy-passing pre-rolls, sweet hybrids & Lekker gummies for the crew.',
  },
  {
    id: 'dabsesh',
    label: 'Terp & Dab Heads',
    code: '710 DAB BAR',
    tagline: 'Cold-cure hash rosin badder, diamonds & sauce, and quartz dab gear.',
  },
  {
    id: 'couchlock',
    label: 'Loadshedding Knockout',
    code: 'HEAVY INDICA',
    tagline: 'Sticky gassy Indicas and 50mg+ edibles that glue you to the couch.',
  },
  {
    id: 'wakebake',
    label: 'Wake & Bake',
    code: 'SATIVA SPARK',
    tagline: 'Citrus-loud Durban & haze genetics for daytime energy and focus.',
  },
];

export const MENU_PRODUCTS: ProductItem[] = [
  {
    id: 'dankery-zaza-og-bud',
    name: 'Dankery Reserve Gas OG',
    category: 'Bud',
    strainType: 'Indica',
    growTier: 'Exotic Indoor AAAA',
    potencyTag: 'THC 29%',
    formatTag: '1g / 3.5g / 5g',
    priceDisplay: 'R180 / g',
    numericPrice: 180,
    weightTiers: [
      { label: '1g', price: 180, display: 'R180' },
      { label: '3.5g', price: 580, display: 'R580' },
      { label: '5g Bankie', price: 790, display: 'R790' },
    ],
    inStock: true,
    featuredBadge: 'TOP SHELF INDOOR',
    batchCode: 'JHB-IND-01',
    vibeTags: ['all', 'couchlock', 'zooted'],
    tastingNotes: ['Petrol & Pine', 'Sticky Frost', 'White Ash'],
    description:
      'Dense, trichome-drenched Exotic Indoor nugs that stink up the whole room the second you crack the seal. Heavy behind-the-eyes euphoria and proper knockout body calm.',
    image: '/images/product-flower-og.jpg',
    effects: { relaxation: 94, euphoria: 88, creativity: 52, bodyCalm: 96 },
    terpenes: [
      { name: 'Myrcene', percentage: '1.28%', aroma: 'Heavy Dank & Kush' },
      { name: 'Caryophyllene', percentage: '0.84%', aroma: 'Diesel Spice' },
      { name: 'Limonene', percentage: '0.58%', aroma: 'Sour Lemon Peel' },
    ],
    pairingNote: 'Roll pure in unbleached papers for snow-white ash and full kush flavour.',
  },
  {
    id: 'gelato-41-greendoor-bud',
    name: 'Biscotti × Gelato #41',
    category: 'Bud',
    strainType: 'Hybrid',
    growTier: 'Hydro Tunnel Craft',
    potencyTag: 'THC 25%',
    formatTag: '1g / 3.5g / 5g',
    priceDisplay: 'R110 / g',
    numericPrice: 110,
    weightTiers: [
      { label: '1g', price: 110, display: 'R110' },
      { label: '3.5g', price: 350, display: 'R350' },
      { label: '5g Bankie', price: 460, display: 'R460' },
    ],
    inStock: true,
    featuredBadge: 'BEST VALUE BUD',
    batchCode: 'JHB-TUN-04',
    vibeTags: ['all', 'braai', 'wakebake'],
    tastingNotes: ['Creamy Berry', 'Cookie Dough', 'Smooth Pull'],
    description:
      'Sweet creamy dessert terps grown in climate-controlled SA hydro tunnels. Unreal bag appeal and a super-balanced, giggly daytime-to-sunset buzz without breaking the bank.',
    image: '/images/product-flower-gelato.jpg',
    effects: { relaxation: 74, euphoria: 92, creativity: 84, bodyCalm: 68 },
    terpenes: [
      { name: 'Limonene', percentage: '1.05%', aroma: 'Sweet Berry Cream' },
      { name: 'Linalool', percentage: '0.66%', aroma: 'Sugared Lavender' },
      { name: 'Caryophyllene', percentage: '0.54%', aroma: 'Baked Biscuit' },
    ],
    pairingNote: 'The ultimate Saturday afternoon braai & FIFA session bud.',
  },
  {
    id: 'durban-zest-sativa-bud',
    name: 'Super Durban Zkittlez',
    category: 'Bud',
    strainType: 'Sativa',
    growTier: 'Living Soil Indoor',
    potencyTag: 'THC 26%',
    formatTag: '1g / 3.5g / 5g',
    priceDisplay: 'R150 / g',
    numericPrice: 150,
    weightTiers: [
      { label: '1g', price: 150, display: 'R150' },
      { label: '3.5g', price: 480, display: 'R480' },
      { label: '5g Bankie', price: 650, display: 'R650' },
    ],
    inStock: true,
    featuredBadge: 'SA HERITAGE CROSS',
    batchCode: 'KZN-LSO-09',
    vibeTags: ['all', 'wakebake', 'braai'],
    tastingNotes: ['Sweet Naartjie', 'Tropical Candy', 'Zero Slump'],
    description:
      'Classic South African landrace Sativa speed crossed with candy Zkittlez terps in organic living soil. Pure electric uplift, zero couch-lock, loud naartjie nose.',
    image: '/images/product-flower-og.jpg',
    effects: { relaxation: 48, euphoria: 95, creativity: 96, bodyCalm: 42 },
    terpenes: [
      { name: 'Terpinolene', percentage: '1.34%', aroma: 'Zesty Naartjie & Pine' },
      { name: 'Ocimene', percentage: '0.72%', aroma: 'Tropical Guava' },
      { name: 'Pinene', percentage: '0.49%', aroma: 'Crisp Focus' },
    ],
    pairingNote: 'Ideal wake-and-bake with an iced coffee before tackling creative work.',
  },
  {
    id: 'kief-rosin-donut-preroll',
    name: 'Hash Hole "Donut" Pre-Roll',
    category: 'Pre-Rolls',
    strainType: 'Hybrid',
    growTier: '1.5g Bud + 0.4g Rosin Core',
    potencyTag: 'THC 44% Combined',
    formatTag: '1.9g Glass-Tip Cone',
    priceDisplay: 'R280',
    numericPrice: 280,
    inStock: true,
    featuredBadge: 'INFUSED CANNON',
    batchCode: 'PR-HH-12',
    vibeTags: ['all', 'zooted', 'braai', 'dabsesh'],
    tastingNotes: ['Melted Hash Ring', 'Whole Indoor Bud', 'Reusable Glass Tip'],
    description:
      'Never shake or trim. Whole-bud Exotic Indoor hand-packed around a worm of cold-cure live rosin so it burns with a proper grease ring all the way down to the glass tip.',
    image: '/images/product-preroll.jpg',
    effects: { relaxation: 88, euphoria: 97, creativity: 78, bodyCalm: 86 },
    terpenes: [
      { name: 'Caryophyllene', percentage: '1.42%', aroma: 'Warm Bubble Hash' },
      { name: 'Limonene', percentage: '1.12%', aroma: 'Candied Gas' },
      { name: 'Myrcene', percentage: '0.88%', aroma: 'Deep Kush' },
    ],
    pairingNote: 'Built for 2–4 heads in the circle — rotate slowly so the rosin core pools evenly.',
  },
  {
    id: 'everyday-indoor-joints-5pk',
    name: 'Dankery Indoor Pre-Roll 5-Pack',
    category: 'Pre-Rolls',
    strainType: 'Hybrid',
    growTier: '100% Whole Indoor Flower',
    potencyTag: 'THC 24%',
    formatTag: '5 × 0.8g Tin (4g)',
    priceDisplay: 'R320',
    numericPrice: 320,
    inStock: true,
    featuredBadge: 'GRAB & SPARK',
    batchCode: 'PR-TIN-05',
    vibeTags: ['all', 'braai', 'wakebake'],
    tastingNotes: ['Zero Trim', 'Slow Even Burn', 'Pocket Tin'],
    description:
      'Five ready-to-spark 0.8g joints rolled strictly from whole indoor flower in a smell-proof pocket tin. Toss it in your pocket and pull up to the braai ready.',
    image: '/images/product-preroll.jpg',
    effects: { relaxation: 76, euphoria: 88, creativity: 80, bodyCalm: 72 },
    terpenes: [
      { name: 'Limonene', percentage: '0.94%', aroma: 'Citrus Gas' },
      { name: 'Myrcene', percentage: '0.68%', aroma: 'Sweet Earth' },
      { name: 'Pinene', percentage: '0.45%', aroma: 'Fresh Pine' },
    ],
    pairingNote: 'Keep the tin sealed between sessions to keep every cone fresh.',
  },
  {
    id: 'cold-cure-live-rosin-badder',
    name: 'Papaya Punch Live Rosin Badder',
    category: 'Dabs & Extracts',
    strainType: 'Solventless Dab',
    growTier: '73–159u Ice-Water Hash Rosin',
    potencyTag: 'THC 78% · 8.4% Terps',
    formatTag: '1g UV Dab Jar',
    priceDisplay: 'R650',
    numericPrice: 650,
    inStock: true,
    featuredBadge: '710 SOLVENTLESS DAB',
    batchCode: 'DAB-ROS-710',
    vibeTags: ['all', 'dabsesh', 'zooted'],
    tastingNotes: ['Ripe Papaya', 'Wet Terp Badder', 'Zero Solvents'],
    description:
      'Washed from fresh-frozen indoor flower using only ice, water, heat, and pressure. Whipped cold-cure badder dripping with loud tropical papaya terps for your banger or Puffco.',
    image: '/images/product-vape.jpg',
    effects: { relaxation: 90, euphoria: 98, creativity: 82, bodyCalm: 91 },
    terpenes: [
      { name: 'Myrcene', percentage: '3.40%', aroma: 'Funky Ripe Papaya' },
      { name: 'Limonene', percentage: '2.65%', aroma: 'Sour Mango Nectar' },
      { name: 'Caryophyllene', percentage: '1.45%', aroma: 'Sweet Hashish' },
    ],
    pairingNote: 'Drop in at 480°F–510°F (low-temp dab) for unreal tropical flavour and smooth chest feel.',
  },
  {
    id: 'diamonds-in-terp-sauce-1g',
    name: 'THCA Diamonds & Live Terp Sauce',
    category: 'Dabs & Extracts',
    strainType: 'Solventless Dab',
    growTier: 'Crystalline THCA + HTFSE',
    potencyTag: 'THC 88%',
    formatTag: '1g Glass Puck',
    priceDisplay: 'R480',
    numericPrice: 480,
    inStock: true,
    featuredBadge: 'HEAVY DAB',
    batchCode: 'DAB-DIA-88',
    vibeTags: ['all', 'dabsesh', 'couchlock'],
    tastingNotes: ['Chunky Crystals', 'Gassy Lemon Sauce', 'Instant Lift-Off'],
    description:
      'Chunky faceted THCA diamonds swimming in golden high-terpene live resin sauce. Scoop a crystal with sauce on your dab tool or crown a bowl of indoor bud.',
    image: '/images/product-drops.jpg',
    effects: { relaxation: 92, euphoria: 99, creativity: 74, bodyCalm: 94 },
    terpenes: [
      { name: 'Limonene', percentage: '3.10%', aroma: 'Electric Lemon Gas' },
      { name: 'Myrcene', percentage: '2.05%', aroma: 'Skunky Fuel' },
      { name: 'Linalool', percentage: '0.92%', aroma: 'Floral Finish' },
    ],
    pairingNote: 'Keep upright in a cool spot so the terp sauce stays pooled around the diamonds.',
  },
  {
    id: 'lekker-zooted-rosin-gummies',
    name: 'Dankery 400mg Rosin Cubes (8 × 50mg)',
    category: 'Edibles',
    strainType: 'Heavy Edible',
    growTier: 'Full-Spectrum Hash Rosin Infused',
    potencyTag: '50mg THC / Cube · 400mg Pack',
    formatTag: '8 Vegan Fruit Cubes',
    priceDisplay: 'R260',
    numericPrice: 260,
    inStock: true,
    featuredBadge: 'PROPER STRONG EDIBLE',
    batchCode: 'EDI-400-ZA',
    vibeTags: ['all', 'couchlock', 'braai', 'zooted'],
    tastingNotes: ['Granadilla & Guava', 'No Bitter Distillate', 'Full Body Wave'],
    description:
      'Infused with real full-spectrum rosin — zero cheap sprayed distillate taste. Start with half a cube (25mg) if you are cruising, or drop a full 50mg cube for deep movie-night liftoff.',
    image: '/images/product-edibles.jpg',
    effects: { relaxation: 96, euphoria: 93, creativity: 68, bodyCalm: 98 },
    terpenes: [
      { name: 'Myrcene', percentage: 'Full Spec', aroma: 'Lush Granadilla' },
      { name: 'Limonene', percentage: 'Full Spec', aroma: 'Pink Guava' },
    ],
    pairingNote: 'Wait a full 60–75 minutes before taking a second cube — these slap properly.',
  },
  {
    id: 'nano-thc-lean-syrup-300mg',
    name: '300mg Fast-Hit Nano THC Syrup',
    category: 'Edibles',
    strainType: 'Heavy Edible',
    growTier: 'Water-Soluble Nano Emulsion',
    potencyTag: '300mg Bottle (30mg / Cap)',
    formatTag: '100ml Dosing Bottle',
    priceDisplay: 'R290',
    numericPrice: 290,
    inStock: true,
    featuredBadge: '15-MIN ONSET',
    batchCode: 'EDI-SYR-300',
    vibeTags: ['all', 'braai', 'zooted'],
    tastingNotes: ['Creme SodaTwist', 'Mix Into Any Drink', '15–20 Min Kick'],
    description:
      'Pour a measured capful straight into ice-cold Sprite, Stoney, or sparkling water. Nano-emulsified cannabinoids kick in within 15–20 minutes instead of waiting two hours.',
    image: '/images/product-drops.jpg',
    effects: { relaxation: 85, euphoria: 94, creativity: 82, bodyCalm: 86 },
    terpenes: [
      { name: 'Limonene', percentage: 'Nano Spec', aroma: 'Classic SA Creme Soda' },
    ],
    pairingNote: 'Use the dosing lines on the bottle cap — 1 cap = 30mg.',
  },
  {
    id: 'quartz-banger-recycler-rig',
    name: 'Emerald Recycler Dab Rig + Quartz Banger',
    category: 'Rigs & Gear',
    strainType: 'Sesh Gear',
    growTier: '5mm Borosilicate Glass + Terp Pearls',
    potencyTag: '14mm Female Joint',
    formatTag: 'Full Dab Setup',
    priceDisplay: 'R890',
    numericPrice: 890,
    inStock: true,
    featuredBadge: 'COMPLETE DAB KIT',
    batchCode: 'GEAR-710-RIG',
    vibeTags: ['all', 'dabsesh'],
    tastingNotes: ['Vortex Recycler', '25mm Quartz Bucket', '2 Glow Terp Pearls'],
    description:
      'Compact flavour-chaser recycler rig in heavy emerald borosilicate glass — comes complete with a flat-top 25mm quartz banger, carb cap, and two spinning terp pearls.',
    image: '/images/product-glass.jpg',
    effects: { relaxation: 85, euphoria: 90, creativity: 85, bodyCalm: 85 },
    terpenes: [
      { name: 'Zero Drag', percentage: '5mm Glass', aroma: 'Cool Terp Filtration' },
    ],
    pairingNote: 'Swab your quartz banger with a cotton bud after every dab to keep it crystal clear.',
  },
];
