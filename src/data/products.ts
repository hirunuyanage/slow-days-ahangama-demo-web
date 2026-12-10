export type GarmentKind = 'overshirt' | 'coord' | 'kimono' | 'trousers' | 'tee' | 'tank' | 'shorts' | 'dress' | 'skirt';
export type WeaveKind = 'plain' | 'slub' | 'twill' | 'herringbone';
export type Gender = 'men' | 'women' | 'unisex';
export type Badge = 'New' | 'Bestseller' | 'Last few' | 'Handloom';

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL';
export const SIZES: Size[] = ['XS', 'S', 'M', 'L', 'XL'];

export type SwatchId = 'coconut' | 'terracotta' | 'teal' | 'palm' | 'sand' | 'sky' | 'sunset' | 'salt';

export interface Swatch {
  id: SwatchId;
  name: string;
  hex: string;
  sheenHex: string;
  roughness: number;
  sheen: number;
  weave: WeaveKind;
  weaveLabel: string;
}

export const SWATCHES: Swatch[] = [
  { id: 'coconut', name: 'Raw Coconut', hex: '#E9DCC6', sheenHex: '#FFF4E0', roughness: 0.88, sheen: 0.55, weave: 'slub', weaveLabel: 'Slub handloom linen' },
  { id: 'terracotta', name: 'Terracotta Clay', hex: '#B8573A', sheenHex: '#F2A07B', roughness: 0.8, sheen: 0.7, weave: 'plain', weaveLabel: 'Open plain weave' },
  { id: 'teal', name: 'Ocean Teal', hex: '#1E7F7A', sheenHex: '#7FF2E2', roughness: 0.66, sheen: 0.9, weave: 'twill', weaveLabel: 'Salt-washed twill' },
  { id: 'palm', name: 'Midnight Palm', hex: '#1D2B2A', sheenHex: '#5E8C7E', roughness: 0.72, sheen: 1.0, weave: 'herringbone', weaveLabel: 'Herringbone cotton' },
  { id: 'sand', name: 'Ceylon Sand', hex: '#D6C2A0', sheenHex: '#F6E7C8', roughness: 0.85, sheen: 0.6, weave: 'slub', weaveLabel: 'Washed linen' },
  { id: 'sky', name: 'Kabalana Sky', hex: '#8FB9CC', sheenHex: '#DDF3FF', roughness: 0.78, sheen: 0.7, weave: 'plain', weaveLabel: 'Cotton voile' },
  { id: 'sunset', name: 'Sunset Amber', hex: '#D98A3A', sheenHex: '#FFD39A', roughness: 0.7, sheen: 0.8, weave: 'twill', weaveLabel: 'Garment-dyed cotton' },
  { id: 'salt', name: 'Salt White', hex: '#F2EFE8', sheenHex: '#FFFFFF', roughness: 0.86, sheen: 0.5, weave: 'plain', weaveLabel: 'Airy cotton' },
];

export const SWATCH_BY_ID: Record<SwatchId, Swatch> = Object.fromEntries(SWATCHES.map((s) => [s.id, s])) as Record<SwatchId, Swatch>;

export interface Product {
  id: string;
  index: string;
  name: string;
  shortName: string;
  material: string;
  description: string;
  details: string[];
  priceUSD: number;
  kind: GarmentKind;
  gender: Gender;
  category: string;
  colors: SwatchId[];
  badge?: Badge;
  /** One of the four signature pieces shown in the 3D showroom. */
  signature?: boolean;
  /** Units left per size at the Ahangama flagship (demo data). */
  stock: Record<Size, number>;
  defaultSwatch: SwatchId;
  tags: string[];
}

/** Deterministic demo stock so every visit shows the same numbers. */
function demoStock(seed: string): Record<Size, number> {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const out = {} as Record<Size, number>;
  SIZES.forEach((s, i) => {
    h = (h * 1103515245 + 12345) >>> 0;
    out[s] = i === 4 && h % 5 === 0 ? 0 : 1 + (h % 7);
  });
  return out;
}

type Seed = Omit<Product, 'stock' | 'defaultSwatch' | 'index'> & { stock?: Record<Size, number> };

