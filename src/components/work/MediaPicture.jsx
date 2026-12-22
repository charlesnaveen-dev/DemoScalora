/**
 * Renders responsive, CLS-safe <picture> media for project screenshots.
 * Follows Modern Web Guidance image prioritization:
 * - Above-the-fold LCP images use priority=true (loading="eager", fetchPriority="high", decoding="sync").
 * - Standard below-the-fold images use loading="lazy" with default priority.
 * - Offscreen/hidden carousel slides may use lowPriority=true (fetchPriority="low").
 */
export default function MediaPicture({
  media,
  priority = false,
  lowPriority = false,
  eager = false,
  sizes,
  className = '',
  pictureClassName = '',
  decorative = false,
  style,
}) {
  if (!media) return null;

  const primarySrc = media.src || media.fallback;
  const altText = decorative ? '' : media.alt || '';
  const loading = priority || eager ? 'eager' : 'lazy';
  const decoding = priority ? 'sync' : 'async';
  const fetchPriority = priority ? 'high' : lowPriority ? 'low' : undefined;

  const imgStyle = media.objectPosition
    ? { objectPosition: media.objectPosition, ...style }
    : style;

  return (
    <picture className={pictureClassName || undefined}>
      {media.avif && <source srcSet={media.avif} sizes={sizes} type="image/avif" />}
      {media.webp && <source srcSet={media.webp} sizes={sizes} type="image/webp" />}
      <img
        src={primarySrc}
        alt={altText}
        width={media.width}
        height={media.height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className || undefined}
        style={imgStyle}
      />
    </picture>
  );
}
