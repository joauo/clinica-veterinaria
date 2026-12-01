import { useEffect, useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface ClinicImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  lazy?: boolean;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel = 'Sua imagem aqui',
  lazy = true,
}: ClinicImageProps) {
  const trimmedSrc = src?.trim() ?? '';
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [trimmedSrc]);

  if (!trimmedSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel}
        className={`flex flex-col items-center justify-center gap-2 bg-[#EFF2EC] px-4 text-center text-[#55615B] ${className}`}
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4DDD3] bg-white text-[#123F35]">
          <ImageIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <span className="text-sm font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFF2EC] ${className}`}>
      <img
        src={trimmedSrc}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover object-center brightness-[0.98] contrast-[1.02] ${imgClassName}`}
      />
    </div>
  );
}
