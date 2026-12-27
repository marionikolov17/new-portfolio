import 'server-only';
import { cache } from 'react';
import type { Tables } from '@/lib/supabase/database.types';
import { createPublicSupabaseClient } from '@/lib/supabase/public';

/** The column allows null for drafts, but the database requires a date to publish. */
type Published = { published_at: string };

export type PostSummary = Pick<
  Tables<'posts'>,
  'slug' | 'title' | 'excerpt' | 'tags' | 'updated_at'
> &
  Published;

export type Post = PostSummary & Pick<Tables<'posts'>, 'content'>;

const SUMMARY_COLUMNS = 'slug, title, excerpt, tags, published_at, updated_at';

/** The same format that the database requires. */
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Published posts, newest first. Throws if the query fails. */
export async function getPublishedPosts(): Promise<PostSummary[]> {
  const { data, error } = await createPublicSupabaseClient()
    .from('posts')
    .select(SUMMARY_COLUMNS)
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .overrideTypes<Published[]>();
  if (error) throw new Error('Could not load the posts', { cause: error });
  return data;
}

/**
 * One published post, or null if there is none with this slug. Throws if the query
 * fails, so that an outage is never cached as a missing post.
 */
export const getPublishedPost = cache(
  async (slug: string): Promise<Post | null> => {
    if (!SLUG.test(slug)) return null;

    const { data, error } = await createPublicSupabaseClient()
      .from('posts')
      .select(`${SUMMARY_COLUMNS}, content`)
      .eq('status', 'published')
      .eq('slug', slug)
      .maybeSingle()
      .overrideTypes<Published>();
    if (error) throw new Error('Could not load the post', { cause: error });
    return data;
  },
);
