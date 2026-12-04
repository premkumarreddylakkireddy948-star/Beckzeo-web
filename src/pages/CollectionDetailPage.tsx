import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { FASHION_COLLECTIONS } from '../data/collections';
import { EditorialImage } from '../components/EditorialImage';
import { EarlyAccessSection } from '../components/EarlyAccessSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function CollectionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = FASHION_COLLECTIONS.findIndex((c) => c.slug === slug);
  const collection = currentIndex >= 0 ? FASHION_COLLECTIONS[currentIndex] : null;

  useDocumentTitle(
    collection ? `${collection.name} | BECKZEO` : 'Collection Not Found | BECKZEO',
    collection?.description,
  );

  if (!collection) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#F5F0E8] px-4 pt-16 text-center text-[#111111] sm:px-6 sm:pt-20">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#77736C]">Preview Unavailable</p>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl">Collection Not Found</h1>
        <Link
          to="/collection"
          className="mt-8 inline-flex min-h-[48px] items-center gap-2 border border-[#111111] px-6 py-3 text-xs uppercase tracking-[0.22em] hover:bg-[#111111] hover:text-[#F5F0E8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Collections</span>
        </Link>
      </div>
    );
  }

  const prevCollection =
    FASHION_COLLECTIONS[(currentIndex - 1 + FASHION_COLLECTIONS.length) % FASHION_COLLECTIONS.length];
  const nextCollection = FASHION_COLLECTIONS[(currentIndex + 1) % FASHION_COLLECTIONS.length];

  return (
    <div className="bg-[#F5F0E8] pt-16 text-[#111111] sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-20">
        <Link
          to="/collection"
          className="inline-flex min-h-[44px] items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#77736C] transition-colors hover:text-[#111111]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Collections</span>
        </Link>

        {/* Collection Intro Split */}
        <div className="mt-6 grid grid-cols-1 items-start gap-8 sm:mt-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#111111]/10">
              <EditorialImage
                src={collection.heroImage}
                alt={collection.heroImageAlt}
                priority
                containerClassName="h-full w-full"
                className={`h-full w-full object-cover ${collection.heroObjectPosition ?? 'object-top'}`}
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:py-4">
            <div className="inline-flex items-center gap-3 border border-[#C59B4A]/40 bg-[#FFFFFF] px-4 py-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#111111]">
                {collection.statusLabel}
              </span>
            </div>

            <p className="mt-5 text-xs uppercase tracking-[0.26em] text-[#77736C] sm:mt-6">
              Collection {collection.number} &bull; {collection.categoryLabel}
            </p>

            <h1 className="mt-2.5 font-display text-4xl font-normal tracking-[0.02em] text-[#111111] sm:mt-3 sm:text-5xl lg:text-6xl">
              {collection.name}
            </h1>

            <p className="mt-2.5 font-display text-xl italic text-[#77736C] sm:mt-3 sm:text-2xl">
              {collection.headline}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#77736C] sm:mt-6 sm:text-base lg:text-lg">
              {collection.description}
            </p>

            <div className="mt-8 space-y-6 border-t border-[#111111]/15 pt-7 sm:mt-10 sm:pt-8">
              <div>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#111111]">
                  Styling Direction
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#77736C]">
                  {collection.stylingDirection.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#C59B4A]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#111111]">
                  Color Palette
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {collection.palette.map((tone) => (
                    <span
                      key={tone}
                      className="border border-[#111111]/15 bg-[#FFFFFF] px-3 py-1.5 text-xs text-[#111111]"
                    >
                      {tone}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border border-[#C59B4A]/45 bg-[#FFFFFF] p-5 sm:mt-10 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#111111]">
                Phase I Showcase Only
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#77736C]">
                {BRAND_CONFIG.description} {BRAND_CONFIG.promise} {BRAND_CONFIG.shippingNotice}
              </p>
              <a
                href="#early-access"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#111111] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F0E8] transition-colors hover:bg-[#C59B4A] hover:text-[#111111] sm:w-auto"
              >
                <span>Join Early Access</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Lookbook Studies */}
        <div className="mt-16 border-t border-[#111111]/15 pt-12 sm:mt-20 sm:pt-16">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#77736C] sm:text-[11px]">
            Editorial Showcase
          </p>
          <h2 className="mt-2 font-display text-3xl text-[#111111] sm:text-4xl">
            {collection.name} IN FRAME
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
            {collection.looks.map((look) => (
              <article key={look.id} className="group">
                <div className="aspect-[3/4] overflow-hidden bg-[#111111]/10">
                  <EditorialImage
                    src={look.image}
                    alt={look.imageAlt}
                    containerClassName="h-full w-full"
                    className={`h-full w-full object-cover ${look.objectPosition ?? 'object-top'} transition-transform duration-700 group-hover:scale-[1.03]`}
                  />
                </div>
                <h3 className="mt-4 font-display text-2xl text-[#111111]">{look.label}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#77736C] sm:text-xs">
                  {look.caption}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Prev / Next Collection Navigation */}
        <div className="mt-16 flex flex-col gap-6 border-t border-[#111111]/15 pt-8 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to={`/collection/${prevCollection.slug}`}
            className="group flex min-h-[48px] items-center gap-3 text-left"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#77736C] transition-transform group-hover:-translate-x-1" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#77736C]">Previous</p>
              <p className="font-display text-xl text-[#111111]">{prevCollection.name}</p>
            </div>
          </Link>

          <Link
            to={`/collection/${nextCollection.slug}`}
            className="group flex min-h-[48px] items-center justify-end gap-3 text-right"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#77736C]">Next</p>
              <p className="font-display text-xl text-[#111111]">{nextCollection.name}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#77736C] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <EarlyAccessSection />
    </div>
  );
}
