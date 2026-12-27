import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { env } from '@/lib/env';
import type { Database } from './database.types';

/** Refreshes the post list, the posts and the sitemap together. */
export const POSTS_TAG = 'posts';

/** A `force-cache` request without this would never expire. */
const ONE_HOUR = 3600;

/**
 * Reads what any visitor may read. It never touches cookies, so pages that use it
 * can be cached. Next.js only caches successful responses, so an outage is not kept.
 */
export function createPublicSupabaseClient() {
  return createClient<Database>(
    env.SUPABASE_URL,
    env.SUPABASE_PUBLISHABLE_KEY,
    {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) =>
          fetch(input, {
            ...init,
            cache: 'force-cache',
            next: { tags: [POSTS_TAG], revalidate: ONE_HOUR },
          }),
      },
    },
  );
}
