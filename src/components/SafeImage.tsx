import React, { useEffect, useRef, useState } from 'react';

export const DEFAULT_COSMIC_FALLBACK = '/images/evolution/ch10-hubble-deep-field.jpg';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  fallbackSrc?: string;
  renderFallback?: () => React.ReactNode;
  onImageLoad?: () => void;
  onImageError?: () => void;
}

/**
 * Shared resilient image component:
 * - Uses `referrerPolicy="no-referrer"` by default so third-party scientific CDNs
 *   (Wikimedia Commons, iNaturalist, NASA) do not reject mobile/preview requests.
 * - Avoids `opacity-0` hydration traps on already-cached images.
 * - Cycles through primary `src` -> optional `fallbackSrc` before invoking `renderFallback`.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  fallbackSrc,
  renderFallback,
  onImageLoad,
  onImageError,
  referrerPolicy = 'no-referrer',
  decoding = 'async',
  className = '',
  alt = '',
  ...rest
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(src || fallbackSrc);
  const [triedFallback, setTriedFallback] = useState<boolean>(!src && Boolean(fallbackSrc));
  const [exhausted, setExhausted] = useState<boolean>(!src && !fallbackSrc);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc);
    setTriedFallback(!src && Boolean(fallbackSrc));
    setExhausted(!src && !fallbackSrc);
  }, [src, fallbackSrc]);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      onImageLoad?.();
    }
  }, [currentSrc, onImageLoad]);

  if (exhausted || !currentSrc) {
    return renderFallback ? <>{renderFallback()}</> : null;
  }

  return (
    <img
      {...rest}
      ref={imgRef}
      src={currentSrc}
      alt={alt}
      referrerPolicy={referrerPolicy}
      decoding={decoding}
      className={className}
      onLoad={(e) => {
        onImageLoad?.();
        rest.onLoad?.(e);
      }}
      onError={(e) => {
        rest.onError?.(e);
        if (!triedFallback && fallbackSrc && fallbackSrc !== currentSrc) {
          setTriedFallback(true);
          setCurrentSrc(fallbackSrc);
          return;
        }
        setExhausted(true);
        onImageError?.();
      }}
    />
  );
};
