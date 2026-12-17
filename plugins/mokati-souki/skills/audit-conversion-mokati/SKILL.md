---
name: audit-conversion-mokati
description: Audite une page de MOKATI SOUKI (accueil, liste d'attente, candidature fondateurs, ou page en ligne) et dit pourquoi les visiteurs ne s'inscrivent pas : note sur 100, 5 améliorations rapides classées, premier écran réécrit, hypothèses à tester. Utiliser pour « pourquoi personne ne s'inscrit », « audite la page », « améliore l'accueil », « taux d'inscription ». Adapté du skill landing-cro-audit.
---

# Audit des inscriptions — MOKATI SOUKI

Objectif : trouver ce qui empêche un visiteur de rejoindre la liste d'attente ou de candidater, et le corriger. Pas de flatterie, pas de conseils vagues. Réponse en français simple.

## 1. Récupérer la page

- Par défaut, l'aperçu en ligne : https://ngjacques25-prog.github.io/mokati-souki/livrable-final/ ; l'ouvrir dans le navigateur intégré **en format téléphone (375 × 812)**, puisque la plupart des visiteurs viennent d'Instagram sur mobile. Faire une capture de chaque écran.
- Ou le code dans `livrable-final/app.js` (pages dans `ROUTES`, formulaires dans `FORMS`).
- Ce qu'on ne peut pas voir (vitesse réelle, provenance des visiteurs) est noté « non vérifié ».
- Ne jamais envoyer un vrai formulaire pendant l'audit : les inscriptions partent dans la vraie base.

## 2. Questions (3 au plus, seulement si la réponse manque)

1. Quelle page et quel public : clients ou coiffeur·ses ?
2. D'où viennent les visiteurs (Instagram, TikTok, bouche-à-oreille) ?
3. Combien d'inscriptions par semaine aujourd'hui ? (Le propriétaire peut compter dans Supabase, Table Editor.)

## 3. Grille sur 100

| Critère | Points | Ce qu'on vérifie |
| --- | --- | --- |
| Promesse en 5 secondes | 20 | On comprend qui, quoi, où, sans faire défiler |
| Bouton | 15 | Un seul bouton principal, verbe + bénéfice, visible sans défiler sur téléphone |
| Confiance | 15 | Preuves **vraies** près de la promesse ; aucun faux avis ni faux chiffre |
| Freins | 10 | Prix, sécurité à domicile, fiabilité des coiffeurs, désinscription traités |
| Cohérence avec la source | 15 | La page reprend les mots du post ou de la pub qui y mène |
| Effort demandé | 10 | Nombre de champs, champs facultatifs bien signalés, distractions |
| Téléphone | 10 | Lisible au pouce, rien ne déborde, bouton accessible |
| Clarté du texte | 5 | Phrases courtes, tutoiement cohérent, pas de jargon |

Une note par critère, avec une phrase qui **cite le texte de la page**.

## 4. Livrable, dans cet ordre

1. **Note sur 100** et le blocage principal en une phrase.
2. **5 améliorations rapides** : action, impact (1 à 3), effort (1 à 3), pourquoi.
3. **Premier écran réécrit** : titre (2 variantes), sous-titre, bouton, signal de confiance, prêts à copier. Toujours dans la charte (`design-references/DESIGN.md`).
4. **3 hypothèses** : « Si on change X, alors Y augmentera, parce que Z » (à prioriser avec `plan-tests-mokati`).
5. **Ce qui est bien et à garder**, en une ligne, seulement si c'est vrai.

## Règles

- Citer la partie de la page avant de la critiquer.
- Un conseil = une action concrète. Interdit : « améliorer la clarté », « renforcer la confiance ».
- Jamais de gain chiffré promis : « à tester ».
- Les corrections se font seulement avec l'accord du propriétaire, puis `test-telephone`.
- Pour les valeurs visuelles : skill `page-mokati`, partie B.
