import { useState } from 'react';

interface ProjectMediaProps {
  src: string;
  alt: string;
  priority?: boolean;
  aspectClassName?: string;
  className?: string;
}

export function ProjectMedia({
  src,
  alt,
  priority = false,
  aspectClassName = 'aspect-[16/10]',
  className = '',
}: ProjectMediaProps) {
  const [loaded, setLoaded] = useState(false);
  const webpSrc = src.endsWith('.png') && src.startsWith('/showcase/') ? src.replace(/\.png$/, '.webp') : null;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] ${aspectClassName} ${className}`}
    >
      <picture>
        {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`media-zoom h-full w-full object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-90'
          }`}
        />
      </picture>
    </div>
  );
}
