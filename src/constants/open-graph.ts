import { site } from './site';

/**
 * Shared by every page. A page that sets its own `openGraph` replaces the one from
 * the layout, so it has to spread this. Next fills in the title and description from
 * the page's own metadata. './' resolves to the current route.
 */
export const openGraph = {
  type: 'website',
  locale: 'en_US',
  url: './',
  siteName: `${site.name} Portfolio`,
  images: [
    {
      url: '/images/opengraph.png',
      width: 1920,
      height: 1080,
      alt: `${site.name} - ${site.role} Portfolio`,
      type: 'image/png',
    },
  ],
};
