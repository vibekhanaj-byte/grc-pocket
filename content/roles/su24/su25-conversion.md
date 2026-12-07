---
id: su25-conversion
type: procedure
lang: fr
modes: [roles]
domaine: su24
titre: SU25 lors d’une conversion ECC → S/4HANA
resume: Mettre à jour les valeurs par défaut d’autorisation et les menus de rôles après une conversion, dans le bon ordre.
mots_cles: [su25, conversion, upgrade, su24, su22, menu, transactions obsolètes, rôles à vérifier]
niveau: avance
releases: [ECC, S/4 on-prem]
tcodes: [SU25, SU24, SU22, PFCG, SUPC, PFUD]
objets: []
tables: []
liens_internes: [su24, su22-vs-su24, pfcg-single, role-from-usage]
sources:
  - https://help.sap.com/doc/2b87656c4eee4284a5eb8976c0fe88fc/2025/en-US/CONV_OP2025.pdf
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/investigating-installation-and-upgrade-tasks
confiance: recherche
# À confirmer: étapes SU25 (comparaison automatique et des modifications SU22, applications obsolètes, groupes d'applications, rôles à contrôler, transport des tables client, interdiction de refaire le remplissage initial) lues dans le cours SAP Learning ; guide de conversion (PDF) non lu ; rapport d'échange des transactions obsolètes, SUPC, PFUD et ordre exact des étapes 2a à 2d dans votre release : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Après la conversion technique d’un système ECC vers S/4HANA (outil SUM), quand il faut remettre les rôles en cohérence avec les nouvelles valeurs par défaut SAP. La transaction `SU25` regroupe les étapes de comparaison de ces valeurs. Le guide de conversion SAP prévoit un chapitre dédié aux activités de suite pour les autorisations : il fait foi pour la numérotation exacte des étapes de votre release.

## Diagnostic rapide

- Des rôles existants ne proposent plus les bons objets après conversion : les propositions SU24 sont obsolètes.
- Des menus de rôles contiennent des transactions remplacées par une autre (voir [[s4-obsolete-tcodes]]).
- Des utilisateurs reçoivent des erreurs d’autorisation sur des applications dont les contrôles ont changé.
- Cours SAP Learning lu : après une montée de release, de nouveaux contrôles peuvent protéger des transactions déjà présentes dans les menus de rôles ; les tables `USOBX_C` et `USOBT_C` et les rôles doivent alors être mis à jour avec `SU25`. Les étapes décrites sont la comparaison automatique avec les données `SU22`, la comparaison des modifications, la recherche des applications obsolètes, la mise à jour des groupes d’applications du menu de rôle, la liste des rôles à contrôler et le transport des tables client.
- Attention (cours SAP lu) : l’étape de remplissage initial des tables client (« Initially Fill the Customer Tables ») écraserait vos modifications de `SU24` ; elle ne doit pas être relancée après une conversion. Les étapes de comparaison modifient les tables client : pour transporter ces changements, utilisez l’étape de transport des tables client de `SU25`.

## Procédure pas à pas

1. Figez le périmètre : sauvegardez la table des rôles (téléchargement PFCG des rôles critiques) et notez la release avant/après.
2. Dans `SU25`, lancez la comparaison des valeurs par défaut SAP (`SU22`) avec vos données client (`SU24`). Les étapes 2a et 2b du guide traitent ce rapprochement : reprenez les valeurs SAP pour les transactions que vous n’avez pas modifiées.
3. Pour les transactions que vous avez adaptées, comparez au cas par cas avant de valider : ne remplacez pas aveuglément.
4. Utilisez le rapport d’échange des transactions obsolètes dans les menus de rôles (« Exchange of obsolete transactions in role », décrit dans le guide de conversion) pour remplacer les entrées devenues obsolètes.
5. Lancez la mise à jour des groupes d’applications du menu de rôle et la liste des rôles à contrôler (actions « Update of Application Groups in Role Menu » et « Roles to Be Checked » citées par SAP).
6. Régénérez les profils des rôles touchés avec `SUPC`, puis faites la comparaison des utilisateurs avec `PFUD`.
7. Testez avec un utilisateur de test sur les processus clés, en vous aidant d’une trace ([[trace]]).

> [!S4]
> Dans S/4HANA, plusieurs transactions ECC sont remplacées par des applications (par exemple le Business Partner). Corriger les menus évite d’accorder des accès à des transactions qui n’ont plus d’usage.

## Pièges fréquents

- Valider toutes les propositions en bloc : cela écrase des adaptations client légitimes dans `SU24`.
- Oublier de régénérer les profils : le rôle semble corrigé mais l’utilisateur n’a rien de neuf.
- Lancer `SU25` en production : tout se prépare en développement, puis se transporte.
- Corriger les menus sans retester les autorisations : une transaction remplacée change parfois d’objets contrôlés.
- Ne pas conserver de preuve avant/après : l’audit demandera ce qui a changé.

## Vérification

- Les rôles critiques ont été re-générés et sont au statut « à jour » dans PFCG.
- Un utilisateur de test exécute les processus clés sans message dans `SU53`.
- La liste des « rôles à contrôler » est vide ou chaque ligne est traitée et tracée dans un ticket.
- Les transports contenant rôles et données `SU24` sont importés dans le bon ordre.

## Fiches liées

[[su24]] · [[su22-vs-su24]] · [[pfcg-single]] · [[role-from-usage]]
