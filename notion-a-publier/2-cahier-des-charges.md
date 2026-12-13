# 📋 Cahier des charges & suivi — MOKATI SOUKI

> Mis à jour le 12 décembre 2026. **Avancement global : ≈ 37 %.** Étape actuelle : l'aperçu de l'application (liste d'attente + candidature coiffeurs) est prêt et testé ; il manque une base de données pour le mettre en ligne et recevoir les inscriptions automatiquement.

## 1. Objectif et description

**Objectif :** lancer une première version fonctionnelle (MVP) qui permet d'onboarder les **50 coiffeurs fondateurs**, puis de recevoir de vraies demandes de clients à **Paris/IDF et Lyon**.

**L'application :** MOKATI SOUKI, « le plus grand salon de coiffure du monde… sans salon ». Une plateforme qui met en relation des spécialistes de la coiffure afro (coiffeurs, barbiers, tresseuses, locks, enfants, hommes) avec leurs clients, à domicile ou en salon.

| Côté | Ce que l'application apporte |
| --- | --- |
| Client | Trouver un coiffeur afro près de chez soi, par spécialité, et lui demander un rendez-vous |
| Coiffeur | Un profil avec portfolio et tarifs, des demandes de clients, plus de visibilité |
| MOKATI SOUKI | Une commission ou un abonnement (à valider après le test terrain) |

## 2. Fonctionnalités par priorité

| Priorité | Fonctionnalité | Statut |
| --- | --- | --- |
| P0 — Aperçu | Liste d'attente clients + candidature coiffeurs fondateurs | ✅ Terminé (sans base de données) |
| P0 — Aperçu | Pages légales (mentions, confidentialité, CGU) | 🟡 En cours (passages « à compléter ») |
| P1 — MVP | Inscription / connexion par e-mail (pro et client) | ⬜ À faire |
| P1 — MVP | Profil pro réel : photos, spécialités, prestations, tarifs, ville | ⬜ À faire |
| P1 — MVP | Recherche par ville et spécialité sur de vraies données | ⬜ À faire |
| P1 — MVP | Page profil publique d'un coiffeur | ⬜ À faire |
| P1 — MVP | Demande de réservation (le coiffeur confirme) + e-mail | ⬜ À faire |
| P1 — MVP | Espace pro simple : voir et accepter les demandes | ⬜ À faire |
| P2 — Après test | Agenda de disponibilités en temps réel | ⬜ À faire |
| P2 — Après test | Avis et notes | ⬜ À faire |
| P2 — Après test | Paiement en ligne et commissions (Stripe, puis mobile money) | ⬜ À faire |
| P3 — Plus tard | Espace administrateur, abonnements Free/Pro/Premium, notifications SMS/push | ⬜ À faire |
| P3 — Plus tard | Version Afrique francophone (Dakar, Abidjan, Douala) | ⬜ À faire |

## 3. Étapes du projet

| # | Étape | Poids | Statut |
| --- | --- | --- | --- |
| 1 | Étude, stratégie, marché, business model (sections 01 à 05) | 10 % | ✅ Terminé |
| 2 | Maquette Lovable (15 écrans client + pro) | 10 % | ✅ Terminé |
| 3 | Cadrage MVP (scénario, mode de réservation, champs du profil pro) | 5 % | 🟡 En cours |
| 4 | Application aperçu : accueil, liste d'attente, candidature fondateurs | 10 % | ✅ Terminé |
| 5 | Tests QA et corrections (note 4,5 → 8,4/10) | 5 % | ✅ Terminé |
| 6 | Base de données + mise en ligne de l'aperçu + pages légales | 10 % | ⬜ À faire |
| 7 | Phase 1 — Comptes et profils pros réels | 15 % | ⬜ À faire |
| 8 | Phase 2 — Recherche et demandes de réservation | 15 % | ⬜ À faire |
| 9 | Phase 3 — Bêta fermée Paris/IDF, retours, corrections | 10 % | ⬜ À faire |
| 10 | Phase 4 — Agenda, paiement, avis, admin | 10 % | ⬜ À faire |

## 4. Avancement global

**≈ 37 %** = étapes terminées (10 + 10 + 10 + 5 = 35 %) + la moitié de l'étape en cours (2,5 %).

> Repère : le travail « papier » et la vitrine sont faits ; tout ce qui demande un vrai serveur (comptes, données, réservations) reste à construire.

## 5. Prochaines actions

| # | Action | Pourquoi |
| --- | --- | --- |
| 1 | Trancher les 3 décisions de la section 7 | Elles conditionnent tout le développement |
| 2 | Créer un compte Supabase gratuit et y brancher les formulaires | Les inscriptions arrivent enfin automatiquement |
| 3 | Compléter les pages légales (statut, adresse, hébergeur, durée de conservation) | Obligatoire avant de collecter des données |
| 4 | Mettre l'aperçu en ligne (Netlify ou Lovable) | Pouvoir le partager aux coiffeurs prospectés |
| 5 | Le faire tester par 3 à 5 coiffeurs et clients réels | Vrais retours, au lieu des tests simulés |
| 6 | Contacter les salons de la base « Coiffeurs — Prospection » | Objectif : 50 fondateurs |
| 7 | Connecter Lovable à GitHub | Sauvegarder le code et en garder la propriété |

## 6. Risques et points bloquants

| Type | Description | Impact | Parade |
| --- | --- | --- | --- |
| 🔴 Bloquant | Pas de base de données : les inscriptions dépendent de l'envoi manuel d'un e-mail | Fort | Supabase ou formulaire hébergé (action 2) |
| 🔴 Bloquant | Pages légales incomplètes | Fort (RGPD) | Action 3 |
| 🟠 Risque | Maquette avec faux profils, faux avis, photos générées par IA | Confiance, risque juridique | Remplacer par de vrais profils avant tout test réel |
| 🟠 Risque | Promesses trop larges (« partout en France », « 24h/24 », « diplômes vérifiés ») | Déception, crédibilité | Aligner les textes sur Paris/IDF + Lyon |
| 🟠 Risque | Développement seul, sans développeur | Délais | Scénario « équilibré », paiement hors MVP |
| 🟡 Point d'attention | Notion gratuit à la limite de blocs | Documentation bloquée | Vider la corbeille, garder des pages compactes |

## 7. Décisions à prendre

| Décision | Options | Recommandation |
| --- | --- | --- |
| Scénario MVP | Prudent (annuaire + WhatsApp) · Équilibré (demande de réservation + e-mails) · Ambitieux (paiement, agenda dès le départ) | Équilibré |
| Mode de réservation | Par demande (le coiffeur confirme) · Instantanée | Par demande |
| Paiement en ligne dans le MVP | Oui · Non (règlement sur place) | Non, après le test terrain |
| Ville de lancement | Paris/IDF · Lyon | Paris/IDF (base de prospection déjà constituée) |
| Prix et créneaux | Fixés par le coiffeur · Encadrés par MOKATI SOUKI | Fixés par le coiffeur |
| Format mobile | Site installable (PWA) · App stores | PWA au début |

## 8. Documents liés

- Début de l'application (sous-page) — ce qui existe déjà, à observer et évaluer
- Rapport de test QA — Application (sous-page)
- 06 — PRODUIT & TECH — liens Lovable et stack initiale
- Coiffeurs — Prospection & Clients — base des salons à contacter
