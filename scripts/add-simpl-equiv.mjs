/* Intègre dans content/data/equivalences.json les équivalences lues dans la Simplification List S/4HANA 2025
   (PDF local dans sources-cache/, jamais publié). Les numéros d'élément sont ceux du sommaire du document. */
import { readFileSync, writeFileSync } from 'node:fs'
const file = new URL('../content/data/equivalences.json', import.meta.url)
const data = JSON.parse(readFileSync(file, 'utf8'))
const src = (n) => `Simplification List S/4HANA 2025, élément ${n}`
const BP = '5.1.27'
const byKey = new Map(data.map((e) => [e.old + '>' + e.new, e]))

// 1) Entrées existantes confirmées par la liste : niveau « lue »
const confirm = (old, nw, item, extra = {}) => {
  const e = byKey.get(old + '>' + nw); if (!e) throw new Error('absent ' + old)
  e.source = src(item); delete e.verify; Object.assign(e, extra)
}
for (const c of ['XD01', 'XD02', 'XD03', 'VD01', 'VD02', 'VD03', 'FD01', 'FD02', 'FD03', 'XK01', 'XK02', 'XK03', 'MK01', 'MK02', 'MK03', 'FK01', 'FK02', 'FK03']) {
  confirm(c, 'BP', BP, { note_fr: 'Redirigé vers la transaction BP (le Business Partner est le point d’entrée unique client / fournisseur).', note_en: 'Redirected to transaction BP (Business Partner is the single entry point for customers and suppliers).' })
}
confirm('FD32', 'UKM_BP', '6.3.1 et 11.1.5', { note_fr: 'Maintenance des données de base du compte de crédit : FD32 est remplacée par UKM_BP.', note_en: 'Credit account master data maintenance: FD32 is replaced by UKM_BP.' })
confirm('VKM1', 'UKM_MY_DCDS', '6.3.1 et 11.1.5', { note_fr: 'Libération des commandes client bloquées pour crédit : VKM1 est remplacée par UKM_MY_DCDS.', note_en: 'Releasing credit-blocked sales orders: VKM1 is replaced by UKM_MY_DCDS.' })
confirm('KONV', 'PRCD_ELEMENTS', '11.1.7', { note_fr: 'Conditions de prix : KONV est remplacée par PRCD_ELEMENTS dans son rôle de persistance ; KONV reste utilisable pour les déclarations de données.', note_en: 'Pricing conditions: KONV is replaced by PRCD_ELEMENTS as the persistence table; KONV can still be used for data declarations.' })

