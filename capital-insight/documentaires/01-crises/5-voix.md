# 5. Voix off : recommandation et réglages

**Voix retenue : Supertonic 3, voix masculine n° 9.** Grave (environ 99 Hz), native en français, 44,1 kHz, gratuite et exécutée localement.

| Critère | Supertonic 3 (retenue) | Kokoro (écartée) |
|---|---|---|
| Netteté, contrôlée par reconnaissance vocale | Presque toutes les phrases reconnues mot pour mot | « Dow Jones » et « aléa moral » mal compris |
| Licence | OpenRAIL-M : usage commercial gratuit, **obligation de signaler la voix de synthèse** | Apache 2.0 |
| Prix | 0 € | 0 € |

La mention figure à l'écran de fin et dans la description. Ne la retirez pas. Le texte de la licence est dans `sources/`.

**Réglages** (`outils/voix.py`) : vitesse 1,05 pour le récit, 0,98 pour l'accroche, les idées clés et la conclusion. Chaque phrase est enregistrée jusqu'à quatre fois ; la prise la plus intelligible est gardée.

**Écriture pour la voix :** nombres en toutes lettres, phrases courtes, une idée par phrase, point plutôt que virgule avant une révélation.

**Pour utiliser votre propre voix :** lisez `3-script.md`, enregistrez une phrase par fichier et remplacez les WAV de même nom. Tout le montage se recale. C'est la meilleure évolution possible de la chaîne : une voix humaine est plus chaleureuse, et moins exposée aux règles de YouTube sur les contenus produits en série.
