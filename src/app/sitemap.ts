import type { MetadataRoute } from 'next';
import { site } from '@/constants/site';

/** Add new public routes (e.g. blog posts) here. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, { url: `${site.url}/privacy` }];
}
