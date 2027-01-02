# CLAUDE.md — MOKATI SOUKI

Plateforme de réservation de coiffeurs afro, à domicile ou en salon : « Le plus grand salon de coiffure du monde… sans salon ». Lancement prévu à Paris, en Île-de-France et à Lyon. Contact : mokatisouki@gmail.com.

Le propriétaire du projet n'est pas développeur : réponds en français, en termes simples, sans jargon.

## État du projet (13/12/2026)

**Avancement : environ 37 %.** Le détail des étapes est dans `SUIVI.md`.

- **Fait** : étude et stratégie, maquette Lovable (15 écrans, données fictives), application aperçu, tests QA (note 4,5 puis 8,4/10), sauvegarde sur GitHub.
- **Base de données active (13/12/2026)** : les inscriptions partent vers Supabase (projet `thtmiofjzoybcbtluesk`, région eu-central-1 : Francfort, Union européenne). URL et clé publique sont dans `livrable-final/app.js`. Test réussi sur les deux tables ; la lecture publique est bien refusée.
- **Bloquant avant diffusion** : pages légales incomplètes (passages « [à compléter] »).

## Structure

| Chemin | Rôle |
| --- | --- |
| `livrable-final/` | **Version de référence de l'application aperçu.** HTML, CSS et JavaScript sans compilation : `index.html`, `app.js`, `style.css`, `gestion.html`, `images/` |
| `supabase/schema.sql` | Tables `liste_attente` et `candidatures_fondateurs`, avec des règles qui permettent au public d'ajouter une inscription, sans lire, modifier ni supprimer |
| `index.tsx` | Page d'accueil d'origine au format Lovable (React, TanStack Router). Ne se lance pas seule : les composants et les images sont dans le projet Lovable |
| `notion-a-publier/` | Cahier des charges, état de l'existant, sauvegarde d'une page Notion supprimée |
| `Rapport-QA-Mokati.html` | Rapport de test : 5 utilisateurs simulés, 15 tests |
| `SUIVI.md` | Étapes, actions à cocher et journal daté |
| `IDEES-REELS.md` | Idées tirées des reels Instagram, classées : à appliquer, plus tard, pas pour nous |
| `plugins/mokati-souki/` | Plugin Claude du projet. Skills : `securite-avant-lancement`, `test-telephone`, `animations-mokati`, `veille-reels`, `charte-mokati`, `page-mokati`, `audit-conversion-mokati`, `plan-tests-mokati`, `pub-instagram-mokati`, `video-papier-mokati`. Agents : `groupe-critique`, `agent-amelioration`, `optimiseur-process`. Déclaré dans `.claude-plugin/marketplace.json` |
| `design-references/DESIGN.md` | Charte graphique écrite (couleurs, polices, espacements, composants, à éviter) : à lire avant toute modification d'écran |
| `application/` | Ancienne version, remplacée par `livrable-final/`. Ignorée par Git, à ne plus modifier |

Dans `app.js`, les deux formulaires sont décrits dans `FORMS`, les pages dans `ROUTES`. La navigation passe par l'adresse après `#` (`#/fondateurs`, `#/liste-attente`, `#/inscriptions`, pages légales).

## Décisions prises

- **Pas de compilation** : l'aperçu est en HTML, CSS et JavaScript simples, parce que Node n'est pas installé et que le fichier doit s'ouvrir d'un double-clic.
- **Photos dans le projet** (`livrable-final/images/`), copiées depuis le site Lovable publié, pour que l'application marche hors ligne.
- **Identité visuelle de la maquette conservée** : noir, doré, brun, titres en Playfair Display, texte en Inter. Ne pas la modifier sans accord.
- **Fond gris clair** (14/12/2026, demandé par Jacques) : le fond crème est remplacé par un gris très clair, cartes et champs en blanc, pour un rendu plus « application ». Deux autres fonds ont été proposés : blanc doux et sombre.
- **Inscriptions** : envoi à Supabase d'abord. Si l'envoi échoue, l'application garde une copie sur l'appareil et propose un e-mail prêt à envoyer à mokatisouki@gmail.com.
- **Sécurité Supabase** : la clé publique (« publishable » ou « anon ») peut être dans le code. Ne jamais y mettre la clé « service_role » ou « secret ».
- **Page Inscriptions** : sans lien public. On l'ouvre avec `gestion.html`. Elle n'a pas de mot de passe et ne montre que les inscriptions de l'appareil.
- **Dépôt GitHub privé**, avec des commits signés par l'adresse anonyme GitHub (`367607393+ngjacques25-prog@users.noreply.github.com`), jamais l'e-mail personnel.
- **Suivi dans `SUIVI.md`** : le connecteur GitHub de Claude n'a pas accès au dépôt (erreur 404), donc pas d'issues pour l'instant.

