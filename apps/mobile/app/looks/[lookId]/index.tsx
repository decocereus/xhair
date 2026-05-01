import { useLocalSearchParams, useRouter } from "expo-router";
import { ImageBackground, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { XButton, XScreen, XText } from "@/components/ui";
import { useTheme } from "@/design";
import { getMockLook } from "@/features/looks/mock-looks";
import { ProofRow } from "@/features/looks/proof-row";
import { PaidRoute } from "@/features/session/paid-route";

export default function LookDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ lookId: string }>();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const look = getMockLook(params.lookId);

  return (
    <PaidRoute>
      <XScreen padded={false} safe={false}>
      <ImageBackground source={look.image} resizeMode="cover" style={styles.image}>
        <LinearGradient
          colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.18)", "rgba(0,0,0,0.96)"]}
          locations={[0, 0.54, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View
          style={[
            styles.nav,
            {
              paddingHorizontal: theme.spacing.xl,
              paddingTop: Math.max(insets.top + theme.spacing.sm, 58)
            }
          ]}
        >
          <XButton
            fullWidth={false}
            variant="secondary"
            onPress={() => router.back()}
            style={styles.iconButton}
          >
            ‹
          </XButton>
          <View
            style={[
              styles.match,
              {
                backgroundColor: theme.colors.accent,
                borderRadius: theme.radius.pill
              }
            ]}
          >
            <XText variant="caption" tone="inverse" weight="600">
              {look.match}% match
            </XText>
          </View>
        </View>

        <View
          style={[
            styles.report,
            {
              gap: theme.spacing.lg,
              padding: theme.spacing.xl,
              paddingBottom: Math.max(insets.bottom + theme.spacing.md, 30)
            }
          ]}
        >
          <View style={styles.titleBlock}>
            <XText variant="caption" tone="muted">
              Look {String(look.rank).padStart(2, "0")}
            </XText>
            <XText variant="title">{look.name.replace("textured ", "")}</XText>
          </View>

          <View style={[styles.rows, { borderColor: theme.colors.border }]}>
            <ProofRow label="Ask for" value={look.askFor} />
            <ProofRow label="Maintenance" value={look.upkeep} />
          </View>

          <XText variant="body" tone="muted">
            {look.note}
          </XText>

          <View style={styles.actions}>
            <XButton
              onPress={() => router.push(`/looks/${look.id}/share`)}
              style={styles.actionButton}
            >
              Save
            </XButton>
            <XButton
              variant="secondary"
              onPress={() => router.push(`/looks/${look.id}/share`)}
              style={styles.actionButton}
            >
              Share
            </XButton>
          </View>
        </View>
      </ImageBackground>
      </XScreen>
    </PaidRoute>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: "space-between"
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  iconButton: {
    minHeight: 36,
    minWidth: 36,
    paddingHorizontal: 0
  },
  match: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 34,
    paddingHorizontal: 14
  },
  report: {},
  titleBlock: {
    gap: 4
  },
  rows: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 12,
    paddingVertical: 12
  },
  actions: {
    flexDirection: "row",
    gap: 10
  },
  actionButton: {
    flex: 1
  }
});
