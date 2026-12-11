# Éclats Élémentaires

Jeu de cartes original sur téléphone, contre des bots (facile, normal, difficile).
Le jeu s'installe sur l'écran d'accueil du téléphone comme une appli (PWA) et marche hors connexion.

## Ce qu'il y a dans le dépôt

| Dossier / fichier | À quoi ça sert |
|---|---|
| `src/engine.js` | Le moteur : règles, cartes et bots (sans affichage). |
| `src/ui.html` | L'interface du jeu. La ligne `/*ENGINE*/` est remplacée par le moteur au moment du build. |
| `docs/` | **Le site prêt à mettre en ligne** : `index.html` (jeu complet), `manifest.webmanifest`, `sw.js` (hors connexion), `icons/`. |
| `build.mjs` | Reconstruit `docs/index.html` à partir de `src/`. |
| `netlify.toml`, `docs/_headers` | Réglages pour Netlify et Cloudflare Pages. |

## Mettre à jour le jeu

1. Modifier `src/engine.js` ou `src/ui.html`.
2. Lancer `node build.mjs` (il faut Node.js 18 ou plus).
3. Committer `src/` **et** `docs/`. L'hébergeur publie le dossier `docs/` tel quel, sans étape de build.

Le build change aussi la version du cache dans `docs/sw.js`, ce qui fait que les téléphones récupèrent la nouvelle version.

## Héberger (GitHub Pages)

Le dépôt est public, le site est publié par GitHub Pages depuis le dossier `docs/` :
Settings → Pages → Source « Deploy from a branch » → branche `main`, dossier `/docs` → Save.
Adresse : https://blakpsykozz27.github.io/Jeu-de-carte-/

Le dossier `docs/` marche aussi tel quel sur Netlify ou Cloudflare Pages (dossier à publier : `docs`, sans build).

## Installer sur le téléphone

- **Android (Chrome)** : ouvrir l'adresse du site, menu ⋮ puis « Ajouter à l'écran d'accueil » / « Installer l'application ».
- **iPhone (Safari)** : ouvrir l'adresse, bouton Partager puis « Sur l'écran d'accueil ».

L'installation ne marche que sur une adresse en `https://`, ce que Netlify et Cloudflare donnent automatiquement.

## Appli Android

L'appli est faite avec [Capacitor](https://capacitorjs.com) à partir du dossier `docs/`
(icônes et écran de démarrage dans `assets/`).
À chaque envoi, GitHub Actions compile l'APK, le signe et le publie ici :
https://github.com/blakpsykozz27/Jeu-de-carte-/releases/download/appli/eclats-elementaires.apk

La clé de signature est créée une seule fois puis gardée dans le cache GitHub Actions, pour que
chaque nouvelle version s'installe par-dessus l'ancienne. Si le cache est vidé (plus de 7 jours
sans compilation), une nouvelle clé est créée et il faut désinstaller l'appli une fois.
Pour une clé définitive (indispensable avant le Play Store), il faudra la mettre en secret GitHub.
