import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { findPage } from './pages';

const setMeta = (attribute, name, content) => {
  let tag = document.querySelector(`meta[${attribute}="${name}"]`);

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }

  tag.content = content;
};

const setCanonical = (url) => {
  let link = document.querySelector('link[rel="canonical"]');

  if (!url) {
    link?.remove();
    return;
  }

  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }

  link.href = url;
};

export default function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = findPage(pathname);

    if (!page) {
      document.title = 'Page Not Found | Plexura';
      setMeta('name', 'robots', 'noindex, follow');
      setCanonical(null);
      return;
    }

    document.title = page.title;
    setMeta('name', 'robots', 'index, follow, max-image-preview:large');
    setMeta('name', 'description', page.description);
    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:url', page.url);
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);
    setCanonical(page.url);
  }, [pathname]);

  return null;
}
