import Card from '@/components/ui/card';
import SmartLink from '@/components/ui/smart-link';
import { TagList } from '@/components/ui/tag';
import type { PostSummary } from '../posts/queries';
import PostDate from './post-date';

export default function PostList({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) {
    return <p className="text-lg">No posts yet.</p>;
  }

  return (
    <ul className="space-y-6">
      {posts.map(({ slug, title, excerpt, tags, published_at }) => (
        <li key={slug}>
          <Card interactive className="relative">
            <article className="space-y-3 break-words">
              <PostDate iso={published_at} />
              <h2 className="text-2xl font-bold text-fg">
                {/* The pseudo-element makes the whole card clickable. */}
                <SmartLink
                  href={`/blog/${slug}`}
                  className="transition-colors duration-200 after:absolute after:inset-0 after:rounded-2xl hover:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent"
                >
                  {title}
                </SmartLink>
              </h2>
              <p className="text-lg leading-relaxed">{excerpt}</p>
              <TagList items={tags} />
            </article>
          </Card>
        </li>
      ))}
    </ul>
  );
}
