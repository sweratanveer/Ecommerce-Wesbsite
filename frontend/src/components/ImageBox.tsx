'use client';

import { useState } from 'react';

interface ImageBoxProps {
  src?: string;
  alt: string;
  aspect?: 'square' | 'portrait' | 'wide';
  className?: string;
}

export default function ImageBox({
  src,
  alt,
  aspect = 'square',
  className = '',
}: ImageBoxProps) {
  const [loaded, setLoaded] = useState(false);

  const aspectClass =
    aspect === 'square'
      ? 'aspect-square'
      : aspect === 'portrait'
      ? 'aspect-[3/4]'
      : 'aspect-[16/9]';

  /*
   * Local product images are stored in:
   * frontend/public/products/
   *
   * If backend/database contains an old URL such as:
   * http://localhost:4000/products/1.jpeg
   *
   * convert it to:
   * /products/1.jpeg
   */
  let imageSrc = src;

  if (src && src.includes('/products/')) {
    const productPath = src.substring(src.indexOf('/products/'));
    imageSrc = productPath.split('?')[0];
  }

  return (
    <div
      className={`${aspectClass} w-full overflow-hidden bg-charcoal-700 border border-charcoal-600 rounded-lg relative ${
        !imageSrc || !loaded ? 'shimmer-box' : ''
      } ${className}`}
    >
      {imageSrc ? (
        <>
          {!loaded && (
            <div className="absolute inset-0 bg-charcoal-700 skeleton-pulse" />
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={alt}
            onLoad={() => setLoaded(true)}
            onError={() => {
              console.error('Image failed to load:', imageSrc);
            }}
            className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${
              loaded
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-105'
            } hover:scale-110`}
          />
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-gold-500/40 gap-2">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>

          <span className="text-[10px] sm:text-xs">
            Image coming soon
          </span>
        </div>
      )}
    </div>
  );
}