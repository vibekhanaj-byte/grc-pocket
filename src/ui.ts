import type { Lang, Mode } from './types'

/** Interface strings and per-mode content of the redesigned shell (reference-v2). */
const T = {
  fr: {
    logoSub: 'Référentiel sécurité SAP S/4HANA', search: 'Rechercher', searchAria: 'Rechercher', domains: 'Domaines',
    nav: { home: 'Accueil', library: 'Bibliothèque', codes: 'Codes', saved: 'Épinglés', mine: 'Mes fiches' },
    themeLabel: (m: string) => 'Thème : ' + ({ auto: 'auto', light: 'clair', dark: 'sombre' } as any)[m],
    themeToast: (m: string) => 'Thème : ' + ({ auto: 'automatique', light: 'clair', dark: 'sombre' } as any)[m],
    themeAria: 'Changer de thème', sideNote: 'Contenu générique, indépendant de toute entreprise. Vérifiez selon votre release avant d’agir en production.',
    heroSearch: 'Rechercher une fiche, un t-code, un objet…',
    stCards: 'fiches', stCardsMore: ' dans ce mode', stCodes: 't-codes et rapports', stPins: 'épinglées',
    traceAria: 'Exemple de trace d’autorisations', traceLive: 'exemple', rc0: 'autorisé', rc4: 'valeur manquante', rc12: 'objet absent',
    triage: 'Triage en 6 étapes', triageSub: 'La séquence à suivre pour tout ticket de ce mode.',
    domSub: 'Chaque domaine montre ses fiches les plus utiles.', seeAll: (n: number) => `Voir les ${n} fiches`, nCards: (n: number) => `${n} fiche${n > 1 ? 's' : ''}`,
    soon: 'Bientôt disponible', soonLow: 'bientôt', recent: 'Consultées récemment', disclaimer: 'Contenu générique valable pour tout client SAP. Les noms et disponibilités varient selon la release : vérifiez avant d’agir en production.',
    library: 'Bibliothèque', all: 'Tout', toVerify: 'À vérifier', toVerifyOnly: 'À vérifier seulement', conf: { lue: 'Vérifiée', recherche: 'Confirmée par recherche', 'a-verifier': 'À vérifier' } as Record<string, string>, confHelp: { lue: 'Page source officielle lue en entier.', recherche: 'Confirmée par le résumé d’une recherche web, page non lue en entier.', 'a-verifier': 'Pas encore contrôlée sur une source officielle.' } as Record<string, string>, confLabel: 'Confiance', level: 'Niveau', levels: { debutant: 'Débutant', intermediaire: 'Intermédiaire', avance: 'Avancé' } as Record<string, string>,
    libEmpty: 'Aucune fiche avec ces filtres.', 
    codes: 'Codes', codesLead: 'Touchez une ligne pour copier le code.', codesFilter: 'Filtrer : PFCG, cache, audit…', codesFilterAria: 'Filtrer les codes', codesNone: 'Aucun code ne correspond. Essayez un autre mot.',
    kinds: { tcodes: 'T-codes', objects: 'Objets', tables: 'Tables', params: 'Paramètres', actvt: 'ACTVT' }, allF: 'Tous',
    pin: 'Épingler', pinned: 'Épinglée', copyText: 'Copier le texte', pinOn: 'Fiche épinglée', pinOff: 'Fiche désépinglée',
    myNote: 'Ma note', notePh: 'Rappel personnel, sans donnée d’entreprise', noteSaved: 'Enregistrée sur cet appareil.', sameDomain: 'Dans le même domaine', related: 'Fiches liées', sources: 'Sources',
    del: 'Supprimer', delSure: 'Toucher encore pour supprimer', settings: 'Réglages', prev: 'Précédente', next: 'Suivante', back: 'Retour', notFound: 'Fiche introuvable.', verifyHelp: 'Cette fiche n’a pas encore été contrôlée sur une source officielle.',
    palPh: 'Fiche, t-code, objet, message d’erreur…', palEsc: 'Échap', palLabel: 'Recherche', palNav: 'naviguer', palOpen: 'ouvrir / copier', palAll: 'Tous les modes', fiche: 'FICHE', code: 'CODE',
    palEmpty: (q: string) => `Rien trouvé pour « ${q} ». Essayez un t-code, un objet ou un symptôme (ex. « tuile », « 403 », « verrouillé »).`,
    copied: (c: string) => 'Copié : ' + c, copyBlocked: 'Copie bloquée par le navigateur', copyEtc: 'Copié',
    savedT: 'Épinglés', savedSub: 'Vos fiches de référence, tous modes confondus.', savedHint: 'Touchez « Épingler » sur une fiche pour la retrouver ici.', annotated: 'Fiches annotées', annotatedHint: 'Ajoutez une note sous n’importe quelle fiche.',
    mineT: 'Mes fiches', mineSub: 'Vos propres réponses, enregistrées uniquement sur cet appareil.', mineWarn: 'N’enregistrez aucune donnée confidentielle de votre entreprise : noms de systèmes, utilisateurs, rôles réels.',
    soonT: 'Cette section arrive', soonHint: 'Elle sera ajoutée dans une prochaine étape. En attendant, la recherche et les fiches fonctionnent hors ligne.',
    modes: {
      roles: { n: 'Rôles & Autorisations', s: 'Rôles', lede: 'Construire, corriger et expliquer les autorisations S/4HANA : PFCG, SU24, Fiori, traces.', tri: ['Reproduire, puis capture <code>SU53</code>', 'Pas clair ? <code>STAUTHTRACE</code>, lire RC 4 / 12', 'Fiori ? F12 Réseau : 403 front ou back ?', 'Trouver le rôle porteur, pas juste la valeur', 'Simulation SoD dans ARA avant d’ajouter', 'DEV → transport → <code>PFUD</code> → reconnexion'] },
      securite: { n: 'Sécurité SAP', s: 'Sécurité', lede: 'Durcissement, journalisation, RFC, utilisateurs critiques et paramètres du socle S/4HANA.', tri: ['Identifier le risque : accès, config ou interface ?', 'Lire le journal d’audit <code>RSAU_READ_LOG</code>', 'Vérifier les paramètres avec <code>RZ11</code>', 'Contrôler les utilisateurs critiques et types', 'Corriger dans DEV, documenter la preuve', 'Planifier un contrôle récurrent'] },
      grc: { n: 'GRC', s: 'GRC', lede: 'Analyse de risques, demandes d’accès, cycle de vie des rôles et firefighter sur cible S/4HANA.', tri: ['Ouvrir la demande → onglet Audit log', 'Étape / approbateur introuvable ? Règle agent MSMP', 'Erreur workflow : <code>SWI1</code> / <code>SLG1</code>', 'Provisioning KO : connecteur <code>SM59</code>', 'Données incohérentes : jobs de synchro', 'Relancer, puis documenter la cause'] },
    } as Record<Mode, { n: string; s: string; lede: string; tri: string[] }>,
  },
  en: {
    logoSub: 'SAP S/4HANA security reference', search: 'Search', searchAria: 'Search', domains: 'Domains',
    nav: { home: 'Home', library: 'Library', codes: 'Codes', saved: 'Pinned', mine: 'My cards' },
    themeLabel: (m: string) => 'Theme: ' + m, themeToast: (m: string) => 'Theme: ' + m,
    themeAria: 'Change theme', sideNote: 'Generic content, independent of any company. Verify against your release before acting in production.',
    heroSearch: 'Search a card, a t-code, an object…',
    stCards: 'cards', stCardsMore: ' in this mode', stCodes: 't-codes and reports', stPins: 'pinned',
    traceAria: 'Sample authorization trace', traceLive: 'sample', rc0: 'authorized', rc4: 'value missing', rc12: 'object missing',
    triage: 'Triage in 6 steps', triageSub: 'The sequence to follow for any ticket in this mode.',
    domSub: 'Each domain shows its most useful cards.', seeAll: (n: number) => `See all ${n} cards`, nCards: (n: number) => `${n} card${n === 1 ? '' : 's'}`,
    soon: 'Coming soon', soonLow: 'soon', recent: 'Recently viewed', disclaimer: 'Generic content valid for any SAP customer. Names and availability vary by release: verify before acting in production.',
    library: 'Library', all: 'All', toVerify: 'To verify', toVerifyOnly: 'To verify only', conf: { lue: 'Verified', recherche: 'Confirmed by search', 'a-verifier': 'To verify' } as Record<string, string>, confHelp: { lue: 'Official source page read in full.', recherche: 'Confirmed by a web search summary, page not read in full.', 'a-verifier': 'Not yet checked against an official source.' } as Record<string, string>, confLabel: 'Confidence', level: 'Level', levels: { debutant: 'Beginner', intermediaire: 'Intermediate', avance: 'Advanced' } as Record<string, string>,
    libEmpty: 'No card matches these filters.',
    codes: 'Codes', codesLead: 'Tap a row to copy the code.', codesFilter: 'Filter: PFCG, cache, audit…', codesFilterAria: 'Filter codes', codesNone: 'No code matches. Try another word.',
    kinds: { tcodes: 'T-codes', objects: 'Objects', tables: 'Tables', params: 'Parameters', actvt: 'ACTVT' }, allF: 'All',
    pin: 'Pin', pinned: 'Pinned', copyText: 'Copy text', pinOn: 'Card pinned', pinOff: 'Card unpinned',
    myNote: 'My note', notePh: 'Personal reminder, no company data', noteSaved: 'Saved on this device.', sameDomain: 'In the same domain', related: 'Related cards', sources: 'Sources',
    del: 'Delete', delSure: 'Tap again to delete', settings: 'Settings', prev: 'Previous', next: 'Next', back: 'Back', notFound: 'Card not found.', verifyHelp: 'This card has not been checked against an official source yet.',
    palPh: 'Card, t-code, object, error message…', palEsc: 'Esc', palLabel: 'Search', palNav: 'navigate', palOpen: 'open / copy', palAll: 'All modes', fiche: 'CARD', code: 'CODE',
    palEmpty: (q: string) => `Nothing found for “${q}”. Try a t-code, an object or a symptom (e.g. “tile”, “403”, “locked”).`,
    copied: (c: string) => 'Copied: ' + c, copyBlocked: 'Copy blocked by the browser', copyEtc: 'Copied',
    savedT: 'Pinned', savedSub: 'Your reference cards, all modes together.', savedHint: 'Tap “Pin” on a card to find it here.', annotated: 'Annotated cards', annotatedHint: 'Add a note under any card.',
    mineT: 'My cards', mineSub: 'Your own answers, stored only on this device.', mineWarn: 'Do not save any confidential company data: real system names, users or roles.',
    soonT: 'This section is coming', soonHint: 'It will be added in a later step. Meanwhile, search and cards work offline.',
    modes: {
      roles: { n: 'Roles & Authorizations', s: 'Roles', lede: 'Build, fix and explain S/4HANA authorizations: PFCG, SU24, Fiori, traces.', tri: ['Reproduce, then <code>SU53</code> screenshot', 'Unclear? <code>STAUTHTRACE</code>, read RC 4 / 12', 'Fiori? F12 Network: 403 front or back?', 'Find the owning role, not just the value', 'SoD simulation in ARA before adding', 'DEV → transport → <code>PFUD</code> → relogin'] },
      securite: { n: 'SAP Security', s: 'Security', lede: 'Hardening, logging, RFC, critical users and parameters of the S/4HANA core.', tri: ['Identify the risk: access, config or interface?', 'Read the audit log <code>RSAU_READ_LOG</code>', 'Check parameters with <code>RZ11</code>', 'Review critical users and types', 'Fix in DEV, document the evidence', 'Schedule a recurring control'] },
      grc: { n: 'GRC', s: 'GRC', lede: 'Risk analysis, access requests, role lifecycle and firefighter on an S/4HANA target.', tri: ['Open the request → Audit log tab', 'Step / approver not found? MSMP agent rule', 'Workflow error: <code>SWI1</code> / <code>SLG1</code>', 'Provisioning fails: connector <code>SM59</code>', 'Inconsistent data: sync jobs', 'Rerun, then document the cause'] },
    } as Record<Mode, { n: string; s: string; lede: string; tri: string[] }>,
  },
}
export const ui = (l: Lang) => T[l]
export type UI = typeof T.fr

