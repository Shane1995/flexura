# @flexura/mobile

Expo + React Native client for Flexura, using Expo Router, NativeWind v4, and
an Expo custom dev client.

## Get started

From the repo root (this is a pnpm workspace — don't `npm install` inside
this directory):

```bash
pnpm install
pnpm --filter @flexura/mobile dev     # expo start --dev-client
```

Requires a custom dev client build (`expo-dev-client`) rather than Expo Go,
since this project uses native modules (Sentry, NativeWind, PowerSync in a
later phase).

## TODO before shipping builds

- **EAS**: no EAS project is linked yet. Run `eas login` then `eas init`
  from this directory — it will write a real `extra.eas.projectId` into
  `app.json`.
- **Sentry**: `app.json`'s `@sentry/react-native/expo` plugin config has
  placeholder `organization`/`project` values. Create the Sentry project,
  fill in the real values, and set `EXPO_PUBLIC_SENTRY_DSN` (see
  `.env.example`) in your local `.env`.

## Scripts

| Script                             | What                                                     |
| ---------------------------------- | -------------------------------------------------------- |
| `dev`                              | `expo start --dev-client`                                |
| `build`                            | `expo export` (static bundle, used by `turbo run build`) |
| `lint` / `format` / `format:check` | ESLint / Prettier                                        |
| `typecheck`                        | `tsc --noEmit`                                           |
| `test`                             | Vitest                                                   |

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction)
- [NativeWind](https://www.nativewind.dev/)
- [EAS Build](https://docs.expo.dev/build/introduction/)
