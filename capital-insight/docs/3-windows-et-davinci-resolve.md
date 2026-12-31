# Utilisation sous Windows et DaVinci Resolve (0 €)

## Le plus simple : utiliser les fichiers déjà prêts

Rien à installer, à part DaVinci Resolve (version gratuite).

| Dossier | Contenu | Usage |
|---|---|---|
| `exports/mp4/` | Un MP4 par modèle, 1080p, 30 i/s | Plein écran |
| `exports/transparents/` | MOV ProRes 4444 avec transparence | À poser **au-dessus** d'une vidéo |
| `exports/png/` | Image fixe de chaque modèle | Miniatures, articles, iPhone |
| `marque/` | Logos SVG et PNG, photo de profil, bannière | Chaîne YouTube, Canva |
| `miniatures/` | Trois miniatures 1280 × 720 | YouTube |

**Télécharger :** sur la page GitHub du dépôt, bouton vert **Code**, puis **Download ZIP**.

## Dans DaVinci Resolve

1. Nouveau projet, roue dentée en bas à droite : **1920 × 1080**, **30 images par seconde**. À régler avant d'importer : la cadence ne se change plus ensuite.
2. Page **Media** : glissez le dossier `exports`.
3. Page **Edit** : vidéo ou photo sur la piste V1.
4. Fichier transparent sur la piste **V2**. Si le fond paraît noir : clic droit sur le clip, **Clip Attributes**, **Alpha Mode : Straight**.
5. **Volet Capital Insight** : placez son milieu (0,6 s) exactement sur la coupe entre deux plans. L'écran est alors entièrement couvert.
6. Musique : clip à environ −25 dB sous la voix, puis vérifiez à l'oreille.
7. Page **Deliver** : préréglage **YouTube 1080p**, format MP4.

## Modifier les textes et les chiffres sur votre PC

1. Installez **Node.js LTS** depuis [nodejs.org](https://nodejs.org) (gratuit).
2. Dans le dossier `studio`, double-cliquez sur **`1-installer.bat`** (une seule fois).
3. Double-cliquez sur **`2-ouvrir-le-studio.bat`** : l'aperçu s'ouvre dans votre navigateur.
4. Modifiez `src/catalogue.json` avec le Bloc-notes : l'aperçu se met à jour.
5. Double-cliquez sur **`3-exporter.bat`** et tapez le nom du modèle : le MP4 ou le MOV transparent arrive dans `studio/out`.

La conversion en MP4 est donc incluse. L'export en 4K se fait avec la même commande et l'option `--scale=2`, au prix d'un calcul environ quatre fois plus long.

## Coûts et licences

| Outil | Prix | Condition |
|---|---|---|
| Remotion (moteur des animations) | 0 € | Gratuit pour une personne seule ou une structure de trois personnes au maximum. Au-delà : licence payante |
| DaVinci Resolve | 0 € | La version gratuite suffit |
| Montserrat, Inter | 0 € | Licence libre OFL, textes fournis |
| Voix Supertonic 3 | 0 € | Signaler la voix de synthèse |
| Musique et effets | 0 € | Générés par ce projet |

**Claude Pro :** les animations sont produites par du code écrit dans cette conversation. Aucune API payante ni crédit supplémentaire n'est nécessaire. Votre abonnement a des limites d'utilisation : un documentaire complet en consomme une part importante, prévoyez de l'étaler.

**iPhone :** utile pour relire les PNG, vérifier les miniatures en petite taille et publier avec YouTube Studio. L'export des vidéos se fait sur le PC ou ici.
