# TaskFlow — Landing Page Next.js

Landing page fictive d'une app de gestion de tâches, construite avec Next.js 16 et Tailwind CSS.

## Technologies

- **Next.js 16** — App Router, SSR, ISR
- **Tailwind CSS** — styles
- **SEO** — métadonnées, Open Graph, sitemap, robots.txt

## Pages

| Page | Description |
|------|-------------|
| `/` | Hero, features, témoignages, CTA |
| `/pricing` | 3 plans tarifaires |
| `/contact` | Formulaire de contact |
| `/blog` | Articles depuis blog-api en SSR |

## SEO mis en place

- Métadonnées par page (title, description, keywords)
- Open Graph et Twitter Cards
- Sitemap XML automatique
- Robots.txt
- SSR pour indexation optimale par Google

## Prérequis

Le projet [blog-api](https://github.com/stephane-1234/blog-api) doit tourner sur `http://localhost:3000` pour la page Blog.

## Installation

```bash
git clone https://github.com/stephane-1234/taskflow.git
cd taskflow
npm install
npm run dev -- --port 3001
```

Ouvre `http://localhost:3001`
