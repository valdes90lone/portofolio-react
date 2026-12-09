# Portofolio React

Version React + TypeScript du portfolio initial, construite avec Vite, Tailwind CSS v4, DaisyUI, GSAP, Swiper et Font Awesome.

## Démarrage

```bash
npm install
npm run dev
```

## Vérifications

```bash
npm run typecheck
npm run build
```

## Organisation

- `src/components/layout` : éléments de mise en page.
- `src/components/sections` : composants React des sections.
- `src/content/portfolio.html` : contenu HTML historique conservé comme source de migration afin de ne perdre aucun texte, lien ou attribut pendant la conversion. Il est rendu en éléments React par `html-react-parser`.
- `src/content/PortfolioMarkup.tsx` : associe chaque section à son composant dédié.
- `src/hooks/usePortfolioInteractions.ts` : navigation mobile, carrousels Swiper, formulaire WhatsApp, scroll-to-top et animations GSAP.
- `src/styles/index.css` : feuille de style historique adaptée à Tailwind v4 et au thème DaisyUI.

## Thème DaisyUI

Le thème `portfolio` est défini dans `src/styles/index.css`. Les couleurs principales sont centralisées dans le bloc `@plugin "daisyui/theme"`.

## Contenus et configuration

Les textes, liens et tarifs sont conservés depuis le portfolio HTML initial. Les coordonnées du formulaire sont configurées dans `src/hooks/usePortfolioInteractions.ts`.

## Note de migration

Le balisage de chaque section est rendu à travers un composant React nommé, mais le HTML d'origine est conservé dans un fichier de contenu pendant cette première migration pour préserver fidèlement l'ensemble des sections et détails. Les composants peuvent ensuite être extraits progressivement en JSX typé, sans changer le design.


## Images
Les images d'origine sont actuellement référencées depuis le dépôt source public (`portofolio-template`) pour éviter toute perte d'asset pendant cette migration. Pour rendre le projet autonome, télécharge les images du dossier `public/assets` du dépôt source dans le même chemin du nouveau dépôt, puis remplace les URL `raw.githubusercontent.com` par `/assets/` dans `src/content/portfolio.html`.
