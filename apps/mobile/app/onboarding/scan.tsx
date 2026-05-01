import { useRouter } from "expo-router";
import { useState } from "react";
import { ImageBackground, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { XButton, XScreen, XText } from "@/components/ui";
import { copy } from "@/config/copy";
import { useTheme } from "@/design";
import { mockLooks } from "@/features/looks/mock-looks";
import { ScanProgress } from "@/features/scan/scan-progress";
import { useSession } from "@/features/session/session-provider";

export default function ScanScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { completeScan, startScan } = useSession();
  const [step, setStep] = useState(0);
  const isFinalStep = step === copy.scan.steps.length - 1;

  return (
    <XScreen padded={false} safe={false}>
      <ImageBackground
        source={mockLooks[0].image}
        resizeMode="cover"
        style={styles.image}
      >
        <LinearGradient
          colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.14)", "rgba(0,0,0,0.92)"]}
          locations={[0, 0.58, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View style={[styles.footer, { gap: theme.spacing.md, padding: theme.spacing.xl }]}>
          <View style={styles.copy}>
            <XText variant="caption" tone="muted">
              Style scan
            </XText>
            <XText variant="title">{copy.scan.steps[step]}</XText>
          </View>
          <ScanProgress step={step} total={copy.scan.steps.length} />
          <XButton
            onPress={() => {
              startScan();

              if (isFinalStep) {
                completeScan();
                router.push("/onboarding/profile");
                return;
              }

              setStep((current) => current + 1);
            }}
          >
            {isFinalStep ? "Build profile" : "Continue"}
          </XButton>
        </View>
      </ImageBackground>
    </XScreen>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: "flex-end"
  },
  footer: {
    paddingBottom: 30
  },
  copy: {
    gap: 4
  }
});
