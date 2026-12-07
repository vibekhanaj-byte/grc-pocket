# GRC Pocket

Application web installable (PWA), **hors ligne**, qui sert de référentiel de poche à un référent SAP Sécurité sur S/4HANA. Interface en français.

Trois modes : **Rôles & Autorisations**, **Sécurité SAP**, **GRC** (Access Control, Process Control, Risk Management, IAG).

- Aucun backend, aucune télémétrie, aucune ressource externe à l’exécution : tout est dans l’application et fonctionne sans réseau après la première visite.
- Aucune donnée d’entreprise : tous les exemples sont fictifs (société 1010, TEST_USER01, ZS_FI_AP_DISPLAY).
- Vos notes, épingles et checklists restent sur votre appareil (IndexedDB). Le texte collé dans les décodeurs n’est jamais enregistré.

## Ce que contient l’application

| Section | Contenu |
|---|---|
| Fiches | 102 fiches classées par domaine, avec un niveau de confiance et leurs sources |
| Arbres de décision | 19 arbres qui mènent d’un symptôme à la bonne fiche |
| Checklists | 12 listes cochables (triage, transport, recette, revues, audit…) |
| Décodeurs | Texte de SU53 / STAUTHTRACE, valeurs ACTVT, USR02-UFLAG, USR02-USTYP, codes HTTP, codes retour |
| Équivalences | Anciens codes ECC et leurs remplaçants S/4HANA |
| Matrice SoD | Fonctions incompatibles et mitigation habituelle |
| Quiz et lexique | Révision à partir des fiches |
| Codes | T-codes, objets, tables, paramètres et ACTVT à copier d’un toucher |
| Recherche | Hors ligne, tolérante aux fautes, avec synonymes FR/EN (`Ctrl K` ou `/`) |

## Niveaux de confiance

Chaque fiche affiche l’un de ces niveaux :

- **Vérifiée** (« lue ») : tous les points clés sont confirmés par une page officielle lue en entier.
- **Confirmée par recherche** : points clés confirmés par une page lue ou un résumé de recherche ; certains points restent « à confirmer » (voir la ligne `# À confirmer:` du frontmatter).
- **À vérifier** : pas encore contrôlée sur une source officielle.
- **Méthode** / **Modèle** : contenu de travail (ateliers, messages types) qui n’affirme rien de technique propre à SAP.

Règle : une information absente d’une source n’est pas considérée comme fausse. Elle est conservée avec la mention « à confirmer » ; seule une source qui la contredit explicitement la fait corriger. Le journal [docs/journal-verification.md](docs/journal-verification.md) donne, lot par lot, les sources lues, les corrections et les points non confirmés.

## Utiliser l’application

Version en ligne : https://vibekhanaj-byte.github.io/grc-pocket/

Sur téléphone, ouvrez l’adresse puis « Ajouter à l’écran d’accueil ». Après la première visite, tout fonctionne hors ligne.

## Développer

Prérequis : Node.js 22.

```bash
npm ci
npm run dev        # serveur de développement
npm run validate   # contrôle du contenu (structure, liens, codes, données réelles)
npm test           # tests unitaires
npm run build      # validate + contenu + vérification de types + build
npm run preview    # sert le build pour tester la PWA
```

Le contenu est écrit en Markdown dans `content/<mode>/<domaine>/<id>.md`. `npm run content` le compile en `src/generated/content.json` (ignoré par git). Les données de référence (t-codes, objets, tables, paramètres, ACTVT, arbres, checklists, SoD, quiz, lexique, équivalences) sont dans `content/data/*.json`.

Le déploiement GitHub Pages utilise `BASE_PATH=/grc-pocket/` ; voir `scripts/deploy-pages.mjs`. Le workflow GitHub Actions prêt à l’emploi est dans `docs/deploy-workflow.yml` (à déplacer dans `.github/workflows/` avec un jeton qui possède la portée `workflow`).

## Contribuer

Voir [CONTRIBUTING.md](CONTRIBUTING.md).
