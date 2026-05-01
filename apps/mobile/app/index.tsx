import { useRouter } from "expo-router";
import { ImageBackground, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { XButton, XScreen, XText } from "@/components/ui";
import { useTheme } from "@/design";
import { mockLooks } from "@/features/looks/mock-looks";
import { useSession } from "@/features/session/session-provider";

export default function WelcomeScreen() {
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
          colors={[
            "rgba(0,0,0,0.22)",
            "rgba(0,0,0,0.18)",
            "rgba(0,0,0,0.86)"
          ]}
          locations={[0, 0.48, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View
          style={[
            styles.wordmark,
            {
              left: theme.spacing.xl,
              top: Math.max(insets.top + theme.spacing.md, 60)
            }
          ]}
        >
          <XText variant="caption" weight="600">
            XHair
          </XText>
        </View>

        <View
          style={[
            styles.bottom,
            {
              gap: theme.spacing.lg,
              padding: theme.spacing.xl,
              paddingBottom: Math.max(insets.bottom + theme.spacing.xl, 42)
            }
          ]}
        >
          <View style={styles.copy}>
            <XText variant="title">Find the cut that actually works.</XText>
            <View style={[styles.proofRow, { borderColor: theme.colors.border }]}>
              <XText variant="caption" tone="muted">
                4 looks
              </XText>
              <XText variant="caption" tone="muted">
                private scan
              </XText>
              <XText variant="caption" tone="muted">
                barber-ready
              </XText>
            </View>
          </View>

          <XButton
            onPress={() => {
              startScan();
              router.push("/onboarding/permission");
            }}
          >
            Start style scan
          </XButton>
        </View>
      </ImageBackground>
    </XScreen>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: "space-between"
  },
  wordmark: {
    position: "absolute"
  },
  bottom: {
    marginTop: "auto"
  },
  copy: {
    gap: 14
  },
  proofRow: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12
  }
});
