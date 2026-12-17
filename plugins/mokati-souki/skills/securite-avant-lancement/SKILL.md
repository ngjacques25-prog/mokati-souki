---
name: securite-avant-lancement
description: Vérifie la sécurité de l'application MOKATI SOUKI avant une mise en ligne ou une diffusion (base Supabase, clés, formulaires, pages légales, sauvegardes). Utiliser quand le propriétaire demande « vérifie la sécurité », « est-ce que je peux lancer ? », « check avant diffusion », ou avant d'envoyer l'aperçu à de vrais coiffeurs et clients.
---

# Sécurité avant lancement — MOKATI SOUKI

Le propriétaire n'est pas développeur : rapport en français simple, sans jargon.

**Règle d'or : d'abord un rapport, aucune modification avant son feu vert.** Ce contrôle dit où regarder ; il ne prouve pas que l'application est inviolable. Dès qu'il y aura des paiements ou des données sensibles, conseiller un audit par un professionnel. On ne teste que l'application MOKATI SOUKI, jamais un autre site.

## 1. Tests automatiques de la base Supabase

Lancer `bash "${CLAUDE_PLUGIN_ROOT}/skills/securite-avant-lancement/verifier-supabase.sh"` depuis la racine du projet. Le script lit l'URL et la clé publique dans `livrable-final/app.js`, puis vérifie, **sans rien ajouter dans la base** :

- que le projet Supabase est réveillé (les projets gratuits se mettent en pause après une semaine sans activité : l'adresse renvoie alors une erreur 526 « hibernation ») ;
- que le public ne peut pas lire les deux tables ;
- que le public ne peut ni modifier ni supprimer (filtre `id=eq.-1` : même si la règle était cassée, aucune ligne ne serait touchée) ;
- qu'un texte trop long et une inscription sans consentement sont refusés ;
- qu'un candidat ne peut pas se donner un statut « validé ».

Une erreur 526 peut aussi venir d'une base qui se réveille (constaté le 17/12/2026 : réponse normale une minute plus tard). Relancer le script une fois avant de conclure. Si le projet reste en pause : expliquer que les inscriptions ne partent plus vers la base (l'application garde une copie sur l'appareil et propose l'e-mail), et que le propriétaire doit cliquer sur **Restore project** dans le tableau de bord Supabase. Ne jamais le faire à sa place sans son accord.

## 2. Liste des 25 points (adaptée à l'aperçu)

Pour chaque point : OK, À faire, ou Pas encore concerné (l'aperçu n'a ni comptes ni paiements).

1. Clés secrètes hors du code : chercher `service_role`, `sb_secret`, `.env` dans les fichiers **et dans l'historique Git** (`git log -p --all`).
2. Fichier `.env` jamais publié (`.gitignore`).
3. Essais limités : piège à robots présent dans les formulaires (champ `site` caché, classe `.hp`).
4. Mots de passe chiffrés — pas encore concerné.
5. Sessions qui expirent — pas encore concerné.
6. Droits vérifiés côté serveur : règles de `supabase/schema.sql` (ajout seulement).
7. Sécurité activée par table : `enable row level security` sur chaque table.
8. Saisies contrôlées : longueurs maximales dans le formulaire (`maxlength`) **et** dans la base (`check`).
9. et 10. Fichiers envoyés — pas encore concerné.
11. HTTPS partout : `curl -sI` sur l'aperçu en ligne, chercher `Strict-Transport-Security`.
12. et 13. Erreurs détaillées masquées, un seul message d'erreur pour l'utilisateur.
14. Webhooks signés — pas encore concerné.
15. Dépendances à jour : l'aperçu n'en a pas (HTML, CSS et JavaScript simples).
16. et 17. Sauvegarde automatique et déjà restaurée : demander au propriétaire s'il a exporté les inscriptions.
18. à 20. E-mails de confirmation, mot de passe oublié, e-mails hors spam — pour la phase comptes.
21. Mentions légales : compter les passages « [à compléter] » dans `ROUTES` de `app.js`.
22. Politique de confidentialité : vérifier qu'elle dit bien où sont stockées les données (Supabase, Francfort, Union européenne).
23. Bandeau cookies : l'aperçu n'utilise ni cookies ni mesure d'audience ; à revoir si on en ajoute.
24. Alerte si l'application plante — à prévoir pour la phase comptes.
25. Administration en double authentification : vérifier que le compte Supabase et le compte GitHub ont la double authentification.

## 3. Rapport

Un tableau : point, état, ce qu'il faut faire, qui doit le faire (Claude ou le propriétaire). Les points bloquants en premier. Ensuite, proposer les corrections et attendre l'accord.
