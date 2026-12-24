-- AnswerRank schema. Run in the Supabase SQL editor.
create table if not exists public.brands (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, domain text, competitors text[] not null default '{}',
  created_at timestamptz not null default now(), unique(user_id)
);
create table if not exists public.prompts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  text text not null, created_at timestamptz not null default now()
);
create table if not exists public.runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  prompt_id uuid not null references public.prompts(id) on delete cascade,
  engine text not null default 'gemini',
  answer text not null, mentioned boolean not null, position int,
  competitors_mentioned text[] not null default '{}',
  sentiment text, sources text[] not null default '{}',
  created_at timestamptz not null default now()
);
create table if not exists public.context_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null, title text not null, body text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.drafts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  request text not null, output text not null, created_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free', status text not null default 'active',
  stripe_session_id text, updated_at timestamptz not null default now()
);
create index if not exists runs_user_created on public.runs(user_id, created_at desc);
create index if not exists prompts_user on public.prompts(user_id);

alter table public.brands enable row level security;
alter table public.prompts enable row level security;
alter table public.runs enable row level security;
alter table public.context_items enable row level security;
alter table public.drafts enable row level security;
alter table public.subscriptions enable row level security;

do $$ declare t text; begin
  foreach t in array array['brands','prompts','runs','context_items','drafts'] loop
    execute format('drop policy if exists "own_%1$s" on public.%1$s', t);
    execute format('create policy "own_%1$s" on public.%1$s for all using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
  end loop;
end $$;
-- Users may only READ their subscription; only the service role (webhook) writes it.
drop policy if exists "read_own_sub" on public.subscriptions;
create policy "read_own_sub" on public.subscriptions for select using (auth.uid() = user_id);

-- Table permissions (RLS above still limits rows to their owner).
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on public.brands, public.prompts, public.runs, public.context_items, public.drafts to authenticated;
revoke insert, update, delete on public.subscriptions from anon, authenticated;
grant select on public.subscriptions to authenticated;
grant all on public.brands, public.prompts, public.runs, public.context_items, public.drafts, public.subscriptions to service_role;
