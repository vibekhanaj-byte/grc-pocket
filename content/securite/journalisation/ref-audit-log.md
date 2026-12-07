---
id: ref-audit-log
type: reference
lang: fr
modes: [securite, roles]
domaine: journalisation
titre: "Journal d’audit de sécurité et documents de modification"
resume: "Qui a fait quoi, et qui a modifié quoi."
mots_cles: ["journal d'audit", "RSAU_CONFIG", "RSAU_READ_LOG", "SM19", "SM20", "documents de modification"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [RSAU_CONFIG, RSAU_READ_LOG, SUIM, SM04, AL08]
objets: []
tables: []
liens_internes: [secu-audit-log-setup, secu-change-documents]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_BW4HANA/280f016edb8049e998237fcbd80558e7/74406e80420e483fba6107bbc56718af.html
confiance: recherche
# À confirmer: RSAU_CONFIG lu dans l'aide SAP ; RSAU_READ_LOG remplaçant SM20 depuis SAP_BASIS 755 (note 3295213) : résumé de recherche ; SM19 comme ancienne transaction de configuration, filtres typiques, documents de modification dans SUIM et SM04/AL08 : conservés, non confirmés
last_reviewed: '2026-12-07'
---

- Configurer : `RSAU_CONFIG` (ancienne transaction : `SM19`). Lire : `RSAU_READ_LOG` (ancienne : `SM20`).
- Filtres typiques : tous les utilisateurs pour les événements critiques, les identifiants d’urgence en totalité, les échecs de connexion, les appels RFC.
- Modifications d’utilisateurs et de rôles : `SUIM` → documents de modification (utilisateurs, rôles, profils).
- Utilisateurs connectés : `SM04` / `AL08`.

Pour la mise en place pas à pas, voir [[secu-audit-log-setup]].
