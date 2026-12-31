import { useEffect } from 'react';
import { seoRoutes } from '../../data/siteData';

const SITE_ORIGIN = 'https://www.scalarow.com';

/**
 * Normalizes a route path to its preferred canonical https://www.scalarow.com URL.
 * Returns null for non-indexable error routes (/404).
 */
export function buildCanonicalUrl(route = '/') {
  if (!route || route === '/404') return null;

  const cleanPath = String(route).split('?')[0].split('#')[0].trim();
  if (!cleanPath || cleanPath === '/') {
    return `${SITE_ORIGIN}/`;
  }

  const withLeadingSlash = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  const withoutTrailingSlash = withLeadingSlash.replace(/\/+$/, '') || '/';
  return `${SITE_ORIGIN}${withoutTrailingSlash}`;
}

/**
 * Updates or inserts a <meta> tag in document.head.
 */
function upsertMeta(selector, attrName, attrValue, content) {
  if (typeof document === 'undefined' || !content) return;
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Removes a tag from document.head if present.
 */
function removeHeadTag(selector) {
  if (typeof document === 'undefined') return;
  document.head.querySelector(selector)?.remove();
}

/**
 * Updates or inserts the <link rel="canonical"> tag in document.head.
 */
function upsertCanonical(href) {
  if (typeof document === 'undefined') return;
  if (!href) {
    removeHeadTag('link[rel="canonical"]');
    return;
  }

  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Declarative head metadata manager for React 19 SPA routes.
 * Syncs document.title, meta description, Open Graph tags, canonical URL, and robots state.
 */
export default function SeoHead({ route = '/', title, description, noindex = false }) {
  useEffect(() => {
    const routeMeta = seoRoutes[route] || seoRoutes['/'];
    const resolvedTitle = title || routeMeta.title;
    const resolvedDescription = description || routeMeta.description;
    const isErrorRoute = route === '/404' || noindex;
    const canonicalUrl = isErrorRoute ? null : buildCanonicalUrl(route);

    if (resolvedTitle) {
      document.title = resolvedTitle;
    }

    upsertMeta(
      'meta[name="description"]',
      'name',
      'description',
      resolvedDescription
    );
    upsertMeta(
      'meta[property="og:title"]',
      'property',
      'og:title',
      resolvedTitle
    );
    upsertMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      resolvedDescription
    );
    upsertMeta(
      'meta[name="twitter:title"]',
      'name',
      'twitter:title',
      resolvedTitle
    );
    upsertMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      resolvedDescription
    );

    upsertCanonical(canonicalUrl);

    if (canonicalUrl) {
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    } else {
      removeHeadTag('meta[property="og:url"]');
    }

    if (isErrorRoute) {
      upsertMeta('meta[name="robots"]', 'name', 'robots', 'noindex, follow');
    } else {
      removeHeadTag('meta[name="robots"]');
    }
  }, [route, title, description, noindex]);

  return null;
}
