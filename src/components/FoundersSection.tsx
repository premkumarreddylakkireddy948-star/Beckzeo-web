import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND_CONFIG, MEDIA } from '../config/brand';
import { FOUNDERS_CONTENT } from '../config/content';
import { useReveal } from '../hooks/useReveal';

export function FoundersSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="founders"
      className="border-t border-[#111111]/12 bg-[#F5F0E8] py-24 text-[#111111] sm:py-32"
    >
      <div
        ref={ref}
        className={`reveal-up mx-auto max-w-7xl px-6 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 border-b border-[#111111]/15 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#77736C]">
              {FOUNDERS_CONTENT.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-normal tracking-[0.02em] text-[#111111] sm:text-5xl">
              {FOUNDERS_CONTENT.heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#77736C]">
            {FOUNDERS_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {BRAND_CONFIG.founders.map((founder, index) => (
            <a
              key={founder.handle}
              href={founder.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between border border-[#111111]/15 bg-[#FFFFFF] p-8 transition-all duration-300 hover:border-[#C59B4A] hover:shadow-lg sm:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={MEDIA.officialLogo}
                    alt="BECKZEO official crest"
                    className="h-14 w-14 rounded-full border border-[#C59B4A]/50 bg-[#111111] object-cover"
                  />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#77736C]">
                      0{index + 1} &bull; {founder.role}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-medium tracking-wide text-[#111111] transition-colors group-hover:text-[#C59B4A]">
                      {founder.handle}
                    </h3>
                  </div>
                </div>

                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#111111]/15 text-[#111111] transition-colors group-hover:border-[#C59B4A] group-hover:bg-[#111111] group-hover:text-[#F5F0E8]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#111111]/10 pt-5 text-xs uppercase tracking-[0.22em] text-[#77736C]">
                <span className="inline-flex items-center gap-2 text-[#111111]">
                  <Instagram className="h-4 w-4 text-[#C59B4A]" strokeWidth={1.6} />
                  <span>View Instagram Profile</span>
                </span>
                <span>{BRAND_CONFIG.name}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
