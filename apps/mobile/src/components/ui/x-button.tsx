import type { PropsWithChildren } from "react";
import {
  Pressable,
  type PressableProps,
  StyleSheet,
  type StyleProp,
  type ViewStyle
} from "react-native";
import * as Haptics from "expo-haptics";
import { useTheme } from "@/design";
import { XText } from "./x-text";

type XButtonVariant = "primary" | "secondary" | "ghost";

type XButtonProps = PropsWithChildren<
  PressableProps & {
    variant?: XButtonVariant;
    contrast?: "default" | "inverse";
    fullWidth?: boolean;
    haptics?: boolean;
    style?: StyleProp<ViewStyle>;
  }
>;

export function XButton({
  variant = "primary",
  contrast = "default",
  fullWidth = true,
  haptics = true,
  style,
  children,
  onPressIn,
  ...props
}: XButtonProps) {
  const theme = useTheme();
  const button = theme.buttons[variant];
  const inverseContainer =
    contrast === "inverse"
      ? {
          backgroundColor:
            variant === "ghost" ? "transparent" : "#070707",
          borderColor: "transparent"
        }
      : null;
  const inverseLabel =
    contrast === "inverse"
      ? {
          color: variant === "ghost" ? "#070707" : "#F7F7F4"
        }
      : null;

  return (
    <Pressable
      {...props}
      onPressIn={(event) => {
        if (haptics && process.env.EXPO_OS === "ios") {
          void Haptics.selectionAsync();
        }

        onPressIn?.(event);
      }}
      style={({ pressed }) => [
        styles.base,
        button.container,
        inverseContainer,
        fullWidth && styles.fullWidth,
        pressed && styles.pressed,
        props.disabled && { opacity: theme.opacity.disabled },
        style
      ]}
    >
      <XText variant="button" style={[button.label, inverseLabel]}>
        {children}
      </XText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18
  },
  fullWidth: {
    alignSelf: "stretch"
  },
  pressed: {
    transform: [{ scale: 0.985 }]
  }
});
