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

PowerSync needs a native SQLite module, so the app runs through a custom **dev
client** instead of Expo Go. Install the EAS CLI once, build the dev client,
then run against a real device or an emulator/simulator.

```bash
npm install -g eas-cli   # one-time, provides the `eas` command
eas login                # one-time, requires an Expo account
```

### Using a real device

```bash
pnpm --filter @flexura/mobile exec eas build --profile development --platform android  # or ios
```

Install the resulting build on your phone (Android: download the APK link
EAS prints; iOS: register the device UDID with `eas device:create` first,
then install via the link). Then start Metro and connect:

```bash
pnpm --filter @flexura/mobile dev   # expo start --dev-client
```

Scan the QR code from the dev client build (not Expo Go) to connect.

### Using an emulator/simulator

```bash
pnpm --filter @flexura/mobile exec eas build --profile development --platform android  # Android emulator
pnpm --filter @flexura/mobile exec eas build --profile development --platform ios      # iOS Simulator (simulator: true in eas.json)
```

Install the build on the running emulator/simulator, then:

```bash
pnpm --filter @flexura/mobile dev
```

and press `a` (Android) or `i` (iOS) to open on the running emulator/simulator.

> Until PowerSync is actually wired in, plain `pnpm --filter @flexura/mobile start` works fine with Expo Go — no dev client build required yet.
