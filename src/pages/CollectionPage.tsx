import { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { FASHION_COLLECTIONS } from '../data/collections';
import { PillarShowcase } from '../components/PillarShowcase';
import { EarlyAccessSection } from '../components/EarlyAccessSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function CollectionPage() {
  useDocumentTitle(
    'Collections | BECKZEO',
    'Explore BECKZEO Casual, BECKZEO Luxe, and BECKZEO Street. Premium Quality Apparel. Designed for Confidence.',
  );

  const [activeFilter, setActiveFilter] = useState<string>('all');

  const visibleCollections =
    activeFilter === 'all'
      ? FASHION_COLLECTIONS
      : FASHION_COLLECTIONS.filter((col) => col.slug === activeFilter);

  return (
    <div className="pt-16 sm:pt-20">
      {/* Page Header */}
      <section className="bg-[#111111] py-14 text-[#F5F0E8] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C59B4A] sm:text-[11px] sm:tracking-[0.32em]">
            {BRAND_CONFIG.phaseLabel}
          </p>
          <h1 className="mt-3 font-display text-4xl font-normal tracking-[0.02em] sm:mt-4 sm:text-5xl lg:text-6xl">
            {BRAND_CONFIG.slogan}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C9B99F]/90 sm:mt-5 sm:text-base">
            Explore BECKZEO Casual, BECKZEO Luxe, and BECKZEO Street. This is our first-phase brand
            showcase — looks displayed here are not listed for purchase.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#111111]/12 bg-[#F5F0E8] py-5 text-[#111111] sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div
            role="tablist"
            aria-label="Filter BECKZEO collections"
            className="flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`min-h-[44px] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors sm:tracking-[0.22em] ${
                activeFilter === 'all'
                  ? 'bg-[#111111] text-[#F5F0E8]'
                  : 'border border-[#111111]/20 bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
              }`}
            >
              All Collections ({FASHION_COLLECTIONS.length})
            </button>

            {FASHION_COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === col.slug}
                onClick={() => setActiveFilter(col.slug)}
                className={`min-h-[44px] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors sm:tracking-[0.22em] ${
                  activeFilter === col.slug
                    ? 'bg-[#111111] text-[#F5F0E8]'
                    : 'border border-[#111111]/20 bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
                }`}
              >
                {col.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {visibleCollections.map((col, idx) => (
        <PillarShowcase
          key={col.id}
          pillar={col}
          surface={idx % 2 === 0 ? 'ivory' : 'white'}
        />
      ))}

      <EarlyAccessSection />
    </div>
  );
}
