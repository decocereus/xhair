import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { XButton, XScreen, XText } from "@/components/ui";
import { copy } from "@/config/copy";
import { useTheme } from "@/design";

export default function ProfileRevealScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <XScreen padded={false} safe={false}>
      <View
        style={[
          styles.root,
          {
            padding: theme.spacing.xl,
            paddingTop: Math.max(insets.top + theme.spacing["4xl"], 104),
            paddingBottom: Math.max(insets.bottom + theme.spacing.xl, 36)
          }
        ]}
      >
        <View style={styles.verdict}>
          <XText variant="caption" tone="muted">
            {copy.profileReveal.eyebrow}
          </XText>
          <XText variant="title">{copy.profileReveal.title}</XText>
          <XText variant="body" tone="muted">
            {copy.profileReveal.body}
          </XText>
        </View>

        <View
          style={[
            styles.receipt,
            {
              backgroundColor: receipt.paper,
              borderRadius: theme.radius.lg,
              gap: theme.spacing.lg,
              padding: theme.spacing.xl
            }
          ]}
        >
          <View style={styles.receiptHeader}>
            <XText variant="caption" style={styles.inkMuted}>
              Private style profile
            </XText>
            <View style={[styles.score, { borderRadius: theme.radius.md }]}>
              <XText variant="caption" style={styles.ink} weight="600">
                92 pull-off
              </XText>
            </View>
          </View>

          <View style={[styles.rows, { borderColor: "rgba(0,0,0,0.16)" }]}>
            {copy.profileReveal.bullets.map(([label, value]) => (
              <View key={label} style={styles.row}>
                <XText variant="label" style={styles.inkMuted}>
                  {label}
                </XText>
                <XText variant="label" style={styles.ink} align="right" weight="600">
                  {value}
                </XText>
              </View>
            ))}
          </View>

          <XButton
            onPress={() => router.push("/onboarding/previews")}
            variant="primary"
            contrast="inverse"
          >
            Generate looks
          </XButton>
        </View>
      </View>
    </XScreen>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "space-between"
  },
  verdict: {
    gap: 10
  },
  receipt: {},
  receiptHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  score: {
    backgroundColor: "rgba(141, 223, 167, 0.26)",
    paddingHorizontal: 10,
    paddingVertical: 7
  },
  rows: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 14,
    paddingVertical: 16
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    gap: 18,
    justifyContent: "space-between"
  },
  ink: {
    color: "#070707"
  },
  inkMuted: {
    color: "#686864"
  }
});

const receipt = {
  paper: "#F4F4F2"
} as const;
