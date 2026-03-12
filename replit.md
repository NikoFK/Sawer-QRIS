# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── sedekah-seru/       # Gamified Charity Website (React + Vite)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## Artifacts

### `artifacts/sedekah-seru` — Sedekah Seru (Gamified Charity Website)

Frontend-only React + Vite app. A fun gamified charity/donation website.

**Features:**
- **Home page**: Gift grid (Sedekah Uang + Sedekah Barang), search/filter, sort buttons
- **Modals**: Confirm donation → QRIS payment (static placeholder) → Thank you with confetti
- **Game page**: 
  - Slot Machine (3 spinning reels with framer-motion)
  - Spin Wheel (SVG wheel of fortune, 12 segments)
- **Design**: Dark gaming UI with glassmorphism, neon glow, Framer Motion animations
- **QRIS**: Static placeholder at `public/qris.png` (FKS Projects, Rungkut — NMID: ID1025372426292)

**Key packages:** `canvas-confetti`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`

**Components:**
- `src/pages/Home.tsx` — main gift selection page
- `src/pages/GamePage.tsx` — game page with tabs
- `src/components/GiftCard.tsx` — animated gift card
- `src/components/GameModals.tsx` — Confirm, Payment, ThankYou modals
- `src/components/SlotMachine.tsx` — 3-reel slot machine
- `src/components/SpinWheel.tsx` — SVG spin wheel
- `src/components/ParticleBackground.tsx` — animated star particles

**To replace QRIS**: Swap `public/qris.png` with a real QRIS image.

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`).
