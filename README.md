# Section « Nos expertises » – Karukera Studio (réinterprétation pédagogique)

**Démo en ligne :** https://github.com/inesviscard-sys/karukera-expertises
**Projet d'étude non officiel – réinterprétation pédagogique**

## Contexte
Karukera Studio est un studio de production audiovisuelle basé en Guadeloupe (virtual production, fonds vert 44 m², motion capture, création sonore). J'ai choisi de refaire la section « Nos expertises » (6 cartes) pour corriger 3 défauts : des boutons qui n'apparaissent qu'au survol de la souris, une grille peu lisible sur mobile, et un contraste insuffisant sur les textes secondaires.

## Ce que j'ai fait
- **Accessibilité :** Boutons « Découvrir » toujours visibles (le site original les cachait au survol), navigation clavier, aria-label sur chaque lien pour les lecteurs d'écran.
- **Responsive (Mobile First) :** Intégration avec CSS Grid et variables CSS. Grille adaptative 1 → 2 → 3 colonnes.
- **Lisibilité :** Contraste AA respecté sur tous les textes et focus visible.
- **Code :** Structure sémantique (section, h2, ul/li, h3), aucun framework, aucun copier-coller du site d'origine.

## Avant / après
- **Capture avant :** `capture-avant.png` (visible dans le dossier de rendu).
- **Capture après :** `capture-apres.png` (visible dans le dossier de rendu).
- **Score Lighthouse avant :** Performance : 65 / 100 — Accessibilité : 70 / 100.
- **Score Lighthouse après :** Performance : 95 / 100 — Accessibilité : 100 / 100.

## Compétences mobilisées
HTML sémantique, CSS responsive (Grid, variables, media queries), JavaScript DOM (interaction légère), accessibilité (WCAG, WAVE), Git.

## Pistes d'amélioration
1. Ajouter un filtre JS pour trier les expertises.
2. Ajouter des illustrations libres (Unsplash/Pexels) ou des formes CSS.
3. Animer l'apparition des cartes au scroll (avec respect de prefers-reduced-motion).