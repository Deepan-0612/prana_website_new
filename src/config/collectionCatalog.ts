import type { CategorySlug } from './brandAssets';

const braceletAmethystImg = './assets/images/prana_bracelet_amethyst_1796035316415.jpg';
const braceletLabradoriteImg = './assets/images/prana_bracelet_labradorite_1796035317963.jpg';
const chainAmethystImg = './assets/images/prana_chain_amethyst_1796035317959.jpg';
const chainJasperImg = './assets/images/prana_chain_jasper_1796035318072.jpg';
const ringOnyxImg = './assets/images/prana_ring_onyx_1796035319615.jpg';
const ringQuartzImg = './assets/images/prana_ring_quartz_1796035320176.jpg';

export interface CollectionPiece {
  id: string;
  slotNumber: string;
  categorySlug: Exclude<CategorySlug, 'all'>;
  categoryName: string;
  name: string;
  stoneNote: string;
  imageSrc: string;
  imageAlt: string;
  fits: readonly string[];
  defaultFit: string;
}

const BRACELET_FITS = [
  '15 cm · Small',
  '17 cm · Medium',
  '19 cm · Large',
] as const;

const CHAIN_FITS = [
  '18 in · Collarbone',
  '20 in · Classic',
  '22 in · Relaxed',
] as const;

const RING_FITS = ['US 6', 'US 7', 'US 8', 'Custom Size'] as const;

export const COASTAL_BRACELET_IMG =
  './assets/aistudio/prana_background_57270187.jpeg';

export const CATEGORY_FEATURED_IMAGES: Record<
  Exclude<CategorySlug, 'all'>,
  { src: string; alt: string }
> = {
  bracelets: {
    src: braceletAmethystImg,
    alt: 'Amethyst Stillness beaded bracelet with brushed sterling spacer beads',
  },
  chains: {
    src: chainJasperImg,
    alt: 'Ocean Jasper Talisman pendant chain crafted in warm vermeil',
  },
  rings: {
    src: ringOnyxImg,
    alt: 'Black Onyx Signet Ring sculpted in brushed sterling silver',
  },
};

export const STONE_STUDIO_PHOTO_MAP: Record<string, string> = {
  'ocean-jasper': COASTAL_BRACELET_IMG,
  amethyst: braceletAmethystImg,
  labradorite: braceletLabradoriteImg,
  'smoky-quartz': ringQuartzImg,
  howlite: braceletLabradoriteImg,
};

