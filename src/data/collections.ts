import { MEDIA } from '../config/brand';

export interface CollectionLook {
  id: string;
  label: string;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface FashionCollection {
  id: string;
  slug: 'casual' | 'luxe' | 'street';
  number: string;
  name: string;
  categoryLabel: string;
  headline: string;
  description: string;
  stylingDirection: string[];
  palette: string[];
  statusLabel: string;
  heroImage: string;
  heroImageAlt: string;
  heroObjectPosition?: string;
  looks: CollectionLook[];
}

/**
 * Three official BECKZEO collection lines:
 * 1. BECKZEO CASUAL
 * 2. BECKZEO LUXE
 * 3. BECKZEO STREET
 *
 * Strictly reflects verified brand positioning without unverified manufacturing,
 * fabric composition, sustainability, pricing, or inventory claims.
 */
export const FASHION_COLLECTIONS: FashionCollection[] = [
  {
    id: 'casual',
    slug: 'casual',
    number: '01',
    name: 'BECKZEO CASUAL',
    categoryLabel: 'Everyday Casual',
    headline: 'Effortless Proportions, Confident Daily Wear.',
    description:
      'Clean everyday silhouettes highlighted by the signature BECKZEO chest print, relaxed fits, and versatile monochrome and neutral tones.',
    stylingDirection: [
      'Signature centre-chest serif BECKZEO tee styling',
      'Clean everyday denim and relaxed daily silhouettes',
      'Balanced proportions designed for comfort and confidence',
    ],
    palette: ['Ivory #F5F0E8', 'Black #111111', 'Muted Beige #C9B99F'],
    statusLabel: 'Phase I Showcase — Coming Soon',
    heroImage: MEDIA.officialTeeReference,
    heroImageAlt:
      'Close-up of BECKZEO Casual oversized washed grey-ivory t-shirt with serif BECKZEO chest print',
    heroObjectPosition: 'object-[50%_18%]',
    looks: [
      {
        id: 'cas-01',
        label: 'Signature Chest-Print Tee',
        caption: 'Prominent serif BECKZEO wordmark across the centre chest on an easy, relaxed silhouette.',
        image: MEDIA.officialTeeReference,
        imageAlt:
          'Close-up photograph showing the BECKZEO uppercase serif logo printed across the chest of a washed grey-ivory t-shirt',
        objectPosition: 'object-[50%_18%]',
      },
      {
        id: 'cas-02',
        label: 'Minimal Ivory Basics',
        caption: 'Clean lines and neutral styling built for effortless day-to-night rotation.',
        image: MEDIA.collections.essentialTShirts,
        imageAlt:
          'Male model in clean ivory casual t-shirt and tailored dark trousers',
        objectPosition: 'object-top',
      },
      {
        id: 'cas-03',
        label: 'Refined Casual Layering',
        caption: 'Muted beige and charcoal tones paired for understated daily confidence.',
        image: MEDIA.campaign.premiumCasual,
        imageAlt:
          'Male model wearing an ivory relaxed camp-collar casual outfit with dark trousers',
        objectPosition: 'object-top',
      },
    ],
  },
  {
    id: 'luxe',
    slug: 'luxe',
    number: '02',
    name: 'BECKZEO LUXE',
    categoryLabel: 'Luxury-Inspired',
    headline: 'Bold Cuts, Tailored Poise.',
    description:
      'Sophisticated looks built around sharp cuts, tailored silhouettes, refined shirting, and structured outerwear.',
    stylingDirection: [
      'Structured outerwear and refined tailored collars',
      'Sharp trouser cuts with clean visual lines',
      'Elevated black, ivory, muted beige, and subtle gold accents',
    ],
    palette: ['Black #111111', 'Muted Beige #C9B99F', 'Gold Accent #C59B4A'],
    statusLabel: 'Phase I Showcase — Coming Soon',
    heroImage: MEDIA.collections.premiumShirts,
    heroImageAlt:
      'Male model dressed in refined beige shirting and dark tailored trousers from BECKZEO Luxe',
    looks: [
      {
        id: 'lux-01',
        label: 'Refined Shirting',
        caption: 'Clean-lined neutral shirting with sharp drape and understated poise.',
        image: MEDIA.collections.premiumShirts,
        imageAlt:
          'Male model in a refined beige tailored button-down shirt in sunlit architecture',
      },
      {
        id: 'lux-02',
        label: 'Tailored Trousers',
        caption: 'Bold pleated cuts styled for clean structure and effortless presence.',
        image: MEDIA.collections.modernTrousers,
        imageAlt:
          'Male model wearing tailored pleated neutral trousers and black knit styling',
      },
      {
        id: 'lux-03',
        label: 'Structured Outerwear',
        caption: 'Sharp matte-black layering designed to anchor an elevated look.',
        image: MEDIA.collections.outerwear,
        imageAlt:
          'Male model in matte-black structured outerwear layered over ivory',
      },
    ],
  },
  {
    id: 'street',
    slug: 'street',
    number: '03',
    name: 'BECKZEO STREET',
    categoryLabel: 'Modern Streetwear',
    headline: 'Contemporary Attitude in Motion.',
    description:
      'Modern streetwear featuring oversized silhouettes, wide-leg trousers, layered hoodies, and unapologetic urban presence.',
    stylingDirection: [
      'Oversized silhouettes with bold streetwear proportions',
      'Wide-leg trousers and clean monochromatic layering',
      'Contemporary styling rooted in black, grey, and muted beige',
    ],
    palette: ['Black #111111', 'Subtle Grey #77736C', 'Ivory #F5F0E8'],
    statusLabel: 'Phase I Showcase — Coming Soon',
    heroImage: MEDIA.streetBrandedTee,
    heroImageAlt:
      'Male model styled in an oversized black BECKZEO chest-printed tee and wide-leg charcoal trousers from BECKZEO Street',
    heroObjectPosition: 'object-[50%_18%]',
    looks: [
      {
        id: 'str-01',
        label: 'BECKZEO Oversized Tee',
        caption: 'Matte-black oversized fit featuring the serif BECKZEO mark across the centre chest.',
        image: MEDIA.streetBrandedTee,
        imageAlt:
          'Male model wearing an oversized matte-black tee with white serif BECKZEO chest print and wide-leg charcoal trousers',
        objectPosition: 'object-[50%_18%]',
      },
      {
        id: 'str-02',
        label: 'Layered Street Silhouettes',
        caption: 'Oversized charcoal layering paired with neutral outerwear for city movement.',
        image: MEDIA.collections.streetwear,
        imageAlt:
          'Male model wearing a dark hoodie layered under a muted beige coat on concrete steps',
      },
      {
        id: 'str-03',
        label: 'Oversized & Wide Cuts',
        caption: 'Boxy proportions and relaxed wide trousers stripped of visual clutter.',
        image: MEDIA.campaign.minimalStreetwear,
        imageAlt:
          'Male model seated on concrete in boxy charcoal jacket and wide black trousers',
      },
    ],
  },
];
