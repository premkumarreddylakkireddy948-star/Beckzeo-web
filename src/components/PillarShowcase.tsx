import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { FashionCollection } from '../data/collections';
import { EditorialImage } from './EditorialImage';
import { useReveal } from '../hooks/useReveal';

interface PillarShowcaseProps {
  pillar: FashionCollection;
  surface?: 'ivory' | 'white';
}

export function PillarShowcase({ pillar, surface = 'ivory' }: PillarShowcaseProps) {
  const { ref, isVisible } = useReveal(0.1);
  const bgClass = surface === 'ivory' ? 'bg-[#F5F0E8]' : 'bg-[#FFFFFF]';

  return (
    <section
      id={`collection-${pillar.slug}`}
      className={`${bgClass} border-t border-[#111111]/12 py-20 text-[#111111] sm:py-28`}
    >
      <div
        ref={ref}
        className={`reveal-up mx-auto max-w-7xl px-6 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Unified Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#111111]/15 pb-10 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#77736C]">
              <span>Collection {pillar.number}</span>
              <span aria-hidden="true">&bull;</span>
              <span>{pillar.categoryLabel}</span>
            </div>
            <h2 className="font-display text-4xl font-normal tracking-[0.02em] text-[#111111] sm:text-5xl">
              {pillar.name}
            </h2>
          </div>

          <div className="max-w-md space-y-4">
            <p className="text-sm leading-relaxed text-[#77736C] sm:text-base">
              {pillar.description}
            </p>
            <Link
              to={`/collection/${pillar.slug}`}
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#111111] transition-colors hover:text-[#C59B4A]"
            >
              <span>Explore {pillar.name}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Unified 3-Look Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {pillar.looks.map((look, index) => (
            <Link
              key={look.id}
              to={`/collection/${pillar.slug}`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <article className="flex flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#111111]/10">
                  <EditorialImage
                    src={look.image}
                    alt={look.imageAlt}
                    containerClassName="h-full w-full"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80"
                  />

                  <div className="absolute left-4 top-4 border border-[#C59B4A]/35 bg-[#111111]/80 px-3 py-1 backdrop-blur-xs">
                    <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#F5F0E8]">
                      Showcase Preview
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#F5F0E8]">
                    <span className="text-[11px] uppercase tracking-[0.26em] text-[#C9B99F]">
                      {pillar.number}.0{index + 1}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#111111]/50 text-[#F5F0E8] transition-all duration-300 group-hover:border-[#C59B4A] group-hover:bg-[#F5F0E8] group-hover:text-[#111111]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="mt-5 border-b border-[#111111]/12 pb-4">
                  <h3 className="font-display text-2xl font-normal tracking-wide text-[#111111] transition-colors group-hover:text-[#77736C]">
                    {look.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#77736C]">
                    {look.caption}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
