import type { SupabaseClient } from '@supabase/supabase-js';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import {
  clearPosts,
  clearTestUsers,
  readerClient,
  serviceClient,
  signedInClient,
} from './supabase';

/** Postgres error codes, as passed on by the Supabase API. */
const PERMISSION_DENIED = '42501';
const CHECK_VIOLATION = '23514';
const UNIQUE_VIOLATION = '23505';
const RAISED_EXCEPTION = 'P0001';

const FIRST_PUBLISHED = '2026-01-01T00:00:00+00:00';
const PUBLISHED = {
  slug: 'published-post',
  title: 'Published',
  excerpt: 'Visible to everyone',
  content: 'Public text',
  status: 'published',
  published_at: FIRST_PUBLISHED,
};
const DRAFT = {
  slug: 'draft-post',
  title: 'Draft',
  excerpt: 'Hidden',
  content: 'Secret text',
  status: 'draft',
  published_at: null,
};
const NEW_POST = { slug: 'new-post', title: 'New', excerpt: 'New excerpt' };

const service = serviceClient();
const clients = {} as Record<'reader' | 'user' | 'admin', SupabaseClient>;

async function storedPosts() {
  const { data, error } = await service.from('posts').select().order('slug');
  if (error) throw error;
  return data;
}

async function storedPost(slug: string) {
  return (await storedPosts()).find((post) => post.slug === slug);
}

beforeAll(async () => {
  await clearTestUsers();
  clients.reader = readerClient();
  clients.user = await signedInClient('user');
  clients.admin = await signedInClient('admin');
});

beforeEach(async () => {
  await clearPosts();
  const { error } = await service.from('posts').insert([PUBLISHED, DRAFT]);
  if (error) throw error;
});

afterAll(async () => {
  await clearPosts();
  await clearTestUsers();
});

describe.each(['reader', 'user'] as const)('%s without admin role', (role) => {
  it('sees only published posts', async () => {
    const { data, error } = await clients[role].from('posts').select();
    expect(error).toBeNull();
    expect(data?.map((post) => post.slug)).toEqual([PUBLISHED.slug]);
  });

  it('cannot find a draft by its slug or its text', async () => {
    const bySlug = await clients[role]
      .from('posts')
      .select()
      .eq('slug', DRAFT.slug);
    expect(bySlug.error).toBeNull();
    expect(bySlug.data).toEqual([]);

    const byText = await clients[role]
      .from('posts')
      .select('id', { count: 'exact' })
      .like('content', '%Secret%');
    expect(byText.error).toBeNull();
    expect(byText.count).toBe(0);
  });

  it.each(['draft', 'published'])('cannot create a %s post', async (status) => {
    const { error } = await clients[role]
      .from('posts')
      .insert({ ...NEW_POST, status });
    expect(error?.code).toBe(PERMISSION_DENIED);
    expect(await storedPosts()).toHaveLength(2);
  });

  it('cannot change or delete any post', async () => {
    const before = await storedPosts();
    const slugs = [PUBLISHED.slug, DRAFT.slug];

    // Depending on the role this is an error or matches no rows. What counts is
    // that the stored posts stay the same.
    await clients[role]
      .from('posts')
      .update({ title: 'Hacked' })
      .in('slug', slugs);
    await clients[role].from('posts').delete().in('slug', slugs);

    expect(await storedPosts()).toEqual(before);
  });
});

describe('a signed-in user', () => {
  it('cannot become admin by editing their own metadata', async () => {
    const updated = await clients.user.auth.updateUser({
      data: { role: 'admin', app_metadata: { role: 'admin' } },
    });
    expect(updated.error).toBeNull();
    const refreshed = await clients.user.auth.refreshSession();
    expect(refreshed.error).toBeNull();

    const { data, error } = await clients.user.from('posts').select('slug');
    expect(error).toBeNull();
    expect(data).toEqual([{ slug: PUBLISHED.slug }]);
  });
});

