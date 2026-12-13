# Sauvegarde — Mokati Souki — Application & Développement (page Notion, 13/12/2026)

Copie de la page Notion avant sa suppression. Son contenu est repris dans le Cahier des charges et dans « Début de l'application ».

## 1. Présentation
Mokati Souki est une plateforme en développement : « le plus grand salon de coiffure du monde — sans salon ». Elle met en relation des spécialistes de coiffure afro (coiffeurs, barbiers, tresseuses, locks, spécialistes enfants et hommes) et leurs clients.
Objectif de cette page : créer l'application destinée aux futurs utilisateurs, en partant de la maquette Lovable, jusqu'à une version fonctionnelle (MVP).
Priorité du MVP : l'offre d'abord. L'application doit permettre d'onboarder les 50 coiffeurs fondateurs, puis de recevoir de vraies demandes de clients à Paris/IDF et à Lyon.

## 2. Lien Lovable
- Maquette Lovable — preview : https://lovable.dev/preview/3nzkqkIXVyGzr67G1lobboOLXgEyYF4u
- Autres liens déjà documentés dans 06 — PRODUIT & TECH

## 3. Analyse de la maquette
Analyse basée sur 15 captures d'écran de la maquette (espace client et espace pro).

### Écrans présents
Espace client :
- Accueil : photo d'accroche, sélecteur de ville (Paris), accès Espace Client / Espace Pro, recherche rapide, spécialités (Braids, Locks, Tresses, Perruques…), coiffeurs populaires, « Disponibles aujourd'hui », segments Femmes / Hommes / Filles / Garçons, séance famille, arguments « Pourquoi Mokati Souki »
- Recherche : champ ville/nom/spécialité, filtres, bascule Liste / Carte, cartes de coiffeurs
- Mes réservations : onglets À venir / Passées / Annulées, statuts Confirmé / En attente, lieu Domicile / Salon, « Réserver à nouveau »
- Mes favoris
- Mon profil : adresses, moyens de paiement, favoris, notifications, confidentialité, « Devenir coiffeur·se », déconnexion

Espace pro :
- Tableau de bord : revenus du mois, rendez-vous de la semaine, nouveaux clients, note moyenne
- Agenda du jour et nouvelles demandes (Accepter / Refuser)
- Raccourcis : Prestation, Stats, Portfolio
- Performance : taux d'acceptation, ponctualité, fidélisation
- Retour à l'espace client

### Points forts
- Les deux côtés du marché sont couverts, avec un espace pro déjà bien pensé
- Identité visuelle forte et cohérente (noir, crème, doré, titres en serif)
- Segmentation claire : femmes, hommes, filles, garçons, séance famille
- Choix Domicile / Salon intégré aux réservations
- Navigation simple en 5 onglets
- Maquette présentable en pitch

### Limites constatées
- Toutes les données sont fictives : coiffeurs, notes, avis (187 avis), revenus, rendez-vous, carte de paiement de test (Visa 4242)
- Le sélecteur « Paris » ne filtre pas : la liste affiche aussi Lyon, Marseille et Bordeaux
- Dates incohérentes : réservations en juillet, demandes pro pour le 15 et le 17 novembre
- « Partout en France » et « 24h/24 » promettent plus que le lancement prévu (Paris/IDF et Lyon)
- « Professionnels vérifiés (diplômes contrôlés) » suppose un processus de vérification qui n'existe pas encore
- Photos qui semblent générées par IA, avec de faux noms et de fausses notes : à remplacer avant tout test réel
- Aucun espace administrateur (modération, commissions)

### Écrans manquants
- Fiche détaillée d'un coiffeur (portfolio, prestations, tarifs, avis)
- Tunnel de réservation : prestation, créneau, lieu, adresse, récapitulatif
- Inscription / connexion
- Inscription d'un coiffeur (« Devenir coiffeur·se » mène directement au tableau de bord)
- Gestion des prestations, des disponibilités et du portfolio
- Vue Carte et panneau de filtres
- Paiement, avis après rendez-vous, messagerie

### Défauts d'interface
- Le bouton retour masque le petit titre de plusieurs écrans (« DÉCOUVRIR », « AGENDA », « REGARDÉS », « COMPTE »)
- Le badge « Disponible » chevauche la note sur la carte d'Aïsha Diallo
- L'en-tête fixe se superpose au contenu au défilement
- Le graphique des revenus de l'espace pro est vide
- Une photo contient du texte de magazine (« ART OF DETAIL »)
- Note affichée « 5 » au lieu de « 5,0 »
- Le « h » au-dessus de l'heure dans l'agenda est inutile

## 4. Fonctionnalités prioritaires
MVP : inscription/connexion par e-mail ; profil pro réel ; recherche ville + spécialité ; page profil publique ; demande de réservation + e-mail ; espace pro simple.
Évolutions : agenda temps réel ; avis ; paiement et commissions (Stripe puis mobile money) ; SMS/push ; admin ; abonnements Free/Pro/Premium ; Afrique francophone (Dakar, Abidjan, Douala).
Proposition : sortir le paiement en ligne du MVP.

## 5. Plan de développement
Technologies : Lovable (interface) · Supabase (base, comptes, photos) · Resend (e-mails) · GitHub (sauvegarde du code) · Stripe (paiement, plus tard) · PWA (version mobile).
Phase 0 — Cadrage (3-4 j) : écrans listés (fait) ; réservation par demande ou instantanée ; champs du profil pro.
Phase 1 — Comptes et profils (1-2 sem.) : base de données, inscription/connexion, profil pro avec photos, premiers fondateurs.
Phase 2 — Recherche et demandes (1-2 sem.) : recherche réelle, profil public, demande + e-mail.
Phase 3 — Test terrain (2 sem.) : bêta fermée Paris/IDF, retours, corrections.
Phase 4 — Après validation : agenda, paiement, avis, admin, abonnements.
Scénarios : Prudent (annuaire + WhatsApp/e-mail) · Équilibré, recommandé (demande de réservation + e-mails) · Ambitieux (réservation, paiement, agenda dès le départ).

## 6. Design & UX
Palette : noir profond, crème, doré (caramel). Titres serif, petits titres en capitales dorées, cartes arrondies, boutons pilule, barre de navigation noire flottante. Aucune modification de l'identité sans accord.
Parcours client : ville → spécialité → profil → demande → confirmation. Parcours coiffeur : inscription → profil → prestations → demande → acceptation.
Recommandations : un bouton principal par écran ; inscription pro en moins de 5 min ; textes courts et chaleureux ; photos de réalisations en avant ; mobile d'abord.

## 7. Prochaines actions et questions
- [x] 15 captures de la maquette partagées
- [ ] Compléter les écrans manquants
- [ ] Choisir le scénario
- [ ] Trancher réservation par demande ou instantanée
- [ ] Créer un compte Supabase
- [ ] Lister les champs du profil pro
- [ ] Connecter Lovable à GitHub
Questions : Paris/IDF ou Lyon d'abord ? Paiement dès le MVP ? Prix et créneaux fixés par les coiffeurs ? PWA suffisante ? Afrique hors MVP ?
