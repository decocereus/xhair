import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { XButton, XImageSurface, XScreen, XText } from "@/components/ui";
import { useTheme } from "@/design";
import { getMockLook } from "@/features/looks/mock-looks";
import { ProofRow } from "@/features/looks/proof-row";
import { PaidRoute } from "@/features/session/paid-route";

export default function ShareScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ lookId: string }>();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const look = getMockLook(params.lookId);

  return (
    <PaidRoute>
      <XScreen padded={false}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.content,
          {
            gap: theme.spacing.xl,
            padding: theme.spacing.xl,
            paddingBottom: Math.max(insets.bottom + theme.spacing.xl, theme.spacing["3xl"]),
            paddingTop: theme.spacing.lg
          }
        ]}
      >
        <View style={styles.header}>
          <XButton
            fullWidth={false}
            variant="secondary"
            onPress={() => router.back()}
            style={styles.backButton}
          >
            ‹
          </XButton>
          <XText variant="caption" tone="muted">
            Export
          </XText>
        </View>

        <View
          style={[
            styles.preview,
            {
              backgroundColor: theme.colors.surfaceElevated,
              borderRadius: theme.radius.hairline
            }
          ]}
        >
          <XImageSurface source={look.image} overlay={false} style={styles.previewImage} />

          <View style={[styles.proof, { gap: theme.spacing.md, padding: theme.spacing.lg }]}>
            <View style={styles.titleBlock}>
              <XText variant="caption" tone="faint">
                XHair look {String(look.rank).padStart(2, "0")}
              </XText>
              <XText variant="subtitle" tone="inverse">
                {look.name}
              </XText>
            </View>

            <View style={[styles.rows, { borderColor: "rgba(0,0,0,0.12)" }]}>
              <ProofRow
                label="Ask for"
                labelTone="faint"
                value={look.askFor}
                valueTone="inverse"
              />
              <ProofRow
                label="Upkeep"
                labelTone="faint"
                value={look.upkeep}
                valueTone="inverse"
              />
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <XButton onPress={() => router.replace("/looks")} style={styles.primaryAction}>
            Save image
          </XButton>
          <XButton
            variant="secondary"
            onPress={() => router.back()}
            style={styles.secondaryAction}
          >
            Copy
          </XButton>
        </View>
      </ScrollView>
      </XScreen>
    </PaidRoute>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: "space-between"
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  backButton: {
    minHeight: 38,
    minWidth: 38,
    paddingHorizontal: 0
  },
  preview: {
    overflow: "hidden"
  },
  previewImage: {
    height: 326
  },
  proof: {
    minHeight: 190
  },
  titleBlock: {
    gap: 4
  },
  rows: {
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 8,
    paddingTop: 10
  },
  actions: {
    flexDirection: "row",
    gap: 10
  },
  primaryAction: {
    flex: 1
  },
  secondaryAction: {
    width: 116
  }
});
