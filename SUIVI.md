# Suivi du projet MOKATI SOUKI

**Avancement : environ 37 %.** Mis à jour le 13 décembre 2026.

Chaque case cochée correspond à une étape terminée. L'historique des changements de ce fichier (bouton **History** sur GitHub) montre quand chaque étape a avancé.

## Étapes

| # | Étape | Poids | Statut |
| --- | --- | --- | --- |
| 1 | Étude, stratégie, marché, business model | 10 % | Terminé |
| 2 | Maquette Lovable (15 écrans client et pro) | 10 % | Terminé |
| 3 | Cadrage du MVP : scénario, mode de réservation, champs du profil pro | 5 % | En cours |
| 4 | Application aperçu : accueil, liste d'attente, candidature des fondateurs | 10 % | Terminé |
| 5 | Tests QA et corrections (note 4,5 puis 8,4/10) | 5 % | Terminé |
| 6 | Base de données, mise en ligne de l'aperçu, pages légales | 10 % | En cours (base de données active) |
| 7 | Phase 1 : comptes et profils pros réels | 15 % | À faire |
| 8 | Phase 2 : recherche et demandes de réservation | 15 % | À faire |
| 9 | Phase 3 : bêta fermée à Paris et en Île-de-France | 10 % | À faire |
| 10 | Phase 4 : agenda, paiement, avis, administration | 10 % | À faire |

## Prochaines actions

### Décisions à prendre

- [x] Choisir le scénario du MVP : équilibré, avec demande de réservation et e-mails (décidé le 13/12/2026)
- [x] Choisir le mode de réservation : par demande, le coiffeur confirme (décidé le 13/12/2026)
- [x] Paiement en ligne dans le MVP : non, règlement sur place au début (décidé le 13/12/2026)
- [x] Ville de lancement : Paris et Île-de-France (décidé le 13/12/2026)
- [ ] Lister les champs du profil pro

### Aperçu en ligne

