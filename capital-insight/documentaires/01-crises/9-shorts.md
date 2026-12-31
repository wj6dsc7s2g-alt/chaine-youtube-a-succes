# 9. Cinq Shorts (1080 × 1920)

Vidéos prêtes dans [`shorts/`](shorts/). Sous-titres déjà incrustés, textes placés hors des boutons YouTube.

## Publier

1. Publiez d'abord le documentaire.
2. Ensuite, un Short tous les deux jours, dans cet ordre : 3, 1, 4, 2, 5. C'est mon choix éditorial : le plus concret d'abord.
3. Dans YouTube Studio, champ **« Vidéo similaire »** : choisissez le documentaire. C'est ce lien qui y mène les spectateurs.
4. Répondez avec exactitude à la question sur les contenus synthétiques : la voix est artificielle, c'est écrit à l'écran.

## 1. En 1929, 10 $ achetaient 100 $ d'actions

Fichier : `shorts/short-1-levier.mp4` (34 s)

```
En 1929, 10 $ achetaient 100 $ d'actions

Acheter à crédit double les gains. Mais une baisse de 10 % suffit à tout effacer.
Le documentaire complet est sur la chaîne.

Sources : Federal Reserve History ; R. Shiller ; L. Zingales (FCIC).
Voix de synthèse. Contenu éducatif, pas un conseil en investissement.

#Shorts #Finance #Économie
```

> En 1929, avec 10 $, on pouvait souvent acheter 100 $ d'actions. Les 90 autres étaient empruntés. Si l'action gagnait 10 %, vous doubliez votre mise. Magique. Mais si elle perdait 10 %, vous aviez tout perdu. Pas 10 %. Tout. Alors, quand les prix ont baissé, il a fallu vendre. Et chaque vente a fait baisser les prix un peu plus. Ce n'est pas seulement la chute qui ruine. C'est la dette derrière la chute. Et ce mécanisme est revenu en 2008. Le documentaire complet est sur la chaîne.

## 2. Le pire jour de la Bourse n'a pas provoqué de crise

Fichier : `shorts/short-2-1987.mp4` (34 s)

```
Le pire jour de la Bourse n'a pas provoqué de crise

Le 19 octobre 1987, le Dow Jones perd 22,6 % en une séance. Et pourtant, pas de récession.
Le documentaire complet est sur la chaîne.

Sources : Federal Reserve History ; FDIC ; R. Shiller. Photos : Associated Press et National Archives, domaine public.
Voix de synthèse. Contenu éducatif, pas un conseil en investissement.

#Shorts #Finance #Économie
```

> −22,6 %. En un seul jour. C'est la pire séance de l'histoire du Dow Jones, et ce n'est pas 1929. C'est le 19 octobre 1987. On s'attend à une catastrophe. Et pourtant, pas de récession. Pas de crise bancaire. Moins de deux ans plus tard, la Bourse avait dépassé son sommet. Alors, pourquoi 1929 a tout emporté, et pas 1987 ? Parce qu'un krach fait des perdants. Mais une crise commence quand les banques tombent. La démonstration complète est sur la chaîne.

## 3. 42 milliards retirés en un seul jour

Fichier : `shorts/short-3-telephone.mp4` (31 s)

```
42 milliards retirés en un seul jour

En 1931, il fallait faire la queue devant sa banque. En 2023, un téléphone suffit.
Le documentaire complet est sur la chaîne.

Sources : FDIC, mars 2023 ; FGDR. Photo : National Archives, domaine public.
Voix de synthèse. Contenu éducatif, pas un conseil en investissement.

#Shorts #Finance #Économie
```

> En 1931, pour vider sa banque, il fallait faire la queue. En 2023, il suffit d'un téléphone. Le 9 mars 2023, les clients de la Silicon Valley Bank ont retiré 42 milliards $. En une seule journée. Le lendemain, la banque était fermée. Près d'un siècle plus tard, la peur est la même. Sa vitesse, non. En France, vos dépôts sont garantis jusqu'à 100 000 €, par client et par établissement. Le saviez-vous ? L'histoire complète est sur la chaîne.

## 4. 1929 et 2007 : regardez ces deux courbes

Fichier : `shorts/short-4-courbes.mp4` (30 s)

```
1929 et 2007 : regardez ces deux courbes

Dix-sept mois après le sommet, elles sont presque au même niveau. Puis tout bascule.
Le documentaire complet est sur la chaîne.

Sources : R. Shiller ; Réserve fédérale via FRED ; FDIC.
Voix de synthèse. Contenu éducatif, pas un conseil en investissement.

#Shorts #Finance #Économie
```

> Regardez bien ces deux courbes. En orange, la Bourse après le sommet de 1929. En vert, après celui de 2007. Un an et demi plus tard, elles sont presque au même niveau. Et puis, tout bascule. L'une continue de s'enfoncer. L'autre remonte. L'une des raisons ? En quatre mois, la banque centrale américaine a plus que doublé son bilan. Dans les années trente, elle n'avait pas assez soutenu les banques. Mais ce sauvetage a un prix, et il fait encore débat. Lequel ? C'est dans le documentaire.

## 5. Le moment le plus dangereux d'une crise

Fichier : `shorts/short-5-calme.mp4` (33 s)

```
Le moment le plus dangereux d'une crise

Ce n'est pas la panique. C'est le calme qui la précède.
Le documentaire complet est sur la chaîne.

Sources : H. Minsky (1992) ; C. Kindleberger ; Greenwood, Hanson, Shleifer, Sørensen (2022).
Voix de synthèse. Contenu éducatif, pas un conseil en investissement.

#Shorts #Finance #Économie
```

> Le moment le plus dangereux d'une crise financière n'est pas la panique. C'est le calme. Quand tout va bien, le risque semble avoir disparu. Alors, on emprunte. Les prix montent. Et comme les prix montent, on emprunte encore. L'économiste Hyman Minsky a défendu cette idée : la stabilité finit par fabriquer l'instabilité. Une étude de 2022 mesure ce danger. Quand le crédit et les prix s'emballent ensemble, le risque de crise dans les trois ans passe d'environ 7 à 40 %. Un signal. Pas une date. Le cycle complet est sur la chaîne.

## Modifier un Short

Les textes sont dans `shorts/shorts.json`. Après une modification : `python outils/shorts.py documentaires/01-crises <dossier_supertonic> <dossier_travail>`, puis rendu de la composition `short-…` dans le studio. Les visuels sont dans `studio/src/court.tsx`.
