import MediaPicture from './MediaPicture';
import DeviceMockup from './DeviceMockup';
import './BrowserMockup.css';

/**
 * Art-directed desktop browser frame for real website and web application screenshots.
 */
export default function BrowserMockup({
  media,
  variant = 'featured',
  chrome = 'light',
  aspectRatio,
  perspective = 'flat',
  priority = false,
  lowPriority = false,
  sizes,
  className = '',
  revealItem = false,
  parallaxDepth,
  showCaption = true,
  showTag = true,
}) {
  if (!media) return null;

  const resolvedAspect =
    aspectRatio ||
    (media.width && media.height ? `${media.width} / ${media.height}` : '16 / 10');

  return (
    <figure
      className={[
        'cs-browser',
        `cs-browser--${variant}`,
        `cs-browser--chrome-${chrome}`,
        perspective !== 'flat' ? `cs-browser--${perspective}` : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-reveal-item={revealItem ? 'true' : undefined}
      data-parallax-depth={parallaxDepth}
    >
      <div className="cs-browser__shell">
        <div className="cs-browser__bar" aria-hidden="true">
          <div className="cs-browser__controls">
            <span className="cs-browser__dot" />
            <span className="cs-browser__dot" />
            <span className="cs-browser__dot" />
          </div>
          {media.urlLabel && (
            <span className="cs-browser__address">{media.urlLabel}</span>
          )}
          {showTag && media.pageLabel ? (
            <span className="cs-browser__tag">{media.pageLabel}</span>
          ) : (
            <span className="cs-browser__spacer" />
          )}
        </div>

        <div
          className="cs-browser__viewport"
          style={{ aspectRatio: resolvedAspect }}
        >
          <MediaPicture
            media={media}
            priority={priority}
            lowPriority={lowPriority}
            sizes={sizes}
            pictureClassName="cs-browser__picture"
            className="cs-browser__img"
          />
        </div>
      </div>

      {showCaption && media.caption && (
        <figcaption className="cs-browser__caption">{media.caption}</figcaption>
      )}
    </figure>
  );
}

/**
 * Multi-window and hybrid (desktop + mobile) compositions for art-directed
 * website and platform presentations.
 */
export function BrowserComposition({
  mode = 'single',
  primary,
  secondary,
  mobile,
  chrome = 'light',
  aspectRatio,
  priority = false,
  className = '',
}) {
  if (!primary) return null;

  if (mode === 'layered' && secondary) {
    return (
      <div className={`cs-browser-stage cs-browser-stage--layered ${className}`.trim()}>
        <div className="cs-browser-stage__backdrop" aria-hidden="true" />
        <div className="cs-browser-stage__primary" data-parallax-depth="-10">
          <BrowserMockup
            media={primary}
            variant="featured"
            chrome={chrome}
            aspectRatio={aspectRatio}
            priority={priority}
            showCaption={false}
          />
        </div>
        <div className="cs-browser-stage__secondary" data-parallax-depth="16">
          <BrowserMockup
            media={secondary}
            variant="inset"
            chrome={chrome}
            aspectRatio={aspectRatio}
            priority={false}
            showCaption={false}
          />
        </div>
      </div>
    );
  }

  if (mode === 'hybrid' && (mobile || secondary)) {
    const mobileAsset = mobile || secondary;
    return (
      <div className={`cs-browser-stage cs-browser-stage--hybrid ${className}`.trim()}>
        <div className="cs-browser-stage__backdrop" aria-hidden="true" />
        <div className="cs-browser-stage__desktop" data-parallax-depth="-8">
          <BrowserMockup
            media={primary}
            variant="featured"
            chrome={chrome}
            aspectRatio={aspectRatio}
            priority={priority}
            showCaption={false}
          />
        </div>
        <div className="cs-browser-stage__mobile" data-parallax-depth="10">
          <DeviceMockup
            media={mobileAsset}
            size="sm"
            angle="upright"
            tone={chrome === 'dark' ? 'silver' : 'obsidian'}
            priority={priority}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`cs-browser-stage cs-browser-stage--single ${className}`.trim()}>
      <div className="cs-browser-stage__backdrop" aria-hidden="true" />
      <div className="cs-browser-stage__single-wrap" data-parallax-depth="-6">
        <BrowserMockup
          media={primary}
          variant="hero"
          chrome={chrome}
          aspectRatio={aspectRatio}
          priority={priority}
        />
      </div>
    </div>
  );
}
