# Éclats Élémentaires

Jeu de cartes original sur téléphone, contre des bots (facile, normal, difficile).
Le jeu s'installe sur l'écran d'accueil du téléphone comme une appli (PWA) et marche hors connexion.

## Ce qu'il y a dans le dépôt

| Dossier / fichier | À quoi ça sert |
|---|---|
| `src/engine.js` | Le moteur : règles, cartes et bots (sans affichage). |
| `src/ui.html` | L'interface du jeu. La ligne `/*ENGINE*/` est remplacée par le moteur au moment du build. |
| `public/` | **Le site prêt à mettre en ligne** : `index.html` (jeu complet), `manifest.webmanifest`, `sw.js` (hors connexion), `icons/`. |
| `build.mjs` | Reconstruit `public/index.html` à partir de `src/`. |
| `netlify.toml`, `public/_headers` | Réglages pour Netlify et Cloudflare Pages. |

## Mettre à jour le jeu

1. Modifier `src/engine.js` ou `src/ui.html`.
2. Lancer `node build.mjs` (il faut Node.js 18 ou plus).
3. Committer `src/` **et** `public/`. L'hébergeur publie le dossier `public/` tel quel, sans étape de build.

Le build change aussi la version du cache dans `public/sw.js`, ce qui fait que les téléphones récupèrent la nouvelle version.

## Héberger

Le dépôt est privé, donc on passe par **Netlify** ou **Cloudflare Pages** (GitHub Pages demande un dépôt public ou un abonnement payant).

- Dossier à publier : `public`
- Commande de build : aucune (laisser vide)

## Installer sur le téléphone

- **Android (Chrome)** : ouvrir l'adresse du site, menu ⋮ puis « Ajouter à l'écran d'accueil » / « Installer l'application ».
- **iPhone (Safari)** : ouvrir l'adresse, bouton Partager puis « Sur l'écran d'accueil ».

L'installation ne marche que sur une adresse en `https://`, ce que Netlify et Cloudflare donnent automatiquement.