/** Sample STAUTHTRACE lines per mode (fictitious values only). */
export const TRACE: Record<Mode, [string, string, 0 | 4 | 12][]> = {
  roles: [['S_TCODE', 'TCD=FB60', 0], ['F_BKPF_BUK', 'BUKRS=1010 ACTVT=01', 4], ['S_SERVICE', 'SRV_NAME=…_SRV', 0], ['M_BEST_WRK', 'WERKS=1010 ACTVT=02', 0], ['F_BKPF_KOA', 'KOART=K ACTVT=01', 12], ['B_BUPA_GRP', 'BEGRU=* ACTVT=03', 0], ['S_START', 'AUTHOBJNAM=…', 0], ['V_VBAK_VKO', 'VKORG=1010 ACTVT=01', 4]],
  securite: [['S_RFC', 'RFC_NAME=SYST ACTVT=16', 0], ['S_TABU_NAM', 'TABLE=USR02 ACTVT=03', 12], ['S_DEVELOP', 'OBJTYPE=DEBUG ACTVT=02', 12], ['S_USER_GRP', 'CLASS=SUPER ACTVT=03', 0], ['S_ADMI_FCD', 'S_ADMI_FCD=PADM', 4], ['S_BTCH_ADM', 'BTCADMIN=Y', 12], ['S_TCODE', 'TCD=SE16N', 4], ['S_RFCACL', 'RFC_SYSID=…', 0]],
  grc: [['S_TCODE', 'TCD=NWBC', 0], ['GRAC_RA', 'ACTVT=16', 0], ['GRAC_REQ', 'ACTVT=02', 4], ['GRAC_ROLED', 'ACTVT=01', 0], ['GRAC_FFOBJ', 'ACTVT=16', 12], ['S_SERVICE', 'SRV_NAME=…', 0], ['GRAC_RA', 'ACTVT=16', 0], ['GRAC_REQ', 'ACTVT=03', 0]],
}
export const MODE_COLOR: Record<Mode, string> = { roles: '#22d3ee', securite: '#ff5d73', grc: '#a78bfa' }
/** Value of the `data-mode` attribute on <html> (roles | sec | grc). */
export const modeAttr = (m: Mode) => (m === 'securite' ? 'sec' : m)
