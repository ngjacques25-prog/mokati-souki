# Charte de MOKATI SOUKI

Mémoire du design de l'application : à lire avant toute création ou modification d'écran (skill `charte-mokati`). Valeurs relevées dans `livrable-final/style.css` le 17/12/2026. Toute nouvelle règle validée par le propriétaire s'ajoute ici.

## 1. Direction

- **Produit** : réserver un·e coiffeur·se afro près de chez soi, à domicile ou en salon, à Paris, en Île-de-France et à Lyon.
- **Caractère** : chaleureux, sûr de lui, entre soi. Le salon de quartier, pas la boutique de luxe.
- **Monde** : le salon afro, ses fauteuils, ses peignes, le bois et le doré des produits, les tresses et leurs motifs. Ce monde se voit dans les photos et les détails dorés, pas dans les fonds.
- **Moments forts** : la photo de couverture de l'accueil et les vignettes « Femmes, Hommes, Enfants ».
- **Signature** : le doré, réservé à l'action principale et à la marque (rond du logo, bouton « pill »).

## 2. Principes retenus

- Format application de téléphone : colonne de 480 px maximum, centrée.
- Fond gris très clair, cartes et champs en blanc (décision du 14/12/2026).
- Titres en Playfair Display, texte en Inter. Ne pas changer sans accord du propriétaire, même si un skill l'interdit.
- Un seul bouton doré par écran. Le doré marque aussi l'onglet de la page en cours dans la barre du bas : ce n'est pas un bouton d'action.
- Textes en français, tutoiement, écriture inclusive avec le point médian (coiffeur·se).
- Aucune page ne déborde à 320 px ni avec le texte agrandi à 200 %. Tailles de texte en `rem`, jamais en `px`, pour suivre le réglage du téléphone.
- Accueil : la photo de couverture laisse voir les deux grandes cartes de choix sans défiler sur un téléphone de 375 × 812.

## 3. Tokens

| Rôle | Variable | Valeur |
| --- | --- | --- |
| Fond | `--bg` | oklch(0.962 0.004 75) |
| Texte | `--fg` | oklch(0.16 0.01 60) |
| Cartes, champs | `--card` | #fff |
| Noir des boutons foncés | `--primary` | oklch(0.18 0.01 60) |
| Texte sur foncé | `--on-dark` | oklch(0.97 0.012 80) |
| Texte secondaire | `--muted-fg` | oklch(0.45 0.015 60) |
| Doré | `--gold` | oklch(0.74 0.11 78) |
| Doré lisible sur clair | `--gold-ink` | oklch(0.5 0.08 60) |
| Caramel (survol) | `--caramel` | oklch(0.62 0.08 55) |
| Brun (bandeau, couverture) | `--brown` | oklch(0.3 0.05 50) |
| Erreur | `--danger` | oklch(0.5 0.2 25) |
| Bordures | `--border` | oklch(0.9 0.005 75) |

- **Polices** : fichiers dans `livrable-final/fonts/` (plus de Google Fonts depuis le 17/12/2026). Playfair Display 400 pour les titres (h1 30 px, h2 22 px) ; Inter 400, 500 et 600 pour le texte (16 px, ligne 1,5).
- **Espacements** : grille de 4 px. Bords de page 20 px, cartes 16 à 20 px, écart entre sections 32 à 40 px.
- **Arrondis** : contrôles 12 px, cartes 20 px, photos 24 px, boutons pill égaux à la moitié de leur hauteur.
- **Mouvement** : courbe `cubic-bezier(0.2, 0, 0, 1)`, 150 ms pour les couleurs ; appui = `scale(0.99)`. Voir le skill `animations-mokati`.

## 4. Composants

- **Bouton d'action principal (`.pill`)** : doré, texte noir, 44 px de haut au minimum.
- **Grandes cartes de choix (`.cta`)** : blanche, ou noire (`.cta.dark`) pour le chemin coiffeur·se ; icône dans un carré arrondi de 48 px.
- **Pastilles (`.chip`)** : 40 px de haut, bordure fine, caramel au survol.
- **Formulaires** : un champ par ligne, libellé au-dessus, « (facultatif) » en italique léger, erreurs en rouge sous le champ et résumé en haut du bouton.

## 5. À éviter

- Dégradés de couleur sur les fonds, lueurs, emojis dans l'interface.
- Points d'exclamation dans les boutons et les titres.
- Changer la police, ou mettre le doré partout.
- Faux avis, faux chiffres, photos présentées comme de vrais coiffeurs.

## 6. Références

| Source | Date | Ce qu'on en retient |
| --- | --- | --- |
| Maquette Lovable « Afro Hair Hub » | 10/12/2026 | Couleurs, polices, structure de l'accueil |
| Passe unslop | 13/12/2026 | Grille de 4 px, arrondis cohérents, doré réservé |
| Reel clic.droit_ « 10 animations » | 17/12/2026 | Micro-animations, voir `IDEES-REELS.md` |
