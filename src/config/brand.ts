/**
 * Centralized official brand configuration for BECKZEO (Phase I Brand Showcase).
 *
 * Uses verified official Instagram details and uploaded brand assets.
 */

const normalizeEnv = (value: string | undefined): string => value?.trim() ?? '';

export interface FounderProfile {
  handle: string;
  instagramUrl: string;
  role: string;
}

export const BRAND_CONFIG = {
  name: 'BECKZEO',
  slogan: 'BOLD CUTS. REFINED LOOKS.',
  description: 'Premium Quality Apparel.',
  promise: 'Designed for Confidence.',
  category: "Men's Fashion",
  phaseLabel: 'PHASE I — BRAND SHOWCASE',
  copyrightYear: new Date().getFullYear(),

  /**
   * Official Instagram handle & URL (overridable via VITE_INSTAGRAM_URL).
   */
  instagramHandle: '@beckzeo_com',
  instagramUrl:
    normalizeEnv(import.meta.env.VITE_INSTAGRAM_URL) ||
    'https://www.instagram.com/beckzeo_com/',

  /**
   * Verified founders (no invented bios or generated portraits).
   */
  founders: [
    {
      handle: '@musthu_o9r',
      instagramUrl: 'https://www.instagram.com/musthu_o9r/',
      role: 'Co-Founder',
    },
    {
      handle: '@mr_alpha_one_',
      instagramUrl: 'https://www.instagram.com/mr_alpha_one_/',
      role: 'Co-Founder',
    },
  ] as FounderProfile[],

  /**
   * General shipping announcement (delivery regions & timelines remain unconfirmed until launch).
   */
  shippingNotice:
    'Shipping available — delivery coverage, regions, and timelines will be confirmed prior to launch.',

  /**
   * Configurable contact email address.
   */
  contactEmail: normalizeEnv(import.meta.env.VITE_CONTACT_EMAIL),
  contactEmailPlaceholder: 'contact@beckzeo-brand.placeholder',

  /**
   * Optional backend endpoints for form submissions.
   */
  waitlistEndpoint: normalizeEnv(import.meta.env.VITE_WAITLIST_ENDPOINT),
  contactEndpoint: normalizeEnv(import.meta.env.VITE_CONTACT_ENDPOINT),
} as const;

export const MEDIA = {
  officialLogo: '/images/beckzeo-logo.png',
  officialTeeReference: '/images/beckzeo-tee-reference.jpg',
  streetBrandedTee: '/images/beckzeo-street-tee.jpg',
  heroEditorial: '/images/hero-editorial.jpg',
  storyAtelier: '/images/story-atelier.jpg',
  collections: {
    essentialTShirts: '/images/collection-tshirts.jpg',
    premiumShirts: '/images/collection-shirts.jpg',
    everydayDenim: '/images/collection-denim.jpg',
    modernTrousers: '/images/collection-trousers.jpg',
    streetwear: '/images/collection-streetwear.jpg',
    outerwear: '/images/collection-outerwear.jpg',
  },
  campaign: {
    blackOutfits: '/images/campaign-black.jpg',
    neutralOutfits: '/images/campaign-neutral.jpg',
    minimalStreetwear: '/images/campaign-street.jpg',
    premiumCasual: '/images/campaign-casual.jpg',
  },
} as const;
