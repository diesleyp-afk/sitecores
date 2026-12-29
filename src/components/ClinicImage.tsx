import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
  fallbackTone?: 'navy' | 'terracotta' | 'amber' | 'neutral';
  priority?: boolean;
}

const FALLBACK_STYLES: Record<NonNullable<ClinicImageProps['fallbackTone']>, string> = {
  navy: 'bg-navy-tint text-navy-blue',
  terracotta: 'bg-terracotta-tint text-terracotta-red',
  amber: 'bg-amber-tint text-warm-amber',
  neutral: 'bg-surface-muted text-graphite-muted',
};

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackTone = 'neutral',
  priority = false,
}: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center ${FALLBACK_STYLES[fallbackTone]} ${className}`}
      >
        <ImageOff className="h-6 w-6 opacity-70" aria-hidden="true" />
        <span className="font-headline text-lg font-semibold">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
