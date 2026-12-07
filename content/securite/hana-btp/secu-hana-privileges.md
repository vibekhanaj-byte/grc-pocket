---
id: secu-hana-privileges
type: procedure
lang: fr
modes: [securite]
domaine: hana-btp
titre: "Base de données HANA : utilisateurs, rôles et privilèges"
resume: "Les comptes qui accèdent directement à la base contournent les autorisations SAP : à contrôler à part."
mots_cles: ["hana", "base de données", "privilège", "system", "rôle hana", "accès direct"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [secu-standard-users, critical]
sources:
  - https://help.sap.com/docs/SAP_HANA_PLATFORM/b3ee5778bc2e4a089d3299b82ec762a7/2a942546f16846d597177b3bfbd1df04.html
  - https://learning.sap.com/learning-journeys/installing-and-administering-sap-hana/describing-sap-hana-privileges-and-roles
confiance: recherche
# À confirmer: liste des privilèges système lue (aide SAP HANA Platform) ; composition des rôles confirmée par résumé de recherche ; compte d'administration livré et son traitement, journalisation de la base, noms de vues utilisateurs : non confirmés (absents des sources lues), conservés ; recommandation « aucun DATA ADMIN en production » issue d'une liste de contrôle ancienne, à confirmer
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour cadrer qui peut se connecter directement à la base SAP HANA du système S/4HANA. Les noms précis des vues et des outils dépendent de votre version : confirmez-les dans la documentation HANA.

## Diagnostic rapide

- Un compte de base de données agit hors des contrôles d’autorisation de l’application ABAP.
- Les droits d’une base HANA se gèrent en privilèges système, privilèges objet et rôles ; un rôle peut regrouper plusieurs types de privilèges (aide SAP).
- Exemples de privilèges système à surveiller : `DATA ADMIN` (lecture de toutes les données des vues système et exécution d’ordres DDL, sans accès aux données des tables non autorisées) ; `CATALOG READ` (accès non filtré aux données des vues système sur lesquelles l’utilisateur a déjà `SELECT`) ; `AUDIT ADMIN`, `AUDIT OPERATOR` et `AUDIT READ` pour le journal d’audit de la base (aide SAP).
- Les comptes d’administration livrés doivent être protégés et peu utilisés.

## Procédure pas à pas

1. Obtenez de l’équipe base de données la liste des utilisateurs HANA et leur type.
2. Identifiez les comptes nominatifs, techniques et d’administration.
3. Pour chaque compte, listez les rôles et les privilèges système accordés.
4. Repérez les privilèges larges (administration, lecture de toutes les données) et exigez une justification.
5. Vérifiez le traitement du compte d’administration livré : usage limité, mot de passe en coffre.
6. Contrôlez la journalisation de la base avec l’équipe base de données.
7. Planifiez une revue trimestrielle de ces comptes.

## Pièges fréquents

- Penser que les rôles PFCG protègent aussi la base : non.
- Comptes nominatifs avec droits de lecture globale « pour dépanner ».
- Pas de propriétaire pour les comptes techniques.
- Mot de passe du compte d’administration partagé.

## Vérification

- Chaque compte de base a un propriétaire et un motif.
- Les privilèges larges sont justifiés et revus.
- La journalisation de la base est active.

## Fiches liées

[[secu-standard-users]] · [[critical]]
