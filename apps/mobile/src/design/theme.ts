import type { ImageStyle, TextStyle, ViewStyle } from "react-native";
import { opacity, radius, spacing, stroke } from "./primitives";

export type ThemeMode = "dark" | "light";
export type ReportLayoutStyle = "clean" | "editorial" | "receipt" | "warning";
export type NavStyle = "floating" | "quiet" | "gallery";
export type ScanMeshStyle = "none" | "minimal-bars" | "corner-guides" | "radial";

export type ThemeColors = {
  canvas: string;
  surface: string;
  surfaceElevated: string;
  foreground: string;
  foregroundInverse: string;
  muted: string;
  faint: string;
  border: string;
  accent: string;
  accentForeground: string;
  positive: string;
  warning: string;
  danger: string;
  scrim: string;
};

export type ThemeTypography = {
  displayFamily: string;
  bodyFamily: string;
  monoFamily: string;
  displayWeight: TextStyle["fontWeight"];
  titleWeight: TextStyle["fontWeight"];
  bodyWeight: TextStyle["fontWeight"];
  buttonWeight: TextStyle["fontWeight"];
  scale: {
    hero: TextStyle;
    title: TextStyle;
    subtitle: TextStyle;
    body: TextStyle;
    label: TextStyle;
    caption: TextStyle;
    button: TextStyle;
  };
};

export type ThemeImageTreatment = {
  cornerRadius: keyof typeof radius;
  overlayGradient: readonly [string, string, string];
  backgroundColor: string;
  objectFit: ImageStyle["objectFit"];
};

export type ThemeButtonVariant = {
  container: ViewStyle;
  label: TextStyle;
};

export type Theme = {
  id: string;
  name: string;
  mode: ThemeMode;
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing: typeof spacing;
  radius: typeof radius;
  stroke: typeof stroke;
  opacity: typeof opacity;
  image: ThemeImageTreatment;
  buttons: {
    primary: ThemeButtonVariant;
    secondary: ThemeButtonVariant;
    ghost: ThemeButtonVariant;
  };
  reportLayout: ReportLayoutStyle;
  navStyle: NavStyle;
  scanMeshStyle: ScanMeshStyle;
};

const hostGrotesk = "HostGrotesk_400Regular";
const hostGroteskMedium = "HostGrotesk_500Medium";
const hostGroteskSemiBold = "HostGrotesk_600SemiBold";

const typography: ThemeTypography = {
  displayFamily: hostGroteskSemiBold,
  bodyFamily: hostGrotesk,
  monoFamily: "Menlo",
  displayWeight: "600",
  titleWeight: "600",
  bodyWeight: "400",
  buttonWeight: "600",
  scale: {
    hero: {
      fontFamily: hostGroteskSemiBold,
      fontSize: 34,
      lineHeight: 38,
      letterSpacing: 0
    },
    title: {
      fontFamily: hostGroteskSemiBold,
      fontSize: 28,
      lineHeight: 32,
      letterSpacing: 0
    },
    subtitle: {
      fontFamily: hostGroteskMedium,
      fontSize: 20,
      lineHeight: 24,
      letterSpacing: 0
    },
    body: {
      fontFamily: hostGrotesk,
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: 0
    },
    label: {
      fontFamily: hostGroteskMedium,
      fontSize: 14,
      lineHeight: 18,
      letterSpacing: 0
    },
    caption: {
      fontFamily: hostGrotesk,
      fontSize: 13,
      lineHeight: 16,
      letterSpacing: 0
    },
    button: {
      fontFamily: hostGroteskSemiBold,
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: 0
    }
  }
};

export const obsidianProofTheme: Theme = {
  id: "obsidian-proof",
  name: "Obsidian Proof",
  mode: "dark",
  colors: {
    canvas: "#050505",
    surface: "#0A0A0A",
    surfaceElevated: "#F4F4F2",
    foreground: "#F7F7F4",
    foregroundInverse: "#070707",
    muted: "#A0A0A4",
    faint: "#69696D",
    border: "rgba(255, 255, 255, 0.16)",
    accent: "#F7F7F4",
    accentForeground: "#070707",
    positive: "#8DDFA7",
    warning: "#E6C56E",
    danger: "#E05C5C",
    scrim: "rgba(0, 0, 0, 0.64)"
  },
  typography,
  spacing,
  radius,
  stroke,
  opacity,
  image: {
    cornerRadius: "hairline",
    overlayGradient: [
      "rgba(0, 0, 0, 0)",
      "rgba(0, 0, 0, 0.12)",
      "rgba(0, 0, 0, 0.88)"
    ],
    backgroundColor: "#111111",
    objectFit: "cover"
  },
  buttons: {
    primary: {
      container: {
        minHeight: 52,
        borderRadius: radius.md,
        backgroundColor: "#F7F7F4"
      },
      label: {
        color: "#070707"
      }
    },
    secondary: {
      container: {
        minHeight: 52,
        borderRadius: radius.md,
        backgroundColor: "rgba(255, 255, 255, 0.12)"
      },
      label: {
        color: "#F7F7F4"
      }
    },
    ghost: {
      container: {
        minHeight: 44,
        borderRadius: radius.md,
        backgroundColor: "transparent"
      },
      label: {
        color: "#F7F7F4"
      }
    }
  },
  reportLayout: "clean",
  navStyle: "floating",
  scanMeshStyle: "minimal-bars"
};

export const chromeReceiptTheme: Theme = {
  ...obsidianProofTheme,
  id: "chrome-receipt",
  name: "Chrome Receipt",
  mode: "light",
  colors: {
    canvas: "#F4F4F2",
    surface: "#FFFFFF",
    surfaceElevated: "#0A0A0A",
    foreground: "#070707",
    foregroundInverse: "#FFFFFF",
    muted: "#77777C",
    faint: "#A5A5AA",
    border: "rgba(0, 0, 0, 0.12)",
    accent: "#070707",
    accentForeground: "#FFFFFF",
    positive: "#167A3E",
    warning: "#946900",
    danger: "#A82727",
    scrim: "rgba(0, 0, 0, 0.48)"
  },
  image: {
    ...obsidianProofTheme.image,
    backgroundColor: "#D8D8D8"
  },
  buttons: {
    primary: {
      container: {
        minHeight: 52,
        borderRadius: radius.md,
        backgroundColor: "#070707"
      },
      label: {
        color: "#FFFFFF"
      }
    },
    secondary: {
      container: {
        minHeight: 52,
        borderRadius: radius.md,
        borderColor: "rgba(0, 0, 0, 0.12)",
        borderWidth: 1,
        backgroundColor: "transparent"
      },
      label: {
        color: "#070707"
      }
    },
    ghost: {
      container: {
        minHeight: 44,
        borderRadius: radius.md,
        backgroundColor: "transparent"
      },
      label: {
        color: "#070707"
      }
    }
  },
  reportLayout: "receipt"
};

export const themes = {
  obsidianProof: obsidianProofTheme,
  chromeReceipt: chromeReceiptTheme
} as const;

export type ThemeId = keyof typeof themes;
