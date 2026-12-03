# BECKZEO — Brand Showcase

Official creative direction website for **BECKZEO** (`WEAR YOUR ATTITUDE.`) — Modern Men's Fashion, built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **React Router**, and **Lucide React**.

> **Phase I Showcase Only**: Introduces BECKZEO and its three fashion pillars without e-commerce checkout or inventory claims.

## Three Fashion Pillars

1. **BECKZEO ESSENTIALS** — Everyday casual fashion, premium basics, comfortable outfits.
2. **BECKZEO SIGNATURE** — Sophisticated outfits, refined shirts, tailored silhouettes and elegant styling.
3. **BECKZEO STREET** — Oversized fits, modern streetwear, baggy trousers, hoodies and contemporary styling.

## Easy Content & Photography Updates

- **Text & Editorial Copy**: [src/config/content.ts](src/config/content.ts) and [src/data/collections.ts](src/data/collections.ts)
- **Brand, Social & Form Endpoints**: [src/config/brand.ts](src/config/brand.ts) and `.env` (see `.env.example`)
- **Images**: `public/images/` mapped in `MEDIA` inside `src/config/brand.ts`

## Installation & Local Development

```bash
npm install
npm run dev
```

To allow viewing on mobile devices connected to the same Wi-Fi network:

```bash
npm run dev -- --host 0.0.0.0
```

## Production Build & Deployment

```bash
npm run lint
npm run build
```

Deploy the generated `dist/` directory to **Vercel**, **Netlify**, or **Cloudflare Pages** (SPA rewrites are preconfigured in `vercel.json` and `public/_redirects`) for a permanent public HTTPS URL accessible on any mobile or laptop.
