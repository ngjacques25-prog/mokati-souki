# MOKATI SOUKI

**« Le plus grand salon de coiffure du monde… sans salon. »**

MOKATI SOUKI met en relation des spécialistes de la coiffure afro (coiffeurs, barbiers, tresseuses, locks, enfants, hommes) avec leurs clients, à domicile ou en salon. Lancement prévu à Paris, en Île-de-France et à Lyon.

## Où en est le projet

**Avancement : environ 37 %.** L'aperçu de l'application (liste d'attente clients et candidature des coiffeurs fondateurs) est prêt et testé (note QA 8,4/10). Il manque la base de données en ligne et les pages légales complètes avant de le diffuser.

Le suivi détaillé se fait dans l'onglet **Issues** du dépôt : une tâche par action, fermée quand elle est terminée. L'onglet **Commits** montre chaque avancée, dans l'ordre.

## Contenu du dépôt

| Dossier ou fichier | Contenu |
| --- | --- |
| `livrable-final/` | L'application aperçu : accueil, liste d'attente, candidature des coiffeurs fondateurs, pages légales |
| `supabase/schema.sql` | Les tables de la base de données en ligne et leurs règles de sécurité (le public peut seulement ajouter une inscription) |
| `index.tsx` | La page d'accueil d'origine, au format de la maquette Lovable (React) |
| `notion-a-publier/` | Cahier des charges, état de l'existant et notes de projet |
| `Rapport-QA-Mokati.html` | Le rapport de test : 5 utilisateurs simulés, 15 tests, corrections |

## Voir l'application

Ouvre `livrable-final/index.html` dans un navigateur, d'un double-clic. Aucune installation n'est nécessaire.

La page de suivi des inscriptions faites sur l'appareil s'ouvre avec `livrable-final/gestion.html`.

## Brancher la base de données

1. Crée un projet gratuit sur [Supabase](https://supabase.com).
2. Dans **SQL Editor**, colle le contenu de `supabase/schema.sql` et clique sur **Run**.
3. Dans **Project Settings > API**, copie l'URL du projet et la clé publique (« publishable » ou « anon »).
4. Colle-les dans `livrable-final/app.js`, dans `SUPABASE_URL` et `SUPABASE_KEY`.

Cette clé publique peut être mise dans le code : la sécurité vient des règles du fichier `schema.sql`. Ne mets jamais la clé « service_role » ou « secret » dans ce dépôt.

## Feuille de route

1. **Aperçu en ligne** : base de données, pages légales, mise en ligne, tests avec de vrais coiffeurs et clients.
2. **Phase 1, comptes et profils** : inscription et connexion, profil pro avec photos, prestations et tarifs.
3. **Phase 2, recherche et demandes** : recherche par ville et spécialité, profil public, demande de réservation par e-mail.
4. **Phase 3, bêta fermée** à Paris et en Île-de-France, puis corrections.
5. **Phase 4** : agenda, paiement en ligne, avis, espace administrateur.

## Contact

mokatisouki@gmail.com
