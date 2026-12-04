import { MEDIA } from '../config/brand';

interface BeckzeoLogoProps {
  variant?: 'light' | 'dark';
  showCrest?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Official BECKZEO Brand Lockup:
 * Pairs the supplied golden-wing circular crest with the signature serif
 * strikethrough BECKZEO wordmark, scaled cleanly across 320px+ screens.
 */
export function BeckzeoLogo({
  variant = 'light',
  showCrest = true,
  size = 'md',
  className = '',
}: BeckzeoLogoProps) {
  const colorClass = variant === 'light' ? 'text-[#FFFFFF]' : 'text-[#111111]';

  const textSize =
    size === 'sm'
      ? 'text-base sm:text-lg'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl md:text-4xl'
        : 'text-lg sm:text-xl md:text-2xl';

  const crestSize =
    size === 'sm'
      ? 'h-7 w-7 sm:h-8 sm:w-8'
      : size === 'lg'
        ? 'h-12 w-12 sm:h-14 sm:w-14'
        : 'h-8 w-8 sm:h-10 sm:w-10';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${colorClass} ${className}`}>
      {showCrest && (
        <img
          src={MEDIA.officialLogo}
          alt="BECKZEO golden wing crest"
          className={`${crestSize} shrink-0 rounded-full border border-[#C59B4A]/45 bg-[#111111] object-cover`}
        />
      )}
      <span className={`beckzeo-wordmark font-semibold leading-none ${textSize}`}>
        BECKZEO
      </span>
    </span>
  );
}
