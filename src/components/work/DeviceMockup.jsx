import MediaPicture from './MediaPicture';
import './DeviceMockup.css';

/**
 * Realistic CSS-architectural smartphone hardware frame with natural shadows
 * and controlled rotation/perspective options.
 */
export default function DeviceMockup({
  media,
  tone = 'obsidian',
  angle = 'upright',
  size = 'md',
  priority = false,
  lowPriority = false,
  croppedBottom = false,
  className = '',
  parallaxDepth,
}) {
  if (!media) return null;

  return (
    <figure
      className={[
        'cs-device',
        `cs-device--${size}`,
        `cs-device--${tone}`,
        `cs-device--angle-${angle}`,
        croppedBottom ? 'cs-device--cropped' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-parallax-depth={parallaxDepth}
    >
      <div className="cs-device__chassis">
        <span className="cs-device__island" aria-hidden="true" />
        <div className="cs-device__screen">
          <MediaPicture
            media={media}
            priority={priority}
            lowPriority={lowPriority}
            pictureClassName="cs-device__picture"
            className="cs-device__img"
          />
        </div>
      </div>

      {media.caption && !croppedBottom && (
        <figcaption className="cs-device__caption">{media.caption}</figcaption>
      )}
    </figure>
  );
}

/**
 * Art-directed multi-device stage compositions inspired by modern studio case studies,
 * tailored for mobile apps and cross-platform digital products.
 */
export function DeviceStage({
  mode = 'dual-hero',
  screens = [],
  tone = 'obsidian',
  priority = false,
  className = '',
}) {
  const validScreens = screens.filter(Boolean);
  if (validScreens.length === 0) return null;

  const [primary, secondary] = validScreens;

  if (mode === 'pedestal') {
    return (
      <div className={`cs-device-stage cs-device-stage--pedestal ${className}`.trim()}>
        <div className="cs-device-stage__halo" aria-hidden="true" />
        <div className="cs-device-stage__pedestal-phone" data-parallax-depth="-10">
          <DeviceMockup
            media={primary}
            size="lg"
            angle="pedestal"
            tone={tone}
            priority={priority}
          />
        </div>
      </div>
    );
  }

  if (mode === 'banner-overlap') {
    return (
      <div className={`cs-device-stage cs-device-stage--banner ${className}`.trim()}>
        <div className="cs-device-stage__banner-item cs-device-stage__banner-item--lead" data-parallax-depth="-12">
          <DeviceMockup
            media={primary}
            size="md"
            angle="upright"
            tone="silver"
            priority={priority}
          />
        </div>
        {secondary && (
          <div className="cs-device-stage__banner-item cs-device-stage__banner-item--offset" data-parallax-depth="14">
            <DeviceMockup
              media={secondary}
              size="md"
              angle="upright"
              tone="silver"
              priority={priority}
            />
          </div>
        )}
      </div>
    );
  }

  if (mode === 'cropped-bleed') {
    return (
      <div className={`cs-device-stage cs-device-stage--bleed ${className}`.trim()}>
        <DeviceMockup
          media={primary}
          size="xl"
          angle="upright"
          tone="silver"
          croppedBottom
          priority={priority}
        />
      </div>
    );
  }

  if (mode === 'paired-angle' && secondary) {
    return (
      <div className={`cs-device-stage cs-device-stage--paired ${className}`.trim()}>
        <div className="cs-device-stage__halo cs-device-stage__halo--subtle" aria-hidden="true" />
        <div className="cs-device-stage__paired-front" data-parallax-depth="-10">
          <DeviceMockup
            media={primary}
            size="md"
            angle="tilt-left"
            tone={tone}
            priority={priority}
          />
        </div>
        <div className="cs-device-stage__paired-back" data-parallax-depth="12">
          <DeviceMockup
            media={secondary}
            size="md"
            angle="tilt-right"
            tone={tone}
            priority={priority}
          />
        </div>
      </div>
    );
  }

  // Default: 'dual-hero' — staggered diagonal composition
  return (
    <div className={`cs-device-stage cs-device-stage--dual-hero ${className}`.trim()}>
      <div className="cs-device-stage__triad-geo" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="cs-device-stage__hero-front" data-parallax-depth="-8">
        <DeviceMockup
          media={primary}
          size="md"
          angle="hero-left"
          tone={tone}
          priority={priority}
        />
      </div>
      {secondary && (
        <div className="cs-device-stage__hero-back" data-parallax-depth="12">
          <DeviceMockup
            media={secondary}
            size="md"
            angle="hero-right"
            tone={tone}
            priority={priority}
          />
        </div>
      )}
    </div>
  );
}
