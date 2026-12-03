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
 * strikethrough BECKZEO wordmark.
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
      ? 'text-lg'
      : size === 'lg'
        ? 'text-3xl sm:text-4xl'
        : 'text-xl sm:text-2xl';

  const crestSize =
    size === 'sm'
      ? 'h-8 w-8'
      : size === 'lg'
        ? 'h-14 w-14'
        : 'h-10 w-10';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${colorClass} ${className}`}>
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
