import { Link } from 'react-router-dom';
import { BeckzeoLogo } from './BeckzeoLogo';
import { InstagramAction } from './InstagramAction';
import { BRAND_CONFIG } from '../config/brand';
import { FASHION_COLLECTIONS } from '../data/collections';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111111] text-[#F5F0E8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-4 lg:space-y-5">
            <BeckzeoLogo variant="light" size="lg" />
            <p className="text-xs uppercase tracking-[0.28em] text-[#C59B4A]">
              {BRAND_CONFIG.slogan}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#C9B99F]/85">
              {BRAND_CONFIG.description} {BRAND_CONFIG.promise}
            </p>
            <p className="max-w-sm border-l border-[#C59B4A]/45 pl-3 text-xs leading-relaxed text-[#77736C]">
              {BRAND_CONFIG.shippingNotice}
            </p>
          </div>

          {/* Three Collections Column */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C59B4A]">
              Collections
            </h2>
            <ul className="mt-4 space-y-1 text-sm sm:mt-5">
              {FASHION_COLLECTIONS.map((col) => (
                <li key={col.id}>
                  <Link
                    to={`/collection/${col.slug}`}
                    className="inline-flex min-h-[40px] items-center text-[#F5F0E8]/80 transition-colors hover:text-[#FFFFFF]"
                  >
                    {col.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C59B4A]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-1 text-sm sm:mt-5">
              <li>
                <Link
                  to="/"
                  className="inline-flex min-h-[40px] items-center text-[#F5F0E8]/80 transition-colors hover:text-[#FFFFFF]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/collection"
                  className="inline-flex min-h-[40px] items-center text-[#F5F0E8]/80 transition-colors hover:text-[#FFFFFF]"
                >
                  Collection
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-flex min-h-[40px] items-center text-[#F5F0E8]/80 transition-colors hover:text-[#FFFFFF]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[40px] items-center text-[#F5F0E8]/80 transition-colors hover:text-[#FFFFFF]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Legal Column */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C59B4A]">
              Connect &amp; Legal
            </h2>
            <ul className="mt-4 space-y-1 text-sm sm:mt-5">
              <li>
                <InstagramAction
                  variant="text"
                  label={`Instagram (${BRAND_CONFIG.instagramHandle})`}
                  className="inline-flex min-h-[40px] items-center text-[#F5F0E8]/80 transition-colors hover:text-[#C59B4A]"
                />
              </li>
              {BRAND_CONFIG.founders.map((founder) => (
                <li key={founder.handle}>
                  <a
                    href={founder.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center text-xs text-[#77736C] transition-colors hover:text-[#C9B99F]"
                  >
                    Founder: {founder.handle}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/privacy-policy"
                  className="inline-flex min-h-[40px] items-center text-[#F5F0E8]/80 transition-colors hover:text-[#FFFFFF]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="inline-flex min-h-[40px] items-center text-[#F5F0E8]/80 transition-colors hover:text-[#FFFFFF]"
                >
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-[#77736C] sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em] sm:tracking-[0.22em]">
            Phase I Brand Showcase &mdash; No Online Store Active
          </p>
        </div>
      </div>
    </footer>
  );
}
