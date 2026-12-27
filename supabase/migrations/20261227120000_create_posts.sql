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

-- The role lives in app_metadata, which users cannot edit themselves.
create function public.is_admin() returns boolean
language sql stable set search_path = '' as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role' = 'admin', false);
$$;

alter table public.posts enable row level security;

-- id, published_at, created_at and updated_at are left out of the write
-- permissions on purpose, so only the defaults and the trigger can set them.
revoke all on public.posts from anon, authenticated;
grant select on public.posts to anon, authenticated;
grant delete on public.posts to authenticated;
grant
  insert (slug, title, excerpt, content, cover_path, cover_alt, tags, status),
  update (slug, title, excerpt, content, cover_path, cover_alt, tags, status)
on public.posts to authenticated;

-- Explicit, so it does not depend on the project's default privileges. The app
-- never uses this role. The tests use it to set up and clear local data.
grant select, insert, update, delete on public.posts to service_role;

create policy "Anyone reads published posts" on public.posts
for select to anon, authenticated using (status = 'published');

create policy "Admin manages all posts" on public.posts
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));
