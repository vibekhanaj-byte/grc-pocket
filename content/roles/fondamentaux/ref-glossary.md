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
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/explaining-elements-and-terminology-of-the-abap-authorization-concept
confiance: recherche
# À confirmer: classe, objet (1 à 10 champs), champ, autorisation, profil, rôle et utilisateur lus dans le cours SAP Learning ; rôle composite confirmé auparavant ; niveau organisationnel, SoD, mitigation, firefighter, CUA, mappage de cible et intention : définitions courantes conservées, non confirmées par une page lue
last_reviewed: '2026-12-07'
---

- **Classe d’objets d’autorisation** : regroupement logique d’objets (par exemple la classe FI, dont les objets commencent par `F_`).
- **Champ d’autorisation** : plus petite unité contrôlée (par exemple `ACTVT`).
- **Objet d’autorisation** : de 1 à 10 champs qui forment un contrôle (par exemple société + activité).
- **Objets spécifiques** : le cours SAP lu indique que les classes, objets et champs d’autorisation développés chez vous commencent par Y ou Z (notes SAP 20643 et 16466 citées par le cours) ; les autorisations et profils sont des objets de paramétrage et ne se nomment pas dans l’espace Y/Z.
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
