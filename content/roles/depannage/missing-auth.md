---
id: missing-auth
type: procedure
lang: fr
modes: [roles]
domaine: depannage
titre: "L’utilisateur reçoit « Vous n’êtes pas autorisé… » dans SAP GUI"
resume: "La procédure standard de 5 minutes pour tout ticket d’autorisation manquante."
mots_cles: ["SU53", "STAUTHTRACE", "autorisation manquante", "ticket", "trace", "SoD"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SU53, STAUTHTRACE, SUIM, PFUD]
objets: [S_USER_GRP]
tables: []
liens_internes: [trace, who-has, role-not-working, ref-check-flow]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/ad77b44570314f6d8c3a8a807273084c/526716b3439b11d1896f0000e8322d00.html
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/troubleshouting-authorization-checks
confiance: recherche
# À confirmer: SU53 (contenu, session quelconque, chemin de menu, 100 contrôles/3 h, tampon circulaire, auth/su53_buffer_entries, SU56), trace STAUTHTRACE/ST01 et codes retour lus dans l'aide SAP et le cours SAP Learning ; affichage de SU53 pour un autre utilisateur (S_USER_GRP en consultation, release récente), S_USER_AUT cité par un résumé de recherche, SUIM par valeurs d'autorisation, PFUD, simulation dans l'analyse de risques GRC : conservés, non confirmés par une page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Chaque fois qu’un utilisateur (par exemple TEST_USER01) signale un message d’autorisation manquante dans SAP GUI.

## Diagnostic rapide

- `SU53` montre le dernier contrôle d’autorisation échoué : objet, champ, valeur demandée et valeurs de l’utilisateur. Il se lance depuis n’importe quelle session (menu Système → Utilitaires → Afficher le contrôle d’autorisation), pas seulement celle de l’erreur. D’après le cours SAP lu, il affiche au plus 100 contrôles échoués par utilisateur, sur trois heures au plus (tampon circulaire en mémoire partagée, taille liée au nombre de processus de travail et réglable par `auth/su53_buffer_entries`).
- `SU56` affiche les autorisations actuellement présentes dans le tampon de l’utilisateur.
- Un programme peut échouer à plusieurs contrôles sans le dire : la trace les voit tous.
- Code retour 4 : l’objet existe mais pas la valeur ; 12 : aucune autorisation pour l’objet (cours SAP Learning). Code 0 : contrôle réussi ; tout autre résultat signale une anomalie dont la cause dépend de la programmation (le cours renvoie à la note SAP 209899).
- Ajouter `*` pour aller vite est la pire réponse : on ouvre toute la valeur.

## Procédure pas à pas

1. Demandez à l’utilisateur de reproduire l’erreur puis de lancer aussitôt `/nSU53` et de vous envoyer une capture. S’il ne peut pas, lancez `SU53` pour lui (valeurs d’autorisation → afficher pour un autre utilisateur ; demande `S_USER_GRP` en consultation et une release récente).
2. Lisez le contrôle échoué : objet, champ, valeur demandée et valeurs détenues.
3. Si `SU53` est peu clair ou concerne un contrôle sans rapport, lancez une trace : `STAUTHTRACE`, filtre sur l’utilisateur, l’utilisateur reproduit, évaluez et cherchez les codes retour 4 ou 12.
4. Trouvez le rôle qui devrait porter la valeur : `SUIM` → rôles par valeurs d’autorisation, ou demandez au propriétaire du processus quel rôle métier couvre la tâche.
5. Vérifiez qu’il ne s’agit pas d’un risque de séparation des tâches : simulez l’ajout dans l’outil GRC d’analyse des risques avant de modifier.
6. Obtenez l’approbation prévue, modifiez le rôle en développement (jamais directement en production), transportez, puis comparez les utilisateurs (`PFUD`) si nécessaire.
7. Demandez à l’utilisateur de se déconnecter/reconnecter, de retester, puis fermez le ticket avec le modèle de réponse.

## Pièges fréquents

- Se fier à `SU53` seul : il ne montre que des contrôles échoués récents (le cours en indique jusqu’à 100 sur trois heures) ; la trace donne le tableau complet.
- Ajouter `*` pour clore vite le ticket : ajoutez la valeur exacte vue dans la trace.
- Modifier le rôle directement en production.
- Oublier la reconnexion : le tampon utilisateur est construit à la connexion.

## Vérification

- La trace de l’utilisateur ne contient plus de code retour 4 ou 12 pour la tâche.
- Le rôle modifié est passé par le transport et l’approbation.
- L’analyse de séparation des tâches ne remonte pas de nouveau conflit.

## Fiches liées

[[trace]] · [[who-has]] · [[role-not-working]] · [[ref-check-flow]]
