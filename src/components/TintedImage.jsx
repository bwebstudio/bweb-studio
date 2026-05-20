/**
 * TintedImage — wraps a screenshot in a navy-tinted frame that reveals
 * full color on hover. Two visual variants:
 *   - kind="browser" → 16/10 landscape, ideal for web/dashboard captures
 *   - kind="phone"   → tall portrait, ideal for app screenshots
 * Falls back gracefully on touch devices via reduced overlay (see CSS).
 */
export default function TintedImage({
  src,
  alt = '',
  kind = 'browser',
  loading = 'lazy',
  className = '',
  fit = 'cover',
}) {
  return (
    <figure
      className={`tinted-image tinted-image--${kind} ${className}`}
      data-fit={fit}
    >
      <img src={src} alt={alt} loading={loading} decoding="async" />
    </figure>
  );
}
