import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClassName} flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-[#DBEAFE] via-[#E0F2FE] to-[#EDE9FE] p-6 text-center text-[#1E3A8A] ${className}`}
      >
        <Sparkles className="h-8 w-8 text-[#2563EB]" aria-hidden="true" />
        <p className="max-w-xs text-sm font-medium leading-snug text-[#334155]">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
