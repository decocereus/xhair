import {
  HostGrotesk_400Regular,
  HostGrotesk_500Medium,
  HostGrotesk_600SemiBold,
  useFonts
} from "@expo-google-fonts/host-grotesk";
import {
  createContext,
  type PropsWithChildren,
  useMemo,
  use,
  useState
} from "react";
import { themes, type Theme, type ThemeId } from "./theme";

type ThemeContextValue = {
  theme: Theme;
  themeId: ThemeId;
  setThemeId: (themeId: ThemeId) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = PropsWithChildren<{
  themeId?: ThemeId;
}>;

export function XHairThemeProvider({
  children,
  themeId = "obsidianProof"
}: ThemeProviderProps) {
  const [activeThemeId, setThemeId] = useState<ThemeId>(themeId);
  const [fontsLoaded] = useFonts({
    HostGrotesk_400Regular,
    HostGrotesk_500Medium,
    HostGrotesk_600SemiBold
  });

  const value = useMemo(
    () => ({
      theme: themes[activeThemeId],
      themeId: activeThemeId,
      setThemeId
    }),
    [activeThemeId]
  );

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = use(ThemeContext);

  if (!value) {
    throw new Error("useTheme must be used inside XHairThemeProvider");
  }

  return value.theme;
}

export function useThemeId() {
  const value = use(ThemeContext);

  if (!value) {
    throw new Error("useThemeId must be used inside XHairThemeProvider");
  }

  return value.themeId;
}

export function useThemeController() {
  const value = use(ThemeContext);

  if (!value) {
    throw new Error("useThemeController must be used inside XHairThemeProvider");
  }

  return value;
}
