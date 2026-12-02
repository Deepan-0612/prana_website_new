/**
 * Centralized PRANA brand asset registry referencing the official uploaded
 * brand mark and SVG wordmark directly without modification or conversion.
 */
export const PRANA_BRAND_ASSETS = {
  brandName: 'PRANA',
  lotusLogoSrc: './assets/aistudio/mark-dark_90991fa2.png',
  lotusLogoAlt: 'PRANA lotus emblem',
  lotusLogoAspectRatio: '708 / 444',
  wordmarkSrc: './assets/aistudio/wordmark_e7614204.svg',
  wordmarkAlt: 'PRANA',
  heroBackgroundSrc: './assets/aistudio/prana_background_57270187.jpeg',
  heroBackgroundAlt:
    'Natural stone beaded bracelet resting on sun-warmed driftwood beside the ocean',
} as const;

export type CategorySlug = 'all' | 'bracelets' | 'chains' | 'rings';

export interface CategoryDefinition {
  slug: Exclude<CategorySlug, 'all'>;
  name: string;
  editorialIndex: string;
  summary: string;
  reservedSlots: number;
}

export const PRANA_CATEGORIES: readonly CategoryDefinition[] = [
  {
    slug: 'bracelets',
    name: 'Bracelets',
    editorialIndex: '01',
    summary:
      'Natural stone compositions shaped for quiet daily wear and personal intention.',
    reservedSlots: 8,
  },
  {
    slug: 'chains',
    name: 'Chains',
    editorialIndex: '02',
    summary:
      'Refined silhouettes designed to rest effortlessly close to the heart.',
    reservedSlots: 8,
  },
  {
    slug: 'rings',
    name: 'Rings',
    editorialIndex: '03',
    summary:
      'Sculptural forms anchored by individual stone character and balanced proportion.',
    reservedSlots: 8,
  },
] as const;
