---
id: roles-hr-structural
lang: fr
modes: [roles]
domaine: specialises
titre: "Autorisations structurelles RH : PLOG et profils"
resume: "Limiter l’accès RH à une partie de l’organisation grâce aux profils structurels."
mots_cles: ["structurel", "plog", "oosp", "oosb", "profil structurel", "hrp1000", "organisation"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [OOSP, OOSB, OOAC]
objets: [PLOG]
tables: [HRP1000, HRP1001]
liens_internes: [roles-hr-porgin, secu-sensitive-tables]
sources: []
confiance: a-verifier
# À confirmer: non vérifié : PLOG, profils structurels OOSP/OOSB, tables HRP1000/HRP1001 à confirmer sur l'aide SAP
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un manager ou un gestionnaire ne doit voir que sa branche de l’organigramme. Ces mécanismes dépendent de la configuration RH : confirmez-les avec le projet.

## Diagnostic rapide

- L’objet `PLOG` contrôle l’accès aux objets de la structure organisationnelle.
- Les profils structurels (`OOSP`) définissent une branche ; `OOSB` les affecte aux utilisateurs.
- Les objets et relations sont dans `HRP1000` et `HRP1001`.

## Procédure pas à pas

1. Récupérez la liste des profils structurels existants avec `OOSP`.
2. Identifiez la branche d’organigramme à ouvrir pour chaque population.
3. Créez ou adaptez le profil correspondant.
4. Affectez-le aux utilisateurs avec `OOSB`.
5. Contrôlez `PLOG` dans le rôle : types d’objets et activités limités.
6. Testez un utilisateur hors périmètre : il ne doit rien voir.
7. Documentez le lien profil, rôle et population.

## Pièges fréquents

- Profil structurel général (racine) donné à un gestionnaire.
- Rôle PFCG correct mais profil structurel non affecté : accès vide.
- Réorganisation : les profils ne suivent pas la nouvelle structure.
- Confondre autorisations de base et structurelles.

## Vérification

- Un utilisateur test ne voit que sa branche.
- Chaque profil a un propriétaire et une population.
- La documentation est à jour après chaque réorganisation.

## Fiches liées

[[roles-hr-porgin]] · [[secu-sensitive-tables]]
