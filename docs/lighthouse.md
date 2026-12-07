# Lighthouse (mobile, build de production servi en local)

Mesuré le 2026-12-08 avec Lighthouse sur `vite preview`, profil mobile par défaut (CPU ralenti, réseau simulé). Les mesures de performance varient beaucoup d'une passe à l'autre sur cette machine : trois passes consécutives ont donné de 70 à 91.

| Catégorie | Score |
|---|---|
| Accessibilité | 100 |
| Bonnes pratiques | 100 |
| SEO | 100 (après ajout de `public/robots.txt`) |
| Performance | 70 à 91 selon la passe |

Mesures de la dernière passe : FCP 1,9 s · LCP 1,9 s · CLS 0,038 · TBT 1 620 ms (330 ms à 3 120 ms selon les passes).

La catégorie « agentic-browsing » (llms.txt, ard-schema) ne concerne pas cette application et n'est pas suivie.

## Optimisation faite
L'index de recherche n'est plus construit au démarrage, mais à la première ouverture de la recherche. Avant : performance 70 (TBT 3 120 ms) ; après : 71 à 91.

## Pistes restantes
Le bundle principal fait environ 760 Ko (contenu inclus). Le sortir dans un chunk chargé à la demande réduirait encore le temps de blocage ; non fait pour l'instant.
