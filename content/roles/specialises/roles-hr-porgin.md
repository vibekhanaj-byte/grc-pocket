---
id: roles-hr-porgin
type: procedure
lang: fr
modes: [roles]
domaine: specialises
titre: "Autorisations RH : P_ORGIN et autorisations de base"
resume: "Comprendre l’objet principal des autorisations RH et comment limiter lecture et écriture par infotype."
mots_cles: ["rh", "hr", "p_orgin", "infotype", "p_tcode", "p_pernr", "paie", "données personnelles"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [PA30, OOAC, SU24]
objets: [P_ORGIN, P_ORGINCON, P_PERNR, P_TCODE]
tables: [PA0001]
liens_internes: [roles-hr-structural, secu-sensitive-tables]
sources:
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/c6c3ffd90792427a9fee1a19df5b0925/9603dd5321e8424de10000000a174cb4.html
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/c6c3ffd90792427a9fee1a19df5b0925/5b04dd5321e8424de10000000a174cb4.html
confiance: recherche
# À confirmer: champs de P_ORGIN et interrupteur ORGIN confirmés par pages lues ; rôle de P_ORGINCON et P_PERNR, et la table/valeurs de OOAC confirmés seulement par résumé de recherche ou non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour construire ou revoir un rôle RH qui limite l’accès aux données personnelles par infotype et par périmètre. Les valeurs exactes dépendent de votre configuration : confirmez avec l’équipe RH.

## Diagnostic rapide

- `P_ORGIN` contrôle l’accès aux infotypes avec les champs `INFTY` (infotype), `SUBTY` (sous-type), `AUTHC` (niveau d’autorisation), `PERSA` (division du personnel), `PERSG` (groupe de personnel), `PERSK` (sous-groupe de personnel) et `VDSK1` (clé d’organisation), d’après l’aide SAP.
- `P_ORGINCON` ajoute un contexte, et `P_PERNR` traite l’accès à ses propres données.
- Le contrôle commence par l’interrupteur principal `ORGIN` : s’il n’est pas actif, la vérification est considérée comme réussie sans test (aide SAP). Ces interrupteurs se consultent via `OOAC` (d’après des résultats de recherche).

## Procédure pas à pas

1. Recueillez auprès des RH les infotypes à ouvrir, avec le niveau lecture ou écriture.
2. Partez de la transaction du rôle (par exemple `PA30`) et des propositions `SU24`.
3. Renseignez `P_ORGIN` infotype par infotype, sans `*` : `INFTY`, `SUBTY` et `AUTHC` (niveau d’accès) définissent ce qui est lisible ou modifiable.
4. Limitez le périmètre avec `PERSA`, `PERSG`, `PERSK` ou `VDSK1` (groupe de personnel, unité organisationnelle) selon le besoin.
5. Vérifiez l’état des interrupteurs dans `OOAC`.
6. Testez avec un utilisateur de test sur des données fictives.
7. Faites valider par les RH et archivez la conception.

## Pièges fréquents

- `P_ORGIN` avec `*` : accès à tous les infotypes.
- Oublier que l’écriture et la lecture sont des niveaux distincts.
- Rôle testé sur des données réelles : fuite de données personnelles.
- Interrupteur désactivé sans le savoir : les contrôles ne s’appliquent pas.

## Vérification

- Aucun rôle RH ne contient `*` non justifié dans `P_ORGIN`.
- Les tests montrent qu’un infotype non prévu est refusé.
- Les RH ont validé la matrice infotypes/rôles.

## Fiches liées

[[roles-hr-structural]] · [[secu-sensitive-tables]]
