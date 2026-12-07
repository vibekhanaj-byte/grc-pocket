---
id: ref-glossary
type: reference
lang: fr
modes: [roles]
domaine: fondamentaux
titre: "Glossaire : autorisations et GRC"
resume: "Les termes à connaître avant de lire le reste."
mots_cles: ["glossaire", "objet d'autorisation", "profil", "rôle", "SoD", "firefighter", "CUA"]
niveau: debutant
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [composite, derived]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_740/c6e6d078ab99452db94ed7b3b7bbcccf/42271d24d86211d2961a0000e82de14a.html
confiance: a-verifier
# À confirmer: définitions courantes ; seule la notion de rôle composite est confirmée par une page lue ; les autres définitions (objet à 10 champs au plus, niveau organisationnel, mitigation, firefighter, CUA, mappage cible, intention) sont à confirmer dans la documentation SAP
last_reviewed: '2026-12-07'
---

- **Objet d’autorisation** : au plus 10 champs qui forment un contrôle (par exemple société + activité).
- **Autorisation** : un jeu de valeurs pour un objet.
- **Profil** : conteneur d’autorisations, généré à partir d’un rôle.
- **Rôle** : conteneur PFCG : menu + autorisations + utilisateurs.
- **Rôle composite** : regroupe des rôles simples, sans autorisation propre.
- **Niveau organisationnel** : champ maintenu de façon centralisée dans un rôle (BUKRS, WERKS, VKORG…).
- **SoD** : séparation des tâches ; des tâches incompatibles réparties entre personnes.
- **Mitigation** : contrôle compensatoire documenté pour un risque accepté.
- **Firefighter** : accès d’urgence temporaire et journalisé.
- **CUA** : administration centrale des utilisateurs entre clients ou systèmes.
- **Mappage de cible (target mapping)** : lien Fiori d’une intention vers une application.
- **Intention** : objet sémantique + action, par exemple `PurchaseOrder-manage`.
