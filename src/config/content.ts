import { MEDIA } from './brand';

/**
 * Centralized editable content for the BECKZEO brand showcase.
 */

export const HERO_CONTENT = {
  eyebrow: 'BECKZEO • Premium Quality Apparel',
  headingLine1: 'BOLD CUTS.',
  headingLine2: 'REFINED LOOKS.',
  supportingLine: 'Premium Quality Apparel. Designed for Confidence.',
  primaryCtaLabel: 'EXPLORE COLLECTION',
  secondaryCtaLabel: 'FOLLOW OUR JOURNEY',
  image: MEDIA.heroEditorial,
  imageAlt:
    'BECKZEO editorial campaign featuring a male model in bold black tailored menswear',
} as const;

export const SIGNATURE_PRINT_CONTENT = {
  eyebrow: 'Signature Garment Identity',
  heading: 'UNMISTAKABLY BECKZEO.',
  description:
    'Featuring our signature uppercase serif BECKZEO mark placed prominently across the centre chest — balancing bold statement typography with refined everyday proportions.',
  image: MEDIA.officialTeeReference,
  imageAlt:
    'Close-up photograph of the BECKZEO oversized washed grey-ivory t-shirt featuring the serif BECKZEO chest print',
  caption: 'Reference Piece — Signature BECKZEO Chest Print Preview',
} as const;

export const BRAND_STORY_CONTENT = {
  eyebrow: 'Our Vision',
  heading: 'DESIGNED FOR CONFIDENCE.',
  description:
    "BECKZEO is a men's fashion brand bringing together bold cuts, refined looks and premium quality apparel. Our vision is to offer styles that help individuals express confidence through fashion.",
  image: MEDIA.storyAtelier,
  imageAlt:
    'Editorial portrait of a male model in a refined neutral coat representing BECKZEO confidence',
} as const;

export const FOUNDERS_CONTENT = {
  eyebrow: 'Leadership',
  heading: 'THE PEOPLE BEHIND BECKZEO.',
  subtitle: 'Connect directly with the creators building BECKZEO on Instagram.',
} as const;

export const COMING_SOON_CONTENT = {
  eyebrow: 'Phase I Showcase • Coming Soon',
  heading: 'THE NEXT CHAPTER OF BECKZEO.',
  description:
    'First-phase brand showcase. Join the early-access list to receive official release updates as BECKZEO prepares for launch.',
  ctaLabel: 'Join the early-access list',
  emailPlaceholder: 'Enter your email address',
  footnote: 'Brand showcase only — no products are currently listed for sale.',
} as const;

export const INSTAGRAM_CONTENT = {
  eyebrow: '@beckzeo_com',
  heading: 'FOLLOW THE BECKZEO JOURNEY.',
  ctaLabel: 'FOLLOW ON INSTAGRAM',
  gallery: [
    {
      id: 'ig-01',
      image: MEDIA.officialTeeReference,
      alt: 'BECKZEO signature chest-printed oversized t-shirt close-up',
      tag: 'Signature Tee Print',
    },
    {
      id: 'ig-02',
      image: MEDIA.collections.essentialTShirts,
      alt: 'BECKZEO Casual — clean ivory silhouette',
      tag: 'BECKZEO CASUAL',
    },
    {
      id: 'ig-03',
      image: MEDIA.collections.premiumShirts,
      alt: 'BECKZEO Luxe — tailored sand shirt look',
      tag: 'BECKZEO LUXE',
    },
    {
      id: 'ig-04',
      image: MEDIA.collections.streetwear,
      alt: 'BECKZEO Street — modern layered street silhouette',
      tag: 'BECKZEO STREET',
    },
    {
      id: 'ig-05',
      image: MEDIA.campaign.blackOutfits,
      alt: 'BECKZEO editorial black tailoring lookbook',
      tag: 'Bold Cuts',
    },
    {
      id: 'ig-06',
      image: MEDIA.campaign.neutralOutfits,
      alt: 'BECKZEO neutral palette styling preview',
      tag: 'Refined Looks',
    },
  ],
} as const;
