import type { ProjectImage } from '../../data/projects';
import { asset } from '../../lib/asset';

interface ResponsiveImageProps {
  image: ProjectImage;
  alt: string;
  /** CSS `sizes` hint so the browser picks the right file */
  sizes: string;
  /** Above-the-fold images load eagerly with high priority */
  priority?: boolean;
  className?: string;
}

/** <img> with srcset from a ProjectImage. Intrinsic width/height reserve space (no layout shift). */
export function ResponsiveImage({ image, alt, sizes, priority = false, className }: ResponsiveImageProps) {
  const largest = Math.max(...image.widths);
  const file = (w: number) => asset(`${image.base}-${w}.webp`);
  return (
    <img
      className={className}
      src={file(largest)}
      srcSet={image.widths.map((w) => `${file(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : {})}
    />
  );
}
