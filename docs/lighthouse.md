# Lighthouse (mobile, build de production servi en local)

Mesuré le 2026-12-08 avec Lighthouse sur `vite preview`, profil mobile par défaut (CPU ralenti, réseau simulé). Les mesures de performance varient beaucoup d'une passe à l'autre sur cette machine : trois passes consécutives ont donné de 70 à 91.

| Catégorie | Score |
|---|---|
| Accessibilité | 100 |
| Bonnes pratiques | 100 |
| SEO | 100 (après ajout de `public/robots.txt`) |
| Performance | 70 à 91 selon la passe |

Dernières passes (2026-12-11, quatre mesures séquentielles) : performance 72, 81, 73, 75 ; FCP 0,8 à 1,4 s ; TBT 0,8 à 2,2 s ; CLS 0,038. Une page vide mesurée sur la même machine donne 100 : la variation vient de l'application.

La catégorie « agentic-browsing » (llms.txt, ard-schema) ne concerne pas cette application et n'est pas suivie.

## Optimisations faites
- Index de recherche construit à la première ouverture de la recherche.
- Corps des fiches sorti du bundle (760 Ko → 331 Ko), chargé à la demande ou 12 s après le démarrage, précaché hors ligne.
- Service worker enregistré 4 s après le chargement ; animation de la trace d'accueil lancée après 6 s, hauteur fixe ; `backdrop-filter` retiré.

## Objectif non atteint
L'objectif de 90 n'est pas atteint de façon fiable (72 à 91 selon la passe). Le temps « Style & Layout » (~1 s sous CPU ralenti) et la période « Other » restent à expliquer ; pistes : polices (6 fichiers), CSS bloquant, sélecteurs coûteux.
