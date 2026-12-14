# BestCall — site vitrine

Nouvelle version du site [bestcall.pt](https://bestcall.pt), en 5 langues (FR, PT, EN, ES, DE) : 9 pages par langue.

Les textes ont été réécrits en décembre 2026 à partir des vidéos de Marta (voir les documents « memoire-site » du projet Claude). Le français est la référence ; le portugais reprend au plus près les mots de Marta.

## Stack

- [Astro](https://astro.build) 5 : site statique, rapide, sans base de données
- CSS maison (`src/styles/global.css`), polices hébergées localement (Manrope, Inter, Caveat)
- Formulaires (devis, candidature avec CV) : Netlify Forms
- Hébergement prévu : Netlify (déploiement automatique à chaque push sur `main`)

## Modifier les textes

Tous les textes sont dans `src/i18n/` : un fichier par langue (`fr.ts`, `pt.ts`, `en.ts`, `es.ts`, `de.ts`).
Le code des pages ne contient aucun texte. Modifier une phrase = modifier ce fichier, rien d'autre.

Dans les textes, `{services}`, `{about}`, `{method}`, `{why}`, `{compare}`, `{jobs}`, `{quote}`, `{legal}` deviennent
automatiquement le lien vers la bonne page dans la bonne langue.

## Structure

```
public/            images, logos, favicon
src/i18n/          textes par langue + adresses des pages (routes.ts)
src/components/    en-tête, pied de page, FAQ, formulaires, icônes, drapeaux
src/views/         une vue par page (Home, Services, About, Method, Why, Compare, Jobs, Quote, Legal)
src/pages/         une route qui génère les 45 pages + sitemap.xml
src/styles/        design (couleurs, typo, mise en page)
```

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère le site dans dist/
```

## Mise en ligne (Netlify)

1. Netlify → Add new site → Import from GitHub → choisir ce repo (réglages lus dans `netlify.toml`).
2. Activer la détection des formulaires (Forms) et ajouter une notification e-mail vers contacto@bestcall.pt.
3. Brancher le domaine bestcall.pt.
4. Mettre à jour l'hébergeur dans les mentions légales (actuellement GANDI).

## Photo de Marta

Déposer une photo portrait (format 4:5, environ 800 × 1000 px) sous `public/images/marta.jpg` :
elle remplace automatiquement le monogramme « MA » sur l'accueil et la page Qui sommes-nous.

## À faire

- Photo de Marta (`public/images/marta.jpg`) et vraies photos de l'équipe, avec leur accord (les images actuelles sont provisoires)
- Validation des textes par Marta, en les lisant à voix haute
- Accord de Wengo pour les chiffres publiés (2 conseillers il y a trois ans, 3 langues aujourd'hui)
- Mentions légales : nouvel hébergeur après la mise en ligne