export const PRANA_COLLECTION_PIECES: readonly CollectionPiece[] = [
  // Bracelets (8 curated compositions; first 4 appear in "All")
  {
    id: 'bracelets-1',
    slotNumber: '01',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Amethyst Stillness Bracelet',
    stoneNote: 'Violet Amethyst · Brushed Sterling',
    imageSrc: braceletAmethystImg,
    imageAlt: 'Amethyst Stillness natural stone beaded bracelet on travertine',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-2',
    slotNumber: '02',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Labradorite & Howlite Bracelet',
    stoneNote: 'Slate Labradorite · White Howlite',
    imageSrc: braceletLabradoriteImg,
    imageAlt: 'Labradorite and matte white howlite beaded bracelet',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-3',
    slotNumber: '03',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Ocean Jasper Coastal Bracelet',
    stoneNote: 'Orbicular Ocean Jasper · Hand-Strung',
    imageSrc: COASTAL_BRACELET_IMG,
    imageAlt: 'Ocean Jasper natural beaded bracelet resting on coastal driftwood',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-4',
    slotNumber: '04',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Amethyst Twin-Spacer Bracelet',
    stoneNote: 'Natural Quartz · Satin Finish',
    imageSrc: braceletAmethystImg,
    imageAlt: 'Amethyst Twin-Spacer stone bracelet with satin silver spacers',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-5',
    slotNumber: '05',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'White Howlite Calm Bracelet',
    stoneNote: 'Porcelain Howlite · Silver Clasp',
    imageSrc: braceletLabradoriteImg,
    imageAlt: 'White Howlite and labradorite clasp bracelet',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-6',
    slotNumber: '06',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Driftwood Jasper Earth Bracelet',
    stoneNote: 'Coastal Jasper · Warm Earth Tones',
    imageSrc: COASTAL_BRACELET_IMG,
    imageAlt: 'Driftwood Jasper earth-toned beaded bracelet',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-7',
    slotNumber: '07',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Deep Violet Clarity Bracelet',
    stoneNote: '8 mm Amethyst · Daily Wear',
    imageSrc: braceletAmethystImg,
    imageAlt: 'Deep Violet Clarity amethyst stone bracelet',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-8',
    slotNumber: '08',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Misty Feldspar Focus Bracelet',
    stoneNote: 'Labradorite Sheen · Matte Stone',
    imageSrc: braceletLabradoriteImg,
    imageAlt: 'Misty Feldspar Focus labradorite beaded bracelet',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },

  // Chains (8 curated compositions; first 4 appear in "All")
  {
    id: 'chains-1',
    slotNumber: '01',
    categorySlug: 'chains',
    categoryName: 'Chains',
    name: 'Amethyst Cabochon Pendant Chain',
    stoneNote: 'Sterling Silver · Oval Amethyst',
    imageSrc: chainAmethystImg,
    imageAlt: 'Amethyst cabochon sterling silver pendant chain necklace',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },
  {
    id: 'chains-2',
    slotNumber: '02',
    categorySlug: 'chains',
    categoryName: 'Chains',
    name: 'Ocean Jasper Vermeil Talisman',
    stoneNote: 'Warm Gold Vermeil · Teal Jasper',
    imageSrc: chainJasperImg,
    imageAlt: 'Ocean Jasper teardrop talisman necklace on warm gold chain',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },
  {
    id: 'chains-3',
    slotNumber: '03',
    categorySlug: 'chains',
    categoryName: 'Chains',
    name: 'Purple Quartz Fine Link Chain',
    stoneNote: 'Translucent Quartz · Fine Silver',
    imageSrc: chainAmethystImg,
    imageAlt: 'Fine sterling link necklace with oval amethyst charm',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },
  {
    id: 'chains-4',
    slotNumber: '04',
    categorySlug: 'chains',
    categoryName: 'Chains',
    name: 'Tidal Jasper Medallion Chain',
    stoneNote: 'Natural Banded Stone · Vermeil',
    imageSrc: chainJasperImg,
    imageAlt: 'Tidal Jasper medallion chain crafted in warm vermeil',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },
  {
    id: 'chains-5',
    slotNumber: '05',
    categorySlug: 'chains',
    categoryName: 'Chains',
    name: 'Stillness Drop Silver Necklace',
    stoneNote: 'Bezel-Set Amethyst · Minimal Chain',
    imageSrc: chainAmethystImg,
    imageAlt: 'Minimalist sterling silver chain with amethyst bezel drop',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },
  {
    id: 'chains-6',
    slotNumber: '06',
    categorySlug: 'chains',
    categoryName: 'Chains',
    name: 'Sunlit Jasper Heartline Chain',
    stoneNote: 'Gold Vermeil · Hand-Cut Stone',
    imageSrc: chainJasperImg,
    imageAlt: 'Warm vermeil necklace with hand-cut jasper pendant',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },
  {
    id: 'chains-7',
    slotNumber: '07',
    categorySlug: 'chains',
    categoryName: 'Chains',
    name: 'Moonlit Amethyst Halo Chain',
    stoneNote: 'Fine Brushed Silver · Cabochon',
    imageSrc: chainAmethystImg,
    imageAlt: 'Amethyst halo silver pendant necklace',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },
  {
    id: 'chains-8',
    slotNumber: '08',
    categorySlug: 'chains',
    categoryName: 'Chains',
    name: 'Amber Sea Talisman Chain',
    stoneNote: 'Ocean Jasper · Delicate Clasp',
    imageSrc: chainJasperImg,
    imageAlt: 'Ocean jasper gold chain necklace on linen stone',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },

  // Rings (8 curated compositions; first 4 appear in "All")
  {
    id: 'rings-1',
    slotNumber: '01',
    categorySlug: 'rings',
    categoryName: 'Rings',
    name: 'Black Onyx Signet Ring',
    stoneNote: 'Brushed Sterling · Deep Onyx',
    imageSrc: ringOnyxImg,
    imageAlt: 'Brushed sterling silver signet ring set with black onyx cabochon',
    fits: RING_FITS,
    defaultFit: RING_FITS[1],
  },
  {
    id: 'rings-2',
    slotNumber: '02',
    categorySlug: 'rings',
    categoryName: 'Rings',
    name: 'Smoky Quartz Vermeil Ring',
    stoneNote: 'Hammered Vermeil · Faceted Quartz',
    imageSrc: ringQuartzImg,
    imageAlt: 'Hammered warm gold ring set with oval smoky quartz',
    fits: RING_FITS,
    defaultFit: RING_FITS[1],
  },
  {
    id: 'rings-3',
    slotNumber: '03',
    categorySlug: 'rings',
    categoryName: 'Rings',
    name: 'Obsidian Shield Cabochon Ring',
    stoneNote: 'Satin Silver · Dome Onyx Cut',
    imageSrc: ringOnyxImg,
    imageAlt: 'Sculptural satin silver dome ring with black stone',
    fits: RING_FITS,
    defaultFit: RING_FITS[1],
  },
  {
    id: 'rings-4',
    slotNumber: '04',
    categorySlug: 'rings',
    categoryName: 'Rings',
    name: 'Earth Amber Quartz Band',
    stoneNote: 'Four-Prong Setting · Warm Gold',
    imageSrc: ringQuartzImg,
    imageAlt: 'Four-prong warm vermeil ring with smoky quartz oval stone',
    fits: RING_FITS,
    defaultFit: RING_FITS[1],
  },
  {
    id: 'rings-5',
    slotNumber: '05',
    categorySlug: 'rings',
    categoryName: 'Rings',
    name: 'Nocturne Onyx Temple Ring',
    stoneNote: 'Hand-Brushed Silver · Protection',
    imageSrc: ringOnyxImg,
    imageAlt: 'Hand-brushed silver ring with smooth black onyx',
    fits: RING_FITS,
    defaultFit: RING_FITS[1],
  },
  {
    id: 'rings-6',
    slotNumber: '06',
    categorySlug: 'rings',
    categoryName: 'Rings',
    name: 'Honey Quartz Solitaire Ring',
    stoneNote: 'Organic Hammered Band · Quartz',
    imageSrc: ringQuartzImg,
    imageAlt: 'Organic hammered band ring with faceted smoky quartz',
    fits: RING_FITS,
    defaultFit: RING_FITS[1],
  },
  {
    id: 'rings-7',
    slotNumber: '07',
    categorySlug: 'rings',
    categoryName: 'Rings',
    name: 'Midnight Monolith Signet Ring',
    stoneNote: 'Minimalist Bezel · Sterling',
    imageSrc: ringOnyxImg,
    imageAlt: 'Minimalist bezel black onyx sterling silver ring',
    fits: RING_FITS,
    defaultFit: RING_FITS[1],
  },
  {
    id: 'rings-8',
    slotNumber: '08',
    categorySlug: 'rings',
    categoryName: 'Rings',
    name: 'Golden Hour Quartz Ring',
    stoneNote: 'Warm Gold Vermeil · Stillness',
    imageSrc: ringQuartzImg,
    imageAlt: 'Golden Hour smoky quartz solitaire ring on travertine',
    fits: RING_FITS,
    defaultFit: RING_FITS[1],
  },
] as const;
