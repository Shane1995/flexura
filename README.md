# Flexura

Local-first workout planning app. Expo + React Native mobile client, Supabase Postgres backend, synced via PowerSync.

## Monorepo Structure

pnpm workspace with Turborepo orchestration.

```
apps/
  mobile/    Expo + React Native app (@flexura/mobile)
lib/
  ui/        Shared UI components (@flexura/ui)
  types/     Shared TypeScript types (@flexura/types)
  constants/ Shared constants (@flexura/constants)
  utils/     Shared pure utilities (@flexura/utils)
```

## Commands

```bash
pnpm install
pnpm run build       # turbo run build
pnpm run test        # turbo run test
pnpm run lint        # turbo run lint
pnpm run typecheck   # turbo run typecheck
```

## Getting Started (mobile)

See [`apps/mobile/README.md`](apps/mobile/README.md) for running the mobile
app on a device, emulator, or simulator (including dev client / EAS setup).
