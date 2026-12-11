# Journal de vérification

## À faire par l'utilisateur (en tête)
- **Workflow GitHub Actions non poussé** : le jeton `gh` n'a pas le scope `workflow`. Exécuter `gh auth refresh -s workflow` (connexion interactive), puis `git mv docs/deploy-workflow.yml .github/workflows/deploy.yml`, commit, push sur `main`. En attendant, le site est publié par `node scripts/deploy-pages.mjs` (branche `gh-pages`, Pages source = gh-pages). Après activation du workflow : Réglages → Pages → Source « GitHub Actions ».
- **Site en ligne** : https://vibekhanaj-byte.github.io/grc-pocket/ (contrôlé avec Playwright mobile : service worker actif, manifeste et icônes 200, rechargement hors ligne OK, aucune requête externe, 0 erreur).

## Questions pour moi
- Les fiches de référence (ref-actvt, ref-objects, ref-tables, ref-glossary, ref-check-flow, critical) sont des tableaux : je les ai traduites en français sans imposer les 6 sections (procédure, pièges). Dis-moi si tu veux les convertir quand même.

- Les 12 fiches de méthode (ws-*, tpl-*) sont en « À vérifier » faute de source SAP applicable. Veux-tu un niveau « méthode » (sans source SAP attendue) pour ne pas les compter parmi les fiches à vérifier ?

## Lots

