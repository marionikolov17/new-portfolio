import type { MetadataRoute } from 'next';
import { site } from '@/constants/site';
import { getPublishedPosts } from '@/features/blog/posts/queries';

export const revalidate = 3600;

/** Posts are added automatically. Add other new public routes here. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();

  return [
    { url: site.url },
    { url: `${site.url}/privacy` },
    // An empty blog is not worth a visit from a search engine.
    ...(posts.length > 0 ? [{ url: `${site.url}/blog` }] : []),
    ...posts.map(({ slug, updated_at }) => ({
      url: `${site.url}/blog/${slug}`,
      lastModified: updated_at,
    })),
  ];
}
