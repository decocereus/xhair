import type { PropsWithChildren } from "react";
import { Text, type TextProps, type TextStyle } from "react-native";
import { useTheme } from "@/design";

type XTextVariant = keyof ReturnType<typeof useTheme>["typography"]["scale"];
type XTextTone = "default" | "muted" | "faint" | "inverse" | "accent" | "danger";

type XTextProps = PropsWithChildren<
  TextProps & {
    variant?: XTextVariant;
    tone?: XTextTone;
    align?: TextStyle["textAlign"];
    weight?: TextStyle["fontWeight"];
  }
>;

export function XText({
  variant = "body",
  tone = "default",
  align,
  weight,
  style,
  children,
  ...props
}: XTextProps) {
  const theme = useTheme();
  const color = {
    default: theme.colors.foreground,
    muted: theme.colors.muted,
    faint: theme.colors.faint,
    inverse: theme.colors.foregroundInverse,
    accent: theme.colors.accent,
    danger: theme.colors.danger
  }[tone];

  return (
    <Text
      {...props}
      style={[
        theme.typography.scale[variant],
        { color, textAlign: align, fontWeight: weight },
        style
      ]}
    >
      {children}
    </Text>
  );
}