// 2) Nouvelles entrées lues
const add = (o) => { const k = o.old + '>' + o.new; if (byKey.has(k)) throw new Error('doublon ' + k); data.push(o); byKey.set(k, o) }
const bp = (old, action, fr) => add({ old, new: 'BP', type: 'tcode', action, source: src(BP), note_fr: fr, note_en: 'Redirected to transaction BP.' })
for (const c of ['FD05', 'FD06', 'VD05', 'VD06', 'XD05', 'XD06', 'FK05', 'FK06', 'MK05', 'MK06', 'XK05', 'XK06']) bp(c, 'redirect', 'Redirigé vers la transaction BP (la liste de simplification le cite sans détailler la fonction).')
add({ old: 'B_BUPA_PGM', new: 'B_BUP_DCPD', type: 'object', action: 'replace', source: src('5.1.32'), verify: true, note_fr: 'Objet d’autorisation retiré à partir de S/4HANA 2027 ; à remplacer. Le document écrit B_BUP_DCPD (Symptôme, Actions) mais aussi B_BUPA_DCPD (Raison) : orthographe à confirmer.', note_en: 'Authorization object removed as of S/4HANA 2027; replace it. The document spells the replacement B_BUP_DCPD (Symptom, Actions) but also B_BUPA_DCPD (Reason): spelling to be confirmed.' })
add({ old: 'M_RECH_WRK', new: 'M_RECH_BUK', type: 'object', action: 'add', source: src('14.1.1'), note_fr: 'Facture fournisseur : l’en-tête est contrôlé par le nouvel objet M_RECH_BUK (société) ; M_RECH_WRK ne contrôle plus que les postes (division). Ajouter M_RECH_BUK aux rôles et régénérer les profils.', note_en: 'Supplier invoice: header data is checked by the new object M_RECH_BUK (company code); M_RECH_WRK now checks items (plant). Add M_RECH_BUK to roles and regenerate profiles.' })
add({ old: 'Q_TCODE', new: 'Q_INSPLOT, Q_INSPRSLT, Q_CGRP_ACT…', type: 'object', action: 'replace', source: src('9.6.7'), note_fr: 'Qualité (QM) : les objets sans champ d’activité (contrôlés via Q_TCODE) sont remplacés, depuis 1709/1809, par de nouveaux objets avec activité (Q_CGRP_ACT, Q_CSSET_ACT, Q_MINSPCHR, Q_INSPMETH, Q_SMPLPROC, Q_DYNMODRL, Q_QIRECPRC, Q_SMPLSCHM, Q_INSPLOT, Q_INSPRSLT, Q_QLEVEL, Q_INSPPNT, Q_CTRLCHRT, Q_MATSMPL, Q_SMPLSLOC). Les anciens restent valides et les deux sont contrôlés ; SU25 (étapes 2a/b, 2c).', note_en: 'QM: objects without an activity field (checked through Q_TCODE) are replaced, from 1709/1809, by new objects with an activity. Old objects remain valid and both are checked; run SU25 (steps 2a/b, 2c).' })
add({ old: 'FMISPS-AUTH_CHECK_OLD = X', new: 'groupes d’autorisation', type: 'concept', action: 'replace', source: src('13.14.12'), note_fr: 'Funds Management : seul le concept par groupes d’autorisation est supporté ; l’ancien contrôle par clé de donnée de base disparaît (relevance : table FMISPS, champ AUTH_CHECK_OLD = X).', note_en: 'Funds Management: only authorization groups are supported; the old key-based check goes away (relevance: table FMISPS, field AUTH_CHECK_OLD = X).' })
add({ old: 'Access Control Management (PLM)', new: 'rôles PFCG', type: 'concept', action: 'replace', source: src('10.4.21'), note_fr: 'Le contrôle d’accès PLM (ACM) n’existe plus ; le remodeler avec des autorisations ERP, en général des rôles PFCG. Relevance : table /PLMB/AUTH_OBSID (élément 10.4.20).', note_en: 'PLM Access Control Management no longer exists; remodel it with ERP authorizations, usually PFCG roles. Relevance: table /PLMB/AUTH_OBSID (item 10.4.20).' })
add({ old: 'Batch input client / fournisseur', new: 'services SOAP BP, IDoc CREMAS/DEBMAS', type: 'concept', action: 'replace', source: src('5.1.33'), note_fr: 'Le batch input pour les données de base client / fournisseur n’est plus supporté depuis 1809 ; alternatives citées : services SOAP Business Partner (note 2472030) et IDoc CREMAS/DEBMAS.', note_en: 'Batch input for customer/supplier master data is no longer supported from 1809; alternatives: Business Partner SOAP services (note 2472030) and CREMAS/DEBMAS IDocs.' })
add({ old: 'Modification du user ID (BNAME) d’un utilisateur métier', new: 'alias ou e-mail modifiable', type: 'concept', action: 'restrict', source: src('8.1.6'), note_fr: 'Utilisateurs métier : l’utilisateur est lié 1:1 à un Business Partner ; changer le BNAME n’est plus supporté, l’alias ou l’e-mail de connexion reste modifiable (note 2883989).', note_en: 'Business users: a user is linked 1:1 to a business partner; changing the user ID (BNAME) is no longer supported, the logon alias or email can still be changed (note 2883989).' })
writeFileSync(file, JSON.stringify(data, null, 1) + '\n')
console.log(data.length, 'équivalences,', data.filter((e) => e.source && !e.verify).length, 'lues')
