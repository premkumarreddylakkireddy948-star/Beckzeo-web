import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND_CONFIG, MEDIA } from '../config/brand';
import { FOUNDERS_CONTENT } from '../config/content';
import { useReveal } from '../hooks/useReveal';

export function FoundersSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="founders"
      className="border-t border-[#111111]/12 bg-[#F5F0E8] py-16 text-[#111111] sm:py-24 lg:py-32"
    >
      <div
        ref={ref}
        className={`reveal-up mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#111111]/15 pb-8 sm:gap-6 sm:pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#77736C] sm:text-[11px] sm:tracking-[0.32em]">
              {FOUNDERS_CONTENT.eyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-normal tracking-[0.02em] text-[#111111] sm:mt-3 sm:text-4xl lg:text-5xl">
              {FOUNDERS_CONTENT.heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#77736C]">
            {FOUNDERS_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2">
          {BRAND_CONFIG.founders.map((founder, index) => (
            <a
              key={founder.handle}
              href={founder.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between border border-[#111111]/15 bg-[#FFFFFF] p-5 transition-all duration-300 hover:border-[#C59B4A] hover:shadow-lg sm:p-8 lg:p-10"
            >
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                  <img
                    src={MEDIA.officialLogo}
                    alt="BECKZEO official crest"
                    className="h-12 w-12 shrink-0 rounded-full border border-[#C59B4A]/50 bg-[#111111] object-cover sm:h-14 sm:w-14"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#77736C] sm:tracking-[0.28em]">
                      0{index + 1} &bull; {founder.role}
                    </p>
                    <h3 className="mt-1 break-all font-display text-2xl font-medium tracking-wide text-[#111111] transition-colors group-hover:text-[#C59B4A] sm:break-normal sm:text-3xl">
                      {founder.handle}
                    </h3>
                  </div>
                </div>

                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#111111]/15 text-[#111111] transition-colors group-hover:border-[#C59B4A] group-hover:bg-[#111111] group-hover:text-[#F5F0E8]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-6 flex min-h-[44px] flex-wrap items-center justify-between gap-2 border-t border-[#111111]/10 pt-4 text-xs uppercase tracking-[0.18em] text-[#77736C] sm:mt-8 sm:pt-5 sm:tracking-[0.22em]">
                <span className="inline-flex items-center gap-2 text-[#111111]">
                  <Instagram className="h-4 w-4 shrink-0 text-[#C59B4A]" strokeWidth={1.6} />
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