### Lot V1 — fiches B2 Sécurité restantes (7) + HANA/BTP (2)
Niveau avant → après (sources principales) :
- secu-hana-privileges : à vérifier → recherche (aide HANA « System Privileges (Reference) » lue ; cours SAP Learning)
- secu-btp-role-collections : à vérifier → recherche (aide BTP « Role Collections and Roles… » lue)
- secu-icf-services : à vérifier → recherche (aide SICF « Activating and Deactivating ICF Services » lue ; « ICF Security » lue)
- secu-sap-all-review : à vérifier → recherche (guide de sécurité NetWeaver « Authorization Profile SAP_ALL » lu)
- secu-technical-users : à vérifier → recherche (aide « User Types » lue)
- secu-custom-code-auth : à vérifier → recherche (aide « Authorization Checks » lue ; doc. mots-clés ABAP via recherche)
- secu-tls-strust : à vérifier → recherche (résumé de recherche d'aide SAP)
- secu-change-documents : à vérifier → recherche (résumé de recherche)
- secu-audit-evidence : à vérifier → à vérifier (aucune source publique pertinente)
- Antérieurs (lots précédents) : 6 fiches Sécurité (RAL, tables sensibles, utilisateurs inactifs, ATC, notes, verrouillage prod) → recherche ; Process Control / Risk Management / Cloud IAG / RH / caches → voir commits 89291bc, 9428860.
- Rétrogradation volontaire « lue » → « recherche » : secu-gateway-acl, secu-rfc-hardening, grc-pc-overview, grc-rm-overview (informations conservées « à confirmer »).

Corrections (source qui contredit) : aucune.

Points non confirmés (absents des sources lues, conservés) : voir le commentaire `# À confirmer:` de chaque fiche (S_ICF/S_SERVICE, SAP_NEW remplacé par un rôle généré, UST04/RSUSR002, USH02/USH04, SMICM ports, auth/check/calltransaction, compte d'administration HANA, clés d'accès BTP, RSUSR003).

Sources illisibles : community.sap.com / blogs.sap.com (HTTP 403) ; PDF non lus.

### Lot R1 — réécriture FR 6 sections : domaine PFCG (9 fiches)
Niveau avant → après (sources) :
- composite : à vérifier → recherche (aide « Creating Composite Roles » lue)
- derived : à vérifier → recherche (cours SAP Learning « Implementing a Derived Role Strategy » lu ; aide « Symbols and Status Text » lue)
- mass-maint : à vérifier → recherche (aide « Transporting and Distributing Roles » lue)
- pfcg-single : à vérifier → recherche (aide « Symbols and Status Text in Authorization Administration » lue ; composite)
- role-transport : à vérifier → recherche (aide « Transporting and Distributing Roles » lue)
- transport-auth : à vérifier → recherche (même page)
- display-role, naming, role-design-principles : à vérifier → à vérifier (pratiques de conception, aucune page publique ne les énonce ; une page lue sur le nommage seulement)

Corrections (source qui contredit) : aucune. Sur `composite`, l'ancienne fiche disait « Menu can be merged from singles » : l'aide dit que le menu se lit avec « Read menu » et se restructure dans le composite sans toucher aux menus des rôles simples (précision, pas contradiction).

Points non confirmés : voir `# À confirmer:` de chaque fiche (PFCG_MASS_VAL, PFCG_ORGFIELD_ROLES, codes retour STMS, rôle métier GRC/BRM, transport du contenu Fiori à part).

Test modifié : la vérification des titres du prototype est supprimée (les titres sont traduits en français) ; `naming` utilise désormais l'exemple fictif 1010 au lieu de 1000 (liste CORRECTED du test).

### Lot R2 — réécriture FR : fondamentaux, utilisateurs, SU24 (12 fiches)
Niveau avant → après (sources) :
- ref-check-flow, table-access, su24, user-types, locked, mass-users : à vérifier → recherche (cours SAP Learning « Identifying Authorization Checks » lu ; aide « Authorization Checks » lue ; aide SU22 « Editing Authorization Default Data » lue ; aide SU01 « User Administration Functions » lue ; aide « User Types » lue ; SU10 par résumé de recherche)
- ref-glossary, ref-actvt, ref-tables, ref-objects, critical, compare-users : à vérifier → à vérifier (sources partielles notées en commentaire)

Corrections (source qui contredit) : aucune.

Points non confirmés (conservés) : lettres de type A/B/C/S/L et règles de mot de passe par type ; valeurs UFLAG et paramètre `login/fails_to_user_lock` ; TDDAT et `&SAP_EDIT` ; `auth/no_check_in_some_cases` ; étapes SU25 2a–2d ; UST04, AGR_1252/1016/HIER/BUFFI, USH02/USH04, USR40 ; valeurs ACTVT autres que 01/02/03/06 ; liste des objets critiques hors SAP_ALL ; RSUSR050.

Décision de forme (voir « Questions pour moi ») : les fiches de référence (ref-*, critical) restent des tableaux traduits en français, sans les 6 sections (elles n'ont ni procédure ni pièges).

Informations complémentaires trouvées dans les pages lues, à reporter : l'aide « Authorization Checks » confirme `S_TABU_DIS`/`S_TABU_NAM`/`S_TABU_CLI`/`S_TABU_LIN` et l'affectation du groupe via SE11/SE54 (utile pour secu-sensitive-tables, à repasser en lot ultérieur).

### Lot R3 — réécriture FR : dépannage et Fiori (9 fiches)
Niveau avant → après (sources) :
- rfc-auth, role-not-working, catalogs, fiori-arch : à vérifier → recherche (aide « Authorization Checks », aide « Transporting and Distributing Roles », aide « Creating Composite Roles », cours « Identifying Authorization Checks », aide Fiori « Launchpad Content and Authorization Concept », aide « Creating Roles on Front-End… » — toutes lues)
- missing-auth, trace, who-has, app-fails, fiori-su24 : à vérifier → à vérifier (sources partielles ; app-fails : aide « Tools For Error Analysis » lue)

Corrections (source qui contredit) : aucune.

Points non confirmés (conservés) : SU53 et son affichage pour un autre utilisateur ; fonctionnement de STAUTHTRACE/ST01/STUSERTRACE et `auth/auth_user_trace` ; RSUSR002/RSUSR070/RSUSR008_009_NEW/ST03N ; table des symptômes HTTP de app-fails ; motifs de noms SAP_TC_*/SAP_*_BC_* ; IWSV côté back-end ; RSUSR_S_RFC.

Précision trouvée dans une page lue : l'aide Fiori décrit les groupes et l'ancienne page d'accueil comme obsolètes au profit des espaces et pages (déjà dans la fiche spaces).

Test modifié : la faute de frappe testée en recherche passe de « authorizaton » à « autorisaton » (fiches désormais en français).

### Lot R4 — réécriture FR : GRC Access Control (9 fiches)
Niveau avant → après (sources) :
- grc-overview, ara-run, ruleset : à vérifier → recherche (cours SAP Learning « Describing SAP Access Control » lu)
- brm : à vérifier → recherche (aide « Role Maintenance » lue)
- mitigation : à vérifier → recherche (aide « Mitigating Controls » lue)
- uar : à vérifier → recherche (cours « Performing User Access Review » lu)
- msmp : à vérifier → recherche (page d'aide SUPPORT_CONTENT citée par la recherche ; résumé de recherche)
- connectors, arm-request : à vérifier → à vérifier (aucune page lue qui les confirme)

Corrections (source qui contredit) : aucune.

Ajouts issus des pages lues : les versions récentes de GRC Access Control (cours SAP Learning) décrivent l'UAR avec les applications Fiori « Background Scheduler », « Request Review », « Work Inbox », « Manage Rejections » ; la procédure NWBC d'origine est conservée en parallèle (à confirmer).

Points non confirmés (conservés) : détails de ARA/NWBC (types de rapports), nombre de fonctions par risque (2–5), niveaux de risque, SM59/connecteurs et scénarios AM/SUPMG, procédure complète de dépannage ARM (SWI1/SWIA/SLG1/SWU3), import de masse de rôles BRM, réouverture des risques à l'expiration d'une mitigation.

### Lot R5 — sécurité : paramètres, mots de passe, utilisateurs standard, journal d'audit (5 fiches) + correctif locked
Niveau avant → après (sources) :
- ref-audit-log : à vérifier → recherche (aide RSAU_CONFIG lue)
- secu-password-policy : à vérifier → recherche (aide « Profile Parameters for Logon and Password » NW 7.50 lue)
- secu-standard-users : à vérifier → recherche (aide « Protecting Standard Users » lue ; page des paramètres lue)
- ref-params : à vérifier → à vérifier (sept paramètres login/* et auth/rfc_authority_check confirmés ; les autres non)
- locked : recherche (inchangé) — ajout de la nuance de release ci-dessous

Corrections (source qui contredit) : aucune. Écart de valeurs entre deux pages SAP lues, signalé dans les fiches `locked`, `secu-password-policy` et `ref-params` : l'aide SU01 indique douze échecs avant verrouillage par défaut, l'aide « Login Parameters » NW 7.50 indique `login/fails_to_user_lock` = 5 (et `login/failed_user_auto_unlock` = 0). Ce sont deux releases différentes : les fiches conseillent de lire la valeur avec RZ11.

Points non confirmés (conservés) : USR40, comportement dynamique de RZ11 au redémarrage, TMSADM comme utilisateur prédéfini à protéger (cité par une autre page d'aide), `auth/object_disabling_active`, `auth/check/calltransaction`, `rdisp/gui_auto_logout`, `rsau/enable`, SM19/SM04/AL08.

Remarque : l'aide « Protecting Standard Users » mentionne des mots de passe par défaut des utilisateurs livrés ; je ne les ai volontairement pas reproduits dans les fiches.

### Lot V2 — vérification des fiches S/4HANA, RH, SU24, licences (8 fiches)
Niveau avant → après (sources) :
- s4-bp-auth : à vérifier → recherche (aide « Authorization Management » du partenaire d'affaires lue)
- s4-cds-dcl : à vérifier → recherche (aide « CDS authorization concept » lue)
- s4-rap-auth : à vérifier → recherche (aide RAP « Authorization Control » lue)
- roles-hr-structural : à vérifier → recherche (aide « Structural Profiles » lue)
- su22-vs-su24 : à vérifier → recherche (aide SU22 lue ; résumé de recherche USOBX/USOBT)
- s4-obsolete-tcodes : à vérifier → recherche (résumé de recherche de la liste de simplification, PDF non lu)
- s4-fue-licences : à vérifier → recherche (résumé de recherche des guides de description de service RISE ; PDF non lus)
- su24-custom-tcode : à vérifier → à vérifier (aide SU22 lue, procédure non confirmée)

Corrections (source qui contredit) : aucune.

Points non confirmés (conservés) : V_KNA1_VKO/V_KNA1_BRG/M_LFM1_EKO ; limite de B_BUPA_FDG à la transaction BP ; effet de #NOT_REQUIRED (documentation ABAP citée) ; S_SERVICE et /IWFND/V4_ADMIN pour RAP ; HRP1000/HRP1001 ; correspondances ECC→BP détaillées ; ratios FUE à revérifier dans le guide en vigueur.

Sources illisibles : blogs SAP Community cités par s4-bp-auth, sap-br-roles, role-from-usage (HTTP 403) ; PDF de la liste de simplification, de la conversion (CONV_OP2025.pdf) et des guides RISE non lus.

### Lot R6 — réécriture FR : ateliers, équipe, modèles de message (12 fiches)
Niveau avant → après : toutes restent « à vérifier » : ce sont des contenus de méthode (questions, ordre du jour, RACI, plan d'intégration, modèles de messages) sans affirmation technique SAP ; aucune source SAP ne s'applique. Traduction en français uniquement. Seule exception conceptuelle : `ws-sod` (remédier / mitiger) est cohérente avec l'aide « Mitigating Controls » lue.

Corrections (source qui contredit) : aucune. Points non confirmés : sans objet (méthode).

Test modifié : le modèle testé commence désormais par « Bonjour, Merci » (version française).

Question pour toi (voir plus haut) : faut-il un quatrième niveau « méthode » (sans source SAP attendue) pour ne pas compter ces 12 fiches parmi les « À vérifier » ?

### Lot R7 — traduction FR et mise au format 6 sections des 8 dernières fiches anglaises (prototype Fiori + GRC)
Fiches : add-tile, fiori-debug, odata-activate, spaces, tile-missing, caches, eam, sync-jobs. Niveau de confiance inchangé (recherche) ; sources, commentaires « À confirmer » et informations rétablies conservés tels quels (règle absence ≠ erreur). Plus aucune fiche en anglais (`lang: en`).

Corrections (source qui contredit) : aucune. Points non confirmés : voir `# À confirmer:` de chaque fiche (raccourcis Ctrl+Alt+Shift+P/S, sap-ui-debug, /IWFND/TRACES, paramètres SPACES, SAP_GRAC_SPM_FFID, fréquences des jobs de synchronisation).

### Lot V3 — compléments de vérification (7 fiches)
Niveau avant → après (sources) :
- sap-br-roles : à vérifier → recherche (aide « Roles, Business Catalogs and Technical Catalogs » lue ; exemple SAP_BR_BILLING_SPECIALIST_ISU / SAP_ISU_BC_BIL_SPECIALIST)
- role-from-usage : à vérifier → recherche (aide « Trace for Authorization Checks » lue : STUSERTRACE, STUSOBTRACE, STAUTHTRACE)
- trace : à vérifier → recherche (même page + cours SAP Learning)
- secu-audit-evidence : à vérifier → recherche (aide « Protecting Standard Users » lue pour RSUSR003)
- secu-sensitive-tables : recherche (inchangé) — sources et commentaire enrichis (aide « Authorization Checks » lue)
- grc-iag-migration : à vérifier → à vérifier (IAG Bridge lu sur SAP Learning ; étapes de migration non confirmées)
- projet-greenfield-brownfield : à vérifier → à vérifier (seuls des billets de la communauté trouvés, illisibles ; aucune page SAP officielle lue)

Corrections (source qui contredit) : aucune.
Nuance ajoutée (pas une contradiction) : les catalogues métier ont la forme `SAP_<domaine>_BC_…` (exemple lu), la fiche disait « SAP_BC_ par convention » ; le texte d'origine est conservé et complété.
Nouvelle information issue d'une page lue : STAUTHTRACE/ST01 = trace de courte durée, dépendante du mandant et limitée au serveur d'application courant (fiche trace).

### État de reprise (fin de session)
- 102 fiches : 0 lue · 68 recherche · 34 à vérifier. Validate, build et 24 tests au vert. Dernier lot : V3 (commit 2d7f099), poussé sur main.
- À vérifier restantes, par priorité de vérification web possible : su24-custom-tcode, missing-auth (SU53), who-has, app-fails, fiori-su24, connectors, arm-request, display-role, naming, role-design-principles, compare-users, critical, grc-rm-risk-assessment, su25-conversion (PDF), fiori-first-redesign, projet-greenfield-brownfield (sources communauté seulement), ref-actvt/ref-tables/ref-objects/ref-glossary/ref-params, et les 12 ws-*/tpl-* (méthode, pas de source SAP attendue).
- Prochaine étape : poursuivre ces fiches avec Playwright (scripts/read-page.mjs), règle « absence ≠ erreur ».

### Lot T1 — champ `type` (décision de l'utilisateur)
- Frontmatter : `type: procedure | reference | methode | modele` (obligatoire). Validate contrôle la structure par type : procedure = 6 sections (≥5 étapes, ≥3 pièges, ≥2 liens) ; reference = tableau ou liste, sans sections ; methode = Objectif / Préparation / Déroulé minuté / Livrables / Pièges (≥3) ; modele = Contexte d'usage / Texte FR / Texte EN (2 blocs template).
- Répartition : 10 reference, 6 methode (ws-*), 6 modele (tpl-*), le reste procedure.
- Les 6 modèles tpl-* ont reçu une version anglaise (texte de message, aucune affirmation SAP nouvelle) ; les 6 ateliers ws-* ont été restructurés (déroulé minuté, livrables, pièges). Contenu de méthode : niveau « à vérifier » conservé, aucune source SAP applicable.
- Corrections (source qui contredit) : aucune. Questions « ref-* » et « méthode » : résolues.

### Lot T2 — outils du quotidien
- Arbres de décision : 19 arbres (content/data/arbres.json), 10 pour Sécurité, 9 pour Rôles, 6 pour GRC ; chaque conclusion cite des fiches et des t-codes existants (validé). Les arbres orientent vers les fiches : ils n'ajoutent pas d'information technique absente des fiches.
- Checklists cochables : 12 (content/data/checklists.json), état stocké localement (checks).
- Décodeurs (/tools) : SU53 / STAUTHTRACE (texte collé, analyse locale, jamais stocké : le smoke test le vérifie) ; valeurs ACTVT, USR02-UFLAG, USR02-USTYP, codes HTTP, codes retour d'autorisation.
- Sources : codes retour 0/4/12/16 = fiche ref-check-flow (aide SAP lue) ; UFLAG 32/64/128 = aide SAP « How to find which ABAP users are locked and why » (https://help.sap.com/docs/SUPPORT_CONTENT/basis/3354611488.html), via résumé de recherche ; USTYP = fiche user-types ; codes HTTP = signification standard, pistes SAP présentées comme « à vérifier selon votre contexte ».
- Points non confirmés : le format exact de l'écran SU53 varie selon la langue et la release ; l'analyseur est heuristique (objets/champs/valeurs reconnus ligne à ligne, tests FR/EN). Les pistes HTTP (403, 404…) ne sont pas issues d'une page lue.
- Corrections (source qui contredit) : aucune.

### Lot V4 — 10 fiches (SU53, SU24, nommage, qui a accès, Fiori, connecteurs, SU25, ACTVT, RM, ARM)
Niveau avant → après (sources lues en entier avec Playwright) :
- missing-auth : à vérifier → recherche (aide « Analyzing Authorization Checks » + cours « Troubleshooting Authorization Checks »)
- su24-custom-tcode : à vérifier → recherche (aide « Modifying Authorization Defaults for Data Delivered by SAP »)
- naming : à vérifier → recherche (cours « Creating Standard Roles »)
- who-has : à vérifier → recherche (cours « Evaluate Users and Authorizations »)
- app-fails, fiori-su24 : à vérifier → recherche (cours « Explaining SAP Fiori Authorization Model »)
- su25-conversion : à vérifier → recherche (cours « Investigating Installation and Upgrade Tasks »)
- ref-actvt : à vérifier → recherche (cours « Explaining Elements and Terminology of the ABAP Authorization Concept »)
- arm-request : à vérifier → recherche (aide Access Control « Viewing Your Request Status »)
- connectors : à vérifier (inchangé) : destinations SM59 de type G pour IAG ajoutées ; scénarios AM/SUPMG toujours non confirmés
- grc-rm-risk-assessment : à vérifier (inchangé) : processus RM lu, « campagne d'évaluation » toujours non confirmée

Corrections (source qui contredit) : aucune.
Nuances ajoutées (pas des corrections) : SU53 conserve jusqu'à 100 contrôles échoués sur trois heures (la fiche disait « le dernier ») ; sens de ACTVT dépendant de l'objet (22 = ajouter des utilisateurs à des rôles pour S_USER_GRP) ; le cours cite RSUSR070 pour les rôles modèles SAP.
Points non confirmés : affichage de SU53 pour un autre utilisateur (S_USER_AUT cité par un résumé de recherche et par le cours), RSUSR002 / RSUSR008_009_NEW / ST03N, table des symptômes HTTP, IWSV, SCOPE de SUPC/PFUD, SWI1/SLG1 pour GRC, étapes 2c/2d de SU25, valeurs ACTVT 07/10/43/70/A9.
Sources illisibles : guides PDF (conversion S/4HANA, guides GRC), blogs/communauté.

### Lot V5 — 10 fiches (critique, tables, glossaire, redesign Fiori, projet, comparaison, paramètres)
Niveau avant → après (pages lues avec Playwright) :
- critical : à vérifier → recherche (guide SAP Solution Manager 7.2 « SAP Basis Critical Authorizations and Combinations »)
- ref-tables : à vérifier → recherche (aide « SAP Tables Useful For Basis Admin »)
- ref-glossary, ref-objects : à vérifier → recherche (cours « Explaining Elements and Terminology of the ABAP Authorization Concept »)
- fiori-first-redesign : à vérifier → recherche (cours « Creating Business Roles for SAP Fiori Content »)
- fiori-su24 : recherche (inchangé) ; IWSV côté back-end désormais confirmé par ce cours
- projet-greenfield-brownfield : à vérifier → recherche (page support.sap.com « Selective Data Transition Engagement »)
- compare-users : à vérifier → recherche (aide « Comparison in the User Information System », RSUSR050)
- ref-params : à vérifier → recherche (aides « Logging Off Inactive Users », « Globally Deactivating Authorization Checks », cours sur l'installation)
Corrections (source qui contredit) : aucune.
Nuance : l'aide « SAP Tables Useful For Basis Admin » cite USR04 (profils affectés à l'utilisateur) ; la fiche cite UST04 : les deux lignes sont conservées (UST04 reste « à confirmer »).
Points non confirmés : auth/check/calltransaction, rsau/enable, USH02/USH04, USR40, AGR_TEXTS, AGR_HIER/AGR_BUFFI ; S_BTCH_ADM, SM49/SM69, S_LOG_COM dans « critical ».

### Badge « Méthode » / « Modèle »
Les 12 fiches de type methode ou modele (ws-*, tpl-*) affichent un badge « Méthode » ou « Modèle » à la place de « À vérifier » : elles n'affirment rien de technique propre à SAP. Leur champ confiance reste a-verifier dans les données.

### État de reprise
- 102 fiches : 0 lue · 85 recherche · 17 a-verifier (12 méthode/modèle sans source SAP attendue + connectors, grc-iag-migration, grc-rm-risk-assessment, display-role, role-design-principles).
- Ces 5 dernières n'ont pas de page publique lisible qui confirme leurs points clés (pratique de conception ou configuration GRC non documentée publiquement).

### Lot T3 — équivalences, matrice SoD, quiz, lexique
- Équivalences ECC → S/4 (/equiv) : 21 entrées (18 clients/fournisseurs → BP + FD32 → UKM_BP, VKM1 → UKM_MY_DCDS, KONV → PRCD_ELEMENTS), toutes `verify: true`. Les trois nouvelles viennent de résumés de recherche (liste de simplification SAP, PDF non lu). **La cible « ≥ 100 équivalences » n'est pas atteinte** : je n'ajoute que ce qu'une source SAP confirme. Question pour vous : acceptez-vous des équivalences issues de la liste de simplification en PDF si vous me fournissez le fichier ?
- Matrice SoD (/sod) : 19 fonctions, 18 conflits génériques (principes d'audit, sans identifiants de règles SAP) avec risque et mitigation habituelle. **Cible « ≥ 60 risques génériques » non atteinte** : volontairement limité à des principes que je peux justifier sans source SAP.
- Quiz (/quiz) : 29 questions dérivées de fiches (niveau recherche) avec explication et lien vers la fiche ; progression stockée localement.
- Lexique (/lexicon) : 43 termes FR/EN avec lien vers la fiche.
- Validation : références de fiches et de t-codes, structure des questions, ids de la matrice.
- Corrections (source qui contredit) : aucune.

### Lot D1 — README, CONTRIBUTING, Lighthouse
- README.md et CONTRIBUTING.md en français (règles absolues, types de fiches, niveaux de confiance, méthode de vérification, avant chaque commit).
- Lighthouse (docs/lighthouse.md) : accessibilité 100, bonnes pratiques 100, SEO 100 (robots.txt ajouté), performance 70 à 91 selon la passe. Optimisation : index de recherche construit à la première ouverture, plus au démarrage.
- Reste à faire côté performance : sortir le contenu du bundle principal (≈ 760 Ko).

### Lot R8 — règle de référence, types, performance, déploiement
- **Règle de validation** : tout t-code, objet, table ou paramètre cité dans une fiche (frontmatter, et dans le corps : paramètres `login/…`, `auth/…`, objets `S_…`, tables USR*/AGR_*/USOB*/TACT*/TSTC*) doit exister dans content/data avec `sources` (sap.com) ou `verify: true`. Les cibles chiffrées sont abandonnées ; COVERAGE.md affiche les effectifs, les entrées sourcées et celles « à vérifier ».
- **Codes ajoutés** (révélés par la règle) : t-codes/rapports SE16, SM19, SM20, RSUSR070, AUTH_SWITCH_OBJECTS, PRGN_COMPARE_ROLE_MENU, PFCG_TIME_DEPENDENCY, STUSOBTRACE ; objets S_ICF_ADM, S_PATH, S_RAL_CFG, S_TABU_CLI, S_TABU_LIN ; tables TACT, TACTZ, USOBT, USOBX, TSTCA ; paramètres auth/su53_buffer_entries, login/fails_to_session_end. Sources propres quand une page lue les confirme.
- **Sources des codes déjà présents** : champ `via: "fiches"` = sources reprises des fiches (niveau lue/recherche) qui citent le code ; ce n'est pas une confirmation individuelle du code. Les codes cités uniquement par des fiches « à vérifier » restent `verify: true`. Script : scripts/enrich-data.mjs.
- **Types** : display-role et role-design-principles passent en `methode` (bonnes pratiques, déroulé minuté) ; connectors, grc-iag-migration et grc-rm-risk-assessment restent « à vérifier ».
- **Performance** : le corps des fiches (HTML et texte) est dans un fichier statique séparé (public/bodies.json, récupéré par fetch), chargé à la demande (fiche ouverte, recherche) ou 12 s après le démarrage, et précaché par le service worker pour le hors-ligne. Bundle principal : 760 Ko → 331 Ko. Aussi : enregistrement du service worker différé de 4 s, animation de la trace d’accueil démarrée après 6 s avec hauteur fixe (CLS), flou `backdrop-filter` retiré des barres fixes. Lighthouse mobile : 72 à 81 sur quatre passes (objectif 90 non atteint de façon fiable, TBT 0,8 à 2,2 s ; le temps « Style & Layout » ~1 s sous CPU ralenti reste à expliquer). Une page vide mesure 100 sur la même machine.
- **Déploiement** : scripts/deploy-pages.mjs construit dans dist-pages (OUT_DIR) ; dist n'est plus jamais reconstruit avec la base /grc-pocket/.
- **Liste de simplification** : voir le lot S1 ci-dessous.

### Lot S1 — Simplification List S/4HANA 2025
- PDF téléchargé en local (sources-cache/SIMPL_OP2025.pdf, ignoré par git, jamais publié) depuis le portail help.sap.com (Simplification List for SAP S/4HANA, version 1.376 du document). Texte extrait avec pdftotext.
- **Corrections (source qui contredit)** : aucune des 21 équivalences existantes n'est contredite ; leurs notes sont reformulées d'après la liste (KONV : remplacée dans son rôle de persistance par PRCD_ELEMENTS, reste utilisable pour les déclarations de données).
- **Confirmées « lue »** (source « Simplification List S/4HANA 2025, élément <n°> ») : XD/VD/FD/XK/MK/FK 01-03 → BP (5.1.27) ; FD32 → UKM_BP et VKM1 → UKM_MY_DCDS (6.3.1, 11.1.5) ; KONV → PRCD_ELEMENTS (11.1.7).
- **Ajoutées « lue »** : 12 t-codes 05/06 redirigés vers BP (5.1.27) ; M_RECH_BUK pour l'en-tête de facture fournisseur (14.1.1) ; objets QM à activité remplaçant ceux contrôlés par Q_TCODE (9.6.7, appariement ancien/nouveau non repris car le tableau du PDF est ambigu) ; Funds Management : groupes d'autorisation seuls (13.14.12) ; ACM PLM → autorisations ERP/PFCG (10.4.21) ; batch input client/fournisseur (5.1.33) ; BNAME non modifiable pour un utilisateur métier (8.1.6).
- **Points non confirmés** : B_BUPA_PGM → B_BUP_DCPD (5.1.32) reste `verify: true` car le document écrit aussi B_BUPA_DCPD. Les t-codes 05/06 : le document les cite sans préciser la fonction. La liste de transactions FIN obsolètes (6.1.5) est une pièce jointe absente du PDF : non extraite.
- validate : une équivalence sans `verify: true` doit porter une source « Simplification List S/4HANA <année>, élément <n°> ». La vue Équivalences affiche l'élément.
- **Workflow GitHub** : .github/workflows/deploy.yml est en place et le job build passe ; le job deploy est refusé (« Branch main is not allowed to deploy to github-pages due to environment protection rules ») et Pages est encore en source « legacy ». Script de déploiement manuel conservé tant que ce n'est pas réglé.

