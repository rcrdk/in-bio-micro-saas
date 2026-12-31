# Project: in-bio-micro-saas

## Purpose

Public boilerplate for a micro SaaS where users create a shareable profile page with links and projects. It started as a Rocketseat study project and is meant to be reused.

## Stack

- **Language**: TypeScript
- **Framework**: Next.js 16 (App Router), React 19
- **Database**: Firebase Firestore, with images in Firebase Storage
- **Sign-in**: Auth.js 5 (beta) with Google
- **Payments**: Stripe subscriptions and one-time payments, confirmed by webhook
- **E-mail and analytics**: Resend, Mixpanel, Google Analytics, Google Tag Manager
- **Styling**: Tailwind CSS 4, Radix UI
- **Tests**: Vitest, in Node.js. Specs are in `__tests__/` and shared mocks in `src/mocks/`
- **GitHub account**: `rcrdk`

## Architecture

- `src/app/(pages)/` has the routes, each with its own `components/`.
- Forms call server actions in `src/app/actions/`. An action validates with a schema from `src/schemas/`, checks the session, calls `src/http/`, then revalidates cache tags.
- `src/http/` reads and writes Firestore, Storage, and Stripe.
- Every slug and project id from outside must pass `src/schemas/page-slug.ts` or `src/schemas/project-id.ts`. A slash in a Firestore id points to another document.
- `src/utils/page-plan.ts` decides who has access and who can buy a plan. The webhook reads the subscription from Stripe instead of trusting the event.
- Cache Components is on. Request data, such as the session and search params, stays inside `<Suspense>`, except in pages that depend on it entirely: those export `instant = false`. Call `connection()` before reading the current time or causing a side effect. `notFound()` and `redirect()` at request time answer with status 200, because the response has already started.
- Reads use `'use cache: remote'` with tags such as `get-page-by-slug-<slug>`. A write must revalidate the tags it affects.

## Conventions

- Interface texts, routes, and messages are in Brazilian Portuguese. Action messages are in `src/utils/actions-messages.ts`.
- Prettier uses single quotes, no semicolons, trailing commas, and 120 columns.
- Environment variables are declared in `src/lib/env.ts`. Update `.env.example` in the same change.

## Domain terms

- **Page**: a user's public profile. Its slug is the Firestore document id and the URL `/in/<slug>`.
- **Project**: an item shown on a page, stored under that page.
- **Plan**: monthly subscription (`isPaid`) or annual one-time payment of 12 months (`annualPlanEndsAt`).
- **Trial**: free period after a page is created. When it ends without payment, only the owner can reach the page.

## Quality mode

**Strict** (inferred): it handles sign-in, payments, uploads, and personal data, and others copy it.

## Security review

Default.

## Local services

- **Services**: only the web app. Firebase and Stripe are remote
- **Ports**: 3000
- **Start**: `pnpm dev`
- **Stripe events**: `stripe listen --forward-to localhost:3000/api/stripe/webhook`
- **Check**: http://localhost:3000

## Verification

- **Staging**: unknown
- **Logs and metrics**: unknown
- **Claude must not access**: `.env` files, Firebase and Stripe keys, real user data
