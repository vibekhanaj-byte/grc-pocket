---
id: role-from-usage
type: procedure
lang: fr
modes: [roles]
domaine: roles-standard
titre: Concevoir un rôle à partir de l’usage réel (STUSERTRACE)
resume: Utiliser la trace d’autorisation longue durée et les statistiques d’usage pour retirer l’inutile et proposer l’utile.
mots_cles: [stusertrace, trace, usage, auth_user_trace, suauthvaltrc, st03n, moindre privilège]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [STUSERTRACE, ST03N, PFCG, SU24]
objets: []
tables: []
liens_internes: [trace, fiori-first-redesign, role-design-principles]
sources:
  - https://help.sap.com/doc/saphelp_nw74/7.4.16/en-US/ca/c80adc77a440e0a855364a4267079f/content.htm
  - https://community.sap.com/t5/application-development-and-automation-blog-posts/stusertrace-new-tracing-option-authorization-trace-for-user/ba-p/13501490
confiance: recherche
# À confirmer: STUSERTRACE (trace de longue durée, par utilisateur et par client, chaque contrôle enregistré une fois avec son premier horodatage) et STUSOBTRACE / STAUTHTRACE lus dans l'aide SAP « Trace for Authorization Checks » ; usage du trace pour maintenir les valeurs SU22/SU24, les champs et menus de rôles PFCG : cité par cette page ; paramètre auth/auth_user_trace, ST03N et démarche de conception à partir de l'usage : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour réduire des rôles trop larges ou construire un rôle sur ce que des utilisateurs font vraiment. D’après la documentation et les billets consultés, `STUSERTRACE` enregistre chaque contrôle d’autorisation une fois par utilisateur, avec l’application, l’objet et les valeurs contrôlées. Le paramétrage exact est à confirmer sur la documentation officielle de votre release.

## Diagnostic rapide

- Un rôle contient des objets que personne ne semble utiliser.
- D’après l’aide SAP, `STUSERTRACE` est une trace de longue durée, propre à l’utilisateur et au mandant : chaque contrôle d’autorisation y est enregistré une seule fois par utilisateur, avec son premier horodatage, l’application, l’objet et les valeurs contrôlées. `STAUTHTRACE` / `ST01` est une trace de courte durée, dépendante du mandant et limitée au serveur d’application courant.
- Le métier dit « donnez-moi comme untel » et personne ne sait ce que « untel » fait vraiment.

## Procédure pas à pas

1. Choisissez les utilisateurs représentatifs et une période couvrant clôtures et cycles (mensuel, annuel).
2. Activez la trace longue durée : le paramètre `auth/auth_user_trace` accepte N, Y ou F d’après les billets ; avec F, seuls les utilisateurs et applications du filtre sont tracés. Il est dynamique (RZ11) mais retombe à sa valeur de profil au redémarrage.
3. Configurez le filtre dans `STUSERTRACE` pour limiter le volume.
4. Laissez tourner la période prévue, sans modifier les rôles entre-temps.
5. Évaluez les résultats : applications, objets et valeurs effectivement contrôlés.
6. Croisez avec `ST03N` (statistiques de charge) pour les transactions réellement exécutées.
7. Reportez les besoins confirmés dans un nouveau rôle et retirez le reste, avec validation du responsable du rôle.

> [!AUDIT]
> Conservez le périmètre, les dates et l’extrait de trace : c’est la preuve de la décision de retrait.

## Pièges fréquents

- Période trop courte : les accès de fin d’année disparaissent du nouveau rôle.
- Tracer des utilisateurs peu représentatifs, ou qui ont eux-mêmes trop de droits.
- Laisser la trace activée sans filtre : volume et performance.
- Confondre « contrôlé » et « nécessaire » : un contrôle peut être toléré par le programme (sonde).

## Vérification

- Le nouveau rôle couvre les scénarios métier confirmés en recette.
- Le nombre d’objets et la largeur des valeurs ont diminué, de façon mesurable.
- Aucun nouveau message d’autorisation n’apparaît après bascule pilote.

## Fiches liées

[[trace]] · [[fiori-first-redesign]] · [[role-design-principles]]
