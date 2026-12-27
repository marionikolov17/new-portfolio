# Data model

One table holds the posts, and one storage bucket holds the images.

## Posts

| Column                     | Notes                                                                          |
| -------------------------- | ------------------------------------------------------------------------------ |
| `id`                       | UUID, never shown to readers                                                   |
| `slug`                     | Unique. Lowercase letters, numbers and hyphens. Locked after the first publish |
| `title`, `excerpt`         | The excerpt is also the page description                                       |
| `content`                  | Markdown                                                                       |
| `cover_path`, `cover_alt`  | Optional image path in the bucket. Alt text is required with it                |
| `tags`                     | Text array. Move to its own table if tags need more than a name                |
| `status`                   | `draft` or `published`                                                         |
| `published_at`             | Set by the database on the first publish. Not writable through the API         |
| `created_at`, `updated_at` | Set by the database. Not writable through the API                              |

```sql
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  cover_path text,
  cover_alt text,
  tags text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (cover_path is null or coalesce(cover_alt, '') <> ''),
  check (
    status = 'draft'
    or (title <> '' and excerpt <> '' and published_at is not null)
  )
);

create function public.posts_before_write() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' then
    if old.published_at is not null then
      if new.slug <> old.slug then
        raise exception 'The slug is locked after the first publish';
      end if;
      new.published_at := old.published_at;
    end if;
    new.updated_at := now();
  end if;
  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;

create trigger posts_before_write before insert or update on public.posts
for each row execute function public.posts_before_write();
```

## Access policies

```sql
create function public.is_admin() returns boolean
language sql stable set search_path = '' as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role' = 'admin', false);
$$;

alter table public.posts enable row level security;

revoke all on public.posts from anon, authenticated;
grant select on public.posts to anon, authenticated;
grant delete on public.posts to authenticated;
grant
  insert (slug, title, excerpt, content, cover_path, cover_alt, tags, status),
  update (slug, title, excerpt, content, cover_path, cover_alt, tags, status)
on public.posts to authenticated;
grant select, insert, update, delete on public.posts to service_role;

create policy "Anyone reads published posts" on public.posts
for select to anon, authenticated using (status = 'published');

create policy "Admin manages all posts" on public.posts
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));
```

**Database-managed columns.** `id`, `published_at`, `created_at` and `updated_at`
are missing from the write permissions on purpose. The API rejects any attempt to set
them, even from the admin, so only the defaults and the trigger can. Two consequences:

- Backdating a post, for example when importing an old one, needs direct SQL.
- A new column cannot be written until its migration adds it to these permissions.

**`service_role`** is the role behind the secret key, which bypasses all policies. The
app never uses it. The tests need it to set up and clear local data.

The admin role lives in the user's `app_metadata`, which users cannot edit
themselves. Unlike a fixed user ID, it works in the local and production databases without changing the policy.

## Images

Bucket `blog-images`:

- **Public**, so `next/image` can fetch files without a session.
- Allows JPEG, PNG, WebP and AVIF up to 5 MB. SVG is excluded because it can
  contain scripts.
- Only the admin can upload, through an `insert` policy on `storage.objects`
  that checks the bucket and `is_admin()`.
- There is no public `select` policy, so files cannot be listed.

Path: `{post id}/{random UUID}-{width}x{height}.{extension}`. The size in the
name lets the page reserve space before the image loads, without another table.

**Accepted risk:** anyone who has the exact address of a draft's image can open
it. The random name makes it impractical to guess. Don't upload confidential
images.
