import { Stack } from "expo-router/stack";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { XHairThemeProvider, useTheme } from "@/design";
import { appConfig } from "@/config/appConfig";
import { SessionProvider } from "@/features/session/session-provider";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <XHairThemeProvider themeId={appConfig.activeTheme}>
        <SessionProvider>
          <ThemedStatusBar />
          <Stack screenOptions={{ headerShown: false }} />
        </SessionProvider>
      </XHairThemeProvider>
    </GestureHandlerRootView>
  );
}

function ThemedStatusBar() {
  const theme = useTheme();

  return <StatusBar style={theme.mode === "dark" ? "light" : "dark"} />;
}
