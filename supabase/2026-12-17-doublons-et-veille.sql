-- MOKATI SOUKI — mise à jour du 17/12/2026
-- À coller une seule fois dans Supabase : SQL Editor > New query > Run.
-- (Déjà inclus dans schema.sql pour une base neuve.)

-- 1. Un e-mail = une inscription.
--    Si la commande échoue avec « could not create unique index », c'est qu'il y a déjà des doublons.
--    Pour les voir :
--      select lower(email), count(*) from public.liste_attente group by 1 having count(*) > 1;
--      select lower(email), count(*) from public.candidatures_fondateurs group by 1 having count(*) > 1;
--    Supprime les lignes en trop dans Table Editor, puis relance ce fichier.
create unique index if not exists liste_attente_email_unique
  on public.liste_attente (lower(email));
create unique index if not exists candidatures_fondateurs_email_unique
  on public.candidatures_fondateurs (lower(email));

-- 2. Petite fonction de « réveil » : appelée chaque semaine par GitHub
--    (.github/workflows/reveil-supabase.yml) pour que le projet gratuit ne se mette pas en pause.
--    Elle ne lit aucune donnée.
create or replace function public.ping()
returns text
language sql
stable
set search_path = ''
as $$ select 'ok'::text $$;

revoke all on function public.ping() from public;
grant execute on function public.ping() to anon;
