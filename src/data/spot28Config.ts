// ============================================================================
// THE DANKERY DISPENSARY — VIBRANT SA CLUB MENU, CREATIVE EDIBLES, DABS, BUD & GAME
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
    'FRESH LENASIA DROP @ 168 HYDRANGEA AVE · PURPLE ZAZA INDOOR, HASH HOLE DONUTS, LIVE ROSIN DABS, GREEN AMBULANCE LEAN & KOEKSISTER EDIBLES + WIN CLUB PERKS IN THE ARCADE!',
  announcementEnabled: true,
  heroHeadlineLine1: 'COME SAY HIGH.',
  heroHeadlineAccent: 'EXOTIC BUD, 710 DABS, EDIBLES & ARCADE PERKS.',
  heroSubheadline:
    "Pull up to Lenasia's realest private cannabis club at 168 Hydrangea Avenue. Crack open colorful exotic jars, play the Dankery Bankie Catcher mini-game for in-store perks, or build a 4-Slot Sesh Box.",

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
  growTier?: string;
  accentColor?: string; // Vibrant card accent badge color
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
  { label: 'Purple Exotic Zaza Jar', url: '/images/dank-purple-bud.jpg' },
  { label: 'Naartjie Citrus Sativa Bud', url: '/images/dank-citrus-bud.jpg' },
  { label: 'Hash Hole Rosin Donut Joint', url: '/images/dank-hash-hole.jpg' },
  { label: 'Kief & Oil Moonrock Pre-Rolls', url: '/images/dank-kief-prerolls.jpg' },
  { label: 'Whipped Live Rosin Dab Badder', url: '/images/dank-rosin-dab.jpg' },
  { label: 'THCA Diamonds & Terp Sauce', url: '/images/dank-diamonds-sauce.jpg' },
  { label: 'Granadilla & Guava Rosin Cubes', url: '/images/dank-edible-gummies.jpg' },
  { label: 'Green Ambulance Creme Soda Syrup', url: '/images/dank-creme-syrup.jpg' },
  { label: 'Canna-Glazed SA Koeksisters', url: '/images/dank-koeksister-edible.jpg' },
  { label: 'Iridescent Emerald Dab Rig', url: '/images/dank-dab-rig.jpg' },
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
    tagline: 'Every colorful exotic jar, rosin donut, 710 dab, SA edible & rig.',
  },
  {
    id: 'braai',
    label: 'Braai & Chillas',
    code: 'SOCIAL SESH',
    tagline: 'Kief-dusted pre-rolls, Creme Soda THC lean & Granadilla cubes for the crew.',
  },
  {
    id: 'dabsesh',
    label: '710 Terp & Dab Bar',
    code: '710 DAB HEADS',
    tagline: 'Whipped papaya hash rosin badder, rainbow THCA diamonds & dichroic rigs.',
  },
  {
    id: 'couchlock',
    label: 'Stage 6 Knockout',
    code: 'HEAVY INDICA',
    tagline: 'Purple Zaza nugs and Canna-Koeksisters that glue you straight to the sofa.',
  },
  {
    id: 'wakebake',
    label: 'Naartjie Wake & Bake',
    code: 'SATIVA SPARK',
    tagline: 'Zesty Durban × Naartjie Tangie genetics for sunny Joburg daytime energy.',
  },
];

