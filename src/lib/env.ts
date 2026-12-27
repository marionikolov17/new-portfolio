import 'server-only';
import { z } from 'zod';

/*
 * The only place that reads our environment variables. Never add one that starts
 * with NEXT_PUBLIC_, because its value would be sent to the browser.
 */
const schema = z.object({
  SUPABASE_URL: z.url({ protocol: /^https?$/ }),
  // The prefix check stops a secret key, which would bypass all database policies.
  SUPABASE_PUBLISHABLE_KEY: z.string().startsWith('sb_publishable_'),
});

const result = schema.safeParse(process.env);
if (!result.success) {
  throw new Error(
    `Invalid environment variables:\n${z.prettifyError(result.error)}\n` +
      'For local development, copy .env.example to .env.local. See README.md.',
  );
}

export const env = result.data;
