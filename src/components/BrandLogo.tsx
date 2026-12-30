import { useState } from 'react';
import { BUSINESS } from '../data/business';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-8 h-8 md:w-10 md:h-10 text-xs md:text-sm',
  lg: 'w-12 h-12 md:w-14 md:h-14 text-base md:text-lg',
};

/**
 * Renders the verified business logo with explicit dimensions and a resilient
 * monogram fallback so desktop and mobile headers never display a broken image.
 */
export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        role="img"
        aria-label={`${BUSINESS.shortName} logo`}
        className={`inline-flex items-center justify-center rounded-full shrink-0 bg-slate-navy text-white font-display font-bold tracking-tight ring-1 ring-amber-600/50 ${SIZE_CLASSES[size]} ${className}`}
      >
        SR
      </span>
    );
  }

  return (
    <img
      src={BUSINESS.logoUrl}
      alt="Shambhu Office Chair repair service logo"
      width={size === 'lg' ? 56 : size === 'sm' ? 32 : 40}
      height={size === 'lg' ? 56 : size === 'sm' ? 32 : 40}
      decoding="async"
      onError={() => setFailed(true)}
      className={`rounded-full object-cover shrink-0 bg-white ring-1 ring-slate-200 ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}
