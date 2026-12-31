# Bibliothèque de modèles

Aperçu en mouvement : `exports/demonstration-des-modeles.mp4`. Chaque modèle existe aussi en MP4 et en PNG dans `exports/`.

## Quel modèle pour quelle idée ?

| Besoin | Modèle (`"t"`) | Exemple |
|---|---|---|
| Logo, fin | `Intro`, `Outro` | 01, 02 |
| Nouvelle partie | `Chapter` | 03 |
| Phrase clé, citation | `Key`, `Quote` | 04, 05 |
| Statistique, trois chiffres | `Stat`, `Trio` | 06, 07 |
| Bourse, indice, inflation, dette, taux | `Line` | 10, 11, 15, 16, 17 |
| Comparer des montants | `Bars`, `Wealth` | 12, 18 |
| Répartition | `Pie` (5 parts maximum) | 13 |
| Deux périodes superposées | `Overlay` | 14 |
| Frise, carte avec flux | `Timeline`, `Map` | 19, 20 |
| Entreprise, personnalité | `Card` | 30, 31 |
| Ouverture de crise | `Crisis` | 32 |
| Mécanisme, boucle, cycle | `Flow`, `Loop`, `Cycle` | 33, 34, 35 |
| Deux investissements | `Line` à deux séries, `Compare` | 36, 37 |
| Points à retenir | `Lessons` | 38 |
| Archive, deux époques | `Photo`, `Split` | 39 |
| Prospérité, modernisation | `City` | 40 |

## Changer les données

Tout se trouve dans `studio/src/catalogue.json`. Une courbe accepte vos propres points :

```json
{"id":"10-ma-courbe","t":"Line","d":7,
 "p":{"title":"Mon titre","unit":"Mon unité","series":[{"d":[["2020-01",100],["2021-01",112],["2022-01",97]]}]},
 "s":"Source : organisme, année"}
```

ou une série réelle déjà présente dans `studio/src/data/series.json` : `sp` (S&P Composite), `pe` (ratio de Shiller), `ff` (taux de la Fed), `cs` (logement américain), `debt` (dette immobilière), `hicp` (prix en zone euro), `un` (chômage américain), `tdsp` (service de la dette), `walcl` (bilan de la Fed). Pour les actualiser : `python outils/actualiser_donnees.py`.

- `"from"` et `"to"` choisissent la période ; `"c"` la couleur : `green`, `red`, `amber`, `grey`.
- `"demo": true` affiche « DONNÉES FICTIVES ». Obligatoire pour tout exemple inventé.
- `*mot*` met un mot en valeur dans un titre.

## Créer un nouveau documentaire

1. Copiez `documentaires/01-crises` en `documentaires/02-sujet`.
2. Écrivez `film.json` : une scène par ligne, avec le modèle (`t`), les données (`p`), la source (`s`) et la narration (`l`).
3. Voix : `python outils/voix.py …` (ou vos propres enregistrements).
4. Calage, musique, sous-titres : `python outils/montage.py …`
5. Script et storyboard : `python outils/documents.py documentaires/02-sujet`
6. Ajoutez le film dans `studio/src/Root.tsx`, sur le modèle du premier.

Le plus simple reste de me demander l'épisode suivant dans cette conversation : je suis cette même méthode.

## Réglages par scène dans `film.json`

`lent` : voix plus posée. `pause` : silence ajouté, en secondes. `fort` : tension de la musique, de 0 à 1. `choc` : impact sonore (numéro de phrase, ou `+`). `chap` : titre du chapitre YouTube, pour l'accroche, la promesse (`p1`) et la conclusion (`z1`).

## Modèles ajoutés avec les films 2 et 3 (`studio/src/monnaie.tsx`)

`Compte`, `Etages`, `Bilan`, `Achat`, `Billet`, `Deux`, `Plages`, `Nuee`. Leurs paramètres se lisent dans les `film.json` des deux films.

Déclarez chaque nouveau film dans `studio/src/Root.tsx` (deux imports, une entrée dans la liste).
