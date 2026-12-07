---
id: grc-cloud-iag-overview
type: procedure
lang: fr
modes: [grc]
domaine: evolutions
titre: "SAP Cloud Identity Access Governance : vue d’ensemble"
resume: "Ce que propose la gouvernance des accès dans le cloud et comment elle se compare à Access Control."
mots_cles: ["iag", "cloud identity access governance", "cloud", "analyse d’accès", "conception de rôles", "certification"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [grc-overview, grc-iag-migration, ara-run]
sources:
  - https://learning.sap.com/courses/sap-cloud-identity-access-governance-implementation-and-configuration/explaining-sap-cloud-identity-access-governance
  - https://help.sap.com/docs/SAP_FIELDGLASS_INTEGRATION/3a206fd25e62405f8659ffc38a00859a/42342f3fb32b45f8a7d568d6ed0a282f.html
confiance: recherche
# À confirmer: les cinq services (analyse d'accès, conception de rôles, demande, certification, gestion des accès privilégiés) et l'intégration S/4HANA on-premise confirmés par la table des matières lue du cours SAP Learning ; description détaillée de chaque service et disponibilité de la gestion des accès privilégiés pour le cloud : confirmés seulement par recherche
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour comprendre l’offre cloud de gouvernance des accès avant une décision de migration ou de cohabitation. Les fonctions disponibles évoluent : confirmez-les sur la documentation officielle.

## Diagnostic rapide

- Le service se compose de capacités : analyse d’accès, conception de rôles, gestion des accès privilégiés, demande d’accès et certification.
- Il se connecte à des systèmes cibles ABAP et non ABAP.
- Il complète ou remplace, selon le projet, les fonctions d’Access Control sur site.

## Procédure pas à pas

1. Listez les capacités d’Access Control réellement utilisées chez vous.
2. Rapprochez-les des capacités du service cloud, en vérifiant leur disponibilité.
3. Identifiez les systèmes cibles à connecter et le type de connecteur.
4. Vérifiez le fournisseur d’identité et le mode d’authentification.
5. Étudiez la reprise des règles de séparation des tâches existantes.
6. Définissez un pilote à périmètre réduit.
7. Documentez l’écart fonctionnel pour la décision.

## Pièges fréquents

- Supposer une équivalence fonction par fonction.
- Négliger les accès d’administration du service lui-même.
- Oublier les exigences de résidence et de conservation des données.
- Migrer sans plan de reprise des demandes en cours.

## Vérification

- Un tableau d’écart fonctionnel est validé.
- Le pilote couvre un cas de bout en bout.
- Les administrateurs du service sont nominatifs et revus.

## Fiches liées

[[grc-overview]] · [[grc-iag-migration]] · [[ara-run]]
