import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { XButton, XImageSurface, XScreen, XText } from "@/components/ui";
import { clamp, useTheme } from "@/design";
import { mockLooks } from "@/features/looks/mock-looks";
import { FloatingNav } from "@/features/navigation/floating-nav";
import { PaidRoute } from "@/features/session/paid-route";

export default function LooksScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { height } = useWindowDimensions();
  const cardHeight = clamp(height * 0.56, 440, 500);

  return (
    <PaidRoute>
      <XScreen padded={false}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.content,
          { gap: theme.spacing.md, padding: theme.spacing.xl }
        ]}
      >
        <View style={styles.header}>
          <XText variant="caption" tone="muted">
            Looks
          </XText>
          <XText variant="hero">Your four.</XText>
        </View>

        {mockLooks.map((look) => (
          <XImageSurface
            key={look.id}
            source={look.image}
            overlay
            style={[styles.card, { height: cardHeight }]}
          >
            <View style={[styles.cardInner, { padding: theme.spacing.md }]}>
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor: theme.colors.accent,
                    borderRadius: theme.radius.pill
                  }
                ]}
              >
                <XText variant="caption" tone="inverse" weight="500">
                  {String(look.rank).padStart(2, "0")}
                </XText>
              </View>

              <View style={styles.cardFooter}>
                <View style={styles.cardCopy}>
                  <XText variant="body" weight="600">
                    {look.name}
                  </XText>
                  <XText variant="caption" tone="muted">
                    {look.verdict} · {look.match}% match
                  </XText>
                </View>
                <XButton
                  fullWidth={false}
                  variant="secondary"
                  onPress={() => router.push(`/looks/${look.id}`)}
                  style={styles.openButton}
                >
                  Open
                </XButton>
              </View>
            </View>
          </XImageSurface>
        ))}

        <View style={styles.navSlot}>
          <FloatingNav />
        </View>
      </ScrollView>
      </XScreen>
    </PaidRoute>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 32
  },
  header: {
    gap: 4,
    paddingBottom: 4
  },
  card: {},
  cardInner: {
    flex: 1,
    justifyContent: "space-between"
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6
  },
  cardFooter: {
    alignItems: "flex-end",
    flexDirection: "row",
    gap: 14,
    justifyContent: "space-between"
  },
  cardCopy: {
    flex: 1,
    gap: 2
  },
  openButton: {
    minHeight: 44,
    paddingHorizontal: 18
  },
  navSlot: {
    alignItems: "center",
    paddingTop: 4
  }
});
