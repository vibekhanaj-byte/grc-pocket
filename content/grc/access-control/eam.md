---
id: eam
type: procedure
lang: fr
modes: [grc]
domaine: access-control
titre: "Firefighter (EAM) : mise en place et problèmes courants"
resume: "Un accès d’urgence qui passe les audits."
mots_cles: ["EAM", "firefighter", "accès d'urgence", "GRAC_EAM", "journal", "contrôleur"]
niveau: avance
releases: [GRC 12.0]
tcodes: [GRAC_EAM, RSAU_READ_LOG]
objets: []
tables: []
liens_internes: [grc-overview, sync-jobs, secu-audit-log-setup]
sources:
  - https://help.sap.com/docs/SAP_ACCESS_CONTROL/5cae1bc9a72348389e91183714220e30/4f5faf0595052892e10000000a42189b.html
  - https://help.sap.com/doc/759acdedc98b4997bbba4f9fb15c9b1a/12.0.33/en-US/loio8354d295b56443c1aea86223a78565cf_en.pdf
confiance: recherche
# À confirmer: terminologie (firefighter, ID, owner, controller) lue sur l'aide ; paramètre 4010, GRAC_EAM et logs seulement par recherche ; nom de rôle SAP_GRAC_SPM_FFID : conservé, non retrouvé dans les sources lues, non contredit
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand vous mettez en place ou dépannez l’accès d’urgence (firefighter) : qui peut l’utiliser, qui relit les journaux, et pourquoi la connexion échoue.

## Diagnostic rapide

- Objets : l’**identifiant firefighter** (utilisateur du back-end, souvent de type Service ou Dialogue avec un rôle large), le **propriétaire**, le **contrôleur** (qui relit les journaux) et le **firefighter** (la personne).
- Lancement : `GRAC_EAM` (ou le lanceur EAM) : choisir le système et l’identifiant, saisir le code motif et la description.
- Le rôle de l’identifiant est défini par votre configuration EAM (paramètre de configuration 4010 d’après le guide de configuration 12.0 vu en recherche) ; le guide SAP liste aussi des exemples de rôles de propriétaire et de contrôleur à copier dans l’espace de noms client.
- L’identifiant a besoin du rôle firefighter (`SAP_GRAC_SPM_FFID` ou une copie ; nom non retrouvé dans les sources lues, à confirmer) et doit être déclaré comme identifiant firefighter dans le back-end.

## Procédure pas à pas

1. Créez l’identifiant firefighter dans le back-end avec le rôle adapté (copie dans l’espace de noms client).
2. Déclarez l’identifiant comme firefighter dans le back-end (paramètre ou rôle selon votre configuration).
3. Affectez propriétaire et contrôleur dans GRC.
4. Activez les prérequis de journalisation du back-end : travail **Firefighter Log Sync**, journal d’audit de sécurité (`RSAU_READ_LOG`, ancien `SM20`) et statistiques (`STAD`).
5. Réglez les paramètres EAM : `SPRO` → Maintenir les paramètres de configuration (série 4000).
6. Testez avec `GRAC_EAM` : sélection du système et de l’identifiant, code motif et description.
7. Faites relire les journaux par le contrôleur et conservez la preuve.

## Pièges fréquents

- Identifiant verrouillé ou expiré : la connexion échoue.
- Utilisateur non affecté dans GRC ou connecteur en panne ([[sync-jobs]]).
- Session déjà ouverte par quelqu’un d’autre sur le même identifiant.
- Journaux non relus : l’accès d’urgence n’est plus défendable en audit.

## Vérification

- Une session de test crée un journal visible par le contrôleur.
- Le travail de synchronisation des journaux s’exécute sans erreur (`SM37`).
- Les journaux d’audit de sécurité contiennent les actions de la session.

> [!TIP]
> « Impossible de se connecter avec l’identifiant firefighter » : identifiant verrouillé ou expiré, utilisateur non affecté dans GRC, connecteur en panne, ou session déjà ouverte par quelqu’un d’autre.

## Fiches liées

[[grc-overview]] · [[sync-jobs]] · [[secu-audit-log-setup]]
