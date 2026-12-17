---
name: test-telephone
description: Teste chaque page de l'application MOKATI SOUKI sur un écran de téléphone (375 × 812 et 320 × 640) et en texte agrandi à 200 %, et signale ce qui déborde ou reste « [à compléter] ». Utiliser après toute modification de livrable-final/, avant un commit, ou quand le propriétaire demande « teste sur téléphone », « vérifie l'affichage mobile ».
---

# Test sur téléphone — MOKATI SOUKI

Règle du projet : aucune page ne doit déborder, à 375 × 812, à 320 × 640, ni avec le texte agrandi à 200 %.

## Étapes

1. Ouvrir l'application dans le navigateur intégré : la configuration `mokati-apercu` de `.claude/launch.json` (aperçu local), ou l'aperçu en ligne https://ngjacques25-prog.github.io/mokati-souki/livrable-final/ pour tester la version publiée.
2. Régler la taille de l'écran sur 320 × 640 (puis refaire en 375 × 812).
3. Exécuter dans la page le contenu de `verifier-pages.js` (dans le dossier de ce skill). Il parcourt toutes les pages, à 100 % puis 200 %, et rend un tableau : page, largeur, éléments qui dépassent, nombre de passages « [à compléter] ». Ajouter à la liste `PAGES` du script toute nouvelle page de `ROUTES` dans `app.js`.
4. Pour chaque élément qui dépasse, faire une capture d'écran de la page concernée et corriger dans `livrable-final/style.css`.
5. Remettre la taille d'écran normale (preset « desktop ») à la fin.

## Ne jamais

- Envoyer un vrai formulaire pendant le test : les inscriptions partent dans la vraie base. Pour tester l'envoi, remplacer d'abord `window.fetch` dans la page par une fausse fonction qui renvoie `{ ok: true }`.

## Rapport

En français simple : « Toutes les pages passent » ou la liste des pages à corriger, avec une capture.
