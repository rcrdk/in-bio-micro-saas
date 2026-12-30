# in-bio-micro-saas

Boilerplate for a micro SaaS where users create a shareable profile page.

Project context is in `.claude/rules/project.md`. Shared rules are in `.claude/rules/rcrdk/`.

## Commands

```bash
pnpm dev            # Dev server. Deletes .next first
pnpm test:ts        # Typecheck
pnpm lint           # ESLint
pnpm lint:fix       # ESLint, changes files
pnpm format:check   # Prettier
pnpm build          # Production build. Needs the environment variables
```

There are no automated tests.

## Structure

- `src/app/(pages)`: routes and their components
- `src/app/actions`: server actions
- `src/app/api`: Auth.js and Stripe routes
- `src/http`: Firestore, Storage, and Stripe access
- `src/schemas`: Zod schemas for forms
- `src/lib`: clients and configuration
- `src/components`: shared components

## Docs

- [README.md](README.md): features and how to set up each external service
