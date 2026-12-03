import { useState } from 'react';
import { Instagram, X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../config/brand';

interface InstagramActionProps {
  variant?: 'icon' | 'button' | 'text';
  className?: string;
  label?: string;
  onAction?: () => void;
}

export function InstagramAction({
  variant = 'button',
  className = '',
  label = 'Follow BECKZEO on Instagram',
  onAction,
}: InstagramActionProps) {
  const [showNotice, setShowNotice] = useState(false);
  const configuredUrl = BRAND_CONFIG.instagramUrl;

  if (configuredUrl) {
    return (
      <a
        href={configuredUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        onClick={onAction}
        className={className}
      >
        {variant === 'icon' ? (
          <Instagram className="h-4 w-4" strokeWidth={1.6} />
        ) : variant === 'text' ? (
          <span className="inline-flex items-center gap-2">
            <Instagram className="h-4 w-4" strokeWidth={1.6} />
            <span>{label}</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-3">
            <Instagram className="h-4 w-4" strokeWidth={1.6} />
            <span>{label}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        )}
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        aria-label={label}
        onClick={() => {
          setShowNotice(true);
          onAction?.();
        }}
        className={className}
      >
        {variant === 'icon' ? (
          <Instagram className="h-4 w-4" strokeWidth={1.6} />
        ) : variant === 'text' ? (
          <span className="inline-flex items-center gap-2">
            <Instagram className="h-4 w-4" strokeWidth={1.6} />
            <span>{label}</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-3">
            <Instagram className="h-4 w-4" strokeWidth={1.6} />
            <span>{label}</span>
            <ArrowUpRight className="h-4 w-4" />
          </span>
        )}
      </button>

      {showNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="instagram-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/75 p-4 backdrop-blur-sm"
          onClick={() => setShowNotice(false)}
        >
          <div
            className="relative w-full max-w-md border border-[#C9B99F]/30 bg-[#171717] p-8 text-[#F5F0E8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowNotice(false)}
              aria-label="Close Instagram notice"
              className="absolute right-5 top-5 text-[#C9B99F] transition-colors hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#C9B99F]">
              <Instagram className="h-3.5 w-3.5" />
              <span>Phase I Social Channel</span>
            </div>

            <h3
              id="instagram-notice-title"
              className="font-display text-2xl font-normal tracking-wide text-[#F5F0E8]"
            >
              Official Instagram Launching Soon
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#C9B99F]/90">
              Our official Instagram profile URL has not been linked yet. Join our early-access list
              to receive our official handle and inaugural drop date directly.
            </p>

            <p className="mt-3 border-l border-[#C9B99F]/40 pl-3 text-xs leading-relaxed text-[#77736C]">
              Developer note: Set <code className="text-[#F5F0E8]">VITE_INSTAGRAM_URL</code> in{' '}
              <code className="text-[#F5F0E8]">.env</code> or{' '}
              <code className="text-[#F5F0E8]">src/config/brand.ts</code> to activate the live
              Instagram link across the entire site.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/#early-access"
                onClick={() => setShowNotice(false)}
                className="inline-flex items-center justify-center bg-[#F5F0E8] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#171717] transition-colors hover:bg-[#C9B99F]"
              >
                Join Early Access
              </Link>
              <button
                type="button"
                onClick={() => setShowNotice(false)}
                className="inline-flex items-center justify-center border border-[#77736C] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F5F0E8] transition-colors hover:border-[#F5F0E8]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