## Décisions prises par Jacques (13/12 et 31/12/2026)

| Décision | Choix |
| --- | --- |
| Scénario du MVP | Équilibré : demande de réservation et e-mails |
| Mode de réservation | Par demande, le coiffeur confirme |
| Paiement en ligne dans le MVP | Non, règlement sur place au début |
| Ville de lancement | Paris et Île-de-France |
| Prix et créneaux | Fixés par le coiffeur |
| Format mobile | Site installable (PWA) |
| Monétisation (31/12) | Aucune commission sur les clients que le coiffeur amène lui-même ; commission seulement sur les nouveaux clients apportés par MOKATI. Taux non fixé : ne jamais afficher de chiffre sans accord |
| Offre fondateur (31/12) | 50 places : badge Fondateur, mise en avant au lancement, avantages fondateur à vie, page à partager (bientôt) |
| Page pro à partager (31/12) | Lien à mettre dans la bio Instagram, utilisable avec ses propres clients : dans la Phase 1 du MVP |
| Statut juridique (déc. 2026) | Micro-entreprise : Jacques Nguenguema EI, nom commercial MOKATI SOUKI, SIREN 134 391 713, APE 63.12Z. Immatriculation au RCS de Paris en cours (régularisation demandée par le greffe le 22/12) |

## Reste à faire

Par ordre de priorité. La liste complète est dans `SUIVI.md`.

1. Pages légales : complétées le 31/12/2026 sauf l'adresse de l'éditeur (Jacques doit choisir domicile ou domiciliation), puis relecture par un professionnel.
2. Mettre l'aperçu en ligne (Netlify, GitHub Pages ou Lovable).
3. Faire tester par 3 à 5 vrais coiffeurs et clients, sur leurs téléphones.
4. Trancher les décisions ouvertes ci-dessus, puis lister les champs du profil pro.
5. Remplacer les faux profils, faux avis et photos générées de la maquette avant tout test réel.
6. Connecter le projet Lovable « Afro Hair Hub » à GitHub.

## Règles de travail

- Après chaque avancée : cocher la case dans `SUIVI.md`, ajouter une ligne datée au journal, faire un commit en français, puis l'envoyer sur GitHub.
- Ne jamais ajouter de mot de passe, de clé secrète ou de fichier `.env` au dépôt.
- Tester sur un écran de téléphone (375 × 812 et 320 × 640) et en texte agrandi à 200 % : aucune page ne doit déborder.
- Les pages légales et la confidentialité doivent rester exactes : si l'endroit où sont stockées les données change, mettre à jour la page Confidentialité.

## Commandes utiles

Git n'est pas forcément dans le PATH : utiliser le chemin complet. La connexion GitHub est enregistrée dans Git Credential Manager.

```powershell
& 'C:\Program Files\Git\cmd\git.exe' status
```

```powershell
& 'C:\Program Files\Git\cmd\git.exe' add -A
```

```powershell
& 'C:\Program Files\Git\cmd\git.exe' commit -m "Message en français"
```

```powershell
& 'C:\Program Files\Git\cmd\git.exe' push
```

```powershell
& 'C:\Program Files\Git\cmd\git.exe' log --oneline -10
```

Ouvrir l'application et la page de suivi des inscriptions :

```powershell
Start-Process '.\livrable-final\index.html'
```

```powershell
Start-Process '.\livrable-final\gestion.html'
```

Si la connexion GitHub doit être refaite (fenêtre « Connect to GitHub »), lancer la commande dans un terminal où l'on peut cliquer, pas dans la console de Claude :

```powershell
& 'C:\Program Files\Git\cmd\git.exe' ls-remote origin
```

## Liens

- Dépôt GitHub (privé) : https://github.com/ngjacques25-prog/mokati-souki
- Site en ligne : https://mokatisouki.fr (nom de domaine OVHcloud, servi par GitHub Pages)
- Site Lovable publié : https://mokati-souki.lovable.app
- Projet Lovable : « Afro Hair Hub » (espace « jacques' Lovable »)
- Rapport QA sur Google Drive : « Rapport de test QA - Application MOKATI SOUKI »
- Notion : la page « Mokati Souki — Application & Développement » a été supprimée ; sa copie est dans `notion-a-publier/sauvegarde-application-et-developpement.md`. L'espace Notion gratuit est à sa limite de blocs.
