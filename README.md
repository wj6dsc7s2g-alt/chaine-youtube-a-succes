# chaine-youtube-a-succes

Vidéos animées de finance personnelle en français (Léo et Nina).

- `video-01.mp4`, `miniature.png`, `sous-titres.srt` : vidéo 1 prête à publier
- `PUBLICATION.md` : titres, description, chapitres, prochains sujets
- `outils/` : script, voix off, mixage et aperçus
- `video/` : animation (Remotion)

## Refaire la vidéo

Modèles de voix : `kokoro-v1.0.onnx` et `voices-v1.0.bin`, à télécharger depuis
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0

```bash
pip install kokoro-onnx soundfile numpy
(cd video && npm install)
cd outils
python3 voix.py <dossier_modeles> <dossier_wavs> 0 1
python3 mix.py <dossier_wavs> ../video ../sous-titres.srt
cd ../video
npx remotion render Film ../video-01.mp4 --crf=19
npx remotion still Miniature ../miniature.png
```
