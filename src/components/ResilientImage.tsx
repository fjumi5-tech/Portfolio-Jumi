import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Archival Visual',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-surface-container text-on-surface-variant p-6 text-center ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-outline-variant bg-surface-lowest text-primary">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-serif text-base font-semibold text-on-surface">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
