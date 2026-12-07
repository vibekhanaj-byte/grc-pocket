---
id: naming
type: procedure
lang: fr
modes: [roles]
domaine: pfcg
titre: "Convention de nommage des rôles (modèle)"
resume: "Une convention qui tient devant un audit et avec 1 000 rôles."
mots_cles: ["nommage", "convention", "préfixe Z", "rôle simple", "rôle dérivé"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [PFCG]
objets: []
tables: []
liens_internes: [pfcg-single, composite, role-design-principles]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_740/c6e6d078ab99452db94ed7b3b7bbcccf/42271d24d86211d2961a0000e82de14a.html
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/creating-standard-roles
confiance: recherche
# À confirmer: absence de distinction SAP entre rôles simples et composites, longueur de 30 caractères, préfixe SAP_ réservé et écrasement à la mise à niveau lus dans l'aide et le cours SAP ; le modèle de segments (Z, S/D/C/M, domaine, fonction, accès, valeur organisationnelle) est un exemple fictif de pratique, à valider avec votre gouvernance
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand vous définissez ou assainissez la convention de nommage des rôles, ou que vous contrôlez qu’un rôle respecte la convention.

## Diagnostic rapide

- SAP ne distingue pas les noms de rôles simples et composites : c’est à vous de les distinguer par convention (aide SAP).
- Un nom lisible indique le type, le domaine fonctionnel, la tâche, l’accès et l’éventuelle valeur organisationnelle.
- Le préfixe Z (ou Y) place le rôle dans l’espace client.
- La longueur maximale d’un nom de rôle est de 30 caractères, et le nom n’est pas dépendant de la langue (cours SAP Learning lu).
- Les rôles livrés par SAP commencent par `SAP_` : n’utilisez pas cet espace pour vos rôles. Ils peuvent être écrasés lors d’une mise à niveau ou de l’import de Support Packages : copiez-les dans l’espace client avant de les adapter. Le cours recommande aussi d’inclure une abréviation du système dans la convention.

## Procédure pas à pas

1. Choisissez le préfixe client (par exemple Z).
2. Définissez un code de type : S simple, D dérivé, C composite, M maître.
3. Ajoutez le domaine fonctionnel (FI, MM, SD).
4. Ajoutez la fonction métier (par exemple AP_INV_POST).
5. Ajoutez l’accès : D consultation, M maintenance.
6. Ajoutez la valeur organisationnelle pour les dérivés (par exemple 1010).
7. Documentez la convention et faites-la valider par la gouvernance avant d’en faire une règle de revue.

## Pièges fréquents

- Changer de convention en cours de route : deux familles de noms cohabitent.
- Mettre des informations qui changent (nom d’un responsable) dans le nom.
- Dépasser la longueur maximale en cumulant tous les segments.
- Copier un modèle sans le comparer à votre document de gouvernance.

## Vérification

- Le nom de chaque nouveau rôle suit la convention documentée.
- Les rôles composites se distinguent des rôles simples au premier coup d’œil.
- La convention est écrite et approuvée.

| Segment | Exemple | Sens |
| --- | --- | --- |
| Préfixe | Z | Espace client |
| Type | S / D / C / M | Simple / Dérivé / Composite / Maître |
| Domaine | FI, MM, SD | Domaine fonctionnel |
| Fonction | AP_INV_POST | Tâche |
| Accès | D / M | Consultation / Maintenance |
| Organisation | 1010 | Valeur organisationnelle (dérivés) |

Exemple fictif : `ZD_FI_AP_INV_POST_M_1010`. Les rôles Fiori ajoutent souvent un repère de type `_FIO`.

> [!NOTE]
> Exemple de convention : alignez-le sur votre propre document de gouvernance.

## Fiches liées

[[pfcg-single]] · [[composite]] · [[role-design-principles]]
