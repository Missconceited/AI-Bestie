create table if not exists bestie_hq (
  id integer primary key default 1 check (id = 1),
  state jsonb not null,
  updated_at timestamptz not null default now()
);
