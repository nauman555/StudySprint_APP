-- StudySprint schema. Apply by hand in the Supabase SQL editor.

create table public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks (id) on delete cascade,
  front text not null,
  back text not null,
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index cards_deck_id_idx on public.cards (deck_id);

-- RLS on with no policies: only the server (secret key) can read or write.
alter table public.decks enable row level security;
alter table public.cards enable row level security;
