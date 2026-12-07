---
id: transport-auth
type: procedure
lang: fr
modes: [roles]
domaine: pfcg
titre: "Changement de rôle invisible après un transport"
resume: "Le rôle est arrivé mais rien n’a changé pour l’utilisateur."
mots_cles: ["transport", "STMS", "profil non à jour", "SUPC", "PFUD", "comparaison"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [STMS, SUPC, PFUD, PFCG, SU01]
objets: []
tables: []
liens_internes: [role-transport, mass-maint, caches]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/6d7c8cfd410ea040aadf92e1f78107a4.html
confiance: recherche
# À confirmer: régénération avec SUPC/PFCG et comparaison utilisateur lues dans l'aide SAP ; codes retour STMS (4 acceptable, 8 erreurs), non-transport des affectations en production et invalidation de cache Fiori : conservés, non confirmés par une page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un rôle a été importé avec succès mais que l’utilisateur ne voit aucun changement de droits ou de menu.

## Diagnostic rapide

- Un import réussi ne met pas à jour le maître utilisateur : la comparaison utilisateur est nécessaire (aide SAP).
- Si les profils ne sont pas transportés, il faut les générer dans la cible avec `SUPC` ou `PFCG`.
- Les affectations d’utilisateurs ne sont en général pas transportées vers la production.
- Pour Fiori, le contenu du lanceur peut nécessiter une invalidation de cache après import.

## Procédure pas à pas

1. Vérifiez le journal d’import dans `STMS` : le code retour 4 est habituellement toléré, le 8 signale des erreurs (à confirmer pour votre paramétrage).
2. Dans `PFCG` du système cible, ouvrez le rôle : le profil est-il « à jour » ? Sinon régénérez-le (`PFCG`, ou `SUPC` pour plusieurs rôles).
3. Lancez la comparaison utilisateur : `PFUD` ou rapport `PFCG_TIME_DEPENDENCY`.
4. Vérifiez que l’utilisateur concerné est bien affecté au rôle dans la cible (`SU01`) ; en production, l’affectation se fait normalement par GRC ou `SU01` et pas par transport.
5. Pour Fiori, invalidez les caches du lanceur si le contenu a changé ([[caches]]).
6. Reconnectez-vous avec l’utilisateur de test pour recharger ses droits.

## Pièges fréquents

- Conclure à un transport raté alors que seule la comparaison manque.
- Chercher un défaut dans le rôle alors que l’utilisateur n’y est pas affecté dans la cible.
- Régénérer à la main dix rôles au lieu de `SUPC`.
- Oublier de se reconnecter : les droits sont chargés à la connexion.

## Vérification

- Le profil du rôle est généré dans la cible.
- Après comparaison, l’utilisateur de test a le rôle (`SU01`).
- Le test fonctionnel passe après reconnexion.

## Fiches liées

[[role-transport]] · [[mass-maint]] · [[caches]]
