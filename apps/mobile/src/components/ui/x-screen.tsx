import type { PropsWithChildren } from "react";
import { StyleSheet, View, type ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/design";

type XScreenProps = PropsWithChildren<
  ViewProps & {
    padded?: boolean;
    safe?: boolean;
  }
>;

export function XScreen({
  padded = true,
  safe = true,
  style,
  children,
  ...props
}: XScreenProps) {
  const theme = useTheme();
  const Container = safe ? SafeAreaView : View;

  return (
    <Container
      {...props}
      style={[
        styles.root,
        { backgroundColor: theme.colors.canvas },
        padded && { paddingHorizontal: theme.spacing.xl },
        style
      ]}
    >
      {children}
    </Container>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1
  }
});
