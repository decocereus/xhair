import { useRouter } from "expo-router";
import { ImageBackground, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { XButton, XScreen, XText } from "@/components/ui";
import { copy } from "@/config/copy";
import { useTheme } from "@/design";
import { mockLooks } from "@/features/looks/mock-looks";
import { useSession } from "@/features/session/session-provider";

export default function ScanPermissionScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { startScan } = useSession();

  return (
    <XScreen padded={false} safe={false}>
      <ImageBackground
        source={mockLooks[0].image}
        resizeMode="cover"
        style={styles.image}
      >
        <LinearGradient
          colors={["rgba(0,0,0,0.14)", "rgba(0,0,0,0.5)", "rgba(0,0,0,0.97)"]}
          locations={[0, 0.42, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View
          style={[
            styles.panel,
            {
              gap: theme.spacing.lg,
              padding: theme.spacing.xl,
              paddingBottom: Math.max(insets.bottom + theme.spacing.lg, 34)
            }
          ]}
        >
          <View style={styles.copy}>
            <XText variant="caption" tone="muted">
              {copy.scan.setup.eyebrow}
            </XText>
            <XText variant="title">Good light. Plain background.</XText>
            <XText variant="subtitle">Zero bathroom mirror energy.</XText>
          </View>

          <View style={[styles.facts, { borderColor: theme.colors.border }]}>
            <SetupFact label="Video length" value="under 20 sec" />
            <SetupFact label="Used for" value="style profile" />
          </View>

          <View style={styles.actions}>
            <XButton
              onPress={() => {
                startScan();
                router.replace("/onboarding/scan");
              }}
            >
              {copy.scan.setup.primaryAction}
            </XButton>
            <XButton variant="ghost" onPress={() => router.back()}>
              {copy.scan.setup.secondaryAction}
            </XButton>
          </View>
        </View>
      </ImageBackground>
    </XScreen>
  );
}

function SetupFact({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.factRow}>
      <XText variant="caption" tone="muted">
        {label}
      </XText>
      <XText variant="caption" weight="600">
        {value}
      </XText>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: "flex-end"
  },
  panel: {},
  copy: {
    gap: 8
  },
  facts: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 10,
    paddingVertical: 12
  },
  factRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  actions: {
    gap: 8
  }
});
