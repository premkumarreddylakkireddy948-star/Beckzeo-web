import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#111111]/10 ${containerClassName}`}>
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-[#C9B99F]/20"
        />
      )}

      {failed ? (
        <div className="flex h-full w-full items-center justify-center bg-[#111111] p-6 text-center text-xs uppercase tracking-[0.25em] text-[#C9B99F]">
          BECKZEO Editorial Visual
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`transition-opacity duration-700 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}