const SEEDS: Seed[] = [
  {
    id: 'ahangama-overshirt', name: 'Ahangama Raw Linen Overshirt', shortName: 'Raw Linen Overshirt', kind: 'overshirt', gender: 'men', category: 'Shirts',
    material: 'Breathable Ceylon handloom linen', priceUSD: 48, colors: ['coconut', 'terracotta', 'teal', 'palm'], badge: 'Handloom', signature: true,
    description: 'A boxy, open-weave overshirt loomed in the south. Throw it over boardshorts at dawn, button it for sunset dinners on Galle Road.',
    details: ['100% handloom linen', 'Boxy, dropped-shoulder fit', 'Coconut-shell buttons', 'Gets softer with every wash'],
    stock: { XS: 2, S: 5, M: 3, L: 4, XL: 1 }, tags: ['Handloom', 'Unisex'],
  },
  {
    id: 'kabalana-coord', name: 'Kabalana Surf-to-Sunset Co-ord Set', shortName: 'Surf-to-Sunset Co-ord', kind: 'coord', gender: 'unisex', category: 'Sets',
    material: 'Lightweight salt-washed cotton', priceUSD: 65, colors: ['teal', 'sand', 'palm', 'coconut'], badge: 'Bestseller', signature: true,
    description: 'A cropped camp shirt and drawstring short cut from salt-washed cotton. From the Kabalana line-up to the beach bar without changing.',
    details: ['Set of 2: camp shirt + short', 'Salt-washed cotton', 'Quick-dry, packs flat', 'Elastic drawstring waist'],
    stock: { XS: 4, S: 3, M: 6, L: 2, XL: 0 }, tags: ['Set of 2', 'Quick-dry'],
  },
  {
    id: 'botanical-kimono', name: 'South Coast Botanical Kimono', shortName: 'Botanical Kimono', kind: 'kimono', gender: 'women', category: 'Kimonos',
    material: 'Artisanal block-print resort wrap', priceUSD: 58, colors: ['terracotta', 'coconut', 'teal', 'palm'], badge: 'New', signature: true,
    description: 'Hand block-printed with frangipani and areca palm motifs. A featherweight wrap for villa terraces and temple visits.',
    details: ['Hand block-printed by local artisans', 'Featherweight cotton voile', 'Open front, wide sleeves', 'One size fits most'],
    stock: { XS: 1, S: 2, M: 3, L: 3, XL: 2 }, tags: ['Block-print', 'One of a kind'],
  },
  {
    id: 'weligama-trousers', name: 'Weligama Breeze Resort Trousers', shortName: 'Breeze Resort Trousers', kind: 'trousers', gender: 'men', category: 'Pants',
    material: 'Relaxed tailored coastal fit', priceUSD: 52, colors: ['palm', 'sand', 'coconut', 'teal'], signature: true,
    description: 'High-rise, wide-leg linen-cotton trousers with a soft pleat. Tailored enough for dinner, loose enough for a tuk-tuk ride.',
    details: ['Linen-cotton blend', 'Single soft pleat', 'Wide, relaxed leg', 'Wrinkle-resistant finish'],
    stock: { XS: 3, S: 4, M: 2, L: 5, XL: 3 }, tags: ['Tailored', 'Wrinkle-resistant'],
  },
  {
    id: 'midigama-camp-shirt', name: 'Midigama Camp Collar Shirt', shortName: 'Camp Collar Shirt', kind: 'overshirt', gender: 'men', category: 'Shirts',
    material: 'Cotton voile', priceUSD: 44, colors: ['sky', 'salt', 'terracotta'], badge: 'New',
    description: 'A loose camp-collar shirt in airy cotton voile. Built for long lunches at Midigama point.',
    details: ['Cotton voile', 'Camp collar, straight hem', 'Relaxed fit', 'Chest pocket'], tags: ['Camp collar'],
  },
  {
    id: 'reef-break-shorts', name: 'Reef Break Linen Shorts', shortName: 'Reef Break Shorts', kind: 'shorts', gender: 'men', category: 'Shorts',
    material: 'Washed linen', priceUSD: 34, colors: ['sand', 'teal', 'palm'],
    description: 'Drawstring linen shorts with a 6" inseam. Dry by the time you have walked back from the reef.',
    details: ['Washed linen', '6" inseam', 'Drawstring waist', 'Side and back pockets'], tags: ['Drawstring'],
  },
  {
    id: 'salt-tee', name: 'Salt Garment-Dyed Tee', shortName: 'Salt Tee', kind: 'tee', gender: 'unisex', category: 'Tees',
    material: 'Garment-dyed heavyweight cotton', priceUSD: 26, colors: ['salt', 'sunset', 'palm', 'sky'], badge: 'Bestseller',
    description: 'A heavyweight, garment-dyed tee with a tiny sun-and-wave stitch on the chest. Fades beautifully in the sun.',
    details: ['220 gsm cotton', 'Garment-dyed', 'Embroidered chest motif', 'Relaxed fit'], tags: ['Garment-dyed'],
  },
  {
    id: 'rock-point-tank', name: 'Rock Point Tank', shortName: 'Rock Point Tank', kind: 'tank', gender: 'men', category: 'Tanks',
    material: 'Slub cotton jersey', priceUSD: 22, colors: ['salt', 'teal', 'sand'],
    description: 'A deep-cut slub cotton tank for surf checks and afternoon heat.',
    details: ['Slub cotton jersey', 'Deep armholes', 'Raw-edge finish'], tags: ['Jersey'],
  },
  {
    id: 'frangipani-slip-dress', name: 'Frangipani Slip Dress', shortName: 'Frangipani Slip Dress', kind: 'dress', gender: 'women', category: 'Dresses',
    material: 'Washed cotton-linen', priceUSD: 62, colors: ['sunset', 'salt', 'palm'], badge: 'New',
    description: 'A bias-cut midi slip dress with thin ties. Sundowners at the beach bar, sorted.',
    details: ['Cotton-linen blend', 'Adjustable ties', 'Midi length', 'Fully lined'], tags: ['Midi'],
  },
  {
    id: 'lagoon-wrap-skirt', name: 'Lagoon Wrap Midi Skirt', shortName: 'Lagoon Wrap Skirt', kind: 'skirt', gender: 'women', category: 'Skirts',
    material: 'Cotton voile', priceUSD: 46, colors: ['sky', 'terracotta', 'coconut'],
    description: 'A wrap midi skirt that ties at the waist and moves with the breeze.',
    details: ['Cotton voile', 'Wrap and tie waist', 'Midi length'], tags: ['Wrap'],
  },
  {
    id: 'kabalana-crop-tank', name: 'Kabalana Cropped Tank', shortName: 'Cropped Tank', kind: 'tank', gender: 'women', category: 'Tops',
    material: 'Rib cotton', priceUSD: 20, colors: ['sunset', 'salt', 'teal'], badge: 'Last few',
    description: 'A soft rib tank that layers under the kimono or goes solo at the beach.',
    details: ['Rib cotton', 'Slim fit', 'Scoop neck'], tags: ['Rib'],
  },
  {
    id: 'golden-hour-shorts', name: 'Golden Hour Linen Shorts', shortName: 'Golden Hour Shorts', kind: 'shorts', gender: 'women', category: 'Shorts',
    material: 'Washed linen', priceUSD: 32, colors: ['coconut', 'terracotta', 'sky'],
    description: 'High-rise paperbag linen shorts with a tie waist.',
    details: ['Washed linen', 'Paperbag waist', 'Side pockets'], tags: ['High-rise'],
  },
  {
    id: 'villa-lounge-trousers', name: 'Villa Lounge Wide Trousers', shortName: 'Villa Lounge Trousers', kind: 'trousers', gender: 'women', category: 'Pants',
    material: 'Airy cotton', priceUSD: 50, colors: ['salt', 'sky', 'sand'],
    description: 'Floaty, wide-leg trousers for slow mornings on the villa terrace.',
    details: ['Airy cotton', 'Elastic back waist', 'Wide leg'], tags: ['Wide leg'],
  },
  {
    id: 'ahangama-shirt-dress', name: 'Ahangama Linen Shirt Dress', shortName: 'Linen Shirt Dress', kind: 'dress', gender: 'women', category: 'Dresses',
    material: 'Handloom linen', priceUSD: 58, colors: ['coconut', 'teal', 'terracotta'], badge: 'Handloom',
    description: 'A relaxed midi in handloom linen that works from breakfast to the Galle Fort day trip.',
    details: ['Handloom linen', 'Midi length', 'Relaxed through the body'], tags: ['Handloom'],
  },
  {
    id: 'tuk-tuk-tee', name: 'Tuk-Tuk Relaxed Tee', shortName: 'Tuk-Tuk Tee', kind: 'tee', gender: 'women', category: 'Tees',
    material: 'Organic cotton', priceUSD: 24, colors: ['sand', 'sky', 'salt'],
    description: 'A boxy organic cotton tee with dropped shoulders. The one you will live in all trip.',
    details: ['Organic cotton', 'Boxy fit', 'Dropped shoulder'], tags: ['Organic'],
  },
  {
    id: 'galle-road-tee', name: 'Galle Road Pocket Tee', shortName: 'Galle Road Tee', kind: 'tee', gender: 'men', category: 'Tees',
    material: 'Slub cotton', priceUSD: 25, colors: ['palm', 'sand', 'terracotta'], badge: 'New',
    description: 'A slub cotton tee with a sun-and-wave stitch, cut a little longer for surfboard shorts.',
    details: ['Slub cotton', 'Embroidered chest motif', 'Longer body'], tags: ['Slub'],
  },
];

