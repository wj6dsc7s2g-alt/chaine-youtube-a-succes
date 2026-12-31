# Capital Insight : identité et charte

## 1. Analyse de la direction proposée

**Ce qui est juste et conservé :** le bleu nuit, l'émeraude, le blanc cassé, Montserrat et Inter. L'ensemble est sobre, contrasté et lisible sur téléphone.

**Points faibles, et décisions prises :**

| Faiblesse | Décision |
|---|---|
| Une seule couleur d'accent : impossible de montrer une perte sans contredire le vert | Ajout du **rouge corail `#FF6257`** (pertes, crises) et de l'**ambre `#F0B752`** (alerte, passé) |
| Rouge et vert se confondent chez les daltoniens | Jamais la couleur seule : toujours un signe, une flèche ou une étiquette avec elle |
| Bleu nuit + émeraude est un code très courant dans la finance | L'identité repose sur une **forme**, la barre, et non sur la couleur |
| Fond uni : plat sur 10 minutes | Deux surfaces (`#17232E`, `#243442`), halo lent, lignes horizontales à 5 % |
| Montserrat ExtraBold est large et fatigue vite | Réservée aux titres et phrases clés, serrée (−2,2 %) |
| Gris acier trop faible pour du petit texte | Texte secondaire en `#B4BFCA` ; l'acier reste pour les axes |
| Archives d'époques différentes : effet patchwork | Traitement unique : noir et blanc, teinte nuit, légende datée |
| Aucun logo fourni | **Sigle créé** : un C ouvert, et le I qui s'élève dans son ouverture |

## 2. L'idée : la barre

Le I du logo est une barre de graphique qui monte. Elle revient partout : transition, filet de titre, barre de source, séparation d'écran. C'est elle qui rend une image reconnaissable même sans le logo.

## 3. Couleurs

| Nom | Code | Usage |
|---|---|---|
| Bleu nuit | `#101820` | Fond |
| Nuit 2 / Nuit 3 | `#17232E` / `#243442` | Blocs / grilles et filets |
| Émeraude | `#19C994` | Marque, hausse, élément à regarder |
| Corail | `#FF6257` | Baisse, perte, crise |
| Ambre | `#F0B752` | Alerte, période ancienne, données fictives |
| Blanc cassé | `#F4F6F8` | Texte principal, chiffres |
| Texte 2 / Acier | `#B4BFCA` / `#8795A5` | Texte secondaire / axes, valeurs non retenues |

**Règle d'or :** une seule couleur vive par écran, sauf comparaison. Le reste est en acier.

## 4. Typographie (image 1920 × 1080)

| Rôle | Police | Taille |
|---|---|---|
| Phrase clé, titre de partie | Montserrat ExtraBold | 92 à 136 |
| Titre de graphique | Montserrat ExtraBold | 58 |
| Chiffre géant | Inter Bold, chiffres à largeur fixe | 128 à 330 |
| Texte courant | Inter Medium / SemiBold | 30 à 44 |
| Axes, source | Inter Medium | 23 à 28 |

Rien sous 23 px. Pas de texte entièrement en capitales, sauf logo et miniatures.

## 5. Composition

- Marge de sécurité : **120 px** à gauche et à droite.
- Titre en haut à gauche (92 px), source en bas à gauche (44 px).
- Une idée par écran. Dix mots au maximum hors légendes.
- Le dernier point d'une courbe et la valeur importante sont toujours visibles.

## 6. Animation

- Une seule courbe de vitesse : départ vif, arrivée douce `(0.16, 1, 0.3, 1)`.
- Apparition 0,8 s ; compteur 1,3 à 2,2 s ; tracé de courbe 2 à 4 s ; fondu 0,35 s.
- Le **volet émeraude** est réservé aux changements de partie. S'il sert partout, il ne signifie plus rien.
- Jamais de rebond, de rotation décorative ni de tremblement.
- Chaque animation répond à un mot de la voix.

## 7. Chiffres et sources

- Chaque chiffre affiché porte sa source à l'écran.
- Un exemple inventé affiche obligatoirement « EXEMPLE : DONNÉES FICTIVES » (`"demo": true`).
- Une échelle qui ne part pas de zéro est réservée aux courbes, jamais aux barres.
- « ≈ » devant tout arrondi. Format français : `1 250 Md€`, `22,6 %`, `−13 %`.

## 8. Miniatures

Trois modèles : **Duel**, **Courbes**, **Ironie**. Quatre mots au maximum, un visuel central, sigle en haut à gauche. Rien d'important en bas à droite : YouTube y affiche la durée.
