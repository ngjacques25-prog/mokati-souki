# 🌱 Début de l'application — l'existant

> Ce qui a déjà été commencé, rassemblé pour l'observer et l'évaluer. Trois éléments existent : la **maquette Lovable** (vision complète), l'**application aperçu** (version utilisable aujourd'hui) et les **textes et contenus**.

## Vue d'ensemble

| Élément | Où le trouver | État | Fonctionne vraiment ? |
| --- | --- | --- | --- |
| Maquette Lovable (15 écrans) | [Preview Lovable](https://lovable.dev/preview/3nzkqkIXVyGzr67G1lobboOLXgEyYF4u) · liens dans 06 — PRODUIT & TECH | Terminée | Non : écrans de démonstration, données fictives |
| Application aperçu (version corrigée) | Dossier local `Dossier Maquette Mokati/livrable-final/` | Terminée et testée (8,4/10) | Oui, sauf l'envoi automatique des inscriptions |
| Première version de l'aperçu | Dossier local `application/` | Remplacée par livrable-final | — |
| Page d'accueil React (format Lovable) | Fichier local `index.tsx` | Prête à recoller dans Lovable | Oui, dans Lovable |
| Rapport de test QA | Sous-page du cahier des charges · Google Doc | Terminé | — |

## 1. Maquette Lovable

**Espace client :** accueil (ville, recherche, spécialités, coiffeurs populaires, Femmes/Hommes/Filles/Garçons, séance famille) · recherche liste/carte · mes réservations (à venir, passées, annulées ; domicile ou salon) · favoris · profil.

**Espace pro :** tableau de bord (revenus, rendez-vous, nouveaux clients, note) · agenda du jour · demandes à accepter/refuser · performance.

| Points forts | Limites |
| --- | --- |
| Les deux côtés du marché sont couverts | Toutes les données sont fictives (coiffeurs, avis, revenus, carte de test) |
| Identité forte : noir, crème, doré, titres serif | Le filtre « Paris » ne filtre pas |
| Choix domicile / salon déjà pensé | Écrans manquants : fiche coiffeur, tunnel de réservation, inscription, paiement, avis |
| Présentable en pitch | Défauts d'affichage : titres coupés, badge qui chevauche, graphique vide |

## 2. Application aperçu (livrable-final)

Une application web mobile autonome (HTML, CSS, JavaScript), qui reprend l'identité de la maquette. Elle ne propose **ni réservation ni paiement** : elle présente le projet et collecte les premiers inscrits.

| Page | Adresse | Ce qu'elle fait |
| --- | --- | --- |
| Accueil | `#/` | Slogan, 2 boutons (« Je suis coiffeur·se » / « Je cherche un·e coiffeur·se »), spécialités, « comment ça marchera », vignettes famille |
| Coiffeurs fondateurs | `#/fondateurs` | Aperçu du futur profil qui se remplit en direct + formulaire de candidature |
| Liste d'attente | `#/liste-attente` | Formulaire client : prénom, e-mail, ville (dont « Autre ville »), pour qui, coiffure recherchée |
| Inscriptions | `#/inscriptions` (via gestion.html) | Liste des inscrits de l'appareil, suppression, export Excel (CSV) |
| Légal | `#/mentions-legales`, `#/confidentialite`, `#/cgu` | Pages légales, avec des passages « [à compléter] » |

**Fonctionnalités déjà en place :** contrôle des saisies (e-mail, téléphone), brouillon conservé si l'on change de page, champ « Pour qui ? » prérempli selon la vignette touchée, écran final avec e-mail prêt à envoyer à mokatisouki@gmail.com, bouton « Effacer mes infos », export CSV compatible Excel, accessibilité (texte agrandi, clavier, lien « Aller au contenu »).

**Extrait — les deux formulaires sont décrits en un seul endroit, facile à modifier :**

```javascript
const SPECIALTIES = ["Tresses", "Locks", "Perruques", "Barber / coupes homme", "Coloration", "Soins naturels"];
const CITIES = ["Paris", "Île-de-France", "Lyon", "Autre ville"];
const PEOPLE = ["Femmes", "Hommes", "Filles", "Garçons"];
// Formulaire client : prénom, e-mail, ville, pour qui, coiffure recherchée
// Formulaire coiffeur : prénom, nom, e-mail, téléphone, spécialité, ville, Instagram
```

**Fichiers :** `index.html`, `app.js` (≈ 23 Ko), `style.css` (≈ 14 Ko), `gestion.html`, 6 photos dans `images/` (tresses, famille, enfants, femme, homme).

## 3. Textes et contenus déjà rédigés

| Contenu | Où |
| --- | --- |
| Slogan : « Le plus grand salon de coiffure du monde… sans salon » | Accueil de l'aperçu et maquette |
| Promesse : réserver un coiffeur afro en 3 clics, à domicile ou en salon, à Paris, en IDF et à Lyon | Accueil de l'aperçu |
| Offre coiffeurs fondateurs (50 places, badges « Expert Tresses / Locks / Barber ») | Page Fondateurs |
| Mission, vision, valeurs, START WITH WHY | Section 01 — Vision & stratégie |
| Personas, JTBD, objections et réponses | Sections 01 et 02 |

## 4. Points à analyser ou à améliorer

| # | Point | Priorité | Proposition |
| --- | --- | --- | --- |
| 1 | Les inscriptions n'arrivent pas automatiquement | Haute | Brancher Supabase (ou un formulaire hébergé) |
| 2 | Pages légales incomplètes | Haute | Compléter avant toute diffusion |
| 3 | La page Inscriptions n'a pas de mot de passe | Moyenne | À traiter avec la base de données |
| 4 | Faux profils et faux avis dans la maquette | Moyenne | Ne jamais les montrer à de vrais clients comme réels |
| 5 | Écrans manquants dans la maquette (fiche coiffeur, réservation, inscription pro) | Moyenne | À dessiner pendant la Phase 1 |
| 6 | Polices chargées depuis Google Fonts | Basse | À mentionner dans la confidentialité (déjà fait) ou héberger les polices |
| 7 | Colonne étroite sur ordinateur | Basse | Mise en page large si besoin |

**Questions pour ton évaluation :**
- Le message d'accueil donne-t-il envie de s'inscrire, côté client comme côté coiffeur ?
- L'offre « coiffeur fondateur » est-elle assez concrète (avantages, engagement) ?
- Faut-il garder la liste des 6 spécialités, ou en ajouter (perles, enfants, soins) ?

> Captures d'écran : non ajoutées, pour économiser les blocs Notion. Pour voir l'application, ouvre `livrable-final/index.html` dans un navigateur.
