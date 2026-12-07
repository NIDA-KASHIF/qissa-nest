-- Qissa Nest database. Paste into Supabase → SQL Editor → Run (once).

-- 1. Who has paid. Rows are written by the Paddle webhook, or by you by hand
--    for bank-transfer customers.
create table if not exists public.subscriptions (
  id               bigint generated always as identity primary key,
  email            text not null,
  plan             text not null check (plan in ('monthly','yearly','lifetime')),
  status           text not null default 'active',      -- active | trialing | past_due | canceled
  source           text not null default 'paddle',      -- paddle | manual
  paddle_id        text unique,                          -- subscription id (sub_...) or transaction id (txn_...)
  child_name       text,
  child_age        text,
  answers          jsonb,
  current_period_end timestamptz,                        -- null for lifetime
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index if not exists subscriptions_email_idx on public.subscriptions (lower(email));

alter table public.subscriptions enable row level security;

-- A signed-in parent can read only the rows for their own email. Nobody can write from the browser.
drop policy if exists "read own subscription" on public.subscriptions;
create policy "read own subscription" on public.subscriptions
  for select to authenticated
  using (lower(email) = lower(auth.jwt() ->> 'email'));

-- 2. Nights each child has finished (for streaks and stars).
create table if not exists public.progress (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  night       int  not null,
  stars       int  not null default 0 check (stars between 0 and 3),
  finished_on date not null default current_date,
  created_at  timestamptz not null default now(),
  unique (user_id, night)
);

alter table public.progress enable row level security;

drop policy if exists "own progress read" on public.progress;
create policy "own progress read" on public.progress
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "own progress write" on public.progress;
create policy "own progress write" on public.progress
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "own progress update" on public.progress;
create policy "own progress update" on public.progress
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 3. Has this person got access right now?
create or replace function public.has_access() returns boolean
language sql stable security invoker as $$
  select exists (
    select 1 from public.subscriptions s
    where lower(s.email) = lower(auth.jwt() ->> 'email')
      and (
        s.plan = 'lifetime' and s.status = 'active'
        or s.status in ('active','trialing')
        or (s.status in ('canceled','past_due') and s.current_period_end > now())
      )
  );
$$;

-- Manual access for someone who paid by bank transfer (edit the email and plan, then run):
-- insert into public.subscriptions (email, plan, status, source, current_period_end)
-- values ('parent@example.com', 'yearly', 'active', 'manual', now() + interval '1 year');
