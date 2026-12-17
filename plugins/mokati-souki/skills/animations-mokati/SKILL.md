---
name: animations-mokati
description: Ajoute des micro-animations sobres à l'application MOKATI SOUKI (chargement, boutons d'envoi, choix domicile ou salon, recherche, confirmation d'annulation) en respectant son identité noir, doré, brun. Utiliser quand le propriétaire demande de rendre l'application « plus vivante », « plus fluide », « plus pro », ou d'ajouter des animations.
---

# Micro-animations — MOKATI SOUKI

Idée tirée d'une vidéo Instagram (clic.droit_, « 10 animations que l'IA ne fait pas sauf si tu lui demandes ») : une IA n'ajoute pas ces détails d'elle-même, il faut les demander un par un.

## Règles

- Identité visuelle inchangée : noir, doré, brun, Playfair Display et Inter. Pas de nouvelle couleur.
- Durée courte : 150 à 300 ms. Une animation doit aider à comprendre, pas décorer.
- Toujours respecter `@media (prefers-reduced-motion: reduce)` : animations coupées pour ceux qui le demandent.
- CSS d'abord ; JavaScript seulement si le CSS ne suffit pas. Pas de bibliothèque (pas de compilation dans ce projet).
- Une animation à la fois, montrée au propriétaire avant la suivante.
- Après chaque ajout : lancer le skill `test-telephone`.

## Les 10 animations de la vidéo, et leur usage chez MOKATI SOUKI

| Animation | Usage chez MOKATI SOUKI | Priorité |
| --- | --- | --- |
| Skeleton (squelette de chargement) | Cartes de coiffeurs grises qui « respirent » pendant le chargement des profils | Haute, dès la phase 2 (recherche) |
| Morphing button (bouton qui se transforme) | Le bouton d'envoi devient un cercle qui tourne, puis une coche dorée | Haute, dès maintenant sur les deux formulaires |
| Segmented control (choix à onglets) | Choisir « À domicile » ou « En salon » avec un curseur doré qui glisse | Haute, phase 2 |
| Expanding search bar (recherche qui s'ouvre) | Recherche « coiffure, quartier » qui s'élargit au toucher | Moyenne, phase 2 |
| Hold to confirm (rester appuyé pour confirmer) | Annuler une réservation : on reste appuyé 1 seconde, pour éviter les annulations par erreur | Moyenne, phase 4 |
| Toggle squash & stretch (interrupteur élastique) | Interrupteurs des réglages du coiffeur (disponible, se déplace à domicile) | Basse |
| Liquid heart (cœur qui se remplit) | Ajouter un coiffeur en favori | Basse, phase 4 |
| Velocity tilt (carte qui penche) | À éviter : gêne sur téléphone | Non |
| Magnetic button (bouton aimanté) | À éviter : jugé pénible par les utilisateurs en commentaire, inutile au toucher | Non |

## Demande type à se faire

« Ajoute l'animation <nom> à <élément> dans livrable-final, en CSS, 200 ms, couleurs de la charte, coupée si prefers-reduced-motion. Montre-moi avant et après. »
