---
name: pub-instagram-mokati
description: Aligne un post, une story, une pub Instagram ou TikTok (ou un e-mail) de MOKATI SOUKI avec la page où il mène : même promesse, lien suivi (UTM), mesure de chaque étape, diagnostic du parcours clic > page > formulaire. Utiliser pour « ma pub ne marche pas », « lien pour ma bio », « page pour cette campagne », « UTM », « suivi des inscriptions ». Adapté du skill ads-landing-match.
---

# Cohérence post ou pub → page → mesure — MOKATI SOUKI

Objectif : quelqu'un qui clique sur un post de @mokati_souki arrive sur une page qui tient **exactement** la même promesse, et on sait combien de personnes passent chaque étape. Ce skill ne rédige pas les posts eux-mêmes : il relie le post à la page. Réponse en français simple.

## 1. Entrées (3 questions au plus si elles manquent)

1. Le post ou la pub : plateforme, texte, visuel, public visé (clients ou coiffeur·ses).
2. L'action attendue : liste d'attente (`#/liste-attente`) ou candidature (`#/fondateurs`).
3. Les chiffres s'il y en a : vues, clics sur le lien, inscriptions, dépense.

## 2. Test de cohérence, en 4 points

1. **Promesse** : le titre de la page reprend-il les mots du post ?
2. **Offre** : même ville, mêmes avantages, même date de lancement ?
3. **Ton et visuel** : on reconnaît le post en arrivant (photo du même style, noir, doré, brun) ?
4. **Intention** : post de découverte → page qui explique ; recherche précise (« coiffeuse afro à domicile Paris ») → page directe, bouton tout de suite.

Un verdict par point, avec les deux textes cités côte à côte.

## 3. Livrable

1. **Premier écran aligné** : titre, sous-titre, bouton, signal de confiance, 2 variantes, dans la charte (`design-references/DESIGN.md`).
2. **Lien suivi (UTM)**. Tout en minuscules, sans espace ni accent :
   - `utm_source` : instagram, tiktok, facebook, newsletter
   - `utm_medium` : bio, story, post, reel, paid_social, email
   - `utm_campaign` : public-ville-mois, par exemple `fondateurs-paris-2027-01`
   - `utm_content` : la variante du post, par exemple `photo-tresses`

   Exemple : `https://ngjacques25-prog.github.io/mokati-souki/livrable-final/?utm_source=instagram&utm_medium=bio&utm_campaign=liste-paris-2027-01#/liste-attente` (les paramètres avant le `#`, la page après).
3. **Ce qu'on mesure** : vues du post, clics sur le lien (statistiques Instagram), inscriptions (Supabase). Aujourd'hui l'application **n'enregistre pas** la source UTM. La faire suivre jusqu'à la base demande une nouvelle colonne dans `supabase/schema.sql`, un changement dans `app.js`, et une mise à jour de la page Confidentialité : le proposer au propriétaire, ne pas le faire sans son accord.
4. **Diagnostic du parcours**, si des chiffres existent :
   - peu de clics par rapport aux vues : le post ou le public visé ne marche pas ;
   - beaucoup de clics, peu de pages affichées : lenteur ou mauvais lien ;
   - page vue, peu d'inscriptions : promesse ou page (lancer `audit-conversion-mokati`) ;
   - formulaire commencé, peu envoyé : trop de champs ou manque de confiance.

   Calculer les taux étape par étape et nommer **une** fuite prioritaire. Sur de petits chiffres, le dire.
5. **Avant de publier** : lien testé sur téléphone, UTM présents, page de remerciement visible après l'inscription, aucun cookie ajouté sans bandeau.

## Règles

- Un post ou une pub = une promesse = une page = une action.
- Aucune promesse sur la page qui n'est pas dans le post, et inversement.
- Pas de faux avis ni de faux chiffres dans les posts non plus.
- Ne jamais publier, commenter ou envoyer à la place du propriétaire : tout est proposé, il publie lui-même.
- Pas de taux de clic « normal » chiffré sans source récente : ça dépend du secteur et du pays.
