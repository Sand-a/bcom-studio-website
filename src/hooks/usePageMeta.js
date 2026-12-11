import { useEffect } from 'react';
import { siteInfo } from '../datas/siteData';

// Updates an existing <meta> tag (created in index.html) or creates it.
function setMeta(attribute, key, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Sets a unique title, description, robots rule, canonical URL and Open Graph tags per page.
 * Usage: usePageMeta(pageMeta.home)
 */
export function usePageMeta({ title, description, path = '/', robots = 'index, follow' }) {
  useEffect(() => {
    const url = `${siteInfo.url}${path}`;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', robots);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', url);
  }, [title, description, path, robots]);
}
