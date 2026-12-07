---
id: secu-inactive-users
type: procedure
lang: fr
modes: [securite, roles]
domaine: utilisateurs-critiques
titre: "Utilisateurs inactifs : détecter, verrouiller, supprimer"
resume: "Réduire la surface d’attaque en traitant les comptes qui ne se connectent plus."
mots_cles: ["inactif", "dernière connexion", "rsusr200", "départ", "verrouillage", "nettoyage"]
niveau: debutant
releases: [S/4 on-prem, RISE]
tcodes: [RSUSR200, SU01, SU10]
objets: []
tables: [USR02]
liens_internes: [locked, mass-users, user-types]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/88c6b8647c8d40b39eb554e2d7b6bda1/4f4f8a64246c28a3e10000000a42189e.html
confiance: recherche
# À confirmer: RSUSR200 (sélection par date de connexion/changement de mot de passe, type d'utilisateur, accessible via SUIM) confirmé par résumé de recherche de la page d'aide ; l'affirmation sur USR02 comme source de la date de dernière connexion reste à confirmer ; la sélection n'est pas un historique horodaté (USH02 pour l'heure d'après SAP Community)
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Dans un nettoyage périodique des comptes, ou après le départ de collaborateurs. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- `RSUSR200` liste les utilisateurs selon la date de dernière connexion et de changement de mot de passe.
- Les comptes techniques ne se connectent pas toujours de façon interactive : ne les traitez pas comme les autres.
- La table `USR02` conserve la date de dernière connexion.

## Procédure pas à pas

1. Définissez le seuil d’inactivité de votre politique.
2. Lancez `RSUSR200` et exportez les comptes au-delà du seuil.
3. Excluez les comptes techniques et de service après vérification de leur propriétaire.
4. Soumettez la liste aux managers pour confirmation.
5. Verrouillez les comptes confirmés, avec `SU10` pour le volume.
6. Après une période de grâce, supprimez ou conservez verrouillés selon la politique d’audit.
7. Planifiez le contrôle à échéance fixe.

## Pièges fréquents

- Verrouiller un compte technique actif : une interface s’arrête.
- Supprimer un compte alors que des documents le référencent : conservez-le verrouillé.
- Ne contrôler qu’un client.
- Ne pas informer les managers.

## Vérification

- Aucun compte nominatif ne dépasse le seuil sans justification.
- Les verrouillages sont tracés.
- Le contrôle est répété selon le calendrier.

## Fiches liées

[[locked]] · [[mass-users]] · [[user-types]]
