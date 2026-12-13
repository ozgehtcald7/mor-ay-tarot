-- Mor Ay Tarot Günlüğü: tablo, RLS ve izinler
create table public.tarot_kayitlari (
  id bigint generated always as identity primary key,
  rumuz text not null check (char_length(trim(rumuz)) between 2 and 30),
  acilim text not null check (char_length(acilim) between 1 and 40),
  kart text not null check (char_length(kart) between 1 and 400),
  mesaj text not null check (char_length(trim(mesaj)) between 1 and 280),
  created_at timestamptz not null default now()
);

alter table public.tarot_kayitlari enable row level security;

create policy "Herkes okuyabilir" on public.tarot_kayitlari
  for select to anon using (true);

create policy "Herkes ekleyebilir" on public.tarot_kayitlari
  for insert to anon with check (true);

-- Yalnızca okuma ve ekleme izni
revoke all on public.tarot_kayitlari from anon, authenticated;
grant select, insert on public.tarot_kayitlari to anon;
grant usage, select on all sequences in schema public to anon;
