# Portfolio — React + TypeScript

Version React native du portfolio de Julio ZOUNGLA, migrée depuis le projet HTML/TailwindCSS/JavaScript.

## Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS v4 + DaisyUI (thème `portfolio`)
- GSAP + ScrollTrigger
- Font Awesome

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
- `src/data/data.ts` : textes, liens, images, projets, tarifs, FAQ, coordonnées et réseaux sociaux.
- `src/components/layout` : header, navigation mobile et bouton retour en haut.
- `src/components/sections` : composants React indépendants pour chaque section.
- `src/hooks/usePortfolioInteractions.ts` : animations GSAP et navigation active.
- `src/styles/index.css` : styles visuels du projet et thème DaisyUI.

## Modifier les contenus
Modifie les constantes dans `src/data/data.ts`. Les composants importent les données et affichent les collections avec `map()`. Le numéro WhatsApp et l'adresse e-mail sont dans `contactData`.

## Images
Les visuels sont temporairement servis depuis le dépôt source public `portofolio-template` avec GitHub Raw. Le dépôt source est conservé intact. Pour rendre ce dépôt totalement autonome, copie les images dans `public/assets` puis remplace les URL dans `src/data/data.ts`.
