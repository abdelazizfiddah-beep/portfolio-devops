# Contribuer

## Branches

- `main` : production, protégée, déployée automatiquement.
- `develop` : intégration.
- `feature/<sujet>` et `fix/<sujet>` : une branche par changement, créée depuis `develop`.

## Commits

Format Conventional Commits, un commit par changement logique.

- `feat:` nouvelle fonctionnalité ou section
- `fix:` correction
- `docs:` documentation
- `chore:` outillage, dépendances
- `ci:` workflows

Exemple : `feat: add case study for discovery agent`

## Avant d'ouvrir une pull request

```bash
npm run lint
npm run format:check
npm run check
npm run build
```

Ces contrôles tournent aussi en CI. Une PR rouge ne se fusionne pas.

## Règles

- Jamais de secret, clé ou donnée personnelle dans le code.
- Pas de chiffre ni de référence client non vérifiable dans le contenu.
- Pas de script ni de style inline : la CSP les bloque.
