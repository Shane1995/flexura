const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "../..");

const config = getDefaultConfig(projectRoot);

// Monorepo support: Metro needs to see workspace packages (@flexura/*) that
// live outside apps/mobile. pnpm's node_modules are symlinks into a central
// content-addressable store, so (per Expo's pnpm monorepo guide) the fix is
// enabling symlink resolution rather than hard-coding nodeModulesPaths
// (that pattern is for hoisted/Yarn-style workspaces and breaks pnpm's
// nested dependency resolution, e.g. nativewind -> react-native-css-interop).
config.watchFolders = [workspaceRoot];
config.resolver.unstable_enableSymlinks = true;
config.resolver.unstable_enablePackageExports = true;

module.exports = withNativeWind(config, { input: "./src/global.css" });
