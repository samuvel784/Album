import { useEffect } from 'react';

const DEFAULT_TITLE = 'Memories That Stay Forever · Class of 2026';
const DEFAULT_DESCRIPTION =
  'A private digital yearbook for the 2023–2026 Computer Applications batch. Every face, every name, every story — preserved.';
const SITE_NAME = 'Memories Stay Forever';

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Set the document title and social/SEO meta for the current page.
 * Client-side only — crawlers that run JS will see it, static previews will
 * still use the values in index.html.
 */
export function usePageMeta({ title, description, type = 'website' } = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE;
    const desc = description || DEFAULT_DESCRIPTION;

    document.title = fullTitle;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:type', type);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
  }, [title, description, type]);
}

export function setPageTitle(title) {
  document.title = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE;
}