describe('admin', () => {
  it('sees drafts and published posts', async () => {
    const { data, error } = await clients.admin
      .from('posts')
      .select('slug')
      .order('slug');
    expect(error).toBeNull();
    expect(data).toEqual([{ slug: DRAFT.slug }, { slug: PUBLISHED.slug }]);
  });

  it('creates, edits and deletes a post', async () => {
    const created = await clients.admin
      .from('posts')
      .insert(NEW_POST)
      .select()
      .single();
    expect(created.error).toBeNull();
    expect(created.data).toMatchObject({ status: 'draft', published_at: null });

    const edited = await clients.admin
      .from('posts')
      .update({ title: 'Edited' })
      .eq('slug', NEW_POST.slug)
      .select()
      .single();
    expect(edited.error).toBeNull();
    expect(edited.data.title).toBe('Edited');
    expect(Date.parse(edited.data.updated_at)).toBeGreaterThan(
      Date.parse(created.data.updated_at),
    );

    const deleted = await clients.admin
      .from('posts')
      .delete()
      .eq('slug', NEW_POST.slug);
    expect(deleted.error).toBeNull();
    expect(await storedPost(NEW_POST.slug)).toBeUndefined();
  });

  it.each([
    ['id', '00000000-0000-4000-8000-000000000000'],
    ['published_at', '2020-01-01T00:00:00Z'],
    ['created_at', '2020-01-01T00:00:00Z'],
    ['updated_at', '2020-01-01T00:00:00Z'],
  ])('cannot set %s', async (column, value) => {
    const before = await storedPosts();

    const inserted = await clients.admin
      .from('posts')
      .insert({ ...NEW_POST, [column]: value });
    expect(inserted.error?.code).toBe(PERMISSION_DENIED);

    const updated = await clients.admin
      .from('posts')
      .update({ [column]: value })
      .eq('slug', PUBLISHED.slug);
    expect(updated.error?.code).toBe(PERMISSION_DENIED);

    expect(await storedPosts()).toEqual(before);
  });

  it('gets a publish date when publishing', async () => {
    const start = Date.now();
    const { data, error } = await clients.admin
      .from('posts')
      .update({ status: 'published' })
      .eq('slug', DRAFT.slug)
      .select()
      .single();
    expect(error).toBeNull();
    // Allow for a small clock difference with the Docker container.
    expect(Date.parse(data.published_at)).toBeGreaterThan(start - 60_000);
  });

  it('keeps the first publish date when unpublishing and republishing', async () => {
    for (const status of ['draft', 'published']) {
      const { data, error } = await clients.admin
        .from('posts')
        .update({ status })
        .eq('slug', PUBLISHED.slug)
        .select()
        .single();
      expect(error).toBeNull();
      expect(data).toMatchObject({ status, published_at: FIRST_PUBLISHED });
    }
  });

  it('hides a post from readers by unpublishing it', async () => {
    const { error } = await clients.admin
      .from('posts')
      .update({ status: 'draft' })
      .eq('slug', PUBLISHED.slug);
    expect(error).toBeNull();

    const read = await clients.reader.from('posts').select();
    expect(read.error).toBeNull();
    expect(read.data).toEqual([]);
  });

  it('can change the slug only before the first publish', async () => {
    const draft = await clients.admin
      .from('posts')
      .update({ slug: 'renamed-draft' })
      .eq('slug', DRAFT.slug);
    expect(draft.error).toBeNull();
    expect(await storedPost('renamed-draft')).toBeDefined();

    // Unpublishing does not unlock it.
    await clients.admin
      .from('posts')
      .update({ status: 'draft' })
      .eq('slug', PUBLISHED.slug);
    const locked = await clients.admin
      .from('posts')
      .update({ slug: 'renamed-post' })
      .eq('slug', PUBLISHED.slug);
    expect(locked.error?.code).toBe(RAISED_EXCEPTION);
    expect(await storedPost(PUBLISHED.slug)).toBeDefined();
  });

  it.each([
    ['an invalid slug', { slug: 'Not a slug' }, CHECK_VIOLATION],
    ['a slug in use', { slug: PUBLISHED.slug }, UNIQUE_VIOLATION],
    ['an unknown status', { status: 'archived' }, CHECK_VIOLATION],
    [
      'publishing without an excerpt',
      { status: 'published', excerpt: '' },
      CHECK_VIOLATION,
    ],
    [
      'publishing without a title',
      { status: 'published', title: '' },
      CHECK_VIOLATION,
    ],
    [
      'a cover without alt text',
      { cover_path: 'post/cover.png' },
      CHECK_VIOLATION,
    ],
  ])('is stopped by the database from saving %s', async (_, change, code) => {
    const { error } = await clients.admin
      .from('posts')
      .insert({ ...NEW_POST, ...change });
    expect(error?.code).toBe(code);
    expect(await storedPosts()).toHaveLength(2);
  });
});
