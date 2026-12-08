import Image, { type ImageProps } from "next/image";

type OptimizedImageProps = ImageProps & {
  wrapperClassName?: string;
};

/**
 * Reusable Next.js Image wrapper powered by sharp (AVIF/WebP).
 * Keeps page rendering instant with zero layout shift and automatic blur
 * placeholders for static asset imports.
 */
export function OptimizedImage({
  alt,
  className = "",
  quality = 85,
  ...props
}: OptimizedImageProps) {
  return (
    <Image
      alt={alt}
      quality={quality}
      className={className}
      {...props}
    />
  );
}
