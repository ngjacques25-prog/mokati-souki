---
name: plan-tests-mokati
description: Construit un plan de tests pour augmenter les inscriptions de MOKATI SOUKI : hypothèses, priorité (score ICE), mesure, durée, règles d'arrêt, suivi. Utiliser pour « quoi tester », « plan de test », « test A/B », « priorise mes idées », « optimiser les inscriptions ». Adapté du skill ab-test-plan.
---

# Plan de tests — MOKATI SOUKI

Objectif : tester peu de choses, dans le bon ordre, sans conclure trop tôt. Réponse en français simple.

## 1. Cadrer (3 questions au plus)

1. Quelle mesure faire monter : inscriptions à la liste d'attente, candidatures de coiffeur·ses, clics sur un bouton ?
2. Combien de visites et d'inscriptions par semaine ? (Inscriptions : Supabase, Table Editor, tables `liste_attente` et `candidatures_fondateurs`.)
3. Y a-t-il un outil de mesure des visites ? Aujourd'hui l'aperçu n'en a aucun, ni cookie.

## 2. Choisir la méthode selon le trafic

À ce stade, MOKATI SOUKI a peu de visiteurs : **un vrai test A/B ne donnera pas de résultat fiable.** Le dire clairement. À la place :

- un changement fort (pas un détail de couleur), en comparant **avant / après** sur 2 à 4 semaines pleines ;
- en gardant la même source de visiteurs pendant la comparaison (par exemple, les mêmes types de posts Instagram) ;
- avec des retours qualitatifs : faire tester par 3 à 5 vrais coiffeur·ses et clients sur leur téléphone (étape prévue dans `SUIVI.md`), et noter les questions reçues par e-mail ou Instagram.

Vrai test A/B seulement à partir de plusieurs centaines d'inscriptions par mois.

## 3. Écrire chaque hypothèse

**Si** on change [élément], **alors** [mesure] va [monter], **parce que** [constat réel : retour d'un testeur, question fréquente, audit `audit-conversion-mokati`].

Sans « parce que » fondé sur un constat, ce n'est pas une hypothèse : l'écarter.

## 4. Prioriser avec ICE

Noter de 1 à 10 : **I**mpact, **C**onfiance (appuyée sur des faits ou non), **E**ffort inverse (facilité). Score = moyenne. Commencer par le plus haut.

Ordre d'impact habituel : promesse du premier écran, bouton, preuve, formulaire (nombre de champs), offre fondateurs, puis seulement les détails.

## 5. Livrable

Tableau : n°, hypothèse, élément modifié, mesure principale, mesure de sécurité (par exemple : la qualité des inscriptions ne baisse pas), score ICE, durée prévue, statut.

Puis pour le test n° 1 :

- version actuelle et nouvelle version, écrite et prête à copier, dans la charte ;
- ce qu'on mesure et où on le lit ;
- **règles d'arrêt écrites avant de commencer** : durée minimale (2 semaines complètes au moins) ; ne pas s'arrêter parce qu'une version « gagne » au bout de 3 jours ;
- ce qu'on fait si le résultat est neutre (c'est un vrai résultat) ou moins bon.

## Règles

- Une seule chose change à la fois.
- Jamais de gagnant annoncé sans volume suffisant : dire « tendance, pas une preuve ».
- Noter chaque test et son résultat dans `SUIVI.md` (journal daté) : hypothèse, dates, résultat, leçon.
- Ajouter un outil de mesure des visites change la page Confidentialité et peut exiger un bandeau cookies : à décider avec le propriétaire avant.
