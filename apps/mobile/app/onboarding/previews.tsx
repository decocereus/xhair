import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { XButton, XImageSurface, XScreen, XText } from "@/components/ui";
import { clamp, useTheme } from "@/design";
import { LookHero } from "@/features/looks/look-hero";
import { mockLooks } from "@/features/looks/mock-looks";

export default function PreviewResultsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { height } = useWindowDimensions();
  const bestLook = mockLooks[0];
  const heroHeight = clamp(height * 0.5, 390, 450);

  return (
    <XScreen padded={false}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.content,
          {
            gap: theme.spacing.lg,
            padding: theme.spacing.xl,
            paddingTop: theme.spacing["3xl"]
          }
        ]}
      >
        <View style={styles.header}>
          <XText variant="caption" tone="muted">
            {mockLooks.length} looks generated
          </XText>
          <XText variant="title">Best match first. Mercy included.</XText>
        </View>

        <LookHero look={bestLook} height={heroHeight} label="01 / best match" />

        <View style={styles.rail}>
          {mockLooks.slice(1).map((look) => (
            <XImageSurface
              key={look.id}
              source={look.image}
              overlay
              style={[styles.thumb, { borderRadius: theme.radius.md }]}
            >
              <View style={[styles.thumbInner, { padding: theme.spacing.sm }]}>
                <XText variant="caption" weight="600">
                  {String(look.rank).padStart(2, "0")}
                </XText>
                <XText variant="caption" tone="muted">
                  {look.match}%
                </XText>
              </View>
            </XImageSurface>
          ))}
        </View>

        <View style={styles.meta}>
          <XText variant="caption" tone="muted">
            Preview visible
          </XText>
          <XText variant="caption" tone="muted">
            Save and share locked
          </XText>
        </View>

        <XButton onPress={() => router.push("/paywall")}>
          Unlock full set
        </XButton>
      </ScrollView>
    </XScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1
  },
  header: {
    gap: 6
  },
  rail: {
    flexDirection: "row",
    gap: 10
  },
  thumb: {
    aspectRatio: 0.74,
    flex: 1,
    overflow: "hidden"
  },
  thumbInner: {
    flex: 1,
    justifyContent: "space-between"
  },
  meta: {
    flexDirection: "row",
    justifyContent: "space-between"
  }
});
