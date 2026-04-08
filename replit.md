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

## Artifacts

### todo-app (web app at `/`)
- **Stack**: React + Vite, Tailwind CSS, localStorage persistence
- **Description**: Multi-project to-do app. Users can have multiple projects displayed horizontally, add tasks to each project, and mark tasks as completed. Completed tasks move to the top of a "Completed" section within each project column.
- **Key files**: `artifacts/todo-app/src/pages/Board.tsx`, `artifacts/todo-app/src/components/ProjectColumn.tsx`, `artifacts/todo-app/src/lib/store.ts`
- **No backend needed**: Data is stored in localStorage

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
