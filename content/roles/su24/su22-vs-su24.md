---
id: su22-vs-su24
type: procedure
lang: fr
modes: [roles]
domaine: su24
titre: "SU22 ou SU24 : lequel modifier ?"
resume: SU22 porte les valeurs SAP, SU24 les vôtres. Savoir où intervenir et ce que signifient les indicateurs de contrôle.
mots_cles: [su22, su24, usobt_c, usobx_c, usobt, usobx, indicateur de contrôle, proposition]
niveau: intermediaire
releases: [ECC, S/4 on-prem, RISE]
tcodes: [SU22, SU24, SU25, PFCG, SU21]
objets: []
tables: []
liens_internes: [su24, su24-custom-tcode, su25-conversion]
sources:
  - https://help.sap.com/doc/saphelp_nw74/7.4.16/en-US/9c/6a76e9725b4b12a11064bd0d083b00/content.htm
  - https://help.sap.com/doc/saphelp_scm700_ehp02/7.0.2/en-US/06/fbb0a3f1110a4eaa55105c46536a41/content.htm
confiance: recherche
# À confirmer: SU22 (statut par défaut des objets, côté SAP/développeurs) lu dans l'aide ; USOBX/USOBT côté SAP, USOBX_C/USOBT_C côté client et rôle de SU25/SU24 : résumé de recherche (pages non lues en entier)
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand PFCG propose trop (ou pas assez) d’objets pour une transaction ou un service, et qu’il faut décider où corriger. Sources actuelles : discussions de la communauté SAP, à confirmer sur une page officielle avant de retirer le marqueur « À vérifier ».

## Diagnostic rapide

| Question | Réponse courte |
|---|---|
| Qui possède les données ? | `SU22` : SAP. `SU24` : le client. |
| Dans quelles tables ? | SAP : `USOBX` / `USOBT`. Client : `USOBX_C` / `USOBT_C`. |
| Que lit PFCG ? | Les tables client (`USOBX_C` / `USOBT_C`). |
| Qu’y a-t-il dans chaque table ? | `USOBX_C` : indicateurs de contrôle. `USOBT_C` : valeurs proposées. |

## Procédure pas à pas

1. Ouvrez la transaction concernée dans `SU24` et lisez les objets proposés avant de changer quoi que ce soit.
2. Identifiez l’objet en cause avec une trace (`STAUTHTRACE`) : un objet n’est contrôlé que si le code ABAP l’appelle.
3. Choisissez l’indicateur : vérifié et proposé dans le rôle, vérifié mais non proposé, ou non vérifié. Pour le détail des valeurs, utilisez l’aide F1 du champ dans `SU24`.
4. Ajustez les valeurs de champ proposées (par exemple ACTVT limité à l’affichage) dans les données client.
5. Dans PFCG, rechargez les propositions du rôle (mode expert, relecture des données d’autorisation) puis régénérez.
6. Transportez les données `SU24` avec une demande dédiée, avant les rôles.

> [!TIP]
> Ne modifiez `SU22` que sur demande explicite de SAP ou pour vos propres objets de développement. Pour tout le reste, `SU24` suffit.

## Pièges fréquents

- Ajouter un objet dans `SU24` en pensant qu’il sera contrôlé : si le programme ne l’appelle pas, il ne se passe rien.
- Désactiver un contrôle pour « faire taire » une erreur : cela ouvre un accès, à documenter comme une exception.
- Oublier que le comportement des indicateurs « non vérifié » dépend du paramétrage système (voir `auth/no_check_in_some_cases`).
- Oublier de transporter les données `SU24` : le rôle diffère entre environnements.

## Vérification

- PFCG propose maintenant exactement les objets attendus pour la transaction.
- Une trace montre l’objet contrôlé avec la valeur proposée.
- La modification est documentée dans le ticket avec avant/après.

## Fiches liées

[[su24]] · [[su24-custom-tcode]] · [[su25-conversion]]
