-- MOKATI SOUKI — tables de l'aperçu (liste d'attente + candidatures fondateurs)
-- À coller dans Supabase : SQL Editor > New query > Run.
-- Le public peut seulement AJOUTER une inscription : il ne peut ni lire, ni modifier, ni supprimer.
-- Toi, tu consultes et exportes les inscriptions depuis Table Editor (connecté à ton compte).

create table if not exists public.liste_attente (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  prenom        text not null check (char_length(prenom) between 1 and 120),
  email         text not null check (char_length(email) between 3 and 120 and email like '%@%'),
  ville         text not null check (char_length(ville) between 1 and 120),
  pour          text check (char_length(pour) <= 120),
  specialite    text check (char_length(specialite) <= 120),
  consentement  boolean not null check (consentement)
);

create table if not exists public.candidatures_fondateurs (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  prenom        text not null check (char_length(prenom) between 1 and 120),
  nom           text not null check (char_length(nom) between 1 and 120),
  email         text not null check (char_length(email) between 3 and 120 and email like '%@%'),
  telephone     text check (char_length(telephone) <= 30),
  specialite    text not null check (char_length(specialite) between 1 and 120),
  ville         text not null check (char_length(ville) between 1 and 120),
  instagram     text check (char_length(instagram) <= 120),
  consentement  boolean not null check (consentement),
  statut        text not null default 'à contacter'
);

-- Sécurité : on active la protection par ligne, puis on n'autorise que l'ajout.
alter table public.liste_attente enable row level security;
alter table public.candidatures_fondateurs enable row level security;

drop policy if exists "Le public peut s'inscrire" on public.liste_attente;
create policy "Le public peut s'inscrire" on public.liste_attente
  for insert to anon with check (true);

drop policy if exists "Le public peut candidater" on public.candidatures_fondateurs;
create policy "Le public peut candidater" on public.candidatures_fondateurs
  for insert to anon with check (statut = 'à contacter');

-- Droits minimaux pour le public : ajout uniquement.
revoke all on public.liste_attente, public.candidatures_fondateurs from anon;
grant insert (prenom, email, ville, pour, specialite, consentement) on public.liste_attente to anon;
grant insert (prenom, nom, email, telephone, specialite, ville, instagram, consentement) on public.candidatures_fondateurs to anon;

-- Un e-mail = une inscription (ajouté le 17/12/2026). L'application affiche alors « tu es déjà inscrit·e ».
create unique index if not exists liste_attente_email_unique
  on public.liste_attente (lower(email));
create unique index if not exists candidatures_fondateurs_email_unique
  on public.candidatures_fondateurs (lower(email));

-- Fonction de réveil appelée chaque semaine par GitHub (.github/workflows/reveil-supabase.yml).
-- Elle ne lit aucune donnée.
create or replace function public.ping()
returns text
language sql
stable
set search_path = ''
as $$ select 'ok'::text $$;

revoke all on function public.ping() from public;
grant execute on function public.ping() to anon;
