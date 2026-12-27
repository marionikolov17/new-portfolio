import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { inject } from 'vitest';

const PASSWORD = 'local-test-password';
const EMAILS = {
  user: 'user@policy-tests.example',
  admin: 'admin@policy-tests.example',
};

function connect(key: string): SupabaseClient {
  return createClient(inject('supabase').url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Bypasses all policies. Only for preparing and inspecting data. */
export function serviceClient() {
  return connect(inject('supabase').secretKey);
}

/** A reader without an account. */
export function readerClient() {
  return connect(inject('supabase').publishableKey);
}

/** Creates the account and returns a client that is signed in to it. */
export async function signedInClient(role: keyof typeof EMAILS) {
  const credentials = { email: EMAILS[role], password: PASSWORD };
  const created = await serviceClient().auth.admin.createUser({
    ...credentials,
    email_confirm: true,
    app_metadata: role === 'admin' ? { role: 'admin' } : {},
  });
  if (created.error) throw created.error;

  const client = readerClient();
  const signedIn = await client.auth.signInWithPassword(credentials);
  if (signedIn.error) throw signedIn.error;
  return client;
}

export async function clearPosts() {
  const { error } = await serviceClient()
    .from('posts')
    .delete()
    .not('id', 'is', null);
  if (error) throw error;
}

/** Also removes accounts left behind by a crashed run. */
export async function clearTestUsers() {
  const { auth } = serviceClient();
  const { data, error } = await auth.admin.listUsers({ perPage: 1000 });
  if (error) throw error;

  const testEmails = Object.values(EMAILS);
  for (const user of data.users) {
    if (!user.email || !testEmails.includes(user.email)) continue;
    const deleted = await auth.admin.deleteUser(user.id);
    if (deleted.error) throw deleted.error;
  }
}
