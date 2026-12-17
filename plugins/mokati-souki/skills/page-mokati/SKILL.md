---
name: page-mokati
description: Construit ou retravaille une page d'inscription de MOKATI SOUKI (liste d'attente des clients, candidature des coiffeurs fondateurs, future page de lancement) qui donne envie d'agir : questions de départ, structure, texte, référencement, puis règles visuelles de la charte. Utiliser pour « fais une page », « refais l'accueil », « page pour les coiffeurs », « écris le texte de la page ». Adapté du skill landing-page-design.
---

# Page qui convertit — MOKATI SOUKI

Une page = **une offre → un public → une action**. Chez MOKATI SOUKI, il y a deux publics, donc deux actions qui ne se mélangent pas :

- **Clients** : rejoindre la liste d'attente (`#/liste-attente`).
- **Coiffeur·ses** : candidater comme fondateur·rice (`#/fondateurs`).

L'accueil sert d'aiguillage entre les deux. Une page de campagne (pub, post Instagram) ne vise qu'un seul des deux publics.

D'abord la partie A (ce que dit la page), ensuite la partie B (comment elle s'affiche). Le propriétaire n'est pas développeur : répondre en français simple.

## Partie A — Ce que dit la page

### A1. Questions de départ (en une seule fois, seulement ce qui manque)

- Quel public : clients ou coiffeur·ses ? Quelle ville ?
- Qu'est-ce qu'on promet exactement ? (Clients : être prévenu·e au lancement. Fondateurs : avantages réels à confirmer avec le propriétaire, ne jamais en inventer.)
- D'où viennent les visiteurs : Instagram, TikTok, bouche-à-oreille, Google ?
- Les 3 freins principaux. Clients : « est-ce que les coiffeurs sont fiables ? », « quel prix ? », « à domicile, c'est sûr ? ». Coiffeur·ses : « combien ça coûte ? », « est-ce que j'aurai des clientes ? », « qui gère les annulations ? ».
- Preuves disponibles : **seulement des vraies**. Pas de faux avis, pas de faux chiffres, pas de photos présentées comme de vrais coiffeurs (règle du projet).

Sans réponse : faire une hypothèse, l'écrire en une ligne, continuer.

### A2. Structure

**Premier écran** : titre (résultat + public), sous-titre (comment, où), bouton principal (verbe + ce qu'on obtient), un signal de confiance vrai, photo du monde du salon afro.

**Milieu** : le problème et la solution, 3 à 5 bénéfices concrets, « comment ça marche » en 3 étapes, preuves réelles quand il y en aura.

**Bas** : questions fréquentes (6 à 12, basées sur les vrais freins), ce qui rassure (gratuit, sans engagement, désinscription possible), même bouton qu'en haut.

### A3. Règles qui font agir

- Un seul bouton principal par écran ; pas deux boutons qui se concurrencent en haut.
- Bénéfice avant fonctionnalité : « Ta coiffeuse vient chez toi le samedi matin » plutôt que « Réservation à domicile ».
- Précis plutôt que vague : « 3 clics », « Paris, Île-de-France et Lyon ».
- Si la visite vient d'une pub ou d'un post, le titre reprend les mots de la pub (skill `pub-instagram-mokati`).

### A4. Texte

- Formules de titre : « {résultat} sans {difficulté} », « Le {catégorie} pour {public} ». La phrase signature reste : « Le plus grand salon de coiffure du monde… sans salon ».
- Boutons : verbe + ce qu'on obtient (« Rejoins la liste d'attente », « Deviens fondateur »). Jamais « En savoir plus » ni « Envoyer ».
- Tutoiement, écriture inclusive avec le point médian, phrases courtes, pas de point d'exclamation dans les boutons et les titres.
- Mots interdits : révolutionner, ultime, magique, sans effort, de classe mondiale.

### A5. Ordre de travail

Premier écran, bénéfices, « comment ça marche », preuves, questions fréquentes, bouton final. Une section à la fois, montrée au propriétaire avant la suivante.

### A6. Référencement

Pages permanentes (accueil, liste d'attente, fondateurs) : titre et description clairs, questions fréquentes en questions et réponses simples. Pages de campagne limitées dans le temps : `noindex`.

## Partie B — Règles visuelles

**La charte `design-references/DESIGN.md` passe avant tout ce qui suit** (skill `charte-mokati`). Le skill d'origine imposait d'autres polices (Geist, Manrope) et des titres en dégradé de gris : ces règles sont **remplacées** par l'identité de MOKATI SOUKI.

- **Polices** : Playfair Display pour les titres, Inter pour le texte, rien d'autre. Graisses 400 à 600, pas de texte en gras épais.
- **Lisibilité** : `text-wrap: balance` sur les titres, `text-wrap: pretty` sur les paragraphes, pour éviter un mot seul en fin de ligne.
- **Espacements** : grille de 4 px (4, 8, 12, 16, 20, 24, 32, 40, 48, 64).
- **Arrondis imbriqués** : arrondi intérieur = arrondi extérieur moins l'espace entre les deux, jamais moins de 4 px.
- **Fonds** : unis, sans dégradé de couleur. Seule exception : le voile sombre sur les photos, pour lire le texte posé dessus.
- **Couleurs** : doré pour l'action principale et la marque, brun pour la couverture, noir pour le chemin coiffeur·se.
- **Icônes** : traits fins, une seule famille, la couleur du texte. Pas d'emoji.
- **Mouvement** : transform et opacité seulement, courbe de la charte, et coupé si `prefers-reduced-motion` (skill `animations-mokati`). Les apparitions au défilement utilisent `IntersectionObserver`, jamais un écouteur de défilement brut.
- **États** : survol, appui, focus visible au clavier, chargement en squelette, état vide composé, erreur précise sous le champ (jamais `alert()`).
- **Avant mise en ligne** : liens légaux en bas de page, page 404, validation des formulaires, favicon, titre, description, image de partage, texte alternatif des photos, lien d'accès direct au contenu, retour possible depuis chaque page.

## Livrable avant d'écrire du code

1. Plan de la page (sections dans l'ordre).
2. Premier écran : titre, sous-titre, bouton, signal de confiance.
3. Bénéfices (3 à 5).
4. Comment ça marche (3 étapes).
5. Questions fréquentes.
6. Référencement : indexer ou non, titre et description.

Puis construire section par section dans `livrable-final/`, et lancer `test-telephone`.

## Vérifications finales

- [ ] Un public, une action, un seul bouton principal en haut
- [ ] Aucun avis, chiffre ou photo inventé
- [ ] Charte respectée : Playfair, Inter, doré réservé, fond uni
- [ ] Espacements sur 4 px, arrondis imbriqués cohérents
- [ ] Tous les états présents, focus visible
- [ ] Aucune page ne déborde à 320 px ni à 200 %

Crédit : adapté du skill « landing-page-design », dont une partie venait de taste-skill de Leon Lin (licence MIT).
