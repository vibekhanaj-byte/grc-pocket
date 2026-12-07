---
id: ws-sod
type: methode
lang: fr
modes: [roles, grc]
domaine: ateliers
titre: "Atelier de revue SoD avec le métier"
resume: "Remédier ou mitiger : décider ensemble."
mots_cles: ["atelier", "SoD", "mitigation", "remédiation", "risque"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [mitigation, ara-run, ws-role-design]
sources: []
confiance: a-verifier
# À confirmer: contenu de méthode (aucune affirmation technique SAP) : pas de source SAP applicable ; remédier / mitiger / contrôle compensatoire : cohérent avec l'aide « Mitigating Controls » lue (voir fiche mitigation)
last_reviewed: '2026-12-07'
---

## Objectif

Décider avec le métier, pour chaque risque prioritaire, de remédier (retirer l’accès), de redessiner le rôle ou de mitiger.

## Préparation

- Résultat d’une analyse de risques récente, regroupé par processus et par niveau.
- Pour les dix premiers risques : utilisateurs concernés, rôles à l’origine du conflit.
- Contrôles compensatoires déjà existants, s’il y en a.

## Déroulé minuté

1. **10 min** : vue de direction : nombre d’utilisateurs avec des risques, par processus et par niveau.
2. **30 min** : pour les dix premiers risques, décider pour chacun : **retirer l’accès** (remédier), **redessiner le rôle** ou **mitiger**.
3. **10 min** : pour la mitigation : nommer le contrôle, le moniteur, la fréquence et la preuve.
4. **5 min** : fixer l’échéance, puis prévoir une nouvelle analyse pour prouver la réduction.

## Livrables

- Décision par risque (remédier, redessiner, mitiger) avec responsable.
- Fiche de contrôle compensatoire pour chaque mitigation (contrôle, moniteur, fréquence, preuve).
- Échéance et date de la nouvelle analyse.

## Pièges

- Parler de « risque P002 » : expliquez avec des mots du métier (« la même personne peut créer un fournisseur et le payer »).
- Mitiger par défaut : une mitigation sans moniteur ni preuve n’est pas un contrôle.
- Ne pas relancer l’analyse après décision : la réduction n’est alors pas démontrée.
- Traiter tous les risques d’un coup : limitez-vous aux dix premiers.
