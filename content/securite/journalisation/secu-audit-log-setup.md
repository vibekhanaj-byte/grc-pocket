---
id: secu-audit-log-setup
type: procedure
lang: fr
modes: [securite]
domaine: journalisation
titre: "Security Audit Log : configurer et exploiter"
resume: "Activer le journal d’audit, choisir les événements utiles et savoir lire les résultats."
mots_cles: ["audit log", "rsau_config", "rsau_read_log", "rsau/enable", "sm19", "sm20", "journal"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [RSAU_CONFIG, RSAU_READ_LOG, RZ11]
objets: [S_SECURITY]
tables: []
liens_internes: [ref-audit-log, secu-change-documents, secu-audit-evidence]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_BW4HANA/280f016edb8049e998237fcbd80558e7/74406e80420e483fba6107bbc56718af.html
  - https://help.sap.com/docs/ABAP_PLATFORM_BW4HANA/280f016edb8049e998237fcbd80558e7/9751acc340474445ade287ff397706b9.html
confiance: recherche
# À confirmer: RSAU_CONFIG, profils statiques/filtres dynamiques, cible d'enregistrement et tailles de fichiers confirmés par pages lues ; RSAU_READ_LOG (remplaçant SM20 depuis SAP_BASIS 755) confirmé par résumé de recherche (note 3295213) ; rsau/enable : absent des pages lues, conservé (présent dans content/data/parametres.json), à confirmer
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

À la mise en service d’un système, ou quand un audit demande la preuve que les événements de sécurité sont journalisés. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- `RSAU_CONFIG` remplace les anciennes transactions de configuration et définit profils et filtres d’événements.
- `RSAU_READ_LOG` affiche les événements enregistrés.
- Le paramètre `rsau/enable` conditionne l’activation du journal ; lisez-le avec `RZ11`. Sur les releases récentes, la configuration se fait principalement via `RSAU_CONFIG`.
- Dans `RSAU_CONFIG`, la section « General Parameters » règle notamment l’activation des profils statiques (« Static Security Audit Active »), la cible d’enregistrement (système de fichiers, base de données, ou les deux) et le nombre de filtres par profil. L’intégrité des fichiers se gère avec `RSAU_ADMIN` (aide SAP).

## Procédure pas à pas

1. Vérifiez la valeur de `rsau/enable` avec `RZ11` et notez-la. Puis, dans `RSAU_CONFIG`, ouvrez le dossier des paramètres et notez les paramètres généraux, dont la cible d’enregistrement.
2. Ouvrez `RSAU_CONFIG` et listez les profils et filtres actifs.
3. Comparez avec votre politique : connexions échouées, changements de comptes, appels RFC, accès aux transactions sensibles.
4. Activez les événements manquants via le processus de changement.
5. Vérifiez l’espace et la rotation des fichiers de journal avec l’équipe Basis, notamment la taille maximale des fichiers (l’aide SAP donne des fourchettes de taille et recommande plusieurs fichiers par jour).
6. Provoquez un événement de test (échec de connexion d’un compte de test) et retrouvez-le dans `RSAU_READ_LOG`.
7. Planifiez une revue régulière des événements critiques.

## Pièges fréquents

- Journal activé mais jamais lu : il ne sert à rien en cas d’incident.
- Tout enregistrer : le volume masque l’essentiel.
- Ne pas protéger l’accès au journal lui-même.
- Oublier de conserver les fichiers selon la durée de rétention exigée.

## Vérification

- Un événement de test apparaît dans le journal.
- Les filtres correspondent à la politique de journalisation.
- La rétention est documentée et appliquée.

## Fiches liées

[[ref-audit-log]] · [[secu-change-documents]] · [[secu-audit-evidence]]
