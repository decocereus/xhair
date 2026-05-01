import { StyleSheet, View } from "react-native";
import { XImageSurface, XText } from "@/components/ui";
import { useTheme } from "@/design";
import type { MockLook } from "./mock-looks";

type LookHeroProps = {
  look: MockLook;
  height?: number;
  label?: string;
};

export function LookHero({ look, height = 470, label = look.verdict }: LookHeroProps) {
  const theme = useTheme();

  return (
    <XImageSurface source={look.image} overlay style={{ height }}>
      <View style={[styles.inner, { padding: theme.spacing.md }]}>
        <View
          style={[
            styles.pill,
            {
              backgroundColor: theme.colors.accent,
              borderRadius: theme.radius.md
            }
          ]}
        >
          <XText variant="caption" tone="inverse" weight="500">
            {label}
          </XText>
        </View>

        <View style={styles.copy}>
          <XText variant="subtitle">{look.name}</XText>
          <XText variant="caption" tone="muted">
            {look.match}% match
          </XText>
        </View>
      </View>
    </XImageSurface>
  );
}

const styles = StyleSheet.create({
  inner: {
    flex: 1,
    justifyContent: "space-between"
  },
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6
  },
  copy: {
    gap: 2
  }
});