export const MENU_PRODUCTS: ProductItem[] = [
  {
    id: 'purple-tokoloshe-zaza-bud',
    name: 'Purple Zaza "Stage 6" Gelato',
    category: 'Bud',
    strainType: 'Indica',
    growTier: 'Exotic Indoor AAAA+',
    accentColor: '#A855F7',
    potencyTag: 'THC 30%',
    formatTag: '1g / 3.5g / 5g',
    priceDisplay: 'R180 / g',
    numericPrice: 180,
    weightTiers: [
      { label: '1g', price: 180, display: 'R180' },
      { label: '3.5g', price: 580, display: 'R580' },
      { label: '5g Bankie', price: 790, display: 'R790' },
    ],
    inStock: true,
    featuredBadge: 'ROYAL PURPLE EXOTIC',
    batchCode: 'JHB-ZAZA-01',
    vibeTags: ['all', 'couchlock', 'zooted'],
    tastingNotes: ['Grape Petrol', 'neon Orange Hairs', 'Snow-White Ash'],
    description:
      'Deep violet and lime-green Exotic Indoor boulders dripping with crystal trichomes and electric orange pistils. Crack the jar and grape-gas terps fill the whole lounge.',
    image: '/images/dank-purple-bud.jpg',
    effects: { relaxation: 95, euphoria: 91, creativity: 55, bodyCalm: 97 },
    terpenes: [
      { name: 'Myrcene', percentage: '1.38%', aroma: 'Sugared Grape Kush' },
      { name: 'Caryophyllene', percentage: '0.89%', aroma: 'Gassy Gelato' },
      { name: 'Linalool', percentage: '0.64%', aroma: 'Velvet Berry' },
    ],
    pairingNote: 'Grind gently by hand so you keep all that purple kief right inside your jay.',
  },
  {
    id: 'naartjie-durban-tangie-bud',
    name: 'Electric Naartjie × Durban Poison',
    category: 'Bud',
    strainType: 'Sativa',
    growTier: 'Living Soil Craft Indoor',
    accentColor: '#F59E0B',
    potencyTag: 'THC 27%',
    formatTag: '1g / 3.5g / 5g',
    priceDisplay: 'R140 / g',
    numericPrice: 140,
    weightTiers: [
      { label: '1g', price: 140, display: 'R140' },
      { label: '3.5g', price: 450, display: 'R450' },
      { label: '5g Bankie', price: 600, display: 'R600' },
    ],
    inStock: true,
    featuredBadge: 'LOUD NAARTJIE TERPS',
    batchCode: 'KZN-NRT-07',
    vibeTags: ['all', 'wakebake', 'braai'],
    tastingNotes: ['Fresh Peeled Naartjie', 'Sweet Haze', 'Zero Burnout'],
    description:
      'Grown in organic living soil — smells literally like peeling a ripe South African naartjie in the sun. Instant happy head-rush for gaming, music, or daytime missions.',
    image: '/images/dank-citrus-bud.jpg',
    effects: { relaxation: 46, euphoria: 96, creativity: 97, bodyCalm: 40 },
    terpenes: [
      { name: 'Limonene', percentage: '1.52%', aroma: 'Juicy Sweet Naartjie' },
      { name: 'Terpinolene', percentage: '1.14%', aroma: 'Durban Landrace Zing' },
      { name: 'Pinene', percentage: '0.51%', aroma: 'Crisp Uplift' },
    ],
    pairingNote: 'Unbeatable Saturday morning wake-and-bake before lighting the braai.',
  },
  {
    id: 'mango-rosin-hash-hole-donut',
    name: '2g "worm-In-The-Middle" Hash Hole Donut',
    category: 'Pre-Rolls',
    strainType: 'Hybrid',
    growTier: '1.5g Exotic Bud + 0.5g Live Rosin',
    accentColor: '#EC4899',
    potencyTag: 'THC 46% Combined',
    formatTag: '2g Emerald Glass-Tip Cannon',
    priceDisplay: 'R300',
    numericPrice: 300,
    inStock: true,
    featuredBadge: 'ROSIN CORE CANNON',
    batchCode: 'PR-DONUT-02',
    vibeTags: ['all', 'zooted', 'braai', 'dabsesh'],
    tastingNotes: ['Golden Rosin Core', 'Emerald Glass Tip', '25-Min Slow Burn'],
    description:
      'A hand-rolled 2-gram party weapon: lime-green Exotic Indoor flower wrapped around a thick golden snake of live hash rosin that melts into a bubbling donut ring as you puff.',
    image: '/images/dank-hash-hole.jpg',
    effects: { relaxation: 89, euphoria: 98, creativity: 80, bodyCalm: 88 },
    terpenes: [
      { name: 'Caryophyllene', percentage: '1.48%', aroma: 'Melted Hash & Gas' },
      { name: 'Limonene', percentage: '1.22%', aroma: 'Tropical Candy' },
    ],
    pairingNote: 'Hold it level while puffing so the melted golden rosin soaks evenly into the flower.',
  },
  {
    id: 'moonrock-kief-dusted-5pack',
    name: 'Kief-Fuzed "Tarantula" Pre-Roll 5-Pack',
    category: 'Pre-Rolls',
    strainType: 'Hybrid',
    growTier: 'Whole Bud + Honey Oil + Lime Kief',
    accentColor: '#22C55E',
    potencyTag: 'THC 36%',
    formatTag: '5 × 0.8g Pocket Tin',
    priceDisplay: 'R360',
    numericPrice: 360,
    inStock: true,
    featuredBadge: 'KIEF COATED TIN',
    batchCode: 'PR-KIEF-05',
    vibeTags: ['all', 'braai', 'zooted'],
    tastingNotes: ['Rolled in Blonde Kief', 'Honey Distillate Glaze', 'Zero Trim'],
    description:
      'Five whole-bud indoor cones brushed with warm golden resin and rolled in bright lime-green dry-sift kief inside a reusable Dankery pocket tin.',
    image: '/images/dank-kief-prerolls.jpg',
    effects: { relaxation: 84, euphoria: 94, creativity: 82, bodyCalm: 80 },
    terpenes: [
      { name: 'Myrcene', percentage: '1.18%', aroma: 'Sweet Hash Kief' },
      { name: 'Limonene', percentage: '0.96%', aroma: 'Candied Citrus' },
    ],
    pairingNote: 'One tin sorts out the whole squad for the night.',
  },
  {
    id: 'papaya-guava-wet-badder-dab',
    name: 'Papaya Bomb Cold-Cure Rosin Badder',
    category: 'Dabs & Extracts',
    strainType: 'Solventless Dab',
    growTier: '73–159u First-Press Hash Rosin',
    accentColor: '#F59E0B',
    potencyTag: 'THC 79% · 9.1% Terps',
    formatTag: '1g Black UV Jar',
    priceDisplay: 'R650',
    numericPrice: 650,
    inStock: true,
    featuredBadge: '710 SOLVENTLESS GOLD',
    batchCode: 'DAB-710-PAP',
    vibeTags: ['all', 'dabsesh', 'zooted'],
    tastingNotes: ['Glossy Mango Butter', '100% Ice-Water Pressed', 'Loud Tropical Nose'],
    description:
      'Glossy golden-mango whipped hash rosin pressed strictly from fresh-frozen indoor trichomes — zero butane, zero solvents, insane mouth-coating papaya flavour on low temp.',
    image: '/images/dank-rosin-dab.jpg',
    effects: { relaxation: 91, euphoria: 99, creativity: 84, bodyCalm: 92 },
    terpenes: [
      { name: 'Myrcene', percentage: '3.60%', aroma: 'Overripe Papaya & Mango' },
      { name: 'Limonene', percentage: '2.75%', aroma: 'Tangy Guava Peel' },
    ],
    pairingNote: 'Drop into a 255°C quartz banger or Puffco Peak Pro on Blue/Green for pure flavour.',
  },
  {
    id: 'rainbow-thca-diamonds-sauce',
    name: 'Boulders & Sauce (THCA Diamonds)',
    category: 'Dabs & Extracts',
    strainType: 'Solventless Dab',
    growTier: '99% THCA Crystals + Live Sauce',
    accentColor: '#A855F7',
    potencyTag: 'THC 90%',
    formatTag: '1g Heavy Glass Puck',
    priceDisplay: 'R490',
    numericPrice: 490,
    inStock: true,
    featuredBadge: '90% THC CRYSTALS',
    batchCode: 'DAB-DIA-90',
    vibeTags: ['all', 'dabsesh', 'couchlock'],
    tastingNotes: ['Chunky Clear Diamonds', 'Tangerine Terp Pool', 'Rocket-Ship Hit'],
    description:
      'Sparkling faceted THCA diamond boulders swimming in bright tangerine-gold live resin terp sauce. Scoop one crystal + sauce for instant liftoff.',
    image: '/images/dank-diamonds-sauce.jpg',
    effects: { relaxation: 93, euphoria: 99, creativity: 76, bodyCalm: 95 },
    terpenes: [
      { name: 'Limonene', percentage: '3.25%', aroma: 'Electric Tangerine Gas' },
      { name: 'Caryophyllene', percentage: '1.60%', aroma: 'Warm Diesel' },
    ],
    pairingNote: 'No rig? Crush a tiny diamond onto the top of your bong bowl or inside a joint!',
  },
  {
    id: 'lekker-granadilla-guava-cubes',
    name: '400mg Tropical Lekker Cubes (Granadilla, Guava & Lime)',
    category: 'Edibles',
    strainType: 'Heavy Edible',
    growTier: 'Live Rosin Infused · 8 × 50mg',
    accentColor: '#EC4899',
    potencyTag: '50mg / Cube · 400mg Pack',
    formatTag: '8 Sugar-Dusted Cubes',
    priceDisplay: 'R260',
    numericPrice: 260,
    inStock: true,
    featuredBadge: 'FAN-FAVOURITE EDIBLE',
    batchCode: 'EDI-TROP-400',
    vibeTags: ['all', 'braai', 'couchlock', 'zooted'],
    tastingNotes: ['Pink Guava', 'Sunny Granadilla', 'Zesty Lime · No Weed Aftertaste'],
    description:
      'Bright neon pink guava, sunny passionfruit-granadilla, and emerald lime sugar cubes infused with real solventless hash rosin. Tastes like gourmet sweets, hits like a freight train.',
    image: '/images/dank-edible-gummies.jpg',
    effects: { relaxation: 96, euphoria: 95, creativity: 72, bodyCalm: 98 },
    terpenes: [
      { name: 'Full-Spectrum Rosin', percentage: '50mg/pc', aroma: 'Real Passionfruit & Guava' },
    ],
    pairingNote: 'Half a cube (25mg) for good vibes, a whole cube (50mg) to melt into Netflix.',
  },
  {
    id: 'green-ambulance-creme-soda-lean',
    name: '"Green Ambulance" 300mg Creme Soda Nano Syrup',
    category: 'Edibles',
    strainType: 'Heavy Edible',
    growTier: '15-Min Fast-Acting Nano THC',
    accentColor: '#22C55E',
    potencyTag: '300mg Bottle (30mg / Cap)',
    formatTag: '100ml Pour-Up Bottle',
    priceDisplay: 'R290',
    numericPrice: 290,
    inStock: true,
    featuredBadge: 'SA CREME SODA POUR-UP',
    batchCode: 'EDI-AMB-300',
    vibeTags: ['all', 'braai', 'zooted', 'wakebake'],
    tastingNotes: ['Iconic Green Creme Soda', '15-Min Fast Kick', 'Mix With Sprite / Ice'],
    description:
      'South Africa’s legendary "Green Ambulance" Creme Soda flavour reimagined as a glowing emerald 300mg nano-THC pour-up! Drop a capful over ice and fizzy lemonade — kicks in within 15 minutes.',
    image: '/images/dank-creme-syrup.jpg',
    effects: { relaxation: 84, euphoria: 97, creativity: 86, bodyCalm: 85 },
    terpenes: [
      { name: 'Nano Cannabinoids', percentage: '15-Min', aroma: 'Vanilla-Melon Creme Soda' },
    ],
    pairingNote: 'Pour 1 cap (30mg) over crushed ice and Sprite for the ultimate weekend mocktail.',
  },
  {
    id: 'canna-glazed-sa-koeksisters',
    name: '300mg Pistachio Canna-Honey Koeksisters (3-Pack)',
    category: 'Edibles',
    strainType: 'Heavy Edible',
    growTier: 'Fresh Bakery Batch · 3 × 100mg',
    accentColor: '#F59E0B',
    potencyTag: '100mg / Koeksister',
    formatTag: '3 Braided Syrup Twists',
    priceDisplay: 'R240',
    numericPrice: 240,
    inStock: true,
    featuredBadge: 'WEEKEND SA SPECIAL',
    batchCode: 'EDI-KOEK-300',
    vibeTags: ['all', 'couchlock', 'zooted'],
    tastingNotes: ['Sticky Ginger-Honey Syrup', 'Pistachio Canna-Glaze', 'Crispy Outside'],
    description:
      'Crispy braided South African koeksisters dunked in ice-cold ginger-cinnamon cannabutter syrup and drizzled with pistachio-emerald glaze. Ridiculously lekker — respect the 100mg dose!',
    image: '/images/dank-koeksister-edible.jpg',
    effects: { relaxation: 98, euphoria: 94, creativity: 60, bodyCalm: 99 },
    terpenes: [
      { name: 'Infused Clarified Butter', percentage: '100mg/ea', aroma: 'Spiced Honey & Pistachio' },
    ],
    pairingNote: 'Best kept in the fridge so the syrup stays icy-cold and crunchy when you bite in.',
  },
  {
    id: 'dichroic-emerald-recycler-rig',
    name: 'Dichroic Emerald Vortex Dab Rig + Terp Pearls',
    category: 'Rigs & Gear',
    strainType: 'Sesh Gear',
    growTier: 'Iridescent Borosilicate + 25mm Quartz',
    accentColor: '#A855F7',
    potencyTag: 'Full 710 Kit',
    formatTag: 'Rig + Banger + Cap + 2 Pearls',
    priceDisplay: 'R920',
    numericPrice: 920,
    inStock: true,
    featuredBadge: 'RAINBOW EMERALD GLASS',
    batchCode: 'GEAR-VORTEX',
    vibeTags: ['all', 'dabsesh'],
    tastingNotes: ['Colour-Shift Glass', 'Spinning Terp Pearls', 'Smooth Cool Hits'],
    description:
      'Hand-blown emerald & colour-shifting dichroic recycler rig that spins your water into a vortex so every dab of rosin or diamonds hits ice-cool and bursting with flavour.',
    image: '/images/dank-dab-rig.jpg',
    effects: { relaxation: 85, euphoria: 92, creativity: 85, bodyCalm: 85 },
    terpenes: [
      { name: 'Quartz Bucket', percentage: '25mm', aroma: 'Zero Flavour Loss' },
    ],
    pairingNote: 'Watch the two glow terp pearls spin inside the banger as you inhale!',
  },
];