export const CATALOG: Product[] = SEEDS.map((s, i) => ({
  ...s,
  index: String(i + 1).padStart(2, '0'),
  defaultSwatch: s.colors[0],
  stock: s.stock ?? demoStock(s.id),
}));

export const PRODUCT_BY_ID: Record<string, Product> = Object.fromEntries(CATALOG.map((p) => [p.id, p]));

/** The four signature pieces featured on the 3D turntable. */
export const PRODUCTS: Product[] = CATALOG.filter((p) => p.signature).map((p, i) => ({ ...p, index: String(i + 1).padStart(2, '0') }));

export interface Collection {
  slug: string;
  title: string;
  blurb: string;
  filter: (p: Product) => boolean;
}

export const COLLECTIONS: Collection[] = [
  { slug: 'all', title: 'Shop all', blurb: 'Every piece in the Ahangama flagship.', filter: () => true },
  { slug: 'new', title: 'New arrivals', blurb: 'Fresh off the loom this season.', filter: (p) => p.badge === 'New' || p.badge === 'Handloom' },
  { slug: 'women', title: "Women's", blurb: 'Kimonos, slip dresses and featherweight linen.', filter: (p) => p.gender !== 'men' },
  { slug: 'men', title: "Men's", blurb: 'Overshirts, camp collars and surf-ready shorts.', filter: (p) => p.gender !== 'women' },
  { slug: 'sets', title: 'Resort sets', blurb: 'Matching sets that pack into a carry-on.', filter: (p) => p.category === 'Sets' || p.kind === 'coord' },
  { slug: 'linen', title: 'The linen edit', blurb: 'Handloom and washed linen from the south coast.', filter: (p) => /linen/i.test(p.material) },
];

export const COLLECTION_BY_SLUG: Record<string, Collection> = Object.fromEntries(COLLECTIONS.map((c) => [c.slug, c]));

export const STORE = {
  name: 'Slow Days',
  town: 'Ahangama',
  address: 'Galle Road, Ahangama, Southern Province, Sri Lanka',
  coordinates: `05°58'24"N 80°22'08"E`,
  hours: '9:00 AM – 10:00 PM Daily',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Slow+Days+Galle+Road+Ahangama+Sri+Lanka',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Slow+Days+Galle+Road+Ahangama+Sri+Lanka',
  /**
   * WhatsApp concierge number in international format without "+" (e.g. "9477XXXXXXX").
   * Left blank in the demo so WhatsApp opens its contact picker instead of messaging a wrong number.
   */
  whatsapp: '',
};
