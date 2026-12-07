# Contribuer à GRC Pocket

## Règles absolues

1. **Aucune donnée d’entreprise.** Pas de nom réel de société, de SID, de système, d’utilisateur, de rôle ou de convention interne. Exemples fictifs uniquement : société 1010, TEST_USER01, ZS_FI_AP_DISPLAY. `npm run validate` refuse les e-mails, adresses IP, noms de domaine et SID plausibles.
2. **Aucun backend, aucune télémétrie, aucune ressource externe à l’exécution.**
3. **Exactitude.** N’inventez jamais une note SAP, un t-code, un rapport, une table, un objet ou un paramètre. En cas de doute, indiquez « à confirmer » et laissez la fiche au niveau « à vérifier ». Citez les sources (liens `sap.com` uniquement).
4. **Absence ≠ erreur.** Une information absente d’une page lue n’est pas fausse. Ne la supprimez ou ne la remplacez que si une source la **contredit** explicitement. Sinon, gardez-la et notez-la dans le commentaire `# À confirmer:` du frontmatter.
5. Ne commitez jamais `node_modules`, `dist` ni `sources-cache`.

## Écrire ou modifier une fiche

Chaque fiche est un fichier `content/<mode>/<domaine>/<id>.md` avec un frontmatter :

```yaml
---
id: exemple-fiche
type: procedure          # procedure | reference | methode | modele
lang: fr
modes: [roles]
domaine: depannage
titre: "Titre de la fiche"
resume: "Une phrase."
mots_cles: ["mot", "autre mot"]
niveau: intermediaire    # debutant | intermediaire | avance
releases: [S/4 on-prem, RISE]
tcodes: [SU53]           # doivent exister dans content/data/tcodes.json
objets: []
tables: []
liens_internes: [trace, missing-auth]
sources:
  - https://help.sap.com/docs/...
confiance: recherche     # lue | recherche | a-verifier
# À confirmer: ce qui n'est pas confirmé par une page lue
last_reviewed: '2026-12-07'
---
```

La structure du corps dépend du `type` (contrôlée par `npm run validate`) :

| Type | Structure attendue |
|---|---|
| `procedure` | `## Quand utiliser cette fiche`, `## Diagnostic rapide`, `## Procédure pas à pas` (5 étapes numérotées au moins), `## Pièges fréquents` (3 puces au moins), `## Vérification`, `## Fiches liées` (2 liens internes au moins) |
| `reference` | Tableaux ou listes, sans sections `##` |
| `methode` | `## Objectif`, `## Préparation`, `## Déroulé minuté` (durées en « min »), `## Livrables`, `## Pièges` (3 puces au moins) |
| `modele` | `## Contexte d’usage`, `## Texte FR`, `## Texte EN` (deux blocs ` ```template `) |

Mise en forme : encadrés `> [!TIP]`, `> [!PITFALL]`, `> [!S4]`, `> [!AUDIT]`, `> [!NOTE]` ; liens vers une autre fiche avec `[[id]]`.

## Niveaux de confiance

- `lue` : tous les points clés de la fiche sont confirmés par une page officielle **lue en entier**. Une information conservée « à confirmer » interdit ce niveau.
- `recherche` : points clés confirmés par une page lue ou un résumé de recherche ; le reste est listé dans `# À confirmer:`.
- `a-verifier` : aucune confirmation sérieuse.

Chaque compte rendu de vérification distingue :
- **Corrections (source qui contredit)** ;
- **Points non confirmés (absents des sources)**.

## Vérifier une fiche

1. Cherchez une page publique pertinente (help.sap.com, learning.sap.com, pages publiques de sap.com). `node scripts/read-page.mjs <url>` lit une page avec le Chrome installé et la met en cache dans `sources-cache/` (une page à la fois, trois secondes d’écart au moins, pas de parcours automatique).
2. Comparez, puis appliquez un patch JSON avec `node scripts/apply-verif.mjs patch.json` (modifications `[ancien, nouveau]`, niveau, sources, `todo`).
3. Notez le lot dans `docs/journal-verification.md`.

## Données de référence

Les fichiers `content/data/*.json` alimentent les codes, arbres de décision, checklists, matrice SoD, quiz, lexique et équivalences. Les références croisées (fiches, t-codes) sont vérifiées par `npm run validate`.

## Avant chaque commit

```bash
npm run validate
npm run build
npm test
```

Les trois doivent réussir. Un test de fumée dans un navigateur est disponible avec `npm run build` puis `node scripts/smoke.mjs` (mobile, débordement horizontal, cibles tactiles, hors réseau).
