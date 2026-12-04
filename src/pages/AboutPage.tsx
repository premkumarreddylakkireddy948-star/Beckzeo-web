import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_CONFIG, MEDIA } from '../config/brand';
import { BRAND_STORY_CONTENT } from '../config/content';
import { FASHION_COLLECTIONS } from '../data/collections';
import { EditorialImage } from '../components/EditorialImage';
import { FoundersSection } from '../components/FoundersSection';
import { EarlyAccessSection } from '../components/EarlyAccessSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle(
    'About | BECKZEO',
    'DESIGNED FOR CONFIDENCE. BECKZEO brings together bold cuts, refined looks and premium quality apparel.',
  );

  return (
    <div className="pt-16 sm:pt-20">
      {/* Header */}
      <section className="bg-[#111111] py-14 text-[#F5F0E8] sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-5 flex items-center gap-3.5 sm:mb-6 sm:gap-4">
            <img
              src={MEDIA.officialLogo}
              alt="BECKZEO official logo"
              className="h-12 w-12 shrink-0 rounded-full border border-[#C59B4A]/50 bg-[#111111] object-cover sm:h-14 sm:w-14"
            />
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C59B4A] sm:text-[11px] sm:tracking-[0.34em]">
              About {BRAND_CONFIG.name} &bull; {BRAND_CONFIG.category}
            </p>
          </div>
          <h1 className="max-w-4xl font-display text-4xl font-normal leading-[1.03] tracking-[0.02em] sm:text-6xl md:text-7xl">
            {BRAND_STORY_CONTENT.heading}
          </h1>
        </div>
      </section>

      {/* Editorial Story Split */}
      <section className="bg-[#F5F0E8] py-16 text-[#111111] sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#111111]/10">
              <EditorialImage
                src={BRAND_STORY_CONTENT.image}
                alt={BRAND_STORY_CONTENT.imageAlt}
                priority
                containerClassName="h-full w-full"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-5 sm:space-y-6 lg:col-span-6">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#77736C] sm:text-[11px] sm:tracking-[0.3em]">
              Official Brand Slogan
            </p>
            <h2 className="font-display text-3xl font-normal leading-tight sm:text-4xl">
              {BRAND_CONFIG.slogan}
            </h2>

            <p className="text-sm leading-relaxed text-[#77736C] sm:text-base lg:text-lg">
              {BRAND_STORY_CONTENT.description}
            </p>

            <div className="border-l-2 border-[#C59B4A] bg-[#FFFFFF] px-4 py-4 sm:px-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] sm:tracking-[0.22em]">
                {BRAND_CONFIG.description} &bull; {BRAND_CONFIG.promise}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#77736C]">
                {BRAND_CONFIG.shippingNotice}
              </p>
            </div>

            <div className="pt-2">
              <Link
                to="/collection"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#111111] px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F0E8] transition-colors hover:bg-[#C59B4A] hover:text-[#111111] sm:w-auto"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Three Collections Summary */}
      <section className="border-t border-[#111111]/10 bg-[#FFFFFF] py-16 text-[#111111] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#77736C] sm:text-[11px] sm:tracking-[0.32em]">
              {BRAND_CONFIG.slogan}
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal sm:text-4xl lg:text-5xl">
              THE BECKZEO COLLECTIONS
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:gap-8 md:grid-cols-3">
            {FASHION_COLLECTIONS.map((col) => (
              <Link
                key={col.id}
                to={`/collection/${col.slug}`}
                className="group block border border-[#111111]/15 bg-[#F5F0E8]/45 p-6 transition-colors hover:border-[#C59B4A] hover:bg-[#F5F0E8] sm:p-8"
              >
                <div className="flex items-center justify-between text-xs font-medium tracking-[0.24em] text-[#77736C]">
                  <span>{col.number}</span>
                  <span>{col.categoryLabel}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl text-[#111111] sm:mt-5">{col.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#77736C]">
                  {col.description}
                </p>
                <span className="mt-5 inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#111111]">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FoundersSection />

      <EarlyAccessSection />
    </div>
  );
}
