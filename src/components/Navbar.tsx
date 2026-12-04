import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BeckzeoLogo } from './BeckzeoLogo';
import { InstagramAction } from './InstagramAction';
import { BRAND_CONFIG } from '../config/brand';

const NAV_LINKS = [
  { label: 'HOME', to: '/' },
  { label: 'COLLECTION', to: '/collection' },
  { label: 'ABOUT', to: '/about' },
  { label: 'CONTACT', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const headerClasses =
    isHome && !scrolled
      ? 'bg-[#111111]/40 md:bg-transparent backdrop-blur-xs md:backdrop-blur-none text-[#F5F0E8] border-b border-white/10'
      : 'bg-[#111111]/95 backdrop-blur-md text-[#F5F0E8] border-b border-white/10 shadow-sm';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${headerClasses}`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-10">
          <Link
            to="/"
            aria-label="BECKZEO Home"
            className="shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B4A]"
          >
            <BeckzeoLogo variant="light" size="md" />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:gap-10 md:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[11px] font-medium uppercase tracking-[0.26em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#C59B4A]'
                      : 'text-[#F5F0E8]/85 hover:text-[#FFFFFF]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0.5 h-px bg-[#C59B4A] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

            <InstagramAction
              variant="icon"
              label={`Follow ${BRAND_CONFIG.instagramHandle} on Instagram`}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#C59B4A]/35 text-[#F5F0E8] transition-colors duration-300 hover:border-[#C59B4A] hover:text-[#C59B4A]"
            />
          </nav>

          <div className="flex items-center gap-2.5 md:hidden">
            <InstagramAction
              variant="icon"
              label={`Follow ${BRAND_CONFIG.instagramHandle} on Instagram`}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#C59B4A]/35 text-[#F5F0E8] transition-colors hover:border-[#C59B4A] hover:text-[#C59B4A]"
            />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F0E8]/25 bg-[#111111]/40 text-[#F5F0E8] transition-colors hover:border-[#C59B4A]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#111111] px-5 py-5 text-[#F5F0E8] transition-all duration-400 ease-out md:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100 visible'
            : 'pointer-events-none -translate-y-3 opacity-0 invisible'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <Link to="/" onClick={() => setMobileOpen(false)} className="py-1">
            <BeckzeoLogo variant="light" size="md" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-[#F5F0E8] transition-colors hover:border-[#C59B4A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Mobile Navigation" className="my-8 flex flex-col gap-2">
          {NAV_LINKS.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              style={{
                transitionDelay: mobileOpen ? `${index * 45}ms` : '0ms',
              }}
              className={({ isActive }) =>
                `flex min-h-[56px] items-center justify-between border-b border-white/10 px-1 py-3 transition-all duration-300 ${
                  mobileOpen ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'
                } ${isActive ? 'text-[#C59B4A]' : 'text-[#F5F0E8]'}`
              }
            >
              <span className="font-display text-2xl tracking-[0.08em] sm:text-3xl">
                {item.label}
              </span>
              <span className="text-xs tracking-[0.25em] text-[#77736C]">0{index + 1}</span>
            </NavLink>
          ))}
        </nav>

        <div className="space-y-4 border-t border-white/10 pt-5">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C59B4A]">
            {BRAND_CONFIG.slogan}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <InstagramAction
              variant="text"
              label={BRAND_CONFIG.instagramHandle}
              onAction={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.2em] text-[#F5F0E8] hover:text-[#C59B4A]"
            />
            <Link
              to="/#early-access"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center border border-[#C59B4A]/60 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#C59B4A] transition-colors hover:bg-[#C59B4A] hover:text-[#111111]"
            >
              Early Access
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
