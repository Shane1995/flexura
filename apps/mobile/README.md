# @flexura/mobile

Expo + React Native client for Flexura, using Expo Router, NativeWind v4, and
an Expo custom dev client.

## Get started

From the repo root (this is a pnpm workspace — don't `npm install` inside
this directory):

```bash
pnpm install
```

PowerSync needs a native SQLite module, so the app runs through a custom **dev
client** instead of Expo Go. You only need to *build and install* the dev
client once (or after adding a new native module) — after that, day-to-day
development is just `pnpm --filter @flexura/mobile dev` and it hot-reloads
over your existing install, whether connected via Wi-Fi or USB.

There are two ways to produce that dev client build: **EAS cloud build** (no
local Android/Xcode toolchain needed) or a **local build over USB** (faster
iteration, no cloud queue, keeps everything on your machine). Pick one.

> Until PowerSync is actually wired in, plain `pnpm --filter @flexura/mobile
> start` works fine with Expo Go — none of this is required yet.

### Option A — EAS cloud build

One-time setup:

```bash
npm install -g eas-cli   # provides the `eas` command
eas login                # requires a (free) Expo account
```

Build the dev client (uses the `development` profile already defined in
`eas.json`):

```bash
pnpm --filter @flexura/mobile exec eas build --profile development --platform android
# or --platform ios
```

- **Android:** EAS prints a download link for the `.apk` when the build
  finishes — open it on your phone (or `eas build:run` to install it
  automatically if the phone is connected via `adb`).
- **iOS:** a real device must be registered first — `eas device:create` opens
  a link to scan/register the device UDID, then re-run the build command
  above and install via the link EAS gives you (or `eas build:run`).

Then start Metro and connect:

```bash
pnpm --filter @flexura/mobile dev   # expo start --dev-client
```

Scan the QR code **from within the dev client app you just installed** (not
Expo Go, and not your phone's regular camera app).

### Option B — Local build over USB (no EAS cloud)

Builds happen on your machine and install straight to a plugged-in device.
Requires the native toolchain installed once:

- **Android:** [Android Studio](https://developer.android.com/studio) with an
  SDK + platform tools installed, `ANDROID_HOME` set, and `adb` on your
  `PATH` (Android Studio's SDK Manager installs this).
- **iOS (macOS only):** Xcode + command line tools (`xcode-select --install`),
  and you must be signed into your Apple ID in Xcode (Settings → Accounts)
  for free-tier device signing.

**Android over USB:**

1. On the phone: Settings → About phone → tap "Build number" 7 times to
   enable Developer Options, then Settings → Developer options → enable
   **USB debugging**.
2. Plug the phone in via USB, accept the "Allow USB debugging?" prompt on
   the phone.
3. Verify it's detected: `adb devices` should list your device (not
   `unauthorized`).
4. From the repo root:
   ```bash
   pnpm --filter @flexura/mobile exec expo run:android --device
   ```
   This builds the dev client locally and installs it straight onto the
   connected phone. `--device` lets you pick the target if more than one is
   attached/running.

**iOS over USB/cable:**

1. Plug the iPhone into your Mac, unlock it, and tap "Trust This Computer"
   if prompted.
2. From the repo root:
   ```bash
   pnpm --filter @flexura/mobile exec expo run:ios --device
   ```
   Xcode will prompt to register the device to your Apple ID/provisioning
   profile the first time — accept it. This builds locally and installs
   over the cable.
3. If code signing fails, open `ios/*.xcworkspace` in Xcode once, select
   your team under Signing & Capabilities, then re-run the command.

**After the first install (either platform):**

```bash
pnpm --filter @flexura/mobile dev   # expo start --dev-client
```

Open the dev client app already on the phone — it connects to Metro
automatically over Wi-Fi. If Wi-Fi is unreliable, tunnel over the same USB
cable instead:

```bash
adb reverse tcp:8081 tcp:8081   # Android only; forwards Metro's port over USB
```

(there's no iOS equivalent needed — Xcode's USB connection already routes
localhost traffic for you when the device is plugged in).

### Using an emulator/simulator instead

Same two options apply — either build with EAS (`--platform android`/`ios`,
`simulator: true` is already set for iOS in `eas.json`) or build locally
with `expo run:android` / `expo run:ios` (omit `--device` and it targets the
first running emulator/simulator, launching one if none is open). Then
`pnpm --filter @flexura/mobile dev` and press `a` (Android) or `i` (iOS).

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
