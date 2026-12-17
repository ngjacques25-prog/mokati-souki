---
name: video-papier-mokati
description: À partir d'une image (photo de coiffure, logo, visuel MOKATI SOUKI), écrit pas à pas les prompts pour fabriquer une vidéo en papier découpé animé image par image (stop-motion) pour Instagram ou TikTok, avec les outils d'image et de vidéo que le propriétaire utilise déjà. Utiliser pour « vidéo en papier découpé », « motion design », « stop-motion », « animer cette photo pour Instagram ». Adapté du skill motion-design.
---

# Vidéo en papier découpé — MOKATI SOUKI

Une image → trois prompts → une vidéo de 10 secondes où la scène se construit en morceaux de papier déchiré. **Ce skill ne génère rien** : il regarde l'image, écrit le prompt de chaque étape, le propriétaire le lance dans son outil, puis dépose le résultat. Échanges en français ; **les prompts restent en anglais** (les outils de génération les comprennent mieux), avec une ligne en français qui dit ce qu'ils demandent.

Idées pour MOKATI SOUKI : la couverture de l'accueil (femme aux tresses) qui s'assemble ; un fauteuil de salon, des peignes et des perles qui tombent en place ; le logo doré qui se pose en dernier. Format conseillé : **9:16** pour les reels et les stories.

## Façon de faire

- Commencer directement à l'étape 1, sans préambule.
- Chaque prompt dans son propre bloc de code, pour le copier d'un clic.
- Chaque passage de relais est court : lignes étiquetées, espaces entre elles.

## Étape 1 — Nommer le projet, puis déposer l'image

Demander seulement : **« Comment s'appelle ce projet ? »** (par exemple `tresses-accueil`, `fauteuil-salon`).

Créer le dossier `videos/<projet>/reference/` à la racine du projet et donner son chemin complet, seul sur sa ligne. Les images de `livrable-final/images/` peuvent servir de point de départ : proposer de copier celle choisie dans ce dossier. Rappel : les photos de la maquette sont générées ; ne pas les présenter comme de vrais clients ou de vrais coiffeurs.

Quand le propriétaire dit « c'est fait », lister le dossier par date (`ls -t`) : le fichier le plus récent est l'image à animer. Retenir les noms déjà vus : à chaque étape, le nouveau fichier en tête de liste est le résultat du dernier prompt.

## Étape 2 — Prompt « papier découpé »

Regarder l'image et écrire UN prompt d'image, en un seul paragraphe :

- décrire brièvement ce qu'on voit : sujet, pose, couleurs principales, composition, textes éventuels ;
- ajouter mot pour mot ce bloc de style : *"Built entirely from layered cut-and-torn paper pieces: every shape is a separate flat paper cutout with rough torn edges, visible paper grain and fibre texture, and a hard drop shadow beneath it. Small rough white negative-space slivers show between the pieces. Muted, tactile, slightly desaturated color treatment. A mosaic of overlapping paper facets, like a real handmade paper artwork photographed under soft directional light. No smooth gradients, no digital flatness, no glossy 3D — it must look like real cut paper."*
- garder le sujet, la composition et les couleurs (noir, doré, brun de la marque) ; ne changer que la matière.

Présenter :

> Voici ton **prompt papier découpé** : il refait [description en une ligne] en collage de papier déchiré.
>
> (bloc de code)
>
> **À générer :**
> - **Outil** : ton outil de génération d'images habituel
> - **Modèle** : **GPT Image 2.0**
> - **Joindre** : ton image d'origine
> - **Enregistrer** le résultat dans `videos/<projet>/reference/`, puis dire « c'est fait »

## Étape 3 — Le mouvement

> **Chaque vidéo commence par l'assemblage** : la scène se construit en papier, puis se pose.
>
> **Ensuite, on peut ajouter un mouvement**, par exemple : *la coiffeuse noue la dernière tresse · des perles tombent et rebondissent · le logo doré se pose et brille.*
>
> Tu veux ajouter un mouvement ? Dis-moi ce qui se passe, ou réponds « non » pour l'assemblage seul.

