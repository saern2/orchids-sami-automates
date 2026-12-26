-- 0002_posts: blog posts. Same rules as 0001: anyone may read published rows,
-- there are no write policies, every write uses the service role from server code.
create table posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null,
  excerpt      text not null,                      -- card text and meta description, <= 200 chars
  body         text not null,                      -- Markdown
  cover_url    text,                               -- full URL (Supabase storage public URL or external)
  tags         text[] not null default '{}',
  published    boolean not null default false,
  published_at timestamptz,                        -- set the first time the post is published
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  constraint posts_excerpt_length check (char_length(excerpt) <= 200)
);
create index posts_published_at_idx on posts (published, published_at desc);

create trigger posts_set_updated_at
  before update on posts
  for each row execute function set_updated_at();

alter table posts enable row level security;
create policy "public read published posts" on posts for select using (published);
