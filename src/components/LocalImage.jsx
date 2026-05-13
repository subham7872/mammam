'use client';

import { useState, useCallback } from 'react';

const EXT = ['jpeg', 'jpg', 'png', 'webp', 'JPEG', 'JPG', 'PNG', 'WEBP'];

const FALLBACK = '/images/placeholder.svg';

/**
 * Loads `/images/{pathBase}` by trying common extensions.
 * `pathBase` must NOT include an extension, e.g. `/images/img-01` or `/images/couple-photo`.
 */
export function LocalImage({ pathBase, alt, className, loading, sizes }) {
  const [i, setI] = useState(0);
  const exhausted = i >= EXT.length;
  const src = exhausted ? FALLBACK : `${pathBase}.${EXT[i]}`;

  const onError = useCallback(() => {
    setI((prev) => (prev >= EXT.length ? prev : prev + 1));
  }, []);

  return (
    <img
      key={`${pathBase}-${i}-${exhausted ? 'fb' : ''}`}
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      sizes={sizes}
      decoding="async"
      onError={onError}
    />
  );
}
