import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";
import * as Sentry from "@sentry/react-native";

import { AnimatedSplashOverlay } from "@/components/AnimatedSplashOverlay";
import AppTabs from "@/components/AppTabs";

import "../global.css";

const sentryDsn = process.env.EXPO_PUBLIC_SENTRY_DSN;

if (sentryDsn) {
  Sentry.init({ dsn: sentryDsn });
}

SplashScreen.preventAutoHideAsync();

function TabLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs />
    </ThemeProvider>
  );
}

export default sentryDsn ? Sentry.wrap(TabLayout) : TabLayout;