## Étape 4 — Prompt « planche de 9 cases »

UN prompt d'image pour une planche 3 × 3 qui montre l'assemblage case par case :

- AUCUN texte, étiquette, légende ni chiffre dans la grille ;
- du fond vers l'avant : case 1 presque vide avec les premiers morceaux du fond ; puis le sol ; le décor ; les accessoires ; le personnage principal morceau par morceau ; si un mouvement est demandé, l'avant-dernière case le montre ; la dernière case est l'image papier complète ;
- le même style papier dans toutes les cases ; finir en répétant : no text or writing in any panel.

Présenter avec : **Modèle GPT Image 2.0**, **format** 9:16 (reel), 1:1 ou 16:9, **joindre** l'image papier, **enregistrer** dans le dossier.

## Étape 5 — Prompt d'animation

UN paragraphe, dans cet ordre fixe. L'ouverture et les trois blocs de fin sont mot pour mot, sans jamais les reformuler :

1. OUVERTURE : *"Animate this as a handcrafted stop-motion paper collage assembly. Every element must enter the frame as a flat pre-cut torn paper piece pushed in from outside the frame."*
2. ASSEMBLAGE : du fond vers l'avant. Fond (mur du salon) par le haut et les côtés ; sol par le bas en bandes ; décor (fauteuil, miroir, étagère de produits) par les côtés ; accessoires (peignes, perles, ciseaux) qui se posent ; personnage EN DERNIER, morceau par morceau, du bas vers le haut : pieds, vêtements, buste, bras, mains, tête, traits du visage, **cheveux et tresses en tout dernier**. Pour un visage : mâchoire, joues, nez, front, yeux avec un petit reflet blanc, sourcils, cheveux. Chaque objet a une ombre de papier nette ; les détails et le logo arrivent en petits découpages séparés.
3. MOUVEMENT (seulement s'il est demandé) : après l'assemblage, introduit par *"As the final beat…"*. Un seul mouvement, avec des verbes possibles pour du papier (slide, drop, rotate, tumble, lift, scatter, tip, swing, snap forward). Enchaîner cause et effet, et finir par *"tiny scattered paper flecks"*. Sans mouvement, finir par *"all pieces settle and lock into place with tiny staggered adjustments."*
4. STYLE : *"Motion should feel tactile, slightly imperfect, editorial, and stop-motion realistic, with tiny misalignments, staggered timing, hard shadows, rough white torn edges, overlapping paper layers, and visible paper texture."*
5. INTERDITS : *"No folding, no morphing, no in-place drawing, no smooth digital animation. Every piece is a pre-made flat cutout sliding, rotating, or dropping into place."*
6. SON : *"Sound design: ASMR paper-only foley, including soft paper slides, taps, shuffles, drops, and friction. No music, no voice, no ambient sound, no extra effects."*

Présenter avec : **outil** de génération vidéo habituel, **modèle Seedance 2.0**, **joindre** la planche de 9 cases comme image de départ, **réglages** 10 s, 720p, format choisi, son activé.

## Étape 6 — Fin

Proposer : une autre image, refaire un prompt, ou terminer. Rappeler que la publication sur Instagram reste au propriétaire (skill `pub-instagram-mokati` pour le lien suivi en bio).

## Garde-fous

- Jamais de personne publique réelle ni d'œuvre célèbre nommée dans un prompt : décrire de façon générique.
- Chaque prompt = un paragraphe sans retour à la ligne ; les 4 blocs fixes sont mot pour mot.
- Toujours écrire le modèle sur sa propre ligne : GPT Image 2.0 pour les images, Seedance 2.0 pour la vidéo.
- Si le propriétaire colle l'image dans la conversation au lieu de l'enregistrer, la regarder et continuer.
- Le dossier `videos/` peut devenir lourd : proposer de l'ajouter à `.gitignore` avant le premier commit.
