# Tyre Club Mobile Frontend

Frontend-only Tyre Club mobile app built from the referenced design system.

## Stack

- Vite
- React
- TypeScript
- Capacitor
- Tailwind CSS
- React Router
- React Hook Form + Zod
- TanStack Query
- Zustand
- Axios API client with mock mode

## Setup

```bash
npm install
npm run dev
npm run build
npx cap add ios
npx cap add android
npx cap sync
```

## Environment

The project includes `.env.development`, `.env.staging`, and `.env.production`.

```bash
VITE_API_BASE_URL=http://localhost:4000/api
VITE_USE_MOCK_API=true
VITE_APP_NAME=Tyre Club
VITE_ENVIRONMENT=development
```

Set `VITE_USE_MOCK_API=false` when the future Node/Express backend is ready.

## Architecture

Code is feature-based. Shared UI, hooks, services, API clients, auth helpers, types, and mock data live under `src/shared`.

Components do not call APIs directly. Screens compose components and call hooks. Hooks call services. Services call `apiClient` or mock data depending on environment.

## Routes

Public routes:

- `/splash`
- `/sign-in`
- `/sign-up`
- `/forgot-password`
- `/reset-password`
- `/verify-email`

Protected routes:

- `/home`
- `/vehicles`
- `/vehicles/add`
- `/vehicles/:vehicleId`
- `/vehicles/:vehicleId/edit`
- `/vehicles/:vehicleId/checks/:checkId`
- `/health`
- `/trips`
- `/trips/plan`
- `/trips/:tripId`
- `/trips/:tripId/active`
- `/trips/:tripId/edit`
- `/deals`
- `/deals/credit`
- `/deals/maz`
- `/deals/buy-tyres`
- `/tyre-club`
- `/tyre-club/branches`
- `/tyre-club/products`
- `/tyre-club/help`
- `/profile`
- `/profile/notifications`
- `/profile/settings`

## Deep Links

The Capacitor app listens for:

- `tyreclub://vehicle/:id`
- `tyreclub://vehicle/:id/check/:checkId`
- `tyreclub://trip/:id`
- `tyreclub://deal/:id`
- `tyreclub://deals/:dealId`
- `tyreclub://branch/:id/map`

## Quality Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```