- [x] Préparer l'envoi des inscriptions vers Supabase dans l'application
- [x] Écrire les tables et les règles de sécurité (`supabase/schema.sql`)
- [x] Créer le projet Supabase, exécuter `schema.sql` et coller l'URL et la clé publique dans `livrable-final/app.js`
- [x] Vérifier qu'une inscription de test arrive bien dans Supabase
- [ ] Compléter les pages légales : fait le 31/12/2026 (EI, SIREN, APE, hébergeur, durée de conservation, responsabilité, droit applicable) ; adresse retirée à la demande de Jacques (pas d'adresse de domicile) : **adresse de domiciliation à ajouter avant toute diffusion large**, puis relecture par un professionnel
- [x] Mettre l'aperçu en ligne (GitHub Pages : https://ngjacques25-prog.github.io/mokati-souki/)
- [ ] Faire tester l'aperçu par 3 à 5 vrais coiffeurs et clients, sur leurs téléphones
- [ ] Vérifier l'export des inscriptions dans Excel
- [x] Contrôle de sécurité avant diffusion (skill `securite-avant-lancement`) : règles de la base, historique Git, HTTPS, affichage téléphone
- [x] Piège à robots dans les deux formulaires
- [ ] Ajouter les micro-animations choisies (skill `animations-mokati`, voir `IDEES-REELS.md`)
- [ ] Activer la double authentification sur les comptes Supabase et GitHub
- [x] Corrections rapides de l'audit du 17/12/2026 : bouton « Envoyer ma candidature », mot « paiement » retiré, photo d'accueil réduite (les deux choix visibles sans défiler), texte qui suit le réglage du téléphone, polices dans le projet (plus d'appel à Google)
- [x] Coller `supabase/2026-12-17-doublons-et-veille.sql` dans Supabase (SQL Editor > Run) : refus des doublons d'e-mail et fonction de réveil
- [x] Robot GitHub qui réveille la base deux fois par semaine (`.github/workflows/reveil-supabase.yml`), actif une fois fusionné dans `main`
- [ ] Bloc « Qui est derrière MOKATI SOUKI » (photo et 2 phrases) ; avantages des coiffeurs fondateurs : faits le 31/12/2026
- [ ] Compteur de visites sans cookies et liens Instagram suivis (UTM), avec mise à jour de la page Confidentialité

### Lancement des fondateurs

- [ ] Contacter les salons de la base de prospection (objectif : 50 coiffeurs fondateurs)
- [ ] Remplacer les faux profils, faux avis et photos générées de la maquette avant tout test réel
- [ ] Aligner les textes sur la zone réelle : Paris, Île-de-France et Lyon

### Outils

- [x] Sauvegarder le projet sur GitHub
- [ ] Connecter le projet Lovable à GitHub
- [x] Plugin Claude du projet `mokati-souki` : 4 skills (sécurité, test téléphone, animations, veille des reels)
- [x] Pack design adapté à MOKATI SOUKI : 6 skills (charte, page, audit des inscriptions, plan de tests, pubs Instagram, vidéo papier découpé), 3 agents (critique, amélioration, process) et la charte `design-references/DESIGN.md`

## Journal

| Date | Avancée |
| --- | --- |
| 10/12/2026 | Application aperçu créée à partir de la maquette Lovable |
| 11/12/2026 | Tests QA avec 5 profils simulés, note passée de 4,5 à 8,4/10 |
| 13/12/2026 | Envoi des inscriptions vers Supabase préparé |
| 13/12/2026 | Projet sauvegardé sur GitHub |
| 13/12/2026 | Supabase branché : les deux formulaires enregistrent les inscriptions en ligne (test réussi, lecture publique bloquée) |
| 13/12/2026 | Mise en ligne préparée : e-mail perso retiré de l'historique, page d'accueil du dépôt qui renvoie vers l'aperçu, hébergeur (GitHub Pages) ajouté aux mentions légales et à la confidentialité |
| 13/12/2026 | Dépôt rendu public et GitHub Pages activé : l'aperçu est en ligne sur https://ngjacques25-prog.github.io/mokati-souki/ |
| 13/12/2026 | Finition du design avec le plugin unslop (espacements, arrondis, libellés, étapes regroupées), proposée en demande de fusion avant publication |
| 14/12/2026 | Fond crème remplacé par un gris clair « application » (cartes et champs en blanc) ; deux autres fonds proposés : blanc doux et sombre |
| 17/12/2026 | 21 reels Instagram lus (conversation « Le J ») : idées classées dans `IDEES-REELS.md`, plugin `mokati-souki` créé avec 4 skills, contrôle de sécurité réussi (lecture, modification et suppression publiques refusées ; aucun secret dans l'historique ; aucune page ne déborde à 320 px ni à 200 %), piège à robots ajouté aux formulaires |
| 17/12/2026 | Pack de skills design reçu en PDF, adapté à MOKATI SOUKI dans le plugin : charte écrite dans `design-references/DESIGN.md` à partir de `style.css`, 6 skills et 3 agents en français ; vérifié sur le site en ligne (polices, aucun emoji, aucun point d'exclamation, un seul bouton doré d'action par écran) |
| 17/12/2026 | Audit avec les nouveaux skills (sécurité 8/8, téléphone OK, inscriptions ~60/100, charte respectée) puis corrections rapides : bouton renommé, « paiement » retiré, photo d'accueil réduite, taille du texte, polices hébergées dans le projet, message « déjà inscrit·e », règle anti-doublons et robot de réveil de la base préparés |
| 17/12/2026 | Règles anti-doublons et fonction de réveil exécutées dans Supabase (SQL Editor) : réveil vérifié (réponse « ok »), les 8 tests de sécurité passent toujours |
| 31/12/2026 | Page Coiffeurs, inspirée de l'analyse de Zolani : aperçu du profil mis en avant (« Vois ton profil prendre forme » + lien « Commencer avec mon prénom » qui place le curseur dans le formulaire) et nouveau bloc « Ce qui reste à toi » (prix et créneaux, clientèle, candidature gratuite et sans engagement). Testé à 375 et 320 px, aucun débordement |
| 31/12/2026 | Décisions de Jacques appliquées : aucune commission sur les clients amenés par le coiffeur (commission seulement sur les nouveaux clients apportés par MOKATI), offre fondateur sur la page Coiffeurs (50 places, badge, mise en avant, avantages à vie, page à partager « bientôt »), page pro à partager ajoutée à la Phase 1. Pages légales complétées avec le statut EI, le SIREN 134 391 713 et l'APE 63.12Z (adresse encore à fournir). Sécurité : règle CSP dans la page, délai maximal de 10 s pour l'envoi, mention des moins de 15 ans. Testé à 375 et 320 px et à 200 %, aucune erreur |
| 31/12/2026 | Incident : inscription test de Jacques (téléphone) basculée sur l'e-mail de secours. Cause trouvée : l'adresse de la base Supabase ne répond plus depuis le 28/12 (robot de réveil en échec le 28/12, le 31/12 et lors d'un lancement manuel, erreur « adresse introuvable ») : projet très probablement mis en pause. La règle de sécurité du site n'est pas en cause. À faire par Jacques : se connecter à Supabase et cliquer sur « Restore project », puis refaire le test |
| 31/12/2026 | Base Supabase relancée par Jacques (« Resume project »), réveil vérifié : réponse 200 « ok ». Robot de réveil passé de 2 fois par semaine à 3 fois par jour, comme le recommande Supabase |
| 31/12/2026 | Test réel réussi depuis le téléphone de Jacques (5G) : « Merci…, c'est noté », inscription enregistrée dans Supabase avec la règle de sécurité CSP active. Ligne de test « Test jacques » (mokatisouki+test2@gmail.com) supprimée par Jacques le 01/01/2027 |
| 31/12/2026 | Mentions légales : ligne « Adresse » retirée à la demande de Jacques (pas d'adresse de domicile en ligne). L'éditeur reste « Jacques Nguenguema EI, nom commercial MOKATI SOUKI » ; une adresse (domiciliation) reste obligatoire à terme |
| 02/01/2027 | Nom de domaine mokatisouki.fr acheté par Jacques chez OVHcloud (commande 268046557, compte particulier). Zone DNS : 4 lignes A vers GitHub Pages (185.199.108-111.153), anciennes lignes OVH (A www, TXT « welcome ») supprimées ; ligne CNAME www refusée par OVH pour l'instant (cache), à refaire. Fichier CNAME ajouté au dépôt pour servir le site sur mokatisouki.fr |
