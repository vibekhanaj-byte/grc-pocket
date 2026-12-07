---
id: who-has
type: procedure
lang: fr
modes: [roles]
domaine: depannage
titre: "Qui a accès à la transaction X ou à la valeur Y ?"
resume: "Répondre vite aux questions d’audit et de responsables."
mots_cles: ["SUIM", "RSUSR002", "RSUSR070", "RSUSR008_009_NEW", "qui a accès", "audit"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SUIM, RSUSR002, RSUSR008_009_NEW, ST03N]
objets: [S_TCODE, F_BKPF_BUK]
tables: []
liens_internes: [missing-auth, compare-users, critical]
sources: []
confiance: a-verifier
# À confirmer: rapports SUIM (RSUSR002, RSUSR070), RSUSR008_009_NEW et ST03N : conservés de la version précédente, aucune page publique lue ne les confirme ; chemins de menu à confirmer dans votre release
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un auditeur ou un responsable demande qui détient une transaction ou une valeur d’autorisation précise.

## Diagnostic rapide

- Utilisateurs par transaction : `SUIM` → Utilisateurs → par critères complexes (`RSUSR002`).
- Rôles par transaction : `SUIM` → Rôles → par critères complexes (`RSUSR070`).
- Combinaisons critiques : `RSUSR008_009_NEW` (contrôle de base ; la vraie réponse vient de l’outil d’analyse des risques GRC).
- Usage réel : statistiques de charge `ST03N` ou rapport d’usage des actions GRC.

## Procédure pas à pas

1. Précisez la question : transaction, objet, valeur, ou combinaison.
2. Pour une transaction, lancez `RSUSR002` et saisissez-la dans « Transaction » : le contrôle évalue `S_TCODE` et les valeurs.
3. Pour un objet précis, saisissez objet et valeurs (par exemple F_BKPF_BUK, ACTVT 01, BUKRS 1010).
4. Pour les rôles qui portent la transaction, lancez `RSUSR070`.
5. Pour les combinaisons critiques, utilisez `RSUSR008_009_NEW` puis confirmez avec l’outil GRC.
6. Pour savoir si l’accès a été utilisé, consultez `ST03N` ou le rapport d’usage GRC.
7. Archivez le résultat avec la date, le système, le mandant et l’auteur.

## Pièges fréquents

- Répondre « personne » sans avoir évalué aussi les rôles composites et dérivés.
- Confondre droit et usage : avoir la transaction ne veut pas dire l’avoir utilisée.
- Oublier de préciser le mandant et le système sur la preuve.
- Se fier au contrôle de base pour la séparation des tâches.

## Vérification

- Le résultat est reproductible (mêmes critères, même date).
- La liste inclut utilisateurs, rôles et mode d’obtention du droit.
- La preuve est archivée avec ses métadonnées.

## Fiches liées

[[missing-auth]] · [[compare-users]] · [[critical]]
