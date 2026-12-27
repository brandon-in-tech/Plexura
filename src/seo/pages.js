// Titles and descriptions for every public page.
// scripts/prerender.mjs writes them into each page's HTML, and RouteMetadata
// keeps them right when a visitor moves between pages.

export const ORIGIN = 'https://plexura.net';

export const pages = {
  '/': {
    title: 'Las Vegas Web Design & Development | Plexura',
    description:
      'Plexura is a remote web design, development, and IT consulting company for businesses in Las Vegas, Salt Lake City, and across the western U.S.',
  },
  '/services': {
    title: 'Web Design, Development & IT Services | Plexura',
    description:
      'Explore Plexura’s custom web design, responsive website development, business integrations, IT consulting, networking, cloud, and AI services.',
  },
  '/privacy': {
    title: 'Privacy Policy | Plexura',
    description:
      'Learn how Plexura collects, uses, and protects personal information.',
  },
  '/terms': {
    title: 'Terms of Service | Plexura',
    description:
      'Read the terms governing Plexura’s website and professional technology services.',
  },
};

export const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/';

export const findPage = (pathname) => {
  const path = normalizePath(pathname);
  return Object.prototype.hasOwnProperty.call(pages, path)
    ? { path, url: ORIGIN + path, ...pages[path] }
    : null;
};
