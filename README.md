# portfolio-devops

[![CI](https://github.com/abdelazizfiddah-beep/portfolio-devops/actions/workflows/ci.yml/badge.svg)](https://github.com/abdelazizfiddah-beep/portfolio-devops/actions/workflows/ci.yml)
[![Deploy](https://github.com/abdelazizfiddah-beep/portfolio-devops/actions/workflows/deploy.yml/badge.svg)](https://github.com/abdelazizfiddah-beep/portfolio-devops/actions/workflows/deploy.yml)
![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![Licence](https://img.shields.io/badge/licence-MIT-blue)

Portfolio one-page d'Abdelazize Fiddah, freelance DevOps et automatisation IA pour TPE/PME en France et en Algérie.

Le dépôt est traité comme un projet client : intégration continue, déploiement automatique, audit des dépendances, en-têtes de sécurité versionnés.

## Résultats mesurés

| Contrôle                            | Résultat                                                          |
| ----------------------------------- | ----------------------------------------------------------------- |
| Lighthouse (local, `astro preview`) | 100 performance, 100 accessibilité, 100 bonnes pratiques, 100 SEO |
| Lint, types, format, build          | Bloquants en CI                                                   |
| `npm audit --audit-level=high`      | Bloquant en CI                                                    |
| Scripts et styles inline            | Aucun, ce qui permet une CSP sans `unsafe-inline`                 |

## Stack

- Astro (génération statique, zéro JavaScript inutile)
- Tailwind CSS 4 via le plugin Vite
- TypeScript en mode `strictest`
- Content Collections avec validation Zod pour les études de cas
- Police Inter auto-hébergée (`@fontsource-variable/inter`), aucune requête vers un tiers
- ESLint (flat config) et Prettier

## Installation

Prérequis : Node.js 22.12 ou plus récent.

```bash
git clone https://github.com/abdelazizfiddah-beep/portfolio-devops.git
cd portfolio-devops
npm ci
cp .env.example .env
npm run dev
```

Le site est servi sur `http://localhost:4321`.

## Commandes

| Commande                          | Rôle                                       |
| --------------------------------- | ------------------------------------------ |
| `npm run dev`                     | Serveur de développement                   |
| `npm run build`                   | Build de production dans `dist/`           |
| `npm run preview`                 | Sert le build localement                   |
| `npm run lint`                    | ESLint                                     |
| `npm run check`                   | Vérification des types Astro et TypeScript |
| `npm run format` / `format:check` | Prettier                                   |

## Variables d'environnement

Voir `.env.example`. Aucune n'est secrète : toutes sont préfixées `PUBLIC_` et visibles dans le HTML final.

| Variable                                   | Usage                                                                            |
| ------------------------------------------ | -------------------------------------------------------------------------------- |
| `PUBLIC_SITE_URL`                          | URL canonique, sitemap, Open Graph                                               |
| `PUBLIC_CONTACT_EMAIL`                     | Adresse affichée sur le site                                                     |
| `PUBLIC_WEB3FORMS_KEY`                     | Clé publique Web3Forms. Sans elle, le formulaire est remplacé par un lien e-mail |
| `PUBLIC_GITHUB_URL`, `PUBLIC_LINKEDIN_URL` | Liens des réseaux                                                                |

La clé Web3Forms est publique par conception. Elle est liée à l'adresse e-mail de destination, que vous configurez dans votre compte Web3Forms.

## Modifier le contenu

- Services : `src/data/services.ts`
- Parcours : `src/data/timeline.ts`
- Stack : `src/data/stack.ts`
- Études de cas : un fichier Markdown par projet dans `src/content/projects/` (le schéma est dans `src/content.config.ts`)
- Mentions légales : `src/data/legal.ts`

## Déploiement

Hébergement sur Vercel, déploiement par GitHub Actions (`.github/workflows/deploy.yml`) à chaque merge sur `main`.

1. Créer un projet sur Vercel et le lier au dépôt (`npx vercel link` en local, qui génère `.vercel/project.json`).
2. Dans GitHub, `Settings > Secrets and variables > Actions`, ajouter : `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
3. Dans Vercel, `Settings > Environment Variables`, renseigner les variables `PUBLIC_*`.
4. Pousser sur `main`.

## Sécurité

- En-têtes dans `vercel.json` : CSP stricte (`script-src 'self'`, `style-src 'self'`), `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS.
- Aucun secret dans le dépôt. Les tokens de déploiement vivent dans les GitHub Secrets.
- Dependabot met à jour les dépendances npm et les actions GitHub.
- Politique de signalement : voir `SECURITY.md`.
- Vérifier les en-têtes après déploiement : `curl -sI https://VOTRE-SITE.vercel.app`.

## Protection de la branche main

À configurer dans `Settings > Branches > Add branch protection rule` sur `main` :

- Require a pull request before merging
- Require status checks to pass : `quality` (job du workflow CI)
- Require branches to be up to date before merging
- Do not allow bypassing the above settings

Flux de travail : `feature/*` vers `develop`, puis `develop` vers `main` par pull request. Voir `CONTRIBUTING.md`.

## Accessibilité

Contrastes vérifiés (texte courant et liens sur fond sombre), navigation clavier complète, lien d'évitement, focus visible, menu mobile sans JavaScript, animations désactivées si `prefers-reduced-motion`.

## Licence

MIT. Voir `LICENSE`.
