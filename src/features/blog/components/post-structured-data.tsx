import JsonLd from '@/components/json-ld';
import { site } from '@/constants/site';
import type { Post } from '../posts/queries';

export default function PostStructuredData({ post }: { post: Post }) {
  const url = `${site.url}/blog/${post.slug}`;

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        image: `${site.url}/images/opengraph.png`,
        datePublished: post.published_at,
        dateModified: post.updated_at,
        keywords: post.tags,
        author: { '@type': 'Person', name: site.name, url: site.url },
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      }}
    />
  );
}
