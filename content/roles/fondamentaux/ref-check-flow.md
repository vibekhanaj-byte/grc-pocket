---
id: ref-check-flow
type: reference
lang: fr
modes: [roles]
domaine: fondamentaux
titre: "Ordre des contrôles d’autorisation"
resume: "Du démarrage de la transaction au code retour de AUTHORITY-CHECK."
mots_cles: ["contrôle d'autorisation", "S_TCODE", "TSTCA", "AUTHORITY-CHECK", "tampon utilisateur", "SU56"]
niveau: debutant
releases: [S/4 on-prem, RISE]
tcodes: [SU53, SU56, STAUTHTRACE]
objets: [S_TCODE]
tables: []
liens_internes: [missing-auth, trace, su24]
sources:
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/identifying-authorization-checks-in-the-sap-system
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/4ca0ac7a68243b9ee10000000a42189b.html?locale=en-US
confiance: recherche
# À confirmer: démarrage de transaction (S_TCODE puis objet affecté dans TSTCA), instruction AUTHORITY-CHECK, codes retour 0/4/12/16 et tampon utilisateur construit à la connexion (SU56) lus sur le cours SAP Learning ; « un champ organisationnel manquant donne souvent une liste vide plutôt qu'une erreur » : conservé de la version précédente, non confirmé
last_reviewed: '2026-12-07'
---

Cette fiche est un aide-mémoire de référence.

1. L’utilisateur lance une transaction : le système vérifie que le code est valide et non verrouillé, puis contrôle l’objet `S_TCODE` (champ `TCD`). Si un objet d’autorisation est affecté à la transaction (table `TSTCA`), il contrôle aussi cet objet.
2. Le programme exécute des instructions `AUTHORITY-CHECK OBJECT` avec des valeurs de champs. Exemple de l’aide SAP : la transaction FB02 contrôle `F_BKPF_BUK` avec `ACTVT` = 02 et `BUKRS`.
3. Le contrôle compare ces valeurs au **tampon utilisateur**, construit à la connexion à partir des profils des rôles ; l’utilisateur le consulte avec `SU56`.
4. Code retour 0 : autorisé. 4 : l’utilisateur a une autorisation pour l’objet mais pas pour les valeurs contrôlées. 12 : aucune autorisation pour l’objet. 16 : aucun profil dans le maître utilisateur. Le programme décide ensuite : message d’erreur, données masquées ou bouton caché.

C’est pourquoi une valeur organisationnelle manquante donne souvent une liste vide plutôt qu’une erreur (à confirmer).
