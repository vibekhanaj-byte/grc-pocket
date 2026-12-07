# À faire — dans l'ordre

## Étape 1 — Reproduire le design de référence
- [x] Ouvre et lis entièrement `design/reference-v2.html` (CSS + JS) et les 3 captures `design/reference-*.png`.
- [x] Tokens : palette bleu encre ; accent par mode via `data-mode` sur `<html>` (roles #22d3ee, sec #ff5d73, grc #a78bfa) ; thèmes clair / sombre / auto. Polices IBM Plex Sans Condensed (titres), Plex Sans (texte), Plex Mono (codes), embarquées en local.
- [x] Shell : barre latérale ≥ 1000 px (logo, 3 modes avec compteur, bouton de recherche, navigation, domaines du mode avec compteurs, bouton de thème). En dessous de 1000 px : barre du haut floutée avec sélecteur de mode segmenté + barre d'onglets flottante.
- [x] Palette de commandes Ctrl K / « / » branchée sur MiniSearch : navigation au clavier, Entrée = ouvrir la fiche ou copier le code, surlignage, recherche dans tous les modes.
- [x] Accueil par mode : hero (titre, accroche, grande barre de recherche, statistiques) ; panneau de trace STAUTHTRACE animé RC 0/4/12 (statique si prefers-reduced-motion) ; triage en 6 étapes propre au mode ; grille des domaines (icône, description, compteur, 3 fiches) ; fiches récentes.
- [x] Bibliothèque en lignes (icône du domaine, titre, résumé, puces de codes), filtres par domaine, niveau et « À vérifier » (badge en pastille, jamais étiré).
- [x] Fiche : étapes numérotées reliées, encadrés astuce / attention, codes copiables en tête, colonne latérale (ma note, fiches liées) au-delà de 1100 px.
- [x] Codes : grille alignée, première colonne de 17rem, filtre texte + puces de domaines.
- [x] Vérifie avec Playwright à 360, 390, 768, 1024 et 1440 px, en clair et en sombre. Compare aux captures de référence, corrige les écarts, enregistre les captures dans `design/checks/`.
- [x] `npm run validate`, `npm run build` et les tests passent. Commit.

## Étape 2 — Contenu (lots de 20 à 30 fiches)
- [ ] Suis `content/COVERAGE.md`. Priorité aux domaines à 0–1 fiche : SU24/SU25, rôles standard S/4, spécificités S/4 (CDS/DCL, Business Partner, licences FUE), tout le mode Sécurité, GRC Process Control / Risk Management / Cloud IAG, transverse Projet.
- [x] Format de fiche en 6 sections, en français : quand l'utiliser, diagnostic rapide, au moins 5 étapes, au moins 3 pièges, vérification, au moins 2 fiches liées. Frontmatter avec les codes renseignés.
- [x] Réécris et traduis les 61 fiches migrées au fil des lots de leur domaine.
- [ ] Données de référence : fais-les croître à chaque lot vers les cibles de COVERAGE.
- [ ] Après chaque lot : validate, build, tests, mise à jour de COVERAGE.md, commit.
- [ ] Tous les 3 lots : arrête-toi et montre à l'utilisateur le tableau COVERAGE et des captures mobile + desktop.
