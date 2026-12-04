import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Package } from 'lucide-react';
import { BRAND_CONFIG, MEDIA } from '../config/brand';
import {
  BRAND_STORY_CONTENT,
  HERO_CONTENT,
  INSTAGRAM_CONTENT,
  SIGNATURE_PRINT_CONTENT,
} from '../config/content';
import { FASHION_COLLECTIONS } from '../data/collections';
import { EarlyAccessSection } from '../components/EarlyAccessSection';
import { EditorialImage } from '../components/EditorialImage';
import { FoundersSection } from '../components/FoundersSection';
import { InstagramAction } from '../components/InstagramAction';
import { PillarShowcase } from '../components/PillarShowcase';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReveal } from '../hooks/useReveal';

export function HomePage() {
  useDocumentTitle(
    'BECKZEO — Bold Cuts. Refined Looks. | Premium Quality Apparel',
    'BECKZEO — Bold Cuts. Refined Looks. Premium Quality Apparel. Designed for Confidence. Explore BECKZEO Casual, BECKZEO Luxe, and BECKZEO Street.',
  );

  const signatureReveal = useReveal();
  const pillarsIndexReveal = useReveal();
  const storyReveal = useReveal();
  const igReveal = useReveal();

  return (
    <div>
      {/* 1. FULL-SCREEN EDITORIAL HERO */}
      <section className="relative flex min-h-[92svh] w-full items-end overflow-hidden bg-[#111111] pt-20 text-[#F5F0E8] sm:min-h-screen sm:pt-24">
        <div className="absolute inset-0">
          <EditorialImage
            src={HERO_CONTENT.image}
            alt={HERO_CONTENT.imageAlt}
            priority
            containerClassName="h-full w-full"
            className="h-full w-full object-cover object-top sm:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/65 to-[#111111]/25 sm:bg-gradient-to-r sm:from-[#111111]/92 sm:via-[#111111]/60 sm:to-[#111111]/20"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/45"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-10 lg:pb-24">
          <div className="max-w-3xl">
            <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6 sm:gap-4">
              <img
                src={MEDIA.officialLogo}
                alt="BECKZEO Official Emblem"
                className="h-12 w-12 shrink-0 rounded-full border border-[#C59B4A]/60 bg-[#111111] object-cover shadow-lg sm:h-16 sm:w-16"
              />
              <p className="border border-[#C59B4A]/40 bg-[#111111]/75 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.2em] text-[#C59B4A] backdrop-blur-xs sm:px-4 sm:text-[10px] sm:tracking-[0.28em]">
                {HERO_CONTENT.eyebrow}
              </p>
            </div>

            <h1 className="font-display text-[2.4rem] font-normal leading-[0.98] tracking-[0.02em] text-[#FFFFFF] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              <span className="block">{HERO_CONTENT.headingLine1}</span>
              <span className="block text-[#C9B99F]">{HERO_CONTENT.headingLine2}</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F5F0E8]/90 sm:mt-6 sm:text-lg">
              {HERO_CONTENT.supportingLine}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#collections"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#F5F0E8] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#111111] transition-colors duration-300 hover:bg-[#C59B4A] sm:w-auto sm:px-7 sm:py-4 sm:tracking-[0.24em]"
              >
                <span>{HERO_CONTENT.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#journey"
                className="inline-flex min-h-[48px] w-full items-center justify-center border border-[#C59B4A]/60 bg-[#111111]/55 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F5F0E8] backdrop-blur-xs transition-colors duration-300 hover:border-[#C59B4A] hover:text-[#C59B4A] sm:w-auto sm:px-7 sm:py-4 sm:tracking-[0.24em]"
              >
                {HERO_CONTENT.secondaryCtaLabel}
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5 text-[10px] uppercase tracking-[0.18em] text-[#C9B99F] sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:pt-6 sm:text-[11px] sm:tracking-[0.24em]">
            <span className="inline-flex items-start gap-2 sm:items-center">
              <Package className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B4A] sm:mt-0" />
              <span>{BRAND_CONFIG.shippingNotice}</span>
            </span>
            <a
              href="#collections"
              className="hidden items-center gap-2 text-[#F5F0E8]/80 transition-colors hover:text-[#C59B4A] sm:inline-flex"
            >
              <span>Explore Collections</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE GARMENT CLOSE-UP (ACTUAL UPLOADED BECKZEO TEE + OFFICIAL LOGO) */}
      <section className="bg-[#FFFFFF] py-14 text-[#111111] sm:py-20 lg:py-28">
        <div
          ref={signatureReveal.ref}
          className={`reveal-up mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 ${
            signatureReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F0E8]">
              <EditorialImage
                src={SIGNATURE_PRINT_CONTENT.image}
                alt={SIGNATURE_PRINT_CONTENT.imageAlt}
                containerClassName="h-full w-full"
                className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute bottom-3 left-3 right-3 border border-[#C59B4A]/45 bg-[#111111]/85 px-3.5 py-2 backdrop-blur-xs sm:bottom-4 sm:left-4 sm:right-auto sm:px-4">
                <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#F5F0E8] sm:text-[10px] sm:tracking-[0.24em]">
                  {SIGNATURE_PRINT_CONTENT.caption}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 sm:space-y-6 lg:col-span-6">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <img
                src={MEDIA.officialLogo}
                alt="BECKZEO official golden wing logo"
                className="h-14 w-14 shrink-0 rounded-full border border-[#C59B4A]/50 bg-[#111111] object-cover sm:h-16 sm:w-16"
              />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#77736C] sm:text-[11px] sm:tracking-[0.28em]">
                  {SIGNATURE_PRINT_CONTENT.eyebrow}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#C59B4A]">
                  {BRAND_CONFIG.instagramHandle}
                </p>
              </div>
            </div>

            <h2 className="font-display text-3xl font-normal leading-[1.06] tracking-[0.02em] text-[#111111] sm:text-4xl lg:text-5xl">
              {SIGNATURE_PRINT_CONTENT.heading}
            </h2>

            <p className="text-sm leading-relaxed text-[#77736C] sm:text-base lg:text-lg">
              {SIGNATURE_PRINT_CONTENT.description}
            </p>

            <div className="border-l-2 border-[#C59B4A] bg-[#F5F0E8]/70 px-4 py-3.5 sm:px-5 sm:py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#111111]">
                {BRAND_CONFIG.slogan}
              </p>
              <p className="mt-1 text-sm text-[#77736C]">
                {BRAND_CONFIG.description} {BRAND_CONFIG.promise}
              </p>
            </div>

            <div className="pt-1">
              <Link
                to="/collection/casual"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#111111] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F0E8] transition-colors duration-300 hover:bg-[#C59B4A] hover:text-[#111111] sm:w-auto sm:px-7 sm:py-4"
              >
                <span>Preview BECKZEO Casual</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE COLLECTION OVERVIEW BAR */}
      <section id="collections" className="bg-[#111111] py-14 text-[#F5F0E8] sm:py-20">
        <div
          ref={pillarsIndexReveal.ref}
          className={`reveal-up mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 ${
            pillarsIndexReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-7 sm:pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C59B4A] sm:text-[11px] sm:tracking-[0.32em]">
                {BRAND_CONFIG.slogan}
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-wide text-[#FFFFFF] sm:text-4xl">
                THE BECKZEO COLLECTIONS
              </h2>
            </div>
            <Link
              to="/collection"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C9B99F] transition-colors hover:text-[#FFFFFF]"
            >
              <span>View Collection Showcase</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3">
            {FASHION_COLLECTIONS.map((col) => (
              <a
                key={col.id}
                href={`#collection-${col.slug}`}
                className="group block border border-white/15 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-[#C59B4A]/70 hover:bg-white/[0.04] sm:p-6"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#C59B4A] sm:text-[11px] sm:tracking-[0.28em]">
                  <span>{col.number}</span>
                  <span className="text-[#C9B99F]">{col.categoryLabel}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-normal text-[#FFFFFF] transition-colors group-hover:text-[#C59B4A] sm:mt-4">
                  {col.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77736C]">
                  {col.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THREE COLLECTION SECTIONS (CASUAL, LUXE, STREET) */}
      <PillarShowcase pillar={FASHION_COLLECTIONS[0]} surface="ivory" />
      <PillarShowcase pillar={FASHION_COLLECTIONS[1]} surface="white" />
      <PillarShowcase pillar={FASHION_COLLECTIONS[2]} surface="ivory" />

      {/* 5. BRAND STORY SECTION */}
      <section
        id="story"
        className="border-t border-[#111111]/12 bg-[#FFFFFF] py-16 text-[#111111] sm:py-24 lg:py-32"
      >
        <div
          ref={storyReveal.ref}
          className={`reveal-up mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 ${
            storyReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F0E8]">
              <EditorialImage
                src={BRAND_STORY_CONTENT.image}
                alt={BRAND_STORY_CONTENT.imageAlt}
                containerClassName="h-full w-full"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#77736C] sm:text-[11px] sm:tracking-[0.32em]">
              {BRAND_STORY_CONTENT.eyebrow}
            </p>

            <h2 className="mt-3 font-display text-3xl font-normal leading-[1.06] tracking-[0.02em] text-[#111111] sm:mt-4 sm:text-5xl md:text-6xl">
              {BRAND_STORY_CONTENT.heading}
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-[#77736C] sm:mt-8 sm:text-base lg:text-lg">
              {BRAND_STORY_CONTENT.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#111111]/15 py-5 sm:mt-10 sm:grid-cols-3 sm:gap-6 sm:py-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#77736C]">Slogan</p>
                <p className="mt-1 text-sm font-medium text-[#111111]">Bold Cuts</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#77736C]">Standard</p>
                <p className="mt-1 text-sm font-medium text-[#111111]">Refined Looks</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#77736C]">Promise</p>
                <p className="mt-1 text-sm font-medium text-[#111111]">Confidence</p>
              </div>
            </div>

            <div className="mt-8 sm:mt-10">
              <Link
                to="/about"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 border border-[#111111] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#111111] transition-colors duration-300 hover:bg-[#111111] hover:text-[#F5F0E8] sm:w-auto sm:px-7 sm:py-4"
              >
                <span>About BECKZEO</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOUNDERS SECTION */}
      <FoundersSection />

      {/* 7. EARLY ACCESS / SHOWCASE NOTICE SECTION */}
      <EarlyAccessSection />

      {/* 8. INSTAGRAM JOURNEY SECTION */}
      <section id="journey" className="bg-[#FFFFFF] py-16 text-[#111111] sm:py-24 lg:py-32">
        <div
          ref={igReveal.ref}
          className={`reveal-up mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 ${
            igReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C59B4A] sm:text-[11px] sm:tracking-[0.32em]">
                {INSTAGRAM_CONTENT.eyebrow}
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-normal tracking-[0.02em] text-[#111111] sm:mt-3 sm:text-4xl lg:text-5xl">
                {INSTAGRAM_CONTENT.heading}
              </h2>
            </div>

            <InstagramAction
              variant="button"
              label={INSTAGRAM_CONTENT.ctaLabel}
              className="group inline-flex min-h-[48px] w-full items-center justify-center border border-[#111111] bg-[#111111] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F0E8] transition-colors duration-300 hover:border-[#C59B4A] hover:bg-[#C59B4A] hover:text-[#111111] sm:w-auto"
            />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {INSTAGRAM_CONTENT.gallery.map((item) => (
              <a
                key={item.id}
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.tag} — View ${BRAND_CONFIG.instagramHandle} on Instagram`}
                className="group relative aspect-[3/4] overflow-hidden bg-[#F5F0E8]"
              >
                <EditorialImage
                  src={item.image}
                  alt={item.alt}
                  containerClassName="h-full w-full"
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent p-3 opacity-100 transition-all duration-300 lg:bg-[#111111]/0 lg:from-transparent lg:opacity-0 lg:group-hover:bg-[#111111]/55 lg:group-hover:opacity-100">
                  <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#F5F0E8] sm:tracking-[0.22em]">
                    {item.tag}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
