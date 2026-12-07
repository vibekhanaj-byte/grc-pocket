---
id: secu-gateway-acl
type: procedure
lang: fr
modes: [securite]
domaine: communication
titre: "Passerelle RFC : fichiers secinfo et reginfo"
resume: "Contrôler quels programmes externes peuvent démarrer ou s’enregistrer sur la passerelle du serveur d’applications."
mots_cles: ["gateway", "secinfo", "reginfo", "gw/sec_info", "gw/reg_info", "smgw", "acl"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [SMGW, RZ11]
objets: []
tables: []
liens_internes: [secu-rfc-hardening, ref-params]
sources:
  - https://help.sap.com/doc/saphelp_nw75/7.5.5/en-US/e2/16d0427a2440fc8bfc25e786b8e11c/content.htm
confiance: recherche
# À confirmer: page de l'aide NW 7.5.5 lue en entier ; vérifier le chemin de menu et la syntaxe sur la documentation de votre release (S/4HANA) ; listage des connexions actives dans SMGW : information d'origine conservée, non contredite, non relue dans l'aide NW 7.5.5
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour vérifier les règles d’accès à la passerelle lors d’un audit réseau ou d’un durcissement du système. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- La passerelle applique des listes de contrôle d’accès contenues dans deux fichiers : `secinfo` (démarrage de programmes) et `reginfo` (enregistrement de serveurs externes).
- Leur emplacement est défini par les paramètres `gw/sec_info` et `gw/reg_info` ; par défaut `$(DIR_DATA)/secinfo` et `$(DIR_DATA)/reginfo` (aide SAP).
- `SMGW` (moniteur de passerelle) : l’écran d’accueil affiche les connexions actives de la passerelle. La maintenance des ACL est une fonction experte parmi d’autres : l’éditeur d’ACL se trouve sous Goto → Expert Functions → External Security → Maintenance of ACL Files, et les fichiers se rechargent sans redémarrer la passerelle (aide SAP).
- Deux versions de syntaxe existent : la version 2 permet d’interdire explicitement le démarrage ou l’enregistrement d’un programme, la version 1 non.

## Procédure pas à pas

1. Lisez `gw/sec_info` et `gw/reg_info` avec `RZ11` et notez les chemins.
2. Ouvrez les deux fichiers sur le serveur (avec l’équipe Basis) et exportez-les pour la revue.
3. Repérez toute règle de type « tout autoriser » pour un hôte ou un programme.
4. Comparez avec la liste des interfaces connues ; chaque règle doit avoir un propriétaire.
5. Avec `SMGW`, listez les connexions actives et rapprochez-les des règles ; affichez aussi les fichiers chargés et vérifiez qu’ils correspondent aux copies exportées.
6. Faites corriger les fichiers via le processus de changement Basis, puis rechargez-les depuis `SMGW` (Maintenance of ACL Files), sans redémarrage.
7. Conservez une copie datée des fichiers comme preuve.

## Pièges fréquents

- Un fichier absent ou vide : le comportement par défaut dépend de la version, ne le supposez pas sûr.
- Ajouter une règle large « temporaire » qui n’est jamais retirée.
- Modifier les fichiers sans prévenir les équipes d’interfaces.

## Vérification

- Les deux paramètres pointent vers des fichiers existants et à jour.
- Aucune règle générique non justifiée.
- La revue est datée et archivée.

## Fiches liées

[[secu-rfc-hardening]] · [[ref-params]]
